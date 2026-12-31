import { useState } from 'react';
import { styled } from 'styled-components';

import Toast, { ToastContainer } from '../src/components/Toast/Toast';
import grey from '../src/colors/grey';
import { ERROR, INFO, SUCCESS, WARNING } from '../src/components/Toast/constants';
import { themeVar } from '../src/tokens/theme';
import { isDarkArgType, darkStory } from './themes';

const P = styled.p`
  width: 100%;
  margin-top: 0.4rem;
  text-align: center;
  font-weight: 500;
  margin-bottom: 0;
  font-size: 1.8rem;
  color: ${themeVar('textPrimary', grey.m600)};
`;

const TYPE_INFO_MAP = {
  [SUCCESS]: {
    title: 'Successful',
    subtitle: 'You have logged in successfully',
  },
  [INFO]: {
    title: 'Info',
    subtitle: 'You will be logged out in 10 minutes',
  },
  [WARNING]: {
    title: 'Attention',
    subtitle: 'You will be logged out in 2 minutes',
  },
  [ERROR]: {
    title: 'Error',
    subtitle: 'Please check the password',
  },
};

export default {
  title: 'Organisms/Toast',
  component: ToastContainer,
  parameters: {
    docs: {
      description: {
        component: 'Toast types.',
      },
      source: {
        language: 'jsx',
        code: `
import { useState } from 'react';
import Button from 'meticulous-ui/components/Button';
import { ToastContainer } from 'meticulous-ui/components/Toast';

const Example = () => {
  const [toasts, setToasts] = useState([]);

  const notify = (toast) => {
    const id = \`toast-\${Date.now()}\`;
    const onExpire = () => setToasts((list) => list.filter((t) => t.id !== id));
    setToasts((list) => [...list, { ...toast, id, onExpire }]);
  };

  return (
    <>
      <ToastContainer toasts={toasts} />
      <Button onClick={() => notify({ type: 'success', title: 'Saved', subtitle: 'Your changes are live' })}>
        Save
      </Button>
      <Button theme='red' onClick={() => notify({ type: 'error', title: 'Failed', duration: 10 })}>
        Fail
      </Button>
    </>
  );
};
        `,
      },
    },
    controls: { include: ['isDark', 'hasFocusRing'] },
    actions: { disable: true },
  },
  args: { hasFocusRing: false },
  argTypes: {
    isDark: isDarkArgType,
    hasFocusRing: {
      control: 'boolean',
      description: "Shows the browser's focus outline around a toast opened with the keyboard",
      table: { defaultValue: { summary: 'false' } },
    },
  },
};

// Default story
export const Default = ({ hasFocusRing }) => {
  const [toasts, setToasts] = useState([]);
  const [duration, setDuration] = useState(5);

  const pop = (type) => {
    const id = `${type}-${Math.random().toString(16).slice(2)}`;
    const onExpire = () => setToasts((list) => list.filter((toast) => toast.id !== id));
    setToasts((list) => [...list, { id, type, duration, onExpire, ...TYPE_INFO_MAP[type] }]);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.28rem' }}>
      <ToastContainer toasts={toasts} hasFocusRing={hasFocusRing} />
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
        <label htmlFor='duration' style={{ fontSize: '1.4rem', fontWeight: 500 }}>
          Duration (s):
        </label>
        <input
          id='duration'
          type='number'
          min={1}
          max={30}
          value={duration}
          onChange={(e) => setDuration(Number(e.target.value))}
          style={{ width: '6rem', fontSize: '1.4rem', padding: '0.2rem 0.4rem' }}
        />
      </div>
      <button style={{ width: '12.8rem', height: '3.84rem' }} onClick={() => pop(SUCCESS)}>
        <P>Success</P>
      </button>
      <button style={{ width: '12.8rem', height: '3.84rem' }} onClick={() => pop(ERROR)}>
        <P>Error</P>
      </button>
      <button style={{ width: '12.8rem', height: '3.84rem' }} onClick={() => pop(WARNING)}>
        <P>Warning</P>
      </button>
      <button style={{ width: '12.8rem', height: '3.84rem' }} onClick={() => pop(INFO)}>
        <P>Info</P>
      </button>
    </div>
  );
};

Default.storyName = 'Toasts';

export const ClockwiseRotation = () => (
  <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
    <div>
      <P style={{ marginBottom: '0.8rem', fontSize: '1.2rem' }}>Counter-clockwise (default)</P>
      <Toast
        title='Default rotation'
        subtitle='Progress ring rotates counter-clockwise'
        visible
        duration={10}
      />
    </div>
    <div>
      <P style={{ marginBottom: '0.8rem', fontSize: '1.2rem' }}>Clockwise</P>
      <Toast
        title='Clockwise rotation'
        subtitle='Progress ring rotates clockwise'
        visible
        duration={10}
        hasClockwiseRotation
      />
    </div>
  </div>
);

ClockwiseRotation.storyName = 'Has Clockwise Rotation';

export const FocusRing = Default.bind({});
FocusRing.args = { hasFocusRing: true };
FocusRing.storyName = 'Has Focus Ring';
FocusRing.parameters = {
  docs: {
    source: {
      language: 'jsx',
      code: `
import { ToastContainer } from 'meticulous-ui/components/Toast';

const App = () => (
  <ToastContainer hasFocusRing toasts={toasts} />
);
`,
    },
  },
};

export const Dark = darkStory(
  Default,
  `
import { ToastContainer } from 'meticulous-ui/components/Toast';

const App = () => (
  <ToastContainer isDark toasts={toasts} />
);
`
);
