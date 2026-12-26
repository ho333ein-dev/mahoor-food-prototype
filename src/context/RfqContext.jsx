import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'mahoor_rfq_v1';

const RfqContext = createContext(null);

function readStored() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

/**
 * Front-end-only RFQ selection list. Persisted in localStorage; never sent anywhere.
 */
export function RfqProvider({ children }) {
  const [items, setItems] = useState(() => (typeof window === 'undefined' ? [] : readStored()));

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage may be unavailable (private mode) — the list still works in memory */
    }
  }, [items]);

  const add = useCallback((slug) => {
    setItems((current) => (current.includes(slug) ? current : [...current, slug]));
  }, []);

  const remove = useCallback((slug) => {
    setItems((current) => current.filter((item) => item !== slug));
  }, []);

  const toggle = useCallback((slug) => {
    setItems((current) => (current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug]));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo(
    () => ({
      items,
      count: items.length,
      has: (slug) => items.includes(slug),
      add,
      remove,
      toggle,
      clear,
    }),
    [items, add, remove, toggle, clear],
  );

  return <RfqContext.Provider value={value}>{children}</RfqContext.Provider>;
}

export function useRfq() {
  const context = useContext(RfqContext);
  if (!context) throw new Error('useRfq must be used inside RfqProvider');
  return context;
}
