import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { after, before, beforeEach, test } from 'node:test';
import { Client, StreamableHTTPClientTransport } from '@modelcontextprotocol/client';
import { createTestHarness } from 'wrangler';

// The Worker of wrangler.jsonc in the local Workers runtime. Its requests go through `fetch` of Node.js.
const MCP = 'https://mcp.dodopayments.com/mcp';
const ISSUER = 'https://auth.example.com';
const API = 'https://test.dodopayments.com';

const server = createTestHarness({
  workers: [
    {
      configPath: './wrangler.jsonc',
      vars: {
        DODO_AUTH_ISSUER: ISSUER,
        DODO_AUTH_MCP_RESOURCE: MCP,
        DODO_AUTH_API_RESOURCE_TEST: API,
        DODO_AUTH_API_RESOURCE_LIVE: 'https://live.dodopayments.com',
      },
      secrets: { MCP_WORKER_CLIENT_SECRET: 's'.repeat(43) },
    },
  ],
});
const client = new Client({ name: 'test', version: '1' });

/** The requests of the Worker, without the two that check the token. */
let sent = [];

function answer(request) {
  const { origin, pathname } = new URL(request.url);
  if (origin === ISSUER) {
    return Response.json(
      pathname === '/oauth2/introspect' ?
        {
          active: true,
          aud: MCP,
          exp: Math.floor(Date.now() / 1000) + 3600,
          sub: 'user',
          client_id: 'client',
          business_id: 'business',
          mode: 'test',
          scope: 'payments:read payments:write',
        }
      : { access_token: 'api-token', expires_in: 3600 },
    );
  }
  sent.push(`${request.method} ${request.url}`);
  if (pathname === '/redirect') {
    return new Response(null, { status: 302, headers: { location: 'https://other.example.com/' } });
  }
  return Response.json({ pathname });
}

const realFetch = globalThis.fetch;
before(async () => {
  globalThis.fetch = async (input, init) => answer(new Request(input, init));
  await server.listen();
  await client.connect(
    new StreamableHTTPClientTransport(new URL(MCP), {
      fetch: (input, init) => server.fetch(String(input), init),
      requestInit: { headers: { authorization: 'Bearer mcp-token' } },
    }),
  );
});
after(async () => {
  await client.close();
  await server.close();
  globalThis.fetch = realFetch;
});
beforeEach(() => {
  sent = [];
});

async function execute(code) {
  const { isError, content } = await client.callTool({ name: 'execute', arguments: { code } });
  return { isError: isError === true, text: content[0].text };
}

test('the code can call the API', async () => {
  const { isError, text } = await execute(`async function run(client) {
    return [await client.get('/one'), await (await fetch('${API}/two')).json()];
  }`);
  assert.equal(isError, false, text);
  assert.deepEqual(JSON.parse(text).result, [{ pathname: '/one' }, { pathname: '/two' }]);
  assert.deepEqual(sent, [`GET ${API}/one`, `GET ${API}/two`]);
});

for (const [name, statement] of Object.entries({
  'another host': `fetch('https://other.example.com/', { method: 'POST', body: 'x' })`,
  'the API host without TLS': `fetch('http://test.dodopayments.com/')`,
  'another port of the API host': `fetch('${API}:8443/')`,
  'the other environment': `client.withOptions({ environment: 'live_mode', maxRetries: 0 }).get('/')`,
})) {
  test(`the code cannot call ${name}`, async () => {
    const { isError, text } = await execute(`async function run(client) { return await ${statement}; }`);
    assert.equal(isError, true, text);
    assert.deepEqual(sent, []);
  });
}

test('the code cannot follow a redirect to another host', async () => {
  const { isError, text } = await execute(`async function run() { return await fetch('${API}/redirect'); }`);
  assert.equal(isError, true, text);
  assert.match(text, /can only send requests to https:\/\/test\.dodopayments\.com/);
  assert.deepEqual(sent, [`GET ${API}/redirect`]);
});

test('the code cannot open a socket', async () => {
  let connections = 0;
  const listener = createServer((socket) => {
    connections++;
    socket.destroy();
  });
  await once(listener.listen(0, '127.0.0.1'), 'listening');
  try {
    const { isError, text } = await execute(`
      import { connect } from 'cloudflare:sockets';
      async function run() {
        await connect('127.0.0.1:${listener.address().port}').opened;
      }
    `);
    assert.equal(isError, true, text);
    assert.equal(connections, 0);
  } finally {
    listener.close();
  }
});
