import { Link } from 'react-router-dom';
import { useLocale } from '../../lib/locale';
import { DIVISIONS, countByDivision } from '../../data/products';

export default function Footer() {
  const { isAr, href, t } = useLocale();

  const company = [
    ['/about/', 'footer.about'],
    ['/services/', 'footer.services'],
    ['/quality/', 'footer.quality'],
    ['/private-label/', 'footer.privateLabel'],
    ['/catalogues/', 'footer.catalogues'],
  ];

  const resources = [
    ['/catalog/', 'footer.catalog'],
    ['/rfq/', 'footer.rfq'],
    ['/contact/', 'footer.contact'],
  ];

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__top">
          <div className="footer-brand">
            <Link to={href('/')} className="footer-brand__word" lang="en" aria-label="Mahoor Food — home">
              MAHOOR <i>FOOD</i>
            </Link>
            <p className="footer-brand__tag">{t('brand.tag')}</p>
            <p className="footer-brand__blurb">{t('footer.blurb')}</p>
          </div>

          <nav className="footer-col" aria-label={t('footer.divisions')}>
            <h2>{t('footer.divisions')}</h2>
            <ul>
              {DIVISIONS.map((d) => (
                <li key={d.slug}>
                  <Link to={href(`/catalog/${d.slug}/`)} className="footer-link">
                    {isAr ? d.nameAr : d.name} <span aria-hidden="true">· {countByDivision(d.slug)}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link to={href('/catalog/')} className="footer-link">
                  {t('footer.catalog')}
                </Link>
              </li>
            </ul>
          </nav>

          <nav className="footer-col" aria-label={t('footer.company')}>
            <h2>{t('footer.company')}</h2>
            <ul>
              {company.map(([p, k]) => (
                <li key={p}>
                  <Link to={href(p)} className="footer-link">
                    {t(k)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-col" aria-label={t('footer.resources')}>
            <h2>{t('footer.resources')}</h2>
            <ul>
              {resources.map(([p, k]) => (
                <li key={p}>
                  <Link to={href(p)} className="footer-link">
                    {t(k)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="site-footer__bottom">
          <p>{t('footer.rights')}</p>
          <div className="site-footer__legal">
            <Link to={href('/privacy/')}>{t('footer.privacy')}</Link>
            <Link to={href('/terms/')}>{t('footer.terms')}</Link>
          </div>
          <p>{t('footer.note')}</p>
        </div>
      </div>
    </footer>
  );
}
