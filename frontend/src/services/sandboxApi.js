import { request } from './apiClient';

export function getPolicy() {
  return request('/api/sandbox/policy');
}

export function runSelfTest() {
  return request('/api/sandbox/self-test', { method: 'POST', timeoutMs: 90000 });
}
