import { useEffect } from 'react';

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]';

const getTabbable = (container) =>
  [...container.querySelectorAll(FOCUSABLE)].filter(
    (el) => el.tabIndex >= 0 && el.getClientRects().length > 0
  );

const useFocusTrap = (ref, isActive = true, { initialFocusRef, restoreFocus = true } = {}) => {
  useEffect(() => {
    const container = ref.current;
    if (!isActive || !container) return undefined;

    const previouslyFocused = document.activeElement;

    // Lets the container hold focus when it has nothing tabbable inside.
    const addedTabIndex = !container.hasAttribute('tabindex');
    if (addedTabIndex) container.setAttribute('tabindex', '-1');

    if (!container.contains(previouslyFocused)) {
      (initialFocusRef?.current ?? getTabbable(container)[0] ?? container).focus();
    }

    const handleKeyDown = (e) => {
      if (e.key !== 'Tab') return;
      const items = getTabbable(container);
      const { activeElement } = document;
      if (!items.length) {
        e.preventDefault();
        container.focus();
        return;
      }

      const first = items[0];
      const last = items[items.length - 1];
      const isOutside = !container.contains(activeElement);
      if (e.shiftKey && (isOutside || activeElement === first || activeElement === container)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (isOutside || activeElement === last)) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (addedTabIndex) container.removeAttribute('tabindex');
      if (restoreFocus) previouslyFocused?.focus?.();
    };
  }, [ref, isActive, initialFocusRef, restoreFocus]);
};

export default useFocusTrap;
