import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { COPY } from '../../data/copy';
import { useRfq } from '../../context/RfqContext';

/**
 * Product card used on the homepage, catalog and division pages.
 * Real client photograph when it exists; a typographic monogram tile for catalogue-only items.
 */
export default function ProductCard({ product, lang = 'en' }) {
  const t = COPY[lang];
  const { has, toggle } = useRfq();
  const selected = has(product.slug);
  const name = lang === 'ar' ? product.nameAr : product.name;
  const family = lang === 'ar' ? product.familyAr : product.family;
  const image = product.images[0];
  const isCatalogue = product.source === 'catalogue';
  const href = `/product/${product.slug}/`;

  return (
    <article className={`product-card${selected ? ' is-selected' : ''}`} data-component="product-card">
      <Link to={href} className="product-card__media" tabIndex={-1} aria-hidden="true">
        {image ? (
          <img src={image} alt="" loading="lazy" width="800" height="1000" />
        ) : (
          <span className="product-card__monogram" aria-hidden="true">
            {name.trim().charAt(0)}
          </span>
        )}
      </Link>

      <div className="product-card__chips">
        <span className="chip chip--family">{family}</span>
        {isCatalogue && <span className="chip chip--catalogue">{t.card.catalogueItem}</span>}
      </div>

      <h3 className="product-card__title">
        <Link to={href}>{name}</Link>
      </h3>

      <div className="product-card__actions">
        <button
          type="button"
          className={`btn-add${selected ? ' is-selected' : ''}`}
          aria-pressed={selected}
          onClick={() => toggle(product.slug)}
        >
          {selected ? (
            <>
              <Check size={16} aria-hidden="true" /> {t.card.added}
            </>
          ) : (
            t.card.add
          )}
        </button>
        <Link to={href} className="text-link">
          {t.card.details}
          <ArrowRight size={16} className="arrow" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
