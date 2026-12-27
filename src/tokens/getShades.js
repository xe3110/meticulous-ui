import { grey } from '../colors/grey';
import getPalette from './getPalette';
import { themeVar } from './theme';

const tint = (color, percent) =>
  `color-mix(in srgb, ${color} ${percent}%, ${themeVar('surface', grey.m900)})`;

/**
 * Resolves a `theme` prop to its shades, plus `accent` for borders and rings and
 * `accentText` for text. In dark mode m50 to m200, which are used as light backgrounds,
 * become dark tints, and the accents become light enough to read.
 */
const getShades = (theme, isDark) => {
  const palette = getPalette(theme);
  if (!palette || typeof palette !== 'object') return palette;

  const { m200, m300, m500 } = palette;
  if (!isDark) return { ...palette, accent: m500, accentText: m500 };
  return {
    ...palette,
    m50: tint(m500, 18),
    m100: tint(m500, 28),
    m200: tint(m500, 40),
    accent: m300 ?? m500,
    accentText: m200 ?? m500,
  };
};

export default getShades;
