import { useEffect } from 'react';

const BASE = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
const SITE_NAME = 'Mahoor Food';
const DEFAULT_IMAGE = '/assets/images/editorial/hero-desktop.webp';

/** Prefix a public asset path with the deployment base (works at / and under /mahoor-food-v2/). */
export const asset = (p) => (typeof p === 'string' && p.startsWith('/') ? `${BASE}${p}` : p);

const upsertMeta = (attr, key, content) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const upsertLink = (rel, href) => {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
};

/**
 * Per-route document head: title, description, canonical, Open Graph, Twitter and one JSON-LD block.
 * `path` is the router path without the deployment base (e.g. '/product/beluga/' or '/ar/product/beluga/').
 */
export function useSeo({ lang = 'en', title, description, path = '/', type = 'website', image, jsonLd }) {
  const ld = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    const origin = window.location.origin;
    const url = `${origin}${BASE}${path}`;
    const img = `${origin}${asset(image || DEFAULT_IMAGE)}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertLink('canonical', url);
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:image', img);
    upsertMeta('property', 'og:locale', lang === 'ar' ? 'ar_AR' : 'en_US');
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', img);

    let script = document.getElementById('page-jsonld');
    if (ld) {
      if (!script) {
        script = document.createElement('script');
        script.type = 'application/ld+json';
        script.id = 'page-jsonld';
        document.head.appendChild(script);
      }
      script.textContent = ld;
    } else if (script) {
      script.remove();
    }
  }, [title, description, path, type, image, lang, ld]);
}

const origin = () => (typeof window !== 'undefined' ? window.location.origin : '');

export const organizationSchema = (lang) => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Mahoor Food',
  alternateName: lang === 'ar' ? 'ماهور فود' : 'Mahoor Bam Iran',
  url: `${origin()}${BASE}/`,
  logo: `${origin()}${asset('/assets/images/catalogues/catalogue-fisheries-cover.jpg')}`,
  description:
    lang === 'ar'
      ? 'شركة تجارة وتصدير أغذية إيرانية مقرّها شهركرد، تقدّم خمسة أقسام: الأسماك والكافيار، والفواكه المجفّفة والمكسرات، والزعفران والمنتجات الخاصة، والأغذية المعلّبة والمصنّعة، والعصائر والرحيق.'
      : 'Iranian food trading and export house based in Shahrekord, presenting five divisions: Fisheries & Caviar, Dried Fruits & Nuts, Saffron & Speciality, Canned & Processed Foods, and Juices & Nectars.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Shahrekord',
    addressRegion: 'Chaharmahal and Bakhtiari',
    addressCountry: 'IR',
  },
  knowsLanguage: ['en', 'ar', 'ru', 'tr'],
});

export const productSchema = ({ lang, product, path, description }) => {
  const name = lang === 'ar' ? product.name.ar : product.name.en;
  const imgs = (product.images && product.images.length ? product.images : [product.fallbackImage]).slice(0, 4);
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description,
    category: product.family,
    brand: { '@type': 'Brand', name: 'Mahoor Food' },
    image: imgs.map((i) => `${origin()}${asset(i)}`),
    url: `${origin()}${BASE}${path}`,
  };
};

export const breadcrumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: `${origin()}${BASE}${it.path}`,
  })),
});

export const truncate = (s, n = 158) => {
  const clean = String(s || '').replace(/\s+/g, ' ').trim();
  return clean.length <= n ? clean : `${clean.slice(0, n - 1).replace(/[\s,.;:—-]+\S*$/, '')}…`;
};


/** Resolve a public asset path exactly once for local, GitHub Pages, and root hosting. */
export function assetUrl(path) {
  if (!path) return '';
  const p = String(path);
  if (/^https?:\/\//i.test(p)) return p;
  const clean = p.replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL || '/';
  return `${base.replace(/\/+$/, '')}/${clean}`;
}
