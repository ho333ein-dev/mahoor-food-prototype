import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { DIVISIONS, countByDivision } from '../../data/products';
import { COPY } from '../../data/copy';

/**
 * Fixed header: transparent over the homepage hero, solid navy after scroll or on inner pages.
 * Desktop: full nav with a Catalog dropdown. Mobile: drawer with divisions, language pill and RFQ CTA.
 */
export default function Header({ lang = 'en', overlay = false }) {
  const t = COPY[lang];
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileCatalogOpen, setMobileCatalogOpen] = useState(false);
  const dropdownRef = useRef(null);
  const menuButtonRef = useRef(null);
  const drawerRef = useRef(null);
  const drawerCloseRef = useRef(null);

  const homeBase = lang === 'ar' ? '/ar/' : '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
    if (menuButtonRef.current) menuButtonRef.current.focus();
  }, []);

  useEffect(() => {
    setCatalogOpen(false);
    setDrawerOpen(false);
    setMobileCatalogOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (catalogOpen) {
          setCatalogOpen(false);
          return;
        }
        if (drawerOpen) closeDrawer();
      }
    };
    const onPointerDown = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setCatalogOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [catalogOpen, drawerOpen, closeDrawer]);

  useEffect(() => {
    if (!drawerOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (drawerCloseRef.current) drawerCloseRef.current.focus();
    const onKeyDown = (event) => {
      if (event.key !== 'Tab' || !drawerRef.current) return;
      const focusable = drawerRef.current.querySelectorAll(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const isActive = (path) => location.pathname === path || location.pathname === `${path}/`;
  const solid = !overlay || scrolled || drawerOpen;

  return (
    <header
      className={`site-header${solid ? ' is-solid' : ' is-transparent'}`}
      data-component="site-header"
    >
      <div className="container site-header__inner">
        <Link to={homeBase} className="brand" aria-label={lang === 'ar' ? 'ماهور فود — الرئيسية' : 'Mahoor Food — home'}>
          <span className="brand__word" lang="en">
            {t.wordmark}
          </span>
          <span className="brand__tag">{t.tagline}</span>
        </Link>

        <nav className="site-nav" aria-label={t.nav.primary}>
          <NavLink to={homeBase} end className={`nav-link${isActive(homeBase) ? ' is-active' : ''}`}>
            {t.nav.home}
          </NavLink>

          <div
            className="nav-drop-wrap"
            ref={dropdownRef}
            onMouseEnter={() => setCatalogOpen(true)}
            onMouseLeave={() => setCatalogOpen(false)}
          >
            <button
              type="button"
              className={`nav-link nav-drop-trigger${catalogOpen ? ' is-open' : ''}`}
              aria-expanded={catalogOpen}
              aria-haspopup="true"
              aria-controls="catalog-menu"
              onClick={() => setCatalogOpen((open) => !open)}
            >
              {t.nav.catalog}
              <ChevronDown size={16} aria-hidden="true" />
            </button>
            {catalogOpen && (
              <div className="nav-dropdown" id="catalog-menu">
                {DIVISIONS.map((division) => (
                  <Link key={division.slug} to={`/catalog/${division.slug}/`} className="nav-dropdown__item">
                    <span>{lang === 'ar' ? division.nameAr : division.name}</span>
                    <span className="nav-dropdown__count">{countByDivision(division.slug)}</span>
                  </Link>
                ))}
                <Link to="/catalog/" className="nav-dropdown__all">
                  {t.nav.viewAll}
                  <ArrowRight size={16} className="arrow" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>

          <Link to={`${homeBase}#services`} className="nav-link">
            {t.nav.services}
          </Link>
          <Link to={`${homeBase}#quality`} className="nav-link">
            {t.nav.quality}
          </Link>
          <Link to={`${homeBase}#story`} className="nav-link">
            {t.nav.about}
          </Link>
        </nav>

        <div className="site-header__actions">
          <div className="lang-pill" role="group" aria-label="Language">
            <Link
              to="/"
              className={`lang-pill__seg${lang === 'en' ? ' is-active' : ''}`}
              lang="en"
              hrefLang="en"
              aria-current={lang === 'en' ? 'true' : undefined}
            >
              EN
            </Link>
            <Link
              to="/ar/"
              className={`lang-pill__seg${lang === 'ar' ? ' is-active' : ''}`}
              lang="ar"
              hrefLang="ar"
              aria-current={lang === 'ar' ? 'true' : undefined}
            >
              AR
            </Link>
          </div>
          <Link to="/rfq/" className="btn btn--primary site-header__cta">
            {t.nav.rfq}
          </Link>
          <button
            type="button"
            className="icon-btn site-header__menu"
            ref={menuButtonRef}
            aria-label={t.nav.menu}
            aria-expanded={drawerOpen}
            aria-controls="mobile-drawer"
            onClick={() => setDrawerOpen(true)}
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </div>

      {drawerOpen && (
        <div className="drawer-root">
          <div className="drawer-scrim" aria-hidden="true" onClick={closeDrawer} />
          <aside
            id="mobile-drawer"
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.menu}
            ref={drawerRef}
          >
            <div className="drawer__head">
              <span className="brand__word" lang="en">
                {t.wordmark}
              </span>
              <button
                type="button"
                className="icon-btn"
                ref={drawerCloseRef}
                aria-label={t.nav.close}
                onClick={closeDrawer}
              >
                <X size={22} aria-hidden="true" />
              </button>
            </div>

            <nav className="drawer__nav" aria-label={t.nav.primary}>
              <Link className="drawer__link" to={homeBase} onClick={closeDrawer}>
                {t.nav.home}
              </Link>
              <button
                type="button"
                className={`drawer__link drawer__toggle${mobileCatalogOpen ? ' is-open' : ''}`}
                aria-expanded={mobileCatalogOpen}
                onClick={() => setMobileCatalogOpen((open) => !open)}
              >
                {t.nav.catalog}
                <ChevronDown size={20} aria-hidden="true" />
              </button>
              {mobileCatalogOpen && (
                <div className="drawer__sub">
                  {DIVISIONS.map((division) => (
                    <Link
                      key={division.slug}
                      to={`/catalog/${division.slug}/`}
                      className="drawer__sublink"
                      onClick={closeDrawer}
                    >
                      {lang === 'ar' ? division.nameAr : division.name}
                    </Link>
                  ))}
                  <Link to="/catalog/" className="drawer__sublink" onClick={closeDrawer}>
                    {t.nav.viewAll}
                  </Link>
                </div>
              )}
              <Link className="drawer__link" to={`${homeBase}#services`} onClick={closeDrawer}>
                {t.nav.services}
              </Link>
              <Link className="drawer__link" to={`${homeBase}#quality`} onClick={closeDrawer}>
                {t.nav.quality}
              </Link>
              <Link className="drawer__link" to={`${homeBase}#story`} onClick={closeDrawer}>
                {t.nav.about}
              </Link>
            </nav>

            <div className="drawer__foot">
              <div className="lang-pill lang-pill--drawer" role="group" aria-label="Language">
                <Link
                  to="/"
                  className={`lang-pill__seg${lang === 'en' ? ' is-active' : ''}`}
                  lang="en"
                  hrefLang="en"
                  onClick={closeDrawer}
                >
                  EN
                </Link>
                <Link
                  to="/ar/"
                  className={`lang-pill__seg${lang === 'ar' ? ' is-active' : ''}`}
                  lang="ar"
                  hrefLang="ar"
                  onClick={closeDrawer}
                >
                  AR
                </Link>
              </div>
              <Link to="/rfq/" className="btn btn--primary drawer__cta" onClick={closeDrawer}>
                {t.nav.rfq}
              </Link>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
