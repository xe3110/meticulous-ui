import colors from '../src/colors/colorMap';

/** Every palette that works as a `theme`. White is a single color, so it has no shades to use. */
export const THEMES = Object.keys(colors).filter((name) => typeof colors[name] === 'object');

/** The same list as source text, for story code samples. */
export const THEMES_SOURCE = `[\n${THEMES.map((name) => `  '${name}',\n`).join('')}]`;

/** Shared Storybook control for the `theme` prop. */
export const themeArgType = {
  description: 'Palette name (e.g. `teal`) or palette object from `meticulous-ui/colors`',
  control: 'select',
  options: THEMES,
};

/** Shared Storybook control for the `isDark` prop. */
export const isDarkArgType = {
  description:
    'Dark colors when `true`, light when `false`. Follows the surrounding component or ThemeProvider when not set',
  control: 'boolean',
};

/** The given story with `isDark` set, on a dark page. */
export const darkStory = (story, code) => ({
  ...(typeof story === 'function' ? { render: story } : story),
  name: 'Dark',
  args: { ...story.args, isDark: true },
  parameters: { ...story.parameters, docs: { source: { language: 'jsx', code } } },
});
