import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useLocale } from '../../lib/locale';
import { DIVISIONS, PRODUCTS, countByDivision } from '../../data/products';

const norm = (s) => (s || '/').replace(/\/+$/, '') || '/';

const NAV = [
  ['/services/', 'nav.services'],
  ['/quality/', 'nav.quality'],
  ['/private-label/', 'nav.privateLabel'],
  ['/catalogues/', 'nav.catalogues'],
  ['/about/', 'nav.about'],
  ['/contact/', 'nav.contact'],
];

export default function Header() {
  const { isAr, href, t, switchTo } = useLocale();
  const { pathname } = useLocation();
  const [dropOpen, setDropOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [subOpen, setSubOpen] = useState(false);
  const dropRef = useRef(null);
  const drawerRef = useRef(null);
  const menuBtnRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    setDropOpen(false);
    setDrawerOpen(false);
    setSubOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setDropOpen(false);
        setDrawerOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!dropOpen) return undefined;
    const onClick = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [dropOpen]);

  useEffect(() => {
    if (!drawerOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => closeBtnRef.current?.focus(), 30);
    const onKey = (e) => {
      if (e.key !== 'Tab' || !drawerRef.current) return;
      const nodes = drawerRef.current.querySelectorAll('a[href], button:not([disabled])');
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(timer);
      document.removeEventListener('keydown', onKey);
    };
  }, [drawerOpen]);

  const closeDrawer = () => {
    setDrawerOpen(false);
    window.setTimeout(() => menuBtnRef.current?.focus(), 20);
  };

  const cur = norm(pathname);
  const isActive = (p) => cur === norm(href(p));
  const catalogActive = cur === norm(href('/catalog/')) || cur.startsWith(`${norm(href('/catalog/'))}/`);
  const enPath = isAr ? switchTo(pathname) : pathname;
  const arPath = isAr ? pathname : switchTo(pathname);
  const total = PRODUCTS.length;

  return (
    <div className="site-top">
      <div className="topbar">
        <div className="container topbar__inner">
          <span className="topbar__left">
            <span className="topbar__dot" aria-hidden="true" />
            {t('brand.tag')}
          </span>
          <span className="topbar__right">
            <Link to={href('/catalogues/')}>{t('nav.catalogues')}</Link>
            <Link to={href('/quality/')}>{t('nav.quality')}</Link>
            <Link to={href('/contact/')}>{t('nav.contact')}</Link>
          </span>
        </div>
      </div>

      <header className="site-header">
        <div className="container site-header__inner">
          <Link to={href('/')} className="brand" aria-label="Mahoor Food — home">
            <span className="brand__word" lang="en">
              MAHOOR <i>FOOD</i>
            </span>
            <span className="brand__tag">{t('brand.tag')}</span>
          </Link>

          <nav className="site-nav" aria-label={isAr ? 'التنقل الرئيسي' : 'Primary'}>
            <div
              className="nav-drop-wrap"
              ref={dropRef}
              onMouseEnter={() => setDropOpen(true)}
              onMouseLeave={() => setDropOpen(false)}
            >
              <button
                type="button"
                className={`nav-link nav-drop-trigger${dropOpen ? ' is-open' : ''}${catalogActive ? ' is-active' : ''}`}
                aria-expanded={dropOpen}
                aria-haspopup="true"
                aria-controls="catalog-menu"
                onClick={() => setDropOpen((v) => !v)}
              >
                {t('nav.catalog')}
                <ChevronDown size={14} aria-hidden="true" />
              </button>
              {dropOpen && (
                <div className="nav-dropdown" id="catalog-menu">
                  {DIVISIONS.map((d) => (
                    <Link key={d.slug} to={href(`/catalog/${d.slug}/`)} className="nav-dropdown__item">
                      <span>
                        <span className="nav-dropdown__name">{isAr ? d.nameAr : d.name}</span>
                        <span className="nav-dropdown__sub">{(isAr ? d.familiesAr : d.families).join(' · ')}</span>
                      </span>
                      <span className="nav-dropdown__count">{countByDivision(d.slug)}</span>
                    </Link>
                  ))}
                  <Link to={href('/catalog/')} className="nav-dropdown__all">
                    {t('nav.viewAll', { n: total })}
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              )}
            </div>

            {NAV.map(([p, k]) => (
              <Link key={p} to={href(p)} className={`nav-link${isActive(p) ? ' is-active' : ''}`}>
                {t(k)}
              </Link>
            ))}
          </nav>

          <div className="site-header__actions">
            <nav className="lang" aria-label={t('nav.langLabel')}>
              <Link to={enPath} className={`lang__seg${!isAr ? ' is-active' : ''}`} lang="en" hrefLang="en" aria-label="English">
                EN
              </Link>
              <Link to={arPath} className={`lang__seg${isAr ? ' is-active' : ''}`} lang="ar" hrefLang="ar" aria-label="العربية">
                {t('lang.ar')}
              </Link>
            </nav>
            <Link to={href('/rfq/')} className="btn btn--gold header-cta">
              {t('cta.quote')}
            </Link>
            <button
              type="button"
              ref={menuBtnRef}
              className="menu-btn"
              aria-label={t('nav.menu')}
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div className="drawer-root" role="dialog" aria-modal="true" aria-label={t('nav.menu')}>
          <button type="button" className="drawer-scrim" aria-label={t('nav.close')} tabIndex={-1} onClick={closeDrawer} />
          <div className="drawer" ref={drawerRef}>
            <div className="drawer__head">
              <span className="brand__word" lang="en">
                MAHOOR <i>FOOD</i>
              </span>
              <button type="button" ref={closeBtnRef} className="menu-btn" aria-label={t('nav.close')} onClick={closeDrawer}>
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <nav className="drawer__nav" aria-label={isAr ? 'قائمة الجوال' : 'Mobile'}>
              <Link to={href('/')} className="drawer__link" onClick={closeDrawer}>
                {t('common.home')}
              </Link>
              <button
                type="button"
                className={`drawer__link drawer__toggle${subOpen ? ' is-open' : ''}`}
                aria-expanded={subOpen}
                onClick={() => setSubOpen((v) => !v)}
              >
                {t('nav.catalog')}
                <ChevronDown size={20} aria-hidden="true" />
              </button>
              {subOpen && (
                <div className="drawer__sub">
                  {DIVISIONS.map((d) => (
                    <Link key={d.slug} to={href(`/catalog/${d.slug}/`)} className="drawer__sublink" onClick={closeDrawer}>
                      {isAr ? d.nameAr : d.name}
                      <span>{countByDivision(d.slug)}</span>
                    </Link>
                  ))}
                  <Link to={href('/catalog/')} className="drawer__sublink" onClick={closeDrawer}>
                    {t('nav.viewAll', { n: total })}
                    <span>{total}</span>
                  </Link>
                </div>
              )}
              {NAV.map(([p, k]) => (
                <Link key={p} to={href(p)} className="drawer__link" onClick={closeDrawer}>
                  {t(k)}
                </Link>
              ))}
            </nav>

            <div className="drawer__foot">
              <Link to={href('/rfq/')} className="btn btn--gold" onClick={closeDrawer}>
                {t('cta.quote')}
              </Link>
              <nav className="lang drawer__lang" aria-label={t('nav.langLabel')}>
                <Link to={enPath} className={`lang__seg${!isAr ? ' is-active' : ''}`} lang="en" onClick={closeDrawer}>
                  EN
                </Link>
                <Link to={arPath} className={`lang__seg${isAr ? ' is-active' : ''}`} lang="ar" onClick={closeDrawer}>
                  {t('lang.ar')}
                </Link>
              </nav>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
