import PropTypes from 'prop-types';
import { styled, keyframes } from 'styled-components';
import grey from '../../colors/grey';
import { useDarkMode } from '../ThemeProvider/darkMode';

const shimmerSweep = keyframes`
  from { transform: translateX(-100%); }
  to   { transform: translateX(100%); }
`;

const ShimmerWrapper = styled.div`
  position: relative;
  overflow: hidden;
  background-color: ${({ $isDark }) => ($isDark ? grey.m800 : grey.m300)};
  border-radius: ${({ $borderRadius }) => $borderRadius};
  width: ${({ $width }) => $width};
  height: ${({ $height }) => $height};

  &:after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      120deg,
      rgba(245, 245, 245, 0) 30%,
      ${({ $isDark }) => ($isDark ? grey.m700 : grey.m100)} 50%,
      rgba(245, 245, 245, 0) 70%
    );
    animation: ${shimmerSweep} 1.8s infinite;
  }
`;

const toRem = (val) => {
  if (val === undefined || val === null) return undefined;
  return typeof val === 'number' ? `${val}rem` : val;
};

const Shimmer = ({
  width = '100%',
  height = '100%',
  borderRadius = '0.64rem',
  label = 'Loading...',
  isDark: isDarkProp,
  ...rest
}) => {
  const { isDark } = useDarkMode(isDarkProp);
  return (
    <ShimmerWrapper
      role='status'
      aria-label={label}
      $isDark={isDark}
      $width={toRem(width)}
      $height={toRem(height)}
      $borderRadius={toRem(borderRadius)}
      {...rest}
    />
  );
};

Shimmer.propTypes = {
  /** Dark colors when true, light when false. Follows the surrounding component or ThemeProvider when not set */
  isDark: PropTypes.bool,
  /** Width of the shimmer block (rem string or number). Defaults to `'100%'` */
  width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  /** Height of the shimmer block (rem string or number). Defaults to `'100%'` */
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  /** Border-radius of the shimmer block. Defaults to `'0.64rem'` */
  borderRadius: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  /** Accessible label for screen readers. Defaults to `'Loading...'` */
  label: PropTypes.string,
};

export default Shimmer;
