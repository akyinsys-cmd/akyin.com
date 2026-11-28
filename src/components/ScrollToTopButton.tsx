import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { AppRoute } from '../data/akyinData';

interface ScrollToTopButtonProps {
  currentRoute: AppRoute;
}

const SCROLL_THRESHOLD_PX = 140;

export function ScrollToTopButton({ currentRoute }: ScrollToTopButtonProps) {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleScroll = () => {
      setVisible(window.scrollY > SCROLL_THRESHOLD_PX);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToTop = () => {
    if (typeof window === 'undefined') return;
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  // Coordinate cleanly with bottom-right floating controls without overlapping
  const positionClass =
    currentRoute === '/admin'
      ? 'bottom-5 right-5 sm:bottom-7 sm:right-7'
      : currentRoute === '/marketing/automotive'
        ? 'bottom-[8.25rem] right-5 sm:bottom-[9rem] sm:right-7'
        : 'bottom-[4.75rem] right-5 sm:bottom-[5.25rem] sm:right-7';

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={handleScrollToTop}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.94 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          whileHover={shouldReduceMotion ? undefined : { y: -2 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
          aria-label="Scroll to top"
          title="Scroll to top"
          className={`fixed ${positionClass} z-30 print:hidden w-11 h-11 rounded-full liquid-glass-cta border border-white/95 text-[#1D1D1F] inline-flex items-center justify-center shadow-[0_14px_34px_rgba(0,0,0,0.12)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] focus-visible:ring-offset-2`}
        >
          <ArrowUp className="w-4 h-4 text-[#1D1D1F]" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
