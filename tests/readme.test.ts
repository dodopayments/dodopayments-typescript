import { readFileSync } from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const root = path.resolve(__dirname, '..');
const readme = readFileSync(path.join(root, 'README.md'), 'utf8');

// What the samples use and this repository does not install
const stubs = `
  declare module 'my-fetch';
  declare module 'pino';
  declare module 'undici';
  declare const Deno: any;
  // the options that Bun and Deno add
  interface RequestInit { proxy?: string; client?: unknown }
`;

test('the README names the next minimum version of Node.js', () => {
  expect(readme).toContain('needs Node.js 22 or later');
});

test('the TypeScript and JavaScript samples in the README compile', () => {
  const files = new Map([[path.join(root, 'readme-stubs.d.ts'), stubs]]);
  for (const { 1: sample = '', index } of readme.matchAll(/^```(?:ts|js)\n([^]*?)^```$/gm)) {
    const line = readme.slice(0, index).split('\n').length;
    // The empty lines give the errors the line numbers of the README
    let code = '\n'.repeat(line) + sample;
    // Some samples leave out the lines that the first sample has
    if (!/^import DodoPayments /m.test(code)) code += `import DodoPayments from 'dodopayments';\n`;
    if (!/^const client /m.test(code)) code += 'declare const client: DodoPayments;\n';
    files.set(path.join(root, `readme-sample-${line}.ts`), code);
  }

  const { config } = ts.readConfigFile(path.join(root, 'tsconfig.json'), ts.sys.readFile);
  const { options } = ts.parseJsonConfigFileContent(config, ts.sys, root);
  options.module = ts.ModuleKind.ESNext; // for the top-level await
  options.paths = { ...options.paths, 'npm:dodopayments': ['./src/index.ts'] };
  const host = ts.createCompilerHost(options);
  const { readFile } = host;
  host.readFile = (file) => files.get(file) ?? readFile(file);
  const program = ts.createProgram([...files.keys()], options, host);

  const errors = [...files.keys()]
    .flatMap((file) => ts.getPreEmitDiagnostics(program, program.getSourceFile(file)))
    .map(({ file, start, messageText }) => {
      const line = file && ts.getLineAndCharacterOfPosition(file, start!).line + 1;
      return `README.md:${line} ${ts.flattenDiagnosticMessageText(messageText, '\n')}`;
    });
  expect(files.size).toBeGreaterThan(1);
  expect(errors).toEqual([]);
}, 60_000);
