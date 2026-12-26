import { Link } from 'react-router-dom';
import { DIVISIONS } from '../../data/products';
import { COPY } from '../../data/copy';

/**
 * Navy footer: division links, company / contact, legal placeholders and the prototype notice.
 */
export default function Footer({ lang = 'en' }) {
  const t = COPY[lang];
  const homeBase = lang === 'ar' ? '/ar/' : '/';

  return (
    <footer className="site-footer" data-component="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <span className="brand__word" lang="en">
              {t.wordmark}
            </span>
            <p className="site-footer__tag">{t.tagline}</p>
          </div>

          <div className="site-footer__col">
            <h2 className="eyebrow eyebrow--dark">{t.footer.divisions}</h2>
            <ul>
              {DIVISIONS.map((division) => (
                <li key={division.slug}>
                  <Link to={`/catalog/${division.slug}/`} className="footer-link">
                    {lang === 'ar' ? division.nameAr : division.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col">
            <h2 className="eyebrow eyebrow--dark">{t.footer.company}</h2>
            <ul>
              <li>
                <Link to={`${homeBase}#story`} className="footer-link">
                  {t.footer.about}
                </Link>
              </li>
              <li>
                <Link to={`${homeBase}#services`} className="footer-link">
                  {t.footer.services}
                </Link>
              </li>
              <li>
                <Link to={`${homeBase}#quality`} className="footer-link">
                  {t.footer.quality}
                </Link>
              </li>
              <li>
                <Link to={`${homeBase}#private-label`} className="footer-link">
                  {t.footer.privateLabel}
                </Link>
              </li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h2 className="eyebrow eyebrow--dark">{t.footer.contact}</h2>
            <ul>
              <li>
                <Link to="/catalog/" className="footer-link">
                  {t.footer.catalog}
                </Link>
              </li>
              <li>
                <Link to="/rfq/" className="footer-link">
                  {t.footer.rfq}
                </Link>
              </li>
              <li>
                <Link to={t.footer.otherLangHref} className="footer-link" lang={lang === 'ar' ? 'en' : 'ar'}>
                  {t.footer.otherLang}
                </Link>
              </li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h2 className="eyebrow eyebrow--dark">{t.footer.legal}</h2>
            <ul>
              <li>
                <span className="footer-note">{t.footer.privacy}</span>
              </li>
              <li>
                <span className="footer-note">{t.footer.terms}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span className="gold-rule" aria-hidden="true" />
          <p>{t.footer.prototype}</p>
        </div>
      </div>
    </footer>
  );
}
