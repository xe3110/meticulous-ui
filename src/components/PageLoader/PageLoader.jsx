import blue from '../../colors/blue';
import getShades from '../../tokens/getShades';
import { useDarkMode } from '../ThemeProvider/darkMode';
import { styled, keyframes } from 'styled-components';

const horizontalGrow = keyframes`
  0%   { transform: scaleX(0); }
  100% { transform: scaleX(1); }
`;

const PageLdr = styled.div`
  width: 90%;
  height: 3px;
  background-color: ${({ $color }) => $color};
  transform-origin: left;
  animation: ${horizontalGrow} 2.5s cubic-bezier(0.4, 0, 0.2, 1) forwards;
`;

const PageLoader = ({ theme = 'blue', color, ...props }) => {
  const { isDark } = useDarkMode();
  const clr = color || (getShades(theme, isDark)?.accent ?? getShades(blue, isDark).accent);

  return (
    <PageLdr
      {...props}
      $color={clr}
      role='progressbar'
      aria-label='Loading'
      aria-valuemin={0}
      aria-valuemax={100}
    />
  );
};

export default PageLoader;
