/** Type-checks generated TSX against the repository's `index.d.ts`. */
import path from 'node:path';
import ts from 'typescript';
import { ROOT } from './dom.ts';

export const typecheck = (files: Record<string, string>): Record<string, string[]> => {
  const dir = path.join(ROOT, 'mcp/__virtual__');
  const virtual = new Map(Object.entries(files).map(([n, code]) => [path.join(dir, `${n.replace(/\W+/g, '_')}.tsx`), { n, code }]));
  // Published packages have one stub per subpath. `dist/` holds the same stubs.
  const options: ts.CompilerOptions = {
    target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler,
    lib: ['lib.es2022.d.ts', 'lib.dom.d.ts', 'lib.dom.iterable.d.ts'], jsx: ts.JsxEmit.ReactJSX,
    strict: true, noEmit: true, skipLibCheck: true, types: [], noUnusedLocals: true, noUnusedParameters: true,
    paths: {
      'meticulous-ui': [path.join(ROOT, 'dist/index.d.ts')],
      'meticulous-ui/components/Icons/*': [path.join(ROOT, 'dist/components/Icons/*.d.ts')],
      'meticulous-ui/components/*': [path.join(ROOT, 'dist/components/*/index.d.ts')],
      'meticulous-ui/tokens': [path.join(ROOT, 'dist/tokens/index.d.ts')],
      'meticulous-ui/colors': [path.join(ROOT, 'dist/colors/index.d.ts')],
      'meticulous-ui/*': [path.join(ROOT, 'dist/*.d.ts')],
    },
  };
  const host = ts.createCompilerHost(options);
  const { getSourceFile, fileExists, readFile } = host;
  host.fileExists = (f) => virtual.has(f) || fileExists(f);
  host.readFile = (f) => virtual.get(f)?.code ?? readFile(f);
  host.getSourceFile = (f, v) => (virtual.has(f) ? ts.createSourceFile(f, virtual.get(f)!.code, v, true) : getSourceFile(f, v));
  const program = ts.createProgram([...virtual.keys()], options, host);
  return Object.fromEntries(
    [...virtual].map(([file, { n }]) => {
      const source = program.getSourceFile(file)!;
      const found = [...program.getSyntacticDiagnostics(source), ...program.getSemanticDiagnostics(source)];
      return [n, found.map((d) => `${source.getLineAndCharacterOfPosition(d.start ?? 0).line + 1}: ${ts.flattenDiagnosticMessageText(d.messageText, '\n')}`)];
    })
  );
};
