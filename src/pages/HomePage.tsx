import { ArrowRight, ArrowUpRight, ChevronDown, Sparkles } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import {
  AppRoute,
  BRAND_LOGOS,
  EXTERNAL_VERTICAL_URLS,
  IMAGES,
  OFFICIAL_CONTACT,
  PUBLISHING_LINKS,
  VENTURES_PORTFOLIO,
} from '../data/akyinData';
import { ContactDispatcher } from '../components/ContactDispatcher';
import { CustomerReviews } from '../components/CustomerReviews';
import { EcosystemSection } from '../components/EcosystemSection';
import { EditorialReveal } from '../components/EditorialReveal';
import { EthicalGrowthProofSection } from '../components/EthicalGrowthProofSection';
import { SocialLinks } from '../components/SocialLinks';
import {
  BusinessWidgetTabId,
  InteractiveBusinessWidgets,
} from '../components/InteractiveBusinessWidgets';
import {
  FloatingGlassCTA,
  GlassButton,
  GlassCard,
  GlassImageFrame,
  GlassPanel,
} from '../components/liquid-glass';
import { ResilientImage } from '../components/ResilientImage';
import { ClientSuccessCarousel } from '../components/ClientSuccessCarousel';
import { ClientTestimonials } from '../components/ClientTestimonials';
import { DirectContactSection } from '../components/DirectContactSection';
import { DownloadablePresentationsSection } from '../components/DownloadablePresentationsSection';
import { InternationalAvailabilitySection } from '../components/InternationalAvailabilitySection';
import { OurClientsSection } from '../components/OurClientsSection';
import { VerifiedClientPartners } from '../components/VerifiedClientPartners';
import { useSiteConfig } from '../context/SiteConfigContext';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
  onStartEnquiry: (options: {
    category: string;
    vertical: string;
    enquiryType?: string;
  }) => void;
}

export function HomePage({ onNavigate, onStartEnquiry }: HomePageProps) {
  const { settings, ventures: ventureOverrides } = useSiteConfig();
  const shouldReduceMotion = useReducedMotion();
  const [widgetTab, setWidgetTab] = useState<BusinessWidgetTabId>('roi');
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], [0, 32]);

  const jumpToWidgetTab = (tab: BusinessWidgetTabId) => {
    setWidgetTab(tab);
    document.getElementById('business-growth-tools')?.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const activeVentures = VENTURES_PORTFOLIO.map((baseVenture) => {
    const override = ventureOverrides.find((v) => v.id === baseVenture.id);
    if (override && !override.active) return null;
    return {
      ...baseVenture,
      name: override?.title || baseVenture.name,
      sector: override?.category || baseVenture.sector,
      description: override?.description || baseVenture.description,
      externalUrl: override?.externalUrl || baseVenture.externalUrl,
    };
  }).filter((v): v is NonNullable<typeof v> => Boolean(v));

  return (
    <div>
      {/* 1. Apple-Inspired Liquid Glass Full-Width Hero */}
      <section
        ref={heroRef}
        className="relative surface-silver-gradient pt-24 pb-16 lg:pt-32 lg:pb-24 border-b border-[#E8E8ED] overflow-hidden"
      >
        {/* Subtle studio daylight ambient halos */}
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
                  'AKYIN Ventures operates a diverse portfolio of seven independent businesses alongside a full-service marketing agency—spanning publishing, retail, AI tools, B2B supply, consulting, and multi-sector brand growth.'}
              </motion.p>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6E6E73]"
              >
                <span className="font-semibold text-[#1D1D1F]">INDIA 🇮🇳 | UAE 🇦🇪</span>
                <span aria-hidden="true">·</span>
                <span>Building Businesses. Creating Opportunities.</span>
                <span aria-hidden="true">·</span>
                <span>Serving businesses across India and the UAE.</span>
              </motion.div>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-3.5 pt-2"
              >
                <GlassButton
                  variant="primary"
                  size="lg"
                  onClick={() => onNavigate('/ventures')}
                >
                  <span>Explore Our Ventures</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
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

              {/* Floating Translucent Liquid Glass Spec Panel */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-5 sm:right-5">
                <GlassPanel className="rounded-2xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-full bg-[#1D1D1F]/8 text-[#1D1D1F] flex items-center justify-center shrink-0">
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <div className="text-xs">
                      <p className="font-semibold text-[#1D1D1F]">
                        Multiple Businesses &amp; Full-Service Marketing Agency
                      </p>
                      <p className="text-[#6E6E73]">
                        Publishing · Marketing Agency · Retail · AI · B2B · Consulting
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

          {/* Subtle Scroll-Down Discovery Indicator */}
          <div className="mt-12 lg:mt-16 flex justify-center">
            <a
              href="#our-ecosystem"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('our-ecosystem')?.scrollIntoView({
                  behavior: shouldReduceMotion ? 'auto' : 'smooth',
                  block: 'start',
                });
              }}
              aria-label="Scroll down to discover our ecosystem verticals"
              className="group inline-flex flex-col items-center gap-2.5 text-xs font-medium text-[#6E6E73] hover:text-[#1D1D1F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]/30 rounded-2xl px-4 py-2"
            >
              <span className="tracking-[0.12em] uppercase text-[10px] font-semibold">
                Scroll to explore verticals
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

      {/* Verified Client Partners Section */}
      <VerifiedClientPartners />

      {/* 2. About AKYIN Ventures (Pure White Editorial Composition) */}
      <section className="py-20 lg:py-28 bg-[#FFFFFF]">
        <EditorialReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                About AKYIN Ventures
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#1D1D1F] text-balance">
                One Business Group. Core Operating Ventures &amp; 58+ Growing Clients.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5 text-base text-[#6E6E73] leading-relaxed">
              <p className="text-[#1D1D1F] font-medium text-lg leading-relaxed">
                AKYIN Ventures operates as a diversified business group and growth marketing agency overseeing core operating ventures in independent publishing, full-service marketing and brand growth, and fashion retail—alongside supporting 58+ independent client businesses across AI technology, commerce, automotive dealerships, and consulting.
              </p>
              <p>
                Each venture operates with focused domain leadership under the central stewardship of{' '}
                <span className="font-semibold text-[#1D1D1F]">akyin.com</span>, while independent client businesses receive specialized marketing, technology, and sales enablement services.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#1D1D1F] hover:underline transition-colors cursor-pointer"
                >
                  <span>Read Corporate Profile</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </EditorialReveal>
      </section>

      {/* 3. Our Business Portfolio — Core AKYIN Operating Verticals */}
      <section className="py-20 lg:py-28 bg-[#F5F5F7] border-t border-[#E8E8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <EditorialReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  AKYIN Ventures Portfolio
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] text-[#1D1D1F] text-balance">
                  Core AKYIN Operating Verticals.
                </h2>
                <p className="text-sm sm:text-base text-[#6E6E73]">
                  Genuine operating divisions owned and built by AKYIN across publishing, full-service growth marketing, and retail commerce.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/ventures')}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#1D1D1F] hover:underline transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>View Portfolio Directory</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </EditorialReveal>

          {/* Core AKYIN Ventures Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {activeVentures.map((venture, idx) => (
              <EditorialReveal key={venture.id} delay={(idx % 3) * 0.08} className="h-full flex flex-col">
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
                    <div className="p-6 sm:p-7 space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E6E73]">
                        <span className="font-medium text-[#1D1D1F]">{venture.sector}</span>
                      </div>
                      <h3 className="font-display text-2xl font-bold tracking-[-0.015em] text-[#1D1D1F] group-hover:text-[#3A3A3F] transition-colors">
                        {venture.name}
                      </h3>
                      <p className="text-xs sm:text-sm font-semibold text-[#1D1D1F]/80">
                        {venture.positioning}
                      </p>
                      <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                        {venture.description}
                      </p>

                      {venture.id === 'marketing' && (
                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={() => onNavigate('/marketing/automotive')}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D1D1F] hover:underline cursor-pointer"
                          >
                            <span>Includes Automotive Marketing Division →</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-[#1D1D1F]/8 flex flex-wrap items-center justify-between gap-3">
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

      {/* 3B. Dedicated OUR CLIENTS Section (Businesses That Trust AKYIN for Their Growth) */}
      <OurClientsSection
        id="our-clients"
        onNavigate={onNavigate}
        backgroundClass="bg-[#FFFFFF]"
      />

      {/* 3C. Downloadable Business Services and Pricing Presentations */}
      <DownloadablePresentationsSection
        id="services-pricing-downloads"
        backgroundClass="bg-[#F5F5F7]"
      />

      {/* 4. Our Business Ecosystem — 3 Separate Ticker Categories (Ventures, Clients, Platforms) */}
      <EcosystemSection onNavigate={onNavigate} />

      {/* 5. Explore Our Ventures — Architectural Liquid Glass Composition */}
      <section className="py-20 lg:py-28 bg-[#FFFFFF] border-t border-[#E8E8ED]">
        <EditorialReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <GlassImageFrame>
                <div className="group aspect-[4/3] bg-[#FFFFFF] overflow-hidden">
                  <ResilientImage
                    src={IMAGES.liquidGlassVentures}
                    alt="Apple-style isolated layered white and frosted glass cubes engraved with the AKYIN emblem on pure white studio ground"
                    loading="lazy"
                    fallbackTitle="AKYIN Ventures Architecture"
                    className="w-full h-full bg-[#FFFFFF]"
                    imageClassName="object-contain p-3 group-hover:scale-[1.03]"
                  />
                </div>
              </GlassImageFrame>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                Explore Our Ventures
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#1D1D1F] text-balance">
                Dedicated Destinations for Readers, Shoppers, Entrepreneurs &amp; Growing Brands.
              </h2>
              <p className="text-base text-[#6E6E73] leading-relaxed">
                Whether exploring global book editions, full-service marketing agency campaigns, curated discounted fashion, everyday household value retail, natural-language AI calculation tools, wholesale B2B stock opportunities, or business consulting, navigate directly to the division built for your need.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-2">
                {VENTURES_PORTFOLIO.map((venture) => (
                  <button
                    key={venture.id}
                    type="button"
                    onClick={() => onNavigate(venture.route)}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full liquid-glass-cta text-[#1D1D1F] text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
                  >
                    {venture.logo && (
                      <img
                        src={venture.logo}
                        alt=""
                        className="w-4 h-4 rounded-full object-cover"
                      />
                    )}
                    <span>{venture.shortName}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </EditorialReveal>
      </section>

      {/* 6. Our Approach to Business */}
      <section className="py-20 lg:py-28 surface-silver-gradient border-t border-[#E8E8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <EditorialReveal>
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                Our Approach to Business
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#1D1D1F] text-balance">
                Grounded Execution Over Hype.
              </h2>
            </div>
          </EditorialReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <EditorialReveal delay={0}>
              <GlassCard className="p-7 h-full space-y-3">
                <p className="font-mono-num text-xs font-bold text-[#1D1D1F]">01</p>
                <h3 className="font-display text-xl font-bold text-[#1D1D1F]">
                  Clear Operational Boundaries
                </h3>
                <p className="text-sm text-[#6E6E73] leading-relaxed">
                  Each operating unit maintains transparent scope—keeping independent platforms, client engagements, and owned ventures clearly distinguished.
                </p>
              </GlassCard>
            </EditorialReveal>
            <EditorialReveal delay={0.07}>
              <GlassCard className="p-7 h-full space-y-3">
                <p className="font-mono-num text-xs font-bold text-[#1D1D1F]">02</p>
                <h3 className="font-display text-xl font-bold text-[#1D1D1F]">
                  Accessible Products &amp; Utilities
                </h3>
                <p className="text-sm text-[#6E6E73] leading-relaxed">
                  From books on international marketplaces and full-service brand growth to everyday retail value, AI utilities, B2B supply, and consulting guidance, our ventures emphasize practical usefulness.
                </p>
              </GlassCard>
            </EditorialReveal>
            <EditorialReveal delay={0.14}>
              <GlassCard className="p-7 h-full space-y-3">
                <p className="font-mono-num text-xs font-bold text-[#1D1D1F]">03</p>
                <h3 className="font-display text-xl font-bold text-[#1D1D1F]">
                  Honest Commercial Communication
                </h3>
                <p className="text-sm text-[#6E6E73] leading-relaxed">
                  We communicate actual capabilities, written pricing terms, and direct contact pathways without inflated claims or fabricated metrics.
                </p>
              </GlassCard>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* 7. Flagship Operating Divisions & Direct Gateways */}
      <section className="py-20 lg:py-28 bg-[#FFFFFF] border-t border-[#E8E8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <EditorialReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  AKYIN Group Divisions
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#1D1D1F] text-balance">
                  Direct Gateways Across Core Operating Ventures.
                </h2>
                <p className="text-sm sm:text-base text-[#6E6E73]">
                  Direct access to AKYIN’s owned and operated business divisions across publishing, full-service marketing, automotive dealership growth, and fashion retail.
                </p>
              </div>
              <a
                href="#our-clients"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('our-clients')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#1D1D1F] hover:underline transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>View Our 58 Clients Directory →</span>
              </a>
            </div>
          </EditorialReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* 1. Publishing */}
            <EditorialReveal delay={0} className="h-full">
              <GlassCard interactive className="h-full group rounded-3xl p-6 flex flex-col justify-between space-y-5 bg-[#FFFFFF] border border-[#E8E8ED]">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-[#6E6E73]">Publishing · Amazon &amp; Google</p>
                    <div className="w-8 h-8 rounded-lg bg-white border border-[#E8E8ED] p-0.5 overflow-hidden shadow-xs">
                      <img src={BRAND_LOGOS.publishing} alt="AKYIN Publishing logo" className="w-full h-full object-contain" />
                    </div>
                  </div>
                  <h3 className="font-editorial text-lg font-bold text-[#1D1D1F]">
                    AKYIN Publishing
                  </h3>
                  <p className="text-xs text-[#6E6E73] leading-relaxed">
                    Eight published titles on Amazon and digital productivity guides—including <span className="font-semibold text-[#1D1D1F]">The Discipline Code</span>, <span className="font-semibold text-[#1D1D1F]">The Reset Code</span>, and <span className="font-semibold text-[#1D1D1F]">The Wealth Trap</span>.
                  </p>
                </div>
                <div className="pt-3 border-t border-[#1D1D1F]/8 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('/ventures/publishing')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D1D1F] hover:underline cursor-pointer"
                  >
                    <span>Explore Books</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </button>
                  <a
                    href={PUBLISHING_LINKS.amazonAuthorStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#6E6E73] hover:text-[#1D1D1F]"
                  >
                    <span>Amazon</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </GlassCard>
            </EditorialReveal>

            {/* 2. Marketing Agency */}
            <EditorialReveal delay={0.05} className="h-full">
              <GlassCard interactive className="h-full group rounded-3xl p-6 flex flex-col justify-between space-y-5 bg-[#FFFFFF] border border-[#E8E8ED]">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-[#6E6E73]">Marketing Agency</p>
                    <div className="w-8 h-8 rounded-lg bg-white border border-[#E8E8ED] p-0.5 overflow-hidden shadow-xs">
                      <img src={BRAND_LOGOS.marketing} alt="AKYIN Marketing logo" className="w-full h-full object-contain" />
                    </div>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#1D1D1F]">
                    AKYIN Marketing
                  </h3>
                  <p className="text-xs text-[#6E6E73] leading-relaxed">
                    Full-service performance marketing, creative strategy, lead qualification retainers, and showroom sales coaching.
                  </p>
                </div>
                <div className="pt-3 border-t border-[#1D1D1F]/8 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('/ventures/marketing')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D1D1F] hover:underline cursor-pointer"
                  >
                    <span>Explore Agency</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/pricing')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D1D1F] hover:underline cursor-pointer"
                  >
                    <span>Pricing</span>
                  </button>
                </div>
              </GlassCard>
            </EditorialReveal>

            {/* 3. Automotive Marketing Division */}
            <EditorialReveal delay={0.1} className="h-full">
              <GlassCard interactive className="h-full group rounded-3xl p-6 flex flex-col justify-between space-y-5 bg-[#FFFFFF] border border-[#E8E8ED]">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-[#1D1D1F]">Dealership Specialists</p>
                    <div className="w-8 h-8 rounded-lg bg-white border border-[#E8E8ED] p-0.5 overflow-hidden shadow-xs">
                      <img src={BRAND_LOGOS.marketing} alt="AKYIN Marketing Automotive logo" className="w-full h-full object-contain" />
                    </div>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#1D1D1F]">
                    Automotive Division
                  </h3>
                  <p className="text-xs text-[#6E6E73] leading-relaxed">
                    Specialized automotive dealership marketing, qualified test-drive leads, model campaigns, and showroom sales coaching.
                  </p>
                </div>
                <div className="pt-3 border-t border-[#1D1D1F]/8">
                  <button
                    type="button"
                    onClick={() => onNavigate('/marketing/automotive')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D1D1F] hover:underline cursor-pointer"
                  >
                    <span>Dealership Growth</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </button>
                </div>
              </GlassCard>
            </EditorialReveal>

            {/* 4. Store / Thrift */}
            <EditorialReveal delay={0.15} className="h-full">
              <GlassCard interactive className="h-full group rounded-3xl p-6 flex flex-col justify-between space-y-5 bg-[#FFFFFF] border border-[#E8E8ED]">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-[#6E6E73]">Fashion Retail</p>
                    <div className="w-8 h-8 rounded-lg bg-white border border-[#E8E8ED] p-0.5 overflow-hidden shadow-xs">
                      <img src={BRAND_LOGOS.store} alt="AKYIN Store logo" className="w-full h-full object-contain" />
                    </div>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#1D1D1F]">
                    AKYIN Store · Thrift
                  </h3>
                  <p className="text-xs text-[#6E6E73] leading-relaxed">
                    Curated fashion sub-brand offering men’s and women’s apparel at exceptional discounted value.
                  </p>
                </div>
                <div className="pt-3 border-t border-[#1D1D1F]/8">
                  <button
                    type="button"
                    onClick={() => onNavigate('/ventures/store')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D1D1F] hover:underline cursor-pointer"
                  >
                    <span>Explore Store</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </button>
                </div>
              </GlassCard>
            </EditorialReveal>

            {/* 5. AICalc */}
            <EditorialReveal delay={0.2} className="h-full">
              <GlassCard interactive className="h-full group rounded-3xl p-6 flex flex-col justify-between space-y-5 bg-[#FFFFFF] border border-[#E8E8ED]">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-[#6E6E73]">AI Math &amp; Calculation</p>
                    <div className="w-8 h-8 rounded-lg bg-white border border-[#E8E8ED] p-0.5 overflow-hidden shadow-xs">
                      <img src={BRAND_LOGOS.aicalc} alt="AICalc logo" className="w-full h-full object-contain" />
                    </div>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#1D1D1F]">
                    AICalc Workspace
                  </h3>
                  <p className="text-xs text-[#6E6E73] leading-relaxed">
                    Natural-language AI calculation platform for math, currency conversions, business formulas, and real-time computation.
                  </p>
                </div>
                <div className="pt-3 border-t border-[#1D1D1F]/8 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('/ventures/aicalc')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D1D1F] hover:underline cursor-pointer"
                  >
                    <span>Explore Tool</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </button>
                  <a
                    href="https://aicalc.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#6E6E73] hover:text-[#1D1D1F]"
                  >
                    <span>aicalc.in</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </GlassCard>
            </EditorialReveal>

            {/* 6. BizNXT & Kartigo */}
            <EditorialReveal delay={0.25} className="h-full">
              <GlassCard interactive className="h-full group rounded-3xl p-6 flex flex-col justify-between space-y-5 bg-[#FFFFFF] border border-[#E8E8ED]">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-[#6E6E73]">B2B &amp; Consulting</p>
                    <div className="flex items-center -space-x-1.5">
                      <div className="w-8 h-8 rounded-lg bg-white border border-[#E8E8ED] p-0.5 overflow-hidden shadow-xs">
                        <img src={BRAND_LOGOS.biznxt} alt="BizNXT logo" className="w-full h-full object-contain" />
                      </div>
                      <div className="w-8 h-8 rounded-lg bg-white border border-[#E8E8ED] p-0.5 overflow-hidden shadow-xs">
                        <img src={BRAND_LOGOS.kartigo} alt="Kartigo logo" className="w-full h-full object-contain" />
                      </div>
                    </div>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#1D1D1F]">
                    BizNXT &amp; Kartigo
                  </h3>
                  <p className="text-xs text-[#6E6E73] leading-relaxed">
                    Enterprise strategy consulting, incubation roadmaps, and B2B wholesale commerce connecting businesses with supply pipelines.
                  </p>
                </div>
                <div className="pt-3 border-t border-[#1D1D1F]/8 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('/ventures/biznxt')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D1D1F] hover:underline cursor-pointer"
                  >
                    <span>BizNXT</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/ventures/kartigo')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D1D1F] hover:underline cursor-pointer"
                  >
                    <span>Kartigo</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </button>
                </div>
              </GlassCard>
            </EditorialReveal>
          </div>

          {/* Client Relationship Banner Callout */}
          <div className="p-6 rounded-2xl bg-[#F5F5F7] border border-[#E8E8ED] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <p className="text-sm font-semibold text-[#1D1D1F]">
                Looking for Client Platforms &amp; Independent Businesses?
              </p>
              <p className="text-xs text-[#6E6E73]">
                AICalc, Kartigo, BizNXT, Budget Bazaar, and our partner portfolio are featured under Our Clients.
              </p>
            </div>
            <a
              href="#our-clients"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('our-clients')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#1D1D1F] text-[#FFFFFF] hover:bg-[#3A3A3F] transition-colors cursor-pointer shrink-0"
            >
              <span>Explore Our Clients (58+)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Dedicated Social Channels Strip */}
      <section className="py-12 surface-silver-gradient border-t border-[#E8E8ED]">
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

      {/* Ethical FOMO & Configurable Consultation Availability Proof */}
      <EthicalGrowthProofSection
        onNavigate={onNavigate}
        onJumpToConsultationWidget={() => jumpToWidgetTab('booking')}
        onJumpToLeadWidget={() => jumpToWidgetTab('enquiry')}
        backgroundClass="bg-[#FFFFFF]"
      />

      {/* Interactive Business Toolkit (ROI, Budget Planner, Assessment, Service Finder, Enquiry, Booking) */}
      <InteractiveBusinessWidgets
        sectionId="business-growth-tools"
        onNavigate={onNavigate}
        activeTab={widgetTab}
        onTabChange={setWidgetTab}
        backgroundClass="surface-silver-gradient"
      />

      {/* Client Testimonials — Liquid-Glass Auto-Scrolling Spotlight */}
      <EditorialReveal>
        <ClientTestimonials
          onNavigate={onNavigate}
          sectionId="client-testimonials"
          backgroundClass="bg-[#FFFFFF]"
        />
      </EditorialReveal>

      {/* 8. Customer & Client Endorsements — Verified Reviews across AKYIN Ventures */}
      <EditorialReveal>
        <CustomerReviews onNavigate={onNavigate} />
      </EditorialReveal>

      {/* 9. Contact & Partnership Enquiries */}
      <EditorialReveal>
        <ContactDispatcher
          sectionId="home-contact"
          heading="Contact & Partnership Enquiries."
          subheading="Connect with AKYIN Ventures for marketing agency proposals, publishing discussions, retail collaborations, AICalc, Kartigo, BizNXT, Budget Bazaar, or corporate partnerships."
        />
      </EditorialReveal>

      {/* Transparent Pricing Summary & Corporate Gateways */}
      <section className="py-14 bg-[#FFFFFF] border-t border-[#E8E8ED]">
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
              className="frosted-glass-card rounded-2xl p-5 space-y-1.5 hover:border-[#1D1D1F]/25 transition-colors block"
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
              className="frosted-glass-card rounded-2xl p-5 space-y-1.5 hover:border-[#1D1D1F]/25 transition-colors block"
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
              className="frosted-glass-card rounded-2xl p-5 space-y-1.5 hover:border-[#1D1D1F]/25 transition-colors block"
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
              className="frosted-glass-card rounded-2xl p-5 space-y-1.5 hover:border-[#1D1D1F]/25 transition-colors block"
            >
              <p className="text-xs font-semibold text-[#6E6E73]">Training &amp; 1-on-1 Advisory</p>
              <p className="font-mono-num text-xl font-bold text-[#1D1D1F]">₹50,000 / ₹3,998</p>
              <p className="text-xs text-[#6E6E73]">Sales workshop (₹50k) · 30-min IST call (₹3,998)</p>
            </a>
          </div>

          <div className="pt-6 border-t border-[#E8E8ED] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#6E6E73]">
              <a href="mailto:connect@akyin.com" className="font-semibold text-[#1D1D1F] hover:underline">
                connect@akyin.com
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={OFFICIAL_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1D1D1F] hover:underline"
              >
                WhatsApp Connect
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
        </div>
      </section>

      {/* International Service Availability (India & UAE) */}
      <InternationalAvailabilitySection onNavigate={onNavigate} />

      {/* Direct Contact Section */}
      <DirectContactSection onNavigate={onNavigate} />
    </div>
  );
}
