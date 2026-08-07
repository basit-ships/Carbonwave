import { useState, useEffect } from "react";
import logoWhite from "../../assets/logo-white.png";
import logo from "../../assets/logo.png";
import styles from "./Header.module.css";

// CUSTOMIZE: nav labels/anchors if you rename sections in App.jsx
const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Results", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`container ${styles.inner}`}>
        <a
          href="#top"
          className={styles.brand}
          aria-label="CarbonWave Consulting home"
        >
          {/* CUSTOMIZE: swap for a transparent-background logo file to drop this white card */}
          {/* <span className={styles.logoCard}> */}
          <img
            src={scrolled ? logo : logoWhite}
            alt="CarbonWave Consulting logo"
            className={styles.logoImg}
          />
          {/* </span> */}
        </a>

        <nav className={styles.nav} aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={scrolled ? styles.navLinkDark : styles.navLinkLight}
            >
              {link.label}
            </a>
          ))}
          <a href="#contact" className={styles.navCta}>
            Book a consultation
          </a>
        </nav>

        <button
          className={styles.menuButton}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className={scrolled ? styles.menuBarScroll : styles.menuBar} />
          <span className={scrolled ? styles.menuBarScroll : styles.menuBar} />
          <span className={scrolled ? styles.menuBarScroll : styles.menuBar} />
        </button>
      </div>

      {menuOpen && (
        <nav className={styles.mobileNav} aria-label="Mobile">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className={styles.mobileLink}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={handleNavClick}
            className={styles.mobileCta}
          >
            Book a consultation
          </a>
        </nav>
      )}
    </header>
  );
}
