import { useCallback, useEffect, useState } from 'react';

const DEFAULT_STORAGE_KEY = 'akyin_navbar_recent_searches';
const DEFAULT_MAX_ITEMS = 5;

function readSessionSearches(storageKey: string, maxItems: number): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.sessionStorage.getItem(storageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];

    const seen = new Set<string>();
    const cleaned: string[] = [];
    for (const entry of parsed) {
      if (typeof entry !== 'string') continue;
      const trimmed = entry.trim().slice(0, 80);
      if (!trimmed) continue;
      const key = trimmed.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      cleaned.push(trimmed);
      if (cleaned.length >= maxItems) break;
    }
    return cleaned;
  } catch {
    return [];
  }
}

function writeSessionSearches(storageKey: string, items: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    if (items.length === 0) {
      window.sessionStorage.removeItem(storageKey);
    } else {
      window.sessionStorage.setItem(storageKey, JSON.stringify(items));
    }
  } catch {
    // Ignore storage quota or restricted-mode errors
  }
}

export function useRecentSearches(
  storageKey = DEFAULT_STORAGE_KEY,
  maxItems = DEFAULT_MAX_ITEMS
) {
  const [recentSearches, setRecentSearches] = useState<string[]>(() =>
    readSessionSearches(storageKey, maxItems)
  );

  useEffect(() => {
    setRecentSearches(readSessionSearches(storageKey, maxItems));
  }, [storageKey, maxItems]);

  const addRecentSearch = useCallback(
    (term: string) => {
      const trimmed = term.trim().slice(0, 80);
      if (!trimmed) return;
      setRecentSearches((prev) => {
        const lower = trimmed.toLowerCase();
        const next = [trimmed, ...prev.filter((item) => item.toLowerCase() !== lower)].slice(
          0,
          maxItems
        );
        writeSessionSearches(storageKey, next);
        return next;
      });
    },
    [storageKey, maxItems]
  );

  const removeRecentSearch = useCallback(
    (term: string) => {
      const lower = term.trim().toLowerCase();
      setRecentSearches((prev) => {
        const next = prev.filter((item) => item.toLowerCase() !== lower);
        writeSessionSearches(storageKey, next);
        return next;
      });
    },
    [storageKey]
  );

  const clearRecentSearches = useCallback(() => {
    setRecentSearches([]);
    writeSessionSearches(storageKey, []);
  }, [storageKey]);

  return {
    recentSearches,
    addRecentSearch,
    removeRecentSearch,
    clearRecentSearches,
  };
}
