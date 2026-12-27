import { useState } from 'react';
import { styled } from 'styled-components';

import Accordion from '../src/components/Accordion';
import Button from '../src/components/Button';
import Checkbox from '../src/components/Input/Checkbox';
import DatePicker from '../src/components/DatePicker';
import Dropdown from '../src/components/Dropdown';
import Input from '../src/components/Input/Input';
import Link from '../src/components/Link';
import Modal from '../src/components/Modal';
import Pagination from '../src/components/Pagination';
import RadioGroup from '../src/components/Input/RadioGroup';
import RootComponent from '../src/components/RootComponent';
import Selectbox from '../src/components/Selectbox';
import Shimmer from '../src/components/Shimmer';
import Switch from '../src/components/Switch';
import Table from '../src/components/Table';
import Tabs from '../src/components/Tabs';
import Toast from '../src/components/Toast';
import Tooltip from '../src/components/Tooltip';
import { H5 } from '../src/components/Typography/Headings';
import P from '../src/components/Typography/P';
import useDisclosure from '../src/hooks/useDisclosure';
import { spacing, themeVars } from '../src/tokens';
import { themeArgType } from './themes';

const PLANS = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'yearly', label: 'Yearly' },
];

const COUNTRIES = [
  { value: 'in', label: 'India' },
  { value: 'de', label: 'Germany' },
  { value: 'jp', label: 'Japan' },
];

const CHANNELS = [
  { value: 'email', label: 'Email' },
  { value: 'sms', label: 'SMS' },
  { value: 'push', label: 'Push' },
];

const Stack = styled.div`
  display: grid;
  gap: ${spacing.xl};
  justify-items: start;
  padding: ${spacing.xl};
  font-family: sans-serif;
`;

const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.lg};
`;

const Demo = ({ theme, isDark, onToggle }) => {
  const { isOpen, open, close } = useDisclosure();
  const [checked, setChecked] = useState(true);
  const [plan, setPlan] = useState('monthly');
  const [country, setCountry] = useState('in');
  const [channels, setChannels] = useState(['email']);
  const [page, setPage] = useState(2);

  return (
    <Stack>
      <Row>
        <Switch checked={isDark} onChange={onToggle} label='Dark mode' />
        <P>Dark mode is {isDark ? 'on' : 'off'}</P>
      </Row>
      <H5 style={{ margin: 0 }}>Every component follows isDark</H5>
      <Row>
        <Button theme={theme} onClick={open}>
          Open modal
        </Button>
        <Tooltip content='Tooltips invert the page'>
          <Button theme={theme}>Hover</Button>
        </Tooltip>
        <Button disabled>Disabled</Button>
        <Link href='#' theme={theme}>
          Read more
        </Link>
      </Row>
      <Input name='name' label='Name' theme={theme} outerBackground={themeVars.background} />
      <Row>
        <Dropdown options={COUNTRIES} value={country} onChange={setCountry} theme={theme} />
        <Selectbox options={CHANNELS} value={channels} onChange={setChannels} theme={theme} />
      </Row>
      <Checkbox label='Subscribe' value={checked} onChange={setChecked} theme={theme} />
      <RadioGroup
        name='plan'
        ariaLabel='Plan'
        options={PLANS}
        value={plan}
        onChange={setPlan}
        theme={theme}
      />
      <Tabs
        aria-label='Example'
        theme={theme}
        items={[
          { id: 1, label: 'First', content: 'First panel' },
          { id: 2, label: 'Second', content: 'Second panel' },
        ]}
      />
      <Accordion items={[{ id: 1, title: 'What is isDark?', content: 'A boolean prop.' }]} />
      <Table
        caption='Members'
        columns={[
          { key: 'name', header: 'Name', isSortable: true },
          { key: 'role', header: 'Role' },
        ]}
        data={[
          { id: 1, name: 'Asha', role: 'Owner' },
          { id: 2, name: 'Ben', role: 'Editor' },
        ]}
      />
      <Pagination pageNumber={page} setPageNumber={setPage} totalPages={5} theme={theme} />
      <DatePicker theme={theme} />
      <Toast type='success' title='Saved' subtitle='Your changes are live' duration={600} />
      <Shimmer width='30rem' height='4rem' />
      <Modal isOpen={isOpen} onClose={close} title='Edit' theme={theme}>
        <Input name='title' label='Title' defaultValue='Draft' theme={theme} />
      </Modal>
    </Stack>
  );
};

export default {
  title: 'Foundation/Dark Mode',
  component: Demo,
  argTypes: { theme: themeArgType },
  parameters: {
    layout: 'fullscreen',
    hasOwnMode: true,
    docs: {
      description: {
        component:
          'One `isDark` boolean switches every component. Set it once on `RootComponent` or `ThemeProvider`, or on a single component.',
      },
      source: {
        language: 'jsx',
        code: `
import { useState } from 'react';
import RootComponent from 'meticulous-ui/components/RootComponent';
import Switch from 'meticulous-ui/components/Switch';

const App = () => {
  const [isDark, setIsDark] = useState(false);
  return (
    <RootComponent isDark={isDark}>
      <Switch checked={isDark} onChange={setIsDark} label='Dark mode' />
      <Page />
    </RootComponent>
  );
};
        `,
      },
    },
  },
};

export const Default = ({ theme }) => {
  const [isDark, setIsDark] = useState(true);
  return (
    <RootComponent isDark={isDark}>
      <Demo theme={theme} isDark={isDark} onToggle={setIsDark} />
    </RootComponent>
  );
};
Default.args = { theme: 'blue' };

export const SingleComponent = () => {
  const [country, setCountry] = useState('in');
  return (
    <Stack>
      <P>This page is light; only the second date picker sets isDark.</P>
      <Row>
        <DatePicker isDark={false} />
        <DatePicker isDark />
      </Row>
      <Dropdown options={COUNTRIES} value={country} onChange={setCountry} />
    </Stack>
  );
};
