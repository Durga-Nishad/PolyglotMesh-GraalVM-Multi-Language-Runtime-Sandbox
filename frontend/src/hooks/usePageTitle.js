import { useEffect } from 'react';

const APP_NAME = import.meta.env.VITE_APP_NAME || 'PolyglotMesh';

/** Sets the browser tab title, for example "Workspace | PolyglotMesh". */
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${APP_NAME}` : APP_NAME;
  }, [title]);
}
