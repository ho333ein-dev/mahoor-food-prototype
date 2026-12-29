import { Link } from 'react-router-dom';
import Reveal from '../components/common/Reveal';
import { Arrow } from '../components/common/Arrow';
import { useLocale } from '../lib/locale';
import { useSeo, breadcrumbSchema, truncate } from '../lib/site';
import { PAGES } from '../data/pages';

export default function QualityPage() {
  const { lang, isAr, href, t } = useLocale();
  const p = PAGES.quality[lang];
  const path = isAr ? '/ar/quality/' : '/quality/';

  useSeo({
    lang,
    title: isAr ? 'الجودة والوثائق — ماهور فود' : 'Quality & documentation — specification first, documents per lot | Mahoor Food',
    description: truncate(p.lead, 158),
    path,
    jsonLd: breadcrumbSchema([
      { name: isAr ? 'الرئيسية' : 'Home', path: isAr ? '/ar/' : '/' },
      { name: isAr ? 'الجودة' : 'Quality', path },
    ]),
  });

  return (
    <>
      <section className="page-hero" data-component="page-hero">
        <div className="container">
          <nav className="crumbs crumbs--light" aria-label={isAr ? 'مسار التنقل' : 'Breadcrumb'}>
            <Link to={href('/')}>{t('common.home')}</Link>
            <span className="crumbs__sep" aria-hidden="true">/</span>
            <span className="crumbs__current" aria-current="page">{t('nav.quality')}</span>
          </nav>
          <p className="kicker kicker--dark" style={{ marginTop: 26 }}>{p.eyebrow}</p>
          <h1 className="page-hero__title">{p.title}</h1>
          <p className="page-hero__lead">{p.lead}</p>
        </div>
      </section>

      <section className="section" data-component="quality-sections">
        <div className="container qual-grid">
          <div>
            {p.sections.map((s, i) => (
              <Reveal as="article" className="qual-sec" key={s.h} delay={i * 40}>
                <h2>{s.h}</h2>
                {s.p.map((para) => (
                  <p key={para.slice(0, 28)}>{para}</p>
                ))}
              </Reveal>
            ))}
          </div>

          <Reveal as="aside" className="docs-panel" delay={80}>
            <h2>{p.documentsTitle}</h2>
            {p.documents.map((d, i) => (
              <div className="doc" key={d.t}>
                <span className="n">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <b>{d.t}</b>
                  <p>{d.d}</p>
                </div>
              </div>
            ))}
            <p className="svc-note">{p.note}</p>
            <Link to={href('/rfq/')} className="btn btn--gold btn--sm" style={{ marginTop: 20 }}>
              {p.cta} <Arrow size={14} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
