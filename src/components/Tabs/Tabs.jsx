import { useId, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { styled, css } from 'styled-components';

import { spacing } from '../../tokens/spacing';
import { radii } from '../../tokens/radii';
import { shadows } from '../../tokens/shadows';
import { typography } from '../../tokens/typography';
import { motion } from '../../tokens/motion';
import getShades from '../../tokens/getShades';
import { themeVars } from '../../tokens/theme';
import { DarkModeScope, useDarkMode } from '../ThemeProvider/darkMode';
import useControlledState from '../../hooks/useControlledState';

const Root = styled.div`
  ${({ $scope }) => $scope}
  display: flex;
  flex-direction: ${({ $isVertical }) => ($isVertical ? 'row' : 'column')};
  gap: ${spacing.lg};
  width: 100%;
`;

const lineList = css`
  gap: ${spacing.xs};
  ${({ $isVertical }) => ($isVertical ? 'border-right' : 'border-bottom')}: 1px solid
    ${themeVars.border};
`;

const pillList = css`
  gap: ${spacing.xs};
  padding: ${spacing.xs};
  border-radius: ${radii.lg};
  background: ${themeVars.surfaceMuted};
`;

const TabList = styled.div`
  display: flex;
  flex-shrink: 0;
  flex-direction: ${({ $isVertical }) => ($isVertical ? 'column' : 'row')};
  align-self: ${({ $isVertical, $isFitted }) =>
    $isVertical || !$isFitted ? 'flex-start' : 'stretch'};
  max-width: 100%;
  box-sizing: border-box;
  overflow-x: auto;
  ${({ $variant }) => ($variant === 'pill' ? pillList : lineList)}
  ${({ $variant, $isVertical }) => $variant === 'line' && !$isVertical && 'align-self: stretch;'}
`;

const lineTab = css`
  box-shadow: ${({ $isVertical }) => ($isVertical ? 'inset -0.2rem 0 0' : 'inset 0 -0.2rem 0')}
    ${({ $isActive, $activeColor }) => ($isActive ? $activeColor : 'transparent')};
`;

const pillTab = css`
  border-radius: ${radii.md};
  background: ${({ $isActive }) => ($isActive ? themeVars.surface : 'transparent')};
  box-shadow: ${({ $isActive }) => ($isActive ? shadows.sm : 'none')};
`;

const Tab = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: ${({ $isVertical }) => ($isVertical ? 'flex-start' : 'center')};
  gap: ${spacing.sm};
  flex: ${({ $isFitted }) => ($isFitted ? '1 1 0' : '0 0 auto')};
  padding: ${spacing.sm} ${spacing.lg};
  border: none;
  background: none;
  font-family: inherit;
  font-size: ${typography.fontSize.sm};
  font-weight: ${typography.fontWeight.semibold};
  line-height: ${typography.lineHeight.normal};
  white-space: nowrap;
  cursor: pointer;
  color: ${({ $isActive, $activeColor }) => ($isActive ? $activeColor : themeVars.textSecondary)};
  transition:
    color ${motion.duration.fast} ${motion.easing.standard},
    background-color ${motion.duration.fast} ${motion.easing.standard},
    box-shadow ${motion.duration.fast} ${motion.easing.standard};
  ${({ $variant }) => ($variant === 'pill' ? pillTab : lineTab)}

  &:hover:not(:disabled) {
    color: ${({ $isActive, $activeColor }) => ($isActive ? $activeColor : themeVars.textPrimary)};
  }

  &:focus-visible {
    outline: 2px solid ${themeVars.focusRing};
    outline-offset: -2px;
  }

  &:disabled {
    cursor: not-allowed;
    color: ${themeVars.textDisabled};
  }
`;

const Panel = styled.div`
  flex: 1;
  min-width: 0;
  font-size: ${typography.fontSize.sm};
  line-height: ${typography.lineHeight.relaxed};
  color: ${themeVars.textPrimary};

  &:focus-visible {
    outline: 2px solid ${themeVars.focusRing};
    outline-offset: 2px;
  }
`;

const Tabs = ({
  items = [],
  value,
  defaultValue,
  onChange,
  variant = 'line',
  orientation = 'horizontal',
  activationMode = 'automatic',
  isFitted = false,
  keepMounted = false,
  theme,
  isDark: isDarkProp,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  ...rest
}) => {
  const { isDark, scope } = useDarkMode(isDarkProp);
  const baseId = useId();
  const tabRefs = useRef([]);
  const [selected, setSelected] = useControlledState(value, defaultValue, onChange);
  const [focusedId, setFocusedId] = useState(null);

  const shades = getShades(theme, isDark);
  const activeColor = (isDark ? shades?.accentText : shades?.m700) ?? themeVars.primary;
  const isVertical = orientation === 'vertical';
  const firstEnabled = items.find((item) => !item.disabled);
  const isKnown = items.some((item) => item.id === selected);
  // Uncontrolled tabs always show something, even if the selected item is removed.
  const activeId = isKnown || value !== undefined ? selected : firstEnabled?.id;

  const canStopAt = (id) => items.some((item) => item.id === id && !item.disabled);
  const tabStopId = [focusedId, activeId].find(canStopAt) ?? firstEnabled?.id;

  const handleKeyDown = (e) => {
    const [prevKey, nextKey] = isVertical ? ['ArrowUp', 'ArrowDown'] : ['ArrowLeft', 'ArrowRight'];
    if (![prevKey, nextKey, 'Home', 'End'].includes(e.key)) return;

    const enabled = items.map((_, index) => index).filter((index) => !items[index].disabled);
    if (!enabled.length) return;
    e.preventDefault();

    const position = enabled.indexOf(tabRefs.current.indexOf(document.activeElement));
    const nextPosition = {
      [prevKey]: (position - 1 + enabled.length) % enabled.length,
      [nextKey]: (position + 1) % enabled.length,
      Home: 0,
      End: enabled.length - 1,
    }[e.key];

    const nextIndex = enabled[nextPosition];
    tabRefs.current[nextIndex]?.focus();
    if (activationMode === 'automatic') setSelected(items[nextIndex].id);
  };

  return (
    <DarkModeScope value={isDark}>
      <Root {...rest} $isVertical={isVertical} $scope={scope}>
        <TabList
          role='tablist'
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-orientation={orientation}
          onKeyDown={handleKeyDown}
          onBlur={() => setFocusedId(null)}
          $variant={variant}
          $isVertical={isVertical}
          $isFitted={isFitted}
        >
          {items.map((item, index) => {
            const isActive = item.id === activeId;
            return (
              <Tab
                key={item.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type='button'
                role='tab'
                id={`${baseId}-tab-${index}`}
                aria-selected={isActive}
                aria-controls={isActive || keepMounted ? `${baseId}-panel-${index}` : undefined}
                tabIndex={item.id === tabStopId ? 0 : -1}
                disabled={item.disabled}
                onClick={() => setSelected(item.id)}
                onFocus={() => setFocusedId(item.id)}
                $variant={variant}
                $isActive={isActive}
                $isVertical={isVertical}
                $isFitted={isFitted}
                $activeColor={activeColor}
              >
                {item.icon}
                {item.label}
              </Tab>
            );
          })}
        </TabList>
        {items.map((item, index) => {
          const isActive = item.id === activeId;
          if (!isActive && !keepMounted) return null;
          return (
            <Panel
              key={item.id}
              role='tabpanel'
              id={`${baseId}-panel-${index}`}
              aria-labelledby={`${baseId}-tab-${index}`}
              tabIndex={0}
              hidden={!isActive}
            >
              {item.content}
            </Panel>
          );
        })}
      </Root>
    </DarkModeScope>
  );
};

const idType = PropTypes.oneOfType([PropTypes.string, PropTypes.number]);

Tabs.propTypes = {
  /** Dark colors when true, light when false. Follows the surrounding component or ThemeProvider when not set */
  isDark: PropTypes.bool,
  /** Array of tabs */
  items: PropTypes.arrayOf(
    PropTypes.shape({
      /** Unique identifier for the tab */
      id: idType.isRequired,
      /** Tab button content */
      label: PropTypes.node.isRequired,
      /** Panel content */
      content: PropTypes.node,
      /** Optional icon rendered before the label */
      icon: PropTypes.node,
      /** Prevents the tab from being selected */
      disabled: PropTypes.bool,
    })
  ),
  /** Selected tab id when controlled */
  value: idType,
  /** Initially selected tab id when uncontrolled. Defaults to the first enabled tab */
  defaultValue: idType,
  /** Called with the id of the newly selected tab */
  onChange: PropTypes.func,
  /** Visual style of the tab list. Defaults to `'line'` */
  variant: PropTypes.oneOf(['line', 'pill']),
  /** Layout direction, which also sets the arrow keys used. Defaults to `'horizontal'` */
  orientation: PropTypes.oneOf(['horizontal', 'vertical']),
  /** `'automatic'` selects on arrow key focus; `'manual'` waits for Enter or Space */
  activationMode: PropTypes.oneOf(['automatic', 'manual']),
  /** Stretches tabs to share the full width equally */
  isFitted: PropTypes.bool,
  /** Keeps inactive panels in the DOM so their state is preserved */
  keepMounted: PropTypes.bool,
  /** Selected tab color: a palette name or palette object. Defaults to the theme's primary color */
  theme: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  /** Accessible name for the tab list */
  'aria-label': PropTypes.string,
  /** Id of an element that names the tab list */
  'aria-labelledby': PropTypes.string,
};

export default Tabs;
