import { useEffect, useState } from 'react';
import { navLinks, site } from '../data/siteContent';
import './Navbar.css';

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [eventsMenuOpen, setEventsMenuOpen] = useState(false);
  const isSubpage = window.location.pathname.replace(/\/+$/, '') !== '';
  const showEventsMenu = eventsMenuOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    setEventsMenuOpen(false);
  };

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      {/* Main navigation */}
      <div className="nav__main">
        <a
          href={isSubpage ? '/#home' : '#home'}
          className="nav__brand"
          onClick={closeMenu}
          aria-label={`${site.fullName} home`}
        >
          <span className="nav__mark">
            <img src="/image/web_logo.png" alt="" />
          </span>

          <span>
            <strong className="nav__brand-name">
              <span>Climate Collective Pune Environmental</span>{' '}
              <span className="nav__brand-foundation">Foundation</span>
            </strong>
          </span>
        </a>

        {/* Navigation links */}
        <nav
          id="primary-navigation"
          className={`nav__links ${open ? 'is-open' : ''}`}
          aria-label="Primary"
        >
          {navLinks.map((link) =>
            link.label === 'Events' ? (
              <div
                key={link.href}
                className={`nav__dropdown${showEventsMenu ? ' is-open' : ''}`}
                onMouseEnter={() => setEventsMenuOpen(true)}
                onMouseLeave={(event) => {
                  if (!event.currentTarget.contains(document.activeElement)) {
                    setEventsMenuOpen(false);
                  }
                }}
                onFocus={() => {
                  if (!open) setEventsMenuOpen(true);
                }}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setEventsMenuOpen(false);
                  }
                }}
              >
                <button
                  type="button"
                  className="nav__dropdown-trigger"
                  aria-expanded={showEventsMenu}
                  aria-haspopup="true"
                  aria-controls="events-menu"
                  onClick={() => {
                    if (open) setEventsMenuOpen(true);
                  }}
                >
                  Events
                  <span className="nav__dropdown-caret" aria-hidden="true" />
                </button>
                <div id="events-menu" className="nav__dropdown-menu">
                  <a href={link.href} onClick={closeMenu}>
                    Events
                  </a>
                  <a
                    href="/newsletter"
                    onClick={closeMenu}
                  >
                    Newsletter
                  </a>
                </div>
              </div>
            ) : (
              <a
                key={link.href}
                href={
                  isSubpage && link.href.startsWith('#')
                    ? `/${link.href}`
                    : link.href
                }
                onClick={closeMenu}
              >
                {link.label}
              </a>
            )
          )}

          {/* Buttons visible in the mobile menu */}
          <div className="nav__mobile-actions">
            <a
              className="btn btn--ghost"
              href="/contact"
              onClick={closeMenu}
            >
              Join / Volunteer
            </a>

            <a
              className="btn btn--primary"
              href="/contact"
              onClick={closeMenu}
            >
              Support Work
            </a>
          </div>
        </nav>

        {/* Desktop action buttons */}
        <div className="nav__actions">
          <a
            className="btn btn--ghost"
            href="/contact"
          >
            Join / Volunteer
          </a>

          <a
            className="btn btn--primary"
            href="/contact"
          >
            Support Work
          </a>
        </div>

        {/* Mobile hamburger button */}
        <button
          type="button"
          className={`nav__toggle ${open ? 'is-open' : ''}`}
          aria-expanded={open}
          aria-controls="primary-navigation"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => {
            const nextOpen = !open;
            setOpen(nextOpen);
            if (!nextOpen) setEventsMenuOpen(false);
          }}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

export default Navbar;