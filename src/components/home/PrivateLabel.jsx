import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '../common/Reveal';

/**
 * Private label / OEM editorial split. Imagery is an unbranded still life, marked illustrative.
 */
export default function PrivateLabel({ t }) {
  return (
    <section className="section private-label" id="private-label" data-component="private-label">
      <div className="container">
        <div className="private-label__grid">
          <Reveal className="private-label__copy">
            <p className="eyebrow">{t.privateLabel.eyebrow}</p>
            <h2 className="section-title">{t.privateLabel.title}</h2>
            {t.privateLabel.body.map((paragraph) => (
              <p className="body-lg" key={paragraph.slice(0, 32)}>
                {paragraph}
              </p>
            ))}
            <ul className="private-label__points">
              {t.privateLabel.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <Link to="/rfq/" className="text-link">
              {t.privateLabel.cta}
              <ArrowRight size={16} className="arrow" aria-hidden="true" />
            </Link>
          </Reveal>

          <Reveal as="figure" className="private-label__figure" delay={120}>
            <img
              src={`${import.meta.env.BASE_URL}assets/images/atmosphere/oem_private_label.webp`}
              alt={t.privateLabel.note}
              loading="lazy"
              width="1280"
              height="720"
            />
            <figcaption className="note-internal">{t.privateLabel.note}</figcaption>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

