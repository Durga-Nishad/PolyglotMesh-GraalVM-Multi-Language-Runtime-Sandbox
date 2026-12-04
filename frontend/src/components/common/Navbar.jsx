import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo';
import './Navbar.css';

const APP_NAME = import.meta.env.VITE_APP_NAME || 'PolyglotMesh';

const PRIMARY = [
  { to: '/', label: 'Home', end: true },
  { to: '/workspace', label: 'Workspace' },
  { to: '/security', label: 'Security' },
  { to: '/about', label: 'About' },
];

// Pages from later weeks (Dashboard, Scripts, History, ...) will be added here.
const MORE = [];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef(null);
  const location = useLocation();

  // Close menus whenever the page changes.
  useEffect(() => {
    setMenuOpen(false);
    setMoreOpen(false);
  }, [location.pathname]);

  // Close the "More" dropdown on outside click or Escape.
  useEffect(() => {
    if (!moreOpen) return undefined;
    const onClick = (event) => {
      if (moreRef.current && !moreRef.current.contains(event.target)) setMoreOpen(false);
    };
    const onKey = (event) => {
      if (event.key === 'Escape') setMoreOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [moreOpen]);

  const linkClass = ({ isActive }) => `nav__link${isActive ? ' nav__link--active' : ''}`;

  return (
    <header className="nav">
      <div className="nav__inner">
        <Link to="/" className="nav__brand" aria-label={`${APP_NAME} home`}>
          <Logo />
          <span>{APP_NAME}</span>
        </Link>

        <nav className={`nav__links${menuOpen ? ' nav__links--open' : ''}`} aria-label="Main">
          {PRIMARY.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
              {item.label}
            </NavLink>
          ))}

          {/* Desktop dropdown (only shown when there are extra pages) */}
          {MORE.length > 0 && (
          <div className="nav__more" ref={moreRef}>
            <button
              type="button"
              className="nav__link nav__more-btn"
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              onClick={() => setMoreOpen((open) => !open)}
            >
              More
              <span className="nav__caret" aria-hidden="true" />
            </button>
            {moreOpen && (
              <div className="nav__menu" role="menu">
                {MORE.map((item) => (
                  <NavLink key={item.to} to={item.to} className="nav__menu-item" role="menuitem">
                    <strong>{item.label}</strong>
                    <span>{item.hint}</span>
                  </NavLink>
                ))}
              </div>
            )}
          </div>
          )}

          {/* Mobile: the extra links are listed inline */}
          <div className="nav__mobile-more">
            {MORE.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass}>
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>

        <Link to="/workspace" className="btn btn--primary nav__cta">
          Open workspace
        </Link>

        <button
          type="button"
          className="nav__burger"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
