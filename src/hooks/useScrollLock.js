import { useEffect } from 'react';

// Shared by every caller, so nested overlays only unlock when the last one closes.
let lockCount = 0;
let previousStyles = null;

const lock = () => {
  lockCount += 1;
  if (lockCount > 1) return;

  const { body, documentElement } = document;
  const scrollbarWidth = window.innerWidth - documentElement.clientWidth;
  previousStyles = { overflow: body.style.overflow, paddingRight: body.style.paddingRight };

  // Reserves the scrollbar's space so the page does not shift sideways.
  if (scrollbarWidth > 0) {
    const currentPadding = parseFloat(getComputedStyle(body).paddingRight) || 0;
    body.style.paddingRight = `${currentPadding + scrollbarWidth}px`;
  }
  body.style.overflow = 'hidden';
};

const unlock = () => {
  lockCount -= 1;
  if (lockCount === 0) Object.assign(document.body.style, previousStyles);
};

const useScrollLock = (isLocked = true) => {
  useEffect(() => {
    if (!isLocked) return undefined;
    lock();
    return unlock;
  }, [isLocked]);
};

export default useScrollLock;
