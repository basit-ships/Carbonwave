import { useEffect, useState } from "react";
import styles from "./News.module.css";
import useScrollFade from "../../hooks/useScrollFade";
import EmissionsCurve from "../EmissionsCurve/EmissionsCurve";

export default function News() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const feedUrl = encodeURIComponent(
      "https://rss.nytimes.com/services/xml/rss/nyt/Climate.xml",
    );
    const url = `https://api.rss2json.com/v1/api.json?rss_url=${feedUrl}`;

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load industry news.");
        return res.json();
      })
      .then((data) => {
        const items = data.items?.slice(0, 6).map((item, index) => {
          const fullText = item.description?.replace(/<[^>]+>/g, "") || "";
          const summary = fullText.slice(0, 180).trim() || item.title;
          const words = fullText.split(/\s+/).filter(Boolean).length || 300;
          const readTime = Math.max(3, Math.ceil(words / 200));
          const badge =
            (item.categories && item.categories[0]) ||
            data.feed?.title ||
            "Article";

          return {
            id: item.guid || item.link || String(index),
            title: item.title,
            summary,
            url: item.link,
            publishedAt: item.pubDate,
            source: data.feed?.title || "Industry news",
            image:
              item.thumbnail ||
              (item.enclosure && (item.enclosure.link || item.enclosure.url)) ||
              null,
            readTime,
            badge,
          };
        });

        if (!items || items.length === 0) {
          throw new Error("No articles found.");
        }

        setArticles(items);
      })
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, []);

  const visibleArticles = showAll ? articles : articles.slice(0, 3);

  const ArticleCard = ({ article }) => {
    const ref = useScrollFade(0.12);
    return (
      <article ref={ref} className={`fade-in ${styles.card}`}>
        <div className={styles.metaRow}>
          <span className={styles.badge}>{article.badge}</span>
          <div className={styles.metaRight}>
            <span className={styles.metaDate}>
              {new Date(article.publishedAt).toLocaleDateString()}
            </span>
            <span className={styles.metaTime}>{article.readTime} min</span>
          </div>
        </div>
        {article.image && (
          <img
            src={article.image}
            alt={article.title}
            className={styles.cardImage}
          />
        )}
        <h3 className={styles.cardTitle}>{article.title}</h3>
        <p className={styles.cardDescription}>{article.summary}</p>
        <div className={styles.cardFooter}>
          <span className={styles.cardDate}>
            {new Date(article.publishedAt).toLocaleDateString()}
          </span>
          <a
            href={article.url}
            className={styles.cardLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            Read article
          </a>
        </div>
      </article>
    );
  };

  return (
    <section id="news" className={styles.news}>
      <EmissionsCurve />
      <div className="container">
        <div className={styles.header}>
          <p className={styles.label}>Industry News</p>
          <h2 className={styles.title}>
            News and insights for energy transition leaders
          </h2>
        </div>

        {loading ? (
          <p className={styles.status}>Loading latest headlines...</p>
        ) : error ? (
          <p className={styles.status}>Unable to load news. {error}</p>
        ) : (
          <>
            <div className={styles.grid}>
              {visibleArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>

            {articles.length > 3 && (
              <div className={styles.actions}>
                <button
                  className={styles.moreButton}
                  onClick={() => setShowAll((visible) => !visible)}
                >
                  {showAll ? "Show fewer articles" : "See more articles"}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
