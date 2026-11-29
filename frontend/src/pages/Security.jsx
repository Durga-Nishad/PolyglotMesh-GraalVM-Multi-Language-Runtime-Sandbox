import { useState } from 'react';
import PageHeader from '../components/common/PageHeader';
import MetricCard from '../components/common/MetricCard';
import { ErrorBanner, LoadingBlock, Spinner } from '../components/common/Feedback';
import { LanguageBadge } from '../components/common/Badges';
import { useAsync } from '../hooks/useAsync';
import { usePageTitle } from '../hooks/usePageTitle';
import { getPolicy, runSelfTest } from '../services/sandboxApi';
import { formatMs, formatNumber } from '../utils/format';
import '../styles/security.css';

export default function Security() {
  usePageTitle('Security');
  const policy = useAsync(getPolicy, []);
  const [testing, setTesting] = useState(false);
  const [report, setReport] = useState(null);
  const [testError, setTestError] = useState(null);

  const runTest = async () => {
    setTesting(true);
    setTestError(null);
    try {
      setReport(await runSelfTest());
    } catch (err) {
      setReport(null);
      setTestError(err);
    } finally {
      setTesting(false);
    }
  };

  const p = policy.data;

  return (
    <div className="page">
      <PageHeader
        title="Security"
        subtitle="What the sandbox blocks, how to prove it, and where its protection ends."
      />

      {policy.error && !p && <ErrorBanner error={policy.error} onRetry={policy.reload} title="Could not load the sandbox policy" />}
      {policy.loading && !p && <LoadingBlock label="Loading policy…" />}

      {p && (
        <div className="stack">
          <div className="sec__limits">
            <MetricCard label="Time limit" value={`${formatNumber(p.timeoutMs)} ms`} tone="accent" />
            <MetricCard label="Statement limit" value={formatNumber(p.statementLimit)} />
            <MetricCard label="Output cap" value={`${formatNumber(Math.round(p.maxOutputBytes / 1024))} KB`} />
            <MetricCard label="Code size cap" value={`${formatNumber(p.maxCodeLength)} chars`} />
            <MetricCard label="Parallel runs" value={formatNumber(p.maxConcurrentExecutions)} />
          </div>

          <section className="panel">
            <div className="panel__head">
              <h2 className="panel__title">Attack self-test</h2>
              <button type="button" className="btn btn--primary" onClick={runTest} disabled={testing}>
                {testing ? (
                  <>
                    <Spinner label="Testing" /> Testing…
                  </>
                ) : (
                  'Run the self-test'
                )}
              </button>
            </div>
            <div className="panel__body stack">
              <p className="muted sec__text">
                Runs infinite loops, file reads, socket connections, process launches and output floods against the real engine. A
                row passes when the sandbox stops or refuses the attack. The loops take a couple of seconds each, so the test can
                take up to half a minute.
              </p>

              {testError && <ErrorBanner error={testError} title="The self-test could not run" />}

              {report && (
                <>
                  <p className={`sec__score${report.passed === report.total ? ' sec__score--ok' : ' sec__score--bad'}`}>
                    {report.passed} of {report.total} checks passed
                  </p>
                  <div className="table-wrap">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Attack</th>
                          <th>Language</th>
                          <th>Layer</th>
                          <th>Expected</th>
                          <th>Result</th>
                          <th className="num">Time</th>
                        </tr>
                      </thead>
                      <tbody>
                        {report.cases.map((c, index) => (
                          <tr key={`${c.name}-${c.language}-${index}`}>
                            <td>
                              <div className="sec__case">{c.name}</div>
                              <div className="sec__detail">{c.detail}</div>
                            </td>
                            <td><LanguageBadge language={c.language} /></td>
                            <td className="muted">{c.layer === 'pre-filter' ? 'Pattern check' : 'GraalVM context'}</td>
                            <td className="muted">{c.expectation}</td>
                            <td>
                              <span className={`sec__result sec__result--${c.passed ? 'pass' : 'fail'}`}>
                                {c.passed ? 'Passed' : 'Failed'}
                              </span>
                              <div className="sec__detail">{c.actualStatus}</div>
                            </td>
                            <td className="num">{formatMs(c.durationMs)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>
          </section>

          <div className="sec__cols">
            <section className="panel">
              <div className="panel__head">
                <h2 className="panel__title">Enforced by the GraalVM context</h2>
              </div>
              <ul className="sec__list">
                {p.contextRestrictions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="panel">
              <div className="panel__head">
                <h2 className="panel__title">Rejected early by the pattern check</h2>
              </div>
              <ul className="sec__list">
                {p.preFilterRules.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </div>

          <section className="panel sec__honest">
            <div className="panel__head">
              <h2 className="panel__title">What this sandbox cannot do</h2>
            </div>
            <ul className="sec__list sec__list--warn">
              {p.limitations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </div>
  );
}
