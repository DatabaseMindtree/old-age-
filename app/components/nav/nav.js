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

          {/* Our Care — pure-CSS dropdown (hover / focus on desktop) */}
          <div className="nav__item nav__item--has-menu">
            <span className="nav__link nav__link--parent">
              Our Care
              <span className="nav__caret" aria-hidden="true" />
            </span>
            <div className="nav__submenu">
              <a className="nav__sublink" href="/rest-home-care">Rest Home Care</a>
              <a className="nav__sublink" href="/hospital-care">Hospital Care</a>
              <a className="nav__sublink" href="/moving-in">Moving In</a>
            </div>
          </div>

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
