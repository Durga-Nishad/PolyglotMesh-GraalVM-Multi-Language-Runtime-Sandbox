import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import Toaster from '../components/common/Toaster';

const ToastContext = createContext({ push: () => {} });

/** Wrap the app once; then call const { push } = useToast(); push({ type: 'success', message: 'Saved' }). */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(1);

  const dismiss = useCallback((id) => {
    setToasts((current) => current.filter((t) => t.id !== id));
  }, []);

  const push = useCallback(
    ({ type = 'info', message, duration = 4500 }) => {
      if (!message) return;
      const id = nextId.current++;
      setToasts((current) => [...current.slice(-3), { id, type, message }]);
      if (duration > 0) setTimeout(() => dismiss(id), duration);
    },
    [dismiss],
  );

  const value = useMemo(() => ({ push }), [push]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <Toaster toasts={toasts} onDismiss={dismiss} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
