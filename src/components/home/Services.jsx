import Reveal from '../common/Reveal';

/**
 * Three export workstreams. Each is labelled as a proposed service with terms to be confirmed.
 */
export default function Services({ t }) {
  return (
    <section className="section services" id="services" data-component="export-services">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">{t.services.eyebrow}</p>
          <h2 className="section-title">{t.services.title}</h2>
          <p className="section-intro">{t.services.intro}</p>
        </Reveal>

        <div className="services__grid">
          {t.services.items.map((item, index) => (
            <Reveal as="article" key={item.title} className="service-col" delay={index * 80}>
              <span className="service-col__index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="service-col__title">{item.title}</h3>
              <p className="service-col__text">{item.text}</p>
              <p className="note-internal">{item.note}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
