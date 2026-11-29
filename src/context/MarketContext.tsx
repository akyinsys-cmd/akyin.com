import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

export type MarketRegion = 'INDIA' | 'UAE';
export type MarketCurrency = 'INR' | 'AED';

const MARKET_STORAGE_KEY = 'akyin_market_pref';
const INR_PER_AED = 22.5;

export interface MarketContextValue {
  market: MarketRegion;
  currency: MarketCurrency;
  currencySymbol: '₹' | 'AED';
  isUae: boolean;
  countryName: string;
  flag: string;
  regionLabel: string;
  setMarket: (next: MarketRegion) => void;
  toggleMarket: () => void;
  convertInrToActiveCurrency: (inrAmount: number) => number;
  formatMarketPair: (indiaText: string, uaeText: string) => string;
  formatMarketAmount: (
    inrAmount: number,
    options?: {
      exact?: boolean;
      aedOverride?: number;
      showCode?: boolean;
    }
  ) => string;
}

const MarketContext = createContext<MarketContextValue | null>(null);

function readInitialMarket(): MarketRegion {
  if (typeof window === 'undefined') return 'INDIA';
  try {
    const saved = window.localStorage.getItem(MARKET_STORAGE_KEY);
    if (saved === 'UAE' || saved === 'INDIA') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in private browsing or restricted frames
  }
  return 'INDIA';
}

export function roundInrToAed(inrAmount: number): number {
  if (!Number.isFinite(inrAmount) || inrAmount <= 0) return 0;
  const raw = inrAmount / INR_PER_AED;
  if (raw < 10) {
    return Math.round(raw * 100) / 100;
  }
  if (raw < 500) {
    return Math.round(raw / 5) * 5;
  }
  return Math.round(raw / 25) * 25;
}

export function MarketProvider({ children }: { children: ReactNode }) {
  const [market, setMarketState] = useState<MarketRegion>(readInitialMarket);

  const setMarket = useCallback((next: MarketRegion) => {
    setMarketState(next);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(MARKET_STORAGE_KEY, next);
      } catch {
        // Ignore storage write failures
      }
    }
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.market = market;
    }
  }, [market]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleStorage = (event: StorageEvent) => {
      if (event.key === MARKET_STORAGE_KEY && (event.newValue === 'INDIA' || event.newValue === 'UAE')) {
        setMarketState(event.newValue);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const toggleMarket = useCallback(() => {
    setMarket(market === 'INDIA' ? 'UAE' : 'INDIA');
  }, [market, setMarket]);

  const value = useMemo<MarketContextValue>(() => {
    const isUae = market === 'UAE';
    const currency: MarketCurrency = isUae ? 'AED' : 'INR';
    const currencySymbol: '₹' | 'AED' = isUae ? 'AED' : '₹';
    const countryName = isUae ? 'United Arab Emirates' : 'India';
    const flag = isUae ? '🇦🇪' : '🇮🇳';
    const regionLabel = isUae
      ? 'UAE Focus · AED Billing & Emirates Market'
      : 'India Focus · INR Billing & Pan-India Market';

    const convertInrToActiveCurrency = (inrAmount: number) =>
      isUae ? roundInrToAed(inrAmount) : inrAmount;

    const formatMarketPair = (indiaText: string, uaeText: string) =>
      isUae ? uaeText : indiaText;

    const formatMarketAmount = (
      inrAmount: number,
      options?: { exact?: boolean; aedOverride?: number; showCode?: boolean }
    ): string => {
      if (!Number.isFinite(inrAmount)) return isUae ? 'AED 0' : '₹0';
      if (isUae) {
        const aedVal =
          options?.aedOverride !== undefined ? options.aedOverride : roundInrToAed(inrAmount);
        const formatted = new Intl.NumberFormat('en-US', {
          minimumFractionDigits: options?.exact && aedVal % 1 !== 0 ? 2 : 0,
          maximumFractionDigits: options?.exact ? 2 : 0,
        }).format(aedVal);
        return `AED ${formatted}`;
      }
      const formattedInr = new Intl.NumberFormat('en-IN', {
        minimumFractionDigits: options?.exact && inrAmount % 1 !== 0 ? 2 : 0,
        maximumFractionDigits: options?.exact ? 2 : 0,
      }).format(inrAmount);
      return options?.showCode ? `₹${formattedInr} INR` : `₹${formattedInr}`;
    };

    return {
      market,
      currency,
      currencySymbol,
      isUae,
      countryName,
      flag,
      regionLabel,
      setMarket,
      toggleMarket,
      convertInrToActiveCurrency,
      formatMarketPair,
      formatMarketAmount,
    };
  }, [market, setMarket, toggleMarket]);

  return <MarketContext.Provider value={value}>{children}</MarketContext.Provider>;
}

const FALLBACK_MARKET: MarketContextValue = {
  market: 'INDIA',
  currency: 'INR',
  currencySymbol: '₹',
  isUae: false,
  countryName: 'India',
  flag: '🇮🇳',
  regionLabel: 'India Focus · INR Billing & Pan-India Market',
  setMarket: () => undefined,
  toggleMarket: () => undefined,
  convertInrToActiveCurrency: (n) => n,
  formatMarketPair: (indiaText) => indiaText,
  formatMarketAmount: (inrAmount, options) => {
    const formattedInr = new Intl.NumberFormat('en-IN', {
      minimumFractionDigits: options?.exact && inrAmount % 1 !== 0 ? 2 : 0,
      maximumFractionDigits: options?.exact ? 2 : 0,
    }).format(inrAmount || 0);
    return options?.showCode ? `₹${formattedInr} INR` : `₹${formattedInr}`;
  },
};

export function useMarket(): MarketContextValue {
  return useContext(MarketContext) || FALLBACK_MARKET;
}
