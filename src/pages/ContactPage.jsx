import { Link } from 'react-router-dom';
import Reveal from '../components/common/Reveal';
import { Arrow } from '../components/common/Arrow';
import { useLocale } from '../lib/locale';
import { useSeo, breadcrumbSchema, truncate } from '../lib/site';
import { PAGES } from '../data/pages';

export default function ContactPage() {
  const { lang, isAr, href, t } = useLocale();
  const p = PAGES.contact[lang];
  const path = isAr ? '/ar/contact/' : '/contact/';

  useSeo({
    lang,
    title: isAr ? 'اتصل بمكتب ماهور التجاري' : 'Contact the Mahoor Food trade desk',
    description: truncate(p.lead, 158),
    path,
    jsonLd: breadcrumbSchema([
      { name: isAr ? 'الرئيسية' : 'Home', path: isAr ? '/ar/' : '/' },
      { name: isAr ? 'اتصل بنا' : 'Contact', path },
    ]),
  });

  return (
    <>
      <section className="page-hero" data-component="page-hero">
        <div className="container">
          <nav className="crumbs crumbs--light" aria-label={isAr ? 'مسار التنقل' : 'Breadcrumb'}>
            <Link to={href('/')}>{t('common.home')}</Link>
            <span className="crumbs__sep" aria-hidden="true">/</span>
            <span className="crumbs__current" aria-current="page">{t('nav.contact')}</span>
          </nav>
          <p className="kicker kicker--dark" style={{ marginTop: 26 }}>{p.eyebrow}</p>
          <h1 className="page-hero__title">{p.title}</h1>
          <p className="page-hero__lead">{p.lead}</p>
        </div>
      </section>

      <section className="section" data-component="contact-channels">
        <div className="container contact-grid">
          <div className="chan-grid">
            {p.channels.map((c, i) => (
              <Reveal as="article" className="chan" key={c.t} delay={i * 50}>
                <b>{c.t}</b>
                <p>{c.d}</p>
                <Link to={href(c.to)} className="tlink tlink--sm">
                  {c.cta} <Arrow size={14} />
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal as="aside" delay={80}>
            <p className="kicker">{p.detailsTitle}</p>
            <dl className="detail-list">
              {p.details.map((d) => (
                <div className="detail-row" key={d.l}>
                  <dt>{d.l}</dt>
                  <dd>{d.v}</dd>
                </div>
              ))}
            </dl>
            <p className="svc-note">{p.note}</p>
            <Link to={href('/rfq/')} className="btn btn--gold" style={{ marginTop: 22 }}>
              {t('cta.quote')} <Arrow size={15} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
