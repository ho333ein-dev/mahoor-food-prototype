import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, FileText, HelpCircle, LayoutGrid, ListPlus, Mail, Search, X } from 'lucide-react';
import { useLocale } from '../../lib/locale';

/**
 * Discreet "Buyer Assistance" launcher: a small, curated guide for international buyers.
 * It never opens on its own and uses only verified routes — no chatbot, no invented answers.
 */
export default function BuyerAssistant() {
  const { isAr, href } = useLocale();
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    const onClick = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target) && !btnRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  const items = [
    { icon: Search, en: 'Find a product', ar: 'ابحث عن منتج', to: '/catalog/', note: { en: 'Search 63 lines by name or division', ar: 'ابحث في ٦٣ منتجاً بالاسم أو القسم' } },
    { icon: LayoutGrid, en: 'Browse product divisions', ar: 'تصفّح أقسام المنتجات', to: '/catalog/', note: { en: 'Five export divisions at a glance', ar: 'خمسة أقسام تصديرية في لمحة' } },
    { icon: ListPlus, en: 'Build an RFQ request', ar: 'أنشئ طلب عرض سعر', to: '/rfq/', note: { en: 'Select products and review your list', ar: 'اختر المنتجات وراجع قائمتك' } },
    { icon: FileText, en: 'Request a technical data sheet', ar: 'اطلب صحيفة بيانات فنية', to: '/contact/', note: { en: 'Ask for specifications per product', ar: 'اطلب المواصفات لكل منتج' } },
    { icon: BookOpen, en: 'View product catalogues', ar: 'اطّلع على كتالوجات المنتجات', to: '/catalogues/', note: { en: 'Fisheries and dried fruit catalogues', ar: 'كتالوج الصيد والفواكه المجفّفة' } },
    { icon: Mail, en: 'Contact Mahoor Food', ar: 'تواصل مع ماهور فود', to: '/contact/', note: { en: 'Shahrekord, Chaharmahal and Bakhtiari', ar: 'شهركرد، چهارمحال وبختياري' } },
  ];

  return (
    <div className="assist">
      {open && (
        <div className="assist__panel" id="buyer-assist-panel" ref={panelRef} role="dialog" aria-label={isAr ? 'مساعدة المشتري' : 'Buyer assistance'}>
          <div className="assist__head">
            <div>
              <p className="assist__kicker">{isAr ? 'دليل المشتري' : 'BUYER GUIDE'}</p>
              <p className="assist__title">{isAr ? 'كيف نساعدك؟' : 'How can we help?'}</p>
            </div>
            <button type="button" className="assist__close" onClick={() => { setOpen(false); btnRef.current?.focus(); }} aria-label={isAr ? 'إغلاق' : 'Close'}>
              <X size={16} aria-hidden="true" />
            </button>
          </div>
          <ul className="assist__list">
            {items.map((it) => (
              <li key={it.en}>
                <Link to={href(it.to)} className="assist__item" onClick={() => setOpen(false)}>
                  <it.icon size={17} aria-hidden="true" />
                  <span>
                    <b>{isAr ? it.ar : it.en}</b>
                    <em>{isAr ? it.note.ar : it.note.en}</em>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="assist__foot">{isAr ? 'معلومات موثّقة فقط — دون أسعار أو مخزون.' : 'Curated, verified routes only — no prices or stock claims.'}</p>
        </div>
      )}
      <button
        type="button"
        ref={btnRef}
        className="assist__btn"
        aria-expanded={open}
        aria-controls="buyer-assist-panel"
        onClick={() => setOpen((v) => !v)}
      >
        <HelpCircle size={18} aria-hidden="true" />
        <span>{isAr ? 'مساعدة المشتري' : 'Buyer Assistance'}</span>
      </button>
    </div>
  );
}
