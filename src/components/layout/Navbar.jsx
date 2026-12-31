import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, Search } from 'lucide-react';
import MobileNav from './MobileNav.jsx';
import './Navbar.css';

// Radio and Stories are the two halves of the site, so they lead the nav
// with equal weight (see .navbar__link--primary).
const NAV_LINKS = [
  { label: 'Radio', to: '/radio', primary: true },
  { label: 'Stories', to: '/stories', primary: true },
  { label: 'Artists', to: '/artists' },
  { label: 'Submit', to: '/submit' },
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
            {NAV_LINKS.map(({ label, to, primary }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    ['navbar__link', primary && 'navbar__link--primary', isActive && 'navbar__link--active']
                      .filter(Boolean)
                      .join(' ')
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          <span className="navbar__divider" aria-hidden="true" />

          <button type="button" className="navbar__icon-button" aria-label="Search">
            <Search size={18} strokeWidth={1.75} />
          </button>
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
