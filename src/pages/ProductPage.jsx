import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Check, Plus } from 'lucide-react';
import Reveal from '../components/common/Reveal';
import ProductCard from '../components/product/ProductCard';
import { Arrow } from '../components/common/Arrow';
import { useRfq } from '../context/RfqContext';
import { useLocale } from '../lib/locale';
import { asset, breadcrumbSchema, productSchema, truncate, useSeo } from '../lib/site';
import { divisionBySlug, productBySlug, productsByDivision } from '../data/products';
import NotFoundPage from './NotFoundPage';

export default function ProductPage() {
  const { slug } = useParams();
  const { lang, isAr, href, t } = useLocale();
  const { has, toggle } = useRfq();
  const galleryRef = useRef(null);
  const [active, setActive] = useState(0);

  const product = productBySlug(slug);
  const division = product ? divisionBySlug(product.divisionSlug) : null;
  const images = product ? (product.images?.length ? product.images : [product.fallbackImage]) : [];
  const path = product ? (isAr ? `/ar/product/${product.slug}/` : `/product/${product.slug}/`) : isAr ? '/ar/' : '/';
  const name = product ? (isAr ? product.name.ar : product.name.en) : '';
  const intro = product ? (isAr ? product.intro.ar : product.intro.en) : '';

  useSeo({
    lang,
    title: product ? `${name} — ${isAr ? division.nameAr : division.name} | Mahoor Food` : 'Mahoor Food',
    description: truncate(intro, 158),
    path,
    image: images[0],
    type: 'product',
    jsonLd: product
      ? {
          '@graph': [
            productSchema({ lang, product, path, description: intro }),
            breadcrumbSchema([
              { name: isAr ? 'الرئيسية' : 'Home', path: isAr ? '/ar/' : '/' },
              { name: isAr ? 'الكتالوج' : 'Catalogue', path: isAr ? '/ar/catalog/' : '/catalog/' },
              { name: isAr ? division.nameAr : division.name, path: isAr ? `/ar/catalog/${division.slug}/` : `/catalog/${division.slug}/` },
              { name, path },
            ]),
          ],
        }
      : undefined,
  });

  useEffect(() => {
    setActive(0);
  }, [slug]);

  const related = useMemo(
    () => (product ? productsByDivision(product.divisionSlug).filter((p) => p.slug !== product.slug).slice(0, 4) : []),
    [product],
  );

  useEffect(() => {
    const onKey = (e) => {
      if (!galleryRef.current || !galleryRef.current.contains(document.activeElement) || images.length < 2) return;
      const forward = isAr ? e.key === 'ArrowLeft' : e.key === 'ArrowRight';
      const back = isAr ? e.key === 'ArrowRight' : e.key === 'ArrowLeft';
      if (forward) setActive((i) => (i + 1) % images.length);
      if (back) setActive((i) => (i - 1 + images.length) % images.length);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [images.length, isAr]);

  if (!product) return <NotFoundPage />;

  const value = (x) => (isAr ? x?.ar : x?.en);
  const filled = (x) => {
    const v = value(x);
    return Array.isArray(v) ? v.length > 0 : Boolean(v);
  };
  const on = has(product.slug);
  const step = (delta) => setActive((i) => (i + delta + images.length) % images.length);

  return (
    <div className="pdp" data-mood={division.mood}>
      <div className="container">
        <nav className="crumbs crumbs--pad" aria-label={isAr ? 'مسار التنقل' : 'Breadcrumb'}>
          <Link to={href('/')}>{t('common.home')}</Link>
          <span className="crumbs__sep" aria-hidden="true">/</span>
          <Link to={href('/catalog/')}>{t('product.breadcrumbCatalog')}</Link>
          <span className="crumbs__sep" aria-hidden="true">/</span>
          <Link to={href(`/catalog/${product.divisionSlug}/`)}>{isAr ? division.nameAr : division.name}</Link>
          <span className="crumbs__sep" aria-hidden="true">/</span>
          <span className="crumbs__current" aria-current="page">{name}</span>
        </nav>

        <nav className="pdp-toc" aria-label={isAr ? 'أقسام المنتج' : 'Product sections'}>
          {[
            ['overview', isAr ? 'نظرة عامة' : 'Overview'],
            ['characteristics', isAr ? 'الخصائص' : 'Characteristics'],
            filled(product.forms) && ['forms', isAr ? 'الأشكال' : 'Forms'],
            ['applications', isAr ? 'الاستخدامات' : 'Applications'],
            filled(product.processing) && ['processing', isAr ? 'المعالجة' : 'Processing'],
            filled(product.packaging) && ['packaging', isAr ? 'التغليف' : 'Packaging'],
            filled(product.storage) && ['storage', isAr ? 'التخزين' : 'Storage'],
            ['documents', isAr ? 'الوثائق' : 'Documents'],
            ['related', isAr ? 'منتجات ذات صلة' : 'Related'],
          ].filter(Boolean).map(([id, label]) => (
            <a key={id} href={`#${id}`} className="pdp-toc__link">{label}</a>
          ))}
        </nav>

        <div className="pdp__top">
          <div
            className="pdp__gallery"
            ref={galleryRef}
            tabIndex={0}
            role="group"
            aria-label={t('product.imageOf', { n: active + 1, total: images.length })}
          >
            <div className="gallery__main">
              <img
                src={asset(images[active])}
                alt={`${name} — ${t('product.imageOf', { n: active + 1, total: images.length })}`}
                width="900"
                height="900"
              />
              {images.length > 1 && (
                <>
                  <button type="button" className="gallery__nav gallery__nav--prev" onClick={() => step(isAr ? 1 : -1)} aria-label={t('product.galleryPrev')}>
                    <ChevronLeft size={21} aria-hidden="true" />
                  </button>
                  <button type="button" className="gallery__nav gallery__nav--next" onClick={() => step(isAr ? -1 : 1)} aria-label={t('product.galleryNext')}>
                    <ChevronRight size={21} aria-hidden="true" />
                  </button>
                </>
              )}
              <span className="gallery__count" aria-live="polite">
                {active + 1} / {images.length}
              </span>
            </div>
            {images.length > 1 && (
              <div className="gallery__thumbs" role="group" aria-label={isAr ? 'صور المنتج' : 'Product images'}>
                {images.map((src, i) => (
                  <button
                    type="button"
                    key={src}
                    className={`gallery__thumb${i === active ? ' is-on' : ''}`}
                    onClick={() => setActive(i)}
                    aria-label={t('product.imageOf', { n: i + 1, total: images.length })}
                    aria-pressed={i === active}
                  >
                    <img src={asset(src)} alt="" width="100" height="100" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="pdp__info">
            <div className="pdp__chips">
              <span className="chip chip--family">{isAr ? product.familyAr : product.family}</span>
              <span className="chip chip--mood" data-mood={division.mood}>
                {isAr ? division.nameAr : division.name}
              </span>
            </div>
            <h1 className="pdp__title">{name}</h1>
            <p className="pdp__tagline">{isAr ? product.tagline.ar : product.tagline.en}</p>
            <p className="pdp__intro">{intro}</p>

            <div className="pdp__quote">
            <div className="pdp__actions">
              <button
                type="button"
                className={`btn ${on ? 'btn--selected' : 'btn--gold'}`}
                aria-pressed={on}
                onClick={() => toggle(product.slug)}
              >
                {on ? <Check size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
                {on ? t('cta.inRfq') : t('cta.addRfq')}
              </button>
              <Link to={href('/rfq/')} className="btn btn--outline-dark">
                {t('cta.quote')} <Arrow size={15} />
              </Link>
            </div>
            <Link to={href('/contact/')} className="pdp__tds">
              {isAr ? 'اطلب صحيفة البيانات الفنية (TDS)' : 'Request the Technical Data Sheet (TDS)'} <Arrow size={14} />
            </Link>
            <p className="pdp__quoteNote">
              {isAr ? 'تُقدَّم المواصفات الموثّقة لكل منتج عند الطلب.' : 'Documented specifications are provided per product on request.'}
            </p>
            </div>

            <dl className="pdp__facts">
              <div className="pdp__fact">
                <dt>{t('product.family')}</dt>
                <dd>{isAr ? product.familyAr : product.family}</dd>
              </div>
              <div className="pdp__fact">
                <dt>{t('product.division')}</dt>
                <dd>{isAr ? division.nameAr : division.name}</dd>
              </div>
              {filled(product.origin) && (
                <div className="pdp__fact">
                  <dt>{t('product.origin')}</dt>
                  <dd>{value(product.origin)}</dd>
                </div>
              )}
              {filled(product.forms) && (
                <div className="pdp__fact">
                  <dt>{t('product.forms')}</dt>
                  <dd>{value(product.forms).join(' · ')}</dd>
                </div>
              )}
            </dl>
          </div>
        </div>

        <div className="pdp-body">
          <Reveal as="section" className="pdp-sec" id="overview">
            <h2>{t('product.overview')}</h2>
            <div>
              <p>{value(product.overview)}</p>
            </div>
          </Reveal>

          <Reveal as="section" className="pdp-sec" id="characteristics" delay={30}>
            <h2>{t('product.characteristics')}</h2>
            <ul className="feature-grid">
              {value(product.characteristics)?.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </Reveal>

          {filled(product.forms) && (
            <Reveal as="section" className="pdp-sec" id="forms" delay={40}>
              <h2>{t('product.forms')}</h2>
              <ul className="form-chips">
                {value(product.forms).map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </Reveal>
          )}

          <Reveal as="section" className="pdp-sec" id="applications" delay={50}>
            <h2>{t('product.applications')}</h2>
            <ul className="plain-list">
              {value(product.applications)?.map((x, i) => (
                <li key={x}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {x}
                </li>
              ))}
            </ul>
          </Reveal>

          {filled(product.processing) && (
            <Reveal as="section" className="pdp-sec" id="processing" delay={60}>
              <h2>{t('product.processing')}</h2>
              <div>
                <p>{value(product.processing)}</p>
              </div>
            </Reveal>
          )}

          {filled(product.packaging) && (
            <Reveal as="section" className="pdp-sec" id="packaging" delay={70}>
              <h2>{t('product.packaging')}</h2>
              <div>
                <p>{value(product.packaging)}</p>
              </div>
            </Reveal>
          )}

          {filled(product.storage) && (
            <Reveal as="section" className="pdp-sec" id="storage" delay={80}>
              <h2>{t('product.storage')}</h2>
              <div>
                <p>{value(product.storage)}</p>
              </div>
            </Reveal>
          )}

          <Reveal as="section" className="pdp-sec" id="documents" delay={90}>
            <h2>{t('product.docsTitle')}</h2>
            <div>
              <div className="tds">
                <p>{t('product.docsText')}</p>
                <Link to={href(`/rfq/?product=${product.slug}`)} className="btn btn--gold">
                  {t('product.docsCta')} <Arrow size={15} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>

        <section className="pdp-related" id="related" data-component="related">
          <div className="section-head">
            <div className="section-head__copy">
              <p className="kicker">{t('product.related', { division: isAr ? division.nameAr : division.name })}</p>
              <h2 className="h2">{t('product.relatedCta')}</h2>
            </div>
            <Link to={href(`/catalog/${division.slug}/`)} className="tlink section-head__link">
              {t('cta.viewDivision')} <Arrow size={15} />
            </Link>
          </div>
          <div className="product-grid">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      </div>

      <div className="pdp-bar">
        <span className="pdp-bar__name">{name}</span>
        <button type="button" className={`btn btn--sm ${on ? 'btn--outline-light' : 'btn--gold'}`} aria-pressed={on} onClick={() => toggle(product.slug)}>
          {on ? t('cta.inRfq') : t('cta.addRfq')}
        </button>
      </div>
    </div>
  );
}
