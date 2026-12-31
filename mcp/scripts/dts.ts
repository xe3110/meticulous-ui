/** Syntactic helpers for reading a meticulous-ui `index.d.ts`. Shared by extraction and history. */
import ts from 'typescript';

export const parse = (text: string, name = 'index.d.ts') =>
  ts.createSourceFile(
    name,
    text,
    ts.ScriptTarget.Latest,
    true,
    name.endsWith('.jsx') || name.endsWith('.js') ? ts.ScriptKind.JSX : ts.ScriptKind.TS
  );

export const clean = (text: string) =>
  text
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/^\| /, '')
    .replace(/([({[<]) (?=\|)/g, '$1')
    .trim();

export const jsDoc = (node: ts.Node): { text?: string; deprecated?: string } => {
  const docs = (node as any).jsDoc as ts.JSDoc[] | undefined;
  const doc = docs?.at(-1);
  if (!doc) return {};
  const str = (c: any) => ts.getTextOfJSDocComment(c)?.replace(/\s*\n\s*/g, ' ').trim();
  const tag = doc.tags?.find((t) => t.tagName.text === 'deprecated');
  return { text: str(doc.comment) || undefined, deprecated: tag && (str(tag.comment) || 'Deprecated.') };
};

export interface RawProp {
  name: string;
  type: string;
  required: boolean;
  description?: string;
  deprecated?: string;
  node: ts.PropertySignature;
}

export class Dts {
  readonly source: ts.SourceFile;
  readonly decls = new Map<string, ts.Statement>();

  constructor(text: string) {
    this.source = parse(text);
    for (const s of this.source.statements) {
      if (ts.isInterfaceDeclaration(s) || ts.isTypeAliasDeclaration(s) || ts.isFunctionDeclaration(s))
        s.name && this.decls.set(s.name.text, s);
      else if (ts.isVariableStatement(s))
        for (const d of s.declarationList.declarations)
          if (ts.isIdentifier(d.name)) this.decls.set(d.name.text, s);
    }
  }

  isExported(name: string) {
    const d = this.decls.get(name);
    return !!d && ts.canHaveModifiers(d) && !!ts.getModifiers(d)?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword);
  }

  /** Name of the props interface of a component export. */
  propsTypeOf(name: string): string | undefined {
    const decl = this.decls.get(name);
    if (!decl) return undefined;
    let found: string | undefined;
    const visit = (n: ts.Node) => {
      if (found) return;
      if (ts.isTypeReferenceNode(n) && ts.isIdentifier(n.typeName) && /Props$/.test(n.typeName.text)) {
        found = n.typeName.text;
        return;
      }
      ts.forEachChild(n, visit);
    };
    visit(decl);
    return found;
  }

  /** Members declared by the library itself. Inherited HTML attributes are left out. */
  ownProps(typeName: string, seen = new Set<string>()): RawProp[] {
    const decl = this.decls.get(typeName);
    if (!decl || seen.has(typeName)) return [];
    seen.add(typeName);
    const out: RawProp[] = [];
    const add = (m: ts.TypeElement) => {
      if (!ts.isPropertySignature(m) || !m.name) return;
      const name = ts.isStringLiteral(m.name) ? m.name.text : m.name.getText();
      const type = clean(m.type?.getText() ?? 'any');
      const doc = jsDoc(m);
      const prev = out.find((p) => p.name === name);
      if (prev) {
        // Discriminated unions declare a prop per branch.
        const parts = [prev.type, type].filter((t) => t !== 'never');
        prev.type = [...new Set(parts)].join(' | ');
        prev.required &&= !m.questionToken;
        return;
      }
      out.push({ name, type, required: !m.questionToken, description: doc.text, deprecated: doc.deprecated, node: m });
    };
    const walk = (n: ts.Node) => {
      if (ts.isTypeLiteralNode(n)) n.members.forEach(add);
      else if (ts.isTypeReferenceNode(n) && ts.isIdentifier(n.typeName))
        this.ownProps(n.typeName.text, seen).forEach((p) => add(p.node));
      else if (ts.isIntersectionTypeNode(n) || ts.isUnionTypeNode(n)) n.types.forEach(walk);
      else if (ts.isParenthesizedTypeNode(n)) walk(n.type);
    };
    if (ts.isInterfaceDeclaration(decl)) {
      for (const h of decl.heritageClauses ?? [])
        for (const t of h.types)
          if (ts.isIdentifier(t.expression)) this.ownProps(t.expression.text, seen).forEach((p) => add(p.node));
      decl.members.forEach(add);
    } else if (ts.isTypeAliasDeclaration(decl)) walk(decl.type);
    return out;
  }
}

/** Runtime export names of a built or source ES module entry. */
export const runtimeExports = (text: string): string[] => {
  const names = new Set<string>();
  for (const s of parse(text, 'index.js').statements)
    if (ts.isExportDeclaration(s) && s.exportClause && ts.isNamedExports(s.exportClause))
      s.exportClause.elements.forEach((e) => names.add(e.name.text));
  names.delete('default');
  return [...names];
};
