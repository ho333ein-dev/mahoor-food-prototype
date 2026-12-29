import { Link, useLocation } from 'react-router-dom';
import { useRfq } from '../../context/RfqContext';
import { useLocale } from '../../lib/locale';
import { Arrow } from './Arrow';

export default function RfqPill() {
  const { count } = useRfq();
  const { href, t } = useLocale();
  const { pathname } = useLocation();

  if (!count) return null;
  if (/(\/rfq\/?)$/.test(pathname) || pathname.includes('/product/')) return null;

  return (
    <Link to={href('/rfq/')} className="rfq-pill" aria-label={`${t('pill.label')}: ${count}`}>
      <span>{t('pill.label')}</span>
      <span className="rfq-pill__count">{count}</span>
      <span>{t('pill.review')}</span>
      <Arrow size={16} />
    </Link>
  );
}
