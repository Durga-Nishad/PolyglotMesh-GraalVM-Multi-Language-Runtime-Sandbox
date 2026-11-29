import { languageLabel } from '../../utils/format';
import './Badges.css';

/** Coloured language marker: Python = blue, JavaScript = yellow, Java = orange. */
export function LanguageBadge({ language }) {
  const id = ['python', 'javascript', 'java'].includes(language) ? language : 'other';
  return (
    <span className={`lang-badge lang-badge--${id}`}>
      <span className="lang-badge__dot" aria-hidden="true" />
      {languageLabel(language)}
    </span>
  );
}

const STATUS_TEXT = {
  SUCCESS: 'Success',
  ERROR: 'Error',
  TIMEOUT: 'Timeout',
  RESOURCE_LIMIT: 'Limit reached',
  BLOCKED: 'Blocked',
};

export function StatusBadge({ status }) {
  const known = Object.prototype.hasOwnProperty.call(STATUS_TEXT, status);
  return (
    <span className={`status-badge status-badge--${known ? status.toLowerCase() : 'unknown'}`}>
      {known ? STATUS_TEXT[status] : status || 'Unknown'}
    </span>
  );
}
