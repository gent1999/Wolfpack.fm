import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu } from 'lucide-react';
import MobileNav from './MobileNav.jsx';
import './Navbar.css';

// Radio and Stories lead; every link has the same weight in the compact nav.
const NAV_LINKS = [
  { label: 'Radio', to: '/radio' },
  { label: 'Stories', to: '/stories' },
  { label: 'Artists', to: '/artists' },
  { label: 'Submit Music', to: '/submit' },
];

function Navbar() {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="site-container navbar__inner">
        <div className="navbar__brand-row">
          <span className="navbar__brand-spacer" aria-hidden="true" />

          <NavLink to="/" className="navbar__logo" aria-label="Wolfpack.fm home">
            <img src="/wolf_favicon.png" alt="" className="navbar__logo-icon" />
            WOLFPACK.FM
          </NavLink>

          <button
            type="button"
            className="navbar__icon-button navbar__menu-button"
            aria-label="Open menu"
            aria-haspopup="true"
            aria-expanded={isMobileNavOpen}
            aria-controls="mobile-nav"
            onClick={() => setIsMobileNavOpen(true)}
          >
            <Menu size={22} strokeWidth={1.75} />
          </button>
        </div>

        <nav className="navbar__nav" aria-label="Primary">
          <ul className="navbar__links">
            {NAV_LINKS.map(({ label, to }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    isActive ? 'navbar__link navbar__link--active' : 'navbar__link'
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

        </nav>
      </div>

      <MobileNav
        id="mobile-nav"
        isOpen={isMobileNavOpen}
        onClose={() => setIsMobileNavOpen(false)}
        links={NAV_LINKS}
      />
    </header>
  );
}

export default Navbar;
