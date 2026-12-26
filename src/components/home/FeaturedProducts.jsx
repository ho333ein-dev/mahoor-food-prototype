import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProductCard from '../products/ProductCard';
import Reveal from '../common/Reveal';
import { PRODUCTS } from '../../data/products';

const FEATURED_SLUGS = [
  'beluga-caviar-red-caviar',
  'beluga',
  'salmon',
  'vannamei-shrimp',
  'mamai-almonds',
  'persian-gaz',
  'honey',
  'pomegranate-paste',
];

const FEATURED = FEATURED_SLUGS.map((slug) => PRODUCTS.find((product) => product.slug === slug)).filter(Boolean);

/**
 * Eight photographed lines from across the five divisions.
 */
export default function FeaturedProducts({ t, lang }) {
  return (
    <section className="section featured" id="featured" data-component="featured-products">
      <div className="container">
        <Reveal className="section-head section-head--row">
          <div>
            <p className="eyebrow">{t.featured.eyebrow}</p>
            <h2 className="section-title">{t.featured.title}</h2>
            <p className="section-intro">{t.featured.intro}</p>
          </div>
          <Link to="/catalog/" className="text-link section-head__link">
            {t.featured.viewAll}
            <ArrowRight size={16} className="arrow" aria-hidden="true" />
          </Link>
        </Reveal>

        <div className="product-grid product-grid--featured">
          {FEATURED.map((product, index) => (
            <Reveal key={product.slug} delay={(index % 4) * 70}>
              <ProductCard product={product} lang={lang} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
