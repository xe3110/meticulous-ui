import { useEffect, useRef } from 'react';

// Open toasts, oldest first: { element, close }
const openToasts = [];
// What gets focus back. Null when nothing was visibly focused, such as a button clicked with the mouse
let returnTarget = null;
// Elements that had focus without showing it when a dialog opened
const quietOrigins = new WeakSet();

const isVisiblyFocused = (element) => {
  if (!element || element === document.body) return false;
  try {
    return element.matches(':focus-visible');
  } catch {
    return true; // the browser does not know the selector
  }
};

const isInToast = (node) => openToasts.some(({ element }) => element.contains(node));

const focus = (element) => element?.focus({ preventScroll: true });

/** The focused element, or the one a toast took focus from. */
export const getFocusOrigin = () => {
  const { activeElement } = document;
  if (isInToast(activeElement)) return returnTarget;
  if (activeElement)
    quietOrigins[isVisiblyFocused(activeElement) ? 'delete' : 'add'](activeElement);
  return activeElement;
};

/** Focuses the element now, or once the toasts are gone if one of them has focus. */
export const restoreFocus = (element) => {
  if (isInToast(document.activeElement)) returnTarget = quietOrigins.has(element) ? null : element;
  else element?.focus();
};

// For when focus is outside the toasts. A toast with focus handles the key itself.
const handleDocumentKeyDown = (e) => {
  if (e.key !== 'Escape' || e.repeat || e.isComposing || e.defaultPrevented) return;
  // An open dialog takes Escape for itself
  if (document.querySelector('[aria-modal="true"]')) return;
  openToasts[openToasts.length - 1]?.close();
};

// Seen as it happens, because an element that has lost focus no longer matches `:focus-visible`
const handleDocumentFocusIn = ({ target }) => {
  if (!isInToast(target)) returnTarget = isVisiblyFocused(target) ? target : null;
};

const add = (toast) => {
  const { element } = toast;
  const { activeElement } = document;
  if (!isInToast(activeElement))
    returnTarget = isVisiblyFocused(activeElement) ? activeElement : null;
  if (!openToasts.length) {
    document.addEventListener('keydown', handleDocumentKeyDown);
    document.addEventListener('focusin', handleDocumentFocusIn);
  }

  // ToastContainer shows the newest first, so of toasts added together the upper one is newer
  const isInContainer = element.parentElement?.hasAttribute('data-toast-container');
  const newerIndex = isInContainer
    ? openToasts.findIndex(
        (other) =>
          other.element.parentElement === element.parentElement &&
          other.element.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING
      )
    : -1;
  if (newerIndex !== -1) {
    openToasts.splice(newerIndex, 0, toast);
    return;
  }

  openToasts.push(toast);
  focus(element);
};

const remove = (toast) => {
  const { element } = toast;
  const active = document.activeElement;
  // An element that is removed while focused leaves focus on the body
  const hadFocus =
    element.contains(active) || (!element.isConnected && (!active || active === document.body));

  const next = openToasts.filter((other) => other !== toast).pop();
  if (hadFocus) {
    if (next) focus(next.element);
    else if (returnTarget) focus(returnTarget);
    else if (element.contains(active)) active.blur();
  }
  // Last, so that focus moving to the next toast still counts as coming from a toast
  openToasts.splice(openToasts.indexOf(toast), 1);
  if (!openToasts.length) {
    returnTarget = null;
    document.removeEventListener('keydown', handleDocumentKeyDown);
    document.removeEventListener('focusin', handleDocumentFocusIn);
  }
};

/**
 * Focuses the toast while it is open. Then gives focus back to what was visibly focused before,
 * unless the user moved it elsewhere.
 * Escape closes the focused toast, or the newest one.
 */
export const useToastFocus = (isOpen, onClose) => {
  const elementRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const element = elementRef.current;
    if (!isOpen || !element) return undefined;

    const toast = { element, close: () => onCloseRef.current() };
    const handleKeyDown = (e) => {
      if (e.key !== 'Escape' || e.isComposing) return;
      e.preventDefault();
      e.stopPropagation(); // keeps a dialog behind the toast open
      if (!e.repeat) toast.close();
    };

    add(toast);
    element.addEventListener('keydown', handleKeyDown);
    return () => {
      element.removeEventListener('keydown', handleKeyDown);
      remove(toast);
    };
  }, [isOpen]);

  return elementRef;
};
