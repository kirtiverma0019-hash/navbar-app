import { useState } from "react";

const NAV_ITEMS = ["Home", "Features", "Pricing", "About"];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar-header">
      {/* Top Bar */}
      <div className="navbar-container">
        {/* Logo */}
        <a href="#home" onClick={closeMenu} className="navbar-logo">
          BrandLogo
        </a>

        {/* Desktop Nav (>= 1024px) */}
        <nav className="desktop-nav" aria-label="Primary">
          <ul className="desktop-links">
            {NAV_ITEMS.map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`}>{item}</a>
              </li>
            ))}
          </ul>

          <button type="button" className="btn-primary">
            Create Account
          </button>
        </nav>

        {/* Hamburger Button (Tablet & Mobile: < 1024px) */}
        <button
          type="button"
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          className="hamburger-btn"
        >
          <svg
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      {/* Tablet Menu (768px - 1023px: Full-width green bar, horizontal items, X icon) */}
      <div className={`tablet-menu ${menuOpen ? "open" : ""}`}>
        <div className="tablet-menu-inner">
          <ul className="tablet-links">
            {NAV_ITEMS.map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`} onClick={closeMenu}>
                  {item}
                </a>
              </li>
            ))}
          </ul>

          <div className="tablet-actions">
            <button type="button" onClick={closeMenu} className="btn-white-sm">
              Create Account
            </button>

            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="close-icon-btn"
            >
              <svg
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu (< 768px: Full-screen green vertical menu, centered items, CTA at bottom) */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <div className="mobile-menu-top">
          <span className="mobile-logo">BrandLogo</span>
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close mobile menu"
            className="close-icon-btn"
          >
            <svg
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <ul className="mobile-links">
          {NAV_ITEMS.map((item) => (
            <li key={item}>
              <a href={`#${item.toLowerCase()}`} onClick={closeMenu}>
                {item}
              </a>
            </li>
          ))}
        </ul>

        <div className="mobile-menu-bottom">
          <button type="button" onClick={closeMenu} className="btn-white-full">
            Create Account
          </button>
        </div>
      </div>
    </header>
  );
}