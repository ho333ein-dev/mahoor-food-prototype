import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Plus, X } from 'lucide-react';
import { PRODUCTS, productBySlug } from '../data/products';
import { useRfq } from '../context/RfqContext';

const UNITS = ['MT', 'kg', 'cartons'];
const INCOTERMS = ['FOB', 'CFR', 'CIF', 'Not sure'];
const COMPANY_TYPES = ['Importer', 'Distributor', 'Retail chain', 'HORECA', 'Other'];

const EMPTY_FORM = {
  company: '',
  contact: '',
  email: '',
  country: '',
  companyType: '',
  volume: '',
  unit: 'MT',
  incoterms: '',
  port: '',
  privateLabel: false,
  privateLabelNote: '',
  message: '',
  consent: false,
};

function validate(form, selected) {
  const errors = {};
  if (!form.company.trim()) errors.company = 'Enter your company name.';
  if (!form.contact.trim()) errors.contact = 'Enter the contact name.';
  if (!form.email.trim()) errors.email = 'Enter your business e-mail.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) errors.email = 'Enter a valid e-mail, e.g. name@company.com.';
  if (!form.country.trim()) errors.country = 'Enter the destination country.';
  if (selected.length === 0 && !form.message.trim()) errors.products = 'Add at least one product, or describe your requirement in the message.';
  if (!form.consent) errors.consent = 'Tick the box to preview your request.';
  return errors;
}

/**
 * Request for Quotation — front-end prototype only. No network request, no e-mail, no storage of real data.
 */
export default function RfqPage() {
  const { items: rfqItems, add, remove, clear } = useRfq();
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(EMPTY_FORM);
  const [selected, setSelected] = useState([]);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [productQuery, setProductQuery] = useState('');
  const [showSummary, setShowSummary] = useState(false);
  const initialized = useRef(false);
  const successRef = useRef(null);

  // Initialise the selection from the RFQ list and from ?product=slug.
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    const preset = searchParams.get('product');
    const initial = [...rfqItems];
    if (preset && productBySlug(preset) && !initial.includes(preset)) initial.push(preset);
    setSelected(initial);
  }, [rfqItems, searchParams]);

  const errors = validate(form, selected);
  const isValid = Object.keys(errors).length === 0;

  const suggestions = useMemo(() => {
    const q = productQuery.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter((product) => !selected.includes(product.slug))
      .filter((product) => [product.name, product.nameAr, product.family].some((value) => value.toLowerCase().includes(q)))
      .slice(0, 6);
  }, [productQuery, selected]);

  const setField = (field, value) => setForm((current) => ({ ...current, [field]: value }));
  const blur = (field) => setTouched((current) => ({ ...current, [field]: true }));
  const showError = (field) => (touched[field] || submitted) && errors[field];

  const addProduct = (slug) => {
    setSelected((current) => (current.includes(slug) ? current : [...current, slug]));
    add(slug);
    setProductQuery('');
  };

  const removeProduct = (slug) => {
    setSelected((current) => current.filter((item) => item !== slug));
    remove(slug);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setTouched({ company: true, contact: true, email: true, country: true, products: true, consent: true });
    if (!isValid) {
      const firstError = ['company', 'contact', 'email', 'country', 'products', 'consent'].find((field) => errors[field]);
      const node = firstError ? document.getElementById(`rfq-${firstError}`) : null;
      if (node) node.focus();
      return;
    }
    setShowSummary(true);
    setSubmitted(false);
    window.setTimeout(() => {
      if (successRef.current) successRef.current.focus();
    }, 30);
  };

  const reset = () => {
    setForm(EMPTY_FORM);
    setTouched({});
    setSubmitted(false);
    setShowSummary(false);
  };

  const summary = {
    products: selected.map((slug) => productBySlug(slug)).filter(Boolean),
    volume: form.volume.trim() ? `${form.volume.trim()} ${form.unit}` : '',
    incoterms: form.incoterms,
    port: form.port.trim(),
    companyType: form.companyType,
    privateLabel: form.privateLabel,
  };

  const SummaryCard = ({ live = true }) => (
    <aside className="rfq-summary" aria-label="Live summary of your request">
      <p className="eyebrow eyebrow--dark">{live ? 'LIVE SUMMARY' : 'READ-ONLY SUMMARY'}</p>
      <h2 className="rfq-summary__title">Your request</h2>

      <dl className="rfq-summary__rows">
        <div className="rfq-summary__row">
          <dt>Products</dt>
          <dd>
            {summary.products.length > 0 ? (
              <ul className="rfq-summary__list">
                {summary.products.map((product) => (
                  <li key={product.slug}>{product.name}</li>
                ))}
              </ul>
            ) : (
              <span className="rfq-summary__empty">No products added yet — add items from the catalogue or choose below.</span>
            )}
          </dd>
        </div>
        <div className="rfq-summary__row">
          <dt>Volume</dt>
          <dd>{summary.volume || <span className="rfq-summary__empty">Not specified</span>}</dd>
        </div>
        <div className="rfq-summary__row">
          <dt>Incoterms</dt>
          <dd>{summary.incoterms || <span className="rfq-summary__empty">Not selected</span>}</dd>
        </div>
        <div className="rfq-summary__row">
          <dt>Destination port</dt>
          <dd>{summary.port || <span className="rfq-summary__empty">Not specified</span>}</dd>
        </div>
        <div className="rfq-summary__row">
          <dt>Company type</dt>
          <dd>{summary.companyType || <span className="rfq-summary__empty">Not selected</span>}</dd>
        </div>
        <div className="rfq-summary__row">
          <dt>Private label</dt>
          <dd>{summary.privateLabel ? 'Interested' : <span className="rfq-summary__empty">No</span>}</dd>
        </div>
      </dl>

      <span className="gold-rule" aria-hidden="true" />
      <ul className="rfq-summary__notes">
        <li>One request, many products.</li>
        <li>No prices are shown — quotations are prepared per request.</li>
        <li>Incoterms and volumes are indicative; final terms are confirmed in the quotation.</li>
      </ul>
    </aside>
  );

  return (
    <div className="page page--inner" data-component="rfq-page">
      <section className="page-head page-head--rfq">
        <div className="container">
          <p className="eyebrow">REQUEST FOR QUOTATION</p>
          <h1 className="page-title">One request, many products.</h1>
          <p className="page-intro">
            Tell us what you need and where it is going. Quotations are prepared per request — no prices are shown on
            the site.
          </p>
        </div>
      </section>

      <section className="rfq-body">
        <div className="container rfq-grid">
          <div className="rfq-form-col">
            {showSummary ? (
              <div className="rfq-success" ref={successRef} tabIndex={-1}>
                <div className="rfq-success__banner" role="status">
                  <h2>Prototype: this request was not sent</h2>
                  <p>No data left your browser. In the production build this step would deliver the request to the sales team and show a reference number.</p>
                </div>
                <dl className="rfq-success__list">
                  <div>
                    <dt>Company</dt>
                    <dd>{form.company}</dd>
                  </div>
                  <div>
                    <dt>Contact</dt>
                    <dd>{form.contact}</dd>
                  </div>
                  <div>
                    <dt>Business e-mail</dt>
                    <dd dir="ltr">{form.email}</dd>
                  </div>
                  <div>
                    <dt>Country</dt>
                    <dd>{form.country}</dd>
                  </div>
                  <div>
                    <dt>Products</dt>
                    <dd>{summary.products.length ? summary.products.map((product) => product.name).join(', ') : '—'}</dd>
                  </div>
                  <div>
                    <dt>Volume</dt>
                    <dd>{summary.volume || '—'}</dd>
                  </div>
                  <div>
                    <dt>Incoterms</dt>
                    <dd>{summary.incoterms || '—'}</dd>
                  </div>
                  <div>
                    <dt>Destination port</dt>
                    <dd>{summary.port || '—'}</dd>
                  </div>
                  <div>
                    <dt>Private label</dt>
                    <dd>{form.privateLabel ? form.privateLabelNote || 'Interested' : 'No'}</dd>
                  </div>
                  <div>
                    <dt>Message</dt>
                    <dd>{form.message || '—'}</dd>
                  </div>
                </dl>
                <div className="rfq-success__actions">
                  <button type="button" className="btn btn--outline-dark" onClick={() => setShowSummary(false)}>
                    Back to the form
                  </button>
                  <button type="button" className="btn btn--outline-dark" onClick={reset}>
                    Start a new request
                  </button>
                </div>
              </div>
            ) : (
              <form className="rfq-form" onSubmit={handleSubmit} noValidate>
                <fieldset className="form-group">
                  <legend className="form-legend">Your company</legend>
                  <div className="form-row">
                    <div className="field">
                      <label htmlFor="rfq-company">
                        Company name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="rfq-company"
                        type="text"
                        autoComplete="organization"
                        value={form.company}
                        onChange={(event) => setField('company', event.target.value)}
                        onBlur={() => blur('company')}
                        aria-invalid={showError('company') ? 'true' : undefined}
                        aria-describedby={showError('company') ? 'err-company' : undefined}
                        className={showError('company') ? 'is-error' : form.company.trim() && touched.company ? 'is-valid' : ''}
                      />
                      {showError('company') && (
                        <p className="field-error" id="err-company" role="alert">
                          {errors.company}
                        </p>
                      )}
                    </div>
                    <div className="field">
                      <label htmlFor="rfq-contact">
                        Contact name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="rfq-contact"
                        type="text"
                        autoComplete="name"
                        value={form.contact}
                        onChange={(event) => setField('contact', event.target.value)}
                        onBlur={() => blur('contact')}
                        aria-invalid={showError('contact') ? 'true' : undefined}
                        aria-describedby={showError('contact') ? 'err-contact' : undefined}
                        className={showError('contact') ? 'is-error' : form.contact.trim() && touched.contact ? 'is-valid' : ''}
                      />
                      {showError('contact') && (
                        <p className="field-error" id="err-contact" role="alert">
                          {errors.contact}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="field">
                      <label htmlFor="rfq-email">
                        Business e-mail <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="rfq-email"
                        type="email"
                        autoComplete="email"
                        dir="ltr"
                        value={form.email}
                        onChange={(event) => setField('email', event.target.value)}
                        onBlur={() => blur('email')}
                        aria-invalid={showError('email') ? 'true' : undefined}
                        aria-describedby={showError('email') ? 'err-email' : undefined}
                        className={showError('email') ? 'is-error' : form.email.trim() && !errors.email && touched.email ? 'is-valid' : ''}
                      />
                      {showError('email') && (
                        <p className="field-error" id="err-email" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>
                    <div className="field">
                      <label htmlFor="rfq-country">
                        Country <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="rfq-country"
                        type="text"
                        autoComplete="country-name"
                        value={form.country}
                        onChange={(event) => setField('country', event.target.value)}
                        onBlur={() => blur('country')}
                        aria-invalid={showError('country') ? 'true' : undefined}
                        aria-describedby={showError('country') ? 'err-country' : undefined}
                        className={showError('country') ? 'is-error' : form.country.trim() && touched.country ? 'is-valid' : ''}
                      />
                      {showError('country') && (
                        <p className="field-error" id="err-country" role="alert">
                          {errors.country}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="field">
                    <span className="field-label" id="company-type-label">
                      Company type
                    </span>
                    <div className="choice-row" role="group" aria-labelledby="company-type-label">
                      {COMPANY_TYPES.map((type) => (
                        <button
                          key={type}
                          type="button"
                          className={`choice-chip${form.companyType === type ? ' is-selected' : ''}`}
                          aria-pressed={form.companyType === type}
                          onClick={() => setField('companyType', form.companyType === type ? '' : type)}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>
                </fieldset>

                <fieldset className="form-group">
                  <legend className="form-legend">Products</legend>
                  <div className="field">
                    <label htmlFor="rfq-products">
                      Products of interest <span aria-hidden="true">*</span>
                    </label>
                    {selected.length > 0 && (
                      <ul className="selected-chips">
                        {selected.map((slug) => {
                          const product = productBySlug(slug);
                          if (!product) return null;
                          return (
                            <li key={slug} className="chip-selected">
                              <span>{product.name}</span>
                              <button type="button" aria-label={`Remove ${product.name}`} onClick={() => removeProduct(slug)}>
                                <X size={14} aria-hidden="true" />
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    )}

                    <div className="product-picker">
                      <input
                        id="rfq-products"
                        type="search"
                        value={productQuery}
                        onChange={(event) => setProductQuery(event.target.value)}
                        placeholder="Search the catalogue to add a product"
                        autoComplete="off"
                        aria-invalid={showError('products') ? 'true' : undefined}
                        aria-describedby={showError('products') ? 'err-products' : 'hint-products'}
                        className={showError('products') ? 'is-error' : ''}
                      />
                      {suggestions.length > 0 && (
                        <ul className="suggestions">
                          {suggestions.map((product) => (
                            <li key={product.slug}>
                              <button type="button" className="chip-suggestion" onClick={() => addProduct(product.slug)}>
                                <Plus size={14} aria-hidden="true" /> {product.name}
                                <span className="chip-suggestion__meta">{product.family}</span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <p className="field-hint" id="hint-products">
                      Items you added from the catalogue appear here automatically. No minimum order is promised here.
                    </p>
                    {showError('products') && (
                      <p className="field-error" id="err-products" role="alert">
                        {errors.products}
                      </p>
                    )}
                  </div>
                </fieldset>

                <fieldset className="form-group">
                  <legend className="form-legend">Volume & terms</legend>
                  <div className="form-row">
                    <div className="field">
                      <label htmlFor="rfq-volume">Volume</label>
                      <input
                        id="rfq-volume"
                        type="text"
                        inputMode="decimal"
                        value={form.volume}
                        onChange={(event) => setField('volume', event.target.value)}
                        placeholder="e.g. 20"
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="rfq-unit">Unit</label>
                      <select id="rfq-unit" value={form.unit} onChange={(event) => setField('unit', event.target.value)}>
                        {UNITS.map((unit) => (
                          <option key={unit} value={unit}>
                            {unit}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="field">
                    <span className="field-label" id="incoterms-label">
                      Incoterms preference
                    </span>
                    <div className="choice-row" role="group" aria-labelledby="incoterms-label">
                      {INCOTERMS.map((term) => (
                        <button
                          key={term}
                          type="button"
                          className={`choice-chip${form.incoterms === term ? ' is-selected' : ''}`}
                          aria-pressed={form.incoterms === term}
                          onClick={() => setField('incoterms', form.incoterms === term ? '' : term)}
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                    <p className="field-hint">Indicative only; final terms are confirmed in the quotation.</p>
                  </div>

                  <div className="field">
                    <label htmlFor="rfq-port">Destination port</label>
                    <input
                      id="rfq-port"
                      type="text"
                      value={form.port}
                      onChange={(event) => setField('port', event.target.value)}
                      placeholder="Port or city of destination"
                    />
                  </div>
                </fieldset>

                <fieldset className="form-group">
                  <legend className="form-legend">Private label</legend>
                  <label className="checkbox-row" htmlFor="rfq-private-label">
                    <input
                      id="rfq-private-label"
                      type="checkbox"
                      checked={form.privateLabel}
                      onChange={(event) => setField('privateLabel', event.target.checked)}
                    />
                    <span>I am interested in a private-label / OEM programme</span>
                  </label>
                  {form.privateLabel && (
                    <div className="field field--spaced">
                      <label htmlFor="rfq-private-label-note">Packaging or labelling notes</label>
                      <input
                        id="rfq-private-label-note"
                        type="text"
                        value={form.privateLabelNote}
                        onChange={(event) => setField('privateLabelNote', event.target.value)}
                        placeholder="Format, label language, artwork status"
                      />
                    </div>
                  )}
                </fieldset>

                <fieldset className="form-group">
                  <legend className="form-legend">Message</legend>
                  <div className="field">
                    <label htmlFor="rfq-message">Your requirement</label>
                    <textarea
                      id="rfq-message"
                      rows={4}
                      value={form.message}
                      onChange={(event) => setField('message', event.target.value)}
                      placeholder="Target market, timing, packing preferences, anything else we should know."
                    />
                  </div>
                </fieldset>

                <div className="field">
                  <label className="checkbox-row" htmlFor="rfq-consent">
                    <input
                      id="rfq-consent"
                      type="checkbox"
                      checked={form.consent}
                      onChange={(event) => setField('consent', event.target.checked)}
                      onBlur={() => blur('consent')}
                      aria-invalid={showError('consent') ? 'true' : undefined}
                      aria-describedby={showError('consent') ? 'err-consent' : undefined}
                    />
                    <span>Prototype only — data is not sent. I understand nothing is transmitted or stored.</span>
                  </label>
                  {showError('consent') && (
                    <p className="field-error" id="err-consent" role="alert">
                      {errors.consent}
                    </p>
                  )}
                </div>

                <div className="rfq-form__actions">
                  <button type="submit" className="btn btn--primary">
                    Preview request
                  </button>
                  <button
                    type="button"
                    className="btn btn--outline-dark"
                    onClick={() => {
                      setSelected([]);
                      clear();
                    }}
                  >
                    Clear selected products
                  </button>
                </div>
                <p className="rfq-form__foot">Prototype: this request is not sent, e-mailed or stored.</p>
              </form>
            )}
          </div>

          <div className="rfq-summary-col">
            <SummaryCard live={!showSummary} />
          </div>
        </div>
      </section>
    </div>
  );
}
