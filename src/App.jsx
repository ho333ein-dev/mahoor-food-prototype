import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { RfqProvider } from './context/RfqContext';
import { LocaleProvider, useLocale } from './lib/locale';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import RfqPill from './components/common/RfqPill';
import RfqToast from './components/common/RfqToast';
import BuyerAssistant from './components/common/BuyerAssistant';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import CatalogPage from './pages/CatalogPage';
import DivisionPage from './pages/DivisionPage';
import ProductPage from './pages/ProductPage';
import ServicesPage from './pages/ServicesPage';
import QualityPage from './pages/QualityPage';
import PrivateLabelPage from './pages/PrivateLabelPage';
import CataloguesPage from './pages/CataloguesPage';
import ContactPage from './pages/ContactPage';
import RfqPage from './pages/RfqPage';
import LegalPage from './pages/LegalPage';
import NotFoundPage from './pages/NotFoundPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const timer = window.setTimeout(() => {
        const el = document.getElementById(hash.slice(1));
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        else window.scrollTo(0, 0);
      }, 70);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo(0, 0);
    return undefined;
  }, [pathname, hash]);
  return null;
}

function SkipLink() {
  const { t } = useLocale();
  return (
    <a className="skip-link" href="#main">
      {t('common.skip')}
    </a>
  );
}

function PageRoutes() {
  return (
    <Routes>
      <Route index element={<HomePage />} />
      <Route path="about" element={<AboutPage />} />
      <Route path="catalog" element={<CatalogPage />} />
      <Route path="catalog/:divisionSlug" element={<DivisionPage />} />
      <Route path="product/:slug" element={<ProductPage />} />
      <Route path="services" element={<ServicesPage />} />
      <Route path="quality" element={<QualityPage />} />
      <Route path="private-label" element={<PrivateLabelPage />} />
      <Route path="catalogues" element={<CataloguesPage />} />
      <Route path="contact" element={<ContactPage />} />
      <Route path="rfq" element={<RfqPage />} />
      <Route path="privacy" element={<LegalPage kind="privacy" />} />
      <Route path="terms" element={<LegalPage kind="terms" />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

function Site({ lang }) {
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  return (
    <LocaleProvider lang={lang}>
      <div className="app">
        <SkipLink />
        <ScrollManager />
        <Header />
        <main id="main">
          <PageRoutes />
        </main>
        <Footer />
        <RfqPill />
        <RfqToast />
        <BuyerAssistant />
      </div>
    </LocaleProvider>
  );
}

const ROUTER_BASE = import.meta.env.BASE_URL.replace(/\/+$/, '') || '/';

export default function App() {
  return (
    <RfqProvider>
      <BrowserRouter basename={ROUTER_BASE}>
        <Routes>
          <Route path="/ar/*" element={<Site lang="ar" />} />
          <Route path="*" element={<Site lang="en" />} />
        </Routes>
      </BrowserRouter>
    </RfqProvider>
  );
}
