import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const linkClass = ({ isActive }) => (isActive ? "active-link" : "");

  return (
    <header className="site-header">
      <nav className="navbar">
        <NavLink to="/" className="brand" onClick={() => setIsOpen(false)}>
          <span className="brand-mark">JM</span>

          <span className="brand-text">
            <strong>Jean J Bertrand Mugabe</strong>
            <small>Information Systems Undergraduate |Full-stack Developer|</small>
          </span>
        </NavLink>

        <div className={`nav-links ${isOpen ? "is-open" : ""}`}>
          <NavLink to="/" className={linkClass} onClick={() => setIsOpen(false)}>
            Home
          </NavLink>

          <NavLink to="/about" className={linkClass} onClick={() => setIsOpen(false)}>
            About
          </NavLink>

          <NavLink to="/projects" className={linkClass} onClick={() => setIsOpen(false)}>
            Projects
          </NavLink>

          <NavLink to="/contact" className={linkClass} onClick={() => setIsOpen(false)}>
            Contact
          </NavLink>
        </div>

        <button
          type="button"
          className="nav-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span />
        </button>
      </nav>
    </header>
  );
}
