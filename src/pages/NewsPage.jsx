const NEWS_ITEMS = [
  "Nifty rises amid global cues",
  "Reliance shares gain momentum",
  "IT stocks recover on improved guidance outlook",
  "Banking sector leads broader market rally",
  "Midcap indices close higher in volatile trade",
  "Energy counters remain in focus after policy updates"
];

function NewsPage() {
  return (
    <section className="page">
      <h2>Market News</h2>
      <div className="news-grid">
        {NEWS_ITEMS.map((item) => (
          <article key={item} className="news-card">
            <h3>{item}</h3>
            <p className="subtle">Static update</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default NewsPage;
