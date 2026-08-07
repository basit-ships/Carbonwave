import useScrollFade from "../../hooks/useScrollFade";
import EmissionsCurve from "../EmissionsCurve/EmissionsCurve";
import styles from "./About.module.css";

// CUSTOMIZE: swap for the client's own licensed photography when available
const ABOUT_IMAGE_PRIMARY = "/src/assets/solar-panels.avif";
const ABOUT_IMAGE_SECONDARY = "/src/assets/consulting.png";

// CUSTOMIZE: firm credentials / differentiators
const CREDENTIALS = [
  { stat: "2026", label: "Founded" },
  { stat: "14", label: "Sector specialists on staff" },
  { stat: "1", label: "Countries with active mandates" },
];

export default function About() {
  const textRef = useScrollFade();
  const imgRef = useScrollFade();

  return (
    <section id="about" className={styles.about}>
      <EmissionsCurve />
      <div className={`container ${styles.grid}`}>
        <div ref={imgRef} className={`fade-in ${styles.imageCluster}`}>
          <img
            src={ABOUT_IMAGE_PRIMARY}
            alt="Solar panel installation in a green field"
            className={styles.imgPrimary}
            loading="lazy"
          />
          <img
            src={ABOUT_IMAGE_SECONDARY}
            alt="CarbonWave advisors reviewing a client's emissions data"
            className={styles.imgSecondary}
            loading="lazy"
          />
        </div>

        <div ref={textRef} className={`fade-in ${styles.copy}`}>
          <p className="eyebrow">About the Firm</p>
          {/* CUSTOMIZE: firm story */}
          <h2 className={styles.title}>
            Built for organizations that treat carbon as a strategy, not a
            checkbox
          </h2>
          <p className={styles.paragraph}>
            CarbonWave Consulting partners with forward-thinking companies to
            turn sustainability commitments into measurable, reported progress.
            We combine rigorous emissions accounting with practical reduction
            planning — so your net-zero target is a roadmap, not just a pledge.
          </p>
          <p className={styles.paragraph}>
            Our advisors have sat on both sides of the table: inside corporate
            sustainability teams and inside the carbon markets themselves. That
            gives every recommendation a grounding in what actually moves a
            footprint, and what regulators and investors actually want to see.
          </p>

          <div className={styles.credentials}>
            {CREDENTIALS.map((c) => (
              <div key={c.label} className={styles.credential}>
                <span className={styles.credStat}>{c.stat}</span>
                <span className={styles.credLabel}>{c.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
