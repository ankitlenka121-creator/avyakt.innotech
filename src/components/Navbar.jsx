import { useState } from 'react';
import BrandLogo from './BrandLogo';
import { NAV_LINKS } from '../data/clubData';

function Navbar({ activeSection, onOpenJoin, canInstall, onInstall }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar__brand-zone">
        <BrandLogo variant="light" />
      </div>

      <div className="navbar__nav-zone">
        <nav className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`} aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`navbar__link ${activeSection === link.id ? 'navbar__link--active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          {canInstall && (
            <button
              type="button"
              className="navbar__install-mobile"
              onClick={() => {
                setMenuOpen(false);
                onInstall();
              }}
            >
              Install App ↓
            </button>
          )}
        </nav>

        <div className="navbar__actions">
          <div className="navbar__diagonal-accent" aria-hidden="true" />
          {canInstall && (
            <button type="button" className="navbar__install-btn" onClick={onInstall}>
              Install App
            </button>
          )}
          <button type="button" className="navbar__cta" onClick={onOpenJoin}>
            Join the Club <span aria-hidden="true">→</span>
          </button>
          <button
            type="button"
            className="navbar__toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
