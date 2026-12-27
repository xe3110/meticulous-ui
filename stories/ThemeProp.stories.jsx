import { useState } from 'react';
import { styled } from 'styled-components';

import Button from '../src/components/Button';
import Checkbox from '../src/components/Input/Checkbox';
import DatePicker from '../src/components/DatePicker';
import Dropdown from '../src/components/Dropdown';
import FileUploader from '../src/components/Input/FileUploader';
import Input from '../src/components/Input/Input';
import Link from '../src/components/Link';
import Loader from '../src/components/Loader';
import Modal from '../src/components/Modal';
import OtpInput from '../src/components/OtpInput';
import Pagination from '../src/components/Pagination';
import RadioGroup from '../src/components/Input/RadioGroup';
import Selectbox from '../src/components/Selectbox';
import Sidebar from '../src/components/Sidebar';
import Spinner from '../src/components/Spinner';
import Tabs from '../src/components/Tabs';
import Textarea from '../src/components/Input/Textarea';
import Timer from '../src/components/Timer';
import useDisclosure from '../src/hooks/useDisclosure';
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
  gap: 2.4rem;
  justify-items: start;
  font-family: sans-serif;
`;

const ThemePropDemo = ({ theme }) => {
  const { isOpen, open, close } = useDisclosure();
  const [checked, setChecked] = useState(true);
  const [plan, setPlan] = useState('monthly');
  const [country, setCountry] = useState('in');
  const [page, setPage] = useState(2);
  const [channels, setChannels] = useState(['email']);

  return (
    <Stack>
      <Button theme={theme} onClick={open}>
        Open
      </Button>
      <Input name='name' label='Name' theme={theme} />
      <Textarea name='notes' label='Notes' theme={theme} />
      <Checkbox label='Subscribe' value={checked} onChange={setChecked} theme={theme} />
      <RadioGroup
        name='plan'
        ariaLabel='Plan'
        options={PLANS}
        value={plan}
        onChange={setPlan}
        theme={theme}
      />
      <Dropdown options={COUNTRIES} value={country} onChange={setCountry} theme={theme} />
      <Selectbox options={CHANNELS} value={channels} onChange={setChannels} theme={theme} />
      <OtpInput length={4} theme={theme} />
      <Tabs
        aria-label='Example'
        items={[
          { id: 1, label: 'First', content: 'One' },
          { id: 2, label: 'Second', content: 'Two' },
        ]}
        theme={theme}
      />
      <DatePicker theme={theme} />
      <FileUploader theme={theme} />
      <Pagination pageNumber={page} setPageNumber={setPage} totalPages={5} theme={theme} />
      <Link href='#' theme={theme}>
        Read more
      </Link>
      <Loader theme={theme} />
      <Spinner theme={theme} />
      <Timer size={16} theme={theme} />
      <Sidebar
        style={{ minHeight: 0 }}
        storeName='Acme'
        navItems={[
          { id: 'home', label: 'Home', badge: 3 },
          { id: 'team', label: 'Team' },
        ]}
        activeId='home'
        theme={theme}
      />
      <Modal isOpen={isOpen} onClose={close} title='Edit' theme={theme}>
        The header line uses the theme.
      </Modal>
    </Stack>
  );
};

export default {
  title: 'Foundation/Theme Prop',
  component: ThemePropDemo,
  argTypes: {
    theme: themeArgType,
  },
  parameters: {
    docs: {
      description: {
        component:
          'Every component here takes the same `theme` prop: a palette name such as `teal`, or a palette object from `meticulous-ui/colors`.',
      },
    },
  },
};

export const Default = (args) => <ThemePropDemo {...args} />;
Default.args = { theme: 'teal' };

export const Dark = {
  render: Default,
  args: Default.args,
  globals: { colorMode: 'dark' },
  parameters: {
    docs: {
      source: {
        language: 'jsx',
        code: `<RootComponent isDark>
  <Button theme='teal'>Save</Button>
</RootComponent>`,
      },
    },
  },
};
