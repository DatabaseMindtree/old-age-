/* eslint-disable @next/next/no-img-element */
import "./nav.css";

export default function Nav() {
  return (
    <header className="nav">
      <div className="nav__inner">
        {/* Logo — left */}
        <a className="nav__logo" href="/" aria-label="Tairua Residential Care — home">
          <img className="nav__logo-img" src="/logo/top-nav.png" alt="Tairua Residential Care" />
        </a>

        {/* Hidden checkbox drives the mobile menu (no JavaScript) */}
        <input type="checkbox" id="nav-toggle" className="nav__checkbox" />

        {/* Links — right */}
        <nav className="nav__menu" aria-label="Main navigation">
          <a className="nav__link" href="/">Home</a>
          <a className="nav__link" href="/about-us">About Us</a>
          <a className="nav__link" href="/moving-in">Moving In</a>
          <a className="nav__link" href="/contact-us">Get in Touch</a>
        </nav>

        {/* Hamburger label toggles the checkbox */}
        <label className="nav__toggle" htmlFor="nav-toggle" aria-label="Toggle menu">
          <span className="nav__toggle-bar" />
          <span className="nav__toggle-bar" />
          <span className="nav__toggle-bar" />
        </label>
      </div>
    </header>
  );
}
