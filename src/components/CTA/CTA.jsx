import useScrollFade from "../../hooks/useScrollFade";
import EmissionsCurve from "../EmissionsCurve/EmissionsCurve";
import ContactForm from "../ContactForm/ContactForm";
import styles from "./CTA.module.css";

// CUSTOMIZE: contact details
const CONTACT = {
  email: "info@carbonwaveconsulting.com",
  phone: "+233 50 497 9292",
  website: "www.carbonwaveconsulting.com",
};

const EMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT.email)}`;

export default function CTA() {
  const copyRef = useScrollFade();
  const formRef = useScrollFade();

  return (
    <section id="contact" className={styles.cta}>
      <EmissionsCurve flip />
      <div className={`container ${styles.grid}`}>
        <div ref={copyRef} className={`fade-in ${styles.copy}`}>
          <p className="eyebrow" style={{ color: "var(--green-300)" }}>
            Get in Touch
          </p>
          <h2 className={styles.title}>
            Ready to chart your organization's path?
          </h2>
          <p className={styles.subtitle}>
            Tell us where you're starting from — we'll come back with what a
            first engagement could look like.
          </p>

          <ul className={styles.contactList}>
            <li>
              <span aria-hidden="true">✉</span>
              <a
                href={EMAIL_COMPOSE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                {CONTACT.email}
              </a>
            </li>
            <li>
              <span aria-hidden="true">☎</span>
              <a href={`tel:${CONTACT.phone.replace(/\s+/g, "")}`}>
                {CONTACT.phone}
              </a>
            </li>
            <li>
              <span aria-hidden="true">🌐</span>
              <a
                href={`https://${CONTACT.website}`}
                target="_blank"
                rel="noreferrer"
              >
                {CONTACT.website}
              </a>
            </li>
          </ul>
        </div>

        <div ref={formRef} className={`fade-in ${styles.formWrap}`}>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
