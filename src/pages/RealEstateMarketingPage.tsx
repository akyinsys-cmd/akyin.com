import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  BellRing,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FolderKanban,
  Globe2,
  Inbox,
  Layers,
  PhoneCall,
  ShieldCheck,
  Sliders,
  Sparkles,
  UserCheck,
  Users,
} from 'lucide-react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { AppRoute, IMAGES, REALTY_12_SLIDE_SPEC } from '../data/akyinData';
import { useMarket } from '../context/MarketContext';
import { useRealtyShortlist } from '../context/RealtyShortlistContext';
import { ContactDispatcher } from '../components/ContactDispatcher';
import { EditorialReveal } from '../components/EditorialReveal';
import { RealtyAgencyDashboardPreview } from '../components/RealtyAgencyDashboardPreview';
import { RealtyCampaignPlanner } from '../components/RealtyCampaignPlanner';
import { RealtyFaqSection } from '../components/RealtyFaqSection';
import { RealtyImplementationRoadmap } from '../components/RealtyImplementationRoadmap';
import { RealtyLeadConversionFunnel } from '../components/RealtyLeadConversionFunnel';
import { RealtyLeadToViewingWorkflow } from '../components/RealtyLeadToViewingWorkflow';
import { RealtyPdfPresentation } from '../components/RealtyPdfPresentation';
import { RealtyPlatformExperience } from '../components/RealtyPlatformExperience';
import { RealtyPropertyEnquiryForm } from '../components/RealtyPropertyEnquiryForm';
import { RealtyHeroCarousel } from '../components/RealtyHeroCarousel';
import { RealtyShortlistBoard } from '../components/RealtyShortlistBoard';
import {
  GlassButton,
  GlassCard,
  GlassImageFrame,
  GlassPanel,
} from '../components/liquid-glass';
import { ResilientImage } from '../components/ResilientImage';

interface RealEstateMarketingPageProps {
  onNavigate?: (route: AppRoute) => void;
}

function MagneticExploreCta({ onClick }: { onClick: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Soft spring config for subtle fluid magnetic cursor pull
  const springConfig = { damping: 18, stiffness: 160, mass: 0.1 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distanceX = (e.clientX - centerX) * 0.32;
    const distanceY = (e.clientY - centerY) * 0.32;
    x.set(Math.max(-12, Math.min(12, distanceX)));
    y.set(Math.max(-12, Math.min(12, distanceY)));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      <GlassButton
        variant="primary"
        size="lg"
        onClick={onClick}
        className="group relative overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer select-none"
      >
        <span>Explore the Platform</span>
        <ArrowRight
          className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
          aria-hidden="true"
        />
      </GlassButton>
    </motion.div>
  );
}

const INDIA_CAPABILITIES = [
  { label: 'INR Budgets', detail: 'Structured buyer qualification across ₹25L to ₹10Cr+ residential & commercial bands' },
  { label: 'City & Locality Targeting', detail: 'Micro-market radius targeting across metro corridors, Tier-1 hubs & emerging suburbs' },
  { label: 'Residential & Commercial', detail: 'Apartments, gated communities, plotted developments, retail high-streets & offices' },
  { label: 'New Developments & Resale', detail: 'Separate workflows for RERA-registered project launches and secondary resale stock' },
  { label: 'Rental Properties', detail: 'Dedicated tenant screening for residential leasing and commercial space occupancy' },
  { label: 'Bedrooms & Property Area', detail: '1/2/3/4+ BHK sizing alongside exact sq.ft. carpet & super built-up criteria' },
  { label: 'Furnishing & Possession', detail: 'Unfurnished, semi-furnished, fitted options plus ready-to-move vs. phased possession dates' },
  { label: 'Language & Branch Routing', detail: 'Regional language preferences where provider-supported with branch, team, and advisor assignment' },
];

const UAE_CAPABILITIES = [
  { label: 'AED Budgets', detail: 'Calibrated qualification for AED residential purchases, off-plan plans & annual lease budgets' },
  { label: 'Emirate Selection', detail: 'Segmented campaigns and routing across Dubai, Abu Dhabi, Sharjah, and northern Emirates' },
  { label: 'Communities & Buildings', detail: 'Hyper-specific targeting across master communities, towers, waterfronts & clusters' },
  { label: 'Apartments, Villas & Townhouses', detail: 'Tailored enquiry flows across luxury apartments, gated villas, townhouses & commercial units' },
  { label: 'Overseas Investors', detail: 'Cross-border nurture workflows built for international & nonresident property investors' },
  { label: 'Buying & Rental Intent', detail: 'Clean separation between primary residence buyers, yield investors, and annual leasing leads' },
  { label: 'English & Arabic Support', detail: 'English and Arabic enquiry preferences where supported by the provider and agency team' },
  { label: 'Time-Zone Aware Routing', detail: 'Scheduled follow-up windows respecting GST/IST/GMT investor time zones & viewing calendars' },
];

export function RealEstateMarketingPage({ onNavigate }: RealEstateMarketingPageProps) {
  const { market, setMarket, isUae, currency, formatMarketAmount, formatMarketPair } = useMarket();
  const { formatWishlistSummary } = useRealtyShortlist();
  const shouldReduceMotion = useReducedMotion();

  const [hasCustomBrief, setHasCustomBrief] = useState(false);
  const [enquiryMessage, setEnquiryMessage] = useState(
    isUae
      ? 'AKYIN Realty UAE Enquiry (AED) — Interested in Emirate Property Lead Management, Overseas Investor Qualification, and Property Viewing Campaigns.'
      : 'AKYIN Realty India Enquiry (INR) — Interested in India Real Estate Growth Platform, Lead Management, and Property Viewing Campaigns.'
  );
  const [enquiryCountry, setEnquiryCountry] = useState(isUae ? 'United Arab Emirates' : 'India');

  // Keep consultation default country and context synced immediately with the global India/UAE switcher
  useEffect(() => {
    setEnquiryCountry(isUae ? 'United Arab Emirates' : 'India');
    if (!hasCustomBrief) {
      setEnquiryMessage(
        isUae
          ? 'AKYIN Realty UAE Enquiry (AED) — Interested in Emirate Property Lead Management, Overseas Investor Qualification, and Property Viewing Campaigns.'
          : 'AKYIN Realty India Enquiry (INR) — Interested in India Real Estate Growth Platform, Lead Management, and Property Viewing Campaigns.'
      );
    }
  }, [isUae, hasCustomBrief]);

  const platformStages = useMemo(
    () => [
      {
        step: '01',
        title: 'Lead intake from approved sources',
        icon: Inbox,
        summary: formatMarketPair(
          'Capture inbound India enquiries cleanly from developer websites, Meta Lead Ads, Google Search landing pages, WhatsApp Connect workflows, and verified portal feeds.',
          'Capture inbound UAE & international investor enquiries from agency sites, Meta Lead Ads, Google Search, WhatsApp Business workflows, and approved Emirate portal feeds.'
        ),
        detail: formatMarketPair(
          'Source attribution across Indian metro & Tier-1 funnels',
          'Emirate & overseas cross-border source attribution on entry'
        ),
      },
      {
        step: '02',
        title: 'Customer profiles',
        icon: Users,
        summary: formatMarketPair(
          'Unify buyer, seller, landlord, tenant, or investor preferences in one profile—capturing ₹25L–₹10Cr+ INR budget bands, localities, BHK/sq.ft. criteria, and language.',
          'Unify buyer, seller, landlord, tenant, or overseas investor criteria in one profile—recording AED 750K–AED 15M+ budget bands, Emirate, community, and language.'
        ),
        detail: `Active qualification currency: ${currency} (${isUae ? 'AED' : '₹'})`,
      },
      {
        step: '03',
        title: 'Follow-up ownership and reminders',
        icon: BellRing,
        summary:
          'Assign explicit ownership to each enquiry with disciplined callback windows and SLA alerts so high-intent property buyers never go cold.',
        detail: formatMarketPair(
          'IST branch & regional callback SLA reminders',
          'GST / IST / GMT time-zone aware investor follow-up alerts'
        ),
      },
      {
        step: '04',
        title: 'Property shortlisting',
        icon: FolderKanban,
        summary: formatMarketPair(
          'Organize curated apartments, gated villas, plotted projects, or commercial spaces matched strictly from authorised Indian agency & developer stock.',
          'Organize curated apartments, villas, townhouses, and off-plan launches matched strictly from authorised Emirate agency inventory.'
        ),
        detail: 'Faster viewing prep with structured option comparisons',
      },
      {
        step: '05',
        title: 'Agent handover',
        icon: UserCheck,
        summary:
          'Brief property advisors with full conversation notes, budget context, and viewing schedule before site visits—enhancing human advisory rather than replacing judgement.',
        detail: formatMarketPair(
          'Supports branch advisors & developer sales teams',
          'Supports RERA-registered brokers & international desks'
        ),
      },
      {
        step: '06',
        title: 'Agency manager dashboard',
        icon: BarChart3,
        summary:
          'Give principals and sales directors clear daily visibility across branch response times, active pipeline stages, scheduled viewings, and team activity reports.',
        detail: 'Real-time operational accountability across branches',
      },
    ],
    [currency, formatMarketPair, isUae]
  );

  const safeNavigate = (route: AppRoute) => {
    if (onNavigate) {
      onNavigate(route);
      return;
    }
    window.history.pushState({}, '', route);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const handleApplyBrief = (briefText: string, selectedCountry: string) => {
    setHasCustomBrief(true);
    setEnquiryCountry(selectedCountry);
    setEnquiryMessage(briefText);
    scrollToSection('realty-consultation');
  };

  const marketCardsOrder = isUae ? ['UAE', 'INDIA'] : ['INDIA', 'UAE'];

  return (
    <div className="bg-[#F5F5F7] text-[#1D1D1F] min-h-screen">
      {/* 1. AKYIN Realty Hero Section (Slide 1 + 3D Miniature City Ecosystem Artwork) */}
      <section className="relative surface-silver-gradient pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-[#E8E8ED] overflow-hidden">
        {/* Soft Depth-of-Field Ambient Miniature City Background Layer */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none select-none overflow-hidden opacity-20"
        >
          <img
            src={IMAGES.realtyMiniatureCity}
            alt=""
            loading="eager"
            className="w-full h-full object-cover scale-125 blur-3xl filter saturate-[1.25]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#F5F5F7]/70 via-[#F5F5F7]/30 to-[#F5F5F7]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
              <span className="text-[#1D1D1F]">AKYIN REALTY</span>
              <span aria-hidden="true">·</span>
              <span>INDIA 🇮🇳 | UAE 🇦🇪</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#1D1D1F]">
                {isUae ? 'UAE Mode · AED Active' : 'India Mode · INR (₹) Active'}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-[-0.03em] leading-[1.05] text-[#1D1D1F] text-balance">
              Real Estate Growth, Made Simpler.
            </h1>

            <p className="text-base sm:text-lg text-[#3A3A3F] leading-relaxed max-w-xl">
              {formatMarketPair(
                'An AI-assisted operating platform for Indian real estate developers, channel partners, and multi-branch brokerages — from INR enquiry intake to qualified property viewing.',
                'An AI-assisted operating platform for UAE real estate brokerages, off-plan desks, and international investor teams — from AED enquiry intake to scheduled Emirate viewing.'
              )}
            </p>

            {/* Primary Magnetic CTA and Secondary Platform CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <MagneticExploreCta
                onClick={() => scrollToSection('realty-platform-overview')}
              />

              <GlassButton
                variant="glass"
                size="lg"
                onClick={() => scrollToSection('realty-presentation')}
              >
                <span>12-Slide PDF Presentation</span>
              </GlassButton>

              <GlassButton
                variant="subtle"
                size="lg"
                onClick={() => scrollToSection('realty-property-enquiry')}
              >
                <span>Property Enquiry</span>
              </GlassButton>

              <GlassButton
                variant="subtle"
                size="lg"
                onClick={() => scrollToSection('realty-campaign-planner')}
              >
                <span>Build Campaign ({currency})</span>
              </GlassButton>
            </div>

            {/* Dynamic Active Market Quick Indicators */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#E8E8ED]">
              <div>
                <p className="font-mono-num text-lg sm:text-xl font-bold text-[#1D1D1F]">
                  {isUae ? 'UAE · AED' : 'India · INR'}
                </p>
                <p className="text-xs text-[#6E6E73] mt-0.5">
                  {isUae ? 'Emirate & Overseas Ready' : 'Metro & RERA Ready'}
                </p>
              </div>
              <div>
                <p className="font-mono-num text-lg sm:text-xl font-bold text-[#1D1D1F]">
                  {formatMarketAmount(150000, { aedOverride: 12000 })}
                </p>
                <p className="text-xs text-[#6E6E73] mt-0.5">Illustrative Mo. Ad Budget</p>
              </div>
              <div>
                <p className="font-mono-num text-lg sm:text-xl font-bold text-[#1D1D1F]">
                  {formatMarketAmount(24000)}/mo
                </p>
                <p className="text-xs text-[#6E6E73] mt-0.5">Lead Filtering Rate</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Auto-Changing AI 3D Illustrations Carousel */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <RealtyHeroCarousel />
          </motion.div>
        </div>
      </section>

      {/* 2. Official 12-Slide Realty Platform Presentation Section */}
      <RealtyPdfPresentation />

      {/* 3. Customer Profiles & 6-Step Lead-to-Viewing Journey (Slides 5–6) */}
      <section className="py-20 lg:py-24 bg-[#F5F5F7] border-b border-[#E8E8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Slide 5: 5 Customer Profiles + Agent Review */}
          <EditorialReveal className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  Unified Customer Profiles · {currency} Qualification
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1D1D1F]">
                  Five Property Profiles Structured Under Agent Control.
                </h2>
              </div>
              <p className="text-xs font-medium text-[#6E6E73] max-w-sm">
                Every enquiry profile captures {isUae ? 'AED' : 'INR'} budget clarity and preserves explicit human Agent Review before any shortlist goes out.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {REALTY_12_SLIDE_SPEC.customerProfiles.map((prof) => (
                <GlassCard key={prof.title} className="p-5 bg-[#FFFFFF] border border-[#E8E8ED] space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                    Profile · Agent Review
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#1D1D1F]">
                    {prof.title}
                  </h3>
                  <p className="text-xs text-[#6E6E73] leading-relaxed">
                    {prof.detail}
                  </p>
                </GlassCard>
              ))}
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* Interactive, Animated Lead-to-Viewing Workflow */}
      <RealtyLeadToViewingWorkflow />

      {/* 4. Platform Capabilities Overview (Six Operating Stages) */}
      <section
        id="realty-platform-overview"
        className="py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E8ED] relative scroll-mt-20"
      >
        <div id="realty-platform" className="absolute -top-20" aria-hidden="true" />
        <EditorialReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                Six-Stage Platform Overview · {isUae ? 'UAE (AED) Context' : 'India (INR) Context'}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1D1D1F] text-balance">
                Structured Real Estate Operations from First Enquiry to Viewing.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <GlassPanel className="p-5 bg-[#F5F5F7] border border-[#E8E8ED] space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.06em] text-[#1D1D1F]">
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Designed to Support Agents, Never Replace Them</span>
                </div>
                <p className="text-xs text-[#6E6E73] leading-relaxed">
                  AKYIN Realty automates repetitive enquiry triage, reminders, and shortlisting prep—preserving every agent’s commercial judgement, relationship nuance, and negotiation authority at the closing table.
                </p>
              </GlassPanel>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {platformStages.map((stage, index) => {
              const Icon = stage.icon;
              return (
                <motion.div
                  key={stage.step}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.45,
                    delay: shouldReduceMotion ? 0 : Math.min((index % 3) * 0.06, 0.18),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <GlassCard interactive className="h-full p-7 flex flex-col justify-between space-y-5">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono-num text-xs font-bold text-[#1D1D1F] bg-[#F5F5F7] border border-[#E8E8ED] px-2.5 py-1 rounded-lg">
                          Stage {stage.step}
                        </span>
                        <span className="w-9 h-9 rounded-xl bg-[#F5F5F7] border border-[#E8E8ED] flex items-center justify-center text-[#1D1D1F]">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#1D1D1F]">
                        {stage.title}
                      </h3>
                      <p className="text-sm text-[#6E6E73] leading-relaxed">
                        {stage.summary}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[#E8E8ED] flex items-center gap-2 text-xs font-medium text-[#1D1D1F]">
                      <ClipboardCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{stage.detail}</span>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </EditorialReveal>
      </section>

      {/* 5. AI Calling & Messaging + Authorised Property Discovery (Slides 7–8) */}
      <section className="py-20 lg:py-24 bg-[#F5F5F7] border-b border-[#E8E8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <GlassPanel className="lg:col-span-7 rounded-3xl p-7 sm:p-8 bg-[#FFFFFF] border border-[#E8E8ED] space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                <PhoneCall className="w-4 h-4 text-[#1D1D1F]" aria-hidden="true" />
                <span>Voice &amp; Messaging Workflows · Slide 07</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1D1D1F]">
                AI Calling &amp; Messaging With Human Handover.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {REALTY_12_SLIDE_SPEC.aiCommunicationCapabilities.map((cap) => (
                <div
                  key={cap.title}
                  className="rounded-2xl bg-[#F5F5F7] border border-[#E8E8ED] p-4 space-y-1"
                >
                  <p className="text-xs font-bold text-[#1D1D1F]">{cap.title}</p>
                  <p className="text-xs text-[#6E6E73] leading-relaxed">{cap.detail}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-[#F5F5F7] border border-[#1D1D1F]/20 p-4 flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-[#1D1D1F] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-xs text-[#1D1D1F] leading-relaxed">
                <strong>Integration Prerequisite: </strong>
                {REALTY_12_SLIDE_SPEC.aiCommunicationDisclaimer}
              </p>
            </div>
          </GlassPanel>

          <GlassPanel className="lg:col-span-5 rounded-3xl p-7 sm:p-8 bg-[#FFFFFF] border border-[#E8E8ED] space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                <Layers className="w-4 h-4 text-[#1D1D1F]" aria-hidden="true" />
                <span>Authorised Inventory · Slide 08</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#1D1D1F]">
                Curated Property Matching Criteria.
              </h2>
              <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                Shortlists draw strictly from verified agency-authorised stock tailored for{' '}
                <strong className="text-[#1D1D1F]">
                  {isUae ? 'UAE (AED)' : 'India (INR)'}
                </strong>{' '}
                buyers, sellers, and tenants.
              </p>
            </div>

            <ul className="space-y-2.5 text-xs sm:text-sm text-[#1D1D1F]">
              {REALTY_12_SLIDE_SPEC.propertyMatchingFields.map((field) => (
                <li
                  key={field}
                  className="flex items-center gap-2.5 rounded-xl bg-[#F5F5F7] border border-[#E8E8ED] px-4 py-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#1D1D1F] shrink-0" aria-hidden="true" />
                  <span>{field}</span>
                </li>
              ))}
            </ul>
          </GlassPanel>
        </div>
      </section>

      {/* 5. Platform Experience · 3D Floating Dashboard & Autonomous AI Concierge */}
      <RealtyPlatformExperience />

      {/* 6. Distinct Segmented India (INR) & UAE (AED) Market Divisions (Slides 3–4) */}
      <section
        id="realty-markets"
        className="py-20 lg:py-24 surface-silver-gradient border-b border-[#E8E8ED]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                <Globe2 className="w-3.5 h-3.5 text-[#1D1D1F]" aria-hidden="true" />
                <span>Dual-Market Architecture · Synchronized With Global Switcher</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1D1D1F] text-balance">
                Purpose-Built Workflows for India and the UAE.
              </h2>
              <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
                Active Focus:{' '}
                <strong className="text-[#1D1D1F]">
                  {isUae ? 'United Arab Emirates (AED)' : 'India (INR)'}
                </strong>
                . Toggling between India and UAE updates currency examples, qualification criteria, and campaign planning defaults immediately across the platform.
              </p>
            </div>

            <div
              role="group"
              aria-label="Switch primary focus between India and UAE markets"
              className="inline-flex items-center p-1 rounded-full frosted-glass-panel border border-[#E8E8ED] self-start md:self-auto"
            >
              <button
                type="button"
                aria-pressed={market === 'INDIA'}
                onClick={() => setMarket('INDIA')}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  market === 'INDIA'
                    ? 'liquid-glass-pill-dark text-white'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                🇮🇳 India (INR)
              </button>
              <button
                type="button"
                aria-pressed={market === 'UAE'}
                onClick={() => setMarket('UAE')}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  market === 'UAE'
                    ? 'liquid-glass-pill-dark text-white'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                🇦🇪 UAE (AED)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {marketCardsOrder.map((regionKey) => {
              if (regionKey === 'INDIA') {
                const isActive = !isUae;
                return (
                  <GlassPanel
                    key="INDIA"
                    className={`p-7 sm:p-8 flex flex-col justify-between space-y-6 bg-white transition-all ${
                      isActive ? 'ring-2 ring-[#1D1D1F] shadow-lg' : 'opacity-90'
                    }`}
                  >
                    <div className="space-y-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                          <span className="text-[#1D1D1F]">🇮🇳 India Market · INR (₹)</span>
                          {isActive && (
                            <span className="px-2.5 py-0.5 rounded-full bg-[#1D1D1F] text-[#FFFFFF] text-[10px] font-bold tracking-wider">
                              Active Focus
                            </span>
                          )}
                        </div>
                        <Compass className="w-4 h-4 text-[#1D1D1F]" aria-hidden="true" />
                      </div>

                      <GlassImageFrame className="rounded-2xl">
                        <div className="aspect-[4/3] bg-[#FFFFFF] overflow-hidden group">
                          <ResilientImage
                            src={IMAGES.realtyIndiaIsometric}
                            alt="Premium 3D isometric architectural illustration of an expansive Indian residential township with lush landscaping, central park, clubhouse, and modern high-rise towers"
                            loading="lazy"
                            fallbackTitle="Indian Residential Township (3D Isometric)"
                            className="w-full h-full bg-[#FFFFFF]"
                            imageClassName="object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        </div>
                      </GlassImageFrame>

                      <div className="space-y-2">
                        <h3 className="font-display text-2xl font-bold text-[#1D1D1F]">
                          AKYIN Realty India Division
                        </h3>
                        <p className="text-sm text-[#6E6E73] leading-relaxed">
                          Tailored for Indian developers, channel partners, and multi-branch brokerages handling residential, commercial, resale, and rental mandates in INR.
                        </p>
                      </div>

                      {/* Illustrative INR Market Snapshot */}
                      <div className="grid grid-cols-2 gap-3 rounded-2xl bg-[#F5F5F7] border border-[#E8E8ED] p-4">
                        <div>
                          <p className="text-[11px] font-medium text-[#6E6E73]">Illustrative Ticket Band</p>
                          <p className="font-mono-num text-sm font-bold text-[#1D1D1F]">₹45L – ₹5Cr+</p>
                        </div>
                        <div>
                          <p className="text-[11px] font-medium text-[#6E6E73]">Sample Media Spend</p>
                          <p className="font-mono-num text-sm font-bold text-[#1D1D1F]">₹1,50,000/mo</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                        {INDIA_CAPABILITIES.map((item) => (
                          <div
                            key={item.label}
                            className="rounded-2xl bg-[#F5F5F7] border border-[#E8E8ED] p-3.5 space-y-1"
                          >
                            <div className="flex items-center gap-1.5 text-xs font-bold text-[#1D1D1F]">
                              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>{item.label}</span>
                            </div>
                            <p className="text-[11px] text-[#6E6E73] leading-relaxed">
                              {item.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#E8E8ED] flex flex-wrap items-center justify-between gap-3">
                      <span className="font-mono-num text-xs font-semibold text-[#6E6E73]">
                        INR Budgets · Branch &amp; Agent Routing
                      </span>
                      <GlassButton
                        variant={isActive ? 'primary' : 'glass'}
                        size="sm"
                        onClick={() => {
                          setMarket('INDIA');
                          scrollToSection('realty-campaign-planner');
                        }}
                      >
                        <span>Plan India Campaign (INR)</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </GlassButton>
                    </div>
                  </GlassPanel>
                );
              }

              const isActive = isUae;
              return (
                <GlassPanel
                  key="UAE"
                  className={`p-7 sm:p-8 flex flex-col justify-between space-y-6 bg-white transition-all ${
                    isActive ? 'ring-2 ring-[#1D1D1F] shadow-lg' : 'opacity-90'
                  }`}
                >
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                        <span className="text-[#1D1D1F]">🇦🇪 UAE Market · AED</span>
                        {isActive && (
                          <span className="px-2.5 py-0.5 rounded-full bg-[#1D1D1F] text-[#FFFFFF] text-[10px] font-bold tracking-wider">
                            Active Focus
                          </span>
                        )}
                      </div>
                      <Building2 className="w-4 h-4 text-[#1D1D1F]" aria-hidden="true" />
                    </div>

                    <GlassImageFrame className="rounded-2xl">
                      <div className="aspect-[4/3] bg-[#FFFFFF] overflow-hidden group">
                        <ResilientImage
                          src={IMAGES.realtyUaeIsometric}
                          alt="Premium 3D isometric architectural illustration of modern UAE skyline with gleaming glass architecture, waterfront marina with yachts, and palm-fringed boulevards"
                          loading="lazy"
                          fallbackTitle="Modern UAE Skyline (3D Isometric)"
                          className="w-full h-full bg-[#FFFFFF]"
                          imageClassName="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>
                    </GlassImageFrame>

                    <div className="space-y-2">
                      <h3 className="font-display text-2xl font-bold text-[#1D1D1F]">
                        AKYIN Realty UAE Division
                      </h3>
                      <p className="text-sm text-[#6E6E73] leading-relaxed">
                        Structured for Emirate brokerages, off-plan advisory desks, and international investor sales teams operating across freehold towers, villas, and commercial zones in AED.
                      </p>
                    </div>

                    {/* Illustrative AED Market Snapshot */}
                    <div className="grid grid-cols-2 gap-3 rounded-2xl bg-[#F5F5F7] border border-[#E8E8ED] p-4">
                      <div>
                        <p className="text-[11px] font-medium text-[#6E6E73]">Illustrative Ticket Band</p>
                        <p className="font-mono-num text-sm font-bold text-[#1D1D1F]">AED 900K – 15M+</p>
                      </div>
                      <div>
                        <p className="text-[11px] font-medium text-[#6E6E73]">Sample Media Spend</p>
                        <p className="font-mono-num text-sm font-bold text-[#1D1D1F]">AED 12,000/mo</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      {UAE_CAPABILITIES.map((item) => (
                        <div
                          key={item.label}
                          className="rounded-2xl bg-[#F5F5F7] border border-[#E8E8ED] p-3.5 space-y-1"
                        >
                          <div className="flex items-center gap-1.5 text-xs font-bold text-[#1D1D1F]">
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{item.label}</span>
                          </div>
                          <p className="text-[11px] text-[#6E6E73] leading-relaxed">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E8E8ED] flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono-num text-xs font-semibold text-[#6E6E73]">
                      AED Budgets · Cross-Border Investor Ready
                    </span>
                    <GlassButton
                      variant={isActive ? 'primary' : 'glass'}
                      size="sm"
                      onClick={() => {
                        setMarket('UAE');
                        scrollToSection('realty-campaign-planner');
                      }}
                    >
                      <span>Plan UAE Campaign (AED)</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </GlassButton>
                  </div>
                </GlassPanel>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Agency Visibility, Owner Controls & 6-Stage Responsible Rollout (Slides 9–12) */}
      <section className="py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Executive Advisory Suite Showcase Artwork */}
          <GlassPanel className="p-6 sm:p-8 bg-[#F5F5F7] border border-[#E8E8ED] rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                Executive Advisory Suite · Slides 09–10
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1D1D1F]">
                Institutional Governance for Multi-Branch Agencies.
              </h2>
              <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                Whether overseeing regional developer mandates in Mumbai or luxury freehold desks in Dubai, agency directors maintain immutable audit trails, role-based visibility, and direct advisor accountability.
              </p>
            </div>
            <div className="lg:col-span-6">
              <GlassImageFrame className="rounded-2xl">
                <div className="aspect-[16/9] bg-[#FFFFFF] overflow-hidden">
                  <ResilientImage
                    src={IMAGES.realtyAdvisoryGallery}
                    alt="High-end private consultation lounge with architectural skyscraper scale models and metropolitan skyline view"
                    loading="lazy"
                    fallbackTitle="Executive Advisory Suite"
                    className="w-full h-full bg-[#FFFFFF]"
                    imageClassName="object-cover"
                  />
                </div>
              </GlassImageFrame>
            </div>
          </GlassPanel>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <GlassPanel className="lg:col-span-6 rounded-3xl p-7 bg-[#F5F5F7] border border-[#E8E8ED] space-y-5">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  Agency Visibility Dashboard · Slide 09
                </p>
                <h2 className="font-display text-2xl font-bold text-[#1D1D1F]">
                  Clear Operational Visibility Across Branches.
                </h2>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {REALTY_12_SLIDE_SPEC.managerDashboardMetrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl bg-[#FFFFFF] border border-[#E8E8ED] p-3.5 space-y-1"
                  >
                    <p className="text-xs font-bold text-[#1D1D1F]">{m.label}</p>
                    <p className="text-[11px] text-[#6E6E73] leading-snug">{m.detail}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#6E6E73]">
                Reporting integrity: metrics track actual logged enquiries, callback SLAs, and scheduled viewings—never fabricated estimates.
              </p>
            </GlassPanel>

            <GlassPanel className="lg:col-span-6 rounded-3xl p-7 bg-[#F5F5F7] border border-[#E8E8ED] space-y-5">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  <Sliders className="w-3.5 h-3.5 text-[#1D1D1F]" aria-hidden="true" />
                  <span>Agency Owner Controls · Slide 10</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-[#1D1D1F]">
                  Multi-Agency Workspaces &amp; RBAC Governance.
                </h2>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#1D1D1F]">
                {REALTY_12_SLIDE_SPEC.multiAgencyControls.map((ctrl) => (
                  <li
                    key={ctrl}
                    className="rounded-2xl bg-[#FFFFFF] border border-[#E8E8ED] p-3.5 leading-relaxed"
                  >
                    {ctrl}
                  </li>
                ))}
              </ul>
            </GlassPanel>
          </div>

        </div>
      </section>

      {/* 8. Six-Stage Implementation Roadmap (Slides 11–12) */}
      <RealtyImplementationRoadmap />

      {/* Interactive Lead Conversion Funnel Visualization */}
      <RealtyLeadConversionFunnel />

      {/* Non-Functional Agency Dashboard Sample Chart Preview */}
      <RealtyAgencyDashboardPreview />

      {/* 9. Interactive Property Campaign Planner & Property/Campaign Shortlist */}
      <RealtyCampaignPlanner onApplyBrief={handleApplyBrief} />

      <RealtyShortlistBoard />

      {/* 10. Dedicated Property & Mandate Enquiry Form */}
      <RealtyPropertyEnquiryForm />

      {/* 11. AKYIN Realty — India & UAE Real Estate Platform FAQ (FAQPage Schema Alignment) */}
      <RealtyFaqSection />

      {/* 11. Cross-Navigation & Standalone Agency Rate Card Alignment */}
      <section className="py-14 bg-[#F5F5F7] border-t border-[#E8E8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GlassPanel className="p-7 sm:p-9 bg-white flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                100% Standalone Commercial Governance · Active Currency: {currency}
              </p>
              <h2 className="font-display text-2xl font-bold text-[#1D1D1F]">
                Pair Realty Lead Workflows With Transparent Agency Rate Cards.
              </h2>
              <p className="text-sm text-[#6E6E73] leading-relaxed">
                Paid advertising budgets remain billed directly to Meta or Google. Commission standalone services independently—such as Lead Filtering &amp; Qualification ({formatMarketAmount(29998)} setup + {formatMarketAmount(24000)}/mo) or Full-Funnel Growth Marketing ({formatMarketAmount(79998)} setup + {formatMarketAmount(60000)}/mo)—via the AKYIN Quotation Builder.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <GlassButton
                variant="glass"
                size="md"
                onClick={() => safeNavigate('/marketing')}
              >
                <span>AKYIN Marketing Hub</span>
              </GlassButton>
              <GlassButton
                variant="primary"
                size="md"
                onClick={() => safeNavigate('/pricing#quotation-builder' as AppRoute)}
              >
                <span>Open Quotation Builder ({currency})</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </GlassButton>
            </div>
          </GlassPanel>
        </div>
      </section>

      {/* 10. Realty Consultation Dispatcher */}
      <ContactDispatcher
        sectionId="realty-consultation"
        defaultCategory="Marketing Services Enquiry"
        defaultVertical="Akyin Marketing"
        defaultEnquiryType="AKYIN Realty — Real Estate Growth & Lead Operations"
        defaultMessage={[
          enquiryMessage,
          enquiryCountry ? `Target Country: ${enquiryCountry}` : '',
          formatWishlistSummary(),
        ]
          .filter(Boolean)
          .join('\n\n')}
        heading={`Book an AKYIN Realty Consultation (${isUae ? 'UAE · AED' : 'India · INR'}).`}
        subheading={formatMarketPair(
          'Share your Indian cities, residential or commercial projects, and monthly enquiry goals in INR.',
          'Share your target Emirates, communities, off-plan or resale stock, and monthly investor goals in AED.'
        )}
      />
    </div>
  );
}
