import { useState, useCallback } from 'react';

const useControlledState = (value, defaultValue, onChange) => {
  const [internal, setInternal] = useState(defaultValue);
  const isControlled = value !== undefined;
  const current = isControlled ? value : internal;

  const setValue = useCallback(
    (next) => {
      const resolved = typeof next === 'function' ? next(current) : next;
      if (Object.is(resolved, current)) return;
      if (!isControlled) setInternal(resolved);
      onChange?.(resolved);
    },
    [current, isControlled, onChange]
  );

  return [current, setValue];
};

export default useControlledState;
