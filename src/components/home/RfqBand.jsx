import { Link } from 'react-router-dom';
import Reveal from '../common/Reveal';

/**
 * Navy closing band: gold rule, headline, one line, primary and secondary CTA.
 */
export default function RfqBand({ t }) {
  return (
    <section className="rfq-band" id="rfq" data-component="rfq-band">
      <div className="container">
        <Reveal className="rfq-band__inner">
          <span className="gold-rule" aria-hidden="true" />
          <p className="eyebrow eyebrow--dark">{t.rfqBand.eyebrow}</p>
          <h2 className="rfq-band__title">{t.rfqBand.title}</h2>
          <p className="rfq-band__text">{t.rfqBand.body}</p>
          <div className="rfq-band__actions">
            <Link to="/rfq/" className="btn btn--primary">
              {t.rfqBand.cta}
            </Link>
            <Link to="/rfq/" className="btn btn--outline-light">
              {t.rfqBand.cta2}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
