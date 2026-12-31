import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import { Arrow } from '../components/common/Arrow';
import { useLocale } from '../lib/locale';
import { useSeo, breadcrumbSchema, truncate } from '../lib/site';
import { DIVISIONS, PRODUCTS, countByDivision } from '../data/products';
import { HOME } from '../data/home';

const matches = (product, q, lang) => {
  if (!q) return true;
  const hay = [
    product.name.en,
    product.name.ar,
    product.tagline.en,
    product.tagline.ar,
    product.family,
    product.familyAr,
    product.slug.replace(/-/g, ' '),
  ]
    .join(' ')
    .toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => hay.includes(word));
};

export default function CatalogPage() {
  const { lang, isAr, href, t } = useLocale();
  const [division, setDivision] = useState('all');
  const [family, setFamily] = useState('all');
  const [query, setQuery] = useState('');
  const bodyRef = useRef(null);

  const path = isAr ? '/ar/catalog/' : '/catalog/';
  const title = isAr ? 'كتالوج المنتجات — ماهور فود' : 'Product catalogue — 63 Iranian food lines | Mahoor Food';
  useSeo({
    lang,
    title,
    description: truncate(t('catalog.lead'), 158),
    path,
    jsonLd: breadcrumbSchema([
      { name: isAr ? 'الرئيسية' : 'Home', path: isAr ? '/ar/' : '/' },
      { name: isAr ? 'الكتالوج' : 'Catalogue', path },
    ]),
  });

  const families = useMemo(() => {
    const pool = division === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.divisionSlug === division);
    const out = [];
    pool.forEach((p) => {
      if (!out.some((f) => f.en === p.family)) out.push({ en: p.family, ar: p.familyAr });
    });
    return out;
  }, [division]);

  const filtered = useMemo(
    () =>
      PRODUCTS.filter(
        (p) =>
          (division === 'all' || p.divisionSlug === division) &&
          (family === 'all' || p.family === family) &&
          matches(p, query.trim(), lang),
      ),
    [division, family, query, lang],
  );

  const groups = useMemo(
    () =>
      DIVISIONS.map((d) => ({ division: d, items: filtered.filter((p) => p.divisionSlug === d.slug) })).filter(
        (g) => g.items.length > 0,
      ),
    [filtered],
  );

  const resetScroll = () => {
    if (bodyRef.current && window.scrollY > bodyRef.current.offsetTop - 120) {
      window.scrollTo({ top: bodyRef.current.offsetTop - 100, behavior: 'smooth' });
    }
  };

  const pickDivision = (slug) => {
    setDivision(slug);
    setFamily('all');
    resetScroll();
  };

  const pickFamily = (en) => {
    setFamily(en);
    resetScroll();
  };

  const clearAll = () => {
    setDivision('all');
    setFamily('all');
    setQuery('');
  };

  const hasFilter = division !== 'all' || family !== 'all' || query.trim() !== '';

  return (
    <>
      <section className="catalog-head" data-component="catalog-head">
        <div className="container catalog-head__grid">
          <div className="catalog-head__copy">
            <p className="kicker">{t('catalog.eyebrow', { n: PRODUCTS.length })}</p>
            <h1 className="catalog-head__title">{t('catalog.title')}</h1>
            <p className="catalog-head__lead">{t('catalog.lead')}</p>
          </div>
          <p className="catalog-head__note">{t('catalog.note')}</p>
        </div>
      </section>

      <div className="catalog-controls" data-component="catalog-controls">
        <div className="container catalog-controls__inner">
          <div className="catalog-controls__row">
            <div className="cat-search">
              <Search size={18} aria-hidden="true" className="cat-search__icon" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('catalog.searchPlaceholder')}
                aria-label={t('catalog.searchLabel')}
              />
              {query && (
                <button type="button" className="cat-search__clear" aria-label={t('catalog.clear')} onClick={() => setQuery('')}>
                  <X size={16} aria-hidden="true" />
                </button>
              )}
            </div>
            <span className="cat-count" role="status" aria-live="polite">
              {t('catalog.showing', { n: filtered.length, total: PRODUCTS.length })}
            </span>
          </div>

          <div className="pills" role="group" aria-label={t('catalog.allDivisions')}>
            <button type="button" className={`pill${division === 'all' ? ' is-on' : ''}`} aria-pressed={division === 'all'} onClick={() => pickDivision('all')}>
              {t('catalog.allDivisions')} <b>{PRODUCTS.length}</b>
            </button>
            {DIVISIONS.map((d) => (
              <button
                key={d.slug}
                type="button"
                className={`pill${division === d.slug ? ' is-on' : ''}`}
                aria-pressed={division === d.slug}
                onClick={() => pickDivision(d.slug)}
              >
                {isAr ? d.nameAr : d.name} <b>{countByDivision(d.slug)}</b>
              </button>
            ))}
          </div>

          <div className="fampills" role="group" aria-label={t('catalog.familyLabel')}>
            <span className="fampills__label">{t('catalog.familyLabel')}</span>
            <button type="button" className={`pill${family === 'all' ? ' is-on' : ''}`} aria-pressed={family === 'all'} onClick={() => pickFamily('all')}>
              {t('catalog.allFamilies')}
            </button>
            {families.map((f) => (
              <button
                key={f.en}
                type="button"
                className={`pill${family === f.en ? ' is-on' : ''}`}
                aria-pressed={family === f.en}
                onClick={() => pickFamily(f.en)}
              >
                {isAr ? f.ar : f.en}
              </button>
            ))}
          </div>

          {hasFilter && (
            <div className="activefilters" role="region" aria-label={isAr ? 'عوامل التصفية النشطة' : 'Active filters'}>
              <span className="activefilters__label">{isAr ? 'التصفية:' : 'Filtered by:'}</span>
              {division !== 'all' && (
                <button type="button" className="afchip" onClick={() => pickDivision('all')} aria-label={isAr ? 'إزالة تصفية القسم' : 'Remove division filter'}>
                  {(isAr ? DIVISIONS.find((d) => d.slug === division)?.nameAr : DIVISIONS.find((d) => d.slug === division)?.name)} <X size={13} aria-hidden="true" />
                </button>
              )}
              {family !== 'all' && (
                <button type="button" className="afchip" onClick={() => pickFamily('all')} aria-label={isAr ? 'إزالة تصفية العائلة' : 'Remove family filter'}>
                  {isAr ? families.find((f) => f.en === family)?.ar || family : family} <X size={13} aria-hidden="true" />
                </button>
              )}
              {query.trim() !== '' && (
                <button type="button" className="afchip" onClick={() => setQuery('')} aria-label={isAr ? 'إزالة البحث' : 'Remove search term'}>
                  “{query.trim()}” <X size={13} aria-hidden="true" />
                </button>
              )}
              <button type="button" className="afclear" onClick={clearAll}>
                {isAr ? 'إزالة الكل' : 'Clear all'}
              </button>
            </div>
          )}
        </div>
      </div>

      <section className="catalog-body" ref={bodyRef} data-component="catalog-results">
        <div className="container">
          {groups.length === 0 ? (
            <div className="empty">
              <h2>{t('catalog.emptyTitle')}</h2>
              <p>{t('catalog.emptyText', { total: PRODUCTS.length })}</p>
              <button type="button" className="btn btn--navy" onClick={clearAll}>
                {t('catalog.clear')}
              </button>
            </div>
          ) : (
            groups.map((g) => (
              <div className="cat-group" key={g.division.slug} data-mood={g.division.mood}>
                <div className="cat-group__head">
                  <div>
                    <p className="cat-group__meta">
                      {t('division.eyebrow', { n: g.division.ordinal })} · {(isAr ? g.division.familiesAr : g.division.families).join(' · ')}
                    </p>
                    <h2 className="cat-group__name">
                      {isAr ? g.division.nameAr : g.division.name}
                      <span className="cat-group__count">
                        {g.items.length} {t('common.products')}
                      </span>
                    </h2>
                  </div>
                  <Link to={href(`/catalog/${g.division.slug}/`)} className="tlink">
                    {t('cta.viewDivision')} <Arrow size={15} />
                  </Link>
                </div>
                <div className="product-grid">
                  {g.items.map((p) => (
                    <ProductCard key={p.slug} product={p} />
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </>
  );
}
