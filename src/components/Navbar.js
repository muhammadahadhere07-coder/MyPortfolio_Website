import React, { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const links = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Education", "education"],
  ["Certifications", "certifications"],
  ["Contact", "contact"],
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <nav className="navigation section-wrap" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Muhammad Ahad, home">
          <span className="brand-mark">AH</span>
          <span className="brand-name">Muhammad Ahad</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-menu"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
        <div
          className={`navigation-links${menuOpen ? " navigation-links-open" : ""}`}
          id="primary-menu"
        >
          {links.map(([label, section]) => (
            <a key={section} href={`#${section}`} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a className="navigation-cta" href="mailto:muhammadahadhere07@gmail.com">
            Say hello <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
