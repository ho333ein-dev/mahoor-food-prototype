import { Link } from 'react-router-dom';

/**
 * Designed catch-all for unknown routes.
 */
export default function NotFoundPage() {
  return (
    <div className="page page--inner not-found" data-component="not-found-page">
      <div className="container not-found__inner">
        <p className="eyebrow">404 · PAGE NOT FOUND</p>
        <h1 className="page-title">This page is not in the catalogue.</h1>
        <p className="page-intro">
          The address may have changed while the prototype is being assembled. Start again from the catalogue, or open
          the quotation form.
        </p>
        <div className="not-found__actions">
          <Link to="/catalog/" className="btn btn--primary">
            Open the catalogue
          </Link>
          <Link to="/" className="btn btn--outline-dark">
            Back to the homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
