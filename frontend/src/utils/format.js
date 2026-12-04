// Small formatting helpers shared by pages.

export function formatMs(value) {
  if (value === null || value === undefined || Number.isNaN(Number(value))) return '-';
  const n = Number(value);
  if (n < 0) return '-';
  if (n === 0) return '0 ms';
  if (n < 1) return `${n.toFixed(3)} ms`;
  if (n < 100) return `${n.toFixed(2)} ms`;
  return `${Math.round(n)} ms`;
}

export function formatKb(value) {
  if (value === null || value === undefined || Number(value) < 0) return '-';
  const n = Number(value);
  if (n >= 1024) return `${(n / 1024).toFixed(1)} MB`;
  return `${n} KB`;
}

export function formatNumber(value) {
  if (value === null || value === undefined) return '-';
  return new Intl.NumberFormat().format(value);
}

export function formatDateTime(iso) {
  if (!iso) return '-';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '-';
  return date.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function relativeTime(iso) {
  if (!iso) return '-';
  const seconds = Math.round((Date.now() - new Date(iso).getTime()) / 1000);
  if (Number.isNaN(seconds)) return '-';
  if (seconds < 45) return 'just now';
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  const days = Math.round(hours / 24);
  return `${days} d ago`;
}

export function firstLine(text, max = 80) {
  if (!text) return '';
  const line = String(text).split('\n').find((l) => l.trim().length > 0) || '';
  return line.length > max ? `${line.slice(0, max)}…` : line;
}

export const LANGUAGES = [
  { id: 'python', label: 'Python', ext: 'py', executable: true },
  { id: 'javascript', label: 'JavaScript', ext: 'js', executable: true },
  { id: 'java', label: 'Java', ext: 'java', executable: false },
];

export function languageLabel(id) {
  return LANGUAGES.find((l) => l.id === id)?.label || id;
}
