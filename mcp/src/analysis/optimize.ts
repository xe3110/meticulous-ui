import type { KnowledgeStore } from '../knowledge/store.ts';
import { jsxName, lineOf, parseCode, readImports, walk, type Node } from './ast.ts';

export interface Suggestion {
  category: 'reuse' | 'accessibility' | 'design-tokens' | 'performance' | 'bundle-size';
  impact: 'high' | 'medium' | 'low';
  message: string;
  line?: number;
  /** Library export to use. */
  use?: string;
  importStatement?: string;
}

const INPUT_TYPES: Record<string, string> = { checkbox: 'Checkbox', radio: 'RadioGroup', file: 'FileUploader', date: 'DatePicker' };
const ELEMENTS: Record<string, string> = { button: 'Button', textarea: 'Textarea', select: 'Dropdown', table: 'Table', dialog: 'Modal', img: 'Image', video: 'VideoPlayer', input: 'Input' };

/** Packages the library can replace, and with what. */
const PACKAGES: [RegExp, string[], string][] = [
  [/^(react-toastify|react-hot-toast|sonner|notistack)$/, ['ToastContainer'], 'toasts'],
  [/^(react-datepicker|react-day-picker)$/, ['DatePicker'], 'date picking'],
  [/^(react-select|downshift)$/, ['Dropdown', 'Selectbox'], 'select fields'],
  [/^(react-modal|@radix-ui\/react-dialog)$/, ['Modal'], 'dialogs'],
  [/^(@radix-ui\/react-tabs|react-tabs)$/, ['Tabs'], 'tabs'],
  [/^(@radix-ui\/react-tooltip|react-tooltip|@tippyjs\/react)$/, ['Tooltip'], 'tooltips'],
  [/^(@radix-ui\/react-accordion|react-collapsible)$/, ['Accordion'], 'accordions'],
  [/^(react-slick|swiper(\/react)?|embla-carousel-react)$/, ['Carousel'], 'carousels'],
  [/^(react-otp-input|input-otp)$/, ['OtpInput'], 'one-time codes'],
  [/^(react-loading-skeleton)$/, ['Shimmer'], 'loading placeholders'],
  [/^(moment|dayjs)$/, ['formatDate', 'timeAgo', 'addDays', 'differenceInDays'], 'simple date formatting and arithmetic'],
  [/^(copy-to-clipboard|react-copy-to-clipboard)$/, ['useCopyToClipboard'], 'copying text'],
  [/^(jwt-decode)$/, ['decodeJWT'], 'reading a JWT payload'],
];
const LODASH: Record<string, string> = {
  debounce: 'debounce', throttle: 'throttle', groupBy: 'groupBy', keyBy: 'keyBy', sortBy: 'sortBy', orderBy: 'multiSort', chunk: 'chunk', cloneDeep: 'deepClone', isEqual: 'isEqual', isEmpty: 'isEmpty',
  merge: 'mergeDeep', omit: 'omit', pick: 'pick', once: 'once', memoize: 'memoize', uniqBy: 'uniqueBy', clamp: 'clamp', camelCase: 'camelCase', kebabCase: 'kebabCase', snakeCase: 'snakeCase', startCase: 'titleCase', truncate: 'truncate', noop: 'noop', flow: 'pipe', flowRight: 'compose',
};
/** Browser calls that a hook wraps, with cleanup included. */
const CALLS: [RegExp, string, string][] = [
  [/^(window\.)?localStorage\.(getItem|setItem)$/, 'useLocalStorage', 'reads, writes and parses the value'],
  [/^(window\.)?sessionStorage\.(getItem|setItem)$/, 'useSessionStorage', 'reads, writes and parses the value'],
  [/^(window\.)?matchMedia$/, 'useMediaQuery', 'subscribes to changes and cleans up'],
  [/^(window\.)?setInterval$/, 'useInterval', 'clears itself on unmount'],
  [/^navigator\.clipboard\.writeText$/, 'useCopyToClipboard', 'also tracks the copied state'],
  [/^(window|document)\.addEventListener$/, 'useEventListener', 'removes the listener on unmount'],
];

const memberPath = (n: Node): string =>
  n.type === 'Identifier' ? n.name
  : (n.type === 'MemberExpression' || n.type === 'OptionalMemberExpression') && !n.computed && n.property.type === 'Identifier' ? `${memberPath(n.object)}.${n.property.name}`
  : '?';

const attributes = (n: Extract<Node, { type: 'JSXOpeningElement' }>) =>
  new Map(n.attributes.flatMap((a) => (a.type === 'JSXAttribute' && a.name.type === 'JSXIdentifier' ? [[a.name.name, a.value ?? null] as const] : [])));

export function suggestOptimizations(code: string, store: KnowledgeStore): { error?: string; suggestions: Suggestion[] } {
  const { body, error } = parseCode(code);
  if (!body) return { error: `${error!.message}${error!.line ? ` (line ${error!.line})` : ''}`, suggestions: [] };

  const out: Suggestion[] = [];
  const add = (s: Suggestion) => {
    const item = s.use ? store.find(s.use) : undefined;
    if (!out.some((x) => x.message === s.message && x.line === s.line)) out.push({ ...s, ...(item && { importStatement: store.importFor(item).statement }) });
  };

  const { imports } = readImports(body);
  const library = new Map(imports.filter((i) => i.source.startsWith('meticulous-ui')).map((i) => [i.local, i.imported === 'default' ? i.source.split('/').pop()! : i.imported]));

  for (const i of imports) {
    for (const [pattern, uses, what] of PACKAGES)
      if (pattern.test(i.source))
        add({ category: 'bundle-size', impact: 'high', line: i.line, use: uses[0], message: `\`${i.source}\` may be unnecessary: ${uses.map((u) => `\`${u}\``).join(', ')} cover${uses.length === 1 ? 's' : ''} ${what}.` });
    const fn = /^lodash(-es)?\/(\w+)$/.exec(i.source)?.[2] ?? /^lodash\.(\w+)$/.exec(i.source)?.[1] ?? (/^lodash(-es)?$/.test(i.source) ? i.imported : undefined);
    const match = fn && Object.entries(LODASH).find(([k]) => k.toLowerCase() === fn.toLowerCase())?.[1];
    if (match) add({ category: 'bundle-size', impact: 'medium', line: i.line, use: match, message: `Lodash \`${fn}\` can be replaced by \`${match}\`. Check edge cases: they are separate implementations.` });
  }
  const rootImports = imports.filter((i) => i.source === 'meticulous-ui' && !i.isType);
  if (rootImports.length)
    add({ category: 'bundle-size', impact: 'low', line: rootImports[0].line, message: 'Imports from the package root are tree-shaken in production builds. Subpath imports also keep development builds and tests from loading the whole library.' });

  // Hex value → `blue.m500`
  const hex = new Map<string, string>();
  for (const p of store.knowledge.palettes)
    for (const [shade, value] of Object.entries(p.shades ?? { '': p.value! })) if (!hex.has(value.toLowerCase())) hex.set(value.toLowerCase(), shade ? `${p.name}.${shade}` : p.name);

  const inputs: { line?: number; hasName: boolean }[] = [];
  walk(body, (n, parents) => {
    // ── Elements ──
    if (n.type === 'JSXOpeningElement') {
      const tag = jsxName(n.name);
      const attrs = attributes(n);
      const hasSpread = n.attributes.some((a) => a.type === 'JSXSpreadAttribute');
      const line = lineOf(n);
      const element = parents.at(-1);
      const children = element?.type === 'JSXElement' ? element.children : [];
      if (ELEMENTS[tag]) {
        const type = attrs.get('type');
        const inputType = type?.type === 'StringLiteral' ? type.value : '';
        const use = tag === 'input' ? INPUT_TYPES[inputType] ?? 'Input' : ELEMENTS[tag];
        if (!(tag === 'input' && ['hidden', 'range', 'color', 'submit'].includes(inputType)))
          add({ category: 'reuse', impact: tag === 'img' ? 'low' : 'medium', line, use, message: `\`<${tag}${inputType ? ` type="${inputType}"` : ''}>\` can be \`${use}\`.` });
      }
      if ((tag === 'img' || library.get(tag) === 'Image') && !attrs.has('alt') && !hasSpread)
        add({ category: 'accessibility', impact: 'high', line, message: `\`<${tag}>\` has no \`alt\`. Describe the image, or pass an empty string if it is decorative.` });
      if (/^(div|span|li|p)$/.test(tag) && attrs.has('onClick') && !attrs.has('role'))
        add({ category: 'accessibility', impact: 'high', line, use: 'Button', message: `\`<${tag} onClick>\` cannot be reached with the keyboard. Use \`Button\` or a native \`<button>\`.` });

      const name = library.get(tag);
      const isNamed = hasSpread || attrs.has('aria-label') || attrs.has('aria-labelledby');
      if (name === 'Input' || name === 'Textarea') inputs.push({ line, hasName: hasSpread || attrs.has('name') });
      if (name === 'Switch' && !isNamed && !attrs.has('label')) add({ category: 'accessibility', impact: 'high', line, message: '`Switch` has no `label`, so screen readers announce it without a name.' });
      if (name === 'Table' && !isNamed && !attrs.has('caption')) add({ category: 'accessibility', impact: 'medium', line, message: '`Table` has no `caption` or `aria-label`.' });
      if (name === 'Tabs' && !isNamed) add({ category: 'accessibility', impact: 'low', line, message: '`Tabs` has no `aria-label`.' });
      if (name === 'Button' && !isNamed) {
        const content = children.filter((c) => c.type !== 'JSXText' || c.value.trim());
        if (content.length && content.every((c) => c.type === 'JSXElement' && c.openingElement.selfClosing && store.icons.has(library.get(jsxName(c.openingElement.name)) ?? '')))
          add({ category: 'accessibility', impact: 'high', line, message: 'This `Button` holds only an icon. Give it an `aria-label`.' });
      }
      if (name === 'Form') {
        const fields = attrs.get('fields');
        if (fields?.type === 'JSXExpressionContainer' && fields.expression.type === 'ArrayExpression')
          add({ category: 'performance', impact: 'medium', line, message: '`fields` is a new array on every render. Move it out of the component or memoise it, so that Form keeps its fields from re-rendering.' });
      }
    }

    // ── Hand-written versions of library functions ──
    const declared =
      n.type === 'FunctionDeclaration' && n.id ? n.id.name
      : n.type === 'VariableDeclarator' && n.id.type === 'Identifier' && /Function/.test(n.init?.type ?? '') ? n.id.name
      : undefined;
    if (declared && store.functions.has(declared) && !library.has(declared))
      add({ category: 'reuse', impact: 'medium', line: lineOf(n), use: declared, message: `\`${declared}\` is written by hand here. The library exports one with this name: \`${store.functions.get(declared)!.signature}\`.` });

    // ── Browser calls ──
    if (n.type === 'CallExpression') {
      const path = memberPath(n.callee as Node);
      for (const [pattern, hook, why] of CALLS)
        if (pattern.test(path) && !parents.some((p) => p.type === 'FunctionDeclaration' && p.id?.name === hook))
          add({ category: 'reuse', impact: 'low', line: lineOf(n), use: hook, message: `\`${path}\` could be \`${hook}\`, which ${why}.` });
    }

    // ── Hard-coded colors ──
    const literal = n.type === 'StringLiteral' ? n.value : n.type === 'TemplateElement' ? n.value.raw : undefined;
    if (literal)
      for (const [value] of literal.matchAll(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g)) {
        const full = value.length === 4 ? `#${[...value.slice(1)].map((ch) => ch + ch).join('')}` : value;
        const token = hex.get(full.toLowerCase());
        if (token) add({ category: 'design-tokens', impact: 'medium', line: lineOf(n), use: token.split('.')[0], message: `\`${value}\` is \`${token}\`. For text, borders and backgrounds that should follow dark mode, use \`themeVars\`.` });
        else add({ category: 'design-tokens', impact: 'low', line: lineOf(n), use: 'themeVars', message: `\`${value}\` is not in any palette. See if a palette shade or a \`themeVars\` color fits.` });
      }
  });
  if (inputs.length > 1)
    for (const i of inputs.filter((x) => !x.hasName)) add({ category: 'accessibility', impact: 'high', line: i.line, message: 'This field has no `name`. Inputs without one share the same id, so their labels point to the wrong field.' });

  const order = { high: 0, medium: 1, low: 2 };
  out.sort((a, b) => order[a.impact] - order[b.impact] || (a.line ?? 0) - (b.line ?? 0));
  return { suggestions: out };
}
