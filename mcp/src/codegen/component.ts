import { validateUsage, type Issue } from '../analysis/validate.ts';
import type { KnowledgeStore } from '../knowledge/store.ts';
import { attr, Imports, indent, pascal, str, text, tidy, type CodeOptions, type GeneratedCode } from './emit.ts';

/** What a component needs before it renders something useful. Expressions are source code. */
interface Recipe {
  props?: Record<string, string>;
  /** `[name, setter, initial value, type]` */
  state?: [string, string, string, string?][];
  children?: string;
  constants?: string;
  uses?: string[];
  types?: string[];
}

const RECIPES: Record<string, Recipe> = {
  Accordion: { constants: `const ITEMS = [\n  { id: 'shipping', title: 'Shipping', content: 'Orders ship within two days.' },\n  { id: 'returns', title: 'Returns', content: 'Send items back within 30 days.' },\n];`, props: { items: 'ITEMS' } },
  Button: { props: { onClick: '() => {}' }, children: 'Save' },
  Carousel: { constants: `const SLIDES = ['First', 'Second', 'Third'];`, props: { data: 'SLIDES', renderCarousel: '(item, index) => <P key={index}>{String(item)}</P>' }, uses: ['P'] },
  Checkbox: { state: [['isChecked', 'setIsChecked', 'false']], props: { label: `'Send me updates'`, value: 'isChecked', onChange: 'setIsChecked' } },
  DatePicker: { state: [['date', 'setDate', 'null', 'Date | null']], props: { value: 'date', onChange: '(value: Date | null) => setDate(value)', showFooter: '{false}' } },
  Dropdown: { constants: `const OPTIONS = [\n  { label: 'Small', value: 's' },\n  { label: 'Large', value: 'l' },\n];`, state: [['size', 'setSize', `'s'`, 'string | number']], props: { options: 'OPTIONS', value: 'size', onChange: 'setSize', placeholder: `'Choose a size'` } },
  FileUploader: { props: { label: `'Upload'`, onChange: '(e) => console.log(e.target.files)' } },
  Form: { constants: `const FIELDS: FormFieldDef[] = [\n  {\n    id: 'email',\n    label: 'Email',\n    component: Input,\n    compProps: { name: 'email', type: 'email', 'aria-label': 'Email' },\n    validate: (value) => (isEmail(value) ? null : 'Enter a valid email address'),\n  },\n];`, uses: ['Input', 'isEmail'], types: ['FormFieldDef'], props: { fields: 'FIELDS', onSubmit: '(values) => console.log(values)' } },
  Grid: { props: { minChildWidth: `'20rem'`, gap: `'1.6rem'` }, children: '<P>First</P>\n<P>Second</P>', uses: ['P'] },
  GridItem: { props: { columnSpan: '2' }, children: '<P>Wide cell</P>', uses: ['P'] },
  Image: { props: { src: `'https://picsum.photos/640/360'`, alt: `'Sample landscape'`, height: `'auto'`, aspectRatio: `'16/9'` } },
  Input: { state: [['value', 'setValue', `''`]], props: { name: `'full-name'`, label: `'Full name'`, value: 'value', onChange: '(e) => setValue(e.target.value)' } },
  Link: { props: { href: `'/pricing'` }, children: 'See pricing' },
  Modal: { state: [['isOpen', 'setIsOpen', 'true']], props: { isOpen: 'isOpen', onClose: '() => setIsOpen(false)', title: `'Details'` }, children: '<P>Content goes here.</P>', uses: ['P'] },
  OtpInput: { state: [['code', 'setCode', `''`]], props: { length: '6', value: 'code', onChange: 'setCode' } },
  P: { children: 'Body text' },
  Pagination: { state: [['page', 'setPage', '1']], props: { pageNumber: 'page', setPageNumber: 'setPage', totalPages: '12' } },
  RadioGroup: { constants: `const OPTIONS = [\n  { label: 'Monthly', value: 'monthly' },\n  { label: 'Yearly', value: 'yearly' },\n];`, state: [['plan', 'setPlan', `'monthly'`, 'string | number']], props: { name: `'plan'`, label: `'Billing'`, options: 'OPTIONS', value: 'plan', onChange: 'setPlan' } },
  RootComponent: { children: '<P>Your app</P>', uses: ['P'] },
  Selectbox: { constants: `const OPTIONS = [\n  { label: 'Design', value: 'design' },\n  { label: 'Code', value: 'code' },\n];`, state: [['skills', 'setSkills', '[]', 'Array<string | number>']], props: { options: 'OPTIONS', value: 'skills', onChange: 'setSkills', placeholder: `'Choose skills'` } },
  Shimmer: { props: { width: '200', height: '20' } },
  Sidebar: { constants: `const NAV_ITEMS = [\n  { id: 'home', label: 'Home', icon: <HomeFilled size={20} /> },\n  { id: 'orders', label: 'Orders', icon: <BoxFilled size={20} />, badge: 3 },\n];`, uses: ['HomeFilled', 'BoxFilled'], state: [['activeId', 'setActiveId', `'home'`]], props: { navItems: 'NAV_ITEMS', activeId: 'activeId', onNavChange: 'setActiveId' } },
  Switch: { state: [['isOn', 'setIsOn', 'false']], props: { checked: 'isOn', onChange: 'setIsOn', label: `'Email notifications'` } },
  Table: { constants: `const COLUMNS = [\n  { key: 'name', header: 'Name', isSortable: true },\n  { key: 'role', header: 'Role' },\n];\n\nconst ROWS = [\n  { id: 1, name: 'Asha', role: 'Admin' },\n  { id: 2, name: 'Ben', role: 'Editor' },\n];`, props: { columns: 'COLUMNS', data: 'ROWS', 'aria-label': `'Team'` } },
  Tabs: { constants: `const ITEMS = [\n  { id: 'overview', label: 'Overview', content: <P>Overview</P> },\n  { id: 'activity', label: 'Activity', content: <P>Activity</P> },\n];`, uses: ['P'], props: { items: 'ITEMS', 'aria-label': `'Project'` } },
  Textarea: { state: [['value', 'setValue', `''`]], props: { name: `'message'`, label: `'Message'`, value: 'value', onChange: '(e) => setValue(e.target.value)', isDynamic: 'true' } },
  ThemeProvider: { props: { defaultMode: `'system'` }, children: '<RootComponent>\n  <P>Your app</P>\n</RootComponent>', uses: ['RootComponent', 'P'] },
  Timer: { props: { timerSeconds: '60' } },
  Toast: { props: { type: `'success'`, title: `'Saved'`, subtitle: `'Your changes are live.'` } },
  ToastContainer: { state: [['toasts', 'setToasts', `[{ id: 'welcome', type: 'info', title: 'Welcome back', onExpire: () => setToasts([]) }]`, 'ToastItem[]']], types: ['ToastItem'], props: { toasts: 'toasts' } },
  Tooltip: { props: { content: `'Copies the link'` }, children: '<Button>Copy</Button>', uses: ['Button'] },
  VideoPlayer: { props: { link: `'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'` } },
  Headings: { children: '' },
};
for (const h of ['H1', 'H2', 'H3', 'H4', 'H5', 'H6']) RECIPES[h] = { children: 'Section title' };

export interface ComponentSpec extends CodeOptions {
  component: string;
  /** JSON values. A string starting with `=` is source code: `"=() => save()"`. */
  props?: Record<string, unknown>;
  children?: string;
  name?: string;
}

const toExpression = (v: unknown): string =>
  typeof v === 'string' ? (v.startsWith('=') ? v.slice(1).trim() : str(v))
  : Array.isArray(v) ? `[${v.map(toExpression).join(', ')}]`
  : v && typeof v === 'object' ? `{ ${Object.entries(v).map(([k, x]) => `${/^[A-Za-z_$][\w$]*$/.test(k) ? k : str(k)}: ${toExpression(x)}`).join(', ')} }`
  : String(v);

const toAttribute = (name: string, v: string) => {
  const quoted = /^'((?:[^'\\]|\\.)*)'$/.exec(v);
  if (quoted) return `${name}=${attr(quoted[1].replace(/\\(.)/g, '$1'))}`;
  if (v === 'true') return name;
  return `${name}=${/^\{[^:]*\}$/.test(v) ? v : `{${v}}`}`;
};

export function generateComponent(spec: ComponentSpec, store: KnowledgeStore): GeneratedCode & { issues: Issue[] } {
  const component = store.components.get(spec.component);
  if (!component) throw new Error(`Unknown component ${spec.component}`);
  const language = spec.language ?? 'tsx';
  const isTs = language === 'tsx';
  const { name } = component;
  const recipe = RECIPES[name] ?? {};
  const given = Object.fromEntries(Object.entries(spec.props ?? {}).map(([k, v]) => [k, toExpression(v)]));

  const props = { ...recipe.props, ...given };
  if (!isTs && props.onChange) props.onChange = props.onChange.replace(/\((\w+): [^)]+\) =>/, '($1) =>');
  const children = spec.children !== undefined ? (/^\s*</.test(spec.children) ? spec.children : text(spec.children)) : recipe.children;

  // Drop state and constants that overridden props no longer refer to.
  const inUse = (identifier: string, code: string) => new RegExp(`\\b${identifier}\\b`).test(code);
  const body = [...Object.values(props), children ?? ''].join('\n');
  const state = (recipe.state ?? []).filter(([v, set]) => inUse(v, body) || inUse(set, body));
  const constants = (recipe.constants ?? '').split('\n\n').filter((c) => c && inUse(/^const (\w+)/.exec(c)![1], body)).join('\n\n');
  const everything = `${body}\n${constants}`;

  const imports = new Imports(store, spec).use(name);
  for (const u of recipe.uses ?? []) if (inUse(u, everything)) imports.use(u);
  // Library names used in given code are imported too.
  for (const [, tag] of everything.matchAll(/<([A-Z]\w+)/g)) if (store.find(tag)?.name === tag) imports.use(tag);
  if (state.length) imports.from('react', 'useState');
  if (isTs) for (const t of recipe.types ?? []) if (inUse(t, `${everything}\n${state.map((s) => s[3]).join()}`)) imports.type(t);

  const attrs = Object.entries(props).map(([k, v]) => toAttribute(k, v));
  const oneLine = `<${name}${attrs.length ? ` ${attrs.join(' ')}` : ''}`;
  const open = oneLine.length > 80 || attrs.some((a) => a.includes('\n')) ? `<${name}\n${indent(attrs.join('\n'), 2)}\n` : oneLine;
  const close = open.endsWith('\n') ? '' : ' ';
  let jsx = children ? `${open.trimEnd()}${close ? '' : '\n'}>\n${indent(children, 2)}\n</${name}>` : `${open}${close}/>`;
  if (name === 'Headings') jsx = '<Headings.H2>Section title</Headings.H2>';
  if (name === 'GridItem') {
    imports.use('Grid');
    jsx = `<Grid columns={3} gap='1.6rem'>\n${indent(jsx, 2)}\n</Grid>`;
  }
  const typedConstants = isTs ? constants : constants.replace(/: FormFieldDef\[\]/, '');
  const code = tidy(`${imports}

${typedConstants}

export default function ${pascal(spec.name ?? `${name}Example`)}() {
${state.map(([v, set, init, type]) => `  const [${v}, ${set}] = useState${isTs && type ? `<${type}>` : ''}(${init});`).join('\n')}

  return (
${indent(jsx, 4)}
  );
}`.replace(/\) \{\n\n\n?/, ') {\n'));

  const { issues } = validateUsage(code, store);
  return { code, language, uses: imports.used, customCode: [], notes: component.limitations.map((id) => store.limitations.get(id)!).map((l) => `${l.title}. ${l.workaround}`), issues };
}
