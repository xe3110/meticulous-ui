// Pixels, not rem: media queries ignore the root font size set by RootComponent.
export const breakpoints = {
  xs: 0,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

const px = (value) => (typeof value === 'number' ? value : breakpoints[value]);

/** Media query strings for styled-components templates and `useMediaQuery`. */
export const media = {
  up: (value) => `(min-width: ${px(value)}px)`,
  down: (value) => `(max-width: ${px(value) - 0.02}px)`,
  between: (min, max) => `(min-width: ${px(min)}px) and (max-width: ${px(max) - 0.02}px)`,
};

export default breakpoints;
