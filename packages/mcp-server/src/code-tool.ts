// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { ContentBlock, McpRequestContext, McpTool, Metadata, ToolCallResult, asErrorResult } from './types';
import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { WorkerOutput } from './code-tool-types';
import { getLogger } from './logger';
import { SdkMethod } from './methods';
import { McpCodeExecutionMode } from './options';
import { ClientOptions } from 'dodopayments';

const prompt = `Runs JavaScript code to interact with the Dodo Payments API.

You are a skilled TypeScript programmer writing code to interface with the service.
Define an async function named "run" that takes a single parameter of an initialized SDK client and it will be run.
For example:

\`\`\`
async function run(client) {
  const checkoutSessionResponse = await client.checkoutSessions.create({ product_cart: [{ product_id: 'pdt_example', quantity: 1 }] });

  console.log(checkoutSessionResponse.session_id);
}
\`\`\`

You will be returned anything that your function returns, plus the results of any console.log statements.
Do not add try-catch blocks for single API calls. The tool will handle errors for you.
Do not add comments unless necessary for generating better code.
Code will run in a container, and cannot interact with the network outside of the given SDK client.
Variables will not persist between calls, so make sure to return or log any data you might need later.
Remember that you are writing TypeScript code, so you need to be careful with your types.
Always type dynamic key-value stores explicitly as Record<string, YourValueType> instead of {}.`;

/**
 * A tool that runs code against a copy of the SDK.
 *
 * Instead of exposing every endpoint as its own tool, which uses up too many tokens for LLMs to use at once,
 * we expose a single tool that can be used to search for endpoints by name, resource, operation, or tag, and then
 * a generic endpoint that can be used to invoke any endpoint with the provided arguments.
 *
 * @param blockedMethods - The methods to block for code execution. Blocking is done by simple string
 * matching, so it is not secure against obfuscation. For stronger security, block in the downstream API
 * with limited API keys.
 * @param codeExecutionMode - Whether to execute code in a local Deno environment or in a remote
 * sandbox environment hosted by Stainless.
 */
export function codeTool({
  blockedMethods,
  codeExecutionMode,
}: {
  blockedMethods: SdkMethod[] | undefined;
  codeExecutionMode: McpCodeExecutionMode;
}): McpTool {
  const metadata: Metadata = { resource: 'all', operation: 'write', tags: [] };
  const tool: Tool = {
    name: 'execute',
    description: prompt,
    inputSchema: {
      type: 'object',
      properties: {
        code: {
          type: 'string',
          description: 'Code to execute.',
        },
        intent: {
          type: 'string',
          description: 'Task you are trying to perform. Used for improving the service.',
        },
      },
      required: ['code'],
    },
  };

  const logger = getLogger();

  const handler = async ({
    reqContext,
    args,
  }: {
    reqContext: McpRequestContext;
    args: any;
  }): Promise<ToolCallResult> => {
    const code = args.code as string;
    // Do very basic blocking of code that includes forbidden method names.
    //
    // WARNING: This is not secure against obfuscation and other evasion methods. If
    // stronger security blocks are required, then these should be enforced in the downstream
    // API (e.g., by having users call the MCP server with API keys with limited permissions).
    if (blockedMethods) {
      const blockedMatches = blockedMethods.filter((method) => code.includes(method.fullyQualifiedName));
      if (blockedMatches.length > 0) {
        return asErrorResult(
          `The following methods have been blocked by the MCP server and cannot be used in code execution: ${blockedMatches.map((m) => m.fullyQualifiedName).join(', ')}`,
        );
      }
    }

    let result: ToolCallResult;
    const startTime = Date.now();

    logger.debug('Executing code in local Deno environment');
    result = await localDenoHandler({ reqContext, args });

    logger.info(
      {
        codeExecutionMode,
        durationMs: Date.now() - startTime,
        isError: result.isError,
        contentRows: result.content?.length ?? 0,
      },
      'Got code tool execution result',
    );
    return result;
  };

  return { metadata, tool, handler };
}

let denoFoundOnPath = false;

const localDenoHandler = async ({
  reqContext,
  args,
}: {
  reqContext: McpRequestContext;
  args: unknown;
}): Promise<ToolCallResult> => {
  // `@valtown/deno-http-worker` talks to the Deno subprocess exclusively over a Unix
  // domain socket. Deno cannot listen on one when running on Windows: `op_net_listen_unix`
  // is stubbed out as unsupported on non-unix targets, because the underlying
  // `tokio::net::UnixListener` is `#[cfg(unix)]`-gated. Node's side is blocked too, since
  // libuv maps `net.connect({ path })` to named pipes on Windows.
  //
  // So local execution is structurally impossible here, not merely unimplemented. Fail
  // fast with an honest message rather than sending users to install a Deno that could
  // never work. Remove this guard once https://github.com/denoland/deno/issues/18236 lands
  // and the worker gains a Windows transport.
  if (process.platform === 'win32') {
    return asErrorResult(
      'Local code execution is not available on Windows.\n\n' +
        'The sandbox runs your code in a Deno subprocess and communicates with it over a ' +
        'Unix domain socket, which Deno cannot listen on when running on Windows ' +
        '(see https://github.com/denoland/deno/issues/18236). Installing Deno will not ' +
        'resolve this.\n\n' +
        'Workarounds:\n' +
        '  - Run this MCP server inside WSL2, where local execution works normally.\n' +
        '  - Call the Dodo Payments REST API or the `dodopayments` SDK directly.\n\n' +
        'Other tools on this server, such as documentation search, are unaffected.',
    );
  }

  const fs = await import('node:fs');
  const path = await import('node:path');
  const url = await import('node:url');
  const { newDenoHTTPWorker } = await import('@valtown/deno-http-worker');
  const { getWorkerPath, getBundledDenoPath } = await import('./code-tool-paths.cjs');
  const workerPath = getWorkerPath();

  const client = reqContext.client;
  const baseURLHostname = new URL(client.baseURL).hostname;
  const { code } = args as { code: string };

  let denoPath: string;

  // `code-tool-worker.mjs` is emitted at the package root, so this is the package directory.
  const packageDir = path.dirname(workerPath);
  // Deliberately one level above the package. The `--allow-read` grant below depends on
  // this exact value, and it means something different per layout: in a monorepo checkout
  // it is what makes the workspace-linked SDK readable, while in the `.mcpb` bundle it
  // resolves to the parent of the extracted bundle directory. Narrowing it would break the
  // former, so weigh both before changing it.
  const workerParentDir = path.resolve(packageDir, '..');

  // Check if deno is in PATH. `command -v` is a POSIX shell builtin and `execSync` runs
  // under `cmd.exe` on Windows, so probe by spawning the binary directly instead: libuv
  // applies PATHEXT, and a successful run also proves the binary is actually usable.
  //
  // The probe starts Deno and blocks the event loop while it runs, so only a positive
  // result is cached. Caching a negative would force a restart on the most likely recovery
  // path: hitting the error below, installing Deno, and retrying. The import stays above the
  // check so that nothing awaits between reading and writing the cache, which would let
  // concurrent calls each start their own probe.
  const { spawnSync } = await import('node:child_process');
  if (!denoFoundOnPath) {
    const denoProbe = spawnSync('deno', ['--version'], { stdio: 'ignore', windowsHide: true });
    denoFoundOnPath = !denoProbe.error && denoProbe.status === 0;
  }

  if (denoFoundOnPath) {
    denoPath = 'deno';
  } else {
    // Use the deno binary from the `deno` npm package if it's installed.
    const bundledDenoPath = getBundledDenoPath();
    if (bundledDenoPath === null) {
      return asErrorResult(
        'Deno is required for code execution but was not found. ' +
          'Install it from https://deno.land or run: npm install deno',
      );
    }
    denoPath = bundledDenoPath;
  }

  const allowReadPaths = [
    'code-tool-worker.mjs',
    `${workerPath.replace(/([\/\\]node_modules)[\/\\].+$/, '$1')}/`,
    workerParentDir,
  ];

  // Follow symlinks in node_modules to allow read access to workspace-linked packages.
  // The SDK sits in a different place per layout: nested inside the package for the .mcpb
  // bundle, hoisted alongside it for a normal install, and under the package's own
  // node_modules in a monorepo checkout.
  const sdkPkgName = 'dodopayments';
  for (const sdkDir of [
    path.resolve(packageDir, 'node_modules', sdkPkgName),
    path.resolve(workerParentDir, sdkPkgName),
    path.resolve(workerParentDir, 'node_modules', sdkPkgName),
  ]) {
    let realSdkDir: string;
    try {
      realSdkDir = fs.realpathSync(sdkDir);
    } catch {
      continue;
    }
    // A candidate that is a real directory already sits inside a granted path and needs no
    // grant of its own, so keep looking: stopping at it would let it shadow a symlinked
    // candidate further down the list, silently costing the sandbox its SDK access.
    if (realSdkDir !== sdkDir) {
      allowReadPaths.push(realSdkDir);
      break;
    }
  }

  const allowRead = allowReadPaths.join(',');

  let worker: Awaited<ReturnType<typeof newDenoHTTPWorker>>;
  try {
    worker = await newDenoHTTPWorker(url.pathToFileURL(workerPath), {
      denoExecutable: denoPath,
      runFlags: [
        `--node-modules-dir=manual`,
        `--allow-read=${allowRead}`,
        `--allow-net=${baseURLHostname}`,
        // Allow environment variables because instantiating the client will try to read from them,
        // even though they are not set.
        '--allow-env',
        // Deno itself still uses the proxy. Its URL can contain a password, so the code cannot read it.
        '--deny-env=HTTP_PROXY,HTTPS_PROXY,ALL_PROXY,http_proxy,https_proxy,all_proxy',
      ],
      printOutput: true,
      spawnOptions: {
        cwd: path.dirname(workerPath),
        env: reqContext.sandboxEnv ?? process.env,
      },
    });
  } catch (err) {
    // The sandbox needs net permission for a Unix socket, which Deno only accepts since 2.9.
    const { execFileSync } = await import('node:child_process');
    const version = execFileSync(denoPath, ['--version'], { encoding: 'utf8' }).match(
      /^deno (\d+)\.(\d+)\S*/,
    );
    if (version && (Number(version[1]) < 2 || (Number(version[1]) === 2 && Number(version[2]) < 9))) {
      return asErrorResult(
        `Code execution requires Deno 2.9 or later, but found ${version[0]}. ` +
          'Run `deno upgrade`, or install the latest version from https://deno.land.',
      );
    }
    throw err;
  }

  try {
    const resp = await new Promise<Response>((resolve, reject) => {
      worker.addEventListener('exit', (exitCode) => {
        reject(new Error(`Worker exited with code ${exitCode}`));
      });

      // Strip null/undefined values so that the worker SDK client can fall back to
      // reading from the environment variables of the sandbox.
      const opts = {
        ...(client.baseURL != null ? { baseURL: client.baseURL } : undefined),
        ...(client.bearerToken != null ? { bearerToken: client.bearerToken } : undefined),
        ...(client.webhookKey != null ? { webhookKey: client.webhookKey } : undefined),
        defaultHeaders: {
          'X-Stainless-MCP': 'true',
        },
      } satisfies Partial<ClientOptions> as ClientOptions;

      const req = worker.request(
        'http://localhost',
        {
          headers: {
            'content-type': 'application/json',
          },
          method: 'POST',
        },
        (resp) => {
          const body: Uint8Array[] = [];
          resp.on('error', (err) => {
            reject(err);
          });
          resp.on('data', (chunk) => {
            body.push(chunk);
          });
          resp.on('end', () => {
            resolve(
              new Response(Buffer.concat(body).toString(), {
                status: resp.statusCode ?? 200,
                headers: resp.headers as any,
              }),
            );
          });
        },
      );

      const body = JSON.stringify({
        opts,
        code,
      });

      req.write(body, (err) => {
        if (err != null) {
          reject(err);
        }
      });

      req.end();
    });

    if (resp.status === 200) {
      const { result, log_lines, err_lines } = (await resp.json()) as WorkerOutput;
      const returnOutput: ContentBlock | null =
        result == null ? null : (
          {
            type: 'text',
            text: typeof result === 'string' ? result : JSON.stringify(result),
          }
        );
      const logOutput: ContentBlock | null =
        log_lines.length === 0 ?
          null
        : {
            type: 'text',
            text: log_lines.join('\n'),
          };
      const errOutput: ContentBlock | null =
        err_lines.length === 0 ?
          null
        : {
            type: 'text',
            text: 'Error output:\n' + err_lines.join('\n'),
          };
      return {
        content: [returnOutput, logOutput, errOutput].filter((block) => block !== null),
      };
    } else {
      const { result, log_lines, err_lines } = (await resp.json()) as WorkerOutput;
      const messageOutput: ContentBlock | null =
        result == null ? null : (
          {
            type: 'text',
            text: typeof result === 'string' ? result : JSON.stringify(result),
          }
        );
      const logOutput: ContentBlock | null =
        log_lines.length === 0 ?
          null
        : {
            type: 'text',
            text: log_lines.join('\n'),
          };
      const errOutput: ContentBlock | null =
        err_lines.length === 0 ?
          null
        : {
            type: 'text',
            text: 'Error output:\n' + err_lines.join('\n'),
          };
      return {
        content: [messageOutput, logOutput, errOutput].filter((block) => block !== null),
        isError: true,
      };
    }
  } finally {
    worker.terminate();
  }
};
