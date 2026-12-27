export const SMALL = 'small';
export const MEDIUM = 'medium';
export const LARGE = 'large';

export const SIZE = {
  [SMALL]: { dot: '0.8rem', gap: '0.48rem' },
  [MEDIUM]: { dot: '1.2rem', gap: '0.8rem' },
  [LARGE]: { dot: '1.6rem', gap: '1.12rem' },
};

export const BLUE = 'blue';
export const GREEN = 'green';
export const PURPLE = 'purple';
export const ORANGE = 'orange';
export const PINK = 'pink';

export const THEME_SHADE = ['m200', 'm300', 'm400', 'm600', 'm800'];
// Lighter, so that every dot shows on a dark background.
export const THEME_SHADE_DARK = ['m100', 'm200', 'm300', 'm400', 'm500'];

// Delays evenly distributed across the 0.85s cycle (0.85s / 5 dots = 0.17s apart)
export const ANIMATION_DELAYS = [0, 0.17, 0.34, 0.51, 0.68];
