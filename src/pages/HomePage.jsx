import { useEffect } from 'react';
import { COPY } from '../data/copy';
import Hero from '../components/home/Hero';
import FactBar from '../components/home/FactBar';
import Divisions from '../components/home/Divisions';
import FeaturedProducts from '../components/home/FeaturedProducts';
import Services from '../components/home/Services';
import PrivateLabel from '../components/home/PrivateLabel';
import QualityRegister from '../components/home/QualityRegister';
import Story from '../components/home/Story';
import RfqBand from '../components/home/RfqBand';

/**
 * Homepage — English at `/`, Arabic (RTL) at `/ar/`.
 */
export default function HomePage({ lang = 'en' }) {
  const t = COPY[lang];

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('lang', lang);
    root.setAttribute('dir', t.dir);
    return () => {
      root.setAttribute('lang', 'en');
      root.setAttribute('dir', 'ltr');
    };
  }, [lang, t.dir]);

  return (
    <div className={`page page--home page--${lang}`} lang={lang} dir={t.dir}>
      <Hero t={t} />
      <FactBar t={t} />
      <Divisions t={t} lang={lang} />
      <FeaturedProducts t={t} lang={lang} />
      <Services t={t} />
      <PrivateLabel t={t} />
      <QualityRegister t={t} />
      <Story t={t} />
      <RfqBand t={t} />
    </div>
  );
}
