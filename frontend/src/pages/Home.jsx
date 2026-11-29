import { Link } from 'react-router-dom';
import MeshDiagram from '../components/dashboard/MeshDiagram';
import { useAsync } from '../hooks/useAsync';
import { usePageTitle } from '../hooks/usePageTitle';
import { getLanguages } from '../services/executionApi';
import '../styles/home.css';

const MODULES = [
  {
    to: '/workspace',
    title: 'Workspace',
    text: 'Write Python and JavaScript in tabs, run them, and read the output beside your code.',
    tone: 'accent',
  },
  {
    to: '/security',
    title: 'Security',
    text: 'See what the sandbox blocks, run an attack self-test, and read what it cannot protect you from.',
    tone: 'js',
  },
  {
    to: '/about',
    title: 'About',
    text: 'How the pieces fit together, the technology used, the team and the known limits.',
    tone: 'python',
  },
];

const STEPS = [
  ['You press Run', 'The browser sends the language and code to the Spring Boot API.'],
  ['The sandbox checks the request', 'Empty code, unknown languages, oversized input and blocked calls are rejected here.'],
  ['A fresh context is created', 'Each run gets its own GraalVM context with no file, network, process or Java class access.'],
  ['The script runs with limits', 'A timeout, a statement limit and an output cap stop runaway code.'],
  ['The result comes back', 'Output, errors and timings return to the page and show in the console.'],
];

export default function Home() {
  usePageTitle('');
  const { data: languages, error, loading } = useAsync(getLanguages, []);

  return (
    <>
      <section className="hero">
        <div className="hero__inner">
          <div className="hero__copy">
            <StatusChip languages={languages} error={error} loading={loading} />
            <h1>Python and JavaScript, running inside your Java process</h1>
            <p className="hero__lead">
              PolyglotMesh uses the GraalVM Polyglot API so a pricing rule in Python, a validation in JavaScript and
              your Java service share one runtime instead of three deployed services.
            </p>
            <div className="hero__actions">
              <Link to="/workspace" className="btn btn--primary btn--lg">
                Open workspace
              </Link>
              <Link to="/security" className="btn btn--lg">
                See how the sandbox works
              </Link>
            </div>
          </div>
          <MeshDiagram />
        </div>
      </section>

      <section className="section">
        <div className="section__inner">
          <div className="section__head">
            <h2>Everything in one place</h2>
            <p>Each part of the platform has its own page. Start in the Workspace and come back to the others as you need them.</p>
          </div>
          <div className="modules">
            {MODULES.map((module) => (
              <Link key={module.to} to={module.to} className={`module module--${module.tone}`}>
                <h3>{module.title}</h3>
                <p>{module.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="section__inner flow">
          <div className="section__head">
            <h2>What happens when you press Run</h2>
            <p>Five steps, all on the server, in the same order every time.</p>
          </div>
          <ol className="flow__list">
            {STEPS.map(([title, text], index) => (
              <li key={title} className="flow__item">
                <span className="flow__num">{index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="section__inner honest">
          <div>
            <h2>Measured, not promised</h2>
            <p>
              Running languages in one JVM removes the network hop between services. It does not make code free:
              creating a context, parsing the script and warming up the runtime all take time, and a standard JDK runs
              these languages in slower interpreter mode.
            </p>
            <p>
              So PolyglotMesh measures instead of claiming. Every run shows its own run time, setup time and CPU time
              in the console.
            </p>
          </div>
          <div className="honest__cta">
            <Link to="/workspace" className="btn btn--primary">
              Run a script
            </Link>
            <Link to="/about" className="btn">
              Read how it is built
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function StatusChip({ languages, error, loading }) {
  if (loading) {
    return <span className="chip chip--wait">Checking the engine…</span>;
  }
  if (error || !Array.isArray(languages)) {
    return (
      <span className="chip chip--off" title={error?.message}>
        Backend not reachable. Start it to run code.
      </span>
    );
  }
  return (
    <span className="chip chip--on">
      Engine online: {languages.length > 0 ? languages.join(', ') : 'no languages'} on GraalVM Polyglot
    </span>
  );
}
