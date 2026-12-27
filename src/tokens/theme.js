import { amber } from '../colors/amber';
import { black } from '../colors/black';
import { blue } from '../colors/blue';
import { deepOrange } from '../colors/deepOrange';
import { green } from '../colors/green';
import { grey } from '../colors/grey';
import { lightBlue } from '../colors/lightBlue';
import { red } from '../colors/red';
import { white } from '../colors/white';

export const lightTheme = {
  background: grey.m50,
  surface: white,
  surfaceMuted: grey.m100,
  surfaceInverse: grey.m900,
  textPrimary: grey.m900,
  textSecondary: grey.m700,
  textDisabled: grey.m500,
  textInverse: grey.m50,
  border: grey.m300,
  borderStrong: grey.m600,
  primary: blue.m800,
  // Derived in CSS, so overriding `primary` alone updates these too.
  primaryHover: `color-mix(in srgb, var(--meticulous-primary, ${blue.m800}) 88%, black)`,
  primaryActive: `color-mix(in srgb, var(--meticulous-primary, ${blue.m800}) 76%, black)`,
  onPrimary: white,
  danger: red.m700,
  success: green.m800,
  warning: deepOrange.m900,
  info: lightBlue.m900,
  focusRing: blue.m800,
  overlay: 'rgba(0, 0, 0, 0.5)',
};

export const darkTheme = {
  background: black.m800,
  surface: grey.m900,
  surfaceMuted: grey.m800,
  surfaceInverse: grey.m200,
  textPrimary: grey.m100,
  textSecondary: grey.m400,
  textDisabled: grey.m600,
  textInverse: grey.m900,
  border: grey.m700,
  borderStrong: grey.m500,
  primary: blue.m200,
  primaryHover: 'color-mix(in srgb, var(--meticulous-primary) 88%, white)',
  primaryActive: 'color-mix(in srgb, var(--meticulous-primary) 76%, white)',
  onPrimary: grey.m900,
  danger: red.m200,
  success: green.m300,
  warning: amber.m300,
  info: lightBlue.m300,
  focusRing: blue.m200,
  overlay: 'rgba(0, 0, 0, 0.7)',
};

const cssVarName = (token) =>
  `--meticulous-${token.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`)}`;

/** Turns a theme object into CSS custom property declarations. */
export const themeToCss = (theme) =>
  Object.entries(theme)
    .map(([token, value]) => `${cssVarName(token)}: ${value};`)
    .join('\n');

/**
 * A token reference with a custom fallback. Lets components that predate the
 * tokens keep their original colors when there is no ThemeProvider.
 */
export const themeVar = (token, fallback) => `var(${cssVarName(token)}, ${fallback})`;

/**
 * CSS `var()` references for every semantic token. Each falls back to its light
 * value, so components styled with them also work without a ThemeProvider.
 */
export const themeVars = Object.fromEntries(
  Object.entries(lightTheme).map(([token, value]) => [token, themeVar(token, value)])
);

export default themeVars;
