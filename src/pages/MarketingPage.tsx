import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Search,
  X,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ABOUT_PILLARS,
  AppRoute,
  EXPERIENCE_MILESTONES,
  IMAGES,
  OFFICIAL_CONTACT,
  RATE_CARD_ITEMS,
  SERVICE_MARKETPLACE_CATEGORIES,
  TRAINING_CURRICULUM,
} from '../data/akyinData';
import { SuiteServiceItem, suiteApi } from '../services/suiteApi';
import { useMarket } from '../context/MarketContext';
import { ClientSuccessCarousel } from '../components/ClientSuccessCarousel';
import { ContactDispatcher } from '../components/ContactDispatcher';
import { DedicatedTsmSection } from '../components/DedicatedTsmSection';
import { EditorialReveal } from '../components/EditorialReveal';
import { EthicalGrowthProofSection } from '../components/EthicalGrowthProofSection';
import {
  BusinessWidgetTabId,
  InteractiveBusinessWidgets,
} from '../components/InteractiveBusinessWidgets';
import {
  GlassButton,
  GlassCard,
  GlassImageFrame,
  GlassPanel,
} from '../components/liquid-glass';
import { PresentationViewer } from '../components/PresentationViewer';
import { ResilientImage } from '../components/ResilientImage';
import { ServiceBillingDisclaimer } from '../components/ServiceBillingDisclaimer';
import { SocialLinks } from '../components/SocialLinks';
import { ALL_BUSINESSES_DECK, AUTOMOTIVE_DECK } from '../data/presentationDecks';

interface MarketingPageProps {
  onNavigate?: (route: AppRoute) => void;
}

type FormatMarketAmountFn = (
  inrAmount: number,
  options?: { exact?: boolean; aedOverride?: number; showCode?: boolean }
) => string;

function formatStandalonePriceSummary(
  svc: SuiteServiceItem,
  formatMarketAmount: FormatMarketAmountFn
): string {
  if (svc.id === 'srv-bulk-sms') {
    const pkg = svc.packagePrice || 3000;
    const rate = svc.unitRate ?? 0.3;
    return `${formatMarketAmount(pkg)} / ${(svc.includedUnits || 10000).toLocaleString('en-IN')} SMS (${formatMarketAmount(rate, { exact: true })}/SMS)`;
  }
  if (svc.id === 'srv-whatsapp-messaging') {
    const setup = svc.whatsappSetupFee ?? svc.setupFee ?? 4999;
    const msgRate = svc.whatsappPerMessageRate ?? svc.unitRate ?? 1.5;
    return `Setup ${formatMarketAmount(setup)} · ${formatMarketAmount(msgRate, { exact: true })}/msg separate`;
  }
  const oneTime = svc.oneTimePrice || svc.setupFee || 0;
  const monthly = svc.monthlyPrice || svc.recurringFee || 0;
  if (svc.pricingModel === 'custom' || (oneTime <= 0 && monthly <= 0)) {
    return 'Custom Quote on Request';
  }
  const parts: string[] = [];
  if (oneTime > 0) parts.push(`${formatMarketAmount(oneTime)} ${svc.billingCycle === 'one-time' ? 'project' : 'setup'}`);
  if (monthly > 0) parts.push(`${formatMarketAmount(monthly)}/mo`);
  return parts.join(' · ');
}

export function MarketingPage({ onNavigate }: MarketingPageProps) {
  const { currency, isUae, formatMarketAmount } = useMarket();
  const shouldReduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [serviceSearch, setServiceSearch] = useState('');
  const [liveCategories, setLiveCategories] = useState<string[]>([...SERVICE_MARKETPLACE_CATEGORIES]);
  const [liveServices, setLiveServices] = useState<SuiteServiceItem[]>([]);
  const [loadingCatalogue, setLoadingCatalogue] = useState(true);
  const [rateSearch, setRateSearch] = useState('');
  const [widgetTab, setWidgetTab] = useState<BusinessWidgetTabId>('roi');
  const [selectedEnquiryType, setSelectedEnquiryType] = useState(
    'Automotive Dealership Marketing & Sales Strategy'
  );

  useEffect(() => {
    let active = true;
    suiteApi
      .fetchPublicServices()
      .then((res) => {
        if (!active) return;
        if (Array.isArray(res.categories) && res.categories.length > 0) {
          setLiveCategories(res.categories);
        }
        const seen = new Set<string>();
        const deduped: SuiteServiceItem[] = [];
        for (const s of res.services || []) {
          const key = s.name.trim().toLowerCase();
          if (!s.active || seen.has(key)) continue;
          seen.add(key);
          deduped.push(s);
        }
        setLiveServices(deduped);
      })
      .catch(() => {
        if (active) setLiveServices([]);
      })
      .finally(() => {
        if (active) setLoadingCatalogue(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const safeNavigate = (route: AppRoute) => {
    if (onNavigate) {
      onNavigate(route);
      return;
    }
    window.history.pushState({}, '', route);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  const jumpToMarketingWidgetTab = (tab: BusinessWidgetTabId) => {
    setWidgetTab(tab);
    document.getElementById('marketing-growth-tools')?.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const filteredServices = useMemo(() => {
    const q = serviceSearch.trim().toLowerCase();
    return liveServices.filter((svc) => {
      if (activeCategory !== 'ALL' && svc.category !== activeCategory) return false;
      if (!q) return true;
      return (
        svc.name.toLowerCase().includes(q) ||
        svc.category.toLowerCase().includes(q) ||
        svc.description.toLowerCase().includes(q) ||
        (svc.deliverables || []).some((d) => d.toLowerCase().includes(q))
      );
    });
  }, [liveServices, activeCategory, serviceSearch]);

  const filteredRates = useMemo(() => {
    const q = rateSearch.trim().toLowerCase();
    if (!q) return RATE_CARD_ITEMS;
    return RATE_CARD_ITEMS.filter(
      (item) =>
        item.service.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.notes.toLowerCase().includes(q)
    );
  }, [rateSearch]);

  const handleEnquireItem = (serviceName: string) => {
    setSelectedEnquiryType(serviceName);
    const el = document.getElementById('marketing-contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* 1. Apple-Inspired Liquid Glass Marketing Agency Hero */}
      <section className="surface-silver-gradient text-[#1D1D1F] pt-12 pb-16 lg:pt-16 lg:pb-24 border-b border-[#E8E8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.06em] text-[#6E6E73]">
              AKYIN MARKETINGS · Full-Service Marketing Agency &amp; Growth Solutions
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.025em] leading-[1.06] text-[#1D1D1F] text-balance">
              AKYIN Marketing
            </h1>
            <p className="text-lg sm:text-xl text-[#1D1D1F] font-semibold leading-relaxed">
              &ldquo;Build Visibility. Attract Customers. Grow Your Business.&rdquo;
            </p>
            <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
              Marketing, digital solutions and business support for companies across industries.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <GlassButton href="#marketing-presentations" variant="primary" size="lg">
                <span>View Company Presentation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </GlassButton>
              <GlassButton
                href="/assets/akyin-all-businesses-marketing.pdf"
                download="AKYIN_All_Businesses_Marketing_Compact_11_Slides.pdf"
                variant="glass"
                size="lg"
              >
                <span>Download PDF</span>
              </GlassButton>
              <GlassButton href="#marketing-services" variant="subtle" size="lg">
                <span>Explore Agency Services</span>
              </GlassButton>
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <GlassImageFrame>
              <div className="aspect-[4/3] bg-[#FFFFFF] overflow-hidden">
                <ResilientImage
                  src={IMAGES.salesTraining}
                  alt="Apple-style isolated anodized aluminum marketing agency workstation with AKYIN emblem on seamless pure white studio background"
                  loading="eager"
                  fallbackTitle="AKYIN MARKETINGS Agency"
                  className="w-full h-full bg-[#FFFFFF]"
                  imageClassName="object-contain p-3"
                />
              </div>
            </GlassImageFrame>
          </motion.div>
        </div>
      </section>

      {/* Three Industry Categories: Automotive · Businesses · Real Estate */}
      <section className="py-14 lg:py-20 bg-white border-b border-[#E8E8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                Three Industry Marketing Divisions · India &amp; UAE
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1D1D1F]">
                Automotive, Business Marketing &amp; Real Estate.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#6E6E73] max-w-md">
              Purpose-built growth execution across dealerships, general enterprises, and India &amp; UAE property agencies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {/* Category 1: Automotive Marketing */}
            <GlassCard interactive className="p-6 sm:p-7 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <GlassImageFrame className="rounded-2xl">
                  <div className="aspect-[16/10] bg-[#FFFFFF] overflow-hidden">
                    <ResilientImage
                      src={IMAGES.heroShowroom}
                      alt="Automotive Dealership Marketing and Sales Team Coaching"
                      loading="lazy"
                      fallbackTitle="Automotive Marketing"
                      className="w-full h-full bg-[#FFFFFF]"
                      imageClassName="object-cover"
                    />
                  </div>
                </GlassImageFrame>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  01 · Automotive
                </p>
                <h3 className="font-display text-xl font-bold text-[#1D1D1F]">
                  Automotive Dealership Marketing
                </h3>
                <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                  Qualified showroom test-drive lead generation, BDC lead vetting, dealership ROI calculator, and sales executive floor coaching.
                </p>
              </div>
              <GlassButton
                variant="primary"
                size="sm"
                onClick={() => safeNavigate('/marketing/automotive')}
              >
                <span>Explore Automotive Division</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </GlassButton>
            </GlassCard>

            {/* Category 2: Business Marketing */}
            <GlassCard interactive className="p-6 sm:p-7 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <GlassImageFrame className="rounded-2xl">
                  <div className="aspect-[16/10] bg-[#FFFFFF] overflow-hidden">
                    <ResilientImage
                      src={IMAGES.salesTraining}
                      alt="Business Marketing Strategy, Websites, Creative Design and Dedicated TSM"
                      loading="lazy"
                      fallbackTitle="Business Marketing"
                      className="w-full h-full bg-[#FFFFFF]"
                      imageClassName="object-contain p-3"
                    />
                  </div>
                </GlassImageFrame>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  02 · Businesses
                </p>
                <h3 className="font-display text-xl font-bold text-[#1D1D1F]">
                  Business Marketing &amp; Growth
                </h3>
                <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                  Digital campaigns, lead generation, websites, social media, brand assets, CRM workflows, and Dedicated Territory Sales Manager support.
                </p>
              </div>
              <GlassButton
                variant="primary"
                size="sm"
                onClick={() => safeNavigate('/marketing/business')}
              >
                <span>Explore Business Marketing</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </GlassButton>
            </GlassCard>

            {/* Category 3: Real Estate (AKYIN Realty) */}
            <GlassCard interactive className="p-6 sm:p-7 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <GlassImageFrame className="rounded-2xl">
                  <div className="aspect-[16/10] bg-[#FFFFFF] overflow-hidden">
                    <ResilientImage
                      src={IMAGES.realtyHero}
                      alt="AKYIN Realty India and UAE Real Estate Growth Platform"
                      loading="lazy"
                      fallbackTitle="AKYIN Realty"
                      className="w-full h-full bg-[#FFFFFF]"
                      imageClassName="object-cover"
                    />
                  </div>
                </GlassImageFrame>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  03 · Real Estate ({isUae ? 'UAE · AED' : 'India · INR'})
                </p>
                <h3 className="font-display text-xl font-bold text-[#1D1D1F]">
                  AKYIN Realty Platform
                </h3>
                <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                  AI-assisted operating platform for property agencies across India and the UAE—featuring the 12-slide presentation, 6-step workflow, and campaign planner.
                </p>
              </div>
              <GlassButton
                variant="primary"
                size="sm"
                onClick={() => safeNavigate('/marketing/real-estate')}
              >
                <span>Explore AKYIN Realty</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </GlassButton>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Dedicated TSM Service */}
      <DedicatedTsmSection sectionId="dedicated-tsm" backgroundClass="bg-[#F5F5F7]" />


      {/* 2. About AKYIN MARKETINGS */}
      <section className="py-20 lg:py-24 bg-[#F5F5F7]">
        <EditorialReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                About AKYIN MARKETINGS
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1D1D1F] text-balance">
                Brand Strategy. Performance Intelligence. Sales Conversion.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[#1D1D1F]/85 leading-relaxed">
                Grounded in <span className="font-semibold">16 years of multi-sector commercial &amp; automobile industry experience</span> with exposure to leading brands from <span className="font-semibold">Maruti Suzuki to Audi</span>.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ABOUT_PILLARS.map((pillar, index) => (
              <motion.div
                key={pillar.number}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.45,
                  delay: shouldReduceMotion ? 0 : index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <GlassCard interactive className="h-full p-7 sm:p-8 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#6E6E73]">
                    <span className="font-mono-num font-bold text-[#1D1D1F]">
                      {pillar.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{pillar.meta}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#1D1D1F]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#6E6E73] leading-relaxed">
                    {pillar.description}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </EditorialReveal>
      </section>

      {/* 3. Standalone 10-Category Service Marketplace */}
      <section
        id="marketing-services"
        className="py-20 lg:py-24 bg-[#FFFFFF] border-t border-[#E8E8ED]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <EditorialReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                Standalone Service Marketplace · {liveCategories.length} Specialised Categories
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1D1D1F] text-balance">
                Every Service Standalone. Zero Forced Bundles.
              </h2>
              <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
                Select any individual marketing, creative, messaging, CRM, or commercial training service independently.{' '}
                <span className="font-semibold text-[#1D1D1F]">Lead Generation</span> and{' '}
                <span className="font-semibold text-[#1D1D1F]">Lead Filtering &amp; Qualification</span>{' '}
                remain strictly separate deliverables.
              </p>
            </div>

            <div className="relative w-full lg:w-80 shrink-0">
              <Search
                className="w-4 h-4 text-[#A1A1A6] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                maxLength={80}
                value={serviceSearch}
                onChange={(e) => setServiceSearch(e.target.value)}
                placeholder="Filter standalone services..."
                aria-label="Filter standalone services"
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#F5F5F7] border border-[#E8E8ED] text-sm text-[#1D1D1F] placeholder:text-[#A1A1A6] focus:outline-none focus:bg-white focus:border-[#1D1D1F]"
              />
              {serviceSearch && (
                <button
                  type="button"
                  aria-label="Clear service search"
                  onClick={() => setServiceSearch('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6E6E73] hover:text-[#1D1D1F] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </EditorialReveal>

          {/* 10 Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter standalone marketing services by category"
            className="flex flex-wrap gap-1.5 p-2.5 frosted-glass-panel rounded-3xl"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'ALL'}
              onClick={() => setActiveCategory('ALL')}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === 'ALL'
                  ? 'liquid-glass-pill-dark text-white shadow-sm'
                  : 'frosted-glass-pill text-[#1D1D1F] hover:bg-white'
              }`}
            >
              All Categories ({liveServices.length})
            </button>
            {liveCategories.map((cat) => {
              const isActive = activeCategory === cat;
              const count = liveServices.filter((s) => s.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'liquid-glass-pill-dark text-white shadow-sm'
                      : 'frosted-glass-pill text-[#1D1D1F] hover:bg-white'
                  }`}
                >
                  {cat} {count > 0 ? `(${count})` : ''}
                </button>
              );
            })}
          </div>

          {loadingCatalogue ? (
            <div className="liquid-glass-card rounded-2xl p-10 text-center text-sm text-[#6E6E73]">
              Loading standalone service catalogue...
            </div>
          ) : filteredServices.length === 0 ? (
            <div className="liquid-glass-card rounded-2xl p-10 text-center space-y-3">
              <p className="text-sm font-semibold text-[#1D1D1F]">
                No standalone services matched your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('ALL');
                  setServiceSearch('');
                }}
                className="text-xs font-semibold text-[#3A3A3F] hover:underline cursor-pointer"
              >
                Show all standalone services
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((svc, index) => {
                const priceSummary = formatStandalonePriceSummary(svc, formatMarketAmount);
                return (
                  <motion.article
                    key={svc.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                    viewport={{ once: true, amount: 'some', margin: '0px 0px -24px 0px' }}
                    transition={{
                      duration: 0.45,
                      delay: shouldReduceMotion ? 0 : Math.min((index % 3) * 0.06, 0.18),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="liquid-glass-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-5 transition-shadow duration-200 hover:shadow-[0_14px_34px_-14px_rgba(0,0,0,0.12)]"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#6E6E73]">
                        <span className="font-semibold text-[#3A3A3F] truncate">
                          {svc.category}
                        </span>
                        <span className="font-mono-num text-[11px] font-semibold text-[#1D1D1F] shrink-0">
                          {svc.deliveryPeriod}
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#1D1D1F]">
                        <a
                          href={`/services/${svc.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            safeNavigate(`/services/${svc.slug}` as AppRoute);
                          }}
                          className="hover:text-[#3A3A3F] transition-colors"
                        >
                          {svc.name}
                        </a>
                      </h3>
                      <p className="text-sm text-[#6E6E73] leading-relaxed">
                        {svc.description}
                      </p>
                      <ul className="space-y-1.5 pt-1 text-xs text-[#1D1D1F]/85">
                        {(svc.deliverables || []).slice(0, 4).map((d) => (
                          <li key={d} className="flex items-start gap-2">
                            <CheckCircle2
                              className="w-3.5 h-3.5 text-[#1D1D1F] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-[#1D1D1F]/8 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] text-[#6E6E73] font-medium">
                          Standalone Fee
                        </span>
                        <span className="font-mono-num text-xs font-bold text-[#1D1D1F] text-right">
                          {priceSummary}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <GlassButton
                          href={`/services/${svc.slug}`}
                          variant="primary"
                          size="sm"
                          onClick={(e: React.MouseEvent) => {
                            e.preventDefault();
                            safeNavigate(`/services/${svc.slug}` as AppRoute);
                          }}
                        >
                          <span>View Details</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </GlassButton>
                        <button
                          type="button"
                          onClick={() => handleEnquireItem(svc.name)}
                          className="text-xs font-semibold text-[#1D1D1F] hover:text-[#3A3A3F] px-2.5 py-1.5 rounded-lg hover:bg-[#F5F5F7] transition-colors cursor-pointer"
                        >
                          Request Quote
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 4. 16 Years of Multi-Industry & Automotive Commercial Experience */}
      <section className="py-20 lg:py-24 bg-[#F5F5F7] border-t border-[#E8E8ED]">
        <EditorialReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                16 Years of Commercial &amp; Industry Track Record
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1D1D1F] text-balance">
                Proven Experience Across Diverse Markets—Including Maruti Suzuki to Audi.
              </h2>
              <p className="text-base text-[#6E6E73] leading-relaxed">
                Sixteen years working across customer acquisition funnels, BDC follow-up systems, commercial teams, and brand growth initiatives—from retail and B2B businesses to leading automotive dealerships—ensuring marketing campaigns align with actual sales conversions.
              </p>
            </div>
            <div className="lg:col-span-6">
              <GlassImageFrame>
                <div className="aspect-[4/3] bg-[#FFFFFF] overflow-hidden">
                  <ResilientImage
                    src={IMAGES.automotiveHeritage}
                    alt="Apple-style minimal architectural glass podium display featuring the engraved AKYIN ribbon emblem"
                    loading="lazy"
                    fallbackTitle="Commercial Marketing Heritage"
                    className="w-full h-full bg-[#FFFFFF]"
                    imageClassName="object-contain p-3"
                  />
                </div>
              </GlassImageFrame>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {EXPERIENCE_MILESTONES.map((milestone, index) => (
              <motion.div
                key={milestone.number}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.45,
                  delay: shouldReduceMotion ? 0 : Math.min((index % 3) * 0.06, 0.18),
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <GlassCard
                  interactive
                  className="h-full p-6 sm:p-7 space-y-3"
                >
                  <div className="flex items-center gap-2 text-xs text-[#6E6E73]">
                    <span className="font-mono-num font-bold text-[#1D1D1F]">
                      {milestone.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{milestone.spectrum}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#1D1D1F]">
                    {milestone.title}
                  </h3>
                  <p className="text-sm text-[#6E6E73] leading-relaxed">
                    {milestone.description}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </EditorialReveal>
      </section>

      {/* 5. Dedicated Commercial Sales Training Section */}
      <section className="py-20 lg:py-24 surface-silver-gradient border-t border-[#E8E8ED]">
        <EditorialReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5">
            <GlassImageFrame className="h-full">
              <div className="h-full min-h-[340px] bg-[#FFFFFF] flex items-center justify-center">
                <ResilientImage
                  src={IMAGES.heroShowroom}
                  alt="Apple-style sleek frosted presentation tablet stand with engraved AKYIN emblem"
                  loading="lazy"
                  fallbackTitle="Commercial Sales Training"
                  className="w-full h-full bg-[#FFFFFF]"
                  imageClassName="object-contain p-4"
                />
              </div>
            </GlassImageFrame>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between space-y-7">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                Commercial &amp; Showroom Sales Training · Personality Development
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1D1D1F] text-balance">
                Develop Stronger Sales Executives. Create Better Customer Experiences.
              </h2>
              <p className="text-base text-[#6E6E73] leading-relaxed">
                Structured on-site and team sales training focused on client discipline, product presentation, consultative objection handling, and conversion craft across retail, service, and automotive environments.
              </p>
            </div>

            <GlassPanel className="rounded-3xl p-6 sm:p-7 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#1D1D1F]/8">
                <div>
                  <p className="text-xs font-medium text-[#6E6E73]">Training Session Fee</p>
                  <p className="font-mono-num text-2xl sm:text-3xl font-bold text-[#1D1D1F] mt-0.5">
                    {formatMarketAmount(50000)}{' '}
                    <span className="text-sm font-medium text-[#6E6E73]">per session</span>
                  </p>
                </div>
                <GlassButton
                  variant="primary"
                  size="md"
                  onClick={() => handleEnquireItem('Sales training')}
                >
                  <span>Request Training Proposal</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </GlassButton>
              </div>

              <p className="text-xs text-[#6E6E73]">
                Scope, duration, participant count, and location are agreed in writing before booking.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                {TRAINING_CURRICULUM.map((topic, index) => (
                  <div key={topic} className="flex items-start gap-2.5 text-sm text-[#1D1D1F]">
                    <span className="font-mono-num text-xs font-bold text-[#1D1D1F] mt-0.5">
                      {String(index + 1).padStart(2, '0')}.
                    </span>
                    <span>{topic}</span>
                  </div>
                ))}
              </div>
            </GlassPanel>
          </div>
        </EditorialReveal>
      </section>

      {/* 6. Standalone Service Rate Card & Quotation Access */}
      <section className="py-20 lg:py-24 bg-[#FFFFFF] border-t border-[#E8E8ED]">
        <EditorialReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                Transparent Standalone Pricing &amp; Commercial Terms
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1D1D1F] text-balance">
                Standalone Individual Service Rate Card.
              </h2>
              <p className="text-sm text-[#6E6E73] leading-relaxed">
                Every service at AKYIN MARKETINGS is priced and contracted independently. Use our Interactive Quotation Builder to select only the exact services your business needs.
              </p>
            </div>
            <GlassButton
              href="/pricing#quotation-builder"
              variant="primary"
              size="md"
              onClick={(e: React.MouseEvent) => {
                e.preventDefault();
                safeNavigate('/pricing#quotation-builder' as AppRoute);
              }}
            >
              <span>Open Quotation Builder</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </GlassButton>
          </div>

          {/* Searchable Individual Rate Card */}
          <div className="rounded-3xl liquid-glass-panel p-6 sm:p-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#6E6E73]">
                  Individual Service Rate Card · {RATE_CARD_ITEMS.length} Standalone Schedules
                </p>
                <h3 className="font-display text-2xl font-bold text-[#1D1D1F] mt-1">
                  Searchable Service Fee Schedule ({currency})
                </h3>
                <p className="text-xs text-[#6E6E73] mt-1.5">
                  Indicative standalone service fees in {currency} subject to written quotation · Applicable taxes extra · External costs (Meta/Google ad spend, messaging provider charges, creator fees) billed separately.
                </p>
              </div>

              <div className="relative w-full md:w-80 shrink-0">
                <Search
                  className="w-4 h-4 text-[#A1A1A6] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  maxLength={80}
                  value={rateSearch}
                  onChange={(e) => setRateSearch(e.target.value)}
                  placeholder="Search service or category..."
                  aria-label="Search rate card"
                  className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#E8E8ED] text-sm text-[#1D1D1F] placeholder:text-[#A1A1A6] focus:outline-none focus:border-[#1D1D1F] focus:ring-2 focus:ring-[#1D1D1F]/15"
                />
                {rateSearch && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setRateSearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6E6E73] hover:text-[#1D1D1F] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {filteredRates.length === 0 ? (
              <div className="rounded-2xl bg-[#FFFFFF] p-8 text-center border border-[#E8E8ED]">
                <p className="text-sm font-semibold text-[#1D1D1F]">
                  No services matched &ldquo;{rateSearch}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => setRateSearch('')}
                  className="mt-3 text-xs font-semibold text-[#1D1D1F] hover:underline cursor-pointer"
                >
                  Reset Search
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl bg-[#FFFFFF] border border-[#E8E8ED]">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E8E8ED] text-xs font-semibold text-[#6E6E73]">
                      <th className="py-3.5 px-4 sm:px-5">Service</th>
                      <th className="py-3.5 px-4 hidden md:table-cell">Category</th>
                      <th className="py-3.5 px-4 hidden lg:table-cell">Scope Notes</th>
                      <th className="py-3.5 px-4 text-right">Indicative Fee</th>
                      <th className="py-3.5 px-4 sm:px-5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8E8ED] text-sm">
                    {filteredRates.map((item) => (
                      <tr key={item.id} className="hover:bg-[#F5F5F7]/70 transition-colors">
                        <td className="py-3.5 px-4 sm:px-5 font-semibold text-[#1D1D1F]">
                          <div>{item.service}</div>
                          <div className="text-xs font-normal text-[#6E6E73] md:hidden mt-0.5">
                            {item.category}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-xs font-medium text-[#6E6E73] hidden md:table-cell whitespace-nowrap">
                          {item.category}
                        </td>
                        <td className="py-3.5 px-4 text-xs text-[#6E6E73] hidden lg:table-cell">
                          {item.notes}
                        </td>
                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          <span className="font-mono-num font-bold text-[#1D1D1F]">
                            {item.numericFee > 0 ? formatMarketAmount(item.numericFee) : item.fee}
                          </span>
                          <span className="text-xs text-[#6E6E73]">{item.unit}</span>
                        </td>
                        <td className="py-3.5 px-4 sm:px-5 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => handleEnquireItem(item.service)}
                            className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#ECECF0] hover:bg-[#1D1D1F] text-[#1D1D1F] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                          >
                            Enquire
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <ServiceBillingDisclaimer className="mt-4" />
          </div>

          {/* Official @akyinmarketing Social Strip */}
          <GlassPanel className="p-6 sm:p-8 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#6E6E73]">
                  Official Social Channels · {OFFICIAL_CONTACT.marketingSocialHandle}
                </p>
                <h3 className="font-display text-xl font-bold text-[#1D1D1F] mt-1">
                  Follow AKYIN MARKETINGS
                </h3>
              </div>
            </div>
            <SocialLinks variant="card" />
          </GlassPanel>
        </EditorialReveal>
      </section>

      {/* 6B. Official 11-Slide Company Presentations Viewer & PDF Downloads */}
      <PresentationViewer
        sectionId="marketing-presentations"
        eyebrow="Official Company Decks · 11 Slides Each"
        heading="Explore Our Company Presentations."
        subheading="View or download the full 11-slide AKYIN Marketing deck for all businesses and our dedicated automotive dealership presentation."
        decks={[ALL_BUSINESSES_DECK, AUTOMOTIVE_DECK]}
        initialDeckId="all-businesses"
        backgroundClass="bg-[#F5F5F7]"
      />

      {/* 6C. Ethical FOMO & Interactive Business Toolkit */}
      <EthicalGrowthProofSection
        onNavigate={safeNavigate}
        onJumpToConsultationWidget={() => jumpToMarketingWidgetTab('booking')}
        onJumpToLeadWidget={() => jumpToMarketingWidgetTab('enquiry')}
        backgroundClass="bg-[#FFFFFF]"
      />

      <InteractiveBusinessWidgets
        sectionId="marketing-growth-tools"
        onNavigate={safeNavigate}
        activeTab={widgetTab}
        onTabChange={setWidgetTab}
        backgroundClass="surface-silver-gradient"
      />

      {/* 6D. Client Success Testimonial Carousel (Automotive & Business Clients) */}
      <EditorialReveal>
        <ClientSuccessCarousel
          onNavigate={onNavigate}
          defaultSegment="all"
          backgroundClass="bg-[#FFFFFF]"
        />
      </EditorialReveal>

      {/* 7. Marketing Enquiry Dispatcher */}
      <EditorialReveal>
        <ContactDispatcher
          sectionId="marketing-contact"
          defaultCategory="Marketing Services Enquiry"
          defaultVertical="Akyin Marketing"
          defaultEnquiryType={selectedEnquiryType}
          heading="Request an Agency Proposal."
          subheading="Pre-select any package or individual service above and send your structured marketing enquiry directly via WhatsApp or Email."
        />
      </EditorialReveal>
    </div>
  );
}
