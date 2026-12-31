import { createElement } from 'react';

import DarkCanvas from './DarkCanvas';

/** @type { import('@storybook/react-vite').Preview } */

const withRootFontSize = (Story) => {
  document.documentElement.style.fontSize = '62.5%';
  return Story();
};

// The story's own `isDark` control wins over the toolbar.
const withDarkMode = (Story, { args, globals, parameters, viewMode }) => {
  // Stories about the mode itself choose their own.
  if (parameters.hasOwnMode) return createElement(Story);
  if (!(args.isDark ?? globals.colorMode === 'dark')) return createElement(Story);
  return createElement(
    DarkCanvas,
    { isDocs: viewMode === 'docs', isFullscreen: parameters.layout === 'fullscreen' },
    createElement(Story)
  );
};

const preview = {
  decorators: [withDarkMode, withRootFontSize],
  initialGlobals: { colorMode: 'light' },
  globalTypes: {
    colorMode: {
      description: 'Shows every story with isDark on or off',
      toolbar: {
        title: 'Mode',
        dynamicTitle: true,
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
      },
    },
  },
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: {
        order: [
          'Foundation',
          // First in the list, so Storybook opens on it
          ['SamplePage', '*'],
          'AI Tools',
          'Atoms',
          'Molecules',
          'Organisms',
          'Layout',
          'Navigation',
          'Tokens',
          'Utilities',
          'React Utilities',
          'Hooks',
        ],
      },
    },
  },
};

export default preview;
