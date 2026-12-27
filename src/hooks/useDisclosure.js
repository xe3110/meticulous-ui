import { useCallback, useMemo } from 'react';
import useControlledState from './useControlledState';

const useDisclosure = ({ isOpen: controlledIsOpen, defaultIsOpen = false, onChange } = {}) => {
  const [isOpen, setIsOpen] = useControlledState(controlledIsOpen, defaultIsOpen, onChange);

  const open = useCallback(() => setIsOpen(true), [setIsOpen]);
  const close = useCallback(() => setIsOpen(false), [setIsOpen]);
  const toggle = useCallback(() => setIsOpen((prev) => !prev), [setIsOpen]);

  return useMemo(() => ({ isOpen, open, close, toggle }), [isOpen, open, close, toggle]);
};

export default useDisclosure;
