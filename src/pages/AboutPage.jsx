import { Link } from 'react-router-dom';
import Reveal from '../components/common/Reveal';
import { Arrow } from '../components/common/Arrow';
import { useLocale } from '../lib/locale';
import { asset, useSeo, organizationSchema, breadcrumbSchema, truncate } from '../lib/site';
import { PAGES } from '../data/pages';
import { DIVISIONS } from '../data/products';

const WORLD_IMAGES = [
  '/assets/images/scenes/scene-fish.webp',
  '/assets/images/divisions/dried-fruits-nuts.webp',
  '/assets/images/scenes/scene-saffron.webp',
  '/assets/images/divisions/canned-processed-foods.webp',
  '/assets/images/divisions/juices-nectars.webp',
];

export default function AboutPage() {
  const { lang, isAr, href, t } = useLocale();
  const p = PAGES.about[lang];
  const path = isAr ? '/ar/about/' : '/about/';
  const title = isAr ? 'عن ماهور فود — دار للمنتجات الإيرانية' : 'About Mahoor Food — an Iranian food trading house in Shahrekord';

  useSeo({
    lang,
    title,
    description: truncate(p.lead, 158),
    path,
    jsonLd: {
      '@graph': [organizationSchema(lang), breadcrumbSchema([
        { name: isAr ? 'الرئيسية' : 'Home', path: isAr ? '/ar/' : '/' },
        { name: isAr ? 'عن الشركة' : 'About', path },
      ])],
    },
  });

  const worldTitle = isAr ? 'عالم المنتجات' : 'Our product world';
  const worldLead = isAr
    ? 'خمسة أقسام، يقدم كل منها نافذة مختلفة على تنوع المنتجات الإيرانية.'
    : 'Five divisions, each a different window into the depth of Iranian food.';
  const qualityTitle = isAr ? 'من المنتج إلى الشراكة' : 'From product to partnership';
  const qualityText = isAr
    ? 'تبدأ العلاقة الجيدة بالوضوح: منتج محدد، معلومات موثّقة، متطلبات مشترٍ مفهومة، وتواصل واضح قبل الطلب. هذا هو النهج الذي نريد أن نقدمه عبر كل استفسار.'
    : 'A good relationship starts with clarity: a defined product, documented information, understood buyer requirements and clear communication before an order. That is the approach we bring to every enquiry.';

  return (
    <div className="about-v24">
      <section className="about-v24__hero" data-component="about-hero">
        <div className="about-v24__hero-image" style={{ '--about-image': `url(${asset('/assets/images/scenes/scene-saffron.webp')})` }} />
        <div className="about-v24__hero-shade" />
        <div className="container about-v24__hero-inner">
          <nav className="crumbs crumbs--light" aria-label={isAr ? 'مسار التنقل' : 'Breadcrumb'}>
            <Link to={href('/')}>{t('common.home')}</Link>
            <span className="crumbs__sep" aria-hidden="true">/</span>
            <span className="crumbs__current" aria-current="page">{t('nav.about')}</span>
          </nav>
          <div className="about-v24__hero-copy">
            <p className="kicker kicker--dark">{isAr ? 'عن ماهور فود · منظور العلامة' : 'ABOUT MAHOOR FOOD · A BRAND PERSPECTIVE'}</p>
            <h1>{isAr ? 'نختار ما يستحق أن يصل.' : 'We select what is worth sending.'}</h1>
            <p>{isAr ? 'من جذور الغذاء الإيراني إلى احتياجات المشترين الدوليين.' : 'From the roots of Iranian food to the requirements of international buyers.'}</p>
          </div>
          <span className="about-v24__index">01 <i>/</i> 07</span>
        </div>
      </section>

      <section className="about-v24__manifesto">
        <div className="container about-v24__manifesto-grid">
          <Reveal><p className="kicker">{isAr ? 'قصة العلامة' : 'THE BRAND STORY'}</p></Reveal>
          <Reveal delay={80} className="about-v24__manifesto-copy">
            <blockquote>{isAr ? 'إيران ليست نقطة على الخريطة بالنسبة لنا. إنها ذائقة، ومناخ، ومصدر، وطريقة في النظر إلى الطعام.' : 'Iran is not a point on a map to us. It is a flavour, a climate, an origin and a way of looking at food.'}</blockquote>
            <p>{isAr ? 'ماهور فود بيت تجاري للأغذية مقرّه شهركرد. نعرض تشكيلة من الأسماك والكافيار والفواكه المجفّفة والمكسرات والزعفران والأغذية المصنّعة والعصائر، ونقدمها بلغة يفهمها المشتري الدولي: مواصفات واضحة، معلومات دقيقة، ومسار استفسار واضح.' : 'Mahoor Food is a food trading house based in Shahrekord. We bring together fisheries and caviar, dried fruits and nuts, saffron, processed foods and juices, then present them in a language an international buyer can use: clear specifications, careful information and a direct enquiry path.'}</p>
          </Reveal>
        </div>
      </section>

      <section className="about-v24__split">
        <div className="about-v24__split-image" style={{ backgroundImage: `url(${asset('/assets/images/scenes/scene-fish.webp')})` }} role="img" aria-label={isAr ? 'أسماك مختارة' : 'Selected fish'} />
        <div className="about-v24__split-copy">
          <p className="kicker">02 · {isAr ? 'وجهة نظرنا' : 'OUR PERSPECTIVE'}</p>
          <h2>{isAr ? 'اختيار أقل، معنى أكبر.' : 'Less noise. More meaning.'}</h2>
          <p>{isAr ? 'لا نريد أن يكون الكتالوج مجموعة صور. نريد أن يكون خريطة عملية: أقسام مفهومة، منتجات يمكن طلب معلوماتها، وبيانات تساعد المشتري على اتخاذ الخطوة التالية.' : 'A catalogue should not be a pile of pictures. It should be a practical map: intelligible divisions, products that can be queried, and information that helps a buyer take the next step.'}</p>
          <Link to={href('/catalog/')} className="tlink">{isAr ? 'استكشف التشكيلة' : 'Explore the range'} <Arrow size={15} /></Link>
        </div>
      </section>

      <section className="about-v24__world">
        <div className="container">
          <Reveal className="about-v24__section-head">
            <div><p className="kicker">03 · {worldTitle}</p><h2>{worldTitle}</h2></div>
            <p>{worldLead}</p>
          </Reveal>
          <div className="about-v24__world-grid">
            {DIVISIONS.map((d, i) => (
              <Reveal as="article" className={`about-world-card about-world-card--${i + 1}`} key={d.slug} delay={i * 45}>
                <img src={asset(WORLD_IMAGES[i])} alt="" width="1280" height="720" loading="lazy" />
                <div className="about-world-card__shade" />
                <div className="about-world-card__copy"><span>{d.ordinal}</span><h3>{isAr ? d.nameAr : d.name}</h3><Link to={href(`/catalog/${d.slug}/`)} aria-label={`${isAr ? 'استكشف' : 'Explore'} ${isAr ? d.nameAr : d.name}`}><Arrow size={18} /></Link></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="about-v24__quality">
        <div className="container about-v24__quality-grid">
          <Reveal><p className="kicker">04 · {isAr ? 'منظور الجودة' : 'OUR APPROACH TO QUALITY'}</p><h2>{isAr ? 'المعلومات جزء من المنتج.' : 'Information is part of the product.'}</h2></Reveal>
          <Reveal delay={80} className="about-v24__quality-copy"><p>{isAr ? 'تتطلب التجارة الدولية أكثر من صورة جميلة. نحتاج إلى مواصفات المنتج، والدرجة، والتغليف، ووثائق فنية مناسبة. نميز دائماً بين ما تم التحقق منه وما يحتاج إلى تأكيد، ونطلب من المشتري تفاصيل السوق والوجهة قبل إعداد عرض مناسب.' : 'International trade needs more than a beautiful image. It needs product specifications, grade, packaging and the right technical documents. We distinguish what is verified from what still needs confirmation, and ask for the buyer’s market and destination before shaping an appropriate quotation.'}</p><div className="about-v24__quality-line"><span>SPECIFICATION</span><i /><span>DOCUMENTATION</span><i /><span>CONVERSATION</span></div></Reveal>
        </div>
      </section>

      <section className="about-v24__closing">
        <div className="about-v24__closing-image" style={{ backgroundImage: `url(${asset('/assets/images/scenes/scene-orchard.webp')})` }} />
        <div className="about-v24__closing-shade" />
        <div className="container about-v24__closing-inner"><p className="kicker kicker--dark">05 · {isAr ? 'من المنتج إلى الشراكة' : 'FROM PRODUCT TO PARTNERSHIP'}</p><h2>{qualityTitle}</h2><p>{qualityText}</p><Link to={href('/rfq/')} className="btn btn--gold">{isAr ? 'اطلب عرض سعر' : 'Request a Quote'} <Arrow size={16} /></Link></div>
      </section>

      <section className="about-v24__legacy" data-component="about-legacy">
        <div className="container"><p className="kicker">06 · {isAr ? p.eyebrow : 'THE DETAILS BEHIND THE RANGE'}</p><h2>{isAr ? 'تظل الوثائق والتفاصيل مهمة.' : 'The details still matter.'}</h2><p>{p.blocks?.[2]?.p?.[0] || p.lead}</p><Link to={href('/catalogues/')} className="tlink">{isAr ? 'اقرأ الكتالوجات' : 'Read the catalogues'} <Arrow size={15} /></Link></div>
      </section>
    </div>
  );
}
