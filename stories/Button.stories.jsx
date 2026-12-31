import Button from '../src/components/Button/Button';
import Add from '../src/components/Icons/Add';
import ChevronRight from '../src/components/Icons/ChevronRight';
import { H6 } from '../src/components/Typography/Headings';
import { themeArgType, THEMES, THEMES_SOURCE } from './themes';

const SIZES = [
  {
    size: 'small',
    label: 'Small',
  },
  {
    size: 'medium',
    label: 'Medium',
  },
  {
    size: 'large',
    label: 'Large',
  },
  {
    size: 'ex-large',
    label: 'Extra Large',
  },
];

export default {
  title: 'Atoms/Button',
  component: Button,
  parameters: {
    docs: {
      description: {
        component: 'A Button component to render & display a button.',
      },
      source: {
        language: 'jsx',
        code: `
          import Button from 'meticulous-ui/components/Button';

          const ButtonWrapper = () => {
            const onClick = (e) => {
              console.log(e);
            };

            return (
              <Button onClick={onClick}>Click me</Button>
            );
          };
        `,
      },
    },
  },
  argTypes: {
    theme: themeArgType,
    size: {
      description: "Button size variant: `'small'`, `'medium'`, `'large'`, or `'ex-large'`",
      control: 'select',
      options: ['small', 'medium', 'large', 'ex-large'],
    },
    width: {
      description: 'Override the button width',
      control: 'number',
    },
    textColor: {
      description: 'Override the label and icon color',
      control: 'text',
    },
    isLoading: {
      description: 'Shows a spinner and disables interaction while true',
    },
    disabled: {
      description: 'Disables the button',
    },
    leftIcon: {
      description: 'Icon component or element shown to the left of the label',
      control: false,
    },
    rightIcon: {
      description: 'Icon component or element shown to the right of the label',
      control: false,
    },
    children: {
      description: 'Button label or content',
    },
  },
};

// Default story
export const Default = (args) => {
  const onClick = (e) => {
    console.log('Button clicked!', e);
  };

  return (
    <Button {...args} onClick={onClick}>
      Click me
    </Button>
  );
};

export const WithIcons = {
  name: 'With Icons',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    docs: {
      source: {
        language: 'jsx',
        code: `
import Button from 'meticulous-ui/components/Button';
import Add from 'meticulous-ui/components/Icons/Add';
import ChevronRight from 'meticulous-ui/components/Icons/ChevronRight';

const WithIcons = () => (
  <>
    <Button leftIcon={Add}>New project</Button>
    <Button theme='teal' rightIcon={<ChevronRight size={16} />}>Continue</Button>
  </>
);
        `,
      },
    },
  },
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.6rem' }}>
      <Button leftIcon={Add}>New project</Button>
      <Button theme='teal' rightIcon={<ChevronRight size={16} />}>
        Continue
      </Button>
      <Button size='small' leftIcon={Add}>
        Small
      </Button>
      <Button leftIcon={Add} disabled>
        Disabled
      </Button>
      <Button leftIcon={Add} isLoading>
        Loading
      </Button>
    </div>
  ),
};

export const DifferentSizes = {
  name: 'Different Sizes',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    docs: {
      source: {
        language: 'jsx',
        code: `
import Button from 'meticulous-ui/components/Button';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const SIZES = [
  { size: 'small', label: 'Small' },
  { size: 'medium', label: 'Medium' },
  { size: 'large', label: 'Large' },
  { size: 'ex-large', label: 'Extra Large' },
];

const DifferentSizes = () => (
  <>
    {SIZES.map(({ size, label }) => (
      <div
        key={size}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '15rem',
        }}
      >
        <H6>{\`\${label}:\`}</H6>
        <Button size={size}>Click me</Button>
      </div>
    ))}
  </>
);
        `,
      },
    },
  },
  render: () => (
    <>
      {SIZES.map(({ size, label }) => (
        <div
          key={size}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            maxWidth: '25rem',
            width: '100%',
          }}
        >
          <H6>{`${label}:`}</H6>
          <Button size={size}>Click me</Button>
        </div>
      ))}
    </>
  ),
};

export const LoadingState = {
  name: 'Loading State',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    docs: {
      source: {
        language: 'jsx',
        code: `
import Button from 'meticulous-ui/components/Button';

const LoadingState = () => <Button isLoading>Click me</Button>;
        `,
      },
    },
  },
  render: () => <Button isLoading>Click me</Button>,
};

export const DisabledState = {
  name: 'Disabled State',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    docs: {
      source: {
        language: 'jsx',
        code: `
import Button from 'meticulous-ui/components/Button';

const DisabledState = () => <Button disabled>Click me</Button>;
        `,
      },
    },
  },
  render: () => <Button disabled>Click me</Button>,
};

export const DifferentThemes = {
  name: 'Different Themes',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    docs: {
      source: {
        language: 'jsx',
        code: `
import Button from 'meticulous-ui/components/Button';
import { H6 } from 'meticulous-ui/components/Typography/Headings';

const THEMES = ${THEMES_SOURCE};

const DifferentThemes = () => (
  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
    {THEMES.map((theme) => (
      <div
        key={theme}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem' }}
      >
        <Button theme={theme}>Click me</Button>
        <H6>{theme}</H6>
      </div>
    ))}
  </div>
);
        `,
      },
    },
  },
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
      {THEMES.map((theme) => (
        <div
          key={theme}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem' }}
        >
          <Button theme={theme}>Click me</Button>
          <H6>{theme}</H6>
        </div>
      ))}
    </div>
  ),
};

Default.args = {
  theme: 'blue',
  size: 'medium',
  width: 9,
  textColor: '',
};
