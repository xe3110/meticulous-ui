import { createContext, useContext, useMemo } from 'react';

import { darkTheme, lightTheme, themeToCss } from '../../tokens/theme';

export const ThemeContext = createContext(null);

// The `isDark` of the nearest component that contains other components.
const ScopeContext = createContext(null);
export const DarkModeScope = ScopeContext.Provider;

// `initial` makes each token use its fallback, which is the look without a ThemeProvider.
const UNTHEMED = Object.fromEntries(Object.keys(lightTheme).map((token) => [token, 'initial']));

/**
 * Resolves a component's `isDark` prop. When it is not set, the value comes from the
 * surrounding component, then the ThemeProvider, then `false`.
 *
 * `scope` is CSS for the component's root element. It redefines the theme tokens when the
 * component's mode differs from the tokens it would inherit, and is otherwise undefined.
 * Pass `isPortal` for content rendered into `document.body`, which inherits from `:root`.
 */
export const useDarkMode = (isDarkProp, { isPortal = false } = {}) => {
  const provider = useContext(ThemeContext);
  const surrounding = useContext(ScopeContext);

  const isRootDark = provider?.isDark ?? false;
  const inherited = surrounding ?? isRootDark;
  const isDark = isDarkProp ?? inherited;
  const isScoped = isDark !== (isPortal ? isRootDark : inherited);

  const dark = provider?.dark ?? darkTheme;
  const light = provider?.light ?? UNTHEMED;
  const scope = useMemo(
    () =>
      isScoped
        ? `color-scheme: ${isDark ? 'dark' : 'light'};\n${themeToCss(isDark ? dark : light)}`
        : undefined,
    [isScoped, isDark, dark, light]
  );

  return { isDark, scope };
};
