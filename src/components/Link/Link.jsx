import PropTypes from 'prop-types';
import { styled, css } from 'styled-components';
import getShades from '../../tokens/getShades';
import { useDarkMode } from '../ThemeProvider/darkMode';

const resolveColor = (theme, shade, isDark) => {
  const palette = getShades(theme, isDark);
  if (!palette) return theme;
  return shade ? palette[shade] : palette.accentText;
};

const Anchor = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.35em;
  font-size: 1.4rem;
  font-weight: 500;
  text-decoration: none;
  color: ${({ $color }) => $color};
  position: relative;
  cursor: pointer;

  &::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 0;
    height: 2px;
    background-color: ${({ $color }) => $color};
    transition: width 0.3s ease;
  }

  ${({ $underline }) =>
    $underline &&
    css`
      &:hover::after,
      &:focus-visible::after {
        width: 100%;
      }
    `}

  &:focus,
  &:focus-visible,
  &:hover {
    outline: none;
  }

  ${({ disabled }) =>
    disabled &&
    css`
      opacity: 0.45;
      pointer-events: none;
      cursor: not-allowed;
    `}
`;

const Arrow = styled.span`
  display: inline-flex;
  align-items: center;
  font-size: 0.75em;
  transform: translateX(0);
  transition: transform 0.3s ease;

  ${Anchor}:hover &,
  ${Anchor}:focus-visible & {
    transform: translateX(5px);
  }
`;

const Link = ({
  children,
  label,
  theme = 'red',
  shade,
  href = '#',
  target,
  rel,
  disabled = false,
  underline = false,
  onClick,
  ...rest
}) => {
  const { isDark } = useDarkMode();
  const color = resolveColor(theme, shade, isDark);
  const safeRel = target === '_blank' ? (rel ?? 'noopener noreferrer') : rel;

  return (
    <Anchor
      href={disabled ? undefined : href}
      target={target}
      rel={safeRel}
      $color={color}
      $underline={underline}
      disabled={disabled}
      aria-disabled={disabled || undefined}
      onClick={disabled ? undefined : onClick}
      {...rest}
    >
      {children ?? label}
      <Arrow aria-hidden='true'>&#9658;</Arrow>
    </Anchor>
  );
};

Link.propTypes = {
  /** Link content. Takes precedence over `label`. */
  children: PropTypes.node,
  /** Text content, used when `children` is not provided */
  label: PropTypes.string,
  /** Palette name (e.g. `'teal'`), palette object, or raw CSS color. Defaults to `'red'` */
  theme: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  /** Palette shade. Defaults to `'m500'`, or `'m200'` in dark mode */
  shade: PropTypes.string,
  href: PropTypes.string,
  target: PropTypes.string,
  rel: PropTypes.string,
  disabled: PropTypes.bool,
  underline: PropTypes.bool,
  onClick: PropTypes.func,
};

export default Link;
