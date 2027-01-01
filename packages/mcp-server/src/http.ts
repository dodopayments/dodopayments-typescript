// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { once } from 'node:events';
import type { Server } from 'node:http';
import { isIPv6 } from 'node:net';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { hostHeaderValidation } from '@modelcontextprotocol/sdk/server/middleware/hostHeaderValidation.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { ClientOptions } from 'dodopayments';
import express from 'express';
import pino from 'pino';
import pinoHttp from 'pino-http';
import { getStainlessApiKey, parseClientAuthHeaders } from './auth';
import { getLogger } from './logger';
import { McpOptions } from './options';
import { initMcpServer, newMcpServer } from './server';

/**
 * The only variables of this server that the sandbox for the code of a caller gets. Deno needs them to start,
 * and to reach the API through the proxy and with the certificates of this server.
 */
const sandboxEnvNames = [
  'PATH',
  'HOME',
  'DENO_DIR',
  'HTTP_PROXY',
  'HTTPS_PROXY',
  'ALL_PROXY',
  'NO_PROXY',
  'http_proxy',
  'https_proxy',
  'all_proxy',
  'no_proxy',
  'DENO_CERT',
  'DENO_TLS_CA_STORE',
  'NODE_EXTRA_CA_CERTS',
  'SSL_CERT_FILE',
  'SSL_CERT_DIR',
];
const sandboxEnv = () => Object.fromEntries(sandboxEnvNames.map((name) => [name, process.env[name]]));

const newServer = async ({
  clientOptions,
  mcpOptions,
  req,
  res,
}: {
  clientOptions: ClientOptions;
  mcpOptions: McpOptions;
  req: express.Request;
  res: express.Response;
}): Promise<McpServer | null> => {
  // parseClientAuthHeaders throws if the Authorization header uses an unsupported
  // scheme, or if the caller sent no credentials and the operator did not allow that.
  let authOptions: Partial<ClientOptions>;
  try {
    authOptions = parseClientAuthHeaders(req, !mcpOptions.allowUnauthenticated);
  } catch (error) {
    res.set('WWW-Authenticate', 'Bearer realm="mcp"');
    res.status(401).json({
      jsonrpc: '2.0',
      error: {
        code: -32000,
        message: `Unauthorized: ${error instanceof Error ? error.message : error}`,
      },
    });
    return null;
  }

  const stainlessApiKey = getStainlessApiKey(req, mcpOptions);
  const customInstructionsPath = mcpOptions.customInstructionsPath;
  const server = await newMcpServer({ stainlessApiKey, customInstructionsPath });

  const mcpClientInfo =
    typeof req.body?.params?.clientInfo?.name === 'string' ?
      { name: req.body.params.clientInfo.name, version: String(req.body.params.clientInfo.version ?? '') }
    : undefined;

  await initMcpServer({
    server: server,
    mcpOptions,
    clientOptions: {
      ...clientOptions,
      // Belongs to this server, so the client that runs the code of a caller never has it.
      webhookKey: null,
      ...authOptions,
    },
    stainlessApiKey: stainlessApiKey,
    sandboxEnv: sandboxEnv(),
    mcpSessionId: (req as any).mcpSessionId,
    mcpClientInfo,
  });

  if (mcpClientInfo) {
    getLogger().info({ mcpSessionId: (req as any).mcpSessionId, mcpClientInfo }, 'MCP client connected');
  }

  return server;
};

const post =
  (options: { clientOptions: ClientOptions; mcpOptions: McpOptions }) =>
  async (req: express.Request, res: express.Response) => {
    const server = await newServer({ ...options, req, res });
    // If we return null, we already set the authorization error.
    if (server === null) return;
    const transport = new StreamableHTTPServerTransport();
    await server.connect(transport as any);
    await transport.handleRequest(req, res, req.body);
  };

const get = async (req: express.Request, res: express.Response) => {
  res.status(405).json({
    jsonrpc: '2.0',
    error: {
      code: -32000,
      message: 'Method not supported',
    },
  });
};

const del = async (req: express.Request, res: express.Response) => {
  res.status(405).json({
    jsonrpc: '2.0',
    error: {
      code: -32000,
      message: 'Method not supported',
    },
  });
};

const redactHeaders = (headers: Record<string, any>) => {
  const hiddenHeaders = /auth|cookie|key|token|x-stainless-mcp-client-envs/i;
  const filtered = { ...headers };
  Object.keys(filtered).forEach((key) => {
    if (hiddenHeaders.test(key)) {
      filtered[key] = '[REDACTED]';
    }
  });
  return filtered;
};

/**
 * Returns a URL for a `host` or `host:port` value.
 */
const urlOf = (host: string): string => `http://${isIPv6(host) ? `[${host}]` : host}`;

/**
 * Returns the host names in the values of `--allowed-hosts`, in the form that a URL has.
 * Each value is a comma-separated list of host names or URLs.
 */
const parseAllowedHosts = (values: string[]): string[] =>
  values
    .flatMap((value) => value.split(','))
    .map((part) => {
      const entry = part.trim();
      // The URL parser reads the scheme of `ftp://name` as a host, and ignores line breaks.
      const host =
        isIPv6(entry) ? entry : /^(?:https?:\/\/)?([^\s/?#@\\]*[^\s/?#@\\:])(?:[/?#]\S*)?$/i.exec(entry)?.[1];
      const url = urlOf(host ?? '');
      const hostname = URL.canParse(url) ? new URL(url).hostname : '';
      // The URL parser also accepts `*.example.com`, but a wildcard matches nothing here.
      if (!/^(?:\[.+\]|[\w-]+(?:\.[\w-]+)*)$/.test(hostname)) {
        throw new Error(
          `Invalid host name in --allowed-hosts (MCP_SERVER_ALLOWED_HOSTS): ${JSON.stringify(entry)}`,
        );
      }
      return hostname;
    });

/**
 * Refuses requests from web pages of other hosts. Clients that are not browsers send no Origin.
 */
const originValidation =
  (allowedHostnames: string[]): express.RequestHandler =>
  (req, res, next) => {
    const { origin } = req.headers;
    if (
      origin === undefined ||
      (URL.canParse(origin) && allowedHostnames.includes(new URL(origin).hostname))
    ) {
      next();
      return;
    }
    res.status(403).json({
      jsonrpc: '2.0',
      error: {
        code: -32000,
        message: `Invalid Origin: ${origin}`,
      },
      id: null,
    });
  };

export const streamableHTTPApp = ({
  clientOptions = {},
  mcpOptions,
  host = '127.0.0.1',
  unixSocket = false,
}: {
  clientOptions?: ClientOptions;
  mcpOptions: McpOptions;
  host?: string | undefined;
  unixSocket?: boolean | undefined;
}): express.Express => {
  const app = express();
  app.set('query parser', 'extended');
  app.use(express.json());
  app.use((req: express.Request, res: express.Response, next: express.NextFunction) => {
    const existing = req.headers['mcp-session-id'];
    const sessionId = (Array.isArray(existing) ? existing[0] : existing) || crypto.randomUUID();
    (req as any).mcpSessionId = sessionId;
    const origWriteHead = res.writeHead.bind(res);
    res.writeHead = function (statusCode: number, ...rest: any[]) {
      res.setHeader('mcp-session-id', sessionId);
      return origWriteHead(statusCode, ...rest);
    } as typeof res.writeHead;
    next();
  });
  app.use(
    pinoHttp({
      logger: getLogger(),
      customProps: (req) => ({
        mcpSessionId: (req as any).mcpSessionId,
      }),
      customLogLevel: (req, res) => {
        if (res.statusCode >= 500) {
          return 'error';
        } else if (res.statusCode >= 400) {
          return 'warn';
        }
        return 'info';
      },
      customSuccessMessage: function (req, res) {
        return `Request ${req.method} to ${req.url} completed with status ${res.statusCode}`;
      },
      customErrorMessage: function (req, res, err) {
        return `Request ${req.method} to ${req.url} errored with status ${res.statusCode}`;
      },
      serializers: {
        req: pino.stdSerializers.wrapRequestSerializer((req) => {
          return {
            ...req,
            headers: redactHeaders(req.raw.headers),
          };
        }),
        res: pino.stdSerializers.wrapResponseSerializer((res) => {
          return {
            ...res,
            headers: redactHeaders(res.headers),
          };
        }),
      },
    }),
  );

  // Comes before the host check, because health probes use the address of the container.
  app.get('/health', async (req: express.Request, res: express.Response) => {
    res.status(200).send('OK');
  });

  const allowedHostnames = [
    'localhost',
    '127.0.0.1',
    '[::1]',
    new URL(urlOf(host)).hostname,
    ...parseAllowedHosts(mcpOptions.allowedHosts ?? []),
  ];
  // Web pages can reach a TCP port, but not a Unix socket.
  if (!unixSocket) {
    app.use(hostHeaderValidation(allowedHostnames));
    app.use(originValidation(allowedHostnames));
  }

  app.get('/', get);
  app.post('/', post({ clientOptions, mcpOptions }));
  app.delete('/', del);

  return app;
};

export const launchStreamableHTTPServer = async ({
  mcpOptions,
  port,
  host = '127.0.0.1',
}: {
  mcpOptions: McpOptions;
  port: number | string | undefined;
  host?: string | undefined;
}): Promise<Server> => {
  // Node listens on a TCP port if the string is a number. Any other string is the path of a Unix socket.
  const unixSocket = typeof port === 'string' && !(Number(port) >= 0);
  const app = streamableHTTPApp({ mcpOptions, host, unixSocket });
  // Node ignores the host if the port is the path of a Unix socket.
  const server = app.listen(port as number, host);
  await once(server, 'listening');
  const address = server.address();

  const logger = getLogger();

  if (typeof address === 'string') {
    logger.info(`MCP Server running on streamable HTTP at ${address}`);
  } else {
    logger.info(`MCP Server running on streamable HTTP on port ${address?.port} of ${host}`);
  }
  if (mcpOptions.allowUnauthenticated) {
    logger.warn('Requests without credentials are allowed, and use the API key of this server');
  }

  return server;
};
