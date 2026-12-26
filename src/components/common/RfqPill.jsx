import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useRfq } from '../../context/RfqContext';
import { COPY } from '../../data/copy';

/**
 * Floating "RFQ list · n items → Review" pill. Hidden on /rfq/ (where the list is the form)
 * and on product pages (which carry their own sticky mobile bar).
 */
export default function RfqPill({ lang = 'en' }) {
  const { count } = useRfq();
  const location = useLocation();
  const t = COPY[lang];

  if (count === 0) return null;
  if (location.pathname.startsWith('/rfq') || location.pathname.startsWith('/product')) return null;

  return (
    <Link to="/rfq/" className="rfq-pill" data-component="rfq-pill">
      <span>
        {t.pill.label} · {count} {count === 1 ? 'item' : 'items'}
      </span>
      <ArrowRight size={18} className="arrow" aria-hidden="true" />
      <span className="rfq-pill__count" aria-hidden="true">
        {count}
      </span>
      <span className="sr-only">{t.pill.review}</span>
    </Link>
  );
}
