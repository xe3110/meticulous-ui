import { useId } from 'react';
import PropTypes from 'prop-types';
import getShades from '../../../tokens/getShades';
import { themeVar } from '../../../tokens/theme';
import { useDarkMode } from '../../ThemeProvider/darkMode';
import Radio from '../Radio/Radio';
import { styled, css } from 'styled-components';
import blue from '../../../colors/blue';

const Wrapper = styled.fieldset`
  color: ${themeVar('textPrimary', 'inherit')};
  border: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: ${({ $isHorizonatal }) => ($isHorizonatal ? 'row' : 'column')};

  ${({ $isHorizonatal }) =>
    $isHorizonatal
      ? css`
          flex-wrap: wrap;
          justify-content: space-between;
        `
      : css`
          gap: 1.92rem;
        `};
`;

const EMPTY_LIST = [];

const RadioGroup = ({
  options = EMPTY_LIST,
  theme,
  color = 'blue',
  value,
  onChange,
  isHorizonatal,
  label,
  ariaLabel,
  name,
  'aria-labelledby': ariaLabelledBy,
  ...rest
}) => {
  const legendId = useId();
  const { isDark } = useDarkMode();
  const shades = getShades(theme ?? color, isDark) ?? getShades(blue, isDark);
  const shade = isDark ? { m500: shades.accent, m800: shades.accent } : shades;

  const clickHandler = (val) => {
    if (val !== value) {
      onChange?.(val);
    }
  };

  const renderOption = (opt) => (
    <Radio
      {...opt}
      key={opt?.value}
      name={name}
      color={shade}
      isSelected={value === opt?.value}
      onChange={clickHandler}
    />
  );

  return (
    <Wrapper
      role='radiogroup'
      aria-label={!label ? ariaLabel : undefined}
      aria-labelledby={ariaLabelledBy && label ? `${ariaLabelledBy} ${legendId}` : ariaLabelledBy}
      $isHorizonatal={isHorizonatal}
      {...rest}
    >
      {label && <legend id={legendId}>{label}</legend>}
      {options.map(renderOption)}
    </Wrapper>
  );
};

RadioGroup.propTypes = {
  /** Array of option objects, each with { value, label, disabled? } */
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.any,
      label: PropTypes.string,
      disabled: PropTypes.bool,
    })
  ),
  /** Currently selected value */
  value: PropTypes.any,
  /** Called with the selected value when a radio is clicked */
  onChange: PropTypes.func,
  /** Accent color: a palette name (e.g. `'teal'`) or palette object. Defaults to `'blue'` */
  theme: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  /** Alias of `theme`, which takes precedence */
  color: PropTypes.string,
  /** Renders options in a row when true */
  isHorizonatal: PropTypes.bool,
  /** Visible legend text for the radio group */
  label: PropTypes.string,
  /** Accessible label when no visible label is provided */
  ariaLabel: PropTypes.string,
  /** HTML name attribute shared by all radio inputs in the group */
  name: PropTypes.string,
};

export default RadioGroup;
