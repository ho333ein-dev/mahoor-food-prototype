import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { DIVISIONS, divisionBySlug, productsByDivision } from '../data/products';
import { DIVISION_COPY } from '../data/divisionCopy';
import ProductCard from '../components/products/ProductCard';
import Reveal from '../components/common/Reveal';
import NotFoundPage from './NotFoundPage';

/**
 * Division landing page, e.g. /catalog/fisheries-caviar/ — editorial header + the division's items.
 */
export default function DivisionPage() {
  const { divisionSlug } = useParams();
  const division = divisionBySlug(divisionSlug);

  if (!division) return <NotFoundPage />;

  const items = productsByDivision(division.slug);
  const number = String(DIVISIONS.findIndex((entry) => entry.slug === division.slug) + 1).padStart(2, '0');
  const families = division.families.join(' · ');

  return (
    <div className="page page--inner" data-component="division-page">
      <section className="division-head">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/catalog/">Catalogue</Link>
            <span aria-hidden="true">/</span>
            <span className="breadcrumb__current">{division.name}</span>
          </nav>

          <div className="division-head__grid">
            <Reveal className="division-head__media">
              <img src={division.image} alt="" width="1280" height="720" />
            </Reveal>
            <Reveal className="division-head__copy" delay={100}>
              <p className="eyebrow">DIVISION {number}</p>
              <h1 className="page-title">{division.name}</h1>
              <p className="page-intro">{DIVISION_COPY.en[division.slug]}</p>
              <dl className="division-head__meta">
                <div>
                  <dt>Items</dt>
                  <dd>{items.length}</dd>
                </div>
                <div>
                  <dt>Families</dt>
                  <dd>{families}</dd>
                </div>
              </dl>
              <Link to="/catalog/" className="text-link">
                <ArrowLeft size={16} className="arrow arrow--back" aria-hidden="true" />
                Back to the full catalogue
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="catalog-body">
        <div className="container">
          <div className="product-grid product-grid--catalog">
            {items.map((product, index) => (
              <Reveal key={product.slug} delay={(index % 4) * 40}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
