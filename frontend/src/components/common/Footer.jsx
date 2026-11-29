import { Link } from 'react-router-dom';
import Logo from './Logo';
import './Footer.css';

const APP_NAME = import.meta.env.VITE_APP_NAME || 'PolyglotMesh';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <div className="footer__logo">
            <Logo size={24} />
            <span>{APP_NAME}</span>
          </div>
          <p>
            Python and JavaScript running inside one Java process with the GraalVM Polyglot API. Built by a
            four-person student team.
          </p>
        </div>

        <nav className="footer__col" aria-label="Product">
          <h3>Product</h3>
          <Link to="/workspace">Workspace</Link>
        </nav>

        <nav className="footer__col" aria-label="Learn">
          <h3>Learn</h3>
          <Link to="/security">Security</Link>
          <Link to="/about">About</Link>
        </nav>
      </div>
      <div className="footer__bottom">
        <span>{new Date().getFullYear()} {APP_NAME}. Educational project.</span>
        <span>Context restrictions are not an operating-system security boundary. See the Security page.</span>
      </div>
    </footer>
  );
}
