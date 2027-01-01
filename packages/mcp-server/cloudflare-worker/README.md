# Remote MCP Server on Cloudflare with Stainless

Remote MCP servers require OAuth, so this flow implements a local version of the OAuth redirects, but instead accepts the
API token and any other client configuration options that you'd need to instantiate your TypeScript client.

## Code execution (`execute` tool)

The `execute` tool runs caller-supplied TypeScript against a pre-authenticated SDK client. This worker runs that code **itself**, inside a per-request [Cloudflare Worker Loader](https://developers.cloudflare.com/dynamic-workers/) isolate — it does **not** proxy code to any external sandbox service at runtime.

How it works:

- `src/isolate-entry.ts` is bundled with the DodoPayments SDK into a single module (`scripts/build-isolate.mjs` → `src/isolate-bundle.generated.ts`). This is the bootstrap that runs inside each isolate.
- At request time, `src/execute-tool.ts` loads that bootstrap plus the caller's code (as a separate `user-code.js` module) into a fresh isolate via the `LOADER` binding, passing the caller's client options through `env`.
- The isolate builds a `DodoPayments` client, runs the caller's `run(client)`, captures `console.log`/`console.error`, and returns `{ result, log_lines, err_lines }` — the same shape the tool returned previously.

Security model:

- Each execution gets its own V8 isolate with no shared state between calls.
- The isolate runs with the **caller's own** API key (same trust level as a direct API call); no shared or privileged credential is exposed to user code.
- The isolate can send requests only to the DodoPayments API host of the caller's mode (`src/outbound.ts`). It cannot open sockets. It cannot read the parent worker's bindings (KV, secrets) — it only receives what is explicitly passed in `env`.

Requirements:

- The `worker_loaders` binding (`LOADER`) must be enabled on the Cloudflare account. Worker Loaders is in open beta; deployment fails if the account is not entitled.
- `npm run build:isolate` runs automatically on `postinstall` and before `dev`/`deploy`; `src/isolate-bundle.generated.ts` is a generated artifact and is git-ignored.

## MCP transport

The Worker serves MCP at `POST /mcp` only, with `@modelcontextprotocol/server` v2 (`createMcpHandler`):

- Clients of the 2026-07-28 revision send `_meta` on each request. Clients that send `initialize` (2025 revisions) get a stateless answer from the same server.
- The Worker keeps no session: no `Mcp-Session-Id`, no Durable Object. `GET /mcp` and `DELETE /mcp` return 405. `/sse` returns 404.
- `tools/list` has five tools: `search` (the SDK method index built into the Worker), `search_docs` (guides, from dodo-knowledge), `read_docs_page` (the markdown of a docs.dodopayments.com page), `execute` and `feedback`. The annotations of `execute` follow the scopes of the grant, so the list has `cacheScope: "private"` and `ttlMs: 300000`.
- A request without an `Authorization` header gets HTTP 401 with `WWW-Authenticate: Bearer realm="OAuth", resource_metadata="<origin>/.well-known/oauth-protected-resource/mcp"`, so the client starts sign-in when it connects. Several clients (OpenCode, Cursor) start OAuth only at connect time, not after a 401 in the middle of a session.
- `POST /mcp?auth=optional` opts in to the docs tools without a token, with no token check and no API client, for clients that cannot do OAuth. Its `execute` and `feedback` calls get the same 401.
- `search_docs` calls `GET /search` of the `dodo-knowledge-mcp` Worker through the `KNOWLEDGE` service binding (`wrangler.jsonc`). If it fails or times out, the tool returns a short message that points to `search` and the docs. `search_docs` and `read_docs_page` answers are capped at about 2k tokens.
- `feedback` needs sign-in. It removes emails, Dodo IDs, keys, tokens and card-like numbers (`src/feedback.ts`), then posts the message with the business, user, mode and OAuth client of the token to Sentinel (`MCP_FEEDBACK_URL`, bearer `MCP_FEEDBACK_SECRET`), where the team triages it at `/agents/feedback`. If Sentinel is not set up or fails within 5 seconds, the redacted record goes to the Worker logs as one `mcp_feedback` line. `FEEDBACK_LIMITER` allows 10 calls a minute per business and user.
- `IP_LIMITER` allows 300 requests a minute per client IP, and `UNSIGNED_LIMITER` allows 120 `POST /mcp` requests a minute without an `Authorization` header. Over a limit, the answer is 429 with `Retry-After` and a JSON-RPC error. A missing binding or a limiter error lets the request through.
- If the API returns 403 in `execute`, the tool returns an error with the missing scope and `_meta["mcp/www_authenticate"]`.
- The `traceparent` and `tracestate` values of the request `_meta` go to the API calls of `execute`.

### Conformance

```bash
npm run dev:conformance   # local only: serves /mcp on 127.0.0.1:8787 with a fixed read-only grant and no token check
npm run conformance       # the 2026-07-28 and 2025-11-25 requirement sets, with one test-support/conformance-expected-failures-<revision>.yml file for each set
```

`test-support/wrangler.conformance.jsonc` builds `test-support/conformance-worker.ts`. The production config (`wrangler.jsonc`) builds `src/index.ts`, which does not import that file.

## Dodo Payments sign-in (dodo-auth)

The Worker is an OAuth resource server of the Dodo Payments authorization server (dodo-auth). It has no authorization server of its own. Set these five secrets. If one secret is missing, `POST /mcp` and the discovery documents return 503.

| Secret                        | Production value                              |
| ----------------------------- | --------------------------------------------- |
| `DODO_AUTH_ISSUER`            | `https://auth.dodopayments.com`               |
| `DODO_AUTH_MCP_RESOURCE`      | `https://mcp.dodopayments.com/mcp`            |
| `DODO_AUTH_API_RESOURCE_TEST` | `https://test.dodopayments.com`               |
| `DODO_AUTH_API_RESOURCE_LIVE` | `https://live.dodopayments.com`               |
| `MCP_WORKER_CLIENT_SECRET`    | `MCP_WORKER_CLIENT_SECRET` of `dodo_auth/prd` |

- `/.well-known/oauth-protected-resource` and `/.well-known/oauth-protected-resource/mcp` give the same document. `resource` is `DODO_AUTH_MCP_RESOURCE`, and `authorization_servers` is `[DODO_AUTH_ISSUER]`.
- `/.well-known/oauth-authorization-server` is a copy of the metadata of `DODO_AUTH_ISSUER`. The issuer in the copy is `DODO_AUTH_ISSUER`. The Worker keeps the copy for one hour. If dodo-auth is not available, the Worker gives its stale copy. If it has no copy, it returns 502.
- `/authorize`, `/token` and `/register` return a 307 redirect to the endpoints in the dodo-auth metadata, with the same query string. A 307 keeps the method and the body.
- A request to `POST /mcp` without a token gets the docs tools. A call of `execute` without a token, or a request with an `Authorization` header that is not a valid token, gets 401 with `WWW-Authenticate: Bearer realm="OAuth", resource_metadata="<origin>/.well-known/oauth-protected-resource/mcp"`.
- The Worker introspects each token and keeps the result for 60 seconds. It never sends the MCP token to the API. The `execute` tool exchanges the MCP token (RFC 8693) for an API token of 5 minutes.
- A connection with test mode and live mode must send the `Dodo-Mode: test` or `Dodo-Mode: live` header.
- A token of the removed Worker authorization server (the form `user:grant:secret`) gets 401. The client must connect again.

## Usage

The recommended way to use this project is to use the below "deploy to cloudflare" button to use this repo as a template for generating a server.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/dodopayments/dodopayments-typescript/tree/main/packages/mcp-server/cloudflare-worker)

## Develop locally

```bash
# install dependencies
npm install

# run locally
npm run dev
```

You should be able to open [`http://localhost:8787/`](http://localhost:8787/) in your browser

## Connect the MCP inspector to your server

To explore your new MCP api, you can use the [MCP Inspector](https://modelcontextprotocol.io/docs/tools/inspector).

- Start it with `npx @modelcontextprotocol/inspector`
- [Within the inspector](http://localhost:5173), switch the Transport Type to `Streamable HTTP` and enter `http://localhost:8787/mcp` as the URL of the MCP server to connect to, and click "Connect"
- You will go to the Dodo Payments sign-in page of the dodo-auth issuer that you set.
- You should be redirected back to the MCP Inspector and you can now list and call any defined tools!

## Connect Claude Desktop to your local MCP server

The MCP inspector is great, but we really want to connect this to Claude! Follow [Anthropic's Quickstart](https://modelcontextprotocol.io/quickstart/user) and within Claude Desktop go to Settings > Developer > Edit Config to find your configuration file.

Open the file in your text editor and replace it with this configuration:

```json
{
  "mcpServers": {
    "dodopayments_api": {
      "command": "npx",
      "args": ["mcp-remote", "http://localhost:8787/mcp"]
    }
  }
}
```

This will run a local proxy and let Claude talk to your MCP server over HTTP

When you open Claude a browser window should open and allow you to login. You should see the tools available in the bottom right. Given the right prompt Claude should ask to call the tool.

## Deploy to Cloudflare

If you want to manually deploy this server (e.g. without the "deploy to cloudflare" button)

1. Set the five dodo-auth secrets (see above) with `npx wrangler secret put <NAME>`
2. Ensure the target Cloudflare account has the Worker Loaders beta enabled (required by the `LOADER` binding for the `execute` tool)
3. `npm run deploy`

## Call your newly deployed remote MCP server from a remote MCP client

Just like you did above in "Develop locally", run the MCP inspector:

`npx @modelcontextprotocol/inspector@latest`

Then enter the `workers.dev` URL (ex: `worker-name.account-name.workers.dev/mcp`) of your Worker in the inspector as the URL of the MCP server to connect to, and click "Connect".

You've now connected to your MCP server from a remote MCP client.

## Connect Claude Desktop to your remote MCP server

Update the Claude configuration file to point to your `workers.dev` URL (ex: `worker-name.account-name.workers.dev/mcp`) and restart Claude

```json
{
  "mcpServers": {
    "dodopayments_api": {
      "command": "npx",
      "args": ["mcp-remote", "https://worker-name.account-name.workers.dev/mcp"]
    }
  }
}
```

## Debugging

Should anything go wrong it can be helpful to restart Claude, or to try connecting directly to your
MCP server on the command line with the following command.

```bash
npx mcp-remote http://localhost:8787/mcp
```

In some rare cases it may help to clear the files added to `~/.mcp-auth`

```bash
rm -rf ~/.mcp-auth
```
