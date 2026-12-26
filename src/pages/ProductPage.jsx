import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { DIVISIONS, PRODUCTS, productBySlug } from '../data/products';
import { useRfq } from '../context/RfqContext';
import ProductCard from '../components/products/ProductCard';
import InternalChip from '../components/common/InternalChip';
import Reveal from '../components/common/Reveal';
import NotFoundPage from './NotFoundPage';

// Only copy that the current website states is used here.
const OVERVIEWS = {
  'beluga-caviar-red-caviar': [
    'Beluga caviar and red caviar supplied together as one range for wholesale and food-service buyers.',
    'On the current website the caviar is described as sourced from salmon and beluga and presented as a gourmet ingredient for the table. Grades, sizes, packaging and origin statements are still being confirmed for this prototype.',
  ],
};

const SPEC_ROWS = ['Grade', 'Size', 'Origin', 'Processing', 'Shelf life', 'Storage'];
const PACKAGING_ROWS = ['Net weight', 'Carton', 'Private label'];

/**
 * Product detail template. Unverified values render as the internal NEEDS CLIENT CONFIRMATION chip.
 */
export default function ProductPage() {
  const { slug } = useParams();
  const product = productBySlug(slug);
  const { has, toggle } = useRfq();
  const [active, setActive] = useState(0);
  const galleryRef = useRef(null);

  useEffect(() => {
    setActive(0);
  }, [slug]);

  if (!product) return <NotFoundPage />;

  const selected = has(product.slug);
  const images = product.images;
  const current = Math.min(active, Math.max(images.length - 1, 0));
  const division = DIVISIONS.find((entry) => entry.slug === product.divisionSlug);
  const isCatalogue = product.source === 'catalogue';
  const overview = OVERVIEWS[product.slug] || [
    `Part of the ${product.family} family within ${product.division}.`,
    'A product-specific overview is being written with the client. Specifications, packaging and origin below are marked for confirmation.',
  ];

  const related = PRODUCTS.filter((entry) => entry.divisionSlug === product.divisionSlug && entry.slug !== product.slug)
    .sort((a, b) => (b.images.length > 0 ? 1 : 0) - (a.images.length > 0 ? 1 : 0))
    .slice(0, 3);

  const go = (delta) => {
    if (images.length < 2) return;
    setActive((index) => (index + delta + images.length) % images.length);
  };

  const onGalleryKey = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      go(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      go(-1);
    }
  };

  return (
    <div className="page page--inner" data-component="product-page">
      <div className="container">
        <div className="notice-bar" role="note">
          <span>Prototype draft · unverified values are marked</span> <InternalChip />
        </div>

        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/catalog/">Catalogue</Link>
          <span aria-hidden="true">/</span>
          <Link to={`/catalog/${division.slug}/`}>{division.name}</Link>
          <span aria-hidden="true">/</span>
          <span className="breadcrumb__current">{product.name}</span>
        </nav>

        <div className="pdp__top">
          <div
            className="pdp__gallery"
            ref={galleryRef}
            tabIndex={0}
            role="group"
            aria-label={`${product.name} image gallery`}
            onKeyDown={onGalleryKey}
          >
            <div className="gallery-main">
              {images.length > 0 ? (
                <img
                  src={images[current]}
                  alt={`${product.name} — image ${current + 1} of ${images.length}`}
                  width="800"
                  height="1000"
                />
              ) : (
                <span className="gallery-main__monogram" aria-hidden="true">
                  {product.name.trim().charAt(0)}
                </span>
              )}

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    className="gallery-nav gallery-nav--prev"
                    aria-label="Previous image"
                    onClick={() => go(-1)}
                  >
                    <ChevronLeft size={22} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="gallery-nav gallery-nav--next"
                    aria-label="Next image"
                    onClick={() => go(1)}
                  >
                    <ChevronRight size={22} aria-hidden="true" />
                  </button>
                </>
              )}

              {images.length > 0 && (
                <span className="gallery-counter" aria-hidden="true">
                  {current + 1} / {images.length}
                </span>
              )}
            </div>

            {images.length > 1 && (
              <div className="gallery-thumbs">
                {images.map((src, index) => (
                  <button
                    key={src}
                    type="button"
                    className={`gallery-thumb${index === current ? ' is-active' : ''}`}
                    aria-label={`Show image ${index + 1}`}
                    aria-current={index === current ? 'true' : undefined}
                    onClick={() => setActive(index)}
                  >
                    <img src={src} alt="" width="144" height="180" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="pdp__buy">
            <div className="pdp__chips">
              <span className="chip chip--family">{product.family}</span>
              {isCatalogue && <span className="chip chip--catalogue">Catalogue item</span>}
            </div>
            <h1 className="pdp__title">{product.name}</h1>
            <p className="pdp__lead">{overview[0]}</p>

            <div className="pdp__actions">
              <button
                type="button"
                className={`btn ${selected ? 'btn--primary' : 'btn--outline-dark'}`}
                aria-pressed={selected}
                onClick={() => toggle(product.slug)}
              >
                {selected ? (
                  <>
                    <Check size={18} aria-hidden="true" /> In RFQ list
                  </>
                ) : (
                  'Add to RFQ'
                )}
              </button>
              <Link to={`/rfq/?product=${product.slug}`} className="btn btn--primary">
                Request a quotation
              </Link>
            </div>

            <p className="pdp__note">
              No prices are shown — quotations are prepared per request. Add this product to a list and send one request
              for several items.
            </p>
          </div>
        </div>

        <div className="pdp__sections">
          <Reveal as="section" className="pdp-section">
            <h2>Overview</h2>
            {overview.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal as="section" className="pdp-section">
            <h2>Specifications</h2>
            <dl className="spec-table">
              {SPEC_ROWS.map((label) => (
                <div className="spec-row" key={label}>
                  <dt>{label}</dt>
                  <dd>
                    <InternalChip />
                  </dd>
                </div>
              ))}
            </dl>
            <p className="pdp-section__foot">Values are supplied per product by the client before publication.</p>
          </Reveal>

          <Reveal as="section" className="pdp-section">
            <h2>Packaging</h2>
            <dl className="spec-table">
              {PACKAGING_ROWS.map((label) => (
                <div className="spec-row" key={label}>
                  <dt>{label}</dt>
                  <dd>
                    <InternalChip />
                  </dd>
                </div>
              ))}
            </dl>
            <p className="pdp-section__foot">Private-label formats are discussed per product in the quotation.</p>
          </Reveal>

          <Reveal as="section" className="pdp-section">
            <h2>Origin</h2>
            <p>
              Iran. The exact origin statement for this product — region, water body or production site — is under
              confirmation with the client.
            </p>
            <p>
              <InternalChip />
            </p>
          </Reveal>

          <Reveal as="section" className="pdp-section">
            <h2>Certificates</h2>
            <p>
              No certificates are displayed for this product. The certification register is being verified before
              publication; a document will appear here only once issuer, number, scope and validity are confirmed.
            </p>
            <p>
              <InternalChip />
            </p>
          </Reveal>
        </div>

        {related.length > 0 && (
          <section className="pdp-related" aria-labelledby="related-title">
            <div className="section-head section-head--row">
              <h2 id="related-title" className="section-title">
                More from {division.name}
              </h2>
              <Link to={`/catalog/${division.slug}/`} className="text-link">
                View division
                <ArrowRight size={16} className="arrow" aria-hidden="true" />
              </Link>
            </div>
            <div className="product-grid product-grid--related">
              {related.map((entry) => (
                <ProductCard key={entry.slug} product={entry} />
              ))}
            </div>
          </section>
        )}
      </div>

      <div className="sticky-bar" data-component="sticky-rfq-bar">
        <span className="sticky-bar__name">{product.name}</span>
        <button
          type="button"
          className={`btn ${selected ? 'btn--outline-light' : 'btn--primary'} btn--sm`}
          aria-pressed={selected}
          onClick={() => toggle(product.slug)}
        >
          {selected ? 'In RFQ list' : 'Add to RFQ'}
        </button>
      </div>
    </div>
  );
}
