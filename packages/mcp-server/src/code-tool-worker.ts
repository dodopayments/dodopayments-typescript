// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import path from 'node:path';
import util from 'node:util';
import Fuse from 'fuse.js';
import ts from 'typescript';
import { WorkerOutput } from './code-tool-types';
import { DodoPayments, ClientOptions } from 'dodopayments';

async function tseval(code: string) {
  return import('data:application/typescript;charset=utf-8;base64,' + Buffer.from(code).toString('base64'));
}

function getRunFunctionSource(code: string): {
  type: 'declaration' | 'expression';
  client: string | undefined;
  code: string;
} | null {
  const sourceFile = ts.createSourceFile('code.ts', code, ts.ScriptTarget.Latest, true);
  const printer = ts.createPrinter();

  for (const statement of sourceFile.statements) {
    // Check for top-level function declarations
    if (ts.isFunctionDeclaration(statement)) {
      if (statement.name?.text === 'run') {
        return {
          type: 'declaration',
          client: statement.parameters[0]?.name.getText(),
          code: printer.printNode(ts.EmitHint.Unspecified, statement.body!, sourceFile),
        };
      }
    }

    // Check for variable declarations: const run = () => {} or const run = function() {}
    if (ts.isVariableStatement(statement)) {
      for (const declaration of statement.declarationList.declarations) {
        if (
          ts.isIdentifier(declaration.name) &&
          declaration.name.text === 'run' &&
          // Check if it's initialized with a function
          declaration.initializer &&
          (ts.isFunctionExpression(declaration.initializer) || ts.isArrowFunction(declaration.initializer))
        ) {
          return {
            type: 'expression',
            client: declaration.initializer.parameters[0]?.name.getText(),
            code: printer.printNode(ts.EmitHint.Unspecified, declaration.initializer, sourceFile),
          };
        }
      }
    }
  }

  return null;
}

function getTSDiagnostics(code: string): string[] {
  const functionSource = getRunFunctionSource(code)!;
  const codeWithImport = [
    'import { DodoPayments } from "dodopayments";',
    functionSource.type === 'declaration' ?
      `async function run(${functionSource.client}: DodoPayments)`
    : `const run: (${functionSource.client}: DodoPayments) => Promise<unknown> =`,
    functionSource.code,
  ].join('\n');
  const sourcePath = path.resolve('code.ts');
  const ast = ts.createSourceFile(sourcePath, codeWithImport, ts.ScriptTarget.Latest, true);
  const options = ts.getDefaultCompilerOptions();
  options.target = ts.ScriptTarget.Latest;
  options.module = ts.ModuleKind.NodeNext;
  options.moduleResolution = ts.ModuleResolutionKind.NodeNext;
  const host = ts.createCompilerHost(options, true);
  const newHost: typeof host = {
    ...host,
    getSourceFile: (...args) => {
      if (path.resolve(args[0]) === sourcePath) {
        return ast;
      }
      return host.getSourceFile(...args);
    },
    readFile: (...args) => {
      if (path.resolve(args[0]) === sourcePath) {
        return codeWithImport;
      }
      return host.readFile(...args);
    },
    fileExists: (...args) => {
      if (path.resolve(args[0]) === sourcePath) {
        return true;
      }
      return host.fileExists(...args);
    },
  };
  const program = ts.createProgram({
    options,
    rootNames: [sourcePath],
    host: newHost,
  });
  const diagnostics = ts.getPreEmitDiagnostics(program, ast);
  return diagnostics.map((d) => {
    const message = ts.flattenDiagnosticMessageText(d.messageText, '\n');
    if (!d.file || !d.start) return `- ${message}`;
    const { line: lineNumber } = ts.getLineAndCharacterOfPosition(d.file, d.start);
    const line = codeWithImport.split('\n').at(lineNumber)?.trim();
    return line ? `- ${message}\n    ${line}` : `- ${message}`;
  });
}

const fuse = new Fuse(
  [
    'client.checkoutSessions.create',
    'client.checkoutSessions.expire',
    'client.checkoutSessions.preview',
    'client.checkoutSessions.retrieve',
    'client.payments.cancel',
    'client.payments.create',
    'client.payments.list',
    'client.payments.retrieve',
    'client.payments.retrieveLineItems',
    'client.payments.retrieveRetryState',
    'client.payments.retry',
    'client.subscriptions.cancelChangePlan',
    'client.subscriptions.changePlan',
    'client.subscriptions.charge',
    'client.subscriptions.create',
    'client.subscriptions.list',
    'client.subscriptions.previewChangePlan',
    'client.subscriptions.retrieve',
    'client.subscriptions.retrieveCreditUsage',
    'client.subscriptions.retrieveUpcomingInvoice',
    'client.subscriptions.retrieveUsageHistory',
    'client.subscriptions.startTrial',
    'client.subscriptions.update',
    'client.subscriptions.updatePaymentMethod',
    'client.invoices.addNote',
    'client.invoices.create',
    'client.invoices.createHostedLink',
    'client.invoices.delete',
    'client.invoices.duplicate',
    'client.invoices.finalize',
    'client.invoices.list',
    'client.invoices.listEvents',
    'client.invoices.markUncollectable',
    'client.invoices.preview',
    'client.invoices.previewExisting',
    'client.invoices.retrieve',
    'client.invoices.retry',
    'client.invoices.send',
    'client.invoices.update',
    'client.invoices.updateDunning',
    'client.invoices.void',
    'client.invoices.payments.retrieve',
    'client.invoices.payments.retrievePayout',
    'client.invoices.payments.retrieveRefund',
    'client.licenses.activate',
    'client.licenses.deactivate',
    'client.licenses.validate',
    'client.licenseKeys.create',
    'client.licenseKeys.list',
    'client.licenseKeys.retrieve',
    'client.licenseKeys.update',
    'client.licenseKeyInstances.list',
    'client.licenseKeyInstances.retrieve',
    'client.licenseKeyInstances.update',
    'client.customers.create',
    'client.customers.deletePaymentMethod',
    'client.customers.list',
    'client.customers.listCreditEntitlements',
    'client.customers.listEntitlementGrants',
    'client.customers.listEntitlements',
    'client.customers.retrieve',
    'client.customers.retrievePaymentMethods',
    'client.customers.update',
    'client.customers.customerPortal.create',
    'client.customers.wallets.list',
    'client.customers.wallets.ledgerEntries.create',
    'client.customers.wallets.ledgerEntries.list',
    'client.customers.emails.list',
    'client.customers.emails.retrieveBody',
    'client.blocklist.customers.create',
    'client.blocklist.customers.delete',
    'client.blocklist.customers.list',
    'client.blocklist.customers.retrieve',
    'client.blocklist.customers.notes.create',
    'client.blocklist.customers.notes.update',
    'client.refunds.create',
    'client.refunds.list',
    'client.refunds.retrieve',
    'client.disputes.accept',
    'client.disputes.challenge',
    'client.disputes.list',
    'client.disputes.retrieve',
    'client.disputes.evidences.list',
    'client.disputes.evidences.retrieve',
    'client.disputes.evidenceFiles.create',
    'client.payouts.list',
    'client.payouts.breakup.retrieve',
    'client.payouts.breakup.details.downloadCsv',
    'client.payouts.breakup.details.downloadXlsx',
    'client.payouts.breakup.details.list',
    'client.products.archive',
    'client.products.create',
    'client.products.list',
    'client.products.retrieve',
    'client.products.unarchive',
    'client.products.update',
    'client.products.updateFiles',
    'client.products.translations.delete',
    'client.products.translations.list',
    'client.products.translations.update',
    'client.products.images.update',
    'client.products.shortLinks.create',
    'client.products.shortLinks.list',
    'client.products.localizedPrices.archive',
    'client.products.localizedPrices.create',
    'client.products.localizedPrices.list',
    'client.products.localizedPrices.retrieve',
    'client.products.localizedPrices.update',
    'client.misc.listLocales',
    'client.misc.listSupportedCountries',
    'client.discounts.create',
    'client.discounts.delete',
    'client.discounts.list',
    'client.discounts.retrieve',
    'client.discounts.retrieveByCode',
    'client.discounts.retrieveReservations',
    'client.discounts.update',
    'client.upsellFunnels.archive',
    'client.upsellFunnels.create',
    'client.upsellFunnels.list',
    'client.upsellFunnels.publish',
    'client.upsellFunnels.restore',
    'client.upsellFunnels.retrieve',
    'client.upsellFunnels.retrieveProductOptions',
    'client.upsellFunnels.retrieveReport',
    'client.upsellFunnels.unpublish',
    'client.upsellFunnels.update',
    'client.upsellFunnels.updateDraft',
    'client.upsellJourneys.retrieve',
    'client.addons.create',
    'client.addons.delete',
    'client.addons.list',
    'client.addons.retrieve',
    'client.addons.unarchive',
    'client.addons.update',
    'client.addons.updateImages',
    'client.addons.translations.delete',
    'client.addons.translations.list',
    'client.addons.translations.update',
    'client.brands.archive',
    'client.brands.create',
    'client.brands.list',
    'client.brands.retrieve',
    'client.brands.update',
    'client.brands.updateImages',
    'client.brands.policies.retrieve',
    'client.brands.policies.update',
    'client.webhooks.create',
    'client.webhooks.delete',
    'client.webhooks.list',
    'client.webhooks.retrieve',
    'client.webhooks.retrieveSecret',
    'client.webhooks.unsafeUnwrap',
    'client.webhooks.unwrap',
    'client.webhooks.update',
    'client.webhooks.headers.retrieve',
    'client.webhooks.headers.update',
    'client.usageEvents.ingest',
    'client.usageEvents.list',
    'client.usageEvents.retrieve',
    'client.meters.archive',
    'client.meters.create',
    'client.meters.list',
    'client.meters.retrieve',
    'client.meters.unarchive',
    'client.meters.update',
    'client.meters.translations.delete',
    'client.meters.translations.list',
    'client.meters.translations.update',
    'client.balances.retrieveLedger',
    'client.creditEntitlements.create',
    'client.creditEntitlements.delete',
    'client.creditEntitlements.list',
    'client.creditEntitlements.retrieve',
    'client.creditEntitlements.undelete',
    'client.creditEntitlements.update',
    'client.creditEntitlements.translations.delete',
    'client.creditEntitlements.translations.list',
    'client.creditEntitlements.translations.update',
    'client.creditEntitlements.balances.createLedgerEntry',
    'client.creditEntitlements.balances.list',
    'client.creditEntitlements.balances.listGrants',
    'client.creditEntitlements.balances.listLedger',
    'client.creditEntitlements.balances.retrieve',
    'client.entitlements.create',
    'client.entitlements.delete',
    'client.entitlements.list',
    'client.entitlements.retrieve',
    'client.entitlements.update',
    'client.entitlements.translations.delete',
    'client.entitlements.translations.list',
    'client.entitlements.translations.update',
    'client.entitlements.files.delete',
    'client.entitlements.files.upload',
    'client.entitlements.grants.create',
    'client.entitlements.grants.fulfillLicenseKey',
    'client.entitlements.grants.list',
    'client.entitlements.grants.listAll',
    'client.entitlements.grants.revoke',
    'client.entitlements.grants.update',
    'client.productCollections.create',
    'client.productCollections.delete',
    'client.productCollections.list',
    'client.productCollections.retrieve',
    'client.productCollections.unarchive',
    'client.productCollections.update',
    'client.productCollections.updateImages',
    'client.productCollections.translations.delete',
    'client.productCollections.translations.list',
    'client.productCollections.translations.update',
    'client.productCollections.groups.create',
    'client.productCollections.groups.delete',
    'client.productCollections.groups.update',
    'client.productCollections.groups.items.create',
    'client.productCollections.groups.items.delete',
    'client.productCollections.groups.items.update',
    'client.moderation.retrieveUsage',
    'client.moderation.screen',
    'client.appInstallation.retrieveSettings',
    'client.auditLogs.list',
    'client.auditLogs.retrieve',
    'client.securityHistory.list',
    'client.me.retrieve',
  ],
  { threshold: 1, shouldSort: true },
);

function getMethodSuggestions(fullyQualifiedMethodName: string): string[] {
  return fuse
    .search(fullyQualifiedMethodName)
    .map(({ item }) => item)
    .slice(0, 5);
}

const proxyToObj = new WeakMap<any, any>();
const objToProxy = new WeakMap<any, any>();

type ClientProxyConfig = {
  path: string[];
  isBelievedBad?: boolean;
};

function makeSdkProxy<T extends object>(obj: T, { path, isBelievedBad = false }: ClientProxyConfig): T {
  let proxy: T = objToProxy.get(obj);

  if (!proxy) {
    proxy = new Proxy(obj, {
      get(target, prop, receiver) {
        const propPath = [...path, String(prop)];
        const value = Reflect.get(target, prop, receiver);

        if (isBelievedBad || (!(prop in target) && value === undefined)) {
          // If we're accessing a path that doesn't exist, it will probably eventually error.
          // Let's proxy it and mark it bad so that we can control the error message.
          // We proxy an empty class so that an invocation or construction attempt is possible.
          return makeSdkProxy(class {}, { path: propPath, isBelievedBad: true });
        }

        if (value !== null && (typeof value === 'object' || typeof value === 'function')) {
          return makeSdkProxy(value, { path: propPath, isBelievedBad });
        }

        return value;
      },

      apply(target, thisArg, args) {
        if (isBelievedBad || typeof target !== 'function') {
          const fullyQualifiedMethodName = path.join('.');
          const suggestions = getMethodSuggestions(fullyQualifiedMethodName);
          throw new Error(
            `${fullyQualifiedMethodName} is not a function. Did you mean: ${suggestions.join(', ')}`,
          );
        }

        return Reflect.apply(target, proxyToObj.get(thisArg) ?? thisArg, args);
      },

      construct(target, args, newTarget) {
        if (isBelievedBad || typeof target !== 'function') {
          const fullyQualifiedMethodName = path.join('.');
          const suggestions = getMethodSuggestions(fullyQualifiedMethodName);
          throw new Error(
            `${fullyQualifiedMethodName} is not a constructor. Did you mean: ${suggestions.join(', ')}`,
          );
        }

        return Reflect.construct(target, args, newTarget);
      },
    });

    objToProxy.set(obj, proxy);
    proxyToObj.set(proxy, obj);
  }

  return proxy;
}

function parseError(code: string, error: unknown): string | undefined {
  if (!(error instanceof Error)) return;
  const cause = error.cause instanceof Error ? `: ${error.cause.message}` : '';
  const message = error.name ? `${error.name}: ${error.message}${cause}` : `${error.message}${cause}`;
  try {
    // Deno uses V8; the first "<anonymous>:LINE:COLUMN" is the top of stack.
    const lineNumber = error.stack?.match(/<anonymous>:([0-9]+):[0-9]+/)?.[1];
    // -1 for the zero-based indexing
    const line =
      lineNumber &&
      code
        .split('\n')
        .at(parseInt(lineNumber, 10) - 1)
        ?.trim();
    return line ? `${message}\n  at line ${lineNumber}\n    ${line}` : message;
  } catch {
    return message;
  }
}

const fetch = async (req: Request): Promise<Response> => {
  const { opts, code } = (await req.json()) as { opts: ClientOptions; code: string };

  const runFunctionSource = code ? getRunFunctionSource(code) : null;
  if (!runFunctionSource) {
    const message =
      code ?
        'The code is missing a top-level `run` function.'
      : 'The code argument is missing. Provide one containing a top-level `run` function.';
    return Response.json(
      {
        is_error: true,
        result: `${message} Write code within this template:\n\n\`\`\`\nasync function run(client) {\n  // Fill this out\n}\n\`\`\``,
        log_lines: [],
        err_lines: [],
      } satisfies WorkerOutput,
      { status: 400, statusText: 'Code execution error' },
    );
  }

  const diagnostics = getTSDiagnostics(code);
  if (diagnostics.length > 0) {
    return Response.json(
      {
        is_error: true,
        result: `The code contains TypeScript diagnostics:\n${diagnostics.join('\n')}`,
        log_lines: [],
        err_lines: [],
      } satisfies WorkerOutput,
      { status: 400, statusText: 'Code execution error' },
    );
  }

  const client = new DodoPayments({
    ...opts,
  });

  const log_lines: string[] = [];
  const err_lines: string[] = [];
  const originalConsole = globalThis.console;
  globalThis.console = {
    ...originalConsole,
    log: (...args: unknown[]) => {
      log_lines.push(util.format(...args));
    },
    error: (...args: unknown[]) => {
      err_lines.push(util.format(...args));
    },
  };
  try {
    let run_ = async (client: any) => {};
    run_ = (await tseval(`${code}\nexport default run;`)).default;
    const result = await run_(makeSdkProxy(client, { path: ['client'] }));
    return Response.json({
      is_error: false,
      result,
      log_lines,
      err_lines,
    } satisfies WorkerOutput);
  } catch (e) {
    return Response.json(
      {
        is_error: true,
        result: parseError(code, e),
        log_lines,
        err_lines,
      } satisfies WorkerOutput,
      { status: 400, statusText: 'Code execution error' },
    );
  } finally {
    globalThis.console = originalConsole;
  }
};

export default { fetch };
