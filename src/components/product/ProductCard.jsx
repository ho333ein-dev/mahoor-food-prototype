import { Link } from 'react-router-dom';
import { Plus, Check } from 'lucide-react';
import { useRfq } from '../../context/RfqContext';
import { useLocale } from '../../lib/locale';
import { asset } from '../../lib/site';
import { divisionBySlug } from '../../data/products';
import { Arrow } from '../common/Arrow';

export default function ProductCard({ product, variant = '' }) {
  const { isAr, href, t } = useLocale();
  const { has, toggle } = useRfq();
  const name = isAr ? product.name.ar : product.name.en;
  const tag = isAr ? product.tagline.ar : product.tagline.en;
  const family = isAr ? product.familyAr : product.family;
  const div = divisionBySlug(product.divisionSlug);
  const img = product.images && product.images.length ? product.images[0] : product.fallbackImage;
  const on = has(product.slug);
  const to = href(`/product/${product.slug}/`);

  return (
    <article className={`pcard${variant ? ` ${variant}` : ''}`} data-slug={product.slug} data-mood={div?.mood}>
      <Link to={to} className="pcard__media" tabIndex={-1} aria-label={name}>
        <img src={asset(img)} alt={name} loading="lazy" decoding="async" width="600" height="600" />
        <span className="pcard__badge chip chip--family">{family}</span>
      </Link>
      <div className="pcard__body">
        <h3 className="pcard__name">
          <Link to={to}>{name}</Link>
        </h3>
        <p className="pcard__tag">{tag}</p>
        <div className="pcard__foot">
          <Link to={to} className="tlink tlink--sm">
            {t('cta.details')} <Arrow size={14} />
          </Link>
          <button
            type="button"
            className={`btn-add${on ? ' is-on' : ''}`}
            aria-pressed={on}
            aria-label={`${on ? t('cta.inRfq') : t('cta.addRfq')} — ${name}`}
            onClick={() => toggle(product.slug)}
          >
            {on ? <Check size={14} strokeWidth={2.2} aria-hidden="true" /> : <Plus size={14} strokeWidth={2.2} aria-hidden="true" />}
            {on ? t('cta.inRfq') : t('cta.addRfq')}
          </button>
        </div>
      </div>
    </article>
  );
}
