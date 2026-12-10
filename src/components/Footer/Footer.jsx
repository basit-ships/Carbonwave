import styles from "./Footer.module.css";
import logoWhite from "../../assets/logo-white.png";

const YEAR = new Date().getFullYear();

// CUSTOMIZE: page links — "Insights" has no section built yet, so it's a
// placeholder anchor until that page/section exists.
const PAGE_LINKS = [
  { label: "Home", href: "#top" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

// CUSTOMIZE: keep in sync with the cards in Services.jsx
const SERVICE_LINKS = [
  { label: "Carbon Market Advisory", href: "#services" },
  { label: "Footprint Assessments", href: "#services" },
  { label: "ESG Strategy & Reporting", href: "#services" },
  { label: "Reduction Roadmaps", href: "#services" },
  { label: "Compliance Support", href: "#services" },
];

// CUSTOMIZE: contact details + office hours
const CONTACT = {
  website: "www.carbonwaveconsulting.com",
  email: "info@carbonwaveconsulting.com",
  phone: "+233 50 497 9292",
  location: "Accra, Ghana",
  hours: "Mon to Fri, 08:00 to 17:00 GMT",
};

const EMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT.email)}`;

// CUSTOMIZE: social links — point href at the firm's real profiles
const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 8.98h4v12H3v-12zm7 0h3.84v1.64h.05c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.14v6.28h-4v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67h-4v-12z" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "#",
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="15"
        height="15"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M18.9 2H22l-7.6 8.7L23 22h-6.9l-5.4-6.9L4.6 22H1.4l8.1-9.3L1 2h7l4.9 6.3L18.9 2zm-1.2 18h1.9L7.4 4H5.3l12.4 16z" />
      </svg>
    ),
  },
  {
    label: "Email",
    href: EMAIL_COMPOSE_URL,
    icon: (
      <svg
        viewBox="0 0 24 24"
        width="16"
        height="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
        <path d="M3 6l9 7 9-7" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.grid}`}>
        <div className={styles.brandCol}>
          {/* <p className={styles.wordmark}>
            Carbon<span className={styles.wordmarkAccent}>Wave</span>
            <span className={styles.wordmarkSub}>— CONSULTING —</span>
          </p> */}
          <img
            src={logoWhite}
            alt="CarbonWave Consulting logo"
            className={styles.logoImg}
          />
          {/* CUSTOMIZE: one-line firm description */}
          <p className={styles.tagline}>
            Data-driven carbon strategy for forward-thinking organizations.
          </p>
          <div className={styles.socials}>
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className={styles.socialButton}
                aria-label={s.label}
                target={s.label === "Email" ? "_blank" : undefined}
                rel={s.label === "Email" ? "noopener noreferrer" : undefined}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <nav className={styles.linkCol} aria-label="Pages">
          <p className={styles.colHeading}>Pages</p>
          {PAGE_LINKS.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <nav className={styles.linkCol} aria-label="Services">
          <p className={styles.colHeading}>Services</p>
          {SERVICE_LINKS.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className={styles.linkCol}>
          <p className={styles.colHeading}>Contact</p>
          <a
            href={`https://${CONTACT.website}`}
            target="_blank"
            rel="noreferrer"
          >
            {CONTACT.website}
          </a>
          <a
            href={EMAIL_COMPOSE_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            {CONTACT.email}
          </a>
          <a href={`tel:${CONTACT.phone.replace(/\s+/g, "")}`}>
            {CONTACT.phone}
          </a>
          <p className={styles.address}>
            {CONTACT.location}
            <br />
            {CONTACT.hours}
          </p>
        </div>
      </div>

      <div className={`${styles.legalBar}`}>
        <p>&copy; {YEAR} CarbonWave Consulting. All rights reserved.</p>
      </div>
    </footer>
  );
}
