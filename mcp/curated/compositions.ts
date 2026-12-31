import type { Composition } from '../src/knowledge/types.ts';

/**
 * Hand-written examples. Each one is type-checked against `index.d.ts` and rendered from
 * the built library by `mcp/test/generated-code.test.ts`.
 */
const toastExample = `import { useState } from 'react';
import type { ToastItem, ToastType } from 'meticulous-ui';
import { ToastContainer } from 'meticulous-ui/components/Toast';
import Button from 'meticulous-ui/components/Button';

export default function ToastExample() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const notify = (type: ToastType, title: string, subtitle?: string) => {
    const id = crypto.randomUUID();
    const remove = () => setToasts((prev) => prev.filter((toast) => toast.id !== id));
    // duration is in seconds
    setToasts((prev) => [...prev, { id, type, title, subtitle, duration: 5, onExpire: remove }]);
  };

  return (
    <>
      <Button onClick={() => notify('success', 'Saved', 'Your changes are live.')}>Save</Button>
      <ToastContainer toasts={toasts} />
    </>
  );
}`;

const confirmExample = `import Button from 'meticulous-ui/components/Button';
import Modal from 'meticulous-ui/components/Modal';
import P from 'meticulous-ui/components/Typography/P';
import useDisclosure from 'meticulous-ui/hooks/useDisclosure';

export default function DeleteProject({ onDelete = () => {} }: { onDelete?: () => void }) {
  const { isOpen, open, close } = useDisclosure();

  const confirm = () => {
    onDelete();
    close();
  };

  return (
    <>
      <Button theme='red' onClick={open}>
        Delete
      </Button>
      <Modal
        isOpen={isOpen}
        onClose={close}
        title='Delete project?'
        footer={
          <>
            <Button theme='grey' onClick={close}>
              Cancel
            </Button>
            <Button theme='red' onClick={confirm}>
              Delete
            </Button>
          </>
        }
      >
        <P size='1.6rem'>This cannot be undone.</P>
      </Modal>
    </>
  );
}`;

const QR_EXAMPLE = `import { useState } from 'react';
import Button from 'meticulous-ui/components/Button';
import P from 'meticulous-ui/components/Typography/P';
import getJsonContentAsQr from 'meticulous-ui/utils/getJsonContentAsQr';
import getQrAsJsonContent from 'meticulous-ui/utils/getQrAsJsonContent';

export default function TicketQr() {
  const [image, setImage] = useState('');
  const [message, setMessage] = useState('');

  const createQr = async () => {
    const result = await getJsonContentAsQr({ ticket: 42 }, { width: 200 });
    if (result.success) setImage(result.dataUrl);
    else setMessage(result.error);
  };

  const readQr = async () => {
    const result = await getQrAsJsonContent(image);
    setMessage(result.success ? result.text : result.error);
  };

  return (
    <>
      <Button onClick={createQr}>Create</Button>
      {image && <img src={image} alt='Ticket QR code' />}
      {image && <Button onClick={readQr}>Read</Button>}
      <P size='1.4rem'>{message}</P>
    </>
  );
}`;

export const compositions: Composition[] = [
  {
    id: 'toast-manager',
    title: 'Toasts triggered from anywhere in a page',
    terms: ['toast', 'notification', 'snackbar', 'notify user', 'success message'],
    uses: ['ToastContainer', 'Button'],
    explanation: 'State holds the visible toasts. Each toast removes itself in `onExpire`, because ToastContainer does not change the array you give it.',
    code: toastExample,
  },
  {
    id: 'confirm-dialog',
    title: 'Confirmation dialog',
    terms: ['confirm', 'delete confirmation', 'are you sure', 'dialog', 'destructive action'],
    uses: ['Modal', 'Button', 'P', 'useDisclosure'],
    explanation: '`useDisclosure` holds the open state. The actions go in `footer`, which Modal aligns to the right.',
    code: confirmExample,
  },
  {
    id: 'date-field',
    title: 'Date field that opens a calendar',
    terms: ['date input', 'date field', 'calendar popup', 'date picker dropdown'],
    uses: ['DatePicker', 'Modal', 'Button', 'formatDate', 'useDisclosure'],
    explanation: 'DatePicker is an inline calendar, so a Modal hosts it. `showFooter={false}` makes a click choose the date at once. Modal unmounts its content when closed, so DatePicker picks up the current value the next time it opens.',
    code: `import { useState } from 'react';
import Button from 'meticulous-ui/components/Button';
import DatePicker from 'meticulous-ui/components/DatePicker';
import Modal from 'meticulous-ui/components/Modal';
import useDisclosure from 'meticulous-ui/hooks/useDisclosure';
import formatDate from 'meticulous-ui/utils/formatDate';

export default function DateField() {
  const [date, setDate] = useState<Date | null>(null);
  const { isOpen, open, close } = useDisclosure();

  return (
    <>
      <Button onClick={open} width={20}>
        {date ? formatDate(date) : 'Choose a date'}
      </Button>
      <Modal isOpen={isOpen} onClose={close} title='Choose a date'>
        <DatePicker
          value={date}
          showFooter={false}
          onChange={(value: Date | null) => {
            setDate(value);
            close();
          }}
        />
      </Modal>
    </>
  );
}`,
  },
  {
    id: 'searchable-table',
    title: 'Searchable, sortable, paginated table',
    terms: ['data table', 'search table', 'filter table', 'table with pagination', 'admin list'],
    uses: ['Table', 'Input', 'Pagination', 'useDebounce', 'paginate', 'fuzzySearch', 'Grid'],
    explanation: 'Filtering runs on the debounced query, then `paginate` cuts the page. Table sorts only the rows it is given, so with pagination this sorts one page. To sort everything, use `isManualSort` and sort before paginating.',
    code: `import { useMemo, useState } from 'react';
import type { TableColumn } from 'meticulous-ui';
import Grid from 'meticulous-ui/components/Grid';
import Input from 'meticulous-ui/components/Input/Input';
import Pagination from 'meticulous-ui/components/Pagination';
import Table from 'meticulous-ui/components/Table';
import useDebounce from 'meticulous-ui/hooks/useDebounce';
import fuzzySearch from 'meticulous-ui/utils/fuzzySearch';
import paginate from 'meticulous-ui/utils/paginate';

interface Member {
  id: number;
  name: string;
  email: string;
}

const MEMBERS: Member[] = [
  { id: 1, name: 'Asha Rao', email: 'asha@example.com' },
  { id: 2, name: 'Ben Ortiz', email: 'ben@example.com' },
  { id: 3, name: 'Chen Li', email: 'chen@example.com' },
];

const COLUMNS: TableColumn<Member>[] = [
  { key: 'name', header: 'Name', isSortable: true },
  { key: 'email', header: 'Email' },
];

export default function MembersTable() {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const search = useDebounce(query, 300);

  const matches = useMemo(() => (search ? fuzzySearch(MEMBERS, search) : MEMBERS), [search]);
  const { data, totalPages } = paginate(matches, page, 2);

  return (
    <Grid gap='1.6rem'>
      <Input
        name='member-search'
        label='Search members'
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setPage(1);
        }}
      />
      <Table<Member> columns={COLUMNS} data={data} aria-label='Members' emptyMessage='No members match.' />
      {totalPages > 1 && (
        <Pagination pageNumber={page} setPageNumber={setPage} totalPages={totalPages} />
      )}
    </Grid>
  );
}`,
  },
  {
    id: 'modal-form',
    title: 'Form in a dialog',
    terms: ['form in modal', 'edit dialog', 'create dialog', 'modal form'],
    uses: ['Modal', 'Form', 'Input', 'Button', 'isEmail', 'useDisclosure'],
    explanation: "Form renders its own submit button when `onSubmit` is set, so the dialog needs no footer. Each field gets a unique `name` and an `aria-label`, because Form ties its labels to the controls only since 4.1.1.",
    code: `import type { FormFieldDef } from 'meticulous-ui';
import Button from 'meticulous-ui/components/Button';
import Form from 'meticulous-ui/components/Form';
import Input from 'meticulous-ui/components/Input/Input';
import Modal from 'meticulous-ui/components/Modal';
import useDisclosure from 'meticulous-ui/hooks/useDisclosure';
import isEmail from 'meticulous-ui/utils/isEmail';

const FIELDS: FormFieldDef[] = [
  {
    id: 'email',
    label: 'Email',
    component: Input,
    isMandatory: true,
    compProps: { name: 'invite-email', type: 'email', 'aria-label': 'Email' },
    validate: (value) => (isEmail(value) ? null : 'Enter a valid email address'),
  },
];

export default function InviteMember({
  onInvite = () => {},
}: {
  onInvite?: (values: Record<string, string>) => void;
}) {
  const { isOpen, open, close } = useDisclosure();

  return (
    <>
      <Button onClick={open}>Invite</Button>
      <Modal isOpen={isOpen} onClose={close} title='Invite a member'>
        <Form
          fields={FIELDS}
          submitLabel='Send'
          onSubmit={(values) => {
            onInvite(values);
            close();
          }}
        />
      </Modal>
    </>
  );
}`,
  },
  {
    id: 'app-shell',
    title: 'App shell with sidebar and dark mode',
    terms: ['app shell', 'layout', 'sidebar layout', 'admin layout', 'dark mode toggle', 'dashboard layout'],
    uses: ['RootComponent', 'ThemeProvider', 'useTheme', 'Sidebar', 'Switch', 'themeVars', 'spacing'],
    explanation: '`ThemeProvider` holds the mode and `useTheme` switches it. `RootComponent` goes inside it and sets the root font size that every component relies on.',
    code: `import { useState } from 'react';
import type { ReactNode } from 'react';
import type { SidebarNavItem } from 'meticulous-ui';
import HomeFilled from 'meticulous-ui/components/Icons/HomeFilled';
import BoxFilled from 'meticulous-ui/components/Icons/BoxFilled';
import RootComponent from 'meticulous-ui/components/RootComponent';
import Sidebar from 'meticulous-ui/components/Sidebar';
import Switch from 'meticulous-ui/components/Switch';
import ThemeProvider, { useTheme } from 'meticulous-ui/components/ThemeProvider';
import { spacing } from 'meticulous-ui/tokens';

const NAV_ITEMS: SidebarNavItem[] = [
  { id: 'home', label: 'Home', icon: <HomeFilled size={20} /> },
  { id: 'orders', label: 'Orders', icon: <BoxFilled size={20} />, badge: 3 },
];

function Shell({ children }: { children?: ReactNode }) {
  const { isDark, toggleMode } = useTheme();
  const [activeId, setActiveId] = useState('home');
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar
        navItems={NAV_ITEMS}
        activeId={activeId}
        onNavChange={setActiveId}
        collapsed={isCollapsed}
        onCollapseToggle={() => setIsCollapsed((prev) => !prev)}
      />
      <main style={{ flex: 1, minWidth: 0, padding: spacing.xl }}>
        <Switch checked={isDark} onChange={toggleMode} label='Dark mode' />
        {children}
      </main>
    </div>
  );
}

export default function App({ children }: { children?: ReactNode }) {
  return (
    <ThemeProvider defaultMode='system'>
      <RootComponent>
        <Shell>{children}</Shell>
      </RootComponent>
    </ThemeProvider>
  );
}`,
  },
  {
    id: 'token-card',
    title: 'Card and badge from tokens',
    terms: ['card', 'panel', 'badge', 'tag', 'chip', 'status pill', 'stat card', 'metric'],
    uses: ['Grid', 'P', 'H5', 'spacing', 'radii', 'shadows', 'themeVars', 'formatCompactNumber', 'green'],
    explanation: 'The library has no Card or Badge. These are custom styled elements that use its tokens, so the card follows dark mode through `themeVars`.',
    code: `import { styled } from 'styled-components';
import green from 'meticulous-ui/colors/green';
import Grid from 'meticulous-ui/components/Grid';
import { H5 } from 'meticulous-ui/components/Typography/Headings';
import P from 'meticulous-ui/components/Typography/P';
import { radii, shadows, spacing, themeVars } from 'meticulous-ui/tokens';
import formatCompactNumber from 'meticulous-ui/utils/formatCompactNumber';

const Card = styled.section\`
  padding: \${spacing.lg};
  border: 1px solid \${themeVars.border};
  border-radius: \${radii.lg};
  background: \${themeVars.surface};
  box-shadow: \${shadows.sm};
\`;

const Badge = styled.span\`
  padding: \${spacing.xs} \${spacing.sm};
  border-radius: \${radii.full};
  background: \${green.m100};
  color: \${green.m900};
  font-size: 1.2rem;
\`;

export default function Metrics() {
  return (
    <Grid minChildWidth='22rem' gap={spacing.lg}>
      <Card>
        <P size='1.4rem'>Visitors</P>
        <H5>{formatCompactNumber(48200)}</H5>
        <Badge>+12% this week</Badge>
      </Card>
    </Grid>
  );
}`,
  },
  {
    id: 'multi-step-form',
    title: 'Multi-step form',
    terms: ['wizard', 'stepper', 'multi step form', 'onboarding'],
    uses: ['Form', 'Input', 'P', 'isRequired', 'isEmail'],
    explanation: 'Each step is its own Form. The `key` gives every step a fresh Form, since Form reads its initial values once. Validation of a step is what lets the user move on.',
    code: `import { useState } from 'react';
import type { FormFieldDef } from 'meticulous-ui';
import Form from 'meticulous-ui/components/Form';
import Input from 'meticulous-ui/components/Input/Input';
import P from 'meticulous-ui/components/Typography/P';
import isEmail from 'meticulous-ui/utils/isEmail';
import isRequired from 'meticulous-ui/utils/isRequired';

const STEPS: FormFieldDef[][] = [
  [
    {
      id: 'company',
      label: 'Company',
      component: Input,
      compProps: { name: 'company', 'aria-label': 'Company' },
      validate: (value) => (isRequired(value) ? null : 'Company is required'),
    },
  ],
  [
    {
      id: 'email',
      label: 'Work email',
      component: Input,
      compProps: { name: 'work-email', type: 'email', 'aria-label': 'Work email' },
      validate: (value) => (isEmail(value) ? null : 'Enter a valid email address'),
    },
  ],
];

export default function Onboarding({
  onComplete = () => {},
}: {
  onComplete?: (values: Record<string, string>) => void;
}) {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Record<string, string>>({});
  const isLast = step === STEPS.length - 1;

  const next = (stepValues: Record<string, string>) => {
    const all = { ...values, ...stepValues };
    setValues(all);
    if (isLast) onComplete(all);
    else setStep(step + 1);
  };

  return (
    <>
      <P size='1.4rem'>
        Step {step + 1} of {STEPS.length}
      </P>
      <Form key={step} fields={STEPS[step]} submitLabel={isLast ? 'Finish' : 'Next'} onSubmit={next} />
    </>
  );
}`,
  },
];

/** Examples for exports whose stories have no valid snippet, or none that works in TypeScript. */
export const extraExamples: Record<string, { title: string; code: string }[]> = {
  ToastContainer: [{ title: 'Show toasts from state', code: toastExample }],
  Toast: [{ title: 'Show toasts from state', code: toastExample }],
  Modal: [{ title: 'Confirmation dialog', code: confirmExample }],
  Input: [
    {
      title: 'Validated email field',
      code: `import { useState } from 'react';
import Input from 'meticulous-ui/components/Input/Input';
import isEmail from 'meticulous-ui/utils/isEmail';

export default function EmailField() {
  const [email, setEmail] = useState('');
  const hasError = email !== '' && !isEmail(email);

  return (
    <Input
      name='email'
      type='email'
      label='Email'
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      hasError={hasError}
      helperText={hasError ? 'Enter a valid email address' : ''}
    />
  );
}`,
    },
  ],
  FileUploader: [
    {
      title: 'Read the chosen files',
      code: `import { useState } from 'react';
import FileUploader from 'meticulous-ui/components/Input/FileUploader';
import P from 'meticulous-ui/components/Typography/P';

export default function Attachments() {
  const [files, setFiles] = useState<File[]>([]);

  return (
    <>
      <FileUploader
        label='Attach'
        accept='image/*'
        isMultiple
        width={16}
        onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
      />
      <P size='1.4rem'>{files.length} files chosen</P>
    </>
  );
}`,
    },
  ],
  Sidebar: [
    {
      title: 'Collapsible navigation',
      code: `import { useState } from 'react';
import type { SidebarNavItem } from 'meticulous-ui';
import HomeFilled from 'meticulous-ui/components/Icons/HomeFilled';
import BoxFilled from 'meticulous-ui/components/Icons/BoxFilled';
import Sidebar from 'meticulous-ui/components/Sidebar';

const NAV_ITEMS: SidebarNavItem[] = [
  { id: 'home', label: 'Home', icon: <HomeFilled size={20} /> },
  {
    id: 'products',
    label: 'Products',
    icon: <BoxFilled size={20} />,
    children: [{ id: 'stock', label: 'Stock', badge: 4 }],
  },
];

export default function Navigation() {
  const [activeId, setActiveId] = useState('home');
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <Sidebar
      navItems={NAV_ITEMS}
      activeId={activeId}
      onNavChange={setActiveId}
      collapsed={isCollapsed}
      onCollapseToggle={() => setIsCollapsed((prev) => !prev)}
    />
  );
}`,
    },
  ],
  getJsonContentAsQr: [{ title: 'Show and read back a QR code', code: QR_EXAMPLE }],
  getQrAsJsonContent: [{ title: 'Show and read back a QR code', code: QR_EXAMPLE }],
  composeProviders: [
    {
      title: 'Combine two contexts',
      code: `import type { ReactNode } from 'react';
import composeProviders from 'meticulous-ui/reactUtils/composeProviders';
import createContextHook from 'meticulous-ui/reactUtils/createContextHook';

const [LocaleContext, useLocale] = createContextHook<string>();
const [UserContext, useUser] = createContextHook<{ name: string }>();

const AppProviders = composeProviders(
  ({ children }: { children: ReactNode }) => <LocaleContext value='en'>{children}</LocaleContext>,
  ({ children }: { children: ReactNode }) => <UserContext value={{ name: 'Asha' }}>{children}</UserContext>
);

const Greeting = () => (
  <p>
    {useUser().name} ({useLocale()})
  </p>
);

export default function App() {
  return (
    <AppProviders>
      <Greeting />
    </AppProviders>
  );
}`,
    },
  ],
};
