import { Link } from 'react-router-dom';
import Reveal from '../components/common/Reveal';
import { Arrow } from '../components/common/Arrow';
import { useLocale } from '../lib/locale';
import { asset, useSeo, breadcrumbSchema, truncate } from '../lib/site';
import { PAGES } from '../data/pages';

export default function ServicesPage() {
  const { lang, isAr, href, t } = useLocale();
  const p = PAGES.services[lang];
  const path = isAr ? '/ar/services/' : '/services/';

  useSeo({
    lang,
    title: isAr ? 'خدمات التصدير — ماهور فود' : 'Export services — documentation, cold chain, specification, private label | Mahoor Food',
    description: truncate(p.lead, 158),
    path,
    jsonLd: breadcrumbSchema([
      { name: isAr ? 'الرئيسية' : 'Home', path: isAr ? '/ar/' : '/' },
      { name: isAr ? 'خدمات التصدير' : 'Export services', path },
    ]),
  });

  return (
    <>
      <section className="page-hero" data-component="page-hero">
        <div className="container">
          <nav className="crumbs crumbs--light" aria-label={isAr ? 'مسار التنقل' : 'Breadcrumb'}>
            <Link to={href('/')}>{t('common.home')}</Link>
            <span className="crumbs__sep" aria-hidden="true">/</span>
            <span className="crumbs__current" aria-current="page">{t('nav.services')}</span>
          </nav>
          <p className="kicker kicker--dark" style={{ marginTop: 26 }}>{p.eyebrow}</p>
          <h1 className="page-hero__title">{p.title}</h1>
          <p className="page-hero__lead">{p.lead}</p>
        </div>
      </section>

      <section className="section" data-component="services-list">
        <div className="container">
          <div className="svc-list">
            {p.items.map((item, i) => (
              <Reveal as="article" className="svc" key={item.n} delay={i * 40}>
                <span className="svc__n">{item.n}</span>
                <h2 className="svc__t">{item.t}</h2>
                <div className="svc__d">
                  <p>{item.d}</p>
                  <ul className="svc__b">
                    {item.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="svc-note">{p.note}</p>
        </div>
      </section>

      <section
        className="section section--navy section--texture"
        data-component="services-process"
        style={{ '--texture': `url(${asset('/assets/images/editorial/texture-slate.webp')})` }}
      >
        <div className="container">
          <div className="section-head">
            <div className="section-head__copy">
              <p className="kicker kicker--dark">{t('nav.services')}</p>
              <h2 className="h2">{p.processTitle}</h2>
            </div>
          </div>
          <div className="process">
            {p.process.map((s, i) => (
              <Reveal className="step" key={s.n} delay={i * 60}>
                <span className="step__n">{s.n}</span>
                <h3 className="step__t">{s.t}</h3>
                <p className="step__d">{s.d}</p>
              </Reveal>
            ))}
          </div>
          <p className="cap__note">{p.note2}</p>
        </div>
      </section>

      <div className="container page-cta" style={{ paddingTop: 'clamp(44px, 5vw, 80px)' }}>
        <Link to={href('/rfq/')} className="btn btn--gold">
          {p.cta} <Arrow size={16} />
        </Link>
        <Link to={href('/quality/')} className="btn btn--outline-dark">
          {t('nav.quality')}
        </Link>
      </div>
    </>
  );
}
