import { request } from './apiClient';

// POST /api/execution/run
export function runCode({ language, code }) {
  return request('/api/execution/run', {
    method: 'POST',
    body: { language, code },
    timeoutMs: 60000,
  });
}

// GET /api/execution/languages  (returns for example ["python", "javascript"])
export function getLanguages() {
  return request('/api/execution/languages');
}
