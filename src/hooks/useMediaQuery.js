import { useCallback, useSyncExternalStore } from 'react';

// There is no screen on the server. React uses this for hydration too, then corrects it.
const getServerSnapshot = () => false;

const useMediaQuery = (query) => {
  const subscribe = useCallback(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    },
    [query]
  );

  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, getServerSnapshot);
};

export default useMediaQuery;
