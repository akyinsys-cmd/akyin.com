import { ArrowRight, CheckCircle2, Globe2, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { AppRoute, BRAND_LOGOS, IMAGES } from '../data/akyinData';
import { ContactDispatcher } from '../components/ContactDispatcher';
import { DedicatedTsmSection } from '../components/DedicatedTsmSection';
import { EditorialReveal } from '../components/EditorialReveal';
import { GlassButton, GlassCard, GlassImageFrame, GlassPanel } from '../components/liquid-glass';
import { ResilientImage } from '../components/ResilientImage';

interface BusinessMarketingPageProps {
  onNavigate?: (route: AppRoute) => void;
}

const BUSINESS_MARKETING_CAPABILITIES = [
  {
    code: '01',
    title: 'Digital Marketing & Paid Acquisition',
    summary:
      'Meta and Google Search campaign setup, audience segmentation, and continuous optimization tailored for service, retail, and B2B enterprises.',
    scopeNote: 'Advertising media budgets paid directly by clients to Meta or Google.',
    serviceRoute: '/services/meta-ads-management' as AppRoute,
  },
  {
    code: '02',
    title: 'Lead Generation & Filtering',
    summary:
      'Generate fresh buyer enquiries independently or pair with our two-tier AI-assisted and telephonic lead qualification desk.',
    scopeNote: 'Lead generation and lead qualification operate as strictly standalone services.',
    serviceRoute: '/services/lead-filtering' as AppRoute,
  },
  {
    code: '03',
    title: 'Growth Strategy & Commercial Advisory',
    summary:
      'Clarify pricing architecture, offer positioning, catchment strategy, and customer acquisition workflows across India and UAE markets.',
    scopeNote: 'Guided directly by commercial unit-economics feasibility.',
    serviceRoute: '/advisory' as AppRoute,
  },
  {
    code: '04',
    title: 'Social Media Management',
    summary:
      'Planned Instagram, Facebook, and YouTube editorial calendars, vertical reels framing, and consistent digital brand presence.',
    scopeNote: 'Available independently without compulsory bundle lock-ins.',
    serviceRoute: '/services/social-media-management' as AppRoute,
  },
  {
    code: '05',
    title: 'Brand, Creative Design & Presentations',
    summary:
      'Business logos, social thumbnails, promotional graphics, scripts, company profile PPT decks, and executive formatting.',
    scopeNote: 'Single-project turnaround or flexible monthly creative retainers.',
    serviceRoute: '/services/logo-design' as AppRoute,
  },
  {
    code: '06',
    title: 'Websites & Conversion Landing Pages',
    summary:
      'Responsive, fast-loading brand websites and high-converting service landing pages connected directly to CRM and WhatsApp workflows.',
    scopeNote: 'Built cleanly with technical SEO and transparent enquiry forms.',
    serviceRoute: '/services/landing-page-optimisation' as AppRoute,
  },
  {
    code: '07',
    title: 'CRM, Excel & Enquiry Workflows',
    summary:
      'Structured lead status classification, automated Excel reporting workbooks, Bulk SMS campaigns, and WhatsApp Business setup.',
    scopeNote: 'Messaging activation subject to provider credentials, DLT rules & quotation.',
    serviceRoute: '/services/crm-lead-pipeline-management' as AppRoute,
  },
  {
    code: '08',
    title: 'Sales Team Coaching & Dedicated TSM',
    summary:
      'Executive frontline sales workshops alongside Dedicated Territory Sales Manager (TSM) coordination for ongoing growth execution.',
    scopeNote: 'Custom TSM pricing governed by agreed written scope and responsibilities.',
    serviceRoute: '#dedicated-tsm' as AppRoute,
  },
];

export function BusinessMarketingPage({ onNavigate }: BusinessMarketingPageProps) {
  const safeNavigate = (route: AppRoute) => {
    if (route.startsWith('#')) {
      document.getElementById(route.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (onNavigate) {
      onNavigate(route);
      return;
    }
    window.history.pushState({}, '', route);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <div className="bg-[#F5F5F7] text-[#1D1D1F] min-h-screen">
      {/* 1. Business Marketing Hero */}
      <section className="surface-silver-gradient pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-[#E8E8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
              <img
                src={BRAND_LOGOS.marketing}
                alt="AKYIN Business Marketing mark"
                className="w-6 h-6 rounded-lg object-cover border border-[#E8E8ED] bg-[#FFFFFF]"
              />
              <span className="text-[#1D1D1F]">AKYIN Marketing · Businesses Division</span>
              <span aria-hidden="true">·</span>
              <span>India &amp; UAE</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.03em] leading-[1.06] text-[#1D1D1F] text-balance">
              Modular Growth Marketing &amp; Commercial Execution for Businesses.
            </h1>

            <p className="text-base sm:text-lg text-[#3A3A3F] leading-relaxed max-w-2xl">
              From paid lead generation, websites, social media, and creative design to CRM enquiry discipline and Dedicated TSM support — every service is structured clearly around your business goals.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <GlassButton
                variant="primary"
                size="lg"
                onClick={() => safeNavigate('#dedicated-tsm' as AppRoute)}
              >
                <span>Explore Dedicated TSM Service</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </GlassButton>
              <GlassButton
                variant="glass"
                size="lg"
                onClick={() => safeNavigate('/pricing')}
              >
                <span>View Standalone Rate Card</span>
              </GlassButton>
            </div>
          </div>

          <div className="lg:col-span-5">
            <GlassImageFrame>
              <div className="aspect-[4/3] bg-[#FFFFFF] overflow-hidden">
                <ResilientImage
                  src={IMAGES.salesTraining}
                  alt="Brushed aluminum analytics workspace representing AKYIN Business Marketing"
                  loading="eager"
                  fallbackTitle="AKYIN Business Marketing"
                  className="w-full h-full bg-[#FFFFFF]"
                  imageClassName="object-contain p-3"
                />
              </div>
            </GlassImageFrame>
          </div>
        </div>
      </section>

      {/* 2. Core Business Marketing Capabilities */}
      <section className="py-20 bg-[#FFFFFF] border-b border-[#E8E8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <EditorialReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  Business Marketing Architecture
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1D1D1F]">
                  Every Growth Lever, Independently Configurable.
                </h2>
              </div>
              <GlassButton
                variant="glass"
                size="sm"
                onClick={() => safeNavigate('/pricing#quotation-builder' as AppRoute)}
              >
                <span>Build Custom Quote</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </GlassButton>
            </div>
          </EditorialReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {BUSINESS_MARKETING_CAPABILITIES.map((cap) => (
              <GlassCard
                key={cap.code}
                interactive
                className="p-6 flex flex-col justify-between space-y-4 bg-[#F5F5F7]/75"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#6E6E73]">
                    <span className="font-mono-num font-bold text-[#1D1D1F]">{cap.code}</span>
                    <span>Standalone Scope</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#1D1D1F] leading-snug">
                    {cap.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                    {cap.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E8E8ED] space-y-3">
                  <p className="text-[11px] text-[#6E6E73] leading-relaxed flex items-start gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#1D1D1F] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{cap.scopeNote}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => safeNavigate(cap.serviceRoute)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D1D1F] hover:underline cursor-pointer"
                  >
                    <span>Explore Scope</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </GlassCard>
            ))}
          </div>

          <GlassPanel className="rounded-2xl p-5 bg-[#F5F5F7] border border-[#E8E8ED] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#6E6E73]">
            <div className="flex items-start sm:items-center gap-2.5">
              <Globe2 className="w-4 h-4 text-[#1D1D1F] shrink-0" aria-hidden="true" />
              <span>
                All third-party advertising spend, messaging carrier charges, and optional regional integrations remain governed transparently in your written commercial quotation.
              </span>
            </div>
            <button
              type="button"
              onClick={() => safeNavigate('/marketing')}
              className="font-semibold text-[#1D1D1F] hover:underline shrink-0 cursor-pointer"
            >
              View All 3 Marketing Divisions →
            </button>
          </GlassPanel>
        </div>
      </section>

      {/* 3. Dedicated TSM Service */}
      <DedicatedTsmSection sectionId="dedicated-tsm" backgroundClass="bg-[#F5F5F7]" />

      {/* 4. Business Marketing Enquiry Desk */}
      <ContactDispatcher
        sectionId="business-marketing-enquiry"
        defaultCategory="Marketing Services Enquiry"
        defaultVertical="Akyin Marketing"
        defaultEnquiryType="Business Marketing & Growth Proposal"
        heading="Request a Business Marketing Consultation."
        subheading="Share your industry, city/country, and marketing or commercial support goals for a clear, transparent proposal."
      />
    </div>
  );
}
