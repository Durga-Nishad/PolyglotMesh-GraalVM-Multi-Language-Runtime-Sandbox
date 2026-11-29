import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Runs an async function when the component mounts (and when deps change).
 * Returns { data, error, loading, reload }. Ignores results that arrive after unmount.
 */
export function useAsync(fn, deps = []) {
  const [state, setState] = useState({ data: null, error: null, loading: true });
  const fnRef = useRef(fn);
  fnRef.current = fn;
  const aliveRef = useRef(true);
  const counterRef = useRef(0);

  const run = useCallback(async () => {
    const ticket = ++counterRef.current;
    setState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const data = await fnRef.current();
      if (aliveRef.current && ticket === counterRef.current) {
        setState({ data, error: null, loading: false });
      }
    } catch (error) {
      if (aliveRef.current && ticket === counterRef.current) {
        setState((prev) => ({ data: prev.data, error, loading: false }));
      }
    }
  }, []);

  useEffect(() => {
    aliveRef.current = true;
    run();
    return () => {
      aliveRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { ...state, reload: run };
}
