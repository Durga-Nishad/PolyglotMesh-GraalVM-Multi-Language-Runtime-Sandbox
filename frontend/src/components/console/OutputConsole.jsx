import { Spinner } from '../common/Feedback';
import { StatusBadge } from '../common/Badges';
import { formatKb, formatMs } from '../../utils/format';
import './OutputConsole.css';

// Plain-language explanation for every non-success status.
const STATUS_HELP = {
  ERROR: 'The script raised an error. The message and stack are shown below.',
  TIMEOUT: 'The script ran longer than the time limit and the sandbox stopped it. Check for an infinite loop.',
  RESOURCE_LIMIT: 'The script used more statements than the sandbox allows, so it was stopped.',
  BLOCKED: 'The sandbox rejected this code before running it. Remove the blocked operation and run again.',
};

/**
 * Console output panel. Props:
 *  - result: ExecutionResponse from the API (or null)
 *  - running: true while a request is in flight
 *  - requestError: message when the HTTP request itself failed (backend down, validation error)
 */
export default function OutputConsole({ result, running, requestError, onClear }) {
  const hasContent = Boolean(result || requestError);

  return (
    <section className="console" aria-label="Console output">
      <header className="console__head">
        <h2>Console</h2>
        <div className="console__head-right">
          {running && (
            <span className="console__running">
              <Spinner label="Running" /> Running…
            </span>
          )}
          {result && !running && <StatusBadge status={result.status} />}
          {hasContent && !running && (
            <button type="button" className="btn btn--sm btn--ghost" onClick={onClear}>
              Clear
            </button>
          )}
        </div>
      </header>

      <div className="console__body" aria-live="polite">
        {!hasContent && !running && (
          <div className="console__idle">
            <p>Run a script to see its output here.</p>
            <p className="muted">
              Press <kbd>Ctrl</kbd> + <kbd>Enter</kbd> in the editor, or use the Run button.
            </p>
          </div>
        )}

        {requestError && !running && (
          <div className="console__block console__block--error">
            <div className="console__block-title">Request failed</div>
            <pre>{requestError}</pre>
          </div>
        )}

        {result && !running && (
          <>
            {result.status !== 'SUCCESS' && STATUS_HELP[result.status] && (
              <p className={`console__help console__help--${result.status.toLowerCase()}`}>
                {STATUS_HELP[result.status]}
              </p>
            )}

            {result.output ? (
              <div className="console__block">
                <div className="console__block-title">Output</div>
                <pre>{result.output}</pre>
              </div>
            ) : (
              result.success && !result.result && <p className="console__empty">The script finished without printing anything.</p>
            )}

            {result.result && (
              <div className="console__block">
                <div className="console__block-title">Returned value</div>
                <pre>{result.result}</pre>
              </div>
            )}

            {result.stderr && (
              <div className="console__block console__block--warn">
                <div className="console__block-title">Standard error</div>
                <pre>{result.stderr}</pre>
              </div>
            )}

            {result.error && (
              <div className="console__block console__block--error">
                <div className="console__block-title">{errorTitle(result.errorType)}</div>
                <pre>{result.error}</pre>
              </div>
            )}

            {result.outputTruncated && (
              <p className="console__help console__help--timeout">
                Output was cut off at the server limit so a noisy script cannot fill memory.
              </p>
            )}
          </>
        )}
      </div>

      <footer className="console__metrics">
        <Metric label="Run time" value={result ? formatMs(result.executionTimeMs) : '-'} />
        <Metric label="Setup" value={result ? formatMs(result.setupTimeMs) : '-'} />
        <Metric label="CPU" value={result ? formatMs(result.cpuTimeMs) : '-'} />
        <Metric label="Allocated" value={result ? formatKb(result.allocatedKb) : '-'} />
      </footer>
    </section>
  );
}

function Metric({ label, value }) {
  return (
    <div className="console__metric">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function errorTitle(type) {
  switch (type) {
    case 'SYNTAX_ERROR':
      return 'Syntax error';
    case 'RUNTIME_ERROR':
      return 'Runtime error';
    case 'TIMEOUT':
      return 'Timeout';
    case 'RESOURCE_LIMIT':
      return 'Resource limit';
    case 'SANDBOX_BLOCKED':
      return 'Blocked by sandbox';
    case 'HOST_ERROR':
      return 'Host error';
    default:
      return 'Error';
  }
}
