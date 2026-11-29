import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  ChevronDown,
  FileText,
  Handshake,
  Layers,
  Sparkles,
} from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import {
  AKYIN_PARTNERS,
  AppRoute,
  BRAND_LOGOS,
  DIGITAL_PRODUCT_CATEGORY_SPECS,
  IMAGES,
  OFFICIAL_CONTACT,
  PRIMARY_VENTURES,
  PUBLISHING_LINKS,
} from '../data/akyinData';
import { ContactDispatcher } from '../components/ContactDispatcher';
import { DedicatedTsmSection } from '../components/DedicatedTsmSection';
import { DirectContactSection } from '../components/DirectContactSection';
import { EditorialReveal } from '../components/EditorialReveal';
import { InternationalAvailabilitySection } from '../components/InternationalAvailabilitySection';
import {
  BusinessWidgetTabId,
  InteractiveBusinessWidgets,
} from '../components/InteractiveBusinessWidgets';
import { ResilientImage } from '../components/ResilientImage';
import { SocialLinks } from '../components/SocialLinks';
import {
  FloatingGlassCTA,
  GlassButton,
  GlassCard,
  GlassImageFrame,
  GlassPanel,
} from '../components/liquid-glass';
import { useMarket } from '../context/MarketContext';
import { useSiteConfig } from '../context/SiteConfigContext';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
  onStartEnquiry: (options: {
    category: string;
    vertical: string;
    enquiryType?: string;
  }) => void;
}

const FOUR_CORPORATE_DIVISIONS: {
  code: string;
  title: string;
  subtitle: string;
  description: string;
  route: AppRoute;
  ctaLabel: string;
}[] = [
  {
    code: '01',
    title: 'AKYIN Ventures',
    subtitle: 'Thrift Store · AICalc · Kartigo · BizNXT',
    description:
      'Owned business initiatives and specialized digital platforms spanning curated fashion retail, AI computation tools, B2B stock supply, and founder guidance.',
    route: '/ventures',
    ctaLabel: 'Explore 4 Ventures',
  },
  {
    code: '02',
    title: 'AKYIN Digital Products',
    subtitle: 'E-books · PDF Products · Digital Bundles',
    description:
      'Authored Amazon books alongside instant-download PDF workbooks, career toolkits, and personal finance systems hosted on Gumroad.',
    route: '/digital-products',
    ctaLabel: 'Browse Catalog',
  },
  {
    code: '03',
    title: 'AKYIN Marketing',
    subtitle: 'Automotive · Businesses & TSM · Real Estate',
    description:
      'Full-service performance marketing, lead qualification, Dedicated Territory Sales Managers (TSM), and specialized automotive & realty divisions.',
    route: '/marketing',
    ctaLabel: 'Explore Marketing',
  },
  {
    code: '04',
    title: 'AKYIN Partners',
    subtitle: 'Verified Commercial Network · India, UAE & Singapore',
    description:
      'Commercial brands, regional traders, automotive operators, and developers collaborating across our expanding business partner network.',
    route: '/partners',
    ctaLabel: 'View Partners',
  },
];

const MARKETING_DIVISIONS_OVERVIEW: {
  code: string;
  title: string;
  eyebrow: string;
  description: string;
  highlights: string[];
  route: AppRoute;
  ctaLabel: string;
  logo: string;
  logoAlt: string;
}[] = [
  {
    code: '01',
    title: 'Automotive Marketing',
    eyebrow: 'Dealership Growth · 16+ Years Heritage',
    description:
      'Qualified test-drive acquisition, showroom campaign management, BDC enquiry filtering, exchange drives, and floor sales coaching.',
    highlights: ['Test-Drive Lead Generation', 'BDC Hot/Warm Filtering', 'Showroom Sales Workshops'],
    route: '/marketing/automotive',
    ctaLabel: 'Open Automotive Division',
    logo: BRAND_LOGOS.marketing,
    logoAlt: 'AKYIN Automotive Marketing logo',
  },
  {
    code: '02',
    title: 'Business Marketing & TSM',
    eyebrow: 'B2B, Retail & Service Growth',
    description:
      'Modular Meta & Google Ads, social media production, conversion landing pages, branding, and custom Dedicated Territory Sales Manager support.',
    highlights: ['10 Standalone Categories', 'Dedicated TSM Proposals', 'Zero Bundle Lock-In'],
    route: '/marketing/business',
    ctaLabel: 'Open Business Division',
    logo: BRAND_LOGOS.marketing,
    logoAlt: 'AKYIN Business Marketing logo',
  },
  {
    code: '03',
    title: 'AKYIN Realty',
    eyebrow: 'Real Estate Growth · India (INR) & UAE (AED)',
    description:
      'Structured buyer, seller, landlord, tenant, and investor lead workflows matching authorised inventory across Indian metros and UAE Emirates.',
    highlights: ['12-Slide Operating Deck', 'Authorised Stock Matching', 'India & UAE Workflows'],
    route: '/marketing/real-estate',
    ctaLabel: 'Open Realty Division',
    logo: BRAND_LOGOS.marketing,
    logoAlt: 'AKYIN Realty logo',
  },
];

export function HomePage({ onNavigate, onStartEnquiry }: HomePageProps) {
  const { settings, ventures: ventureOverrides } = useSiteConfig();
  const { regionLabel } = useMarket();
  const shouldReduceMotion = useReducedMotion();
  const [widgetTab, setWidgetTab] = useState<BusinessWidgetTabId>('roi');
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], [0, 32]);

  const activePrimaryVentures = PRIMARY_VENTURES.map((baseVenture) => {
    const matchId = baseVenture.id === 'thrift-store' ? 'store' : baseVenture.id;
    const override = ventureOverrides.find(
      (v) => v.id === baseVenture.id || v.id === matchId
    );
    if (override && !override.active) return null;
    return {
      ...baseVenture,
      name:
        baseVenture.id === 'thrift-store'
          ? baseVenture.name
          : override?.title || baseVenture.name,
      sector: override?.category || baseVenture.sector,
      description: override?.description || baseVenture.description,
      externalUrl: override?.externalUrl || baseVenture.externalUrl,
    };
  }).filter((v): v is NonNullable<typeof v> => Boolean(v));

  return (
    <div>
      {/* Section 1: Hero */}
      <section
        ref={heroRef}
        className="relative surface-silver-gradient pt-24 pb-16 lg:pt-32 lg:pb-24 border-b border-[#E8E8ED] overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-1/4 w-[520px] h-[520px] rounded-full bg-white/90 blur-3xl opacity-95"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-10 w-[420px] h-[420px] rounded-full bg-[#1D1D1F]/[0.03] blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="space-y-3">
                <motion.h1
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-[-0.03em] leading-[1.05] text-[#1D1D1F] text-balance"
                >
                  {settings.heroHeadline || 'Building Ideas Into Businesses.'}
                </motion.h1>

                <motion.p
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-lg sm:text-xl font-semibold tracking-[-0.015em] text-[#3A3A3F]"
                >
                  One Vision. Multiple Ventures. Endless Possibilities.
                </motion.p>
              </div>

              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="text-base sm:text-[17px] text-[#6E6E73] leading-relaxed max-w-xl"
              >
                {settings.heroSubheadline ||
                  'AKYIN Ventures operates four clear corporate divisions: AKYIN Ventures (Thrift Store, AICalc, Kartigo, BizNXT), Digital Products, full-service AKYIN Marketing (Automotive, Businesses & TSM, Real Estate), and AKYIN Partners.'}
              </motion.p>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6E6E73]"
              >
                <span className="font-semibold text-[#1D1D1F]">INDIA 🇮🇳 | UAE 🇦🇪</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#1D1D1F]">{regionLabel}</span>
                <span aria-hidden="true">·</span>
                <span>Building Businesses. Creating Opportunities.</span>
              </motion.div>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-3 pt-2"
              >
                <GlassButton
                  variant="primary"
                  size="lg"
                  onClick={() => onNavigate('/ventures')}
                >
                  <span>Explore AKYIN Ventures</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </GlassButton>

                <GlassButton
                  variant="glass"
                  size="lg"
                  onClick={() => onNavigate('/marketing')}
                >
                  <span>Explore AKYIN Marketing</span>
                </GlassButton>

                <FloatingGlassCTA onClick={() => onNavigate('/advisory')}>
                  <span>Book Business Advisory</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#1D1D1F]" aria-hidden="true" />
                </FloatingGlassCTA>
              </motion.div>
            </motion.div>

            {/* Right 3D Liquid Glass Studio Monolith Showcase */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              style={shouldReduceMotion ? undefined : { y: heroImageY }}
              className="lg:col-span-6 relative"
            >
              <GlassImageFrame>
                <div className="group aspect-[16/10] sm:aspect-[4/3] bg-[#FFFFFF] overflow-hidden">
                  <ResilientImage
                    src={IMAGES.liquidGlassHero}
                    alt="Apple-style isolated translucent crystal prism on seamless pure white studio surface featuring the brushed metallic AKYIN ribbon emblem"
                    loading="eager"
                    branded={false}
                    fallbackTitle="AKYIN Ventures Liquid Glass"
                    className="w-full h-full bg-[#FFFFFF]"
                    imageClassName="object-contain p-2 sm:p-4 group-hover:scale-[1.03]"
                  />
                </div>
              </GlassImageFrame>

              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-5 sm:right-5">
                <GlassPanel className="rounded-2xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-full bg-[#1D1D1F]/8 text-[#1D1D1F] flex items-center justify-center shrink-0">
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <div className="text-xs">
                      <p className="font-semibold text-[#1D1D1F]">
                        Four Structured Corporate Divisions
                      </p>
                      <p className="text-[#6E6E73]">
                        Ventures · Digital Products · Marketing &amp; TSM · Partners
                      </p>
                    </div>
                  </div>
                  <span className="font-mono-num text-[11px] font-semibold text-[#1D1D1F]">
                    akyin.com
                  </span>
                </GlassPanel>
              </div>
            </motion.div>
          </div>

          <div className="mt-12 lg:mt-16 flex justify-center">
            <a
              href="#corporate-divisions"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('corporate-divisions')?.scrollIntoView({
                  behavior: shouldReduceMotion ? 'auto' : 'smooth',
                  block: 'start',
                });
              }}
              aria-label="Scroll down to explore AKYIN corporate divisions"
              className="group inline-flex flex-col items-center gap-2.5 text-xs font-medium text-[#6E6E73] hover:text-[#1D1D1F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]/30 rounded-2xl px-4 py-2"
            >
              <span className="tracking-[0.12em] uppercase text-[10px] font-semibold">
                Scroll to explore divisions
              </span>
              <motion.span
                animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="w-9 h-9 rounded-full frosted-glass-pill flex items-center justify-center text-[#1D1D1F] group-hover:bg-white transition-all shadow-xs"
              >
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              </motion.span>
            </a>
          </div>
        </div>
      </section>

      {/* Section 2: Four Core Corporate Divisions Directory */}
      <section
        id="corporate-divisions"
        className="py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E8ED]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <EditorialReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  Corporate Architecture · 4 Main Divisions
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] text-[#1D1D1F] text-balance">
                  One Parent Group. Four Distinct Divisions.
                </h2>
                <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
                  Clear operational boundaries across AKYIN Ventures, Digital Products, Multi-Industry Marketing, and our expanding commercial Partner network.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#1D1D1F] hover:underline transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Read Corporate Profile</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </EditorialReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {FOUR_CORPORATE_DIVISIONS.map((div, idx) => (
              <EditorialReveal key={div.code} delay={idx * 0.06} className="h-full flex">
                <GlassCard
                  interactive
                  className="h-full w-full rounded-3xl p-6 sm:p-7 flex flex-col justify-between space-y-6 bg-[#F5F5F7]/70 border border-[#E8E8ED]"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-[#6E6E73]">
                      <span className="font-mono-num font-bold text-[#1D1D1F]">{div.code}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate font-medium">Division</span>
                    </div>
                    <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-[#1D1D1F]">
                      {div.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#1D1D1F]/80">{div.subtitle}</p>
                    <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                      {div.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#1D1D1F]/8">
                    <GlassButton
                      variant="primary"
                      size="sm"
                      className="w-full"
                      onClick={() => onNavigate(div.route)}
                    >
                      <span>{div.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </GlassButton>
                  </div>
                </GlassCard>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Division 01 — AKYIN Ventures (Strictly 4 Primary Ventures) */}
      <section className="py-20 lg:py-28 bg-[#F5F5F7] border-b border-[#E8E8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <EditorialReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  Division 01 · AKYIN Ventures
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] text-[#1D1D1F] text-balance">
                  Four Primary AKYIN Ventures &amp; Platforms.
                </h2>
                <p className="text-sm sm:text-base text-[#6E6E73]">
                  AKYIN’s core venture portfolio uniting Thrift Store, AICalc, Kartigo, and BizNXT—distinct from marketing agency engagements and external partner relationships.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/ventures')}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#1D1D1F] hover:underline transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Open Ventures Directory</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </EditorialReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {activePrimaryVentures.map((venture, idx) => (
              <EditorialReveal
                key={venture.id}
                delay={(idx % 4) * 0.06}
                className="h-full flex flex-col"
              >
                <article className="h-full group liquid-glass-card rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl bg-white border border-[#E8E8ED]">
                  <div>
                    <div className="relative aspect-[16/10] bg-[#FFFFFF] overflow-hidden border-b border-[#E8E8ED]/70">
                      <ResilientImage
                        src={venture.image}
                        alt={venture.imageAlt}
                        loading="lazy"
                        fallbackTitle={venture.name}
                        className="w-full h-full bg-[#FFFFFF]"
                        imageClassName="object-contain p-4 group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                      />
                      {venture.logo && (
                        <div className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-white/95 p-1 border border-[#E8E8ED] shadow-sm backdrop-blur-md overflow-hidden flex items-center justify-center">
                          <img
                            src={venture.logo}
                            alt={venture.logoAlt || `${venture.name} logo`}
                            className="w-full h-full object-contain"
                            loading="lazy"
                          />
                        </div>
                      )}
                      <div className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-white/90 backdrop-blur-sm border border-[#E8E8ED] text-[10px] font-mono-num font-bold text-[#1D1D1F]">
                        {venture.code}
                      </div>
                    </div>
                    <div className="p-6 space-y-2.5">
                      <p className="text-xs font-medium text-[#6E6E73]">{venture.sector}</p>
                      <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-[#1D1D1F] group-hover:text-[#3A3A3F] transition-colors">
                        {venture.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#1D1D1F]/80">
                        {venture.positioning}
                      </p>
                      <p className="text-xs text-[#6E6E73] leading-relaxed">
                        {venture.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-[#1D1D1F]/8 flex flex-wrap items-center justify-between gap-2">
                    <GlassButton
                      variant="primary"
                      size="sm"
                      onClick={() => onNavigate(venture.route)}
                    >
                      <span>Explore Venture</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </GlassButton>

                    {venture.externalUrl && (
                      <a
                        href={venture.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#6E6E73] hover:text-[#1D1D1F] transition-colors"
                      >
                        <span>{venture.externalLabel || 'Visit Site'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Division 02 — AKYIN Digital Products Preview */}
      <section className="py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <EditorialReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  Division 02 · AKYIN Digital Products
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#1D1D1F] text-balance">
                  E-books, PDF Products &amp; Digital Bundles.
                </h2>
                <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
                  Eight authored titles published on Amazon Kindle and Google Play Books alongside structured downloadable PDF toolkits and personal finance bundles on Gumroad.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <GlassButton
                  variant="primary"
                  size="sm"
                  onClick={() => onNavigate('/digital-products')}
                >
                  <span>Explore Digital Products</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </GlassButton>
                <a
                  href={PUBLISHING_LINKS.amazonAuthorStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D1D1F] hover:underline"
                >
                  <span>Amazon Author Store</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </EditorialReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {DIGITAL_PRODUCT_CATEGORY_SPECS.map((cat, idx) => {
              const Icon =
                cat.id === 'ebooks' ? BookOpen : cat.id === 'pdf-products' ? FileText : Layers;
              const targetRoute: AppRoute =
                cat.id === 'ebooks'
                  ? ('/digital-products#ebooks-catalog' as AppRoute)
                  : cat.id === 'pdf-products'
                    ? ('/digital-products#pdf-products' as AppRoute)
                    : ('/digital-products#digital-bundles' as AppRoute);

              return (
                <EditorialReveal key={cat.id} delay={idx * 0.06} className="h-full flex">
                  <GlassCard
                    interactive
                    className="h-full w-full rounded-3xl p-7 flex flex-col justify-between space-y-6 bg-[#F5F5F7]/75 border border-[#E8E8ED]"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="w-10 h-10 rounded-2xl bg-[#FFFFFF] border border-[#E8E8ED] flex items-center justify-center text-[#1D1D1F]">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <span className="font-mono-num text-xs font-bold text-[#6E6E73]">
                          {cat.number}
                        </span>
                      </div>
                      <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#6E6E73]">
                        {cat.label}
                      </p>
                      <h3 className="font-display text-xl font-bold text-[#1D1D1F]">
                        {cat.headline}
                      </h3>
                      <p className="text-sm text-[#6E6E73] leading-relaxed">{cat.summary}</p>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-[#1D1D1F]/8">
                      <p className="text-xs text-[#6E6E73]">{cat.accessSummary}</p>
                      <button
                        type="button"
                        onClick={() => onNavigate(targetRoute)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D1D1F] hover:underline cursor-pointer"
                      >
                        <span>View {cat.label}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </GlassCard>
                </EditorialReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5: Division 03 — AKYIN Marketing (3 Industry Categories) */}
      <section className="py-20 lg:py-28 bg-[#F5F5F7] border-b border-[#E8E8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <EditorialReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  Division 03 · AKYIN Marketing
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#1D1D1F] text-balance">
                  Three Industry Marketing Divisions.
                </h2>
                <p className="text-sm sm:text-base text-[#6E6E73]">
                  Specialized marketing execution across Automotive dealerships, Business growth &amp; Dedicated TSM, and Real Estate (AKYIN Realty) across India and the UAE.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <GlassButton
                  variant="primary"
                  size="sm"
                  onClick={() => onNavigate('/marketing')}
                >
                  <span>Explore Marketing Hub</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </GlassButton>
                <GlassButton
                  variant="glass"
                  size="sm"
                  onClick={() => onNavigate('/pricing')}
                >
                  <span>View Standalone Rate Card</span>
                </GlassButton>
              </div>
            </div>
          </EditorialReveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {MARKETING_DIVISIONS_OVERVIEW.map((item, idx) => (
              <EditorialReveal key={item.code} delay={idx * 0.06} className="h-full flex">
                <GlassCard
                  interactive
                  className="h-full w-full rounded-3xl p-7 flex flex-col justify-between space-y-6 bg-[#FFFFFF] border border-[#E8E8ED]"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono-num text-xs font-bold text-[#1D1D1F]">
                        {item.code} · {item.eyebrow}
                      </span>
                      <div className="w-8 h-8 rounded-lg bg-white border border-[#E8E8ED] p-0.5 overflow-hidden shrink-0">
                        <img
                          src={item.logo}
                          alt={item.logoAlt}
                          className="w-full h-full object-contain"
                          loading="lazy"
                        />
                      </div>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#1D1D1F]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#6E6E73] leading-relaxed">{item.description}</p>
                    <ul className="space-y-1.5 pt-1 text-xs text-[#1D1D1F]">
                      {item.highlights.map((hl) => (
                        <li key={hl} className="flex items-center gap-2">
                          <span aria-hidden="true" className="text-[#6E6E73] font-bold">
                            ·
                          </span>
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#1D1D1F]/8">
                    <GlassButton
                      variant="primary"
                      size="sm"
                      className="w-full"
                      onClick={() => onNavigate(item.route)}
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </GlassButton>
                  </div>
                </GlassCard>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Dedicated TSM Service */}
      <DedicatedTsmSection
        compact
        sectionId="home-dedicated-tsm"
        backgroundClass="bg-[#FFFFFF]"
      />

      {/* Section 7: Division 04 — AKYIN Partners ("Our Network Continues to Grow") */}
      <section
        id="akyin-partners"
        className="py-20 lg:py-24 bg-[#F5F5F7] border-t border-[#E8E8ED]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <EditorialReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  <Handshake className="w-4 h-4 text-[#1D1D1F]" aria-hidden="true" />
                  <span>Division 04 · AKYIN Partners</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#1D1D1F] text-balance">
                  Our Network Continues to Grow.
                </h2>
                <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
                  AKYIN works with businesses across different industries and markets. Our partner network continues to expand.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <GlassButton
                  variant="primary"
                  size="sm"
                  onClick={() => onNavigate('/partners')}
                >
                  <span>Explore Partner Network</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </GlassButton>
                <GlassButton
                  variant="glass"
                  size="sm"
                  onClick={() => onNavigate('/partners#become-a-partner' as AppRoute)}
                >
                  <span>Become a Partner</span>
                </GlassButton>
              </div>
            </div>
          </EditorialReveal>

          <EditorialReveal delay={0.05}>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
              {AKYIN_PARTNERS.map((partner) => (
                <div
                  key={partner.id}
                  className="bg-[#FFFFFF] rounded-2xl p-5 border border-[#E8E8ED] flex items-center justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1D1D1F]/30"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    {partner.logo ? (
                      <div className="w-11 h-11 rounded-xl bg-white border border-[#E8E8ED] p-1 overflow-hidden shrink-0 flex items-center justify-center">
                        <img
                          src={partner.logo}
                          alt={partner.logoAlt || `${partner.name} logo`}
                          className="w-full h-full object-contain"
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <div className="w-11 h-11 rounded-xl bg-[#F5F5F7] border border-[#E8E8ED] flex items-center justify-center font-mono-num text-xs font-bold text-[#1D1D1F] shrink-0">
                        {partner.monogram}
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-bold text-[#1D1D1F] truncate">
                        {partner.name}
                      </h3>
                      <p className="text-[11px] font-medium text-[#6E6E73] truncate">
                        {partner.relationshipLabel}
                      </p>
                    </div>
                  </div>
                  {partner.internalRoute && (
                    <button
                      type="button"
                      onClick={() => onNavigate(partner.internalRoute!)}
                      className="text-xs font-semibold text-[#1D1D1F] hover:underline shrink-0 cursor-pointer"
                    >
                      View
                    </button>
                  )}
                </div>
              ))}

              {/* Ninth Grid Slot — "And many more" */}
              <div className="bg-[#FFFFFF] rounded-2xl p-5 border border-dashed border-[#D1D1D6] flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#1D1D1F] text-[#FFFFFF] flex items-center justify-center shrink-0">
                    <Building2 className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#1D1D1F]">
                      And many more
                    </h3>
                    <p className="text-[11px] text-[#6E6E73]">
                      Expanding across India, UAE &amp; regional markets
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/partners#become-a-partner' as AppRoute)}
                  className="text-xs font-semibold text-[#1D1D1F] hover:underline shrink-0 cursor-pointer"
                >
                  Join →
                </button>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* Section 8: Interactive Business Toolkit & Standalone Rate Card Preview */}
      <InteractiveBusinessWidgets
        sectionId="business-growth-tools"
        onNavigate={onNavigate}
        activeTab={widgetTab}
        onTabChange={setWidgetTab}
        backgroundClass="bg-[#FFFFFF]"
      />

      <section className="py-16 bg-[#F5F5F7] border-t border-[#E8E8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                Transparent Commercial Pricing · INR
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#1D1D1F]">
                Transparent Standalone Service Rates &amp; Advisory Fees.
              </h2>
            </div>
            <a
              href="/pricing"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/pricing');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D1D1F] hover:underline whitespace-nowrap"
            >
              <span>View Full Standalone Pricing &amp; Quotation Builder</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <a
              href="/services/meta-ads-management"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/services/meta-ads-management');
              }}
              className="frosted-glass-card rounded-2xl p-5 space-y-1.5 hover:border-[#1D1D1F]/25 transition-colors block bg-[#FFFFFF]"
            >
              <p className="text-xs font-semibold text-[#6E6E73]">Meta Ads Management</p>
              <p className="font-mono-num text-xl font-bold text-[#1D1D1F]">₹40,000/mo</p>
              <p className="text-xs text-[#6E6E73]">Standalone paid campaigns · Direct ad spend</p>
            </a>
            <a
              href="/services/lead-filtering"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/services/lead-filtering');
              }}
              className="frosted-glass-card rounded-2xl p-5 space-y-1.5 hover:border-[#1D1D1F]/25 transition-colors block bg-[#FFFFFF]"
            >
              <p className="text-xs font-semibold text-[#6E6E73]">Lead Filtering &amp; Qualification</p>
              <p className="font-mono-num text-xl font-bold text-[#1D1D1F]">₹24,000/mo</p>
              <p className="text-xs text-[#6E6E73]">Strict enquiry vetting &amp; Hot/Warm sorting</p>
            </a>
            <a
              href="/services/bulk-sms"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/services/bulk-sms');
              }}
              className="frosted-glass-card rounded-2xl p-5 space-y-1.5 hover:border-[#1D1D1F]/25 transition-colors block bg-[#FFFFFF]"
            >
              <p className="text-xs font-semibold text-[#6E6E73]">Bulk SMS &amp; WhatsApp Setup</p>
              <p className="font-mono-num text-xl font-bold text-[#1D1D1F]">₹3,000 / ₹4,999</p>
              <p className="text-xs text-[#6E6E73]">10k SMS (₹0.30/SMS) · Separate WhatsApp setup</p>
            </a>
            <a
              href="/advisory"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/advisory');
              }}
              className="frosted-glass-card rounded-2xl p-5 space-y-1.5 hover:border-[#1D1D1F]/25 transition-colors block bg-[#FFFFFF]"
            >
              <p className="text-xs font-semibold text-[#6E6E73]">Training &amp; 1-on-1 Advisory</p>
              <p className="font-mono-num text-xl font-bold text-[#1D1D1F]">₹50,000 / ₹3,998</p>
              <p className="text-xs text-[#6E6E73]">Sales workshop (₹50k) · 30-min IST call (₹3,998)</p>
            </a>
          </div>
        </div>
      </section>

      {/* Section 9: Official Channels & International Availability */}
      <section className="py-12 bg-[#FFFFFF] border-t border-[#E8E8ED]">
        <EditorialReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#6E6E73]">
              Follow AKYIN · Official Channels
            </p>
            <h3 className="font-display text-xl font-bold text-[#1D1D1F] mt-1">
              Connect Across Platforms
            </h3>
          </div>
          <SocialLinks variant="inline" />
        </EditorialReveal>
      </section>

      <InternationalAvailabilitySection onNavigate={onNavigate} />

      {/* Section 10: Central Enquiry Desk & Direct Contact */}
      <EditorialReveal>
        <ContactDispatcher
          sectionId="home-contact"
          heading="Contact & Partnership Enquiries."
          subheading="Connect with AKYIN Ventures for marketing agency proposals, Dedicated TSM offers, digital products, Thrift Store, AICalc, Kartigo, BizNXT, or partnership discussions."
        />
      </EditorialReveal>

      <section className="py-8 bg-[#F5F5F7] border-t border-[#E8E8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#6E6E73]">
            <a
              href={`mailto:${OFFICIAL_CONTACT.email}`}
              className="font-semibold text-[#1D1D1F] hover:underline"
            >
              {OFFICIAL_CONTACT.email}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={OFFICIAL_CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1D1D1F] hover:underline"
            >
              {OFFICIAL_CONTACT.whatsappLabel}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/terms');
              }}
              className="hover:text-[#1D1D1F] hover:underline"
            >
              Terms of Service
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/privacy');
              }}
              className="hover:text-[#1D1D1F] hover:underline"
            >
              Privacy Policy
            </a>
          </div>
          <GlassButton
            variant="primary"
            size="sm"
            onClick={() =>
              onStartEnquiry({
                category: 'Partnership Enquiry',
                vertical: 'AKYIN Ventures (Corporate Group)',
                enquiryType: 'Strategic Business Partnership',
              })
            }
          >
            <span>Open Dedicated Contact Page</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </GlassButton>
        </div>
      </section>

      <DirectContactSection onNavigate={onNavigate} />
    </div>
  );
}
