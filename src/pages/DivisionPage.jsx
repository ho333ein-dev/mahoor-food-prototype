import { Link, useParams } from 'react-router-dom';
import Reveal from '../components/common/Reveal';
import ProductCard from '../components/product/ProductCard';
import { Arrow } from '../components/common/Arrow';
import { useLocale } from '../lib/locale';
import { asset, useSeo, breadcrumbSchema, truncate } from '../lib/site';
import { DIVISIONS, divisionBySlug, productsByDivision, countByDivision } from '../data/products';
import { DIVISION_EDITORIAL } from '../data/divisionEditorial';
import NotFoundPage from './NotFoundPage';

export default function DivisionPage() {
  const { divisionSlug } = useParams();
  const { lang, isAr, href, t } = useLocale();
  const found = divisionBySlug(divisionSlug);
  const division = found || DIVISIONS[0];
  const ed = DIVISION_EDITORIAL[division.slug][lang];
  const name = isAr ? division.nameAr : division.name;
  const items = productsByDivision(division.slug);
  const path = isAr ? `/ar/catalog/${division.slug}/` : `/catalog/${division.slug}/`;

  useSeo({
    lang,
    title: `${name} — Mahoor Food`,
    description: truncate(ed.lead, 158),
    path,
    image: division.image,
    jsonLd: breadcrumbSchema([
      { name: isAr ? 'الرئيسية' : 'Home', path: isAr ? '/ar/' : '/' },
      { name: isAr ? 'الكتالوج' : 'Catalogue', path: isAr ? '/ar/catalog/' : '/catalog/' },
      { name, path },
    ]),
  });

  if (!found) return <NotFoundPage />;

  const families = [];
  items.forEach((p) => {
    let f = families.find((x) => x.en === p.family);
    if (!f) {
      f = { en: p.family, ar: p.familyAr, items: [] };
      families.push(f);
    }
    f.items.push(p);
  });

  const featured = [...items]
    .sort((a, b) => (b.hasClientPhoto || b.hasV2Image ? 1 : 0) - (a.hasClientPhoto || a.hasV2Image ? 1 : 0))
    .slice(0, 2);
  const others = DIVISIONS.filter((d) => d.slug !== division.slug);

  return (
    <div data-mood={division.mood}>
      {/* Hero */}
      <section className="division-hero" data-component="division-hero">
        <div className="division-hero__bg" aria-hidden="true">
          <img src={asset(division.image)} alt="" width="1280" height="720" fetchpriority="high" />
        </div>
        <div className="division-hero__scrim" aria-hidden="true" />
        <div className="container division-hero__inner">
          <nav className="crumbs crumbs--light" aria-label={isAr ? 'مسار التنقل' : 'Breadcrumb'}>
            <Link to={href('/')}>{t('common.home')}</Link>
            <span className="crumbs__sep" aria-hidden="true">/</span>
            <Link to={href('/catalog/')}>{t('product.breadcrumbCatalog')}</Link>
            <span className="crumbs__sep" aria-hidden="true">/</span>
            <span className="crumbs__current" aria-current="page">{name}</span>
          </nav>
          <div className="division-hero__spacer" />
          <p className="division-hero__ord">{t('division.eyebrow', { n: division.ordinal })}</p>
          <h1 className="division-hero__title">{name}</h1>
          <p className="division-hero__lead">{ed.lead}</p>
          <div className="division-hero__meta">
            <div>
              <b>{items.length}</b>
              <span>{t('common.products')}</span>
            </div>
            <div>
              <b>{families.length}</b>
              <span>{t('common.families')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Intro + families */}
      <section className="division-intro" data-component="division-intro">
        <div className="container division-intro__grid">
          <Reveal className="division-intro__text">
            <p className="kicker">{isAr ? 'عن القسم' : 'About the division'}</p>
            <p>{isAr ? division.introAr : division.intro}</p>
          </Reveal>
          <Reveal delay={90} as="aside" className="famcard">
            <h2>{t('division.families')}</h2>
            <ul>
              {families.map((f) => (
                <li key={f.en}>
                  {isAr ? f.ar : f.en}
                  <span>{f.items.length}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Featured */}
      <section className="division-featured" data-component="division-featured">
        <div className="container">
          <div className="section-head">
            <div className="section-head__copy">
              <p className="kicker">{t('division.eyebrow', { n: division.ordinal })}</p>
              <h2 className="h2">{t('division.featured')}</h2>
              <p className="lead">{t('division.featuredLead')}</p>
            </div>
          </div>
          <div className="feature-pair">
            {featured.map((p, i) => (
              <Reveal key={p.slug} delay={i * 80}>
                <ProductCard product={p} variant="pcard--feature" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Buyer band */}
      <section
        className="section section--navy section--texture buyer-band"
        data-component="division-buyers"
        style={{ '--texture': `url(${asset('/assets/images/editorial/texture-slate.webp')})` }}
      >
        <div className="container buyer-band__grid">
          <Reveal>
            <p className="kicker kicker--dark">{ed.kicker}</p>
            <h2 className="h2">{t('division.buyerTitle')}</h2>
          </Reveal>
          <Reveal delay={90}>
            <div className="buyer-band__copy">
              {ed.buyer.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>
            <div className="highlights">
              {ed.highlights.map((h) => (
                <div className="highlight" key={h.t}>
                  <b>{h.t}</b>
                  <p>{h.d}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Portfolio grouped by family */}
      <section className="section" data-component="division-portfolio">
        <div className="container">
          <div className="section-head">
            <div className="section-head__copy">
              <p className="kicker">{isAr ? 'التشكيلة' : 'The portfolio'}</p>
              <h2 className="h2">{t('division.portfolio', { name })}</h2>
              <p className="lead">{t('division.portfolioLead', { n: items.length, m: families.length })}</p>
            </div>
            <Link to={href('/catalog/')} className="tlink section-head__link">
              {t('cta.viewPortfolio')} <Arrow size={15} />
            </Link>
          </div>

          {families.map((f) => (
            <div className="fam-block" key={f.en}>
              <div className="fam-block__head">
                <h3>{isAr ? f.ar : f.en}</h3>
                <span>
                  {f.items.length} {t('common.lines')}
                </span>
              </div>
              <div className="product-grid">
                {f.items.map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section--navy division-cta" data-component="division-cta">
        <div className="container division-cta__inner">
          <Reveal className="division-cta__copy">
            <p className="kicker kicker--dark">{t('rfq.eyebrow')}</p>
            <h2 className="h2">{t('division.ctaTitle', { name })}</h2>
            <p>{t('division.ctaText')}</p>
          </Reveal>
          <Reveal delay={80} className="division-cta__actions">
            <Link to={href('/rfq/')} className="btn btn--gold">
              {t('cta.startRfq')} <Arrow size={16} />
            </Link>
            <Link to={href('/catalogues/')} className="btn btn--outline-light">
              {t('cta.viewCatalogue')}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Other divisions */}
      <section className="section other-divs" data-component="other-divisions">
        <div className="container">
          <div className="section-head">
            <div className="section-head__copy">
              <p className="kicker">{isAr ? 'تابع الاستكشاف' : 'Keep exploring'}</p>
              <h2 className="h2">{t('division.otherDivisions')}</h2>
            </div>
          </div>
          <div className="other-divs__grid">
            {others.map((d) => (
              <Link key={d.slug} to={href(`/catalog/${d.slug}/`)} className="mini-div">
                <span className="mini-div__media">
                  <img src={asset(d.image)} alt="" loading="lazy" decoding="async" width="640" height="440" />
                </span>
                <b>{isAr ? d.nameAr : d.name}</b>
                <span>
                  {countByDivision(d.slug)} {t('common.products')}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
