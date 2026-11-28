import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface AkyinLogoProps {
  wordmark?: string;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
  showSubtext?: boolean;
  className?: string;
}

const CLEAN_LOGO_SRC = '/assets/aistudio/akyin_logo_clean.png';
const MONOGRAM_SRC = '/assets/aistudio/akyin_monogram_clean.png';

export function AkyinBrandMarkSvg({
  className = 'w-7 h-7',
  title = 'AKYIN Brand Mark',
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={title}
    >
      <defs>
        <linearGradient id="akyin-mark-bg" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1D1D1F" />
          <stop offset="100%" stopColor="#3A3A40" />
        </linearGradient>
        <linearGradient id="akyin-mark-accent" x1="12" y1="10" x2="28" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#D1D1D6" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="36" height="36" rx="10" fill="url(#akyin-mark-bg)" />
      <rect x="2.5" y="2.5" width="35" height="35" rx="9.5" stroke="rgba(255,255,255,0.28)" />
      <path
        d="M20 9.5L29.5 29.5H25.2L23.2 25H16.8L14.8 29.5H10.5L20 9.5ZM20 15.8L18.1 21.4H21.9L20 15.8Z"
        fill="url(#akyin-mark-accent)"
      />
      <circle cx="28.5" cy="11.5" r="2" fill="#A1A1A6" />
    </svg>
  );
}

export function AkyinLogo({
  wordmark = 'AKYIN',
  size = 'md',
  animated = false,
  showSubtext = false,
  className = '',
}: AkyinLogoProps) {
  const shouldReduceMotion = useReducedMotion();
  const [logoImgFailed, setLogoImgFailed] = useState(false);
  const [monogramImgFailed, setMonogramImgFailed] = useState(false);
  const isCustomWordmark = wordmark.trim().toUpperCase() !== 'AKYIN';

  const logoHeightClass =
    size === 'sm'
      ? 'h-6 sm:h-7.5'
      : size === 'lg'
        ? 'h-11 sm:h-14'
        : 'h-8 sm:h-9';

  const logoMaxWidthClass =
    size === 'sm'
      ? 'max-w-[170px] sm:max-w-[190px]'
      : size === 'lg'
        ? 'max-w-[260px] sm:max-w-[320px]'
        : 'max-w-[210px] sm:max-w-[240px]';

  const monogramHeightClass =
    size === 'sm'
      ? 'h-6 w-6'
      : size === 'lg'
        ? 'h-10 w-10'
        : 'h-7 w-7';

  const customTextClass =
    size === 'sm'
      ? 'text-[15px]'
      : size === 'lg'
        ? 'text-xl sm:text-2xl'
        : 'text-[17px]';

  // Custom wordmark view: Monogram ribbon icon on frosted glass pill + text
  if (isCustomWordmark) {
    const customContent = (
      <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
        <span className="relative inline-flex items-center justify-center p-1 rounded-xl frosted-glass-pill shrink-0">
          {monogramImgFailed ? (
            <AkyinBrandMarkSvg className={monogramHeightClass} title="AKYIN" />
          ) : (
            <img
              src={MONOGRAM_SRC}
              alt="AKYIN"
              onError={() => setMonogramImgFailed(true)}
              className={`${monogramHeightClass} object-contain transition-transform duration-200 group-hover:scale-105`}
              draggable={false}
            />
          )}
        </span>
        <span className="flex flex-col leading-none">
          <span
            className={`font-display font-bold tracking-[-0.02em] text-[#1D1D1F] ${customTextClass}`}
          >
            {wordmark}
          </span>
          {showSubtext && (
            <span className="text-[10px] font-medium tracking-[0.14em] uppercase text-[#6E6E73] mt-0.5">
              Ventures
            </span>
          )}
        </span>
      </span>
    );

    if (animated && !shouldReduceMotion) {
      return (
        <motion.span
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex"
        >
          {customContent}
        </motion.span>
      );
    }
    return customContent;
  }

  // Standard brand lockup: Zero black background, pure transparent metallic/titanium 3D ribbon & typography
  // surrounded by delicate frosted glass hover response (with crisp SVG vector fallback)
  const logoContent = (
    <span
      className={`group relative inline-flex items-center py-0.5 px-1 rounded-xl transition-all duration-200 hover:bg-white/40 ${className}`}
    >
      {logoImgFailed ? (
        <span className="inline-flex items-center gap-2">
          <AkyinBrandMarkSvg className={monogramHeightClass} title="AKYIN Ventures" />
          <span className={`font-display font-bold tracking-[-0.02em] text-[#1D1D1F] ${customTextClass}`}>
            AKYIN
          </span>
        </span>
      ) : (
        <img
          src={CLEAN_LOGO_SRC}
          alt="AKYIN Ventures"
          onError={() => setLogoImgFailed(true)}
          className={`${logoHeightClass} ${logoMaxWidthClass} w-auto object-contain drop-shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-transform duration-200 group-hover:scale-[1.02]`}
          draggable={false}
        />
      )}
    </span>
  );

  if (animated && !shouldReduceMotion) {
    return (
      <motion.span
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="inline-flex"
      >
        {logoContent}
      </motion.span>
    );
  }

  return logoContent;
}
