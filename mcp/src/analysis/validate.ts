/** Static check of meticulous-ui usage against the knowledge base. Never runs the code. */
import type { ObjectType, PropDoc } from '../knowledge/types.ts';
import { closest } from '../knowledge/search.ts';
import type { KnowledgeStore } from '../knowledge/store.ts';
import { jsxName, lineOf, parseCode, readImports, unwrap, walk, type Node } from './ast.ts';

export interface Issue {
  severity: 'error' | 'warning' | 'info';
  code: string;
  message: string;
  line?: number;
  suggestion?: string;
  limitation?: string;
}

export interface ValidationResult {
  isValid: boolean;
  issues: Issue[];
  /** Library names found in the code, with how often each is used. */
  used: Record<string, number>;
}

export interface ValidateOptions {
  /** Checks availability in this version as well. */
  version?: string;
  /** Skips checks that only make sense for whole files, such as missing imports. */
  snippet?: boolean;
}

const PKG = 'meticulous-ui';
const ALWAYS = new Set(['key', 'children']);
const quote = (names: string[]) => names.map((n) => `\`${n}\``).join(', ');

export function validateUsage(code: string, store: KnowledgeStore, options: ValidateOptions = {}): ValidationResult {
  const issues: Issue[] = [];
  const used: Record<string, number> = {};
  const add = (i: Issue) => {
    if (!issues.some((x) => x.code === i.code && x.line === i.line && x.message === i.message)) issues.push(i);
  };

  const { body, error } = parseCode(code);
  if (!body) {
    add({ severity: 'error', code: 'syntax', message: `The code does not parse: ${error!.message}`, line: error!.line });
    return { isValid: false, issues, used };
  }

  // ── Imports ────────────────────────────────────────────────────────────────
  const { imports, sources } = readImports(body);
  const libraryImports = imports.filter((i) => i.source === PKG || i.source.startsWith(`${PKG}/`));
  /** Local name → library name. */
  const locals = new Map<string, string>();
  const namespaces = new Set<string>();

  const resolved = new Map<string, { defaultName?: string; named: Set<string> } | undefined>();
  const resolveSource = (source: string) => {
    if (!resolved.has(source)) resolved.set(source, resolveModule(source, store));
    return resolved.get(source);
  };

  for (const source of new Set(sources)) {
    if (source !== PKG && !source.startsWith(`${PKG}/`)) continue;
    if (resolveSource(source)) continue;
    const line = libraryImports.find((i) => i.source === source)?.line;
    const wanted = libraryImports.filter((i) => i.source === source).map((i) => store.find(i.imported === 'default' ? i.local : i.imported)).filter((x) => !!x);
    const last = source.split('/').pop()!;
    const candidates = wanted.length ? wanted : [store.find(last) ?? store.find(store.suggest(last, 1)[0] ?? '')].filter((x) => !!x);
    add({
      severity: 'error', code: 'unknown-import-path', line,
      message: `\`${source}\` is not an entry point of ${PKG}.`,
      suggestion: candidates.map((c) => store.importFor(c!).statement).join('\n') || undefined,
    });
  }

  /** Problems fixed since the project's version. */
  const old = options.version ? store.fixedLimitationsIn(options.version) : [];

  for (const i of libraryImports) {
    const broken = old.find((l) => l.affects.some((a) => a.importPath === i.source));
    if (broken) add({ severity: 'error', code: 'version', line: i.line, message: `\`${i.source}\` cannot be imported in ${options.version}. This works in versions after ${broken.lastAffected}.`, suggestion: broken.workaround, limitation: broken.id });
    const mod = resolveSource(i.source);
    if (i.imported === '*') {
      if (i.source === PKG) namespaces.add(i.local);
      continue;
    }
    if (!mod) {
      // The path is wrong and reported above. Still check how the thing is used.
      const guess = store.find(i.imported === 'default' ? i.local : i.imported);
      if (guess) locals.set(i.local, guess.name);
      continue;
    }
    if (i.imported === 'default') {
      if (mod.defaultName) locals.set(i.local, mod.defaultName);
      else if (i.source === `${PKG}/components/Icons`)
        add({ severity: 'warning', code: 'untyped-import', line: i.line, message: 'The icon barrel has a default export at runtime but no types for it.', suggestion: "import Search from 'meticulous-ui/components/Icons/Search';", limitation: 'icons-not-in-root' });
      else
        add({ severity: 'error', code: 'no-default-export', line: i.line, message: `\`${i.source}\` has no default export.`, suggestion: suggestImport(i.local, store) });
      continue;
    }
    if (mod.named.has(i.imported)) {
      locals.set(i.local, i.imported);
      continue;
    }
    if (store.typeExports().has(i.imported)) {
      if (!i.isType) add({ severity: 'info', code: 'type-import', line: i.line, message: `\`${i.imported}\` is a type. Import it with \`import type\`.` });
      continue;
    }
    const icon = i.source.startsWith(`${PKG}/components/Icons`) ? store.icons.get(i.imported) : undefined;
    const item = icon ? ({ kind: 'icon', name: icon.name, icon } as const) : store.find(i.imported);
    if (item && item.name === i.imported) {
      locals.set(i.local, i.imported);
      add({
        severity: 'error', code: 'wrong-import', line: i.line,
        message: `\`${i.imported}\` exists, but \`${i.source}\` does not export it by that name.`,
        suggestion: store.importFor(item).statement,
        limitation: item.kind === 'icon' ? 'icons-not-in-root' : undefined,
      });
    } else {
      const near = store.suggest(i.imported);
      add({
        severity: 'error', code: 'unknown-export', line: i.line,
        message: `${PKG} has no export named \`${i.imported}\`.`,
        suggestion: near.length ? `Did you mean ${quote(near)}?` : 'Search the library with search_library.',
      });
    }
  }

  if (options.version)
    for (const [, name] of locals) {
      const item = store.find(name);
      if (!item) continue;
      if (store.availableIn(item.kind === 'icon' ? 'icon' : 'export', name, options.version) === false) {
        const span = (item.kind === 'icon' ? store.knowledge.history.icons : store.knowledge.history.exports)[name];
        add({ severity: 'error', code: 'version', message: `\`${name}\` is not in ${PKG} ${options.version}. It was added in ${span[0]}.`, suggestion: `Upgrade to ${span[0]} or later.` });
      }
    }

  // ── Declarations, to follow `items={ITEMS}` and find names defined locally ─
  const constants = new Map<string, Node>();
  const declared = new Set(imports.map((i) => i.local));
  walk(body, (n) => {
    if (n.type === 'VariableDeclarator' && n.id.type === 'Identifier') {
      declared.add(n.id.name);
      if (n.init) constants.set(n.id.name, unwrap(n.init));
    }
    if ((n.type === 'FunctionDeclaration' || n.type === 'ClassDeclaration') && n.id) declared.add(n.id.name);
    if (n.type === 'ObjectProperty' && n.value.type === 'Identifier') declared.add(n.value.name); // destructured params
  });

  const libraryName = (tag: string): string | undefined => {
    const [head, ...rest] = tag.split('.');
    if (namespaces.has(head)) return rest.join('.');
    if (locals.get(head) === 'Headings' && rest.length === 1) return rest[0];
    return rest.length ? undefined : locals.get(head);
  };

  // ── Usage ──────────────────────────────────────────────────────────────────
  walk(body, (n, parents) => {
    if (n.type === 'JSXOpeningElement') {
      const tag = jsxName(n.name);
      const name = libraryName(tag);
      if (!name) {
        if (!options.snippet && /^[A-Z]/.test(tag) && !tag.includes('.') && !declared.has(tag)) {
          const item = store.components.get(tag) ?? (store.icons.has(tag) ? store.find(tag) : undefined);
          if (item) add({ severity: 'error', code: 'missing-import', line: lineOf(n), message: `\`<${tag}>\` is used but never imported.`, suggestion: store.importFor(item).statement });
        }
        return;
      }
      used[name] = (used[name] ?? 0) + 1;
      const component = store.components.get(name);
      if (component) checkElement(n, name);
      else if (store.icons.has(name)) checkIcon(n, name);
      else add({ severity: 'error', code: 'not-a-component', line: lineOf(n), message: `\`${name}\` is not a component.` });
      return;
    }

    if (n.type === 'CallExpression' && n.callee.type === 'Identifier') {
      const name = locals.get(n.callee.name);
      const fn = name ? store.functions.get(name) : undefined;
      if (!fn) return;
      used[name!] = (used[name!] ?? 0) + 1;
      if (n.arguments.some((a) => a.type === 'SpreadElement')) return;
      const required = fn.params.filter((p) => !p.optional).length;
      if (n.arguments.length < required)
        add({ severity: 'error', code: 'missing-argument', line: lineOf(n), message: `\`${name}\` needs ${required} argument${required > 1 ? 's' : ''}, got ${n.arguments.length}.`, suggestion: fn.signature });
      else if (!fn.hasRestParam && n.arguments.length > fn.params.length)
        add({ severity: 'warning', code: 'extra-argument', line: lineOf(n), message: `\`${name}\` takes ${fn.params.length} argument${fn.params.length === 1 ? '' : 's'}, got ${n.arguments.length}.`, suggestion: fn.signature });
      return;
    }

    if (n.type === 'MemberExpression' && !n.computed && n.object.type === 'Identifier' && n.property.type === 'Identifier') {
      const name = locals.get(n.object.name);
      if (!name || parents.at(-1)?.type === 'JSXMemberExpression') return;
      checkMember(n, name, n.property.name);
    }
  });

  function checkMember(n: Node, name: string, member: string) {
    const line = lineOf(n);
    const palette = store.palettes.get(name);
    if (palette && !store.components.has(name)) {
      used[name] = (used[name] ?? 0) + 1;
      if (palette.shades === null)
        add({ severity: 'error', code: 'unknown-shade', line, message: `\`${name}\` is a plain color string, so \`${name}.${member}\` is undefined.`, suggestion: `Use \`${name}\` directly.`, limitation: 'white-palette-is-string' });
      else if (!(member in palette.shades))
        add({ severity: 'error', code: 'unknown-shade', line, message: `The \`${name}\` palette has no shade \`${member}\`.`, suggestion: `Shades: ${Object.keys(palette.shades).join(', ')}.` });
      return;
    }
    const tokens = store.tokenGroups.get(name);
    if (tokens) {
      used[name] = (used[name] ?? 0) + 1;
      const names = new Set(tokens.map((t) => (t.group === name ? t.name : t.group.split('.')[1])));
      if (!names.has(member)) add({ severity: 'error', code: 'unknown-token', line, message: `\`${name}\` has no token \`${member}\`.`, suggestion: `Tokens: ${[...names].join(', ')}.` });
      return;
    }
    if (store.components.has(name) && !['propTypes', 'displayName', 'defaultProps'].includes(member) && name !== 'Headings') {
      const limitation = store.limitationsFor(name).find((l) => l.id.includes('imperative'));
      add({ severity: 'error', code: 'unknown-static', line, message: `\`${name}.${member}\` does not exist. \`${name}\` is a component with no static methods.`, suggestion: limitation?.workaround, limitation: limitation?.id });
    }
  }

  function checkIcon(n: Extract<Node, { type: 'JSXOpeningElement' }>, name: string) {
    for (const a of n.attributes)
      if (a.type === 'JSXAttribute' && ['fill', 'colour'].includes(String(a.name.name)))
        add({ severity: 'warning', code: 'icon-color', line: lineOf(a), message: `Set the color of \`${name}\` with \`color\`, not \`${a.name.name}\`.` });
  }

  function checkElement(n: Extract<Node, { type: 'JSXOpeningElement' }>, name: string) {
    const component = store.components.get(name)!;
    const native = new Set(component.nativeSet ? store.knowledge.nativeSets[component.nativeSet] : []);
    const props = new Map(component.props.map((p) => [p.name, p]));
    const given = new Set<string>();
    let hasSpread = false;

    for (const a of n.attributes) {
      if (a.type === 'JSXSpreadAttribute') {
        hasSpread = true;
        continue;
      }
      const attr = a.name.type === 'JSXIdentifier' ? a.name.name : `${a.name.namespace.name}:${a.name.name.name}`;
      const line = lineOf(a);
      given.add(attr);
      if (attr === 'ref') {
        if (!component.forwardsRef) add({ severity: 'warning', code: 'no-ref', line, message: `\`${name}\` does not forward refs.` });
        continue;
      }
      const prop = props.get(attr);
      if (!prop) {
        if (ALWAYS.has(attr) || native.has(attr) || /^data-/.test(attr)) continue;
        const near = closest(attr, [...props.keys()], 2);
        const limitation = store.limitationsFor(name, attr)[0];
        add({
          severity: 'error', code: 'unknown-prop', line, message: `\`${name}\` has no prop \`${attr}\`.`,
          suggestion: limitation?.workaround ?? (near.length ? `Did you mean ${quote(near)}?` : `Props: ${[...props.keys()].join(', ')}.`),
          limitation: limitation?.id,
        });
        continue;
      }
      if (options.version && store.propAvailableIn(name, attr, options.version) === false)
        add({ severity: 'error', code: 'version', line, message: `\`${name}\` has no prop \`${attr}\` in ${options.version}. It was added in ${store.knowledge.history.props[name][attr][0]}.` });
      if (prop.deprecated) add({ severity: 'warning', code: 'deprecated', line, message: `\`${attr}\` on \`${name}\` is deprecated. ${prop.deprecated}` });
      const broken = old.find((l) => l.affects.some((x) => x.export === name && x.prop === attr));
      if (broken) add({ severity: 'warning', code: 'version', line, message: `${broken.title} in ${options.version}. This was fixed after ${broken.lastAffected}.`, suggestion: broken.workaround, limitation: broken.id });
      const limitation = store.limitationsFor(name, attr)[0];
      if (prop.status === 'ignored')
        add({ severity: 'warning', code: 'ignored-prop', line, message: `\`${name}\` accepts \`${attr}\` but does nothing with it.`, suggestion: limitation?.workaround, limitation: limitation?.id });
      else if (prop.status === 'untyped')
        add({ severity: 'info', code: 'untyped-prop', line, message: `\`${attr}\` works on \`${name}\` but is missing from its types, so TypeScript rejects it.`, limitation: limitation?.id });
      checkValue(name, prop, a.value ?? null, line);
    }

    if (!hasSpread)
      for (const p of component.props)
        if (p.required && !given.has(p.name) && p.name !== 'children')
          add({ severity: 'error', code: 'missing-prop', line: lineOf(n), message: `\`${name}\` requires \`${p.name}\` (${p.type}).` });
  }

  /** Checks literals only. Anything computed is left to TypeScript. */
  function checkValue(owner: string, prop: PropDoc, value: Node | null, line?: number) {
    const type = prop.type;
    const node = value && value.type === 'JSXExpressionContainer' ? unwrap(value.expression) : value;
    const literal =
      node === null ? true
      : node.type === 'StringLiteral' || node.type === 'NumericLiteral' || node.type === 'BooleanLiteral' ? node.value
      : node.type === 'TemplateLiteral' && !node.expressions.length ? node.quasis[0].value.cooked
      : undefined;

    if (literal !== undefined) {
      const kind = typeof literal;
      if (prop.values && kind === 'string' && !prop.values.includes(literal as string)) {
        const near = closest(literal as string, prop.values);
        add({ severity: 'error', code: 'invalid-value', line, message: `\`${owner}.${prop.name}\` does not accept "${literal}".`, suggestion: `Allowed: ${prop.values.join(', ')}.${near.length ? ` Closest: ${near[0]}.` : ''}` });
      } else if (/^ThemeColor \| ColorShades( \| 'light' \| 'dark')?$/.test(type) && kind === 'string') {
        const legacy = type.includes("'light'") && ['light', 'dark'].includes(literal as string);
        if (!legacy && !store.palettes.has(literal as string))
          add({ severity: 'error', code: 'invalid-value', line, message: `"${literal}" is not a palette, so \`${owner}.${prop.name}\` does not accept it.`, suggestion: `Palettes: ${[...store.palettes.keys()].join(', ')}.` });
        else if (legacy)
          add({ severity: 'warning', code: 'deprecated', line, message: `\`theme="${literal}"\` on \`${owner}\` is deprecated.`, suggestion: literal === 'dark' ? 'Use `isDark`.' : 'Leave it out, or use `isDark={false}`.' });
      } else if (['string', 'number', 'boolean'].includes(type) && kind !== type)
        add({ severity: 'error', code: 'invalid-type', line, message: `\`${owner}.${prop.name}\` expects ${type}, got ${kind} \`${JSON.stringify(literal)}\`.` });
      else if (type === 'string | number' && kind === 'boolean')
        add({ severity: 'error', code: 'invalid-type', line, message: `\`${owner}.${prop.name}\` expects ${type}, got boolean.` });
      if (prop.name === 'width' && kind === 'string' && /\D/.test(String(literal).replace('.', ''))) {
        const limitation = store.limitationsFor(owner, 'width')[0];
        if (limitation) add({ severity: 'warning', code: 'known-problem', line, message: `${limitation.title}, so \`${literal}\` has no effect.`, suggestion: limitation.workaround, limitation: limitation.id });
      }
      if (owner.startsWith('Toast') && prop.name === 'duration' && kind === 'number' && (literal as number) >= 100)
        add({ severity: 'warning', code: 'known-problem', line, message: `Toast \`duration\` is in seconds, so ${literal} keeps it open for ${Math.round((literal as number) / 60)} minutes.`, limitation: 'toast-list-not-pruned' });
      return;
    }
    if (node && prop.itemType) checkObjects(store.knowledge.types[prop.itemType], node);
  }

  /** Follows arrays and constants down to object literals of a known type. */
  function checkObjects(type: ObjectType | undefined, node: Node, depth = 0) {
    if (!type || depth > 6) return;
    if (node.type === 'Identifier') {
      const target = constants.get(node.name);
      if (target) checkObjects(type, target, depth + 1);
      return;
    }
    if (node.type === 'ArrayExpression') {
      for (const el of node.elements) if (el && el.type !== 'SpreadElement') checkObjects(type, unwrap(el), depth + 1);
      return;
    }
    if (node.type !== 'ObjectExpression') return;
    const props = new Map(type.props.map((p) => [p.name, p]));
    const given = new Set<string>();
    let hasSpread = false;
    for (const p of node.properties) {
      if (p.type === 'SpreadElement') {
        hasSpread = true;
        continue;
      }
      if (p.computed) continue;
      const key = p.key.type === 'Identifier' ? p.key.name : p.key.type === 'StringLiteral' ? p.key.value : undefined;
      if (!key) continue;
      given.add(key);
      const prop = props.get(key);
      const isOpen = type.text.includes('[key: string]');
      if (!prop && !isOpen) {
        const near = closest(key, [...props.keys()], 2);
        add({ severity: 'error', code: 'unknown-field', line: lineOf(p), message: `\`${type.name}\` has no field \`${key}\`.`, suggestion: near.length ? `Did you mean ${quote(near)}?` : `Fields: ${[...props.keys()].join(', ')}.` });
      } else if (prop?.status === 'untyped')
        add({ severity: 'info', code: 'untyped-field', line: lineOf(p), message: `\`${key}\` works on \`${type.name}\` but is missing from its types, so TypeScript rejects it.`, limitation: 'untyped-props' });
      else if (prop && p.type === 'ObjectProperty') checkValue(type.name, prop, unwrap(p.value as Node), lineOf(p));
    }
    if (!hasSpread)
      for (const p of type.props) if (p.required && !given.has(p.name)) add({ severity: 'error', code: 'missing-field', line: lineOf(node), message: `\`${type.name}\` requires \`${p.name}\` (${p.type}).` });
  }

  const order = { error: 0, warning: 1, info: 2 };
  issues.sort((a, b) => order[a.severity] - order[b.severity] || (a.line ?? 0) - (b.line ?? 0));
  return { isValid: !issues.some((i) => i.severity === 'error'), issues, used };
}

const suggestImport = (name: string, store: KnowledgeStore) => {
  const item = store.find(name);
  return item && store.importFor(item).statement;
};

/** What an entry point exports, or undefined when it does not resolve. */
/** Entry points that group several components. A test compares them with the built files. */
export const FAMILIES: Record<string, { defaultName?: string; named: string[] }> = {
  'components/Input': { defaultName: 'Input', named: ['Input', 'Textarea', 'Checkbox', 'RadioGroup', 'FileUploader'] },
  'components/Typography': { named: ['Headings', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'P'] },
};

function resolveModule(source: string, store: KnowledgeStore): { defaultName?: string; named: Set<string> } | undefined {
  if (source === PKG) return { named: store.rootExports() };
  if (source === `${PKG}/tokens`) return { named: new Set([...store.tokenGroups.keys(), ...[...store.functions.values()].filter((f) => f.import.path === source).map((f) => f.name)]) };
  if (source === `${PKG}/colors`) return { named: new Set(store.palettes.keys()) };
  if (source === `${PKG}/components/Icons`) return { named: new Set() };
  const barrel = { hooks: 'hook', utils: 'utility', reactUtils: 'react-utility' }[source.slice(PKG.length + 1)];
  if (barrel) return { named: new Set([...store.functions.values()].filter((f) => f.kind === barrel).map((f) => f.name)) };
  const icon = new RegExp(`^${PKG}/components/Icons/(\\w+)$`).exec(source);
  if (icon) return store.icons.has(icon[1]) ? { defaultName: icon[1], named: new Set() } : undefined;
  const palette = new RegExp(`^${PKG}/colors/(\\w+)$`).exec(source);
  if (palette) return store.palettes.has(palette[1]) ? { defaultName: palette[1], named: new Set([palette[1]]) } : undefined;

  const family = FAMILIES[source.slice(PKG.length + 1)];
  if (family) return { defaultName: family.defaultName, named: new Set(family.named) };

  let found: { defaultName?: string; named: Set<string> } | undefined;
  for (const item of [...store.components.values(), ...store.functions.values()]) {
    if (item.import.path !== source) continue;
    found ??= { named: new Set() };
    if (item.import.isDefault) found.defaultName = item.name;
    else found.named.add(item.name);
  }
  return found;
}

/** Whether `imported` can be imported from `source`. */
export const isEntryPoint = (source: string, imported: string, store: KnowledgeStore) => {
  const mod = resolveModule(source, store);
  return !!mod && (imported === 'default' ? !!mod.defaultName : mod.named.has(imported));
};
