import { useEffect } from 'react';
import { styled } from 'styled-components';

import { DarkModeScope, useDarkMode } from '../src/components/ThemeProvider/darkMode';
import { darkTheme, themeVars } from '../src/tokens';
import { darkPaletteCss } from '../stories/palettes';

const Page = styled.div`
  ${({ $scope }) => $scope}
  ${darkPaletteCss}
  padding: ${({ $isPadded }) => ($isPadded ? '2rem' : 0)};
  background-color: ${themeVars.background};
  color: ${themeVars.textPrimary};
`;

/** Renders a story on a dark page. Everything inside inherits `isDark`. */
const DarkCanvas = ({ isDocs, isFullscreen, children }) => {
  const { scope } = useDarkMode(true);

  useEffect(() => {
    if (isDocs) return undefined;
    const previous = document.body.style.backgroundColor;
    document.body.style.backgroundColor = darkTheme.background;
    return () => {
      document.body.style.backgroundColor = previous;
    };
  }, [isDocs]);

  return (
    <DarkModeScope value={true}>
      <Page $scope={scope} $isPadded={isDocs && !isFullscreen}>
        {children}
      </Page>
    </DarkModeScope>
  );
};

export default DarkCanvas;
