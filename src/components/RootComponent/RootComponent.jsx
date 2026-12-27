import PropTypes from 'prop-types';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { styled, css } from 'styled-components';

import { themeVars } from '../../tokens/theme';
import { DarkModeScope, useDarkMode } from '../ThemeProvider/darkMode';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const Root = styled.div`
  ${({ $scope }) => $scope}
  -webkit-text-size-adjust: 100%;

  ${({ $scope }) =>
    $scope &&
    css`
      min-height: 100vh;
      background-color: ${themeVars.background};
      color: ${themeVars.textPrimary};
    `}
`;

const RootComponent = ({ isDark: isDarkProp, children, ...rest }) => {
  const { isDark, scope } = useDarkMode(isDarkProp);
  const rootRef = useRef(null);
  useIsomorphicLayoutEffect(() => {
    const html = document.documentElement;
    const { body } = document;
    const prevHtmlFontSize = html.style.fontSize;
    const prevBodyFontSize = body.style.fontSize;

    html.style.fontSize = '62.5%';
    body.style.fontSize = '1.6rem';

    return () => {
      html.style.fontSize = prevHtmlFontSize;
      body.style.fontSize = prevBodyFontSize;
    };
  }, []);

  // Covers the page around the root element too, such as the body margin.
  useIsomorphicLayoutEffect(() => {
    if (!scope) return undefined;
    const { style } = document.body;
    const previous = style.backgroundColor;
    style.backgroundColor = getComputedStyle(rootRef.current).backgroundColor;
    return () => {
      style.backgroundColor = previous;
    };
  }, [scope]);

  return (
    <DarkModeScope value={isDark}>
      <Root ref={rootRef} $scope={scope} {...rest}>
        {children}
      </Root>
    </DarkModeScope>
  );
};

RootComponent.propTypes = {
  /** Sets the page background and the mode of every component inside. Follows the ThemeProvider when not set */
  isDark: PropTypes.bool,
  children: PropTypes.node,
};

export default RootComponent;
