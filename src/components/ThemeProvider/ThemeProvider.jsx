import { useCallback, useContext, useMemo, useSyncExternalStore } from 'react';
import PropTypes from 'prop-types';
import { createGlobalStyle, css } from 'styled-components';

import { lightTheme, darkTheme, themeToCss, themeVars } from '../../tokens/theme';
import useControlledState from '../../hooks/useControlledState';
import { ThemeContext } from './darkMode';

const DARK_QUERY = '(prefers-color-scheme: dark)';

const subscribeToSystem = (callback) => {
  const mql = window.matchMedia(DARK_QUERY);
  mql.addEventListener('change', callback);
  return () => mql.removeEventListener('change', callback);
};
const getSystemDark = () => window.matchMedia(DARK_QUERY).matches;
const getServerDark = () => false;

const lightCss = css`
  color-scheme: light;
  ${({ $light }) => themeToCss($light)}
`;

const darkCss = css`
  color-scheme: dark;
  ${({ $dark }) => themeToCss($dark)}
`;

// Set on :root so that portalled content (Modal, Tooltip, Toast) is themed too.
const ThemeStyle = createGlobalStyle`
  :root {
    ${({ $mode }) => ($mode === 'dark' ? darkCss : lightCss)}
    background-color: ${themeVars.background};
    color: ${themeVars.textPrimary};
  }

  ${({ $mode }) =>
    $mode === 'system' &&
    css`
      @media ${DARK_QUERY} {
        :root {
          ${darkCss}
        }
      }
    `}
`;

const ThemeProvider = ({
  isDark: controlledIsDark,
  mode: controlledMode,
  defaultMode = 'system',
  onModeChange,
  light,
  dark,
  children,
}) => {
  const [mode, setMode] = useControlledState(
    controlledIsDark === undefined ? controlledMode : controlledIsDark ? 'dark' : 'light',
    defaultMode,
    onModeChange
  );
  const isSystemDark = useSyncExternalStore(subscribeToSystem, getSystemDark, getServerDark);
  const isDark = mode === 'system' ? isSystemDark : mode === 'dark';

  const lightValues = useMemo(() => ({ ...lightTheme, ...light }), [light]);
  const darkValues = useMemo(() => ({ ...darkTheme, ...dark }), [dark]);

  const toggleMode = useCallback(() => setMode(isDark ? 'light' : 'dark'), [isDark, setMode]);

  const value = useMemo(
    () => ({
      mode,
      isDark,
      resolvedMode: isDark ? 'dark' : 'light',
      theme: isDark ? darkValues : lightValues,
      light: lightValues,
      dark: darkValues,
      setMode,
      toggleMode,
    }),
    [mode, isDark, darkValues, lightValues, setMode, toggleMode]
  );

  return (
    <ThemeContext.Provider value={value}>
      <ThemeStyle $mode={mode} $light={lightValues} $dark={darkValues} />
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('useTheme must be used inside a ThemeProvider');
  return value;
};

ThemeProvider.propTypes = {
  /** Controls the mode with a boolean. Takes precedence over `mode` */
  isDark: PropTypes.bool,
  /** Active mode when controlled: `'light'`, `'dark'`, or `'system'` */
  mode: PropTypes.oneOf(['light', 'dark', 'system']),
  /** Initial mode when uncontrolled. Defaults to `'system'` */
  defaultMode: PropTypes.oneOf(['light', 'dark', 'system']),
  /** Called with the next mode when `setMode` or `toggleMode` changes it */
  onModeChange: PropTypes.func,
  /** Overrides for individual light theme tokens */
  light: PropTypes.objectOf(PropTypes.string),
  /** Overrides for individual dark theme tokens */
  dark: PropTypes.objectOf(PropTypes.string),
  children: PropTypes.node,
};

export default ThemeProvider;
