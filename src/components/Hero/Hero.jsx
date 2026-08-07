import EmissionsCurve from '../EmissionsCurve/EmissionsCurve'
import styles from './Hero.module.css'

// CUSTOMIZE: swap this Unsplash URL for the client's own licensed photography when available
const HERO_IMAGE =
  'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1800&q=80'

// CUSTOMIZE: these are placeholder stats — replace with the firm's real figures
const STATS = [
  { value: '38%', label: 'avg. emissions cut in year one' },
  { value: '120+', label: 'organizations advised' },
  { value: 'Net-Zero', label: 'pathways charted since 2019' },
]

export default function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.split}>
        <div className={styles.copyPane}>
          <div className={`container ${styles.copyInner}`}>
            <p className={`eyebrow ${styles.eyebrow}`}>Sustainability Advisory</p>
            {/* CUSTOMIZE: headline */}
            <h1 className={styles.headline}>
              Charting your path <br />
              to <span className="gradient-text">net-zero</span>
            </h1>
            {/* CUSTOMIZE: subheadline */}
            <p className={styles.subhead}>
              Data-driven carbon strategy for forward-thinking organizations —
              from footprint assessment to a fully reported reduction roadmap.
            </p>
            <div className={styles.ctaRow}>
              <a href="#contact" className={styles.primaryCta}>
                Book a consultation
              </a>
              <a href="#services" className={styles.secondaryCta}>
                See our services ↓
              </a>
            </div>

            <dl className={styles.stats}>
              {STATS.map((stat) => (
                <div key={stat.label} className={styles.stat}>
                  <dt className={styles.statValue}>{stat.value}</dt>
                  <dd className={styles.statLabel}>{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className={styles.imagePane}>
          <img
            src={HERO_IMAGE}
            alt="Wind turbines generating renewable energy at golden hour"
            className={styles.heroImg}
            loading="eager"
          />
          <div className={styles.imageOverlay} />
        </div>
      </div>

      <EmissionsCurve />
    </section>
  )
}
