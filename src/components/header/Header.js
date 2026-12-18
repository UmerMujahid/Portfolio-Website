import React, { useState } from "react";
import "./Header.css";
import { NavLink, Link } from "react-router-dom";
import SeoHeader from "../seoHeader/SeoHeader";

const LEFT_NAV = [
  { to: "/home", label: "Home" },
  { to: "/education", label: "Education" },
  { to: "/experience", label: "Experience" },
];

const RIGHT_NAV = [
  { to: "/projects", label: "Projects" },
  { to: "/opensource", label: "Open Source" },
  { to: "/resume", label: "Resume" },
  { to: "/contact", label: "Contact" },
];

export default function Header({ isHome = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);

  return (
    <>
      <SeoHeader />
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <div className={`pill-nav-outer ${isHome ? "on-light" : "on-dark"}`}>
        <header className="pill-nav">
          {/* Left links */}
          <nav className="pill-nav-group is-left" aria-label="Primary left">
            {LEFT_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                activeClassName="is-active"
                className="pill-nav-link"
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Center brand mark (matches JCREA pill center badge) */}
          <Link to="/home" className="pill-nav-brand" onClick={close}>
            <span className="pill-brand-badge" aria-hidden="true">
              UM
            </span>
            <span className="pill-brand-text">UMER</span>
          </Link>

          {/* Right links */}
          <nav className="pill-nav-group is-right" aria-label="Primary right">
            {RIGHT_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                activeClassName="is-active"
                className="pill-nav-link"
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Mobile toggle */}
          <button
            type="button"
            className="pill-menu-btn"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {menuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </>
              )}
            </svg>
          </button>
        </header>

        {/* Mobile dropdown */}
        {menuOpen && (
          <nav className="pill-mobile-drawer" aria-label="Mobile navigation">
            {[...LEFT_NAV, ...RIGHT_NAV].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                activeClassName="is-active"
                className="pill-mobile-link"
                onClick={close}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}
      </div>
    </>
  );
}
