import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  MapPin,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { MarketRegion, useMarket } from '../context/MarketContext';
import { useRealtyShortlist } from '../context/RealtyShortlistContext';
import { GlassButton, GlassPanel } from './liquid-glass';

interface RealtyCampaignPlannerProps {
  onApplyBrief: (briefText: string, selectedCountry: string, budgetLabel: string) => void;
}

interface ObjectiveOption {
  id: string;
  label: string;
  summary: string;
  channelMix: Array<{ channel: string; share: number }>;
  cplInr: number;
  cplAed: number;
  qualificationRate: number;
}

const OBJECTIVES: ObjectiveOption[] = [
  {
    id: 'viewings',
    label: 'Site Visits & Property Viewings',
    summary: 'Capture ready-to-tour buyers and book confirmed weekend & weekday property viewings.',
    channelMix: [
      { channel: 'Meta Lead Forms & Reels', share: 50 },
      { channel: 'Google Search High-Intent', share: 35 },
      { channel: 'WhatsApp Automated Triage', share: 15 },
    ],
    cplInr: 720,
    cplAed: 42,
    qualificationRate: 0.34,
  },
  {
    id: 'launch',
    label: 'New Project Launch Demand',
    summary: 'Build pre-launch registrations, brochure downloads, and VIP priority allocation demand.',
    channelMix: [
      { channel: 'Meta Video & Carousel Ads', share: 55 },
      { channel: 'Google Search & Display', share: 30 },
      { channel: 'WhatsApp Priority Updates', share: 15 },
    ],
    cplInr: 640,
    cplAed: 38,
    qualificationRate: 0.29,
  },
  {
    id: 'resale',
    label: 'Ready Inventory & Resale Closures',
    summary: 'Connect pre-vetted homebuyers with ready-to-move apartments, villas, and resale stock.',
    channelMix: [
      { channel: 'Google Search Locality Ads', share: 45 },
      { channel: 'Meta Local Catchment', share: 40 },
      { channel: 'Telephonic Vetting Desk', share: 15 },
    ],
    cplInr: 860,
    cplAed: 48,
    qualificationRate: 0.38,
  },
  {
    id: 'investors',
    label: 'Overseas & Commercial Investors',
    summary: 'Engage NRIs, portfolio investors, and commercial leasing prospects across borders.',
    channelMix: [
      { channel: 'Google Search & YouTube', share: 45 },
      { channel: 'Meta Cross-Border Targeting', share: 40 },
      { channel: 'Structured Agent Handover', share: 15 },
    ],
    cplInr: 1180,
    cplAed: 68,
    qualificationRate: 0.32,
  },
];

const PROPERTY_TYPES_INDIA = [
  'Residential Apartments',
  'New Developments',
  'Resale Properties',
  'Villas & Plotted Homes',
  'Commercial Offices & Retail',
  'Rental Properties',
];

const PROPERTY_TYPES_UAE = [
  'Apartments',
  'Villas',
  'Townhouses',
  'Off-Plan Developments',
  'Commercial Properties',
  'Buying & Leasing Portfolios',
];

const BUDGET_PRESETS_INDIA = [75000, 150000, 300000, 500000];
const BUDGET_PRESETS_UAE = [5000, 12000, 25000, 45000];

const LEAD_TARGET_PRESETS = [40, 80, 150, 250];

export function RealtyCampaignPlanner({ onApplyBrief }: RealtyCampaignPlannerProps) {
  const { market, setMarket } = useMarket();
  const { isShortlisted, toggleItem } = useRealtyShortlist();
  const shouldReduceMotion = useReducedMotion();

  const [plannerMarket, setPlannerMarket] = useState<MarketRegion>(market);
  const [objectiveId, setObjectiveId] = useState<string>('viewings');
  const [propertyType, setPropertyType] = useState<string>(PROPERTY_TYPES_INDIA[0]);
  const [budgetInr, setBudgetInr] = useState<number>(150000);
  const [budgetAed, setBudgetAed] = useState<number>(12000);
  const [leadTarget, setLeadTarget] = useState<number>(80);
  const [locationFocus, setLocationFocus] = useState<string>(
    market === 'UAE' ? 'Dubai Marina, Downtown & Business Bay' : 'Bengaluru · Whitefield & North Corridor'
  );
  const [languagePreference, setLanguagePreference] = useState<string>(
    market === 'UAE' ? 'English & Arabic (where supported)' : 'English & Regional Languages'
  );
  const [agentRouting, setAgentRouting] = useState<string>('Branch & Senior Property Advisor Desk');
  const [copiedBrief, setCopiedBrief] = useState(false);

  // Sync smoothly when user switches global India / UAE navbar toggle
  useEffect(() => {
    setPlannerMarket(market);
    if (market === 'UAE') {
      setPropertyType((prev) => (PROPERTY_TYPES_UAE.includes(prev) ? prev : PROPERTY_TYPES_UAE[0]));
      setLocationFocus((prev) =>
        prev.includes('Bengaluru') ? 'Dubai Marina, Downtown & Business Bay' : prev
      );
      setLanguagePreference('English & Arabic (where supported)');
    } else {
      setPropertyType((prev) => (PROPERTY_TYPES_INDIA.includes(prev) ? prev : PROPERTY_TYPES_INDIA[0]));
      setLocationFocus((prev) =>
        prev.includes('Dubai') ? 'Bengaluru · Whitefield & North Corridor' : prev
      );
      setLanguagePreference('English & Regional Languages');
    }
  }, [market]);

  const handleMarketSwitch = (next: MarketRegion) => {
    setPlannerMarket(next);
    setMarket(next);
  };

  const activeObjective = useMemo(
    () => OBJECTIVES.find((o) => o.id === objectiveId) || OBJECTIVES[0],
    [objectiveId]
  );

  const isUae = plannerMarket === 'UAE';
  const activeBudget = isUae ? budgetAed : budgetInr;

  const formattedBudget = useMemo(() => {
    if (isUae) {
      return `AED ${new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(budgetAed)}`;
    }
    return `₹${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(budgetInr)}`;
  }, [isUae, budgetAed, budgetInr]);

  const projection = useMemo(() => {
    const cpl = isUae ? activeObjective.cplAed : activeObjective.cplInr;
    const midEnquiries = Math.max(12, Math.round(activeBudget / cpl));
    const lowEnquiries = Math.max(8, Math.round(midEnquiries * 0.82));
    const highEnquiries = Math.max(lowEnquiries + 4, Math.round(midEnquiries * 1.18));

    const midQualified = Math.max(4, Math.round(midEnquiries * activeObjective.qualificationRate));
    const lowQualified = Math.max(3, Math.round(lowEnquiries * (activeObjective.qualificationRate - 0.04)));
    const highQualified = Math.max(
      lowQualified + 2,
      Math.round(highEnquiries * (activeObjective.qualificationRate + 0.04))
    );

    const viewingsLow = Math.max(2, Math.round(lowQualified * 0.45));
    const viewingsHigh = Math.max(viewingsLow + 2, Math.round(highQualified * 0.58));

    const meetsTarget = highEnquiries >= leadTarget;
    const recommendedBudget = Math.round(
      leadTarget * cpl * (isUae ? 1 : 1)
    );

    return {
      lowEnquiries,
      highEnquiries,
      lowQualified,
      highQualified,
      viewingsLow,
      viewingsHigh,
      meetsTarget,
      recommendedBudgetLabel: isUae
        ? `AED ${new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(
            Math.round(recommendedBudget / 500) * 500
          )}`
        : `₹${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(
            Math.round(recommendedBudget / 5000) * 5000
          )}`,
    };
  }, [activeBudget, activeObjective, isUae, leadTarget]);

  const propertyTypeOptions = isUae ? PROPERTY_TYPES_UAE : PROPERTY_TYPES_INDIA;
  const budgetPresets = isUae ? BUDGET_PRESETS_UAE : BUDGET_PRESETS_INDIA;

  const briefText = useMemo(() => {
    return [
      `AKYIN REALTY — ILLUSTRATIVE CAMPAIGN BRIEF (${isUae ? 'UAE · AED' : 'INDIA · INR'})`,
      `Market & Currency: ${isUae ? 'United Arab Emirates (AED)' : 'India (INR)'}`,
      `Primary Objective: ${activeObjective.label}`,
      `Property Focus: ${propertyType}`,
      `Target Catchment: ${locationFocus || (isUae ? 'Dubai / Abu Dhabi Communities' : 'Key Metro Localities')}`,
      `Monthly Media Budget: ${formattedBudget}/mo (paid directly to Meta / Google)`,
      `Desired Monthly Lead Volume: ${leadTarget} enquiries/mo`,
      `Language & Routing: ${languagePreference} · ${agentRouting}`,
      `Illustrative Monthly Benchmark: ~${projection.lowEnquiries}–${projection.highEnquiries} raw enquiries -> ~${projection.lowQualified}–${projection.highQualified} shortlisted prospects -> ~${projection.viewingsLow}–${projection.viewingsHigh} confirmed viewings`,
      `Platform Workflow: Approved Source Intake -> Customer Profile -> Reminder & Ownership -> Property Shortlisting -> Human Agent Handover -> Manager Dashboard`,
    ].join('\n');
  }, [
    isUae,
    activeObjective.label,
    propertyType,
    locationFocus,
    formattedBudget,
    leadTarget,
    languagePreference,
    agentRouting,
    projection,
  ]);

  const handleCopyBrief = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(briefText);
        setCopiedBrief(true);
        window.setTimeout(() => setCopiedBrief(false), 2200);
      }
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <section
      id="realty-campaign-planner"
      className="py-20 lg:py-24 bg-[#FFFFFF] border-t border-[#E8E8ED]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#1D1D1F]" aria-hidden="true" />
              <span>Interactive Property Campaign Planner</span>
              <span aria-hidden="true">·</span>
              <span>{isUae ? 'UAE · AED Planning' : 'India · INR Planning'}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1D1D1F] text-balance">
              Configure Your Realty Growth Campaign.
            </h2>
            <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
              Select your target market, campaign objective, monthly media budget in INR or AED, and lead requirements to generate an illustrative campaign brief for your agency team.
            </p>
          </div>

          {/* Synced India / UAE Segmented Switcher */}
          <div
            role="group"
            aria-label="Select Realty Planner Market and Currency"
            className="inline-flex items-center p-1 rounded-full frosted-glass-panel border border-[#E8E8ED] self-start lg:self-auto"
          >
            <button
              type="button"
              aria-pressed={!isUae}
              onClick={() => handleMarketSwitch('INDIA')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                !isUae
                  ? 'liquid-glass-pill-dark text-white shadow-xs'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              India (INR ₹)
            </button>
            <button
              type="button"
              aria-pressed={isUae}
              onClick={() => handleMarketSwitch('UAE')}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                isUae
                  ? 'liquid-glass-pill-dark text-white shadow-xs'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              UAE (AED)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Controls */}
          <GlassPanel className="lg:col-span-7 p-6 sm:p-8 space-y-6 bg-[#F5F5F7]/70">
            {/* 1. Objective */}
            <div className="space-y-3">
              <label className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#6E6E73]">
                1. Marketing Objective
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {OBJECTIVES.map((obj) => {
                  const selected = obj.id === objectiveId;
                  return (
                    <button
                      key={obj.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setObjectiveId(obj.id)}
                      className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#1D1D1F] text-white border-[#1D1D1F] shadow-sm'
                          : 'bg-white text-[#1D1D1F] border-[#E8E8ED] hover:border-[#1D1D1F]/35'
                      }`}
                    >
                      <p className="text-xs font-bold">{obj.label}</p>
                      <p
                        className={`text-[11px] mt-1 leading-snug ${
                          selected ? 'text-white/75' : 'text-[#6E6E73]'
                        }`}
                      >
                        {obj.summary}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Property Type */}
            <div className="space-y-2.5">
              <label className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#6E6E73]">
                2. Property Portfolio Focus ({isUae ? 'UAE' : 'India'})
              </label>
              <div className="flex flex-wrap gap-2">
                {propertyTypeOptions.map((type) => {
                  const selected = propertyType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setPropertyType(type)}
                      className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        selected
                          ? 'liquid-glass-pill-dark text-white'
                          : 'bg-white border border-[#E8E8ED] text-[#1D1D1F] hover:border-[#1D1D1F]/35'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Budget in INR or AED */}
            <div className="space-y-3 pt-2 border-t border-[#E8E8ED]">
              <div className="flex items-center justify-between gap-3">
                <label
                  htmlFor="realty-budget-slider"
                  className="text-xs font-semibold uppercase tracking-[0.06em] text-[#6E6E73]"
                >
                  3. Monthly Ad Media Budget ({isUae ? 'AED' : 'INR'})
                </label>
                <span className="font-mono-num text-lg font-bold text-[#1D1D1F]">
                  {formattedBudget}{' '}
                  <span className="text-xs font-medium text-[#6E6E73]">/ mo</span>
                </span>
              </div>

              <input
                id="realty-budget-slider"
                type="range"
                min={isUae ? 3000 : 50000}
                max={isUae ? 60000 : 1000000}
                step={isUae ? 1000 : 25000}
                value={activeBudget}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (isUae) setBudgetAed(val);
                  else setBudgetInr(val);
                }}
                className="w-full accent-[#1D1D1F] cursor-pointer"
              />

              <div className="flex flex-wrap gap-2">
                {budgetPresets.map((preset) => {
                  const selected = activeBudget === preset;
                  const label = isUae
                    ? `AED ${preset.toLocaleString('en-US')}`
                    : `₹${preset.toLocaleString('en-IN')}`;
                  return (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => (isUae ? setBudgetAed(preset) : setBudgetInr(preset))}
                      className={`px-3 py-1.5 rounded-xl font-mono-num text-xs font-semibold transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#1D1D1F] text-white'
                          : 'bg-white border border-[#E8E8ED] text-[#1D1D1F] hover:bg-[#ECECF0]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Lead Requirement & Catchment */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E8E8ED]">
              <div className="space-y-2">
                <label className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#6E6E73]">
                  4. Monthly Lead Target
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {LEAD_TARGET_PRESETS.map((vol) => (
                    <button
                      key={vol}
                      type="button"
                      onClick={() => setLeadTarget(vol)}
                      className={`py-2 rounded-xl font-mono-num text-xs font-bold transition-all cursor-pointer ${
                        leadTarget === vol
                          ? 'bg-[#1D1D1F] text-white'
                          : 'bg-white border border-[#E8E8ED] text-[#1D1D1F] hover:bg-[#ECECF0]'
                      }`}
                    >
                      {vol}+
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="realty-location-input"
                  className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#6E6E73]"
                >
                  5. {isUae ? 'Emirate & Community Focus' : 'City & Locality Targeting'}
                </label>
                <input
                  id="realty-location-input"
                  type="text"
                  maxLength={90}
                  value={locationFocus}
                  onChange={(e) => setLocationFocus(e.target.value)}
                  placeholder={isUae ? 'e.g. Dubai Marina, JVC' : 'e.g. Mumbai · Bandra / Thane'}
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E8E8ED] text-xs font-medium text-[#1D1D1F] focus:outline-none focus:border-[#1D1D1F]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label
                  htmlFor="realty-lang-select"
                  className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#6E6E73]"
                >
                  Language Support
                </label>
                <select
                  id="realty-lang-select"
                  value={languagePreference}
                  onChange={(e) => setLanguagePreference(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E8E8ED] text-xs font-medium text-[#1D1D1F] focus:outline-none focus:border-[#1D1D1F]"
                >
                  {isUae ? (
                    <>
                      <option value="English & Arabic (where supported)">
                        English &amp; Arabic (where supported)
                      </option>
                      <option value="English Primary (Overseas Investors)">
                        English Primary (Overseas Investors)
                      </option>
                    </>
                  ) : (
                    <>
                      <option value="English & Regional Languages">
                        English &amp; Regional Languages
                      </option>
                      <option value="English & Hindi Follow-Up">
                        English &amp; Hindi Follow-Up
                      </option>
                      <option value="English Only">English Only</option>
                    </>
                  )}
                </select>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="realty-routing-select"
                  className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#6E6E73]"
                >
                  Handover Routing
                </label>
                <select
                  id="realty-routing-select"
                  value={agentRouting}
                  onChange={(e) => setAgentRouting(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#E8E8ED] text-xs font-medium text-[#1D1D1F] focus:outline-none focus:border-[#1D1D1F]"
                >
                  <option value="Branch & Senior Property Advisor Desk">
                    Branch &amp; Senior Property Advisor Desk
                  </option>
                  <option value="Round-Robin Residential Sales Team">
                    Round-Robin Residential Sales Team
                  </option>
                  <option value="Dedicated Commercial / Investor Desk">
                    Dedicated Commercial / Investor Desk
                  </option>
                </select>
              </div>
            </div>
          </GlassPanel>

          {/* Right: Live Illustrative Campaign Brief */}
          <GlassPanel className="lg:col-span-5 p-6 sm:p-8 space-y-6 bg-[#FFFFFF] border border-[#1D1D1F]/12 shadow-sm">
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#E8E8ED]">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  <Sparkles className="w-3.5 h-3.5 text-[#1D1D1F]" aria-hidden="true" />
                  <span>Illustrative Campaign Brief</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#1D1D1F]">
                  {isUae ? 'UAE Realty Demand Plan' : 'India Realty Demand Plan'}
                </h3>
              </div>
              <button
                type="button"
                onClick={handleCopyBrief}
                aria-label="Copy illustrative campaign brief to clipboard"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full frosted-glass-pill text-[11px] font-semibold text-[#1D1D1F] hover:bg-[#F5F5F7] transition-colors cursor-pointer shrink-0"
              >
                {copiedBrief ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#1D1D1F]" aria-hidden="true" />
                    <span className="text-[#1D1D1F]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#6E6E73]" aria-hidden="true" />
                    <span>Copy Brief</span>
                  </>
                )}
              </button>
            </div>

            {/* Key Projections */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-[#F5F5F7] p-3.5 space-y-1">
                <p className="text-[11px] text-[#6E6E73] font-medium">Est. Enquiries</p>
                <p className="font-mono-num text-lg sm:text-xl font-bold text-[#1D1D1F]">
                  {projection.lowEnquiries}–{projection.highEnquiries}
                </p>
                <p className="text-[10px] text-[#6E6E73]">per month</p>
              </div>
              <div className="rounded-2xl bg-[#F5F5F7] p-3.5 space-y-1">
                <p className="text-[11px] text-[#6E6E73] font-medium">Shortlisted</p>
                <p className="font-mono-num text-lg sm:text-xl font-bold text-[#1D1D1F]">
                  {projection.lowQualified}–{projection.highQualified}
                </p>
                <p className="text-[10px] text-[#6E6E73]">profile verified</p>
              </div>
              <div className="rounded-2xl bg-[#F5F5F7] p-3.5 space-y-1">
                <p className="text-[11px] text-[#6E6E73] font-medium">Est. Viewings</p>
                <p className="font-mono-num text-lg sm:text-xl font-bold text-[#1D1D1F]">
                  {projection.viewingsLow}–{projection.viewingsHigh}
                </p>
                <p className="text-[10px] text-[#6E6E73]">agent-ready</p>
              </div>
            </div>

            {!projection.meetsTarget && (
              <div className="rounded-2xl bg-[#F5F5F7] border border-[#E8E8ED] p-3.5 text-xs text-[#3A3A3F] leading-relaxed">
                To comfortably support <strong className="text-[#1D1D1F]">{leadTarget}+</strong> monthly enquiries for{' '}
                <strong className="text-[#1D1D1F]">{activeObjective.label}</strong>, consider scaling media spend toward{' '}
                <strong className="font-mono-num text-[#1D1D1F]">{projection.recommendedBudgetLabel}/mo</strong>.
              </div>
            )}

            {/* Recommended Channel Allocation */}
            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#6E6E73]">
                Recommended Channel Split
              </p>
              <div className="space-y-2">
                {activeObjective.channelMix.map((row) => (
                  <div key={row.channel} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#1D1D1F]">{row.channel}</span>
                      <span className="font-mono-num font-bold text-[#1D1D1F]">{row.share}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#ECECF0] overflow-hidden">
                      <div
                        className={`h-full bg-[#1D1D1F] rounded-full ${
                          shouldReduceMotion ? '' : 'transition-all duration-300'
                        }`}
                        style={{ width: `${row.share}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Brief Summary Details */}
            <div className="rounded-2xl bg-[#F5F5F7]/85 p-4 space-y-2 text-xs">
              <div className="flex items-start gap-2">
                <Building2 className="w-3.5 h-3.5 text-[#1D1D1F] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-[#1D1D1F]">Scope:</strong> {propertyType} · {activeObjective.label}
                </span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#1D1D1F] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-[#1D1D1F]">Catchment:</strong>{' '}
                  {locationFocus || (isUae ? 'UAE Priority Communities' : 'India Metro Localities')}
                </span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#1D1D1F] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-[#1D1D1F]">Workflow:</strong> Intake → Profile → Reminder → Shortlist → Agent Handover → Manager View
                </span>
              </div>
            </div>

            <p className="text-[11px] text-[#6E6E73] leading-relaxed">
              Figures shown are illustrative planning ranges based on campaign scope—actual CPL and booking rates depend on project positioning, inventory ticket size, and direct Meta/Google media spend.
            </p>

            {(() => {
              const plannerId = `planner-${plannerMarket.toLowerCase()}-${objectiveId}-${propertyType
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')}`;
              const savedToWishlist = isShortlisted(plannerId);
              return (
                <div className="space-y-2.5">
                  <button
                    type="button"
                    aria-pressed={savedToWishlist}
                    onClick={() =>
                      toggleItem({
                        id: plannerId,
                        title: `${propertyType} · ${activeObjective.label}`,
                        kind: 'Campaign Type',
                        market: plannerMarket,
                        subtitle: `${formattedBudget}/mo · Target ${leadTarget}+ leads`,
                      })
                    }
                    className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                      savedToWishlist
                        ? 'bg-[#F5F5F7] border-[#1D1D1F] text-[#1D1D1F]'
                        : 'bg-[#FFFFFF] border-[#E8E8ED] text-[#1D1D1F] hover:border-[#1D1D1F]/40'
                    }`}
                  >
                    {savedToWishlist ? (
                      <>
                        <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Saved to Footer Wishlist</span>
                      </>
                    ) : (
                      <>
                        <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Shortlist This Configuration</span>
                      </>
                    )}
                  </button>

                  <GlassButton
                    variant="primary"
                    size="md"
                    className="w-full justify-center"
                    onClick={() =>
                      onApplyBrief(
                        briefText,
                        isUae ? 'United Arab Emirates' : 'India',
                        `${formattedBudget} / month`
                      )
                    }
                  >
                    <span>Use This Brief in Consultation Form</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </GlassButton>
                </div>
              );
            })()}
          </GlassPanel>
        </div>
      </div>
    </section>
  );
}
