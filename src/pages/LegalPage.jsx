import { Link } from 'react-router-dom';
import { useLocale } from '../lib/locale';
import { useSeo, breadcrumbSchema, truncate } from '../lib/site';
import { LEGAL } from '../data/legal';

export default function LegalPage({ kind }) {
  const { lang, isAr, href, t } = useLocale();
  const doc = LEGAL[kind][lang];
  const path = isAr ? `/ar/${kind}/` : `/${kind}/`;

  useSeo({
    lang,
    title: `${doc.title} — Mahoor Food`,
    description: truncate(doc.lead, 158),
    path,
    jsonLd: breadcrumbSchema([
      { name: isAr ? 'الرئيسية' : 'Home', path: isAr ? '/ar/' : '/' },
      { name: doc.title, path },
    ]),
  });

  return (
    <>
      <section className="page-hero" data-component="page-hero">
        <div className="container">
          <nav className="crumbs crumbs--light" aria-label={isAr ? 'مسار التنقل' : 'Breadcrumb'}>
            <Link to={href('/')}>{t('common.home')}</Link>
            <span className="crumbs__sep" aria-hidden="true">/</span>
            <span className="crumbs__current" aria-current="page">{doc.title}</span>
          </nav>
          <p className="kicker kicker--dark" style={{ marginTop: 26 }}>{doc.eyebrow}</p>
          <h1 className="page-hero__title">{doc.title}</h1>
        </div>
      </section>

      <div className="container legal-grid">
        <aside className="legal-aside">
          <p className="lead">{doc.lead}</p>
          <p>{doc.updated}</p>
        </aside>
        <div>
          {doc.sections.map((s, i) => (
            <article className="legal-section" key={s.h}>
              <h2>
                {String(i + 1).padStart(2, '0')} · {s.h}
              </h2>
              {s.p.map((para) => (
                <p key={para.slice(0, 28)}>{para}</p>
              ))}
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
