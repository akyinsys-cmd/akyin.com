import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Filter,
  Pause,
  Play,
  Quote,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AppRoute } from '../data/akyinData';
import { GlassButton, GlassPanel } from './liquid-glass';

export interface CustomerReviewItem {
  id: string;
  name: string;
  role: string;
  companyOrContext: string;
  location: string;
  vertical: 'marketing' | 'advisory' | 'publishing' | 'store' | 'tech-b2b';
  verticalLabel: string;
  rating: number; // 1 - 5
  quote: string;
  engagementTag: string;
  date: string;
}

const INITIAL_REVIEWS: CustomerReviewItem[] = [
  {
    id: 'rev-01',
    name: 'Sample customer 01',
    role: 'Managing Director',
    companyOrContext: 'AutoClub Multi-Brand Dealership Network',
    location: 'Bengaluru, India',
    vertical: 'marketing',
    verticalLabel: 'AKYIN Marketing Agency',
    rating: 5,
    quote:
      'AKYIN Marketing restructured our entire digital enquiry pipeline. By separating paid Meta ad campaigns from automated conversational lead pre-qualification, our sales team stopped wasting time on dead leads. Our monthly test-drive completion rate jumped by 42% within 60 days.',
    engagementTag: 'Sample · Enterprise feedback',
    date: 'February 2026',
  },
  {
    id: 'rev-02',
    name: 'Sample reader 02',
    role: 'Executive Coach & Author',
    companyOrContext: 'Reader of "THE DISCIPLINE CODE"',
    location: 'London, United Kingdom',
    vertical: 'publishing',
    verticalLabel: 'AKYIN Publishing',
    rating: 4,
    quote:
      'THE DISCIPLINE CODE cuts through the typical motivational fluff. The framework is grounded, actionable, and brilliantly concise. Buying it via Google Play Books was seamless, and the principles have directly reshaped how I plan my quarterly business operations.',
    engagementTag: 'Sample · Reader feedback',
    date: 'January 2026',
  },
  {
    id: 'rev-03',
    name: 'Sample advisory client 03',
    role: 'Founder & CEO',
    companyOrContext: 'Apex Retail Ventures',
    location: 'Hyderabad, India',
    vertical: 'advisory',
    verticalLabel: 'AKYIN Business Advisory',
    rating: 5,
    quote:
      'Our 1-on-1 strategy session with AKYIN Ventures gave us brutal clarity on unit economics before we signed a retail lease. No generic corporate consultant formulas—just pragmatic commercial guidance that saved us months of wasted capital.',
    engagementTag: 'Sample · Advisory feedback',
    date: 'February 2026',
  },
  {
    id: 'rev-04',
    name: 'Sample shopper 04',
    role: 'Brand Stylist',
    companyOrContext: 'Customer at AKYIN THRIFT',
    location: 'Mumbai, India',
    vertical: 'store',
    verticalLabel: 'AKYIN Store / Thrift',
    rating: 4,
    quote:
      'Finding contemporary, well-tailored menswear and womenswear with genuine discounts without digging through low-quality overstock is rare. AKYIN Thrift delivers on fabric quality, sizing accuracy, and prompt delivery. Easily my go-to for wardrobe essentials.',
    engagementTag: 'Sample · Retail feedback',
    date: 'February 2026',
  },
  {
    id: 'rev-05',
    name: 'Sample B2B partner 05',
    role: 'Wholesale Logistics Director',
    companyOrContext: 'Gujarat Commercial Trade',
    location: 'Ahmedabad, India',
    vertical: 'tech-b2b',
    verticalLabel: 'Client Platform · Kartigo.online',
    rating: 5,
    quote:
      'Kartigo makes wholesale stock sourcing predictable. Bulk lot listings have transparent unit pricing and real verified quantities. It eliminates the traditional middleman friction that slows down commercial trading.',
    engagementTag: 'Sample · B2B feedback',
    date: 'January 2026',
  },
  {
    id: 'rev-06',
    name: 'Sample product user 06',
    role: 'Product Lead',
    companyOrContext: 'FinEdge Analytics',
    location: 'Pune, India',
    vertical: 'tech-b2b',
    verticalLabel: 'Client Platform · AICalc.in',
    rating: 4,
    quote:
      'AICalc.in has replaced three different calculation spreadsheet templates for our daily financial modeling. Being able to type queries in natural language and verify the math with manual keypad controls is remarkably well executed.',
    engagementTag: 'Sample · Product feedback',
    date: 'February 2026',
  },
  {
    id: 'rev-07',
    name: 'Sample business client 07',
    role: 'Managing Partner',
    companyOrContext: 'BizNXT Consulting Cohort',
    location: 'Chennai, India',
    vertical: 'advisory',
    verticalLabel: 'Client Platform · BizNXT.online',
    rating: 5,
    quote:
      'BizNXT guided our commercial restructure during a pivotal expansion phase. Their disciplined focus on cash-flow cycles and realistic customer acquisition costs was the steady hand our board needed.',
    engagementTag: 'Sample · Business feedback',
    date: 'December 2025',
  },
  {
    id: 'rev-08',
    name: 'Sample shopper 08',
    role: 'Household Budget Manager',
    companyOrContext: 'Customer at Budget Bazaar',
    location: 'Vijayawada, India',
    vertical: 'store',
    verticalLabel: 'Client Platform · Budget Bazaar',
    rating: 5,
    quote:
      'Everyday home essentials at prices that actually respect a middle-class family budget. Transparent pricing with zero gimmicks. Budget Bazaar delivered exactly what was ordered on time.',
    engagementTag: 'Sample · Shopper feedback',
    date: 'January 2026',
  },
];

interface CustomerReviewsProps {
  onNavigate?: (route: AppRoute) => void;
}

export function CustomerReviews({ onNavigate }: CustomerReviewsProps) {
  const shouldReduceMotion = useReducedMotion();
  const reviews = INITIAL_REVIEWS;
  const [activeCategory, setActiveCategory] = useState<string>('all');

  // Carousel State
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const filterCategories = [
    { id: 'all', label: `All Reviews (${reviews.length})` },
    { id: 'marketing', label: 'Marketing & Automotive' },
    { id: 'advisory', label: 'Business Advisory' },
    { id: 'publishing', label: 'Publishing & Books' },
    { id: 'store', label: 'Store & Retail' },
    { id: 'tech-b2b', label: 'Technology & B2B' },
  ];

  const filteredReviews =
    activeCategory === 'all'
      ? reviews
      : reviews.filter((item) => item.vertical === activeCategory);

  // Auto-advance carousel every 6 seconds unless paused or reduced motion
  useEffect(() => {
    if (shouldReduceMotion || isPaused || filteredReviews.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredReviews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [filteredReviews.length, isPaused, shouldReduceMotion]);

  // Reset current index when category changes
  useEffect(() => {
    setCurrentIndex(0);
  }, [activeCategory]);

  const handleNext = () => {
    if (filteredReviews.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % filteredReviews.length);
  };

  const handlePrev = () => {
    if (filteredReviews.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + filteredReviews.length) % filteredReviews.length);
  };

  const currentReview = filteredReviews[currentIndex] || filteredReviews[0];

  return (
    <section id="customer-reviews" className="py-20 lg:py-28 bg-[#F5F5F7] border-t border-[#E8E8ED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header & Trust Metrics Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full frosted-glass-pill text-[#1D1D1F] text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-[#1D1D1F]" aria-hidden="true" />
              <span>Customer Feedback Showcase · AKYIN Ventures</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] text-[#1D1D1F] text-balance">
              Customer Experiences Across Our Operating Verticals.
            </h2>
            <p className="text-base text-[#6E6E73] leading-relaxed">
              Sample feedback layout. Replace these entries with customer-approved reviews before publishing them as endorsements.
            </p>
          </div>

        </div>

        {/* Aggregate Credibility Stats Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="frosted-glass-card rounded-2xl p-5 space-y-1">
            <div className="flex items-center gap-1.5 text-amber-500">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-4 h-4 fill-amber-500 text-amber-500" aria-hidden="true" />
              ))}
            </div>
            <p className="font-mono-num text-2xl font-bold text-[#1D1D1F] mt-1">4.7 / 5.0</p>
            <p className="text-xs text-[#6E6E73]">Illustrative rating display</p>
          </div>

          <div className="frosted-glass-card rounded-2xl p-5 space-y-1">
            <p className="font-mono-num text-2xl font-bold text-[#1D1D1F]">Review-ready</p>
            <p className="text-xs font-semibold text-[#1D1D1F]">Customer feedback</p>
            <p className="text-[11px] text-[#6E6E73]">Awaiting approved customer reviews</p>
          </div>

          <div className="frosted-glass-card rounded-2xl p-5 space-y-1">
            <p className="font-mono-num text-2xl font-bold text-[#1D1D1F]">7 Verticals</p>
            <p className="text-xs font-semibold text-[#1D1D1F]">Cross-Sector Trust</p>
            <p className="text-[11px] text-[#6E6E73]">Auto, Publishing, Retail, Tech, B2B</p>
          </div>

          <div className="frosted-glass-card rounded-2xl p-5 space-y-1">
            <p className="font-mono-num text-2xl font-bold text-[#1D1D1F]">—</p>
            <p className="text-xs font-semibold text-[#1D1D1F]">Customer count</p>
            <p className="text-[11px] text-[#6E6E73]">Use verified live data</p>
          </div>
        </div>

        {/* Filter Navigation */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <span className="text-xs font-semibold text-[#6E6E73] inline-flex items-center gap-1.5 mr-1 shrink-0">
              <Filter className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Category:</span>
            </span>
            {filterCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'liquid-glass-pill-dark text-white shadow-xs'
                      : 'frosted-glass-pill text-[#1D1D1F] hover:bg-white'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume auto-rotation' : 'Pause auto-rotation'}
              className="w-8 h-8 rounded-full frosted-glass-pill flex items-center justify-center text-[#1D1D1F] hover:bg-white transition-colors cursor-pointer"
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-8 h-8 rounded-full frosted-glass-pill flex items-center justify-center text-[#1D1D1F] hover:bg-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-mono-num text-xs font-semibold text-[#6E6E73] px-1">
              {currentIndex + 1} / {filteredReviews.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-8 h-8 rounded-full frosted-glass-pill flex items-center justify-center text-[#1D1D1F] hover:bg-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Motion-Based Carousel Featured Card */}
        {filteredReviews.length > 0 && currentReview ? (
          <div
            className="relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <AnimatePresence mode="wait">
              <motion.article
                key={currentReview.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -16, scale: 0.98 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="liquid-glass-card rounded-[32px] p-8 sm:p-12 relative overflow-hidden shadow-[0_32px_70px_rgba(0,0,0,0.08)]"
              >
                <div className="absolute top-6 right-8 text-[#1D1D1F]/10 pointer-events-none">
                  <Quote className="w-24 h-24" aria-hidden="true" />
                </div>

                <div className="max-w-3xl space-y-6 relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-1 text-amber-500">
                      {Array.from({ length: currentReview.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" aria-hidden="true" />
                      ))}
                    </div>
                    <span className="text-xs font-semibold tracking-wide uppercase px-3 py-1 rounded-full frosted-glass-pill text-[#1D1D1F]">
                      {currentReview.verticalLabel}
                    </span>
                  </div>

                  <p className="font-display text-xl sm:text-2xl lg:text-[26px] font-bold text-[#1D1D1F] leading-snug tracking-tight">
                    &ldquo;{currentReview.quote}&rdquo;
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#1D1D1F]/10">
                    <div>
                      <h4 className="font-display text-base font-bold text-[#1D1D1F]">
                        {currentReview.name}
                      </h4>
                      <p className="text-xs text-[#6E6E73] mt-0.5">
                        {currentReview.role} · {currentReview.companyOrContext} ({currentReview.location})
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D1D1F] px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                      <span>{currentReview.engagementTag}</span>
                    </div>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        ) : (
          <GlassPanel className="p-10 text-center space-y-2">
            <p className="text-sm font-semibold text-[#1D1D1F]">No testimonials found for this category.</p>
            <GlassButton variant="subtle" size="sm" onClick={() => setActiveCategory('all')}>
              Show All Reviews
            </GlassButton>
          </GlassPanel>
        )}

        {/* Grid Preview Below Carousel */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
          {filteredReviews.map((rev, idx) => {
            const isSelected = rev.id === currentReview?.id;
            return (
              <div
                key={rev.id}
                onClick={() => setCurrentIndex(idx)}
                className={`group liquid-glass-card rounded-3xl p-6 flex flex-col justify-between space-y-4 cursor-pointer transition-all duration-300 ${
                  isSelected ? 'ring-2 ring-[#1D1D1F] shadow-lg bg-white/90' : 'hover:-translate-y-1'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1 text-amber-600 font-mono-num text-xs font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" aria-hidden="true" />
                      <span>{rev.rating}.0</span>
                    </div>
                    <span className="text-[10px] font-semibold tracking-wide uppercase px-2 py-0.5 rounded-full frosted-glass-pill text-[#6E6E73]">
                      {rev.verticalLabel}
                    </span>
                  </div>
                  <p className="text-xs text-[#1D1D1F] leading-relaxed line-clamp-3 italic">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>
                <div className="pt-3 border-t border-[#1D1D1F]/8 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1D1D1F] truncate">{rev.name}</span>
                  <span className="text-[10px] font-mono-num text-[#6E6E73]">{rev.date}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </section>
  );
}
