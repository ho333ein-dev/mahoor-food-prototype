import { Link } from 'react-router-dom';
import { Arrow } from '../components/common/Arrow';
import { useLocale } from '../lib/locale';
import { useSeo } from '../lib/site';

export default function NotFoundPage() {
  const { isAr, href, t } = useLocale();
  useSeo({
    lang: isAr ? 'ar' : 'en',
    title: isAr ? 'الصفحة غير موجودة — ماهور فود' : 'Page not found — Mahoor Food',
    description: t('nf.text'),
    path: isAr ? '/ar/' : '/',
  });

  return (
    <section className="nf" data-component="not-found">
      <div className="container">
        <div className="nf__inner">
          <p className="kicker">{t('nf.eyebrow')}</p>
          <h1 className="nf__title">{t('nf.title')}</h1>
          <p className="nf__text">{t('nf.text')}</p>
          <div className="nf__actions">
            <Link to={href('/catalog/')} className="btn btn--gold">
              {t('nf.catalog')} <Arrow size={15} />
            </Link>
            <Link to={href('/')} className="btn btn--outline-dark">
              {t('nf.home')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
