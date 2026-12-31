import { parse, type ParserPlugin } from '@babel/parser';
import type { Node } from '@babel/types';

export type { Node };

export interface ParseResult {
  body?: Node;
  error?: { message: string; line?: number };
}

const plugins: ParserPlugin[] = ['jsx', 'typescript', 'decorators-legacy'];

/** Parses JS, JSX, TS or TSX. Accepts snippets with top-level `return` or `await`. */
export const parseCode = (code: string): ParseResult => {
  try {
    const file = parse(code, {
      sourceType: 'module', plugins, errorRecovery: false,
      allowReturnOutsideFunction: true, allowAwaitOutsideFunction: true, allowUndeclaredExports: true,
    });
    return { body: file.program };
  } catch (e) {
    const err = e as Error & { loc?: { line: number } };
    return { error: { message: err.message.replace(/ \(\d+:\d+\)$/, ''), line: err.loc?.line } };
  }
};

const SKIP = new Set(['loc', 'start', 'end', 'range', 'extra', 'leadingComments', 'trailingComments', 'innerComments', 'errors', 'tokens']);

/** Depth-first walk. `visit` gets the ancestors, nearest last. */
export const walk = (node: Node, visit: (node: Node, parents: Node[]) => void, parents: Node[] = []) => {
  visit(node, parents);
  parents.push(node);
  for (const [key, value] of Object.entries(node)) {
    if (SKIP.has(key)) continue;
    for (const child of Array.isArray(value) ? value : [value])
      if (child && typeof child === 'object' && typeof (child as Node).type === 'string') walk(child as Node, visit, parents);
  }
  parents.pop();
};

export const lineOf = (node: Node) => node.loc?.start.line;

/** `Foo` or `Foo.Bar` for a JSX tag. */
export const jsxName = (node: Node): string =>
  node.type === 'JSXIdentifier' ? node.name
  : node.type === 'JSXMemberExpression' ? `${jsxName(node.object)}.${node.property.name}`
  : '';

/** Drops `as X`, `satisfies X` and `!`. */
export const unwrap = (node: Node): Node =>
  node.type === 'TSAsExpression' || node.type === 'TSSatisfiesExpression' || node.type === 'TSNonNullExpression' ? unwrap(node.expression) : node;

export interface LibraryImport {
  local: string;
  /** `default`, `*`, or the exported name. */
  imported: string;
  source: string;
  isType: boolean;
  line?: number;
}

export const readImports = (body: Node): { imports: LibraryImport[]; sources: string[] } => {
  const imports: LibraryImport[] = [];
  const sources: string[] = [];
  walk(body, (n) => {
    if (n.type !== 'ImportDeclaration') return;
    sources.push(n.source.value);
    for (const s of n.specifiers)
      imports.push({
        local: s.local.name,
        imported: s.type === 'ImportDefaultSpecifier' ? 'default' : s.type === 'ImportNamespaceSpecifier' ? '*' : s.imported.type === 'Identifier' ? s.imported.name : s.imported.value,
        source: n.source.value,
        isType: n.importKind === 'type' || (s.type === 'ImportSpecifier' && s.importKind === 'type'),
        line: lineOf(s),
      });
  });
  return { imports, sources };
};
