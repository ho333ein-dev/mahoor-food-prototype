import { Link } from 'react-router-dom';
import Reveal from '../components/common/Reveal';
import ZagrosContours from '../components/common/ZagrosContours';
import ProductCard from '../components/product/ProductCard';
import { Arrow, ArrowUp } from '../components/common/Arrow';
import { useLocale } from '../lib/locale';
import { asset, useSeo, organizationSchema, truncate } from '../lib/site';
import { HOME } from '../data/home';
import { PAGES } from '../data/pages';
import { DIVISIONS, PRODUCTS, productBySlug, countByDivision } from '../data/products';

const FEATURED = [
  'beluga-caviar-red-caviar',
  'salmon',
  'vannamei-shrimp',
  'mamai-almonds',
  'honey',
  'tomato-paste',
  'pomegranate-paste',
  'orange-juice',
];

export default function HomePage() {
  const { lang, isAr, href, t } = useLocale();
  const c = HOME[lang];

  useSeo({
    lang,
    title: isAr
      ? 'ماهور فود — تجارة وتصدير الأغذية الإيرانية'
      : 'Mahoor Food — Iranian food trading & export from the roof of Iran',
    description: truncate(c.hero.sub, 158),
    path: isAr ? '/ar/' : '/',
    jsonLd: organizationSchema(lang),
  });

  const featured = FEATURED.map((s) => productBySlug(s)).filter(Boolean);
  const qualityDocs = PAGES.quality[lang].documents;
  const textCols = PAGES.catalogues[lang].items;

  return (
    <>
      {/* 1 — Hero */}
      <section className="hero" data-component="hero">
        <div className="hero__bg" aria-hidden="true">
          <picture>
            <source media="(max-width: 767px)" srcSet={asset('/assets/images/scenes/scene-caviar-m.webp')} />
            <img
              src={asset('/assets/images/scenes/scene-caviar.webp')}
              alt=""
              width="1920"
              height="1080"
              fetchpriority="high"
            />
          </picture>
        </div>
        <div className="hero__film" aria-hidden="true">
          <span className="hero__film-frame hero__film-frame--saffron" />
          <span className="hero__film-frame hero__film-frame--orchard" />
          <span className="hero__film-frame hero__film-frame--fish" />
        </div>
        <div className="hero__scrim" aria-hidden="true" />
        <div className="hero__glow" aria-hidden="true" />
        <div className="hero__grain" aria-hidden="true" />
        <ZagrosContours />

        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="kicker kicker--dark">{isAr ? 'من أصل إيران · إلى أسواق العالم' : 'ORIGIN · SELECTION · PARTNERSHIP'}</p>
            <h1 className="hero__title hero__title--v24">
              {isAr ? 'ثراء إيران،' : "Iran's richness,"}
              <em>{isAr ? 'إلى أسواق العالم.' : 'made ready for the world.'}</em>
            </h1>
            <p className="hero__sub hero__sub--v24">
              {isAr ? 'منتجات غذائية مختارة للمشترين الدوليين وشراكات الأعمال طويلة الأمد.' : 'A considered portfolio of food products for international buyers and long-term business partnerships.'}
            </p>
            <div className="hero__actions">
              <Link to={href('/rfq/')} className="btn btn--gold">
                {c.hero.cta1}
                <Arrow size={16} />
              </Link>
              <Link to={href('/catalog/')} className="btn btn--outline-light">
                {c.hero.cta2}
              </Link>
            </div>
            <div className="hero__meta">
              <span>5 {t('home.stat.divisions')}</span>
              <span>{PRODUCTS.length} {t('home.stat.products')}</span>
              <span>9 {t('home.stat.families')}</span>
              <span>{t('home.stat.origin')}</span>
            </div>
          </div>
        </div>

        <div className="hero__seal" aria-hidden="true">
          <span>{c.hero.sealTop}</span>
          <b>63</b>
          <em>{c.hero.sealMid}</em>
          <span>{c.hero.sealBottom}</span>
        </div>
        <p className="hero__scroll" aria-hidden="true">
          {c.hero.scroll}
        </p>
      </section>

      {/* 2 — Ribbon */}
      <div className="ribbon" aria-hidden="true">
        <div className="ribbon__track">
          {[0, 1].map((g) => (
            <div className="ribbon__group" key={g}>
              {c.ribbon.map((item) => (
                <span className="ribbon__item" key={`${g}-${item}`}>
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3 — Brand positioning / intro */}
      <section className="section" data-component="intro">
        <div className="container intro__grid">
          <Reveal>
            <p className="kicker">{c.intro.eyebrow}</p>
            <h2 className="h-display intro__title">{c.intro.title}</h2>
            <p className="lead intro__lead">{c.intro.lead}</p>
          </Reveal>
          <Reveal delay={90} className="intro__body">
            <div className="prose">
              <p>{c.intro.body}</p>
            </div>
            <div className="pillars">
              {c.intro.pillars.map((p) => (
                <div className="pillar" key={p.k}>
                  <span className="pillar__k">{p.k}</span>
                  <div>
                    <h3 className="pillar__t">{p.t}</h3>
                    <p className="pillar__d">{p.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4 — Divisions */}
      <section className="section section--parchment" data-component="divisions" id="divisions">
        <div className="container">
          <div className="section-head">
            <div className="section-head__copy">
              <p className="kicker">{c.divisions.eyebrow}</p>
              <h2 className="h2">{c.divisions.title}</h2>
              <p className="lead">{c.divisions.lead}</p>
            </div>
            <Link to={href('/catalog/')} className="tlink section-head__link">
              {c.featured.all} <Arrow size={15} />
            </Link>
          </div>

          <div className="drows">
            {DIVISIONS.map((d, i) => (
              <Reveal as="article" className="drow" key={d.slug} data-mood={d.mood} delay={i === 0 ? 0 : 40}>
                <Link to={href(`/catalog/${d.slug}/`)} className="drow__media" tabIndex={-1} aria-hidden="true">
                  <img src={asset(d.image)} alt="" loading="lazy" decoding="async" width="1280" height="720" />
                  <span className="drow__ordinal">{d.ordinal}</span>
                </Link>
                <div className="drow__body">
                  <p className={`kicker${i % 2 === 0 ? ' kicker--dark' : ''}`}>
                    {t('division.eyebrow', { n: d.ordinal })}
                  </p>
                  <h3 className="drow__title">
                    <Link to={href(`/catalog/${d.slug}/`)}>{isAr ? d.nameAr : d.name}</Link>
                  </h3>
                  <p className="drow__text">{isAr ? d.introAr : d.intro}</p>
                  <ul className="drow__families">
                    {(isAr ? d.familiesAr : d.families).map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <div className="drow__foot">
                    <span className="drow__count">
                      {countByDivision(d.slug)} {t('common.products')}
                    </span>
                    <Link to={href(`/catalog/${d.slug}/`)} className={`tlink${i % 2 === 0 ? ' tlink--light' : ''}`}>
                      {t('cta.viewDivision')} <Arrow size={15} />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5 — Featured collection (bento) */}
      <section className="section" data-component="featured">
        <div className="container">
          <div className="section-head">
            <div className="section-head__copy">
              <p className="kicker">{c.featured.eyebrow}</p>
              <h2 className="h2">{c.featured.title}</h2>
              <p className="lead">{c.featured.lead}</p>
            </div>
            <Link to={href('/catalog/')} className="tlink section-head__link">
              {c.featured.all} <Arrow size={15} />
            </Link>
          </div>

          <div className="bento">
            {featured.map((p, i) => (
              <Reveal key={p.slug} delay={Math.min(i * 40, 160)}>
                <ProductCard product={p} />
              </Reveal>
            ))}
            <Link to={href('/catalog/')} className="bento__more">
              <b>{PRODUCTS.length}</b>
              <span>
                {c.featured.all} <Arrow size={15} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 6 — Capabilities */}
      <section
        className="section section--navy section--texture"
        data-component="capabilities"
        style={{ '--texture': `url(${asset('/assets/images/editorial/texture-slate.webp')})` }}
      >
        <div className="container">
          <div className="section-head">
            <div className="section-head__copy">
              <p className="kicker kicker--dark">{c.capabilities.eyebrow}</p>
              <h2 className="h2">{c.capabilities.title}</h2>
              <p className="lead">{c.capabilities.lead}</p>
            </div>
            <Link to={href('/services/')} className="tlink tlink--light section-head__link">
              {t('nav.services')} <Arrow size={15} />
            </Link>
          </div>

          <div className="cap__grid">
            {c.capabilities.items.map((item, i) => (
              <Reveal className="cap__item" key={item.n} delay={i * 50}>
                <span className="cap__n">{item.n}</span>
                <div>
                  <h3 className="cap__t">{item.t}</h3>
                  <p className="cap__d">{item.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="cap__note">{c.capabilities.note}</p>
        </div>
      </section>

      {/* 7 — Quality */}
      <section className="section" data-component="quality">
        <div className="container quality2__grid">
          <Reveal className="quality2__copy">
            <p className="kicker">{c.quality.eyebrow}</p>
            <h2 className="h2">{c.quality.title}</h2>
            <p className="lead">{c.quality.body}</p>
            <ul className="ticklist">
              {c.quality.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <Link to={href('/quality/')} className="btn btn--navy">
              {c.quality.cta}
              <Arrow size={15} />
            </Link>
          </Reveal>

          <Reveal delay={100} className="doc-panel">
            <div className="doc-panel__head">
              <span>{PAGES.quality[lang].documentsTitle}</span>
              <span>PDF</span>
            </div>
            <ul>
              {qualityDocs.map((d, i) => (
                <li key={d.t}>
                  <span className="n">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <b>{d.t}</b>
                    <p>{d.d}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link to={href('/quality/')} className="tlink tlink--light">
              {c.quality.cta} <Arrow size={15} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 8 — Private label */}
      <section className="section section--parchment" data-component="private-label">
        <div className="container pl__grid">
          <Reveal as="figure" className="pl__figure">
            <img
              src={asset('/assets/images/editorial/oem-private-label.webp')}
              alt={c.privateLabel.caption}
              loading="lazy"
              decoding="async"
              width="1280"
              height="720"
            />
            <figcaption>{c.privateLabel.caption}</figcaption>
          </Reveal>
          <Reveal delay={80} className="pl__copy">
            <p className="kicker">{c.privateLabel.eyebrow}</p>
            <h2 className="h2">{c.privateLabel.title}</h2>
            <p className="lead">{c.privateLabel.body}</p>
            <ul className="pl__points">
              {c.privateLabel.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <Link to={href('/private-label/')} className="btn btn--navy">
              {c.privateLabel.cta}
              <Arrow size={15} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 9 — Origin story */}
      <section
        className="section section--navy section--texture"
        data-component="origin"
        style={{ '--texture': `url(${asset('/assets/images/editorial/texture-slate.webp')})` }}
      >
        <div className="container origin__grid">
          <Reveal className="origin__copy">
            <p className="kicker kicker--dark">{c.origin.eyebrow}</p>
            <h2 className="h-display origin__title">{c.origin.title}</h2>
            <p>{c.origin.body1}</p>
            <p>{c.origin.body2}</p>
            <Link to={href('/about/')} className="btn btn--outline-light">
              {c.origin.cta}
              <Arrow size={15} />
            </Link>
          </Reveal>
          <Reveal delay={100} className="origin__facts">
            {c.origin.facts.map((f) => (
              <div className="origin__fact" key={f.l}>
                <b>{f.v}</b>
                <span>{f.l}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 10 — Catalogues */}
      <section className="section" data-component="catalogues">
        <div className="container">
          <div className="section-head">
            <div className="section-head__copy">
              <p className="kicker">{c.catalogues.eyebrow}</p>
              <h2 className="h2">{c.catalogues.title}</h2>
              <p className="lead">{c.catalogues.lead}</p>
            </div>
            <Link to={href('/catalogues/')} className="tlink section-head__link">
              {c.catalogues.cta} <Arrow size={15} />
            </Link>
          </div>

          <div className="catband__grid">
            {textCols.map((item, i) => (
              <Reveal key={item.id} delay={i * 80}>
                <a
                  className="catcard"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.name} — ${t('cta.viewCatalogue')}`}
                >
                  <span className="catcard__cover">
                    <img src={asset(item.cover)} alt={item.alt} loading="lazy" decoding="async" width="905" height="1280" />
                  </span>
                  <span className="catcard__body">
                    <span className="catcard__meta">
                      {isAr ? 'كتالوج' : 'Catalogue'} {item.id}
                    </span>
                    <span className="catcard__name">{item.name}</span>
                    <span className="catcard__sub">{item.sub}</span>
                    <span className="catcard__desc">{item.desc}</span>
                    <span className="catcard__foot">
                      <span className="tlink">
                        {t('cta.viewCatalogue')} <ArrowUp size={14} />
                      </span>
                      <span className="catcard__pages">{item.meta}</span>
                    </span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 11 — RFQ band */}
      <section className="section section--navy" data-component="rfq-band">
        <div className="container rfqband__grid">
          <Reveal>
            <p className="kicker kicker--dark">{c.rfq.eyebrow}</p>
            <h2 className="h-display rfqband__title">{c.rfq.title}</h2>
            <p className="rfqband__text">{c.rfq.text}</p>
            <div className="rfqband__actions">
              <Link to={href('/rfq/')} className="btn btn--gold">
                {c.rfq.cta1}
                <Arrow size={16} />
              </Link>
              <Link to={href('/contact/')} className="btn btn--outline-light">
                {c.rfq.cta2}
              </Link>
            </div>
          </Reveal>
          <Reveal delay={100} className="rfqband__panel">
            <ul>
              <li>{t('rfq.notes.one')}</li>
              <li>{t('rfq.notes.two')}</li>
              <li>{t('rfq.notes.three')}</li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 12 — Contact strip */}
      <section className="section section--tight" data-component="contact-strip">
        <div className="container contactstrip__grid">
          <Reveal className="contactstrip__intro">
            <p className="kicker">{c.contact.eyebrow}</p>
            <h2 className="h2">{c.contact.title}</h2>
            <p>{c.contact.text}</p>
            <Link to={href('/contact/')} className="btn btn--navy">
              {c.contact.cta}
              <Arrow size={15} />
            </Link>
          </Reveal>
          {c.contact.items.map((item, i) => (
            <Reveal className="contactstrip__item" key={item.t} delay={i * 60}>
              <h3>{item.t}</h3>
              <p>{item.d}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
