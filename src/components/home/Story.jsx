import Reveal from '../common/Reveal';

/**
 * Company story: Shahrekord, Chaharmahal and Bakhtiari — "the roof of Iran". No founding year,
 * no capacity, no markets, no client names.
 */
export default function Story({ t }) {
  return (
    <section className="section story" id="story" data-component="company-story">
      <div className="container">
        <div className="story__grid">
          <Reveal className="story__copy">
            <p className="eyebrow">{t.story.eyebrow}</p>
            <h2 className="section-title">{t.story.title}</h2>
            {t.story.body.map((paragraph) => (
              <p className="body-lg" key={paragraph.slice(0, 32)}>
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal as="aside" className="story__aside" delay={120} aria-label={t.story.listTitle}>
            <h3 className="story__list-title">{t.story.listTitle}</h3>
            <ul className="story__list">
              {t.story.list.map((entry) => (
                <li key={entry.label}>
                  <span className="story__list-label">{entry.label}</span>
                  <span className="story__list-text">{entry.text}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
