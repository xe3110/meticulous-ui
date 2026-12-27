import colors from '../src/colors/colorMap';
import white from '../src/colors/white';
import { themeVars } from '../src/tokens';
import { themeVar } from '../src/tokens/theme';

/*
 * Palettes for the utility and hook demo pages, which build their own cards and badges.
 *
 * Each shade is a CSS variable that falls back to the real color, so light mode is unchanged.
 * On a dark page the light shades, used as backgrounds, become dark tints and the dark shades,
 * used as text, become light. Use `fill` for a color that should stay the same in both modes,
 * such as a button background under white text.
 */
const varName = (palette, shade) => `--story-${palette}-${shade}`;

const adapt = (name) => ({
  ...Object.fromEntries(
    Object.entries(colors[name]).map(([shade, value]) => [
      shade,
      `var(${varName(name, shade)}, ${value})`,
    ])
  ),
  fill: colors[name],
});

const tint = (color, percent) => `color-mix(in srgb, ${color} ${percent}%, ${themeVars.surface})`;

const toDark = ({ m50, m100, m200, m300, m500 }) => ({
  m50: tint(m500, 14),
  m100: tint(m500, 24),
  m200: tint(m500, 40),
  m300: tint(m500, 65),
  m400: m300,
  m500: m300,
  m600: m300,
  m700: m200,
  m800: m100,
  m900: m50,
});

const names = Object.keys(colors).filter((name) => typeof colors[name] === 'object');

/** Declarations that switch every palette below to its dark version. */
export const darkPaletteCss = names
  .flatMap((name) =>
    Object.entries(toDark(colors[name])).map(
      ([shade, value]) => `${varName(name, shade)}: ${value};`
    )
  )
  .join('\n');

/** Card background: white, or the dark surface. */
export const surface = themeVar('surface', white);

export const amber = adapt('amber');
export const black = adapt('black');
export const blue = adapt('blue');
export const blueGray = adapt('blueGray');
export const brown = adapt('brown');
export const cider = adapt('cider');
export const cyan = adapt('cyan');
export const deepOrange = adapt('deepOrange');
export const deepPurple = adapt('deepPurple');
export const green = adapt('green');
export const grey = adapt('grey');
export const indigo = adapt('indigo');
export const lightBlue = adapt('lightBlue');
export const lightGreen = adapt('lightGreen');
export const lime = adapt('lime');
export const orange = adapt('orange');
export const pink = adapt('pink');
export const purple = adapt('purple');
export const red = adapt('red');
export const teal = adapt('teal');
export const violet = adapt('violet');
export const yellow = adapt('yellow');
