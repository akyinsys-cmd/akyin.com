import { useEffect, useState, useRef } from 'react';
import { ArrowLeft, ArrowRight, Building2, ChevronLeft, ChevronRight, Pause, Play, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { IMAGES } from '../data/akyinData';
import { GlassImageFrame, GlassPanel } from './liquid-glass';
import { ResilientImage } from './ResilientImage';

export interface CarouselSlide {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  badge: string;
}

const CAROUSEL_SLIDES: CarouselSlide[] = [
  {
    id: 'slide-city',
    title: 'Miniature City Ecosystem',
    subtitle: 'Blending Indian residential township landscaping with modern UAE architectural glass skylines.',
    image: IMAGES.realtyMiniatureCity,
    alt: '3D architectural diorama of miniature city ecosystem combining Indian residential towers and UAE glass skyscrapers on a floating titanium monolith',
    badge: 'Dual-Market Architecture',
  },
  {
    id: 'slide-dashboard',
    title: 'Agency Manager Dashboard',
    subtitle: 'Real-time telemetry tracking New Leads, Qualified Leads, and Viewing Requests across branches.',
    image: IMAGES.realtyManagerDashboard,
    alt: '3D isometric illustration of Realty Agency Manager Dashboard with floating KPI widgets and character agent persona',
    badge: 'Slide 09 · Executive Governance',
  },
  {
    id: 'slide-uae',
    title: 'Modern UAE Skyline & Marina',
    subtitle: 'Gleaming faceted glass architecture, waterfront promenade with moored yachts, and palm-fringed boulevards.',
    image: IMAGES.realtyUaeIsometric,
    alt: 'Premium 3D isometric architectural illustration of modern UAE skyline and waterfront marina with yachts',
    badge: 'UAE Freehold & Off-Plan',
  },
  {
    id: 'slide-india',
    title: 'Indian Residential Township',
    subtitle: 'Expansive contemporary high-rise towers with cascading sky-gardens, central park, and clubhouse.',
    image: IMAGES.realtyIndiaIsometric,
    alt: 'Premium 3D isometric architectural illustration of Indian residential township with lush landscaping and central park',
    badge: 'India Metro & RERA Ready',
  },
  {
    id: 'slide-intake',
    title: 'AI Robot Lead Intake',
    subtitle: 'Autonomous robotic intake terminal receiving digital enquiry cards from Meta and Google ads.',
    image: IMAGES.workflowLeadCapture,
    alt: '3D isometric illustration of AI robotic intake terminal processing incoming real estate leads',
    badge: 'Stage 01 · Instant Capture',
  },
  {
    id: 'slide-viewing',
    title: 'Professional Agent Viewing',
    subtitle: 'Friendly real estate agent interacting with prospective buyer at a luxury showroom model.',
    image: IMAGES.workflowViewing,
    alt: '3D isometric illustration of professional agent and client reviewing a property showroom model',
    badge: 'Stage 06 · Advisor Handover',
  },
];

export function RealtyHeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (isPaused) return;
    timerRef.current = window.setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
    }, 4500);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, [currentIndex, isPaused]);

  const goToSlide = (idx: number) => {
    setCurrentIndex(idx);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length);
  };

  const activeSlide = CAROUSEL_SLIDES[currentIndex];

  return (
    <div
      className="relative space-y-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <GlassImageFrame>
        <div className="aspect-[16/10] sm:aspect-[4/3] bg-[#FFFFFF] overflow-hidden relative group">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <ResilientImage
                src={activeSlide.image}
                alt={activeSlide.alt}
                loading="eager"
                fallbackTitle={activeSlide.title}
                className="w-full h-full bg-[#FFFFFF]"
                imageClassName="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
            </motion.div>
          </AnimatePresence>

          {/* Floating Controls Overlay */}
          <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 bg-black/40 backdrop-blur-md rounded-full px-3 py-1.5 text-white text-[11px] font-semibold border border-white/20">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>{currentIndex + 1} / {CAROUSEL_SLIDES.length}</span>
            <button
              type="button"
              onClick={() => setIsPaused(!isPaused)}
              className="ml-1 hover:text-emerald-300 transition-colors cursor-pointer"
              aria-label={isPaused ? 'Resume auto-rotation' : 'Pause auto-rotation'}
            >
              {isPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
            </button>
          </div>

          <div className="absolute inset-y-0 left-2 flex items-center z-10">
            <button
              type="button"
              onClick={prevSlide}
              className="w-8 h-8 rounded-full bg-white/80 hover:bg-white text-[#1D1D1F] border border-[#E8E8ED] flex items-center justify-center shadow-md transition-colors cursor-pointer"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
          </div>

          <div className="absolute inset-y-0 right-2 flex items-center z-10">
            <button
              type="button"
              onClick={nextSlide}
              className="w-8 h-8 rounded-full bg-white/80 hover:bg-white text-[#1D1D1F] border border-[#E8E8ED] flex items-center justify-center shadow-md transition-colors cursor-pointer"
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </GlassImageFrame>

      {/* Caption Card & Dot Indicators */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <GlassPanel className="rounded-2xl px-5 py-3.5 flex items-center gap-3 shadow-md flex-1">
          <span className="w-7 h-7 rounded-full bg-[#1D1D1F]/8 text-[#1D1D1F] flex items-center justify-center shrink-0">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
          <div className="text-xs min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-[#1D1D1F] truncate">{activeSlide.title}</span>
              <span className="px-2 py-0.5 rounded-md bg-[#F5F5F7] text-[#6E6E73] font-mono-num text-[10px]">
                {activeSlide.badge}
              </span>
            </div>
            <p className="text-[#6E6E73] truncate">{activeSlide.subtitle}</p>
          </div>
        </GlassPanel>

        {/* Indicator Dots */}
        <div className="flex items-center justify-center gap-1.5 shrink-0 px-2">
          {CAROUSEL_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goToSlide(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                currentIndex === idx ? 'w-6 bg-[#1D1D1F]' : 'w-2 bg-[#D1D1D6] hover:bg-[#A1A1A6]'
              }`}
              aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
