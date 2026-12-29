import { createContext, useContext, useMemo } from 'react';
import { t as translate } from '../data/ui';

const LocaleContext = createContext({ lang: 'en' });

/**
 * Locale for one language tree. English lives at the root, Arabic under /ar/.
 * href('/catalog/') -> '/catalog/' (en) | '/ar/catalog/' (ar)
 * switchTo(pathname) -> the same page in the other language (never the homepage unless you are on it)
 */
export function LocaleProvider({ lang, children }) {
  const value = useMemo(() => {
    const isAr = lang === 'ar';
    const href = (path = '/') => {
      const p = path.startsWith('/') ? path : `/${path}`;
      if (!isAr) return p;
      return p === '/' ? '/ar/' : `/ar${p}`;
    };
    const t = (key, vars) => translate(lang, key, vars);
    const switchTo = (pathname) => {
      let p = pathname || '/';
      if (p === '/ar') p = '/';
      else if (p.startsWith('/ar/')) p = p.slice(3);
      if (!p.startsWith('/')) p = `/${p}`;
      if (isAr) return p;
      return p === '/' ? '/ar/' : `/ar${p}`;
    };
    return { lang, isAr, dir: isAr ? 'rtl' : 'ltr', href, t, switchTo, otherLang: isAr ? 'en' : 'ar' };
  }, [lang]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export const useLocale = () => useContext(LocaleContext);
