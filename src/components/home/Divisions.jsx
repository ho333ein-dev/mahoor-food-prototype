import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DIVISIONS, countByDivision } from '../../data/products';
import { DIVISION_COPY } from '../../data/divisionCopy';
import Reveal from '../common/Reveal';

/**
 * Five editorial division cards: two wide (6 cols) then three (4 cols) on desktop.
 */
export default function Divisions({ t, lang }) {
  const descriptions = DIVISION_COPY[lang];

  return (
    <section className="section divisions" id="divisions" data-component="divisions">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">{t.divisions.eyebrow}</p>
          <h2 className="section-title">{t.divisions.title}</h2>
          <p className="section-intro">{t.divisions.intro}</p>
        </Reveal>

        <div className="divisions__grid">
          {DIVISIONS.map((division, index) => {
            const count = countByDivision(division.slug);
            const href = `/catalog/${division.slug}/`;
            return (
              <Reveal as="article" key={division.slug} className="division-card" delay={(index % 3) * 80}>
                <Link to={href} className="division-card__media" tabIndex={-1} aria-hidden="true">
                  <img src={division.image} alt="" loading="lazy" width="1280" height="720" />
                </Link>
                <div className="division-card__body">
                  <span className="chip chip--family">
                    {lang === 'ar' ? `${count} صنفاً` : `${count} items`}
                  </span>
                  <h3 className="division-card__title">
                    <Link to={href}>{lang === 'ar' ? division.nameAr : division.name}</Link>
                  </h3>
                  <p className="division-card__text">{descriptions[division.slug]}</p>
                  <Link to={href} className="text-link">
                    {t.divisions.view}
                    <ArrowRight size={16} className="arrow" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
