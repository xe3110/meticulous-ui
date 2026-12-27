import { styled } from 'styled-components';

import ThemeProvider, { useTheme } from '../src/components/ThemeProvider';
import Button from '../src/components/Button';
import Input from '../src/components/Input/Input';
import Modal from '../src/components/Modal';
import useDisclosure from '../src/hooks/useDisclosure';
import Table from '../src/components/Table';
import Tabs from '../src/components/Tabs';
import teal from '../src/colors/teal';
import { radii, spacing, themeVars } from '../src/tokens';

const Page = styled.div`
  display: grid;
  gap: ${spacing.xl};
  padding: ${spacing.xl};
  min-height: 100vh;
  box-sizing: border-box;
  background: ${themeVars.background};
  color: ${themeVars.textPrimary};
  font-family: sans-serif;
  font-size: 1.4rem;
  align-content: start;
`;

const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.lg};
`;

const ModeButton = styled.button`
  justify-self: start;
  padding: ${spacing.sm} ${spacing.lg};
  border: none;
  border-radius: ${radii.md};
  background: ${themeVars.primary};
  color: ${themeVars.onPrimary};
  font: inherit;
  cursor: pointer;
`;

const Demo = () => {
  const { isDark, toggleMode } = useTheme();
  const { isOpen, open, close } = useDisclosure();
  return (
    <Page>
      <ModeButton type='button' onClick={toggleMode}>
        Switch to {isDark ? 'light' : 'dark'}
      </ModeButton>
      <Row>
        <Button onClick={open}>Open</Button>
        <Button theme='teal'>Teal</Button>
        <Button disabled>Disabled</Button>
        <Button isLoading>Loading</Button>
      </Row>
      <Row>
        <Input name='name' label='Name' outerBackground={themeVars.background} />
        <Input
          name='email'
          label='Email'
          defaultValue='asha@'
          hasError
          helperText='Enter a full address'
          outerBackground={themeVars.background}
        />
      </Row>
      <Modal
        isOpen={isOpen}
        onClose={close}
        title='Edit'
        footer={<Button onClick={close}>Save</Button>}
      >
        <Input name='title' label='Title' defaultValue='Draft' />
      </Modal>
      <Tabs
        aria-label='Example'
        variant='pill'
        items={[
          { id: 'one', label: 'First', content: 'Panel text uses textPrimary.' },
          { id: 'two', label: 'Second', content: 'Second panel.' },
        ]}
      />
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
    </Page>
  );
};

export default {
  title: 'Foundation/ThemeProvider',
  component: ThemeProvider,
  parameters: {
    layout: 'fullscreen',
    hasOwnMode: true,
    docs: {
      // Each story sets variables on :root, so give each its own document.
      story: { inline: false, height: '70rem' },
      description: {
        component: 'Defines the semantic color tokens as CSS custom properties for each mode.',
      },
      source: {
        language: 'jsx',
        code: `
import ThemeProvider, { useTheme } from 'meticulous-ui/components/ThemeProvider';

const App = () => {
  const [isDark, setIsDark] = useState(false);
  return (
    <ThemeProvider isDark={isDark}>
      <Page onToggle={() => setIsDark((prev) => !prev)} />
    </ThemeProvider>
  );
};
        `,
      },
    },
  },
};

export const Default = () => (
  <ThemeProvider defaultMode='light'>
    <Demo />
  </ThemeProvider>
);

export const Dark = () => (
  <ThemeProvider defaultMode='dark'>
    <Demo />
  </ThemeProvider>
);

export const CustomTokens = () => (
  <ThemeProvider defaultMode='light' light={{ primary: teal.m800 }} dark={{ primary: teal.m200 }}>
    <Demo />
  </ThemeProvider>
);
