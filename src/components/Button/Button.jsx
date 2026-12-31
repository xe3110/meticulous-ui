import { createElement, isValidElement, useRef } from 'react';
import Spinner from '../Spinner/Spinner';
import colors from '../../colors/colorMap';
import blue from '../../colors/blue';
import Ripple from '../Ripple';
import white from '../../colors/white';
import grey from '../../colors/grey';
import getPalette from '../../tokens/getPalette';
import { themeVar } from '../../tokens/theme';
import { useDarkMode } from '../ThemeProvider/darkMode';
import { MEDIUM, SIZE } from './constants';
import PropTypes from 'prop-types';
import { styled, css } from 'styled-components';

// The preset widths fit a short label. An icon needs more room, so they become a minimum.
const getWidth = ({ $width, $canGrow }) => `${$canGrow ? 'min-width' : 'width'}: ${$width}rem`;

const ButtonWrapper = styled.button`
  height: ${({ $height }) => $height}rem;
  ${getWidth};
  border-radius: 0.96rem;
  border: none;
  padding: 0.96rem ${({ $canGrow }) => ($canGrow ? 1.6 : 0.64)}rem;
  position: relative;
  overflow: hidden;
  background-color: ${({ $selectedColor, disabled }) =>
    disabled ? themeVar('border', grey.m500) : $selectedColor};
  cursor: ${({ disabled, $isLoading }) =>
    disabled ? 'not-allowed' : $isLoading ? 'auto' : 'pointer'};

  ${({ $isLoading }) =>
    $isLoading &&
    css`
      pointer-events: none;
    `};

  ${({ disabled, $isLoading }) =>
    !(disabled || $isLoading) &&
    css`
      &:hover {
        background-color: ${({ $hoverColor }) => $hoverColor};
      }

      &:active {
        background-color: ${({ $activeColor }) => $activeColor};
      }
    `};

  &:focus-visible {
    outline: none;
  }
`;

const Content = styled.div`
  font-size: ${({ $font }) => $font}rem;
  font-weight: 500;
  max-width: 100%;
  overflow: hidden;
  color: ${({ $textColor }) => $textColor};
  opacity: ${({ $isLoading }) => ($isLoading ? 0 : 1)};
  transition: opacity 0.3s ease;

  ${({ $hasIcon }) =>
    $hasIcon &&
    css`
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.8rem;
      white-space: nowrap;
    `};
`;

const IconWrapper = styled.span`
  display: inline-flex;
  flex-shrink: 0;
`;

const ButtonContainer = styled.div`
  height: ${({ $height }) => $height}rem;
  ${getWidth};
  display: inline-block;
  position: relative;
  border-radius: 0.96rem;

  &:has(:focus-visible) {
    outline: 2px solid ${themeVar('focusRing', 'transparent')};
    outline-offset: 2px;
  }

  ${({ disabled, $isLoading }) =>
    !(disabled || $isLoading) &&
    css`
      box-shadow: 0 0.4rem 1.5rem rgba(0, 0, 0, 0.2);
      transition:
        transform 0.2s,
        box-shadow 0.2s;

      &:hover,
      &:focus-within {
        box-shadow: 0 0.6rem 2rem rgba(0, 0, 0, 0.3);
        transform: translateY(-2px);
      }
    `};
`;

const SpinnerWrapper = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: ${({ $isLoading }) => ($isLoading ? 1 : 0)};
  transition: opacity 0.3s ease;
  pointer-events: none;
`;

// Used when no `theme` prop is given.
const DEFAULT_SHADES = {
  m100: themeVar('surfaceMuted', blue.m100),
  m400: themeVar('primary', blue.m400),
  m500: themeVar('primaryHover', blue.m500),
  m600: themeVar('primaryActive', blue.m600),
};

// White has no shades, so the browser's button color shows, and that is grey in dark mode.
const WHITE_SHADES = { m100: grey.m300, m400: white, m500: grey.m100, m600: grey.m200 };

const getShades = (theme, isDark) => {
  const palette = getPalette(theme) ?? DEFAULT_SHADES;
  return isDark && palette === white ? WHITE_SHADES : palette;
};

const getTextColor = (theme, shades, disabled) => {
  if (disabled) return themeVar('textSecondary', white);
  if (['white', 'yellow'].includes(theme) || shades === colors.yellow) return grey.m600;
  return shades === DEFAULT_SHADES ? themeVar('onPrimary', white) : white;
};

// Accepts an icon component, such as `Search`, or an element, such as `<Search size={16} />`.
const renderIcon = (icon, size, color) => {
  if (!icon) return null;
  const isComponent =
    typeof icon === 'function' || (!isValidElement(icon) && icon.$$typeof !== undefined);
  return (
    <IconWrapper aria-hidden='true'>
      {isComponent ? createElement(icon, { size, color }) : icon}
    </IconWrapper>
  );
};

const Rippled = ({ rippleColor, children }) => (
  <Ripple rippleColor={rippleColor} borderRadius='0.96rem'>
    {children}
  </Ripple>
);

const Button = (props) => {
  const {
    children,
    theme,
    size = MEDIUM,
    width,
    leftIcon,
    rightIcon,
    isLoading,
    textColor,
    onKeyDown,
    style,
    ...rest
  } = props || {};

  const { isDark } = useDarkMode();
  const lastKeyPressRef = useRef(0);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const now = Date.now();
      if (now - lastKeyPressRef.current < 500) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      lastKeyPressRef.current = now;
    }
    onKeyDown?.(e);
  };
  const shades = getShades(theme, isDark);
  const { m400: selectedColor, m500: hoverColor, m600: activeColor } = shades;
  const { height: $height, width: $width, font: $font } = SIZE[size] || {};

  const txtClr = getTextColor(theme, shades, props.disabled);
  const $hasIcon = !!(leftIcon || rightIcon);
  const $canGrow = $hasIcon && !width;
  const iconSize = Math.round($font * 10);

  const btnChild = (
    <ButtonWrapper
      type='button'
      {...rest}
      onKeyDown={handleKeyDown}
      {...{
        $hoverColor: hoverColor,
        $activeColor: activeColor,
        $selectedColor: selectedColor,
        $height,
        $width: width || $width,
        $canGrow,
        disabled: props.disabled,
        $isLoading: isLoading,
      }}
    >
      <SpinnerWrapper $isLoading={isLoading}>
        <Spinner size='small' color={textColor || txtClr} />
      </SpinnerWrapper>
      <Content
        $isLoading={isLoading}
        $textColor={textColor || txtClr}
        $font={$font}
        $hasIcon={$hasIcon}
      >
        {renderIcon(leftIcon, iconSize, textColor || txtClr)}
        {children}
        {renderIcon(rightIcon, iconSize, textColor || txtClr)}
      </Content>
    </ButtonWrapper>
  );

  return (
    <ButtonContainer
      style={style}
      {...{
        $height,
        $width: width || $width,
        $canGrow,
        disabled: props.disabled,
        $isLoading: isLoading,
      }}
    >
      {isLoading ? btnChild : <Rippled rippleColor={shades.m100}>{btnChild}</Rippled>}
    </ButtonContainer>
  );
};

Button.propTypes = {
  /** Button label or content */
  children: PropTypes.node,
  /** Color key (e.g. `'teal'`) or palette object. Defaults to the theme's primary color */
  theme: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  /** Button size variant: `'small'`, `'medium'`, `'large'`, or `'ex-large'` */
  size: PropTypes.string,
  /** Override the button width */
  width: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  /** Icon component or element shown to the left of the label */
  leftIcon: PropTypes.oneOfType([PropTypes.elementType, PropTypes.node]),
  /** Icon component or element shown to the right of the label */
  rightIcon: PropTypes.oneOfType([PropTypes.elementType, PropTypes.node]),
  /** Shows a spinner and disables interaction while true */
  isLoading: PropTypes.bool,
  /** Override the label and icon color */
  textColor: PropTypes.string,
  /** Disables the button */
  disabled: PropTypes.bool,
};

export default Button;
