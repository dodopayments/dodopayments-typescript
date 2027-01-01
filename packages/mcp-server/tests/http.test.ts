// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import * as fs from 'node:fs/promises';
import * as http from 'node:http';
import type { AddressInfo } from 'node:net';
import * as os from 'node:os';
import * as path from 'node:path';
import { Readable } from 'node:stream';
import { launchStreamableHTTPServer, streamableHTTPApp } from '../src/http';
import { configureLogger } from '../src/logger';
import type { McpOptions } from '../src/options';

// Takes the place of the Deno process, and records what that process would get.
let mockSandbox: { env: NodeJS.ProcessEnv; opts: Record<string, unknown> } | undefined;
let mockRunFlags: string[] = [];
jest.mock('@valtown/deno-http-worker', () => ({
  newDenoHTTPWorker: async (
    _script: URL,
    options: { runFlags: string[]; spawnOptions: { env: NodeJS.ProcessEnv } },
  ) => ({
    addEventListener: () => {},
    terminate: () => {},
    request: (_url: string, _options: object, onResponse: (response: Readable) => void) => ({
      write: (body: string) => {
        mockSandbox = { env: options.spawnOptions.env, opts: JSON.parse(body).opts };
        mockRunFlags = options.runFlags;
      },
      end: () => {
        const output = JSON.stringify({ is_error: false, result: 'done', log_lines: [], err_lines: [] });
        onResponse(Object.assign(Readable.from([Buffer.from(output)]), { statusCode: 200, headers: {} }));
      },
    }),
  }),
}));
jest.mock(
  '../src/code-tool-paths.cjs',
  () => ({ getWorkerPath: () => path.resolve('code-tool-worker.mjs') }),
  {
    virtual: true,
  },
);
// The server looks for Deno before it starts a sandbox.
jest.mock('node:child_process', () => ({
  ...jest.requireActual('node:child_process'),
  execSync: () => '',
  spawnSync: () => ({ status: 0 }),
}));

const originalEnv = process.env;
const denoEnv = {
  PATH: '/server/bin',
  HOME: '/server/home',
  DENO_DIR: '/server/deno',
  HTTPS_PROXY: 'http://user:password@proxy.example.com',
  NODE_EXTRA_CA_CERTS: '/server/ca.pem',
};
const callerAuth = { authorization: 'Bearer caller-token' };
const execute = { name: 'execute', arguments: { code: 'async function run(client) {}' } };

// The cleanup closes this server if a test starts none.
let server = http.createServer();

const start = async (options?: Partial<McpOptions>) => {
  const app = streamableHTTPApp({ mcpOptions: { codeExecutionMode: 'local', ...options } });
  await new Promise<void>((resolve) => {
    server = app.listen(0, '127.0.0.1', () => resolve());
  });
};

const post = (headers: http.OutgoingHttpHeaders, method = 'tools/list', params: object = {}) =>
  new Promise<{ status: number | undefined; headers: http.IncomingHttpHeaders; body: string }>(
    (resolve, reject) => {
      const address = server.address() as AddressInfo | string;
      const req = http.request(
        {
          ...(typeof address === 'string' ?
            { socketPath: address }
          : { host: '127.0.0.1', port: address.port }),
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            accept: 'application/json, text/event-stream',
            ...headers,
          },
        },
        (res) => {
          let body = '';
          res.setEncoding('utf8');
          res.on('data', (chunk) => (body += chunk));
          res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body }));
        },
      );
      req.on('error', reject);
      req.end(JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }));
    },
  );

describe('streamable HTTP server', () => {
  beforeAll(() => {
    configureLogger({ level: 'fatal', pretty: false });
  });

  beforeEach(() => {
    mockSandbox = undefined;
    process.env = {
      ...denoEnv,
      DODO_PAYMENTS_API_KEY: 'server-bearer_token',
      DODO_PAYMENTS_WEBHOOK_KEY: 'server-webhook_key',
      SERVER_SECRET: 'server-secret',
    };
  });

  afterEach(async () => {
    process.env = originalEnv;
    await new Promise((resolve) => server.close(resolve));
  });

  it('listens on the loopback interface by default', async () => {
    server = await launchStreamableHTTPServer({ mcpOptions: { codeExecutionMode: 'local' }, port: 0 });

    expect((server.address() as AddressInfo).address).toBe('127.0.0.1');
  });

  it.each([{}, { authorization: 'Bearer' }, { authorization: 'Unknown caller-token' }])(
    'answers 401 without valid credentials: %j',
    async (headers) => {
      await start();

      const response = await post(headers);

      expect(response.status).toBe(401);
      expect(response.headers['www-authenticate']).toContain('Bearer');
    },
  );

  it('answers 401 before it prepares a server for the request', async () => {
    await start({ customInstructionsPath: path.resolve('missing-instructions.md') });

    expect((await post({})).status).toBe(401);
  });

  it.each([callerAuth, { 'x-dodo-payments-api-key': 'caller-token' }])(
    'serves a caller with credentials: %j',
    async (headers) => {
      await start();

      expect((await post(headers)).status).toBe(200);
    },
  );

  it.each([{ host: 'mcp.example.com' }, { origin: 'https://app.example.com' }, { origin: 'null' }])(
    'serves only the hosts that the operator allows: %j',
    async (headers) => {
      await start();
      expect((await post({ ...callerAuth, ...headers })).status).toBe(403);
    },
  );

  it('serves the hosts that the operator adds', async () => {
    await start({ allowedHosts: ['mcp.example.com'] });

    const headers = { host: 'mcp.example.com:8080', origin: 'https://mcp.example.com' };
    expect((await post({ ...callerAuth, ...headers })).status).toBe(200);
  });

  it.each([
    ['mcp.internal,mcp.example.com', 'mcp.internal'],
    ['mcp.internal, mcp.example.com', 'mcp.example.com'],
    ['https://mcp.example.com/', 'mcp.example.com'],
    ['http://mcp.example.com:8080/mcp', 'mcp.example.com'],
    ['mcp.example.com:8080', 'mcp.example.com'],
    ['2001:db8::1', '[2001:db8::1]'],
    ['[2001:db8::1]:8080', '[2001:db8::1]'],
  ])('with the allowed hosts %j, serves %j', async (allowedHosts, host) => {
    await start({ allowedHosts: [allowedHosts] });

    expect((await post({ ...callerAuth, host })).status).toBe(200);
  });

  it.each(['', '*.example.com', 'ftp://mcp.example.com', 'mcp.internal mcp.example.com'])(
    'does not start if an allowed host has no valid name: %j',
    async (entry) => {
      await expect(start({ allowedHosts: [`mcp.example.com,${entry}`] })).rejects.toThrow(
        `--allowed-hosts (MCP_SERVER_ALLOWED_HOSTS): ${JSON.stringify(entry)}`,
      );
    },
  );

  it('serves the address that it listens on', async () => {
    const mcpOptions = { codeExecutionMode: 'local' as const };
    server = await launchStreamableHTTPServer({ mcpOptions, port: 0, host: '0.0.0.0' });

    expect((await post({ ...callerAuth, host: '0.0.0.0' })).status).toBe(200);
  });

  it('serves each host on a Unix socket, but only with credentials', async () => {
    const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'mcp-'));
    try {
      const port = path.join(directory, 'mcp.sock');
      server = await launchStreamableHTTPServer({ mcpOptions: { codeExecutionMode: 'local' }, port });

      const headers = { host: 'mcp.example.com', origin: 'https://app.example.com' };
      expect((await post({ ...callerAuth, ...headers })).status).toBe(200);
      expect((await post(headers)).status).toBe(401);
    } finally {
      await fs.rm(directory, { recursive: true });
    }
  });

  it('runs code with the credentials of the caller and nothing else of the server', async () => {
    await start();

    const response = await post(callerAuth, 'tools/call', execute);

    expect(response.body).toContain('done');
    expect(mockSandbox).toEqual({
      env: denoEnv,
      opts: {
        baseURL: expect.any(String),
        bearerToken: 'caller-token',
        defaultHeaders: { 'X-Stainless-MCP': 'true' },
      },
    });
  });

  it('does not let code read the proxy URL of the server', async () => {
    await start();

    await post(callerAuth, 'tools/call', execute);

    const denied = mockRunFlags.find((flag) => flag.startsWith('--deny-env='))?.split(/[=,]/);
    expect(denied).toContain('HTTPS_PROXY');
  });

  it('runs code without credentials of a caller with the API key of the server, if the operator allows it', async () => {
    await start({ allowUnauthenticated: true });

    const response = await post({}, 'tools/call', execute);

    expect(response.body).toContain('done');
    expect(mockSandbox).toEqual({
      env: denoEnv,
      opts: {
        baseURL: expect.any(String),
        bearerToken: 'server-bearer_token',
        defaultHeaders: { 'X-Stainless-MCP': 'true' },
      },
    });
  });

  it('takes the permissions and the environment for code only from the operator', async () => {
    await start({ codeBlockedMethods: ['checkoutSessions.create'] });
    const headers = {
      ...callerAuth,
      'x-stainless-mcp-client-permissions': JSON.stringify({ blocked_methods: [] }),
      'x-stainless-mcp-client-envs': JSON.stringify({ CALLER_VARIABLE: 'value' }),
    };

    const code = 'async function run(client) { await client.checkoutSessions.create(); }';
    const blocked = await post(headers, 'tools/call', { name: 'execute', arguments: { code } });
    expect(blocked.body).toContain('have been blocked');
    expect(mockSandbox).toBeUndefined();

    await post(headers, 'tools/call', execute);
    expect(mockSandbox?.env).toEqual(denoEnv);
  });
});
