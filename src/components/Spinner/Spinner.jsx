import getShades from '../../tokens/getShades';
import { useDarkMode } from '../ThemeProvider/darkMode';
import PropTypes from 'prop-types';
import { styled, keyframes } from 'styled-components';

const rotate = keyframes`
  100% {
    transform: rotate(360deg);
  }
`;

const dash = keyframes`
  0% {
    stroke-dasharray: 1, 200;
    stroke-dashoffset: 0;
  }
  50% {
    stroke-dasharray: 100, 200;
    stroke-dashoffset: -15;
  }
  100% {
    stroke-dasharray: 100, 200;
    stroke-dashoffset: -125;
  }
`;

const SpinnerSVG = styled.svg`
  animation: ${rotate} 1.4s linear infinite;
  transform-origin: center;
`;

const SpinnerCircle = styled.circle`
  animation: ${dash} 1.4s ease-in-out infinite;
`;

const SIZE_PARAMS = {
  small: { strokeWidth: 6, $length: '2.4rem' },
  medium: { strokeWidth: 5, $length: '3.6rem' },
  large: { strokeWidth: 5, $length: '5rem' },
};

const Spinner = ({ theme, color = 'green', size = 'medium', ...rest }) => {
  const { isDark } = useDarkMode();
  const { strokeWidth, $length } = SIZE_PARAMS[size];
  const colorValue = getShades(theme ?? color, isDark)?.accent ?? color;

  return (
    <SpinnerSVG
      viewBox='0 0 50 50'
      width={$length}
      height={$length}
      role='status'
      aria-label='Loading'
      aria-live='polite'
      {...rest}
    >
      <SpinnerCircle
        cx='25'
        cy='25'
        r='20'
        fill='none'
        stroke={colorValue}
        strokeWidth={strokeWidth}
        strokeLinecap='round'
      />
    </SpinnerSVG>
  );
};

Spinner.propTypes = {
  /** Palette name (e.g. `'teal'`) or palette object. Takes precedence over `color` */
  theme: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  /** Color theme key (e.g. `'green'`, `'blue'`) or a raw color value. Defaults to `'green'` */
  color: PropTypes.string,
  /** Spinner size: `'small'`, `'medium'`, or `'large'`. Defaults to `'medium'` */
  size: PropTypes.string,
};

export default Spinner;
