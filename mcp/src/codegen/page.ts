import { RequestError } from '../errors.ts';
import type { KnowledgeStore } from '../knowledge/store.ts';
import { attr, Imports, indent, pascal, text, tidy, type CodeOptions, type GeneratedCode } from './emit.ts';
import { generateForm, type FieldSpec } from './form.ts';

export const PAGE_TYPES = ['dashboard', 'login', 'signup', 'otp', 'settings', 'table', 'form', 'faq', 'gallery', 'blank'] as const;
export type PageType = (typeof PAGE_TYPES)[number];

export interface PageSpec extends CodeOptions {
  type: PageType;
  title?: string;
  name?: string;
  theme?: string;
  /** Fields for `form`, `login` and `signup` pages. */
  fields?: FieldSpec[];
  /** Column names for `table` and `dashboard` pages. */
  columns?: string[];
  /** Wraps the page in RootComponent. Off when the app already has one. */
  withRoot?: boolean;
}

interface Section {
  /** Module-level code: types, constants, styled elements. */
  setup: string;
  /** Hooks and handlers inside the page component. */
  logic?: string;
  jsx: string;
  custom?: string[];
  notes?: string[];
}

interface Context {
  imports: Imports;
  store: KnowledgeStore;
  spec: PageSpec;
  isTs: boolean;
  name: string;
  title: string;
  /** Returns TypeScript-only source, or nothing for JSX. */
  t: (code: string) => string;
  theme: string;
}

const CARD = 'The library has no Card component, so `Card` is a small styled element built from its tokens.';
const card = (c: Context, width = '') => {
  c.imports.from('styled-components', 'styled').use('spacing', 'radii', 'shadows', 'themeVars');
  return `const Card = styled.section\`
  padding: \${spacing.xl};
  border: 1px solid \${themeVars.border};
  border-radius: \${radii.lg};
  background: \${themeVars.surface};
  color: \${themeVars.textPrimary};
  box-shadow: \${shadows.sm};${width && `\n  width: 100%;\n  max-width: ${width};\n  box-sizing: border-box;`}
\`;`;
};
const main = (c: Context) => {
  c.imports.from('styled-components', 'styled').use('spacing', 'media');
  return `const Main = styled.main\`
  max-width: 120rem;
  margin: 0 auto;
  padding: \${spacing.lg};
  box-sizing: border-box;

  @media \${media.up('md')} {
    padding: \${spacing['2xl']};
  }
\`;`;
};
const centered = (c: Context) => {
  c.imports.from('styled-components', 'styled').use('spacing');
  return `const Centered = styled.main\`
  display: grid;
  place-items: center;
  min-height: 100vh;
  padding: \${spacing.lg};
  box-sizing: border-box;
\`;`;
};
/** A heading that keeps its level but not the very large default size. */
const heading = (c: Context, value: string, tag = 'H1', size = '3xl') => {
  c.imports.use(tag, 'typography');
  return `<${tag} style={{ fontSize: typography.fontSize${/^\d/.test(size) ? `['${size}']` : `.${size}`} }}>${text(value)}</${tag}>`;
};
const themeProp = (c: Context) => (c.theme ? ` theme=${attr(c.theme)}` : '');

/** Generates a form with `generateForm` and splices it into the page file. */
const embedForm = (c: Context, fields: FieldSpec[], submitLabel: string) => {
  const formName = `${c.name.replace(/Page$/, '')}Form`;
  const form = generateForm({ name: formName, fields, submitLabel, language: c.spec.language, imports: c.spec.imports }, c.store);
  c.imports.use(...form.uses);
  const reactNames = /import \{ ([^}]+) \} from 'react';/.exec(form.code)?.[1].split(', ') ?? [];
  c.imports.from('react', ...reactNames);
  for (const m of form.code.matchAll(/import type \{ ([^}]+) \} from 'meticulous-ui';/g)) c.imports.type(...m[1].split(', '));
  const code = form.code.replace(/^import .*;\n/gm, '').replace('export default function', 'function').replace(/^export interface/m, 'interface').trim();
  return { formName, code, custom: form.customCode, notes: form.notes, valuesType: `${formName}Values` };
};

const columnsOf = (c: Context, fallback: string[]) => (c.spec.columns?.length ? c.spec.columns : fallback);
const keyOf = (label: string) => {
  const p = pascal(label, 'Column');
  return p[0].toLowerCase() + p.slice(1);
};
const table = (c: Context, fallback: string[], rowName: string) => {
  const columns = columnsOf(c, fallback);
  const keys = columns.map(keyOf);
  if (new Set(keys).size !== keys.length) throw new RequestError('Two columns have the same name.');
  c.imports.use('Table').type('TableColumn');
  const q = (s: string) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
  const safeKeys = keys.map((k) => (k === 'id' ? 'idLabel' : k));
  return `${c.t(`interface ${rowName} {\n  id: number;\n${safeKeys.map((k) => `  ${k}: string;`).join('\n')}\n}\n\n`)}const COLUMNS${c.t(`: TableColumn<${rowName}>[]`)} = [
${columns.map((h, i) => `  { key: '${safeKeys[i]}', header: ${q(h)}, isSortable: true },`).join('\n')}
];

// Sample data. Replace it with your own.
const ROWS${c.t(`: ${rowName}[]`)} = Array.from({ length: 24 }, (_, i) => ({
  id: i + 1,
${columns.map((h, i) => `  ${safeKeys[i]}: \`${h.replace(/[`$\\]/g, '')} \${i + 1}\`,`).join('\n')}
}));`;
};

const TEMPLATES: Record<PageType, (c: Context) => Section> = {
  dashboard: (c) => {
    c.imports.use('Grid', 'P', 'Sidebar', 'HomeFilled', 'BoxFilled', 'formatCompactNumber', 'formatCurrency', 'themeVars', 'typography', 'media', 'spacing', 'useMediaQuery').type('SidebarNavItem').from('react', 'useState');
    return {
      setup: `const NAV_ITEMS${c.t(': SidebarNavItem[]')} = [
  { id: 'home', label: 'Home', icon: <HomeFilled size={20} /> },
  { id: 'orders', label: 'Orders', icon: <BoxFilled size={20} />, badge: 3 },
];

// Sample data. Replace it with your own.
const METRICS = [
  { label: 'Revenue', value: formatCurrency(48250, 'USD', 'en-US'), change: '+12% this month' },
  { label: 'Orders', value: formatCompactNumber(1840), change: '+4% this month' },
  { label: 'Visitors', value: formatCompactNumber(96300), change: '-2% this month' },
];

${table(c, ['Order', 'Customer', 'Status'], 'Order')}

${card(c)}

const Shell = styled.div\`
  display: flex;
  min-height: 100vh;
\`;

const Content = styled.main\`
  flex: 1;
  min-width: 0;
  padding: \${spacing.lg};

  @media \${media.up('md')} {
    padding: \${spacing['2xl']};
  }
\`;`,
      logic: `const [activeId, setActiveId] = useState('home');
const [isCollapsed, setIsCollapsed] = useState(false);
const isNarrow = useMediaQuery(media.down('md'));`,
      jsx: `<Shell>
  <Sidebar${themeProp(c)}
    navItems={NAV_ITEMS}
    activeId={activeId}
    onNavChange={setActiveId}
    collapsed={isNarrow || isCollapsed}
    onCollapseToggle={() => setIsCollapsed((prev) => !prev)}
  />
  <Content>
    ${heading(c, c.title)}
    <Grid minChildWidth='22rem' gap={spacing.lg}>
      {METRICS.map(({ label, value, change }) => (
        <Card key={label}>
          <P size={typography.fontSize.sm} color={themeVars.textSecondary}>
            {label}
          </P>
          <P size={typography.fontSize['3xl']}>{value}</P>
          <P size={typography.fontSize.xs} color={themeVars.textSecondary}>
            {change}
          </P>
        </Card>
      ))}
    </Grid>
    ${heading(c, 'Recent orders', 'H2', '2xl')}
    <Table columns={COLUMNS} data={ROWS.slice(0, 8)} aria-label='Recent orders' />
  </Content>
</Shell>`,
      custom: [CARD, '`Shell` and `Content` place the sidebar beside the page.'],
      notes: ['The library has no charts. Add a chart library if you need them, and use the palettes for its colors.', '`useMediaQuery` is false during server rendering. Before 4.1.1 it throws there, so render this page on the client.'],
    };
  },

  login: (c) => {
    c.imports.use('Link', 'P', 'themeVars');
    const form = embedForm(c, c.spec.fields ?? [{ id: 'email', type: 'email', required: true }, { id: 'password', type: 'password', required: true }], 'Sign in');
    return {
      setup: `${form.code}\n\n${centered(c)}\n\n${card(c, '44rem')}`,
      jsx: `<Centered>
  <Card>
    ${heading(c, c.title)}
    <${form.formName} onSubmit={onSubmit} />
    <P size='1.4rem' color={themeVars.textSecondary}>
      New here? <Link href='/signup'>Create an account</Link>
    </P>
  </Card>
</Centered>`,
      custom: [CARD, ...form.custom],
      notes: [...form.notes, 'Throw an Error from `onSubmit` to show its message under the form.'],
    };
  },

  signup: (c) => {
    c.imports.use('Link', 'P', 'themeVars');
    const form = embedForm(c, c.spec.fields ?? [
      { id: 'name', label: 'Full name', required: true },
      { id: 'email', type: 'email', required: true },
      { id: 'password', type: 'password', required: true, strong: true },
      { id: 'confirmPassword', label: 'Confirm password', type: 'password', required: true, matches: 'password' },
      { id: 'terms', label: 'I accept the terms', type: 'checkbox', required: true },
    ], 'Create account');
    return {
      setup: `${form.code}\n\n${centered(c)}\n\n${card(c, '48rem')}`,
      jsx: `<Centered>
  <Card>
    ${heading(c, c.title)}
    <${form.formName} onSubmit={onSubmit} />
    <P size='1.4rem' color={themeVars.textSecondary}>
      Already registered? <Link href='/login'>Sign in</Link>
    </P>
  </Card>
</Centered>`,
      custom: [CARD, ...form.custom],
      notes: form.notes,
    };
  },

  otp: (c) => {
    c.imports.use('OtpInput', 'Button', 'P', 'themeVars').from('react', 'useState');
    return {
      setup: `const CODE_LENGTH = 6;\n\n${centered(c)}\n\n${card(c, '48rem')}`,
      logic: `const [code, setCode] = useState('');
const [error, setError] = useState('');
const [isChecking, setIsChecking] = useState(false);

const verify = async (value${c.t(': string')}) => {
  setError('');
  setIsChecking(true);
  try {
    await onSubmit(value);
  } catch (cause) {
    setError(cause instanceof Error ? cause.message : 'That code did not work. Try again.');
  } finally {
    setIsChecking(false);
  }
};`,
      jsx: `<Centered>
  <Card>
    ${heading(c, c.title)}
    <P size='1.6rem'>Enter the {CODE_LENGTH}-digit code we sent you.</P>
    <OtpInput${themeProp(c)} length={CODE_LENGTH} value={code} onChange={setCode} onComplete={verify} aria-label='Verification code' />
    {error && (
      <P role='alert' size='1.4rem' color={themeVars.danger}>
        {error}
      </P>
    )}
    <Button${themeProp(c)} isLoading={isChecking} disabled={code.length !== CODE_LENGTH} onClick={() => verify(code)}>
      Verify
    </Button>
  </Card>
</Centered>`,
      custom: [CARD],
    };
  },

  settings: (c) => {
    c.imports.use('Tabs', 'Switch', 'P', 'Dropdown').from('react', 'useState');
    const form = embedForm(c, c.spec.fields ?? [{ id: 'displayName', label: 'Display name', required: true }, { id: 'email', type: 'email', required: true }, { id: 'bio', type: 'textarea', maxLength: 160 }], 'Save changes');
    return {
      setup: `${form.code}

const LANGUAGES = [
  { label: 'English', value: 'en' },
  { label: 'Hindi', value: 'hi' },
];

${main(c)}

${card(c)}

const Row = styled.div\`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: \${spacing.lg};
  padding: \${spacing.md} 0;
\`;`,
      logic: `const [isEmailOn, setIsEmailOn] = useState(true);
const [language, setLanguage] = useState${c.t('<string | number>')}('en');`,
      jsx: `<Main>
  ${heading(c, c.title)}
  <Tabs${themeProp(c)}
    aria-label=${attr(c.title)}
    items={[
      {
        id: 'profile',
        label: 'Profile',
        content: (
          <Card>
            <${form.formName} onSubmit={onSubmit} />
          </Card>
        ),
      },
      {
        id: 'preferences',
        label: 'Preferences',
        content: (
          <Card>
            <Row>
              <P size='1.6rem'>Email notifications</P>
              <Switch checked={isEmailOn} onChange={setIsEmailOn} label='Email notifications' />
            </Row>
            <Row>
              <P size='1.6rem'>Language</P>
              <Dropdown options={LANGUAGES} value={language} onChange={setLanguage} width='20rem' aria-label='Language' />
            </Row>
          </Card>
        ),
      },
    ]}
    keepMounted
  />
</Main>`,
      custom: [CARD, '`Row` places a label beside its control.', ...form.custom],
      notes: [...form.notes, '`keepMounted` keeps unsaved text when the user switches tabs.'],
    };
  },

  table: (c) => {
    c.imports.use('Input', 'Pagination', 'useDebounce', 'fuzzySearch', 'paginate').from('react', 'useMemo', 'useState');
    c.imports.type('TableSort').use('multiSort');
    return {
      setup: `${table(c, ['Name', 'Email', 'Role'], 'Row')}

const PAGE_SIZE = 10;

${main(c)}

const Toolbar = styled.div\`
  max-width: 36rem;
  margin-bottom: \${spacing.lg};
\`;

const Footer = styled.div\`
  display: flex;
  justify-content: center;
  margin-top: \${spacing.lg};
\`;`,
      logic: `const [query, setQuery] = useState('');
const [page, setPage] = useState(1);
const [sort, setSort] = useState${c.t('<TableSort | null>')}(null);
const search = useDebounce(query, 300);

const rows = useMemo(() => {
  const matches = search ? fuzzySearch(ROWS, search) : ROWS;
  return sort ? multiSort(matches, [{ key: sort.key, order: sort.direction }]) : matches;
}, [search, sort]);
const { data, totalPages } = paginate(rows, page, PAGE_SIZE);`,
      jsx: `<Main>
  ${heading(c, c.title)}
  <Toolbar>
    <Input${themeProp(c)}
      name='table-search'
      type='search'
      label='Search'
      value={query}
      onChange={(e) => {
        setQuery(e.target.value);
        setPage(1);
      }}
    />
  </Toolbar>
  <Table
    columns={COLUMNS}
    data={data}
    sort={sort}
    onSortChange={setSort}
    isManualSort
    isStriped
    aria-label=${attr(c.title)}
    emptyMessage='No matches.'
  />
  {totalPages > 1 && (
    <Footer>
      <Pagination${themeProp(c)} pageNumber={page} setPageNumber={setPage} totalPages={totalPages} />
    </Footer>
  )}
</Main>`,
      custom: ['`Main`, `Toolbar` and `Footer` are layout elements built from the tokens.'],
      notes: ['Sorting happens before paging, through `isManualSort`, so it covers every row and not only the visible page.'],
    };
  },

  form: (c) => {
    const form = embedForm(c, c.spec.fields ?? [{ id: 'name', required: true }, { id: 'email', type: 'email', required: true }, { id: 'message', type: 'textarea', required: true, minLength: 10 }], 'Send');
    return {
      setup: `${form.code}\n\n${main(c)}\n\n${card(c, '64rem')}`,
      jsx: `<Main>
  <Card>
    ${heading(c, c.title)}
    <${form.formName} onSubmit={onSubmit} />
  </Card>
</Main>`,
      custom: [CARD, ...form.custom],
      notes: form.notes,
    };
  },

  faq: (c) => {
    c.imports.use('Accordion', 'P', 'Link').type('AccordionItem');
    return {
      setup: `// Sample content. Replace it with your own.
const QUESTIONS${c.t(': AccordionItem[]')} = [
  { id: 'billing', title: 'When am I billed?', content: 'On the first day of each month.' },
  { id: 'cancel', title: 'Can I cancel?', content: 'Yes, at any time from your settings.' },
];

${main(c)}`,
      jsx: `<Main>
  ${heading(c, c.title)}
  <Accordion items={QUESTIONS} allowMultiple />
  <P size='1.6rem'>
    Still stuck? <Link href='/contact'>Contact us</Link>
  </P>
</Main>`,
    };
  },

  gallery: (c) => {
    c.imports.use('Grid', 'Image', 'Modal').from('react', 'useState');
    return {
      setup: `// Sample images. Replace them with your own.
const PHOTOS = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  src: \`https://picsum.photos/id/\${i + 10}/800/600\`,
  alt: \`Landscape \${i + 1}\`,
}));

${main(c)}

const Thumbnail = styled.button\`
  padding: 0;
  border: none;
  background: none;
  cursor: zoom-in;
\`;`,
      logic: `const [selected, setSelected] = useState${c.t('<(typeof PHOTOS)[number] | null>')}(null);`,
      jsx: `<Main>
  ${heading(c, c.title)}
  <Grid minChildWidth='26rem' gap={spacing.lg}>
    {PHOTOS.map((photo) => (
      <Thumbnail key={photo.id} type='button' onClick={() => setSelected(photo)}>
        <Image src={photo.src} alt={photo.alt} height='auto' aspectRatio='4/3' />
      </Thumbnail>
    ))}
  </Grid>
  <Modal isOpen={selected !== null} onClose={() => setSelected(null)} title={selected?.alt} width='80rem'>
    {selected && <Image src={selected.src} alt={selected.alt} height='auto' aspectRatio='4/3' />}
  </Modal>
</Main>`,
      custom: ['`Thumbnail` is an unstyled button, so images can be opened with the keyboard.'],
    };
  },

  blank: (c) => {
    c.imports.use('P');
    return { setup: main(c), jsx: `<Main>\n  ${heading(c, c.title)}\n  <P size='1.6rem'>Start here.</P>\n</Main>` };
  },
};

const TITLES: Record<PageType, string> = {
  dashboard: 'Dashboard', login: 'Sign in', signup: 'Create your account', otp: 'Check your phone', settings: 'Settings',
  table: 'Team', form: 'Contact us', faq: 'Questions', gallery: 'Gallery', blank: 'New page',
};
/** What the page hands to the caller, if anything. */
const SUBMITS: Partial<Record<PageType, 'form' | 'code'>> = { login: 'form', signup: 'form', settings: 'form', form: 'form', otp: 'code' };

export function generatePage(spec: PageSpec, store: KnowledgeStore): GeneratedCode {
  const language = spec.language ?? 'tsx';
  const isTs = language === 'tsx';
  if (spec.theme && !store.palettes.has(spec.theme)) throw new RequestError(`"${spec.theme}" is not a palette. Use one of: ${[...store.palettes.keys()].join(', ')}.`);
  const imports = new Imports(store, spec);
  const base = pascal(spec.name ?? spec.type);
  const name = /Page$/.test(base) ? base : `${base}Page`;
  const c: Context = { imports, store, spec, isTs, name, title: spec.title ?? TITLES[spec.type], theme: spec.theme ?? '', t: (s) => (isTs ? s : '') };
  const section = TEMPLATES[spec.type](c);
  const withRoot = spec.withRoot ?? true;
  if (withRoot) imports.use('RootComponent');

  const submits = SUBMITS[spec.type];
  const valuesType = submits === 'code' ? 'string' : `${name.replace(/Page$/, '')}FormValues`;
  const arg = submits === 'code' ? 'code' : 'values';
  const params = submits ? `{ onSubmit }${isTs ? `: { onSubmit: (${arg}: ${valuesType}) => void | Promise<void> }` : ''}` : '';
  const jsx = withRoot ? `<RootComponent>\n${indent(section.jsx, 2)}\n</RootComponent>` : section.jsx;

  const code = `${imports}

${section.setup}

export default function ${name}(${params}) {
${section.logic ? `${indent(section.logic, 2)}\n` : ''}
  return (
${indent(jsx, 4)}
  );
}`.replace(/\) \{\n\n/, ') {\n');

  const notes = [...(section.notes ?? [])];
  notes.push(withRoot
    ? 'RootComponent sets the root font size that all sizes rely on. Render it once: if your app already has it, generate the page with `withRoot: false`.'
    : 'This page needs a RootComponent above it in the app.');
  return { code: tidy(code), language, uses: imports.used, customCode: section.custom ?? [], notes };
}
