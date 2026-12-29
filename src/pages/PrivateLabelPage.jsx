import { Link } from 'react-router-dom';
import Reveal from '../components/common/Reveal';
import { Arrow } from '../components/common/Arrow';
import { useLocale } from '../lib/locale';
import { asset, useSeo, breadcrumbSchema, truncate } from '../lib/site';
import { PAGES } from '../data/pages';

export default function PrivateLabelPage() {
  const { lang, isAr, href, t } = useLocale();
  const p = PAGES.privateLabel[lang];
  const path = isAr ? '/ar/private-label/' : '/private-label/';

  useSeo({
    lang,
    title: isAr ? 'العلامة الخاصة والتصنيع لحساب الغير — ماهور فود' : 'Private label & OEM — your brand on Iranian provenance | Mahoor Food',
    description: truncate(p.lead, 158),
    path,
    jsonLd: breadcrumbSchema([
      { name: isAr ? 'الرئيسية' : 'Home', path: isAr ? '/ar/' : '/' },
      { name: isAr ? 'العلامة الخاصة' : 'Private label', path },
    ]),
  });

  return (
    <>
      <section className="page-hero" data-component="page-hero">
        <div className="container">
          <nav className="crumbs crumbs--light" aria-label={isAr ? 'مسار التنقل' : 'Breadcrumb'}>
            <Link to={href('/')}>{t('common.home')}</Link>
            <span className="crumbs__sep" aria-hidden="true">/</span>
            <span className="crumbs__current" aria-current="page">{t('nav.privateLabel')}</span>
          </nav>
          <p className="kicker kicker--dark" style={{ marginTop: 26 }}>{p.eyebrow}</p>
          <h1 className="page-hero__title">{p.title}</h1>
          <p className="page-hero__lead">{p.lead}</p>
        </div>
      </section>

      <section className="section" data-component="private-label-steps">
        <div className="container">
          <div className="section-head">
            <div className="section-head__copy">
              <p className="kicker">{t('nav.privateLabel')}</p>
              <h2 className="h2">{p.stepsTitle}</h2>
            </div>
          </div>
          <div className="pl-steps">
            {p.steps.map((s, i) => (
              <Reveal as="article" className="pl-step" key={s.n} delay={i * 50}>
                <span className="n">{s.n}</span>
                <b>{s.t}</b>
                <p>{s.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--parchment" data-component="private-label-formats">
        <div className="container pl__grid">
          <Reveal as="figure" className="pl__figure">
            <img
              src={asset('/assets/images/editorial/oem-private-label.webp')}
              alt={p.imageCaption}
              loading="lazy"
              decoding="async"
              width="1280"
              height="720"
            />
            <figcaption>{p.imageCaption}</figcaption>
          </Reveal>
          <Reveal delay={80} className="pl__copy">
            <p className="kicker">{isAr ? 'أشكال العبوات' : 'Pack formats'}</p>
            <h2 className="h2">{p.formatsTitle}</h2>
            <div className="pl-formats" style={{ marginTop: 26 }}>
              {p.formats.map((f) => (
                <div className="pl-format" key={f.t}>
                  <b>{f.t}</b>
                  <p>{f.d}</p>
                </div>
              ))}
            </div>
            <p className="svc-note">{p.note}</p>
            <Link to={href('/rfq/')} className="btn btn--navy" style={{ marginTop: 24 }}>
              {p.cta} <Arrow size={15} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
