// Static head prerender: writes a real HTML file for every route with its own
// <title>, description, canonical, Open Graph/Twitter tags and JSON-LD, so the
// page has meaningful markup before JavaScript runs (GitHub Pages friendly).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { PRODUCTS, DIVISIONS } from '../src/data/products.js';

const dist = join(process.cwd(), 'dist');
const template = readFileSync(join(dist, 'index.html'), 'utf8');
const PROD = 'https://mahoorfood.com';

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const trunc = (s, n = 158) => {
  const c = String(s || '').replace(/\s+/g, ' ').trim();
  return c.length <= n ? c : `${c.slice(0, n - 1).replace(/[\s,.;:—–-]+\S*$/, '')}…`;
};

const STATIC = {
  '': {
    en: ['Mahoor Food — Iranian food trading & export from Shahrekord', 'Mahoor Food is an Iranian food trading and export company based in Shahrekord, Chaharmahal and Bakhtiari. Five divisions: Fisheries & Caviar, Dried Fruits & Nuts, Saffron & Speciality, Canned & Processed Foods, Juices & Nectars.'],
    ar: ['ماهور فود — تجارة وتصدير الأغذية الإيرانية', 'ماهور فود شركة إيرانية لتجارة وتصدير الأغذية مقرّها شهركرد. خمسة أقسام: الأسماك والكافيار، والفواكه المجفّفة والمكسرات، والزعفران والمنتجات الخاصة، والأغذية المعلّبة والمصنّعة، والعصائر والرحيق.'],
  },
  about: {
    en: ['About Mahoor Food — Iranian food trading and export', 'Mahoor Food is a food trading and export company in Shahrekord, Chaharmahal and Bakhtiari, Iran, supplying seafood, caviar, dried fruits, saffron and processed foods to international buyers.'],
    ar: ['عن ماهور فود — تجارة وتصدير الأغذية الإيرانية', 'ماهور فود شركة لتجارة وتصدير الأغذية في شهركرد، إيران، وتورّد المأكولات البحرية والكافيار والفواكه المجفّفة والزعفران والأغذية المصنّعة إلى المشترين الدوليين.'],
  },
  catalog: {
    en: ['Product catalogue — 63 Iranian food lines | Mahoor Food', 'Browse the Mahoor Food catalogue: fisheries and caviar, dried fruits and nuts, saffron and speciality, canned and processed foods, juices and nectars.'],
    ar: ['كتالوج المنتجات — ٦٣ خطاً غذائياً إيرانياً | ماهور فود', 'تصفّح كتالوج ماهور فود: الأسماك والكافيار، والفواكه المجفّفة والمكسرات، والزعفران والمنتجات الخاصة، والأغذية المعلّبة، والعصائر والرحيق.'],
  },
  services: {
    en: ['Export services — Mahoor Food', 'Export services for international buyers: product sourcing, export documentation, shipping coordination and private label programmes, scoped per order.'],
    ar: ['خدمات التصدير — ماهور فود', 'خدمات التصدير للمشترين الدوليين: توريد المنتجات، ووثائق التصدير، وتنسيق الشحن، وبرامج العلامة الخاصة، وفق نطاق كل طلب.'],
  },
  quality: {
    en: ['Quality and certifications — Mahoor Food', 'How Mahoor Food documents quality: product specifications, certificates and technical data sheets, provided on request for each product and shipment.'],
    ar: ['الجودة والشهادات — ماهور فود', 'كيف توثّق ماهور فود الجودة: مواصفات المنتجات والشهادات وصحائف البيانات الفنية، تُقدَّم عند الطلب لكل منتج وشحنة.'],
  },
  'private-label': {
    en: ['Private label and OEM — Mahoor Food', 'Private label and custom packaging enquiries for Mahoor Food product lines, subject to product, volume and destination requirements.'],
    ar: ['العلامة الخاصة والتصنيع للغير — ماهور فود', 'استفسارات العلامة الخاصة والتغليف المخصّص لخطوط منتجات ماهور فود، وفق المنتج والحجم ومتطلبات الوجهة.'],
  },
  catalogues: {
    en: ['Product catalogues — Mahoor Food', 'View the Mahoor Food fisheries and dried fruit catalogues, and request the official PDF files.'],
    ar: ['كتالوجات المنتجات — ماهور فود', 'اطّلع على كتالوج الصيد البحري والكافيار وكتالوج الفواكه المجفّفة لدى ماهور فود، واطلب ملفات PDF الرسمية.'],
  },
  contact: {
    en: ['Contact Mahoor Food — Shahrekord, Iran', 'Contact the Mahoor Food export team in Shahrekord, Chaharmahal and Bakhtiari, Iran, for product information and wholesale enquiries.'],
    ar: ['اتصل بماهور فود — شهركرد، إيران', 'تواصل مع فريق التصدير في ماهور فود بشهركرد، إيران، للحصول على معلومات المنتجات والاستفسارات بالجملة.'],
  },
  rfq: {
    en: ['Request a quotation — Mahoor Food', 'Build a wholesale quotation request: select products, add quantity, packaging preferences and destination, then review your request.'],
    ar: ['طلب عرض سعر — ماهور فود', 'أنشئ طلب عرض سعر بالجملة: اختر المنتجات، وأضف الكمية وتفضيلات التغليف والوجهة، ثم راجع طلبك.'],
  },
  privacy: { en: ['Privacy policy — Mahoor Food', 'Privacy policy for the Mahoor Food website.'], ar: ['سياسة الخصوصية — ماهور فود', 'سياسة الخصوصية لموقع ماهور فود.'] },
  terms: { en: ['Terms and conditions — Mahoor Food', 'Terms and conditions for use of the Mahoor Food website.'], ar: ['الشروط والأحكام — ماهور فود', 'الشروط والأحكام لاستخدام موقع ماهور فود.'] },
};

const routes = [];
const add = (path, lang, title, description, ld) => routes.push({ path, lang, title, description, ld });

for (const lang of ['en', 'ar']) {
  const p = (s) => (lang === 'ar' ? `/ar/${s}` : `/${s}`);
  for (const [slug, meta] of Object.entries(STATIC)) {
    const [title, description] = meta[lang];
    add(p(slug ? `${slug}/` : ''), lang, title, description);
  }
  for (const d of DIVISIONS) {
    const name = lang === 'ar' ? d.nameAr : d.name;
    const intro = lang === 'ar' ? d.introAr : d.intro;
    add(p(`catalog/${d.slug}/`), lang, `${name} — ${lang === 'ar' ? 'ماهور فود' : 'Mahoor Food'}`, trunc(intro));
  }
  for (const prod of PRODUCTS) {
    const name = lang === 'ar' ? prod.name.ar : prod.name.en;
    const division = DIVISIONS.find((x) => x.slug === prod.divisionSlug);
    const intro = lang === 'ar' ? prod.intro.ar : prod.intro.en;
    add(p(`product/${prod.slug}/`), lang, `${name} — ${lang === 'ar' ? division.nameAr : division.name} | ${lang === 'ar' ? 'ماهور فود' : 'Mahoor Food'}`, trunc(intro));
  }
}

const build = (r) => {
  const url = `${PROD}${r.path}`;
  const alt = r.path.startsWith('/ar/') ? r.path.replace('/ar/', '/') : `/ar${r.path}`;
  const head = `
    <link rel="canonical" href="${url}" />
    <meta property="og:site_name" content="Mahoor Food" />
    <meta property="og:type" content="${r.path.includes('/product/') ? 'product' : 'website'}" />
    <meta property="og:title" content="${esc(r.title)}" />
    <meta property="og:description" content="${esc(r.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:locale" content="${r.lang === 'ar' ? 'ar_AR' : 'en_US'}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(r.title)}" />
    <meta name="twitter:description" content="${esc(r.description)}" />
    <link rel="alternate" hreflang="${r.lang}" href="${url}" />
    <link rel="alternate" hreflang="${r.lang === 'ar' ? 'en' : 'ar'}" href="${PROD}${alt}" />
    <link rel="alternate" hreflang="x-default" href="${PROD}${r.lang === 'ar' ? r.path.replace('/ar/', '/') : r.path}" />
`;
  let html = template
    .replace(/<html[^>]*>/, `<html lang="${r.lang}" dir="${r.lang === 'ar' ? 'rtl' : 'ltr'}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(r.title)}</title>`)
    .replace(/<meta\s+name="description"[\s\S]*?\/>/, `<meta name="description" content="${esc(r.description)}" />`);
  html = html.replace('</head>', `${head}  </head>`);
  const dir = join(dist, r.path.replace(/^\/|\/$/g, ''));
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
};

routes.forEach(build);
console.log(`prerender: ${routes.length} route shells written`);
