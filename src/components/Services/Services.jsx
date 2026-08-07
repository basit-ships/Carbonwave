import useScrollFade from "../../hooks/useScrollFade";
import styles from "./Services.module.css";

const SERVICES = [
  {
    icon: "📈",
    title: "Carbon Market Advisory",
    description:
      "We help teams navigate carbon credits, portfolio strategy, and procurement decisions with clarity, from offset quality to market timing.",
    image:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1400&q=80",
    highlights: [
      "Market intelligence",
      "Offset quality review",
      "Buying and selling strategy",
    ],
  },
  {
    icon: "🌿",
    title: "Carbon Footprint Assessments",
    description:
      "We build a measured baseline for Scope 1, 2, and 3 emissions so your teams can act with confidence and report with precision.",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1400&q=80",
    highlights: [
      "Operations mapping",
      "Data quality checks",
      "Impact baseline creation",
    ],
  },
  {
    icon: "📋",
    title: "ESG Strategy & Reporting",
    description:
      "We shape a practical ESG narrative and reporting framework that aligns with investor expectations and evolving disclosure requirements.",
    image: "/src/assets/strategy.png",
    highlights: [
      "Materiality reviews",
      "Disclosure alignment",
      "Board-ready storytelling",
    ],
  },
  {
    icon: "🛤️",
    title: "Emissions Reduction Roadmaps",
    description:
      "We turn sustainability goals into phased, budget-aware roadmaps with clear milestones, accountable owners, and measurable outcomes.",
    image:
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1400&q=80",
    highlights: [
      "Priority initiatives",
      "Budget planning",
      "Execution milestones",
    ],
  },
  {
    icon: "🛡️",
    title: "Regulatory Compliance Support",
    description:
      "We keep your organization ahead of changing rules with structured monitoring, documentation support, and audit-ready guidance.",
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1400&q=80",
    highlights: [
      "Monitoring and alerts",
      "Compliance documentation",
      "Audit preparedness",
    ],
  },
];

function ServiceCard({ service, index }) {
  const ref = useScrollFade();
  return (
    <div
      ref={ref}
      className={`fade-in ${styles.card}`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <img
        className={styles.image}
        src={service.image}
        alt={service.title}
        loading="lazy"
      />

      <div className={styles.content}>
        <span className={styles.icon} aria-hidden="true">
          {service.icon}
        </span>
        <h3 className={styles.cardTitle}>{service.title}</h3>
        <p className={styles.cardText}>{service.description}</p>

        <ul className={styles.highlights}>
          {service.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Services() {
  const sectionRef = useScrollFade();
  const headerRef = useScrollFade();

  return (
    <section
      ref={sectionRef}
      id="services"
      className={`fade-in ${styles.services}`}
    >
      <div className="container">
        <div ref={headerRef} className={`fade-in ${styles.header}`}>
          <p className="eyebrow">Our Services</p>
          <h2 className={styles.title}>Five levers, one net-zero pathway</h2>
          <p className={styles.intro}>
            Each engagement starts wherever your organization is today — whether
            that means measuring impact, strengthening reporting, or turning
            climate ambition into a clear operating plan.
          </p>
        </div>

        <div className={styles.grid}>
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
