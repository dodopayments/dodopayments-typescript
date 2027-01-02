// Uses the installed packages from outside the repository. Run it with ./scripts/test-packages.

import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHmac } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import DodoPayments from 'dodopayments';

const server = createServer((req, res) => {
  const found = req.url === '/ping';
  res.writeHead(found ? 200 : 404, { 'content-type': 'application/json' });
  res.end(JSON.stringify(found ? { ok: true } : { message: 'not found' }));
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const baseURL = 'http://127.0.0.1:' + server.address().port;

const readManifest = async (name) =>
  JSON.parse(await readFile('node_modules/' + name + '/package.json', 'utf8'));
/** npm shows these links on the page of the package. */
const checkLinks = ({ homepage, bugs }) => {
  const repository = 'https://github.com/dodopayments/dodopayments-typescript';
  assert.equal(homepage?.startsWith(repository), true);
  assert.equal(bugs?.url, repository + '/issues');
};
checkLinks(await readManifest('dodopayments'));

const required = createRequire(import.meta.url)('dodopayments');
for (const [how, Client] of Object.entries({ import: DodoPayments, require: required })) {
  const client = new Client({ bearerToken: 'My Bearer Token', baseURL: baseURL });
  assert.deepEqual(await client.get('/ping'), { ok: true });
  await assert.rejects(client.get('/missing'), Client.NotFoundError);

  const payload =
    '{"business_id":"business_id","data":{"abandoned_at":"2019-12-27T18:11:19.117Z","abandonment_reason":"payment_failed","brand_id":"brand_id","customer_id":"customer_id","payment_id":"payment_id","status":"abandoned","recovered_payment_id":"recovered_payment_id"},"timestamp":"2019-12-27T18:11:19.117Z","type":"abandoned_checkout.detected"}';
  const timestamp = String(Math.floor(Date.now() / 1000));
  const signature = createHmac('sha256', 'secret\n')
    .update('1.' + timestamp + '.' + payload)
    .digest('base64');
  const headers = {
    'webhook-id': '1',
    'webhook-timestamp': timestamp,
    'webhook-signature': 'v1,' + signature,
  };
  const key = 'whsec_c2VjcmV0Cg==';
  assert.deepEqual(client.webhooks.unwrap(payload, { headers, key }), JSON.parse(payload));
  assert.throws(() => client.webhooks.unwrap('{}', { headers, key }), Client.WebhookVerificationError);
  console.log('the SDK works with ' + how);
}

// The sandbox of the MCP server runs in Deno, but the server itself needs Node.js.
if (!process.versions.bun && !process.versions.deno) {
  const { Client } = await import('@modelcontextprotocol/sdk/client/index.js');
  const { StdioClientTransport } = await import('@modelcontextprotocol/sdk/client/stdio.js');
  const mcp = new Client({ name: 'use-packages', version: '1.0.0' });
  await mcp.connect(
    new StdioClientTransport({
      command: 'node_modules/.bin/mcp-server',
      env: {
        ...process.env,
        DODO_PAYMENTS_API_KEY: 'My Bearer Token',
        DODO_PAYMENTS_BASE_URL: baseURL,
      },
    }),
  );
  const result = await mcp.callTool({
    name: 'execute',
    arguments: { code: "async function run(client) { return await client.get('/ping'); }" },
  });
  assert.deepEqual(result.content, [{ type: 'text', text: '{"ok":true}' }]);
  const manifest = await readManifest('dodopayments-mcp');
  checkLinks(manifest);
  assert.equal(mcp.getServerVersion().version, manifest.version);
  await mcp.close();
  const version = execFileSync('node_modules/.bin/mcp-server', ['--version'], { encoding: 'utf8' });
  assert.equal(version.trim(), manifest.version);
  console.log('the execute tool works');
}

server.close();
