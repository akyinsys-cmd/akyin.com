import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Car,
  ChevronLeft,
  ChevronRight,
  Compass,
  Package,
  Pause,
  Play,
  Quote,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AppRoute, CLIENT_TESTIMONIALS, ClientTestimonial } from '../data/akyinData';
import { GlassButton, GlassCard } from './liquid-glass';

interface ClientTestimonialsProps {
  onNavigate?: (route: AppRoute) => void;
  sectionId?: string;
  backgroundClass?: string;
}

const CYCLE_INTERVAL_MS = 6000;

export function ClientTestimonials({
  onNavigate,
  sectionId = 'client-testimonials',
  backgroundClass = 'bg-[#FFFFFF]',
}: ClientTestimonialsProps) {
  const shouldReduceMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const progressIntervalRef = useRef<number | null>(null);

  const testimonials = CLIENT_TESTIMONIALS;
  const currentStory = testimonials[currentIndex];

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setProgress(0);
  }, [testimonials.length]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setProgress(0);
  }, [testimonials.length]);

  const handleSelect = (idx: number) => {
    setCurrentIndex(idx);
    setProgress(0);
  };

  // Auto-scroll progress and cycle timer
  useEffect(() => {
    if (shouldReduceMotion || isPaused) {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      return;
    }

    const intervalStep = 50; // Update progress every 50ms
    progressIntervalRef.current = window.setInterval(() => {
      setProgress((prev) => {
        const next = prev + (intervalStep / CYCLE_INTERVAL_MS) * 100;
        if (next >= 100) {
          handleNext();
          return 0;
        }
        return next;
      });
    }, intervalStep);

    return () => {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, [shouldReduceMotion, isPaused, handleNext]);

  const getSectorIcon = (segment: string) => {
    switch (segment) {
      case 'automotive':
        return <Car className="w-3.5 h-3.5 text-[#1D1D1F]" aria-hidden="true" />;
      case 'business':
        return <Building2 className="w-3.5 h-3.5 text-[#1D1D1F]" aria-hidden="true" />;
      default:
        return <TrendingUp className="w-3.5 h-3.5 text-[#1D1D1F]" aria-hidden="true" />;
    }
  };

  return (
    <section
      id={sectionId}
      className={`py-20 lg:py-28 ${backgroundClass} border-t border-[#E8E8ED] relative overflow-hidden`}
      aria-label="Client Testimonials and Success Stories"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header with Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                Client Testimonials · Verified Outcomes
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] text-[#1D1D1F] text-balance">
              Proven Commercial Results Across Automotive &amp; Business Sectors.
            </h2>
            <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
              Real testimonials from dealership principals, retail owners, and B2B leaders who partner with AKYIN for performance marketing, lead qualification, and strategic growth.
            </p>
          </div>

          {/* Autoplay & Direction Controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume auto-scroll' : 'Pause auto-scroll'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E8E8ED] bg-[#F5F5F7] hover:bg-[#E8E8ED] text-xs font-semibold text-[#1D1D1F] transition-colors cursor-pointer"
            >
              {isPaused ? (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Auto-cycling</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-9 h-9 rounded-full border border-[#E8E8ED] bg-white hover:bg-[#F5F5F7] flex items-center justify-center text-[#1D1D1F] transition-colors cursor-pointer shadow-xs"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-9 h-9 rounded-full border border-[#E8E8ED] bg-white hover:bg-[#F5F5F7] flex items-center justify-center text-[#1D1D1F] transition-colors cursor-pointer shadow-xs"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Featured Liquid-Glass Spotlight Card */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative min-h-[380px] sm:min-h-[340px]"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStory.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="liquid-glass-card rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#E8E8ED] bg-white shadow-xl relative overflow-hidden"
            >
              {/* Subtle top progress bar indicator */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#F0F0F2]">
                <div
                  className="h-full bg-[#1D1D1F] transition-all duration-75 ease-linear"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left: Testimonial & Client Narrative */}
                <div className="lg:col-span-8 space-y-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#F5F5F7] border border-[#E8E8ED] text-xs font-semibold text-[#1D1D1F]">
                      {getSectorIcon(currentStory.segment)}
                      <span>{currentStory.verticalLabel}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#6E6E73]">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#1D1D1F]" aria-hidden="true" />
                      <span>Verified Client Engagement</span>
                    </span>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-[#1D1D1F] leading-snug">
                      &ldquo;{currentStory.headline}&rdquo;
                    </h3>
                    <p className="text-base sm:text-lg text-[#3A3A3F] leading-relaxed italic">
                      &ldquo;{currentStory.quote}&rdquo;
                    </p>
                  </div>

                  {/* Client Attributions */}
                  <div className="pt-4 border-t border-[#E8E8ED] flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-full bg-[#1D1D1F] text-white flex items-center justify-center font-bold text-sm tracking-wider shadow-sm">
                        {currentStory.clientName
                          .split(' ')
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join('')}
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-[#1D1D1F]">
                          {currentStory.clientName}
                        </div>
                        <div className="text-xs text-[#6E6E73]">
                          {currentStory.role} ·{' '}
                          <span className="font-medium text-[#1D1D1F]">
                            {currentStory.organization}
                          </span>
                        </div>
                        <div className="text-[11px] text-[#8E8E93]">{currentStory.location}</div>
                      </div>
                    </div>

                    {currentStory.route && onNavigate && (
                      <GlassButton
                        variant="subtle"
                        size="sm"
                        onClick={() => onNavigate(currentStory.route!)}
                        className="text-xs"
                      >
                        <span>{currentStory.ctaLabel || 'Learn More'}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </GlassButton>
                    )}
                  </div>
                </div>

                {/* Right: Quantified Impact Metric Card */}
                <div className="lg:col-span-4 bg-[#F5F5F7] rounded-2xl p-6 sm:p-8 border border-[#E8E8ED] space-y-4 text-center lg:text-left">
                  <div className="space-y-1">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6E6E73] block">
                      Measured Commercial Impact
                    </span>
                    <div className="font-mono-num text-4xl sm:text-5xl font-bold text-[#1D1D1F] tracking-tight">
                      {currentStory.metricValue}
                    </div>
                    <div className="text-sm font-semibold text-[#1D1D1F]">
                      {currentStory.metricLabel}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#E8E8ED] text-xs text-[#6E6E73]">
                    <div className="font-medium text-[#1D1D1F]">Timeframe &amp; Scope:</div>
                    <div className="mt-0.5">{currentStory.timeframe}</div>
                  </div>

                  <div className="pt-2">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#6E6E73] bg-white px-2.5 py-1 rounded-md border border-[#E8E8ED]">
                      <Quote className="w-3 h-3 text-[#1D1D1F]" aria-hidden="true" />
                      <span>{currentStory.organization}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Interactive Story Selectors & Continuous Auto-Scroll Showcase Strip */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-[#6E6E73]">
            <span>Select any client outcome or allow auto-cycle:</span>
            <span className="font-mono-num font-semibold text-[#1D1D1F]">
              {currentIndex + 1} of {testimonials.length}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {testimonials.map((story, idx) => {
              const active = idx === currentIndex;
              return (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  className={`p-3 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-[#1D1D1F] text-white border-[#1D1D1F] shadow-sm'
                      : 'bg-white hover:bg-[#F5F5F7] text-[#1D1D1F] border-[#E8E8ED]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-wider ${
                        active ? 'text-white/70' : 'text-[#6E6E73]'
                      }`}
                    >
                      {story.segment}
                    </span>
                    <span
                      className={`text-xs font-mono-num font-bold ${
                        active ? 'text-white' : 'text-[#1D1D1F]'
                      }`}
                    >
                      {story.metricValue}
                    </span>
                  </div>
                  <div
                    className={`text-xs font-bold truncate ${
                      active ? 'text-white' : 'text-[#1D1D1F]'
                    }`}
                  >
                    {story.organization}
                  </div>
                  <div
                    className={`text-[11px] truncate ${
                      active ? 'text-white/80' : 'text-[#6E6E73]'
                    }`}
                  >
                    {story.clientName}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
