import { Link } from 'react-router-dom';

/**
 * Full-viewport cinematic hero: real food still life (AI concept) under a navy scrim,
 * text anchored to the inline-start and weighted to the lower third.
 */
export default function Hero({ t }) {
  return (
    <section className="hero" data-component="hero">
      <picture className="hero__media">
        <source media="(max-width: 767px)" srcSet={`${import.meta.env.BASE_URL}assets/images/atmosphere/hero_mobile.webp`} />
        <img
          src={`${import.meta.env.BASE_URL}assets/images/atmosphere/hero_desktop.webp`}
          alt={t.hero.alt}
          width="1920"
          height="1088"
        />
      </picture>
      <div className="hero__scrim" aria-hidden="true" />
      <div className="hero__grain" aria-hidden="true" />

      <div className="container hero__content">
        <p className="eyebrow eyebrow--dark hero__eyebrow">{t.hero.eyebrow}</p>
        <h1 className="hero__title">{t.hero.title}</h1>
        <p className="hero__sub">{t.hero.sub}</p>
        <div className="hero__actions">
          <Link to="/rfq/" className="btn btn--primary">
            {t.hero.cta1}
          </Link>
          <Link to="/catalog/" className="btn btn--outline-light">
            {t.hero.cta2}
          </Link>
        </div>
      </div>
    </section>
  );
}

