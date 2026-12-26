import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { DIVISIONS, PRODUCTS, countByDivision } from '../data/products';
import ProductCard from '../components/products/ProductCard';
import Reveal from '../components/common/Reveal';

/**
 * Full catalogue: 63 items, single-select division pills, text search, Add-to-RFQ cards.
 */
export default function CatalogPage() {
  const [division, setDivision] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      if (division !== 'all' && product.divisionSlug !== division) return false;
      if (!q) return true;
      return [product.name, product.nameAr, product.family, product.familyAr, product.division]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(q));
    });
  }, [division, query]);

  const clearAll = () => {
    setDivision('all');
    setQuery('');
  };

  return (
    <div className="page page--inner" data-component="catalog-page">
      <section className="page-head page-head--catalog">
        <div className="container page-head__grid">
          <div>
            <p className="eyebrow">CATALOGUE · {PRODUCTS.length} ITEMS</p>
            <h1 className="page-title">Everything we currently present.</h1>
            <p className="page-intro">
              Filter by division or search by name and family. Add products to a single RFQ list as you go — no prices are
              shown; quotations are prepared per request.
            </p>
          </div>

          <div className="search-field search-field--head">
            <Search size={18} aria-hidden="true" className="search-field__icon" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search products or families"
              aria-label="Search products"
            />
            {query && (
              <button type="button" className="search-field__clear" aria-label="Clear search" onClick={() => setQuery('')}>
                <X size={16} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="filter-bar" data-component="catalog-filters">
        <div className="container filter-bar__inner">
          <div className="filter-pills" role="group" aria-label="Filter by division">
            <button
              type="button"
              className={`filter-pill${division === 'all' ? ' is-selected' : ''}`}
              aria-pressed={division === 'all'}
              onClick={() => setDivision('all')}
            >
              All <span className="filter-pill__count">{PRODUCTS.length}</span>
            </button>
            {DIVISIONS.map((item) => (
              <button
                key={item.slug}
                type="button"
                className={`filter-pill${division === item.slug ? ' is-selected' : ''}`}
                aria-pressed={division === item.slug}
                onClick={() => setDivision(item.slug)}
              >
                {item.name} <span className="filter-pill__count">{countByDivision(item.slug)}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="catalog-body">
        <div className="container">
          <div className="catalog-meta">
            <p className="catalog-count" aria-live="polite">
              Showing {filtered.length} of {PRODUCTS.length} items
            </p>
            <p className="catalog-legend">
              <span className="chip chip--catalogue">Catalogue item</span>
              <span>Photographed range pending</span>
            </p>
          </div>

          {filtered.length > 0 ? (
            <div className="product-grid product-grid--catalog">
              {filtered.map((product, index) => (
                <Reveal key={product.slug} delay={(index % 4) * 40}>
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h2>No products match these filters.</h2>
              <p>Try another division or a shorter search term.</p>
              <button type="button" className="btn btn--outline-dark" onClick={clearAll}>
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
