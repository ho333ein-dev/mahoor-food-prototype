import { Link } from 'react-router-dom';
import Reveal from '../components/common/Reveal';
import { Arrow } from '../components/common/Arrow';
import { useLocale } from '../lib/locale';
import { asset, useSeo, organizationSchema, breadcrumbSchema, truncate } from '../lib/site';
import { PAGES } from '../data/pages';

export default function AboutPage() {
  const { lang, isAr, href, t } = useLocale();
  const p = PAGES.about[lang];
  const path = isAr ? '/ar/about/' : '/about/';

  useSeo({
    lang,
    title: isAr ? 'عن ماهور فود — دار للمنتجات الإيرانية' : 'About Mahoor Food — an Iranian food trading house in Shahrekord',
    description: truncate(p.lead, 158),
    path,
    jsonLd: {
      '@graph': [
        organizationSchema(lang),
        breadcrumbSchema([
          { name: isAr ? 'الرئيسية' : 'Home', path: isAr ? '/ar/' : '/' },
          { name: isAr ? 'عن الشركة' : 'About', path },
        ]),
      ],
    },
  });

  return (
    <>
      <section
        className="page-hero page-hero--texture"
        data-component="page-hero"
        style={{ '--texture': `url(${asset('/assets/images/editorial/texture-slate.webp')})` }}
      >
        <div className="container">
          <nav className="crumbs crumbs--light" aria-label={isAr ? 'مسار التنقل' : 'Breadcrumb'}>
            <Link to={href('/')}>{t('common.home')}</Link>
            <span className="crumbs__sep" aria-hidden="true">/</span>
            <span className="crumbs__current" aria-current="page">{t('nav.about')}</span>
          </nav>
          <p className="kicker kicker--dark" style={{ marginTop: 26 }}>{p.eyebrow}</p>
          <h1 className="page-hero__title">{p.title}</h1>
          <p className="page-hero__lead">{p.lead}</p>
        </div>
      </section>

      <section className="about-quote-body" data-component="about-quote">
        <div className="container">
          <Reveal as="div" className="about-quote">
            <blockquote>{p.quote}</blockquote>
            <cite>Mahoor Food · Shahrekord</cite>
          </Reveal>
        </div>
      </section>

      <section className="about-blocks" data-component="about-blocks">
        <div className="container">
          {p.blocks.map((b, i) => (
            <Reveal as="article" className="about-block" key={b.h} delay={i === 0 ? 0 : 40}>
              <h2>{b.h}</h2>
              <div>
                {b.p.map((para) => (
                  <p key={para.slice(0, 28)}>{para}</p>
                ))}
                {b.list && (
                  <ul>
                    {b.list.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
          <Reveal as="div" className="facts-row">
            {p.facts.map((f) => (
              <div className="fact" key={f.l}>
                <b>{f.v}</b>
                <span>{f.l}</span>
              </div>
            ))}
          </Reveal>
          <div className="page-cta">
            <Link to={href('/catalog/')} className="btn btn--gold">
              {p.cta1} <Arrow size={16} />
            </Link>
            <Link to={href('/catalogues/')} className="btn btn--outline-dark">
              {p.cta2}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
