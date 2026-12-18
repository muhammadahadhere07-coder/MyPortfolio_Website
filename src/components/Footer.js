import React from "react";
import { FiArrowUpRight } from "react-icons/fi";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-wrap footer-content">
        <a className="footer-brand" href="#home">
          <span className="brand-mark">AH</span>
          <span>Muhammad Ahad</span>
        </a>
        <p>Computer Science undergraduate · Karachi, Pakistan</p>
        <a className="footer-top-link" href="#home">
          Back to top <FiArrowUpRight aria-hidden="true" />
        </a>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Muhammad Ahad</span>
          <span>Designed with care.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
