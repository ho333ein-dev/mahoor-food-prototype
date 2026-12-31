import { useEffect, useRef, useState } from 'react';
import { Check, Undo2, X } from 'lucide-react';
import { useRfq } from '../../context/RfqContext';
import { useLocale } from '../../lib/locale';
import { productBySlug } from '../../data/products';

/** Small confirmation toast for RFQ selection changes, with an Undo action. */
export default function RfqToast() {
  const { lastAction, undo, count } = useRfq();
  const { isAr } = useLocale();
  const [shown, setShown] = useState(null);
  const timer = useRef(null);

  useEffect(() => {
    if (!lastAction) return undefined;
    setShown(lastAction);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setShown(null), 4500);
    return () => window.clearTimeout(timer.current);
  }, [lastAction]);

  if (!shown) return null;
  const product = shown.slug ? productBySlug(shown.slug) : null;
  const name = product ? (isAr ? product.name.ar : product.name.en) : '';
  const text =
    shown.type === 'add'
      ? isAr ? `أُضيف ${name} إلى قائمة الطلب` : `${name} added to your RFQ list`
      : shown.type === 'remove'
        ? isAr ? `أُزيل ${name} من القائمة` : `${name} removed from your RFQ list`
        : isAr ? 'تم إفراغ قائمة الطلب' : 'RFQ list cleared';

  return (
    <div className="rfq-toast" role="status" aria-live="polite">
      <Check size={15} aria-hidden="true" className="rfq-toast__icon" />
      <span className="rfq-toast__text">{text}</span>
      <span className="rfq-toast__count">{count}</span>
      <button type="button" className="rfq-toast__undo" onClick={undo}>
        <Undo2 size={13} aria-hidden="true" /> {isAr ? 'تراجع' : 'Undo'}
      </button>
      <button type="button" className="rfq-toast__close" onClick={() => setShown(null)} aria-label={isAr ? 'إغلاق' : 'Dismiss'}>
        <X size={13} aria-hidden="true" />
      </button>
    </div>
  );
}
