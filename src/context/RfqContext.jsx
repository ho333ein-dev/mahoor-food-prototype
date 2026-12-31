import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'mahoor_rfq_v2';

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
  const [lastAction, setLastAction] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage may be unavailable (private mode) — the list still works in memory */
    }
  }, [items]);

  const add = useCallback((slug) => {
    setItems((current) => (current.includes(slug) ? current : [...current, slug]));
    setLastAction({ type: 'add', slug, ts: Date.now() });
  }, []);

  const remove = useCallback((slug) => {
    setItems((current) => current.filter((item) => item !== slug));
    setLastAction({ type: 'remove', slug, ts: Date.now() });
  }, []);

  const toggle = useCallback((slug) => {
    setItems((current) => {
      const exists = current.includes(slug);
      setLastAction({ type: exists ? 'remove' : 'add', slug, ts: Date.now() });
      return exists ? current.filter((item) => item !== slug) : [...current, slug];
    });
  }, []);

  const clear = useCallback(() => {
    setItems([]);
    setLastAction({ type: 'clear', ts: Date.now() });
  }, []);

  const undo = useCallback(() => {
    setLastAction((a) => {
      if (!a) return null;
      if (a.type === 'add') setItems((c) => c.filter((i) => i !== a.slug));
      if (a.type === 'remove') setItems((c) => (c.includes(a.slug) ? c : [...c, a.slug]));
      return null;
    });
  }, []);

  const value = useMemo(
    () => ({
      items,
      count: items.length,
      has: (slug) => items.includes(slug),
      add,
      remove,
      toggle,
      clear,
      undo,
      lastAction,
    }),
    [items, add, remove, toggle, clear, undo, lastAction],
  );

  return <RfqContext.Provider value={value}>{children}</RfqContext.Provider>;
}

export function useRfq() {
  const context = useContext(RfqContext);
  if (!context) throw new Error('useRfq must be used inside RfqProvider');
  return context;
}
