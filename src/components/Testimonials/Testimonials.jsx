import { useRef, useState } from "react";
import useScrollFade from "../../hooks/useScrollFade";
import styles from "./Testimonials.module.css";

// CUSTOMIZE: replace with real client quotes, names, titles, companies, and photos
const TESTIMONIALS = [
  {
    quote:
      "CarbonWave turned a vague net-zero pledge into a roadmap our board could actually approve — with milestones, budgets, and owners attached.",
    name: "A. Mensah",
    title: "VP Operations, regional manufacturing group",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
  },
  {
    quote:
      "Their footprint assessment found Scope 3 sources we hadn't even considered. The reporting package alone was worth the engagement.",
    name: "S. Boateng",
    title: "Head of Sustainability, logistics firm",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
  },
  {
    quote:
      "We went into a regulatory audit fully prepared for the first time, thanks to the documentation CarbonWave helped us build.",
    name: "R. Owusu",
    title: "CFO, energy services company",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
  },
];

// CUSTOMIZE: swap for real case-study figures
const RESULTS = [
  { value: "38%", label: "Average emissions reduction in year one" },
  { value: "6 mo.", label: "Typical time to a board-ready roadmap" },
  { value: "100%", label: "Clients audit-ready on first regulatory review" },
];

export default function Testimonials() {
  const headerRef = useScrollFade();
  const resultsRef = useScrollFade();
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToIndex = (index) => {
    const normalizedIndex = (index + TESTIMONIALS.length) % TESTIMONIALS.length;
    const cards = trackRef.current?.querySelectorAll(`.${styles.card}`);

    if (cards && cards[normalizedIndex]) {
      cards[normalizedIndex].scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }

    setActiveIndex(normalizedIndex);
  };

  const handlePrev = () => scrollToIndex(activeIndex - 1);
  const handleNext = () => scrollToIndex(activeIndex + 1);

  return (
    <section id="testimonials" className={styles.section}>
      <div className="container">
        <div ref={headerRef} className={`fade-in ${styles.header}`}>
          <p className="eyebrow">Results</p>
          <h2 className={styles.title}>
            What the curve looks like in practice
          </h2>
        </div>

        <div className={styles.carousel}>
          <div className={styles.carouselHeader}>
            <button
              type="button"
              className={styles.navButton}
              onClick={handlePrev}
              aria-label="Show previous testimonial"
            >
              ←
            </button>
            <span className={styles.carouselStatus}>
              {activeIndex + 1}/{TESTIMONIALS.length}
            </span>
            <button
              type="button"
              className={styles.navButton}
              onClick={handleNext}
              aria-label="Show next testimonial"
            >
              →
            </button>
          </div>

          <div
            ref={trackRef}
            className={styles.viewport}
            aria-label="Customer testimonials"
          >
            <div className={styles.track}>
              {TESTIMONIALS.map((item, index) => (
                <article key={item.name} className={styles.card}>
                  <img
                    src={item.image}
                    alt={`${item.name} portrait`}
                    className={styles.avatar}
                  />
                  <div className={styles.content}>
                    <p className={styles.quote}>&ldquo;{item.quote}&rdquo;</p>
                    <footer className={styles.attribution}>
                      <span className={styles.name}>{item.name}</span>
                      <span className={styles.title}>{item.title}</span>
                    </footer>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className={styles.dots}>
            {TESTIMONIALS.map((item, index) => (
              <button
                key={item.name}
                type="button"
                className={`${styles.dot} ${index === activeIndex ? styles.dotActive : styles.dotInactive}`}
                onClick={() => scrollToIndex(index)}
                aria-label={`Show testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div ref={resultsRef} className={`fade-in ${styles.resultsStrip}`}>
          {RESULTS.map((r) => (
            <div key={r.label} className={styles.resultItem}>
              <span className={styles.resultValue}>{r.value}</span>
              <span className={styles.resultLabel}>{r.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
