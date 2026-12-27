import { useEffect, useState } from 'react';
import OtpInput from '../src/components/OtpInput';
import { themeArgType, isDarkArgType, darkStory } from './themes';

export default {
  title: 'Molecules/OtpInput',
  component: OtpInput,
  parameters: {
    docs: {
      description: {
        component: 'OTP input.',
      },
      source: {
        language: 'jsx',
        code: `
          import OtpInput from 'meticulous-ui/components/OtpInput';

          export const Default = (args) => {
            const [val, setVal] = useState('');

            const onChange = (val) => {
              setVal(val);
            };

            return <OtpInput value={val} onComplete={onChange} onChange={onChange} />;
          };
        `,
      },
    },
  },
  argTypes: {
    isDark: isDarkArgType,
    theme: themeArgType,
    length: {
      description: 'Number of OTP input boxes',
      control: 'number',
    },
    value: {
      description: 'Controlled OTP value (digits only)',
      control: 'text',
    },
    onChange: { description: 'Called with the current OTP string on each keystroke' },
    onComplete: { description: 'Called with the completed OTP string when all boxes are filled' },
  },
};

// Default story
export const Default = (args) => {
  const [val, setVal] = useState('');

  useEffect(() => {
    setVal(args?.value);
  }, [args?.value]);

  const onChange = (val) => {
    setVal(val);
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <OtpInput
        length={args?.length}
        value={val}
        theme={args?.theme}
        onComplete={onChange}
        onChange={onChange}
      />
    </div>
  );
};

Default.storyName = 'OTP Entry';

Default.args = {
  theme: 'blue',
  length: 6,
  value: '',
};

export const Dark = darkStory(
  Default,
  `
import OtpInput from 'meticulous-ui/components/OtpInput';

const App = () => (
  <OtpInput isDark value={value} onChange={setValue} />
);
`
);
