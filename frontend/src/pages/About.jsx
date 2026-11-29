import { Link } from 'react-router-dom';
import PageHeader from '../components/common/PageHeader';
import { usePageTitle } from '../hooks/usePageTitle';
import '../styles/about.css';

const STACK = [
  ['Backend', 'Java 17, Spring Boot 3 with WebFlux, Maven'],
  ['Polyglot runtime', 'GraalVM Polyglot API with the GraalPy (Python) and GraalJS (JavaScript) runtimes'],
  ['Frontend', 'React 18, Vite, React Router, Monaco Editor'],
  ['Coming later', 'MySQL for saved scripts and history, performance comparison, and a mock MongoDB (Weeks 3 and 4)'],
];

const TEAM = [
  { name: 'Soma-Kethan', role: 'Polyglot engine', text: 'Runs Python and JavaScript through GraalVM, captures output and errors, and shares Java objects with scripts.' },
  { name: 'Mala', role: 'Sandbox and security', text: 'Designs the restricted contexts, timeouts, output limits and the attack tests that prove they work.' },
  { name: 'Gowtami', role: 'Frontend', text: 'Builds the browser workspace: the editor, console and the pages around them.' },
  { name: 'Durga', role: 'API, database and integration', text: 'Owns the REST contracts, MySQL persistence, reviews, and joining the other three modules together.' },
];

const BOUNDARIES = [
  'Context restrictions block files, sockets, processes and Java classes, but they are not an operating-system security boundary.',
  'GraalVM Community cannot cap the memory of one context. Memory is limited for the whole JVM, not per script.',
  'On a standard JDK the languages run in interpreter mode. A GraalVM JDK enables the compiler and is faster.',
  'Sub-millisecond execution is not guaranteed. Starting a context and parsing code takes time; the console shows the real figures for every run.',
  'Ruby is not included. Python and JavaScript are the supported languages.',
];

export default function About() {
  usePageTitle('About');

  return (
    <div className="page">
      <PageHeader
        title="About PolyglotMesh"
        subtitle="A student project that explores running several languages inside one Java application."
      />

      <div className="about">
        <section className="about__block">
          <h2>The problem</h2>
          <p>
            When a Java application needs a Python algorithm or a JavaScript rule, the usual answer is another service: another
            container to deploy, another network call, another thing to keep running. Each call adds latency and each service adds
            operations work.
          </p>
          <p>
            PolyglotMesh tries a different shape. The GraalVM Polyglot API lets the Java process run Python and JavaScript itself,
            so a script is a function call rather than a request. Java and the script can share objects such as a HashMap without
            converting them to JSON first.
          </p>
        </section>

        <section className="about__block">
          <h2>How the pieces fit</h2>
          <ol className="about__layers">
            <li><strong>React workspace.</strong> You write code in Monaco and press Run.</li>
            <li><strong>Execution API.</strong> A reactive Spring WebFlux controller receives the request and moves the blocking work to a separate thread pool.</li>
            <li><strong>Sandbox.</strong> Validation, an execution slot limit, a timeout watchdog and a restricted GraalVM context.</li>
            <li><strong>Polyglot engine.</strong> One executor per language, sharing a single GraalVM engine for reuse.</li>
          </ol>
        </section>

        <section className="about__block">
          <h2>Technology</h2>
          <dl className="about__stack">
            {STACK.map(([label, text]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="about__block">
          <h2>The team</h2>
          <div className="about__team">
            {TEAM.map((member) => (
              <article key={member.name} className="member">
                <div className="member__avatar" aria-hidden="true">{member.name[0]}</div>
                <h3>{member.name}</h3>
                <div className="member__role">{member.role}</div>
                <p>{member.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about__block about__block--warn">
          <h2>Known limits</h2>
          <ul>
            {BOUNDARIES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            More detail is on the <Link to="/security">Security page</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
