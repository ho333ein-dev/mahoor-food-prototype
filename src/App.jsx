import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { RfqProvider } from './context/RfqContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import RfqPill from './components/common/RfqPill';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import DivisionPage from './pages/DivisionPage';
import ProductPage from './pages/ProductPage';
import RfqPage from './pages/RfqPage';
import NotFoundPage from './pages/NotFoundPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return undefined;
    }
    const id = hash.replace('#', '');
    const timer = window.setTimeout(() => {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else window.scrollTo(0, 0);
    }, 80);
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}

function Shell() {
  const location = useLocation();
  const isAr = location.pathname === '/ar' || location.pathname.startsWith('/ar/');
  const isHome = location.pathname === '/' || location.pathname === '/ar' || location.pathname === '/ar/';
  const lang = isAr ? 'ar' : 'en';

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollManager />
      <Header lang={lang} overlay={isHome} />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage lang="en" />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/catalog/:divisionSlug" element={<DivisionPage />} />
          <Route path="/product/:slug" element={<ProductPage />} />
          <Route path="/rfq" element={<RfqPage />} />
          <Route path="/ar" element={<HomePage lang="ar" />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer lang={lang} />
      <RfqPill lang={lang} />
    </div>
  );
}

const ROUTER_BASE = import.meta.env.BASE_URL.replace(/\/+$/, '') || '/';

export default function App() {
  return (
    <RfqProvider>
      <BrowserRouter basename={ROUTER_BASE}>
        <Shell />
      </BrowserRouter>
    </RfqProvider>
  );
}

