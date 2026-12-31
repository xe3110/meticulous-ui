import { useMemo, useSyncExternalStore } from 'react';

const subscribe = (onChange) => {
  window.addEventListener('resize', onChange);
  return () => window.removeEventListener('resize', onChange);
};
const getWidth = () => window.innerWidth;
const getHeight = () => window.innerHeight;
// There is no window on the server. React uses this for hydration too, then corrects it.
const getServerSnapshot = () => 0;

const useWindowSize = () => {
  const width = useSyncExternalStore(subscribe, getWidth, getServerSnapshot);
  const height = useSyncExternalStore(subscribe, getHeight, getServerSnapshot);

  return useMemo(() => ({ width, height }), [width, height]);
};

export default useWindowSize;
