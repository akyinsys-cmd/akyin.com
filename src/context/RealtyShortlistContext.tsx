import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { MarketRegion } from './MarketContext';

export type ShortlistItemKind = 'Property Category' | 'Campaign Type';

export interface RealtyShortlistItem {
  id: string;
  title: string;
  kind: ShortlistItemKind;
  market: MarketRegion;
  subtitle: string;
  addedAt: string;
}

const SHORTLIST_STORAGE_KEY = 'akyin_realty_wishlist_v1';

interface RealtyShortlistContextValue {
  items: RealtyShortlistItem[];
  isShortlisted: (id: string) => boolean;
  toggleItem: (item: Omit<RealtyShortlistItem, 'addedAt'>) => void;
  removeItem: (id: string) => void;
  clearAll: () => void;
  formatWishlistSummary: () => string;
}

const RealtyShortlistContext = createContext<RealtyShortlistContextValue | null>(null);

function readInitialShortlist(): RealtyShortlistItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(SHORTLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is RealtyShortlistItem =>
        Boolean(entry) &&
        typeof entry.id === 'string' &&
        typeof entry.title === 'string' &&
        (entry.kind === 'Property Category' || entry.kind === 'Campaign Type') &&
        (entry.market === 'INDIA' || entry.market === 'UAE')
    );
  } catch {
    return [];
  }
}

function persistShortlist(items: RealtyShortlistItem[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SHORTLIST_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

export function RealtyShortlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<RealtyShortlistItem[]>(readInitialShortlist);

  const isShortlisted = useCallback(
    (id: string) => items.some((item) => item.id === id),
    [items]
  );

  const toggleItem = useCallback((candidate: Omit<RealtyShortlistItem, 'addedAt'>) => {
    setItems((prev) => {
      const exists = prev.some((item) => item.id === candidate.id);
      const next = exists
        ? prev.filter((item) => item.id !== candidate.id)
        : [
            ...prev,
            {
              ...candidate,
              addedAt: new Date().toISOString(),
            },
          ];
      persistShortlist(next);
      return next;
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => {
      const next = prev.filter((item) => item.id !== id);
      persistShortlist(next);
      return next;
    });
  }, []);

  const clearAll = useCallback(() => {
    setItems([]);
    persistShortlist([]);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onStorage = (event: StorageEvent) => {
      if (event.key === SHORTLIST_STORAGE_KEY) {
        setItems(readInitialShortlist());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const formatWishlistSummary = useCallback(() => {
    if (items.length === 0) return '';
    const categories = items.filter((i) => i.kind === 'Property Category');
    const campaigns = items.filter((i) => i.kind === 'Campaign Type');
    const lines = ['AKYIN REALTY — SHORTLISTED WISHLIST ITEMS'];
    if (categories.length > 0) {
      lines.push(
        `Property Categories (${categories.length}): ${categories
          .map((c) => `${c.title} [${c.market}]`)
          .join(', ')}`
      );
    }
    if (campaigns.length > 0) {
      lines.push(
        `Campaign Types (${campaigns.length}): ${campaigns
          .map((c) => `${c.title} [${c.market}]`)
          .join(', ')}`
      );
    }
    return lines.join('\n');
  }, [items]);

  const value = useMemo<RealtyShortlistContextValue>(
    () => ({
      items,
      isShortlisted,
      toggleItem,
      removeItem,
      clearAll,
      formatWishlistSummary,
    }),
    [items, isShortlisted, toggleItem, removeItem, clearAll, formatWishlistSummary]
  );

  return (
    <RealtyShortlistContext.Provider value={value}>
      {children}
    </RealtyShortlistContext.Provider>
  );
}

const FALLBACK_SHORTLIST: RealtyShortlistContextValue = {
  items: [],
  isShortlisted: () => false,
  toggleItem: () => undefined,
  removeItem: () => undefined,
  clearAll: () => undefined,
  formatWishlistSummary: () => '',
};

export function useRealtyShortlist(): RealtyShortlistContextValue {
  return useContext(RealtyShortlistContext) || FALLBACK_SHORTLIST;
}
