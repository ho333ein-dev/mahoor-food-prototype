import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Copy, Download, Plus, X } from 'lucide-react';
import { useRfq } from '../context/RfqContext';
import { useLocale } from '../lib/locale';
import { useSeo, truncate } from '../lib/site';
import { PRODUCTS, productBySlug } from '../data/products';

const TYPES = ['importer', 'distributor', 'retail', 'horeca', 'other'];
const UNITS = ['MT', 'kg', 'cartons'];
const PACKS = ['notSure', 'bulk', 'retail', 'foodservice', 'buyers'];
const INCOTERMS = ['FOB', 'CFR', 'CIF', 'notSure'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const EMPTY = {
  company: '',
  contact: '',
  email: '',
  country: '',
  type: '',
  volume: '',
  unit: 'MT',
  packaging: 'notSure',
  incoterms: 'notSure',
  port: '',
  privateLabel: false,
  privateLabelNote: '',
  message: '',
  consent: false,
};

const FIELD_ORDER = ['company', 'contact', 'email', 'country', 'products', 'volume', 'consent'];

function validate(v, count, t) {
  const e = {};
  if (!v.company.trim()) e.company = t('rfq.err.company');
  if (!v.contact.trim()) e.contact = t('rfq.err.contact');
  if (!EMAIL_RE.test(v.email.trim())) e.email = t('rfq.err.email');
  if (!v.country.trim()) e.country = t('rfq.err.country');
  if (!count) e.products = t('rfq.err.products');
  if (v.volume.trim() && !/^\d+([.,]\d+)?$/.test(v.volume.trim())) e.volume = t('rfq.err.volume');
  if (!v.consent) e.consent = t('rfq.err.consent');
  return e;
}

const fieldId = (k) => (k === 'products' ? 'rfq-product-search' : k === 'consent' ? 'rfq-consent' : `rfq-${k}`);

function SummaryRows({ v, items, t, isAr }) {
  const typeLabel = v.type ? t(`rfq.type.${v.type}`) : null;
  const packLabel = t(`rfq.pack.${v.packaging}`);
  const incoLabel = v.incoterms === 'notSure' ? t('rfq.incoterms.notSure') : v.incoterms;
  const volume = v.volume.trim() ? `${v.volume.trim()} ${v.unit === 'MT' ? t('rfq.unit.MT') : t(`rfq.unit.${v.unit}`)}` : null;
  const rows = [
    ['company', t('rfq.summary.company'), v.company.trim()],
    ['contact', t('rfq.summary.contact'), v.contact.trim()],
    ['email', t('rfq.summary.email'), v.email.trim()],
    ['country', t('rfq.summary.country'), v.country.trim()],
    ['type', t('rfq.summary.type'), typeLabel],
    ['volume', t('rfq.summary.volume'), volume],
    ['packaging', t('rfq.summary.packaging'), packLabel],
    ['incoterms', t('rfq.summary.incoterms'), incoLabel],
    ['port', t('rfq.summary.port'), v.port.trim()],
    ['privateLabel', t('rfq.summary.privateLabel'), v.privateLabel ? v.privateLabelNote.trim() || (isAr ? 'نعم' : 'Yes') : null],
    ['message', t('rfq.summary.message'), v.message.trim()],
  ];
  return (
    <>
      <div className="rfq-card__row">
        <dt>{t('rfq.summary.products')}</dt>
        <dd>
          {items.length === 0 ? (
            <span style={{ color: 'rgba(250,249,246,.42)' }}>{t('rfq.summary.notGiven')}</span>
          ) : (
            <ul className="rfq-card__list">
              {items.map((slug) => {
                const p = productBySlug(slug);
                return <li key={slug}>{p ? (isAr ? p.name.ar : p.name.en) : slug}</li>;
              })}
            </ul>
          )}
        </dd>
      </div>
      {rows.map(([k, label, val]) => (
        <div className="rfq-card__row" key={k}>
          <dt>{label}</dt>
          <dd className={!val ? 'is-empty' : undefined}>{val || t('rfq.summary.notGiven')}</dd>
        </div>
      ))}
    </>
  );
}

export default function RfqPage() {
  const { lang, isAr, href, t } = useLocale();
  const { items, add, remove, clear } = useRfq();
  const [params] = useSearchParams();
  const [v, setV] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [snapshot, setSnapshot] = useState(null);
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const successRef = useRef(null);
  const preset = params.get('product');

  const path = isAr ? '/ar/rfq/' : '/rfq/';
  useSeo({
    lang,
    title: isAr ? 'اطلب عرض سعر — ماهور فود' : 'Request a quotation — Mahoor Food',
    description: truncate(t('rfq.lead'), 158),
    path,
  });

  useEffect(() => {
    if (preset && productBySlug(preset)) add(preset);
  }, [preset, add]);

  useEffect(() => {
    if (snapshot && successRef.current) successRef.current.focus();
  }, [snapshot]);

  const errors = validate(v, items.length, t);
  const shown = (k) => Boolean(errors[k]) && (attempted || touched[k]);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter((p) => !items.includes(p.slug))
      .filter((p) =>
        [p.name.en, p.name.ar, p.tagline.en, p.tagline.ar, p.family, p.familyAr].join(' ').toLowerCase().includes(q),
      )
      .slice(0, 7);
  }, [query, items]);

  const set = (k, val) => setV((prev) => ({ ...prev, [k]: val }));
  const blur = (k) => setTouched((prev) => ({ ...prev, [k]: true }));

  const onSubmit = (e) => {
    e.preventDefault();
    setAttempted(true);
    const errs = validate(v, items.length, t);
    const first = FIELD_ORDER.find((k) => errs[k]);
    if (first) {
      const el = document.getElementById(fieldId(first));
      if (el) el.focus();
      return;
    }
    setSnapshot({ v: { ...v }, items: [...items] });
  };

  const backToForm = () => {
    setSnapshot(null);
    setAttempted(false);
  };
  const clearAll = () => {
    clear();
    setSnapshot(null);
    setAttempted(false);
    setV(EMPTY);
    setTouched({});
  };

  const shortlistText = () => {
    const lines = items.map((slug, i) => {
      const p = productBySlug(slug);
      if (!p) return `${i + 1}. ${slug}`;
      const div = isAr ? p.familyAr : p.family;
      return `${i + 1}. ${isAr ? p.name.ar : p.name.en} — ${div}`;
    });
    return `${isAr ? 'قائمة المنتجات المختارة — ماهور فود' : 'Mahoor Food — selected product shortlist'}\n${lines.join('\n')}`;
  };

  const copyShortlist = async () => {
    try {
      await navigator.clipboard.writeText(shortlistText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const downloadCsv = () => {
    const rows = [['#', 'Product (EN)', 'Product (AR)', 'Division', 'Family', 'Product URL']];
    items.forEach((slug, i) => {
      const p = productBySlug(slug);
      if (!p) return;
      rows.push([String(i + 1), p.name.en, p.name.ar, p.divisionSlug, p.family, `https://mahoorfood.com/product/${p.slug}/`]);
    });
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\r\n');
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mahoor-food-rfq-shortlist.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const inputCls = (k) => `rfq-${k}${shown(k) ? ' is-err' : ''}`;
  const stateCls = (k, val) => {
    if (shown(k)) return 'is-err';
    if (touched[k] && val.trim() && !errors[k]) return 'is-ok';
    return '';
  };

  return (
    <>
      <section className="page-hero" data-component="rfq-hero">
        <div className="container">
          <nav className="crumbs crumbs--light" aria-label={isAr ? 'مسار التنقل' : 'Breadcrumb'}>
            <Link to={href('/')}>{t('common.home')}</Link>
            <span className="crumbs__sep" aria-hidden="true">/</span>
            <span className="crumbs__current" aria-current="page">{t('rfq.title')}</span>
          </nav>
          <p className="kicker kicker--dark" style={{ marginTop: 26 }}>{t('rfq.eyebrow')}</p>
          <h1 className="page-hero__title">{t('rfq.title')}</h1>
          <p className="page-hero__lead">{t('rfq.lead')}</p>
        </div>
      </section>

      <div className="container rfq-layout">
        {snapshot ? (
          <section className="rfq-success rfq-form" ref={successRef} tabIndex={-1} aria-live="polite" data-component="rfq-success">
            <div className="rfq-success__banner">
              <CheckCircle2 size={26} aria-hidden="true" />
              <div>
                <h2>{t('rfq.success.title')}</h2>
                <p>{t('rfq.success.text')}</p>
              </div>
            </div>
            <dl className="rfq-success__list">
              <div>
                <dt>{t('rfq.summary.products')}</dt>
                <dd>
                  {snapshot.items.map((slug) => {
                    const p = productBySlug(slug);
                    return <div key={slug}>{p ? (isAr ? p.name.ar : p.name.en) : slug}</div>;
                  })}
                </dd>
              </div>
              {[
                [t('rfq.summary.company'), snapshot.v.company],
                [t('rfq.summary.contact'), snapshot.v.contact],
                [t('rfq.summary.email'), snapshot.v.email],
                [t('rfq.summary.country'), snapshot.v.country],
                [t('rfq.summary.type'), snapshot.v.type ? t(`rfq.type.${snapshot.v.type}`) : ''],
                [
                  t('rfq.summary.volume'),
                  snapshot.v.volume ? `${snapshot.v.volume} ${snapshot.v.unit === 'MT' ? t('rfq.unit.MT') : t(`rfq.unit.${snapshot.v.unit}`)}` : '',
                ],
                [t('rfq.summary.packaging'), t(`rfq.pack.${snapshot.v.packaging}`)],
                [t('rfq.summary.incoterms'), snapshot.v.incoterms === 'notSure' ? t('rfq.incoterms.notSure') : snapshot.v.incoterms],
                [t('rfq.summary.port'), snapshot.v.port],
                [t('rfq.summary.privateLabel'), snapshot.v.privateLabel ? snapshot.v.privateLabelNote || (isAr ? 'نعم' : 'Yes') : ''],
                [t('rfq.summary.message'), snapshot.v.message],
              ]
                .filter(([, val]) => val && String(val).trim())
                .map(([label, val]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{val}</dd>
                  </div>
                ))}
            </dl>
            <div className="rfq-success__actions">
              <button type="button" className="btn btn--navy" onClick={backToForm}>
                {t('rfq.btn.back')}
              </button>
              <button type="button" className="btn btn--outline-dark" onClick={clearAll}>
                {t('rfq.btn.clearAll')}
              </button>
            </div>
          </section>
        ) : (
          <form className="rfq-form" noValidate onSubmit={onSubmit} data-component="rfq-form">
            <fieldset className="fset">
              <legend className="legend">
                <span>01</span> {t('rfq.step.company')}
              </legend>
              <div className="frow">
                <div className="f">
                  <label htmlFor="rfq-company">
                    {t('rfq.field.company')} <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="rfq-company"
                    type="text"
                    autoComplete="organization"
                    placeholder={t('rfq.ph.company')}
                    value={v.company}
                    onChange={(e) => set('company', e.target.value)}
                    onBlur={() => blur('company')}
                    className={stateCls('company', v.company)}
                    aria-invalid={Boolean(shown('company'))}
                    aria-describedby={shown('company') ? 'err-company' : undefined}
                    required
                  />
                  {shown('company') && (
                    <p className="f__err" id="err-company">
                      {errors.company}
                    </p>
                  )}
                </div>
                <div className="f">
                  <label htmlFor="rfq-contact">
                    {t('rfq.field.contact')} <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="rfq-contact"
                    type="text"
                    autoComplete="name"
                    placeholder={t('rfq.ph.contact')}
                    value={v.contact}
                    onChange={(e) => set('contact', e.target.value)}
                    onBlur={() => blur('contact')}
                    className={stateCls('contact', v.contact)}
                    aria-invalid={Boolean(shown('contact'))}
                    aria-describedby={shown('contact') ? 'err-contact' : undefined}
                    required
                  />
                  {shown('contact') && (
                    <p className="f__err" id="err-contact">
                      {errors.contact}
                    </p>
                  )}
                </div>
                <div className="f">
                  <label htmlFor="rfq-email">
                    {t('rfq.field.email')} <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="rfq-email"
                    type="email"
                    dir="ltr"
                    autoComplete="email"
                    placeholder={t('rfq.ph.email')}
                    value={v.email}
                    onChange={(e) => set('email', e.target.value)}
                    onBlur={() => blur('email')}
                    className={stateCls('email', v.email)}
                    aria-invalid={Boolean(shown('email'))}
                    aria-describedby={shown('email') ? 'err-email' : undefined}
                    required
                  />
                  {shown('email') && (
                    <p className="f__err" id="err-email">
                      {errors.email}
                    </p>
                  )}
                </div>
                <div className="f">
                  <label htmlFor="rfq-country">
                    {t('rfq.field.country')} <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="rfq-country"
                    type="text"
                    autoComplete="country-name"
                    placeholder={t('rfq.ph.country')}
                    value={v.country}
                    onChange={(e) => set('country', e.target.value)}
                    onBlur={() => blur('country')}
                    className={stateCls('country', v.country)}
                    aria-invalid={Boolean(shown('country'))}
                    aria-describedby={shown('country') ? 'err-country' : undefined}
                    required
                  />
                  {shown('country') && (
                    <p className="f__err" id="err-country">
                      {errors.country}
                    </p>
                  )}
                </div>
              </div>

              <div className="f">
                <span className="flabel" id="rfq-type-label">
                  {t('rfq.field.companyType')}
                </span>
                <div className="choices" role="radiogroup" aria-labelledby="rfq-type-label">
                  {TYPES.map((k) => (
                    <button
                      key={k}
                      type="button"
                      role="radio"
                      aria-checked={v.type === k}
                      className={`choice${v.type === k ? ' is-on' : ''}`}
                      onClick={() => set('type', v.type === k ? '' : k)}
                    >
                      {t(`rfq.type.${k}`)}
                    </button>
                  ))}
                </div>
              </div>
            </fieldset>

            <fieldset className="fset">
              <legend className="legend">
                <span>02</span> {t('rfq.step.need')}
              </legend>

              <div className="f">
                <label htmlFor="rfq-product-search">
                  {t('rfq.field.products')} <span aria-hidden="true">*</span>
                </label>
                <p className="f__hint">{t('rfq.field.productsHint')}</p>
                {items.length > 0 && (
                  <ul className="selchips" aria-label={t('rfq.field.products')}>
                    {items.map((slug) => {
                      const p = productBySlug(slug);
                      const nm = p ? (isAr ? p.name.ar : p.name.en) : slug;
                      return (
                        <li key={slug} className="selchip">
                          {nm}
                          <button type="button" aria-label={t('rfq.btn.remove', { name: nm })} onClick={() => remove(slug)}>
                            <X size={15} aria-hidden="true" />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
                {items.length > 0 && (
                  <div className="selshort" role="group" aria-label={isAr ? 'أدوات قائمة المنتجات' : 'Shortlist tools'}>
                    <button type="button" className="selshort__btn" onClick={downloadCsv}>
                      <Download size={14} aria-hidden="true" /> {isAr ? 'تنزيل CSV للقائمة' : 'Download CSV shortlist'}
                    </button>
                    <button type="button" className="selshort__btn" onClick={copyShortlist}>
                      <Copy size={14} aria-hidden="true" /> {copied ? (isAr ? 'تم النسخ' : 'Copied') : (isAr ? 'نسخ القائمة' : 'Copy shortlist')}
                    </button>
                    <span className="selshort__note" role="status" aria-live="polite">
                      {copied ? (isAr ? 'نُسخت القائمة — لا تتضمّن أي بيانات شخصية.' : 'Shortlist copied — no personal data included.') : ''}
                    </span>
                  </div>
                )}
                <div className="cat-search" style={{ maxWidth: 'none' }}>
                  <input
                    id="rfq-product-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t('rfq.field.productSearchPlaceholder')}
                    aria-label={t('rfq.field.productSearch')}
                    aria-invalid={Boolean(shown('products'))}
                    aria-describedby={shown('products') ? 'err-products' : undefined}
                    autoComplete="off"
                    style={{ paddingInlineStart: 16 }}
                  />
                </div>
                {suggestions.length > 0 && (
                  <ul className="suggest" aria-label={t('rfq.field.productSearch')}>
                    {suggestions.map((p) => (
                      <li key={p.slug}>
                        <button
                          type="button"
                          onClick={() => {
                            add(p.slug);
                            setQuery('');
                          }}
                        >
                          <span className="suggest__name">
                            <Plus size={14} aria-hidden="true" style={{ display: 'inline', verticalAlign: '-2px', marginInlineEnd: 6 }} />
                            {isAr ? p.name.ar : p.name.en}
                          </span>
                          <span className="suggest__meta">{isAr ? p.familyAr : p.family}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                {shown('products') && (
                  <p className="f__err" id="err-products">
                    {errors.products}
                  </p>
                )}
                {items.length > 0 && (
                  <button type="button" className="tlink tlink--sm" onClick={clear} style={{ marginTop: 8, background: 'none', border: 0, padding: 0 }}>
                    {t('rfq.btn.clearProducts')}
                  </button>
                )}
              </div>
            </fieldset>

            <fieldset className="fset">
              <legend className="legend">
                <span>03</span> {t('rfq.step.shipment')}
              </legend>

              <div className="frow">
                <div className="f">
                  <label htmlFor="rfq-volume">{t('rfq.field.volume')}</label>
                  <input
                    id="rfq-volume"
                    type="text"
                    inputMode="decimal"
                    placeholder={t('rfq.ph.volume')}
                    value={v.volume}
                    onChange={(e) => set('volume', e.target.value)}
                    onBlur={() => blur('volume')}
                    className={stateCls('volume', v.volume)}
                    aria-invalid={Boolean(shown('volume'))}
                    aria-describedby={shown('volume') ? 'err-volume' : undefined}
                  />
                  {shown('volume') && (
                    <p className="f__err" id="err-volume">
                      {errors.volume}
                    </p>
                  )}
                </div>
                <div className="f">
                  <label htmlFor="rfq-unit">{t('rfq.field.unit')}</label>
                  <select id="rfq-unit" value={v.unit} onChange={(e) => set('unit', e.target.value)}>
                    {UNITS.map((u) => (
                      <option key={u} value={u}>
                        {t(`rfq.unit.${u}`)}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="f">
                  <label htmlFor="rfq-packaging">{t('rfq.field.packaging')}</label>
                  <select id="rfq-packaging" value={v.packaging} onChange={(e) => set('packaging', e.target.value)}>
                    {PACKS.map((p) => (
                      <option key={p} value={p}>
                        {t(`rfq.pack.${p}`)}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="f">
                  <label htmlFor="rfq-port">{t('rfq.field.port')}</label>
                  <input
                    id="rfq-port"
                    type="text"
                    placeholder={t('rfq.ph.port')}
                    value={v.port}
                    onChange={(e) => set('port', e.target.value)}
                  />
                </div>
              </div>

              <div className="f">
                <span className="flabel" id="rfq-inco-label">
                  {t('rfq.field.incoterms')}
                </span>
                <p className="f__hint">{t('rfq.field.incotermsHint')}</p>
                <div className="choices" role="radiogroup" aria-labelledby="rfq-inco-label">
                  {INCOTERMS.map((k) => (
                    <button
                      key={k}
                      type="button"
                      role="radio"
                      aria-checked={v.incoterms === k}
                      className={`choice${v.incoterms === k ? ' is-on' : ''}`}
                      onClick={() => set('incoterms', k)}
                    >
                      {t(`rfq.incoterms.${k}`)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="f">
                <label className="check" htmlFor="rfq-privateLabel">
                  <input
                    id="rfq-privateLabel"
                    type="checkbox"
                    checked={v.privateLabel}
                    onChange={(e) => set('privateLabel', e.target.checked)}
                  />
                  <span>{t('rfq.field.privateLabel')}</span>
                </label>
                {v.privateLabel && (
                  <div className="f" style={{ marginTop: 4 }}>
                    <label htmlFor="rfq-privateLabelNote">{t('rfq.field.privateLabelNote')}</label>
                    <input
                      id="rfq-privateLabelNote"
                      type="text"
                      placeholder={t('rfq.ph.privateLabel')}
                      value={v.privateLabelNote}
                      onChange={(e) => set('privateLabelNote', e.target.value)}
                    />
                  </div>
                )}
              </div>
            </fieldset>

            <fieldset className="fset">
              <legend className="legend">
                <span>04</span> {t('rfq.step.message')}
              </legend>
              <div className="f">
                <label htmlFor="rfq-message">{t('rfq.field.message')}</label>
                <textarea
                  id="rfq-message"
                  placeholder={t('rfq.field.messagePlaceholder')}
                  value={v.message}
                  onChange={(e) => set('message', e.target.value)}
                  rows={5}
                />
              </div>
              <div className="f">
                <label className="check" htmlFor="rfq-consent">
                  <input
                    id="rfq-consent"
                    type="checkbox"
                    checked={v.consent}
                    onChange={(e) => set('consent', e.target.checked)}
                    onBlur={() => blur('consent')}
                    aria-invalid={Boolean(shown('consent'))}
                    aria-describedby={shown('consent') ? 'err-consent' : undefined}
                  />
                  <span>{t('rfq.field.consent')}</span>
                </label>
                {shown('consent') && (
                  <p className="f__err" id="err-consent">
                    {errors.consent}
                  </p>
                )}
              </div>
            </fieldset>

            <div className="rfq-actions">
              <button type="submit" className="btn btn--gold">
                {t('rfq.btn.preview')}
              </button>
            </div>
            <p className="rfq-foot">{t('rfq.aside.foot')}</p>
          </form>
        )}

        <aside className="rfq-side">
          {!snapshot && (
            <div className="rfq-card" data-component="rfq-summary" aria-live="polite">
              <p className="kicker kicker--dark kicker--plain">{t('rfq.summary.eyebrow')}</p>
              <h2 className="rfq-card__title">{t('rfq.summary.title')}</h2>
              <dl className="rfq-card__rows">
                <SummaryRows v={v} items={items} t={t} isAr={isAr} />
              </dl>
              <ul className="rfq-card__notes">
                <li>{t('rfq.notes.one')}</li>
                <li>{t('rfq.notes.two')}</li>
                <li>{t('rfq.notes.three')}</li>
              </ul>
            </div>
          )}
          <div className="rfq-aside">
            <h3>{t('rfq.aside.title')}</h3>
            <ul>
              <li>{t('rfq.aside.one')}</li>
              <li>{t('rfq.aside.two')}</li>
              <li>{t('rfq.aside.three')}</li>
            </ul>
            <p className="rfq-aside__foot">{t('rfq.aside.foot')}</p>
          </div>
        </aside>
      </div>
    </>
  );
}
