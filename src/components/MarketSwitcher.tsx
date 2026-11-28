import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

export type AkyinMarket = 'IN' | 'AE';
const EVENT_NAME = 'akyin-market-change';
const STORAGE_KEY = 'akyin-market';

export function getAkyinMarket(): AkyinMarket {
  if (typeof window === 'undefined') return 'IN';
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === 'IN' || saved === 'AE') return saved;
  const locale = Intl.DateTimeFormat().resolvedOptions().locale.toLowerCase();
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone.toLowerCase();
  return locale.endsWith('-ae') || timezone.includes('dubai') ? 'AE' : 'IN';
}

export function setAkyinMarket(market: AkyinMarket) {
  window.localStorage.setItem(STORAGE_KEY, market);
  window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: market }));
}

export function useAkyinMarket() {
  const [market, setMarket] = useState<AkyinMarket>(() => getAkyinMarket());
  useEffect(() => {
    const update = (event: Event) => {
      const selected = (event as CustomEvent<AkyinMarket>).detail;
      if (selected === 'IN' || selected === 'AE') setMarket(selected);
    };
    window.addEventListener(EVENT_NAME, update);
    return () => window.removeEventListener(EVENT_NAME, update);
  }, []);
  return market;
}

export function MarketSwitcher({ compact = false }: { compact?: boolean }) {
  const market = useAkyinMarket();
  const reduceMotion = useReducedMotion();
  return (
    <div role="group" aria-label="Choose your market" className={`relative inline-flex items-center rounded-full border border-white/90 bg-white/75 p-1 shadow-[0_4px_18px_rgba(0,0,0,0.08)] backdrop-blur-xl ${compact ? 'w-full' : ''}`}>
      {(['IN', 'AE'] as const).map((item) => {
        const active = market === item;
        return (
          <button key={item} type="button" aria-pressed={active}
            onClick={() => setAkyinMarket(item)}
            className={`relative z-10 inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 ${active ? 'text-[#1D1D1F]' : 'text-[#6E6E73] hover:text-[#1D1D1F]'}`}>
            {active && <motion.span layoutId="akyin-market-pill" transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 32 }} className="absolute inset-0 -z-10 rounded-full border border-white bg-white shadow-[0_2px_8px_rgba(0,0,0,0.10)]" />}
            <span aria-hidden="true">{item === 'IN' ? '🇮🇳' : '🇦🇪'}</span>
            <span>{item === 'IN' ? 'India' : 'UAE'}</span>
          </button>
        );
      })}
    </div>
  );
}
