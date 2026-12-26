import InternalChip from '../common/InternalChip';
import Reveal from '../common/Reveal';

/**
 * Documentation register being consolidated. No certificates, badges, seals or numbers are shown.
 */
export default function QualityRegister({ t }) {
  return (
    <section className="quality" id="quality" data-component="quality-register">
      <div className="quality__inner">
        <div className="container">
          <Reveal className="quality__content">
            <span className="gold-rule" aria-hidden="true" />
            <p className="eyebrow eyebrow--dark">{t.quality.eyebrow}</p>
            <h2 className="quality__title">{t.quality.title}</h2>
            <p className="quality__body">{t.quality.body}</p>
            <div className="quality__meta">
              <InternalChip dark label={t.quality.chip} />
              <p className="note-internal note-internal--dark">{t.quality.note}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
