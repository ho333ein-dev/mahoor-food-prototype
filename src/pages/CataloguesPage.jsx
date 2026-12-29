import { Link } from 'react-router-dom';
import Reveal from '../components/common/Reveal';
import { Arrow, ArrowUp } from '../components/common/Arrow';
import { useLocale } from '../lib/locale';
import { asset, useSeo, breadcrumbSchema, truncate } from '../lib/site';
import { PAGES } from '../data/pages';

export default function CataloguesPage() {
  const { lang, isAr, href, t } = useLocale();
  const p = PAGES.catalogues[lang];
  const path = isAr ? '/ar/catalogues/' : '/catalogues/';

  useSeo({
    lang,
    title: isAr ? 'الكتالوجات — الأسماك · الفواكه المجفّفة والزعفران | ماهور فود' : 'Catalogues — Fisheries · Dried Fruits & Saffron | Mahoor Food',
    description: truncate(p.lead, 158),
    path,
    jsonLd: breadcrumbSchema([
      { name: isAr ? 'الرئيسية' : 'Home', path: isAr ? '/ar/' : '/' },
      { name: isAr ? 'الكتالوجات' : 'Catalogues', path },
    ]),
  });

  return (
    <>
      <section className="page-hero" data-component="page-hero">
        <div className="container">
          <nav className="crumbs crumbs--light" aria-label={isAr ? 'مسار التنقل' : 'Breadcrumb'}>
            <Link to={href('/')}>{t('common.home')}</Link>
            <span className="crumbs__sep" aria-hidden="true">/</span>
            <span className="crumbs__current" aria-current="page">{t('nav.catalogues')}</span>
          </nav>
          <p className="kicker kicker--dark" style={{ marginTop: 26 }}>{p.eyebrow}</p>
          <h1 className="page-hero__title">{p.title}</h1>
          <p className="page-hero__lead">{p.lead}</p>
        </div>
      </section>

      <section className="section" data-component="catalogues-list">
        <div className="container">
          <div className="catrows">
            {p.items.map((item, i) => (
              <Reveal as="article" className={`catrow${i % 2 === 1 ? ' catrow--flip' : ''}`} key={item.id}>
                <div className="catrow__media">
                  <div className="catrow__cover">
                    <img src={asset(item.cover)} alt={item.alt} loading="lazy" decoding="async" width="905" height="1280" />
                  </div>
                  <div className="catrow__spread">
                    <img src={asset(item.spread)} alt={item.spreadAlt} loading="lazy" decoding="async" width="905" height="1280" />
                  </div>
                </div>
                <div className="catrow__copy">
                  <p className="catrow__meta">
                    {isAr ? 'كتالوج' : 'Catalogue'} {item.id}
                  </p>
                  <h2 className="catrow__name">{item.name}</h2>
                  <p className="catrow__sub">{item.sub}</p>
                  <p className="catrow__desc">{item.desc}</p>
                  <div className="catrow__foot">
                    <a className="btn btn--gold" href={item.href} target="_blank" rel="noopener noreferrer">
                      {t('cta.viewCatalogue')} <ArrowUp size={15} />
                    </a>
                    <span className="catrow__pages">{item.meta}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="svc-note" style={{ marginTop: 30 }}>
            {p.note}
          </p>
          <div className="page-cta" style={{ paddingTop: 30, paddingBottom: 0 }}>
            <Link to={href('/contact/')} className="btn btn--outline-dark">
              {p.cta} <Arrow size={15} />
            </Link>
            <Link to={href('/catalog/')} className="btn btn--outline-dark">
              {t('footer.catalog')}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
