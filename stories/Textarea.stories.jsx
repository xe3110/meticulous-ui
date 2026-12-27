import { useState } from 'react';
import Textarea from '../src/components/Input/Textarea';
import Search from '../src/components/Icons/Search';
import StarOutline from '../src/components/Icons/StarOutline';

import capFirstLetter from '../src/utils/capFirstLetter';
import { themeArgType, THEMES, THEMES_SOURCE, isDarkArgType, darkStory } from './themes';

export default {
  title: 'Atoms/Textarea',
  component: Textarea,
  parameters: {
    docs: {
      description: {
        component: 'A simple Textarea component that shows a box with content given by the user.',
      },
      source: {
        language: 'jsx',
        code: `
          import Textarea from 'meticulous-ui/components/Input/Textarea';

          function ExampleTextarea() {
            const [val, setVal] = useState('');
            const onChange = (v) => setVal(v.target.value);

            return (
              <Textarea name='description' label='Value' value={val} onChange={onChange} theme='blue' />
            )
          }
        `,
      },
    },
  },
  argTypes: {
    isDark: isDarkArgType,
    theme: themeArgType,
    name: {
      control: { type: 'text' },
      description: 'Defines the type of value of Textarea',
    },
    rows: {
      control: { type: 'text' },
      description: 'Defines the height of the Textarea',
    },
    cols: {
      control: { type: 'text' },
      description: 'Defines the width of the Textarea',
    },
    helperText: {
      control: { type: 'text' },
      description: 'Shows beneath the Textarea box, can be an error statement as well.',
    },
    background: {
      control: { type: 'text' },
      description: 'Defines background color of Textarea box',
    },
    outerBackground: {
      control: { type: 'text' },
      description: 'Defines background color of Label, when over Textbox box line',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Boolean prop, if true then disabled',
    },
    hasError: {
      control: { type: 'boolean' },
      description: 'Boolean prop, if true then error on Textarea is visible',
    },
    autoFocus: {
      control: { type: 'boolean' },
      description: 'Boolean prop, if true then auto focuses on Textarea',
    },
    isDynamic: {
      control: { type: 'boolean' },
      description: 'Boolean prop, if true then Textarea has no scroll or resize but dynamic height',
    },
    isResizeNone: {
      control: { type: 'boolean' },
      description: 'Boolean prop, if true then cannot resize Textarea',
    },
  },
};

// Default story
export const Default = (args) => {
  const [val, setVal] = useState('');

  const onChange = (v) => {
    setVal(v.target.value);
  };

  return (
    <Textarea
      label='Value'
      value={val}
      theme={args?.theme}
      disabled={!!args?.disabled}
      hasError={!!args?.hasError}
      autoFocus={!!args?.autoFocus}
      isDynamic={!!args?.isDynamic}
      isResizeNone={!!args?.isResizeNone}
      helperText={args?.helperText}
      background={args?.background}
      outerBackground={args?.outerBackground}
      rows={args?.rows}
      cols={args?.cols}
      onChange={onChange}
    />
  );
};

export const DifferentColor = {
  name: 'Different Color',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    docs: {
      source: {
        language: 'jsx',
        code: `
import { useState } from 'react';
import Textarea from 'meticulous-ui/components/Input/Textarea';

const COLORS = ${THEMES_SOURCE};

const DifferentColor = () => {
  const [vals, setVals] = useState(Object.fromEntries(COLORS.map((c) => [c, ''])));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
      {COLORS.map((color) => (
        <Textarea
          key={color}
          label={color.charAt(0).toUpperCase() + color.slice(1)}
          value={vals[color]}
          theme={color}
          onChange={(e) => setVals((v) => ({ ...v, [color]: e.target.value }))}
        />
      ))}
    </div>
  );
};
        `,
      },
    },
  },
  render: () => {
    const [vals, setVals] = useState({});

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
        {THEMES.map((theme) => (
          <Textarea
            key={theme}
            name={theme}
            label={capFirstLetter(theme)}
            value={vals[theme] ?? ''}
            theme={theme}
            onChange={(e) => setVals((prev) => ({ ...prev, [theme]: e.target.value }))}
          />
        ))}
      </div>
    );
  },
};

export const Disabled = {
  name: 'Disabled',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    docs: {
      source: {
        language: 'jsx',
        code: `
import Textarea from 'meticulous-ui/components/Input/Textarea';

const Disabled = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
    <Textarea label='Disabled without value' value='' theme='blue' onChange={() => {}} disabled />
    <Textarea label='Disabled with value' value='Default value' theme='blue' onChange={() => {}} disabled />
  </div>
);
        `,
      },
    },
  },
  render: () => {
    const [val1, setVal1] = useState('');
    const [val2, setVal2] = useState('Default value');

    const onChange1 = (v) => setVal1(v.target.value);
    const onChange2 = (v) => setVal2(v.target.value);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Textarea
          label='Disabled without value'
          value={val1}
          theme='blue'
          onChange={onChange1}
          disabled
        />
        <Textarea
          label='Disabled with value'
          value={val2}
          theme='blue'
          onChange={onChange2}
          disabled
        />
      </div>
    );
  },
};

export const DynamicHeight = {
  name: 'With Dynamic Height',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    docs: {
      source: {
        language: 'jsx',
        code: `
import { useState } from 'react';
import Textarea from 'meticulous-ui/components/Input/Textarea';

const DynamicHeight = () => {
  const [val, setVal] = useState('');
  return (
    <Textarea label='Dynamic Height' value={val} theme='blue' onChange={(e) => setVal(e.target.value)} isDynamic />
  );
};
        `,
      },
    },
  },
  render: () => {
    const [val1, setVal1] = useState('');

    const onChange1 = (v) => {
      setVal1(v.target.value);
    };

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Textarea label='Dynamic Height' value={val1} theme='blue' onChange={onChange1} isDynamic />
      </div>
    );
  },
};

export const HelperText = {
  name: 'With Helper Text',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    docs: {
      source: {
        language: 'jsx',
        code: `
import { useState } from 'react';
import Textarea from 'meticulous-ui/components/Input/Textarea';

const MAX_CHARS_LIMIT = 30;

const HelperText = () => {
  const [val, setVal] = useState('');
  const onChange = (e) => {
    if (e.target.value.length <= MAX_CHARS_LIMIT) setVal(e.target.value);
  };
  return (
    <Textarea
      label='With helper text'
      value={val}
      theme='blue'
      onChange={onChange}
      helperText={\`\${MAX_CHARS_LIMIT - val.length}/\${MAX_CHARS_LIMIT} characters allowed\`}
    />
  );
};
        `,
      },
    },
  },
  render: () => {
    const MAX_CHARS_LIMIT = 30;
    const [val1, setVal1] = useState('');

    const onChange1 = (v) => {
      if (v.target.value.length <= MAX_CHARS_LIMIT) setVal1(v.target.value);
    };

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Textarea
          label='With helper text'
          value={val1}
          theme='blue'
          onChange={onChange1}
          helperText={`${MAX_CHARS_LIMIT - val1.length}/${MAX_CHARS_LIMIT} characters allowed`}
        />
      </div>
    );
  },
};

export const ErrorState = {
  name: 'Error State',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    docs: {
      source: {
        language: 'jsx',
        code: `
import { useState } from 'react';
import Textarea from 'meticulous-ui/components/Input/Textarea';

const MAX_CHARS_LIMIT = 20;

const ErrorState = () => {
  const [val, setVal] = useState('This value exceeds limit.');
  return (
    <Textarea
      label='Error State'
      value={val}
      theme='blue'
      onChange={(e) => setVal(e.target.value.slice(0, MAX_CHARS_LIMIT))}
      helperText={\`Max. \${MAX_CHARS_LIMIT} characters allowed\`}
      hasError={val.length > MAX_CHARS_LIMIT}
    />
  );
};
        `,
      },
    },
  },
  render: () => {
    const MAX_CHARS_LIMIT = 20;
    const [val1, setVal1] = useState('This value exceeds limit.');

    const onChange1 = (v) => {
      setVal1(v.target.value.slice(0, MAX_CHARS_LIMIT));
    };

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Textarea
          label='Error State'
          value={val1}
          theme='blue'
          onChange={onChange1}
          helperText={`Max. ${MAX_CHARS_LIMIT} characters allowed`}
          hasError={val1.length > MAX_CHARS_LIMIT}
        />
      </div>
    );
  },
};

export const AutoFocus = {
  name: 'Auto Focus',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    docs: {
      source: {
        language: 'jsx',
        code: `
import { useState } from 'react';
import Textarea from 'meticulous-ui/components/Input/Textarea';

const AutoFocus = () => {
  const [val, setVal] = useState('');
  return (
    <Textarea label='Auto Focus' value={val} theme='blue' onChange={(e) => setVal(e.target.value)} autoFocus />
  );
};
        `,
      },
    },
  },
  render: () => {
    const MAX_CHARS_LIMIT = 10;
    const [val1, setVal1] = useState('');

    const onChange1 = (v) => {
      setVal1(v.target.value);
    };

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Textarea label='Auto Focus' value={val1} theme='blue' onChange={onChange1} autoFocus />
      </div>
    );
  },
};

export const WithoutLabel = {
  name: 'Without Label',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    docs: {
      source: {
        language: 'jsx',
        code: `
import { useState } from 'react';
import Textarea from 'meticulous-ui/components/Input/Textarea';

const WithoutLabel = () => {
  const [val, setVal] = useState('');
  return (
    <Textarea placeholder='Type something...' value={val} theme='blue' onChange={(e) => setVal(e.target.value)} />
  );
};
        `,
      },
    },
  },
  render: () => {
    const [val1, setVal1] = useState('');

    const onChange1 = (v) => {
      setVal1(v.target.value);
    };

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Textarea placeholder='With helper text' value={val1} theme='blue' onChange={onChange1} />
      </div>
    );
  },
};

export const WithLeftIcon = {
  name: 'With Left Icon',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    docs: {
      source: {
        language: 'jsx',
        code: `
import { useState } from 'react';
import Textarea from 'meticulous-ui/components/Input/Textarea';
import Search from 'meticulous-ui/components/Icons/Search';

const WithLeftIcon = () => {
  const [val, setVal] = useState('');
  return (
    <Textarea
      label='With Left Icon'
      value={val}
      theme='blue'
      onChange={(e) => setVal(e.target.value)}
      leftIcon={Search}
    />
  );
};
        `,
      },
    },
  },
  render: () => {
    const [val, setVal] = useState('');
    return (
      <Textarea
        label='With Left Icon'
        value={val}
        theme='blue'
        onChange={(v) => setVal(v.target.value)}
        leftIcon={Search}
      />
    );
  },
};

export const WithRightIcon = {
  name: 'With Right Icon',
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    docs: {
      source: {
        language: 'jsx',
        code: `
import { useState } from 'react';
import Textarea from 'meticulous-ui/components/Input/Textarea';
import StarOutline from 'meticulous-ui/components/Icons/StarOutline';

const WithRightIcon = () => {
  const [val, setVal] = useState('');
  return (
    <Textarea
      label='With Right Icon'
      value={val}
      theme='blue'
      onChange={(e) => setVal(e.target.value)}
      rightIcon={StarOutline}
    />
  );
};
        `,
      },
    },
  },
  render: () => {
    const [val, setVal] = useState('');
    return (
      <Textarea
        label='With Right Icon'
        value={val}
        theme='blue'
        onChange={(v) => setVal(v.target.value)}
        rightIcon={StarOutline}
      />
    );
  },
};

Default.storyName = 'Textarea';

Default.args = {
  name: 'Textarea',
  theme: 'blue',
  helperText: '',
  background: 'transparent',
  disabled: false,
  hasError: false,
  autoFocus: false,
  isDynamic: false,
  isResizeNone: false,
  rows: '2',
  cols: '20',
};

export const Dark = darkStory(
  Default,
  `
import Textarea from 'meticulous-ui/components/Input/Textarea';

const App = () => (
  <Textarea isDark name='notes' label='Notes' />
);
`
);
