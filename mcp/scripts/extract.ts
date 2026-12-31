/**
 * Builds the knowledge base from the repository: `index.d.ts` for types, `src/` for real
 * defaults, exports and values, `stories/` for docs and examples, CHANGELOG.md, and the
 * hand-written files in `mcp/curated/`. Nothing here is inferred from memory: what the
 * sources do not say is left out.
 */
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { build } from 'esbuild';
import type {
  ChangelogEntry,
  ComponentDoc,
  Example,
  FunctionDoc,
  History,
  IconDoc,
  ImportInfo,
  Knowledge,
  ObjectType,
  PaletteDoc,
  ParamDoc,
  PropDoc,
  TokenDoc,
} from '../src/knowledge/types.ts';
import { compositions, extraExamples } from '../curated/compositions.ts';
import { concepts } from '../curated/concepts.ts';
import { iconSynonyms, tokenUsage } from '../curated/keywords.ts';
import { fixedLimitations, limitations } from '../curated/limitations.ts';
import { fixImports } from '../src/analysis/fix.ts';
import { validateUsage } from '../src/analysis/validate.ts';
import { KnowledgeStore } from '../src/knowledge/store.ts';
import { clean, Dts, parse, type RawProp } from './dts.ts';
import { mdxToMarkdown } from './mdx.ts';

const PKG = 'meticulous-ui';
const words = (s: string) => s.replace(/([a-z0-9])([A-Z])/g, '$1 $2').toLowerCase().split(/[\s_-]+/);

export async function extractKnowledge(root: string): Promise<Knowledge> {
  const read = (p: string) => fs.readFileSync(path.join(root, p), 'utf8');
  const exists = (p: string) => fs.existsSync(path.join(root, p));
  const list = (p: string) => fs.readdirSync(path.join(root, p)).sort();
  const pkg = JSON.parse(read('package.json'));
  const history: History = JSON.parse(read('mcp/curated/history.json'));
  const dts = new Dts(read('index.d.ts'));

  const since = (span?: [string, string?]) => (span && span[0] !== history.versions[0] ? span[0] : undefined);

  // ── Exports ────────────────────────────────────────────────────────────────
  interface Entry { name: string; dir: string; isDefault: boolean }
  const readBarrel = (file: string): { entries: Entry[]; stars: string[] } => {
    const entries: Entry[] = [];
    const stars: string[] = [];
    for (const s of parse(read(file), file).statements) {
      if (!ts.isExportDeclaration(s) || !s.moduleSpecifier) continue;
      const from = path.posix.join(path.posix.dirname(file), (s.moduleSpecifier as ts.StringLiteral).text);
      if (!s.exportClause) stars.push(from);
      else if (ts.isNamedExports(s.exportClause))
        for (const e of s.exportClause.elements)
          entries.push({ name: e.name.text, dir: from, isDefault: (e.propertyName ?? e.name).text === 'default' });
    }
    return { entries, stars };
  };

  const importInfo = (e: Entry, inRoot = true): ImportInfo => {
    const sub = e.dir.replace(/^src\//, `${PKG}/`).replace(/\.jsx?$/, '');
    return {
      path: sub,
      isDefault: e.isDefault,
      statement: e.isDefault ? `import ${e.name} from '${sub}';` : `import { ${e.name} } from '${sub}';`,
      ...(inRoot && { rootStatement: `import { ${e.name} } from '${PKG}';` }),
    };
  };

  const rootBarrel = readBarrel('src/index.js');

  // ── Type checker, for HTML attributes and literal unions ───────────────────
  const dtsPath = path.join(root, 'index.d.ts');
  const program = ts.createProgram([dtsPath], {
    target: ts.ScriptTarget.ES2020,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    strict: true,
    noEmit: true,
    skipLibCheck: true,
    types: [],
  });
  const checker = program.getTypeChecker();
  const programSource = program.getSourceFile(dtsPath)!;
  const checkedDecls = new Map<string, ts.Declaration>();
  for (const s of programSource.statements)
    if (ts.isInterfaceDeclaration(s) || ts.isTypeAliasDeclaration(s)) checkedDecls.set(s.name.text, s);

  const checkedProps = (typeName: string) => {
    const decl = checkedDecls.get(typeName);
    if (!decl) return new Map<string, ts.Type>();
    const type = checker.getTypeAtLocation(decl);
    const parts = type.isUnion() ? type.types : [type];
    return new Map(
      parts.flatMap((t) => checker.getPropertiesOfType(t)).map((s) => [s.name, checker.getTypeOfSymbolAtLocation(s, decl)])
    );
  };

  /** Prefers the declaration text, which covers every branch of a discriminated union. */
  const literalValues = (type?: ts.Type, text = ''): string[] | undefined => {
    if (/^'[^']*'( \| '[^']*')*$/.test(text)) return [...text.matchAll(/'([^']*)'/g)].map((m) => m[1]);
    if (!type) return undefined;
    const parts = (type.isUnion() ? type.types : [type]).filter((t) => !(t.flags & ts.TypeFlags.Undefined));
    if (!parts.length || !parts.every((t) => t.isStringLiteral())) return undefined;
    return parts.map((t) => (t as ts.StringLiteralType).value);
  };

  // ── Named object types, such as TableColumn ────────────────────────────────
  const types: Record<string, ObjectType> = {};
  for (const [name, decl] of dts.decls) {
    if (!ts.isInterfaceDeclaration(decl) || /Props$/.test(name)) continue;
    const checked = checkedProps(name);
    types[name] = {
      name,
      text: decl.getText().replace(/^export /, ''),
      props: dts.ownProps(name).map((p) => ({ ...toPropDoc(p), values: literalValues(checked.get(p.name), p.type) })),
    };
  }
  for (const t of Object.values(types)) for (const p of t.props) p.itemType = itemTypeOf(p.type);

  function toPropDoc(p: RawProp): PropDoc {
    const { node: _, ...rest } = p;
    return { ...rest, status: 'ok' };
  }
  function itemTypeOf(type: string) {
    const m = /^(?:Partial<)?([A-Z]\w+)(?:<\w+>)?>?(?:\[\])?(?: \| null)?$/.exec(type);
    return m && types[m[1]] ? m[1] : undefined;
  }

  // ── Implementation: destructured props, defaults, usage ────────────────────
  const resolveFile = (p: string) =>
    [p, `${p}.jsx`, `${p}.js`, `${p}/index.js`].find((f) => exists(f) && fs.statSync(path.join(root, f)).isFile());

  const findImplementation = (dir: string, name: string): { file: string; fn: ts.FunctionLikeDeclaration; forwardsRef: boolean } | undefined => {
    let file = resolveFile(dir);
    for (let hop = 0; file && hop < 4; hop++) {
      const src = parse(read(file), file);
      for (const s of src.statements) {
        if (!ts.isVariableStatement(s)) continue;
        for (const d of s.declarationList.declarations) {
          if (d.name.getText() !== name || !d.initializer) continue;
          let init: ts.Expression = d.initializer;
          let forwardsRef = false;
          while (ts.isCallExpression(init)) {
            forwardsRef ||= /forwardRef/.test(init.expression.getText());
            init = init.arguments[0];
          }
          if (ts.isArrowFunction(init) || ts.isFunctionExpression(init)) return { file, fn: init, forwardsRef };
        }
      }
      // Follow `import X from './X'` or `export { default as X } from './X'`.
      const next = src.statements
        .filter((s): s is ts.ImportDeclaration | ts.ExportDeclaration => ts.isImportDeclaration(s) || ts.isExportDeclaration(s))
        .find((s) => s.moduleSpecifier && new RegExp(`\\b${name}\\b`).test(s.getText()));
      file = next && resolveFile(path.posix.join(path.posix.dirname(file), (next.moduleSpecifier as ts.StringLiteral).text));
    }
    return undefined;
  };

  const literalConstants = (file: string) => {
    const found = new Map<string, string>();
    const constants = path.posix.join(path.posix.dirname(file), 'constants.js');
    for (const f of [file, ...(exists(constants) ? [constants] : [])])
      for (const s of parse(read(f), f).statements)
        if (ts.isVariableStatement(s))
          for (const d of s.declarationList.declarations)
            if (d.initializer && (ts.isStringLiteral(d.initializer) || ts.isNumericLiteral(d.initializer) || ts.isArrayLiteralExpression(d.initializer)))
              found.set(d.name.getText(), clean(d.initializer.getText()));
            else if (d.initializer && ts.isObjectLiteralExpression(d.initializer))
              for (const p of d.initializer.properties)
                if (ts.isPropertyAssignment(p) && ts.isStringLiteral(p.initializer)) found.set(`${d.name.getText()}.${p.name.getText()}`, p.initializer.getText());
    return found;
  };

  const readImplementation = (dir: string, name: string) => {
    const impl = findImplementation(dir, name);
    if (!impl) return undefined;
    const constants = literalConstants(impl.file);
    const props = new Map<string, { default?: string; used: boolean }>();
    let hasRest = false;
    const readPattern = (pattern: ts.ObjectBindingPattern) => {
      for (const el of pattern.elements) {
        if (el.dotDotDotToken) {
          hasRest = true;
          continue;
        }
        const prop = (el.propertyName ?? el.name).getText().replace(/^['"]|['"]$/g, '');
        const local = el.name.getText();
        const def = el.initializer && clean(el.initializer.getText());
        let uses = 0;
        const count = (n: ts.Node) => {
          // `{ name }` in an object literal is a use; `obj.name` is not.
          if (ts.isIdentifier(n) && n.text === local && n !== el.name && !(ts.isPropertyAccessExpression(n.parent) && n.parent.name === n) && !(ts.isJsxAttribute(n.parent) && n.parent.name === n)) uses++;
          ts.forEachChild(n, count);
        };
        count(impl.fn);
        props.set(prop, { default: def && (constants.get(def) ?? def), used: uses > 0 });
      }
    };
    const first = impl.fn.parameters[0];
    if (first && ts.isObjectBindingPattern(first.name)) readPattern(first.name);
    else if (first) {
      const param = first.name.getText();
      const visit = (n: ts.Node) => {
        if (ts.isVariableDeclaration(n) && ts.isObjectBindingPattern(n.name) && n.initializer && new RegExp(`^${param}\\b`).test(n.initializer.getText())) readPattern(n.name);
        ts.forEachChild(n, visit);
      };
      visit(impl.fn);
    }
    const described = new Map<string, string>();
    const shapes = new Map<string, string[]>();
    for (const s of parse(read(impl.file), impl.file).statements) {
      if (!ts.isExpressionStatement(s) || !ts.isBinaryExpression(s.expression)) continue;
      if (s.expression.left.getText() !== `${name}.propTypes` || !ts.isObjectLiteralExpression(s.expression.right)) continue;
      for (const p of s.expression.right.properties) {
        const comment = /\/\*\*([\s\S]*?)\*\//.exec(p.getFullText())?.[1];
        if (comment && p.name) described.set(p.name.getText(), comment.replace(/^\s*\*/gm, '').replace(/\s+/g, ' ').trim());
        const shape = p.name && ts.isPropertyAssignment(p) && findShape(p.initializer);
        if (shape) shapes.set(p.name.getText(), shape.properties.map((x) => x.name!.getText()));
      }
    }
    return { props, hasRest, described, shapes, forwardsRef: impl.forwardsRef };
  };
  /** The object inside `PropTypes.arrayOf(PropTypes.shape({ … }))`. */
  function findShape(n: ts.Node): ts.ObjectLiteralExpression | undefined {
    if (ts.isCallExpression(n) && /PropTypes\.shape$/.test(n.expression.getText()) && ts.isObjectLiteralExpression(n.arguments[0])) return n.arguments[0];
    return ts.forEachChild(n, findShape);
  }

  // ── Stories and docs ───────────────────────────────────────────────────────
  const templateText = (n: ts.Expression): string | undefined =>
    ts.isNoSubstitutionTemplateLiteral(n) || ts.isStringLiteral(n) ? n.text : undefined;
  const dedent = (code: string) => {
    const lines = code.replace(/^\s*\n|\s+$/g, '').split('\n');
    const pad = Math.min(...lines.filter((l) => l.trim()).map((l) => /^ */.exec(l)![0].length));
    return lines.map((l) => l.slice(pad)).join('\n');
  };

  const storyExamples = (file: string): { examples: Omit<Example, 'verified'>[]; title?: string; argTypes: Map<string, string> } => {
    const src = parse(read(file), file);
    const examples: Omit<Example, 'verified'>[] = [];
    const argTypes = new Map<string, string>();
    let title: string | undefined;
    const visit = (n: ts.Node, story: string) => {
      if (ts.isExportAssignment(n)) story = 'Default usage';
      if (ts.isVariableDeclaration(n) && n.parent.parent.parent === src) story = n.name.getText().replace(/([a-z])([A-Z])/g, '$1 $2');
      if (ts.isPropertyAssignment(n)) {
        const key = n.name.getText();
        const text = templateText(n.initializer);
        if (key === 'title' && !title && text?.includes('/')) title = text;
        if (key === 'code' && text) examples.push({ title: story, code: dedent(text), source: file });
        if (key === 'argTypes' && ts.isObjectLiteralExpression(n.initializer))
          for (const p of n.initializer.properties)
            if (ts.isPropertyAssignment(p) && ts.isObjectLiteralExpression(p.initializer)) {
              const d = p.initializer.properties.find((x) => x.name?.getText() === 'description');
              const t = d && ts.isPropertyAssignment(d) && templateText(d.initializer);
              if (t) argTypes.set(p.name.getText(), t);
            }
      }
      ts.forEachChild(n, (c) => visit(c, story));
    };
    visit(src, 'Default usage');
    const seen = new Set<string>();
    return { title, argTypes, examples: examples.filter((e) => !seen.has(e.code) && seen.add(e.code)) };
  };

  // README "Components" section: category → names.
  const readme = read('README.md');
  const categories = new Map<string, string>();
  const componentSection = /\n## Components\n([\s\S]*?)\n## /.exec(readme)?.[1] ?? '';
  for (const m of componentSection.matchAll(/### (.+)\n+([^\n#]+)/g))
    for (const raw of m[2].split('·')) {
      const name = raw.trim();
      if (name === 'H1–H6') ['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'Headings'].forEach((h) => categories.set(h, m[1]));
      else categories.set(name, m[1]);
    }

  const nativeSets: Record<string, string[]> = {};
  const nativeSetFor = (typeName: string, own: Set<string>) => {
    const names = [...checkedProps(typeName).keys()].filter((n) => !own.has(n)).sort();
    if (!names.length) return undefined;
    const key = names.join();
    const existing = Object.entries(nativeSets).find(([, v]) => v.join() === key);
    if (existing) return existing[0];
    const id = `set${Object.keys(nativeSets).length + 1}`;
    nativeSets[id] = names;
    return id;
  };

  // ── Components ─────────────────────────────────────────────────────────────
  const storyFor: Record<string, string> = {
    ToastContainer: 'Toast', GridItem: 'Grid', Headings: 'Typography', P: 'Typography',
    H1: 'Typography', H2: 'Typography', H3: 'Typography', H4: 'Typography', H5: 'Typography', H6: 'Typography',
  };
  const components: ComponentDoc[] = [];
  for (const entry of rootBarrel.entries.filter((e) => e.dir.startsWith('src/components/') && /^[A-Z]/.test(e.name))) {
    const { name } = entry;
    const story = storyFor[name] ?? name;
    const mdxPath = `stories/docs/${story}.mdx`;
    const storyPath = `stories/${story}.stories.jsx`;
    const docs = exists(mdxPath) ? mdxToMarkdown(read(mdxPath)) : undefined;
    const storyInfo = exists(storyPath) ? storyExamples(storyPath) : undefined;
    const propsType = dts.propsTypeOf(name);
    const raw = propsType ? dts.ownProps(propsType) : [];
    const checked = propsType ? checkedProps(propsType) : new Map<string, ts.Type>();
    const impl = readImplementation(entry.dir, name);

    const props: PropDoc[] = raw.map((p) => {
      const actual = impl?.props.get(p.name);
      // Falling through to `...rest` counts as used: it reaches the root element.
      const isIgnored = !!impl && (actual ? !actual.used : !impl.hasRest && impl.props.size > 0);
      return {
        ...toPropDoc(p),
        description: p.description ?? impl?.described.get(p.name) ?? storyInfo?.argTypes.get(p.name),
        default: actual?.default,
        values: literalValues(checked.get(p.name), p.type),
        itemType: itemTypeOf(p.type),
        status: isIgnored ? 'ignored' : 'ok',
        since: since(history.props[name]?.[p.name]),
      };
    });
    const own = new Set(props.map((p) => p.name));
    for (const [prop, info] of impl?.props ?? [])
      if (!own.has(prop) && !checked.has(prop))
        props.push({ name: prop, type: 'unknown', required: false, default: info.default, description: impl!.described.get(prop), status: 'untyped' });

    // Item fields the component reads although the types leave them out, such as `disabled` on options.
    for (const p of props)
      for (const field of impl?.shapes.get(p.name) ?? []) {
        const type = p.itemType && types[p.itemType];
        if (type && !type.props.some((x) => x.name === field)) type.props.push({ name: field, type: 'unknown', required: false, status: 'untyped' });
      }

    const decl = propsType && dts.decls.get(propsType);
    const heritage = decl && ts.isInterfaceDeclaration(decl) ? decl.heritageClauses?.[0]?.types[0]?.getText() : undefined;
    const intro = docs?.split('\n').find((l) => l.trim() && !/^[#`|<>-]/.test(l.trim()));
    const paragraph = intro?.replace(/ ?(It can be|Can be) imported as `[^`]+`\.?| ?Import from `[^`]+`\.?/g, '').trim();
    const description = /^H[1-6]$/.test(name) || name === 'P'
      ? jsDocOf(name) ?? paragraph ?? ''
      : name === 'ToastContainer'
        ? 'Renders an array of toasts in a portal. This is how toasts are shown: there is no imperative `Toast.success()` API.'
        : paragraph ?? '';

    components.push({
      kind: 'component',
      name,
      category: categories.get(name) ?? 'Other',
      layer: storyInfo?.title?.split('/')[0] ?? 'Other',
      description,
      import: importInfo(entry),
      propsType,
      props,
      nativeSet: propsType ? nativeSetFor(propsType, own) : undefined,
      extendsText: heritage && clean(heritage),
      forwardsRef: impl?.forwardsRef ?? false,
      examples: (storyInfo?.examples ?? [])
        .filter((e) => story === name || new RegExp(`<${name}\\b`).test(e.code))
        .map((e) => ({ ...e, verified: false })),
      accessibility: docs ? bulletsUnder(docs, 'Accessibility') : [],
      limitations: limitations.filter((l) => l.affects.some((a) => a.export === name)).map((l) => l.id),
      since: since(history.exports[name]),
      storyUrl: storyInfo?.title && `${pkg.homepage ?? 'https://meticulous-ui.vercel.app/'}?path=/docs/${storyInfo.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}--docs`,
    });
  }

  function jsDocOf(name: string) {
    const d = dts.decls.get(name);
    return d ? /\/\*\*\s*([\s\S]*?)\s*\*\//.exec(d.getFullText())?.[1].replace(/\s*\*\s*/g, ' ') : undefined;
  }
  function bulletsUnder(md: string, heading: string) {
    const section = new RegExp(`\\n## ${heading}\\n([\\s\\S]*?)(?=\\n## |$)`).exec(md)?.[1] ?? '';
    return [...section.matchAll(/^- (.+)$/gm)].map((m) => m[1]);
  }

  // ── Functions: hooks, utilities, React helpers ─────────────────────────────
  // Story pages hold a name, a description and a usage snippet for each function.
  const pages = new Map<string, { description: string; usage?: string; category: string; file: string }>();
  for (const f of list('stories').filter((f) => f.endsWith('.stories.jsx'))) {
    const src = parse(read(`stories/${f}`), f);
    const category = storyExamples(`stories/${f}`).title?.split('/')[1]?.replace(/ (Utilities|Utils|Utility Functions|Helper Functions)$/, '') ?? 'Other';
    const jsxText = (n: ts.Node): string =>
      ts.isJsxText(n) ? n.text.replace(/\s*\n\s*/g, ' ')
      : ts.isJsxExpression(n) ? (n.expression ? templateText(n.expression) ?? '' : '')
      : ts.isJsxElement(n) ? n.children.map(jsxText).join('') : '';
    const visitPage = (root: ts.Node) => {
      const names: string[] = [];
      let description = '';
      let usage: string | undefined;
      const visit = (n: ts.Node) => {
        if (ts.isJsxElement(n)) {
          const tag = n.openingElement.tagName.getText();
          const text = jsxText(n);
          if (tag === 'FnName' || tag === 'HookName') names.push(text.trim());
          if (tag === 'Description' && !description) description = text.replace(/\s+/g, ' ').trim();
          if (tag === 'Pre' && !usage && text.includes(`from '${PKG}`)) usage = dedent(text);
        }
        ts.forEachChild(n, visit);
      };
      visit(root);
      // A page about several functions describes the group, so only its category and usage apply.
      for (const name of names)
        if (!pages.has(name)) pages.set(name, { description: names.length === 1 ? description : '', usage, category, file: `stories/${f}` });
    };
    for (const s of src.statements) if (ts.isVariableStatement(s)) visitPage(s);
    // Pages with other markup: take the first snippet that imports the function.
    const visitSnippets = (n: ts.Node) => {
      const text = (ts.isNoSubstitutionTemplateLiteral(n) && n.text) || '';
      for (const m of text.matchAll(/from 'meticulous-ui\/(?:utils|hooks|reactUtils)\/(\w+)'/g))
        if (!pages.has(m[1])) pages.set(m[1], { description: '', usage: dedent(text), category, file: `stories/${f}` });
      ts.forEachChild(n, visitSnippets);
    };
    if (/^(\w*Utils|Hooks|ReactHelpers)\.stories/.test(f)) visitSnippets(src);
  }

  const readFunction = (entry: Entry, kind: FunctionDoc['kind'], info: ImportInfo): FunctionDoc | undefined => {
    const decl = dts.decls.get(entry.name);
    if (!decl || !ts.isFunctionDeclaration(decl)) {
      console.warn(`! ${entry.name}: exported, but index.d.ts does not declare it`);
      return undefined;
    }
    const impl = findImplementation(entry.dir, entry.name);
    const page = pages.get(entry.name);
    const doc = jsDocOf(entry.name)?.replace(/ @example[\s\S]*$/, '');
    const params: ParamDoc[] = decl.parameters.map((p, i) => {
      const actual = impl?.fn.parameters[i];
      return {
        name: p.name.getText(),
        type: clean(p.type?.getText() ?? 'any'),
        optional: !!p.questionToken || !!p.dotDotDotToken,
        default: actual?.initializer && clean(actual.initializer.getText()),
      };
    });
    return {
      kind,
      name: entry.name,
      category: kind === 'hook' ? hookCategory(entry.name) : page?.category ?? 'Other',
      description: page?.description || doc || '',
      signature: clean(decl.getText()).replace(/^export declare function /, '').replace(/;$/, ''),
      params,
      hasRestParam: decl.parameters.some((p) => !!p.dotDotDotToken),
      returns: clean(decl.type?.getText() ?? 'void'),
      import: info,
      examples: page?.usage ? [{ title: 'Usage', code: page.usage, source: page.file, verified: false }] : [],
      limitations: limitations.filter((l) => l.affects.some((a) => a.export === entry.name)).map((l) => l.id),
      since: since(history.exports[entry.name]),
    };
  };
  function hookCategory(name: string) {
    // README hooks table where it names the hook; the rest follows the same headings.
    const row = [...readme.matchAll(/^\| (\S[^|]*?)\s*\| (.*`use[^|]*)\|$/gm)].find((m) => m[2].includes(`\`${name}\``));
    if (row) return row[1];
    if (/Storage$/.test(name)) return 'Storage';
    if (/(FirstRender|Unmount|IsMounted)$/.test(name)) return 'Lifecycle';
    if (/(Toggle|Disclosure|Previous|ControlledState)$/.test(name)) return 'State';
    if (/(FocusTrap|ScrollLock)$/.test(name)) return 'Overlays';
    if (/(Debounce|Throttle|Timeout|Interval)$/.test(name)) return 'Utility';
    return 'DOM/Browser';
  }

  const functions: FunctionDoc[] = [];
  for (const [barrel, kind] of [['src/hooks/index.js', 'hook'], ['src/utils/index.js', 'utility'], ['src/reactUtils/index.js', 'react-utility']] as const)
    for (const e of readBarrel(barrel).entries) {
      const fn = readFunction(e, kind, importInfo(e));
      if (fn) functions.push(fn);
    }
  const useTheme = rootBarrel.entries.find((e) => e.name === 'useTheme');
  if (useTheme) {
    const fn = readFunction(useTheme, 'provider-hook', importInfo(useTheme));
    if (fn) functions.push({ ...fn, category: 'State', description: fn.description || 'Reads the active theme from ThemeProvider: `isDark`, `mode`, `theme`, `setMode`, `toggleMode`. Throws outside a ThemeProvider.' });
  }

  // ── Runtime values: palettes and tokens ────────────────────────────────────
  const evaluate = async (file: string): Promise<Record<string, any>> => {
    const { outputFiles } = await build({ entryPoints: [path.join(root, file)], bundle: true, write: false, format: 'esm', logLevel: 'silent' });
    return import(`data:text/javascript;base64,${Buffer.from(outputFiles[0].text).toString('base64')}`);
  };
  const colorValues = await evaluate('src/colors/index.js');
  const palettes: PaletteDoc[] = Object.keys(colorValues).sort().map((name) => ({
    name,
    importPath: `${PKG}/colors/${name}`,
    ...(typeof colorValues[name] === 'string' ? { shades: null, value: colorValues[name] } : { shades: colorValues[name] }),
  }));

  const tokenValues = await evaluate('src/tokens/index.js');
  const tokens: TokenDoc[] = [];
  const addTokens = (group: string, value: Record<string, any>) => {
    for (const [name, v] of Object.entries(value))
      if (typeof v === 'object') addTokens(`${group}.${name}`, v);
      else tokens.push({ group, name, value: typeof v === 'function' ? `(${/\(?([\w, ]*)\)? ?=>/.exec(String(v))?.[1] ?? 'value'}) => string` : v, usage: tokenUsage[`${group}.${name}`] ?? tokenUsage[group] ?? '' });
  };
  for (const [group, v] of Object.entries(tokenValues)) if (typeof v === 'object') addTokens(group, v);

  const themeToCss = readFunction({ name: 'themeToCss', dir: 'src/tokens/theme', isDefault: false }, 'utility', {
    path: `${PKG}/tokens`, isDefault: false,
    statement: `import { themeToCss } from '${PKG}/tokens';`, rootStatement: `import { themeToCss } from '${PKG}';`,
  });
  if (themeToCss) functions.push({ ...themeToCss, category: 'Tokens' });

  // ── Icons ──────────────────────────────────────────────────────────────────
  const icons: IconDoc[] = list('src/components/Icons')
    .filter((f) => /^[A-Z]\w*\.jsx$/.test(f))
    .map((f) => {
      const name = f.slice(0, -4);
      const family = name.replace(/(Filled|Outline)$/, '');
      const own = words(family);
      const extra = Object.entries(iconSynonyms).filter(([k]) => own.includes(k) || family.toLowerCase().includes(k)).flatMap(([, v]) => v);
      return {
        name,
        family,
        style: name.endsWith('Filled') ? 'filled' : name.endsWith('Outline') ? 'outline' : 'default',
        keywords: [...new Set([...own, ...extra])],
        importPath: `${PKG}/components/Icons/${name}`,
        since: since(history.icons[name]),
      };
    });

  // ── Changelog ──────────────────────────────────────────────────────────────
  const changelog: ChangelogEntry[] = read('CHANGELOG.md').split(/\n## /).slice(1).map((block) => {
    const [heading, ...rest] = block.split('\n');
    const sections: Record<string, string[]> = {};
    let current = 'Changed';
    for (const line of rest) {
      const h = /^### (.+)/.exec(line);
      if (h) current = h[1];
      else if (/^- /.test(line)) (sections[current] ??= []).push(line.slice(2));
    }
    return { versions: [...heading.matchAll(/\[([^\]]+)\]/g)].map((m) => m[1]), date: /\d{4}-\d\d-\d\d/.exec(heading)?.[0], sections };
  });

  const guides = [
    ['theming', 'Theme prop', 'ThemeProp'], ['dark-mode', 'Dark mode', 'DarkMode'], ['theme-provider', 'ThemeProvider', 'ThemeProvider'],
    ['design-tokens', 'Design tokens', 'DesignTokens'], ['root-component', 'RootComponent', 'RootComponent'],
    ['colors', 'Colors', 'Colors'], ['icons', 'Icons', 'Icons'],
  ].filter(([, , f]) => exists(`stories/docs/${f}.mdx`)).map(([id, title, f]) => ({ id, title, body: mdxToMarkdown(read(`stories/docs/${f}.mdx`)) }));

  const knowledge: Knowledge = {
    schemaVersion: 1,
    library: {
      name: pkg.name,
      version: pkg.version,
      description: pkg.description,
      license: pkg.license,
      repository: pkg.repository.url.replace(/^git\+|\.git$/g, ''),
      documentation: 'https://meticulous-ui.vercel.app/',
      npm: `https://www.npmjs.com/package/${pkg.name}`,
      peerDependencies: pkg.peerDependencies,
      engines: pkg.engines,
      subpaths: Object.keys(pkg.exports).filter((k) => !k.startsWith('./mcp') && !k.endsWith('.txt')),
    },
    components, functions, icons, palettes, tokens, types, nativeSets, guides,
    limitations, fixedLimitations, concepts, compositions, changelog, history,
  };

  // ── Verify every example against what was just extracted ───────────────────
  const store = new KnowledgeStore(knowledge);
  for (const [name, examples] of Object.entries(extraExamples)) {
    const target = components.find((c) => c.name === name) ?? functions.find((f) => f.name === name);
    if (!target) throw new Error(`curated example for unknown export ${name}`);
    target.examples.unshift(...examples.map((e) => ({ ...e, source: 'mcp/curated/compositions.ts', verified: false })));
  }
  for (const item of [...components, ...functions])
    for (const e of item.examples) {
      const fixed = fixImports(e.code, store);
      if (fixed) Object.assign(e, { code: fixed, repaired: true });
      const problems = validateUsage(e.code, store, { snippet: true }).issues.filter((i) => i.severity === 'error');
      e.verified = problems.length === 0;
      if (problems.length) e.issues = problems.map((i) => i.message);
    }
  // Functions without a snippet of their own borrow one from a component that uses them.
  for (const f of functions)
    if (!f.examples.some((e) => e.verified)) {
      const donor = components.flatMap((c) => c.examples).find((e) => e.verified && new RegExp(`\\b${f.name}\\(`).test(e.code));
      if (donor) f.examples.unshift(donor);
    }
  return knowledge;
}
