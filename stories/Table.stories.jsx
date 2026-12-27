import Table from '../src/components/Table';
import { themeVars } from '../src/tokens';
import { isDarkArgType, darkStory } from './themes';

const COLUMNS = [
  { key: 'invoice', header: 'Invoice', isSortable: true },
  { key: 'customer', header: 'Customer', isSortable: true },
  {
    key: 'status',
    header: 'Status',
    render: (value) => (
      <span style={{ color: value === 'Paid' ? themeVars.success : themeVars.danger }}>
        {value}
      </span>
    ),
  },
  {
    key: 'amount',
    header: 'Amount',
    align: 'right',
    isSortable: true,
    render: (value) => (value == null ? '—' : `$${value.toFixed(2)}`),
  },
];

const DATA = [
  { id: 1, invoice: 'INV-2', customer: 'Northwind', status: 'Paid', amount: 250 },
  { id: 2, invoice: 'INV-10', customer: 'Acme', status: 'Overdue', amount: 1200.5 },
  { id: 3, invoice: 'INV-1', customer: 'Globex', status: 'Paid', amount: null },
  { id: 4, invoice: 'INV-3', customer: 'Initech', status: 'Paid', amount: 90 },
];

const MANY_ROWS = Array.from({ length: 30 }, (_, index) => ({
  ...DATA[index % DATA.length],
  id: index,
  invoice: `INV-${index + 1}`,
}));

export default {
  title: 'Organisms/Table',
  component: Table,
  parameters: {
    docs: {
      description: {
        component: 'Displays rows of data with optional sorting, loading and empty states.',
      },
      source: {
        language: 'jsx',
        code: `
import Table from 'meticulous-ui/components/Table';

const columns = [
  { key: 'customer', header: 'Customer', isSortable: true },
  { key: 'amount', header: 'Amount', align: 'right', render: (value) => \`$\${value}\` },
];

const App = () => <Table caption='Invoices' columns={columns} data={invoices} />;
        `,
      },
    },
  },
  argTypes: { isDark: isDarkArgType },
};

export const Default = (args) => (
  <Table {...args} caption='Invoices' columns={COLUMNS} data={DATA} />
);
Default.args = { size: 'medium', isStriped: false, isLoading: false };

export const DefaultSort = () => (
  <Table
    caption='Invoices'
    columns={COLUMNS}
    data={DATA}
    defaultSort={{ key: 'amount', direction: 'desc' }}
  />
);

export const StickyHeader = () => (
  <Table caption='Invoices' columns={COLUMNS} data={MANY_ROWS} maxHeight='30rem' isStriped />
);

export const Loading = () => <Table aria-label='Invoices' columns={COLUMNS} isLoading />;

export const Empty = () => (
  <Table aria-label='Invoices' columns={COLUMNS} emptyMessage='No invoices yet' />
);

export const Dark = darkStory(
  Default,
  `
import Table from 'meticulous-ui/components/Table';

const App = () => (
  <Table isDark caption='Invoices' columns={columns} data={invoices} />
);
`
);
