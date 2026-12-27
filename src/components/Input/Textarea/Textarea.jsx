import { useRef, useState } from 'react';
import white from '../../../colors/white';
import grey from '../../../colors/grey';
import getShades from '../../../tokens/getShades';
import { themeVar } from '../../../tokens/theme';
import { useDarkMode } from '../../ThemeProvider/darkMode';
import SvgIcon from './SvgIcon';
import { styled, css } from 'styled-components';
import black from '../../../colors/black';
import red from '../../../colors/red';

const MUTED = themeVar('textSecondary', grey.m500);
const DANGER = themeVar('danger', red.m400);

const getColor = (clr, isDark) => getShades(clr, isDark)?.accent ?? grey.m500;

const getCssShade = ({ $hasError, $shade, $isFocused, value, $onlyPh }) => {
  if ($hasError) {
    return typeof value === 'string' && !value && !$isFocused ? MUTED : DANGER;
  }
  if ($isFocused && !$onlyPh) {
    return $shade;
  }
  return MUTED;
};

const TextareaBox = styled.textarea`
  border-radius: 0.64rem;
  font-size: 2.24rem;
  border: 2px solid
    ${({ $hasError }) => ($hasError ? DANGER : themeVar('borderStrong', black.m200))};
  color: ${themeVar('textPrimary', 'fieldtext')};
  padding: 0.96rem;
  font-weight: 400;
  transition: border-color 0.3s ease;
  background-color: ${({ $background }) => $background} !important;
  min-height: 2.24rem;
  min-width: 4.8rem;

  ${({ $hasLeftIcon }) =>
    $hasLeftIcon &&
    css`
      padding-left: 3.52rem;
    `}

  ${({ $hasRightIcon }) =>
    $hasRightIcon &&
    css`
      padding-right: 3.52rem;
    `}

  ${({ $isResizeNone }) =>
    $isResizeNone &&
    css`
      resize: none;
    `}

  ${({ $isDynamic }) =>
    $isDynamic &&
    css`
      resize: none;
    `}

  &:-webkit-autofill,
  &:-webkit-autofill:hover,
  &:-webkit-autofill:focus,
  &:-webkit-autofill:active {
    -webkit-box-shadow: 0 0 0 1000px var(--input-bg) inset;
    -webkit-text-fill-color: var(--input-text);
    transition: background-color 9999s ease-in-out 0s;
  }

  &::placeholder {
    color: ${MUTED};
    font-weight: 300;
    font-size: 2.24rem;
    background-color: ${({ $background }) => $background};
    pointer-events: none;
  }

  &:focus {
    border: 2px solid
      ${({ $shade, $hasError }) => getCssShade({ $shade, $hasError, $isFocused: true })};
    outline: none;
  }
`;

const HelperText = styled.p`
  margin-top: 0.64rem;
  margin-left: 0.64rem;
  font-size: 1.28rem;
  color: ${getCssShade};
`;

const Wrapper = styled.div`
  ${({ $scope }) => $scope}
  position: relative;
  width: fit-content;
`;

const Label = styled.div`
  position: absolute;
  top: -0.64rem;
  left: 0.8rem;
  font-size: 1.28rem;
  background-color: ${({ $outerBackground }) => $outerBackground};
  border-radius: 0.64rem;
  margin: 0 0.64rem;
  transition: 0.25s;
  font-weight: 400;
  pointer-events: none;
  color: ${getCssShade};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: -moz-available; /* Firefox */
  max-width: -webkit-fill-available; /* Chrome, Safari, Edge */
  max-width: stretch; /* Modern Standard */

  ${({ $isFocused, $value, $onlyPh }) =>
    !$onlyPh && ($isFocused || $value)
      ? css`
          top: -0.64rem;
          left: 0.8rem;
          padding: 0 0.64rem;
          margin: 0;
        `
      : css`
          top: 1.28rem;
          left: ${({ $hasLeftIcon }) => ($hasLeftIcon ? '3.52rem' : '0.8rem')};
          font-size: 2.24rem;
        `}
`;

const Parent = styled.div`
  overflow: hidden;
`;

const LeftIconWrapper = styled.div`
  position: absolute;
  top: 1.28rem;
  left: 0.96rem;
`;

const RightIconWrapper = styled.div`
  position: absolute;
  top: 1.28rem;
  right: 0.96rem;
`;

const Textarea = ({
  label,
  onChange,
  value,
  defaultValue,
  type,
  hasError,
  name = 'textarea',
  theme,
  color = 'blue',
  helperText = '',
  background = 'transparent',
  outerBackground = themeVar('surface', white),
  isDynamic,
  isResizeNone,
  rows = '2',
  cols = '20',
  leftIcon,
  rightIcon,
  placeholder,
  isDark: isDarkProp,
  ...params
}) => {
  const [$isFocused, setIsFocused] = useState(false);
  const [innerValue, setInnerValue] = useState(defaultValue ?? '');
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : innerValue;
  const { isDark, scope } = useDarkMode(isDarkProp);
  const $shade = getColor(theme ?? color, isDark);
  const textAreaRef = useRef(null);

  const resizeToContent = (element) => {
    element.style.height = '';
    const overflow = element.scrollHeight - element.clientHeight;
    if (overflow > 0) {
      const currentHeight = parseFloat(window.getComputedStyle(element).height);
      element.style.height = `${currentHeight + overflow}px`;
    }
  };

  const handleFocus = () => setIsFocused(true);
  const handleBlur = () => setIsFocused(false);

  const handleChange = (e) => {
    if (isDynamic && textAreaRef.current) {
      resizeToContent(textAreaRef.current);
    }
    if (!isControlled) setInnerValue(e.target.value);
    onChange?.(e);
  };

  const iconStyles = { color: MUTED, size: 20 };
  const $hasLeftIcon = !!leftIcon;
  const $hasRightIcon = !!rightIcon;
  const $hasError = hasError;
  const $isDynamic = isDynamic;
  const $background = background;
  const rowsObj = { rows };
  const textareaId = `textarea-${name}`;
  const helperId = helperText ? `${textareaId}-helper` : undefined;

  return (
    <Wrapper $scope={scope}>
      <TextareaBox
        {...{
          type,
          name,
          $hasError,
          value: currentValue,
          $isFocused,
          $shade,
          $isDynamic,
          $background,
          cols,
          $hasLeftIcon,
          $hasRightIcon,
          $isResizeNone: isResizeNone,
          ...rowsObj,
        }}
        id={textareaId}
        aria-invalid={$hasError ? true : undefined}
        aria-describedby={helperId}
        ref={textAreaRef}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onChange={handleChange}
        {...params}
      />
      {leftIcon && (
        <LeftIconWrapper aria-hidden='true' style={{ top: '1.2rem', transform: 'none' }}>
          <SvgIcon svgIcon={leftIcon} iconStyles={iconStyles} />
        </LeftIconWrapper>
      )}

      {rightIcon && (
        <RightIconWrapper aria-hidden='true' style={{ top: '1.2rem', transform: 'none' }}>
          <SvgIcon svgIcon={rightIcon} iconStyles={iconStyles} />
        </RightIconWrapper>
      )}
      <Parent>
        {(label || (placeholder && !currentValue)) && (
          <Label
            as='label'
            htmlFor={textareaId}
            {...{
              $hasError,
              $isFocused,
              $shade,
              $value: currentValue,
              $outerBackground: $isFocused || !!currentValue ? outerBackground : background,
              $hasLeftIcon,
              $hasRightIcon,
              $onlyPh: placeholder && !label,
            }}
          >
            {label || placeholder}
          </Label>
        )}
        {helperText && (
          <HelperText id={helperId} {...{ $hasError, $isFocused, $shade, $hasLeftIcon }}>
            {helperText}
          </HelperText>
        )}
      </Parent>
    </Wrapper>
  );
};

export default Textarea;
