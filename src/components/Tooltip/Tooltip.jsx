import {
  Children,
  cloneElement,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import PropTypes from 'prop-types';
import { createPortal } from 'react-dom';
import { styled, keyframes } from 'styled-components';

import { spacing } from '../../tokens/spacing';
import { radii } from '../../tokens/radii';
import { shadows } from '../../tokens/shadows';
import { typography } from '../../tokens/typography';
import { motion } from '../../tokens/motion';
import { zIndex } from '../../tokens/zIndex';
import { themeVars } from '../../tokens/theme';
import { useDarkMode } from '../ThemeProvider/darkMode';

const GAP = 8;
const VIEWPORT_PADDING = 8;
// Long enough to move the pointer from the trigger onto the tooltip.
const CLOSE_DELAY = 100;
const OPPOSITE = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };

const fadeIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;

const Trigger = styled.span`
  display: inline-flex;
  max-width: 100%;
`;

const Bubble = styled.div`
  ${({ $scope }) => $scope}
  position: fixed;
  top: 0;
  left: 0;
  z-index: ${zIndex.tooltip};
  width: max-content;
  max-width: min(${({ $maxWidth }) => $maxWidth}, calc(100vw - ${VIEWPORT_PADDING * 2}px));
  box-sizing: border-box;
  padding: ${spacing.sm} ${spacing.md};
  border-radius: ${radii.md};
  background: ${themeVars.surfaceInverse};
  color: ${themeVars.textInverse};
  box-shadow: ${shadows.md};
  font-size: ${typography.fontSize.xs};
  line-height: ${typography.lineHeight.normal};
  overflow-wrap: break-word;
  animation: ${fadeIn} ${motion.duration.fast} ${motion.easing.standard};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const clamp = (value, size, viewport) =>
  Math.max(VIEWPORT_PADDING, Math.min(value, viewport - size - VIEWPORT_PADDING));

const getPosition = (trigger, bubble, placement) => {
  const { clientWidth, clientHeight } = document.documentElement;
  const space = {
    top: trigger.top,
    bottom: clientHeight - trigger.bottom,
    left: trigger.left,
    right: clientWidth - trigger.right,
  };
  const isBlock = placement === 'top' || placement === 'bottom';
  const needed = (isBlock ? bubble.height : bubble.width) + GAP + VIEWPORT_PADDING;
  const opposite = OPPOSITE[placement];
  const side =
    space[placement] < needed && space[opposite] > space[placement] ? opposite : placement;

  const centerX = trigger.left + (trigger.width - bubble.width) / 2;
  const centerY = trigger.top + (trigger.height - bubble.height) / 2;
  const [x, y] = {
    top: [centerX, trigger.top - bubble.height - GAP],
    bottom: [centerX, trigger.bottom + GAP],
    left: [trigger.left - bubble.width - GAP, centerY],
    right: [trigger.right + GAP, centerY],
  }[side];

  return [clamp(x, bubble.width, clientWidth), clamp(y, bubble.height, clientHeight)];
};

// Mounted only while open, so its layout effect never runs during SSR.
const TooltipBubble = ({ triggerRef, placement, children, ...rest }) => {
  const bubbleRef = useRef(null);

  useLayoutEffect(() => {
    const update = () => {
      const bubble = bubbleRef.current;
      if (!bubble || !triggerRef.current) return;
      const [x, y] = getPosition(
        triggerRef.current.getBoundingClientRect(),
        bubble.getBoundingClientRect(),
        placement
      );
      bubble.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
    };
    update();
    window.addEventListener('scroll', update, true);
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update, true);
      window.removeEventListener('resize', update);
    };
  }, [triggerRef, placement, children]);

  return createPortal(
    <Bubble ref={bubbleRef} role='tooltip' {...rest}>
      {children}
    </Bubble>,
    document.body
  );
};

const Tooltip = ({
  content,
  children,
  placement = 'top',
  openDelay = 300,
  maxWidth = '28rem',
  isDisabled = false,
  isDark,
  ...rest
}) => {
  const { scope } = useDarkMode(isDark, { isPortal: true });
  const id = useId();
  const triggerRef = useRef(null);
  const timerRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const isVisible = isOpen && !isDisabled && content != null && content !== '';

  const setOpenAfter = useCallback((next, delay) => {
    clearTimeout(timerRef.current);
    if (delay) timerRef.current = setTimeout(() => setIsOpen(next), delay);
    else setIsOpen(next);
  }, []);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  useEffect(() => {
    if (!isVisible) return undefined;
    // Capture phase: Escape dismisses the tooltip before it reaches a surrounding Modal.
    const handleKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      setOpenAfter(false);
    };
    document.addEventListener('keydown', handleKeyDown, true);
    return () => document.removeEventListener('keydown', handleKeyDown, true);
  }, [isVisible, setOpenAfter]);

  const handlePointerEnter = (e) => {
    if (e.pointerType !== 'touch') setOpenAfter(true, isOpen ? 0 : openDelay);
  };
  const handlePointerLeave = () => setOpenAfter(false, CLOSE_DELAY);
  const handleFocus = (e) => {
    if (e.target.matches(':focus-visible')) setOpenAfter(true);
  };

  const child = Children.only(children);
  const describedBy = [child.props['aria-describedby'], isVisible && id].filter(Boolean).join(' ');

  return (
    <>
      <Trigger
        {...rest}
        ref={triggerRef}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onPointerDown={() => setOpenAfter(false)}
        onFocus={handleFocus}
        onBlur={() => setOpenAfter(false)}
      >
        {cloneElement(child, { 'aria-describedby': describedBy || undefined })}
      </Trigger>
      {isVisible && (
        <TooltipBubble
          id={id}
          triggerRef={triggerRef}
          placement={placement}
          $maxWidth={maxWidth}
          $scope={scope}
          onPointerEnter={() => setOpenAfter(true)}
          onPointerLeave={handlePointerLeave}
        >
          {content}
        </TooltipBubble>
      )}
    </>
  );
};

Tooltip.propTypes = {
  /** The bubble is light when true and dark when false, to stand out from the page. Follows the surrounding component or ThemeProvider when not set */
  isDark: PropTypes.bool,
  /** Tooltip content. Nothing is shown when empty. Avoid interactive elements */
  content: PropTypes.node,
  /** A single focusable element that the tooltip describes */
  children: PropTypes.element.isRequired,
  /** Preferred side. Flips to the opposite side when there is not enough room */
  placement: PropTypes.oneOf(['top', 'bottom', 'left', 'right']),
  /** Hover delay in ms before opening. Keyboard focus opens immediately */
  openDelay: PropTypes.number,
  /** Maximum CSS width of the tooltip. Defaults to `'28rem'` */
  maxWidth: PropTypes.string,
  /** Prevents the tooltip from opening */
  isDisabled: PropTypes.bool,
};

export default Tooltip;
