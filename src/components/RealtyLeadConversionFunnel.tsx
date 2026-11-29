import { useMemo, useState } from 'react';
import { ArrowDownRight, CalendarCheck2, Filter, Inbox, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useMarket } from '../context/MarketContext';
import { EditorialReveal } from './EditorialReveal';
import { GlassPanel } from './liquid-glass';

type SourceSegmentId = 'all' | 'google' | 'meta' | 'whatsapp';

interface FunnelStageSpec {
  key: 'new_enquiry' | 'qualified_lead' | 'viewing_scheduled';
  step: string;
  label: string;
  icon: typeof Inbox;
  description: string;
  retentionNote: string;
  safeguardRule: string;
}

const FUNNEL_STAGE_META: FunnelStageSpec[] = [
  {
    key: 'new_enquiry',
    step: '01',
    label: 'New Enquiry',
    icon: Inbox,
    description:
      'Inbound property buyer, tenant, or investor enquiries logged cleanly from Meta Lead Ads, Google Search landing pages, WhatsApp Connect, and verified portals.',
    retentionNote: '100% captured baseline with automated duplicate suppression.',
    safeguardRule: 'Every valid enquiry receives immediate branch & advisor ownership.',
  },
  {
    key: 'qualified_lead',
    step: '02',
    label: 'Qualified Lead',
    icon: ShieldCheck,
    description:
      'Prospects verified on active budget band, target locality or Emirate, unit specification, financing readiness, and possession horizon.',
    retentionNote: 'Filters unready browsers and non-matching budget requests before agent calls.',
    safeguardRule: 'Structured first-touch callbacks run within SLA windows prior to escalation.',
  },
  {
    key: 'viewing_scheduled',
    step: '03',
    label: 'Viewing Scheduled',
    icon: CalendarCheck2,
    description:
      'Escorted site tours, developer showroom slots, or virtual investor walkthroughs confirmed against an advisor-approved shortlist.',
    retentionNote: 'Only verified matches with confirmed buyer availability reach viewing booking.',
    safeguardRule: 'Human advisor retains final shortlist approval and negotiation authority.',
  },
];

const SOURCE_SEGMENTS: Array<{
  id: SourceSegmentId;
  label: string;
  indiaCounts: { new_enquiry: number; qualified_lead: number; viewing_scheduled: number };
  uaeCounts: { new_enquiry: number; qualified_lead: number; viewing_scheduled: number };
}> = [
  {
    id: 'all',
    label: 'All Approved Sources',
    indiaCounts: { new_enquiry: 420, qualified_lead: 265, viewing_scheduled: 118 },
    uaeCounts: { new_enquiry: 310, qualified_lead: 204, viewing_scheduled: 96 },
  },
  {
    id: 'google',
    label: 'Google Search',
    indiaCounts: { new_enquiry: 148, qualified_lead: 106, viewing_scheduled: 52 },
    uaeCounts: { new_enquiry: 116, qualified_lead: 84, viewing_scheduled: 44 },
  },
  {
    id: 'meta',
    label: 'Meta Lead Ads',
    indiaCounts: { new_enquiry: 192, qualified_lead: 108, viewing_scheduled: 44 },
    uaeCounts: { new_enquiry: 136, qualified_lead: 81, viewing_scheduled: 34 },
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp Desk',
    indiaCounts: { new_enquiry: 80, qualified_lead: 51, viewing_scheduled: 22 },
    uaeCounts: { new_enquiry: 58, qualified_lead: 39, viewing_scheduled: 18 },
  },
];

export function RealtyLeadConversionFunnel() {
  const { isUae } = useMarket();
  const shouldReduceMotion = useReducedMotion();

  const [sourceFilter, setSourceFilter] = useState<SourceSegmentId>('all');
  const [selectedStageIndex, setSelectedStageIndex] = useState<number>(0);

  const activeSegment = useMemo(
    () => SOURCE_SEGMENTS.find((s) => s.id === sourceFilter) || SOURCE_SEGMENTS[0],
    [sourceFilter]
  );

  const counts = isUae ? activeSegment.uaeCounts : activeSegment.indiaCounts;

  const computedStages = useMemo(() => {
    const newCount = counts.new_enquiry;
    const qualCount = counts.qualified_lead;
    const viewCount = counts.viewing_scheduled;

    const qualRetentionPct = Math.round((qualCount / newCount) * 1000) / 10;
    const qualDropPct = Math.round((100 - qualRetentionPct) * 10) / 10;

    const viewFromQualPct = Math.round((viewCount / qualCount) * 1000) / 10;
    const viewDropFromQualPct = Math.round((100 - viewFromQualPct) * 10) / 10;

    const overallViewingPct = Math.round((viewCount / newCount) * 1000) / 10;

    return [
      {
        ...FUNNEL_STAGE_META[0],
        count: newCount,
        ofTotalPct: 100,
        stepConversionPct: 100,
        dropOffPct: 0,
        barWidthPct: 100,
      },
      {
        ...FUNNEL_STAGE_META[1],
        count: qualCount,
        ofTotalPct: qualRetentionPct,
        stepConversionPct: qualRetentionPct,
        dropOffPct: qualDropPct,
        barWidthPct: qualRetentionPct,
      },
      {
        ...FUNNEL_STAGE_META[2],
        count: viewCount,
        ofTotalPct: overallViewingPct,
        stepConversionPct: viewFromQualPct,
        dropOffPct: viewDropFromQualPct,
        barWidthPct: Math.max(overallViewingPct, 18),
      },
    ];
  }, [counts]);

  const activeStage = computedStages[selectedStageIndex] || computedStages[0];
  const ActiveIcon = activeStage.icon;

  return (
    <section
      id="realty-conversion-funnel"
      aria-label="Lead Conversion Funnel Visualization"
      className="py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E8ED]"
    >
      <EditorialReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header & Interactive Source Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6E6E73]">
              <Filter className="w-3.5 h-3.5 text-[#1D1D1F]" aria-hidden="true" />
              <span className="font-semibold text-[#1D1D1F]">Lead Conversion Funnel</span>
              <span aria-hidden="true">·</span>
              <span>Illustrative Pipeline Health ({isUae ? 'UAE · AED' : 'India · INR'})</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1D1D1F] text-balance">
              Visualize Progression &amp; Drop-Off From Enquiry to Viewing.
            </h2>
            <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
              Filter by acquisition channel and hover or click each stage to inspect sample conversion progression and stage-level drop-off across New Enquiry, Qualified Lead, and Viewing Scheduled.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter funnel by lead source"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl bg-[#F5F5F7] border border-[#E8E8ED] self-start lg:self-auto"
          >
            {SOURCE_SEGMENTS.map((seg) => {
              const active = seg.id === sourceFilter;
              return (
                <button
                  key={seg.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSourceFilter(seg.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#1D1D1F] text-[#FFFFFF]'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  {seg.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Split: Animated Framer Motion Funnel Bars + Active Stage Diagnostics */}
        <GlassPanel className="rounded-3xl p-6 sm:p-8 bg-[#F5F5F7] border border-[#E8E8ED] grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Animated Funnel Bars */}
          <div className="lg:col-span-7 space-y-4 flex flex-col justify-between">
            <div className="space-y-3.5">
              {computedStages.map((stage, idx) => {
                const Icon = stage.icon;
                const isSelected = idx === selectedStageIndex;

                return (
                  <div key={stage.key} className="space-y-2">
                    <motion.button
                      type="button"
                      onMouseEnter={() => setSelectedStageIndex(idx)}
                      onFocus={() => setSelectedStageIndex(idx)}
                      onClick={() => setSelectedStageIndex(idx)}
                      whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                      aria-pressed={isSelected}
                      className={`w-full text-left rounded-2xl p-5 border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#FFFFFF] border-[#1D1D1F] shadow-sm'
                          : 'bg-[#FFFFFF]/80 border-[#E8E8ED] hover:bg-[#FFFFFF] hover:border-[#1D1D1F]/35'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                        <div className="flex items-center gap-2.5">
                          <span className="w-8 h-8 rounded-xl bg-[#F5F5F7] border border-[#E8E8ED] flex items-center justify-center text-[#1D1D1F] shrink-0">
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="font-mono-num text-[11px] font-semibold text-[#6E6E73]">
                              Stage {stage.step}
                            </p>
                            <h3 className="font-display text-base font-bold text-[#1D1D1F]">
                              {stage.label}
                            </h3>
                          </div>
                        </div>

                        <div className="flex items-baseline gap-3 text-right">
                          <span className="font-mono-num text-2xl font-bold text-[#1D1D1F]">
                            {stage.count}
                          </span>
                          <span className="font-mono-num text-xs font-semibold text-[#6E6E73]">
                            ({stage.ofTotalPct}% of total)
                          </span>
                        </div>
                      </div>

                      {/* Animated Framer Motion Funnel Width Bar */}
                      <div className="h-3.5 w-full rounded-full bg-[#F5F5F7] border border-[#E8E8ED] overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-[#1D1D1F]"
                          initial={false}
                          animate={{ width: `${stage.barWidthPct}%` }}
                          transition={
                            shouldReduceMotion
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 220, damping: 26 }
                          }
                        />
                      </div>

                      {/* Progression & Drop-Off Footer inside Stage Card */}
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-mono-num font-semibold text-[#1D1D1F]">
                          {idx === 0
                            ? 'Intake Baseline · 100.0%'
                            : `Stage Progression: ${stage.stepConversionPct}%`}
                        </span>
                        {idx > 0 && (
                          <span className="inline-flex items-center gap-1 font-mono-num text-[#6E6E73]">
                            <ArrowDownRight className="w-3.5 h-3.5 text-[#1D1D1F]" aria-hidden="true" />
                            <span>Drop-off: {stage.dropOffPct}%</span>
                          </span>
                        )}
                      </div>
                    </motion.button>
                  </div>
                );
              })}
            </div>

            <p className="text-[11px] text-[#6E6E73] leading-relaxed">
              Sample pipeline illustration ({activeSegment.label}): overall{' '}
              <strong className="font-mono-num text-[#1D1D1F]">
                {computedStages[2].ofTotalPct}%
              </strong>{' '}
              of inbound enquiries convert to scheduled viewings once unverified &amp; off-budget requests are filtered cleanly.
            </p>
          </div>

          {/* Right: Animated Stage Diagnostics & Pipeline Health Panel */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="h-full rounded-2xl bg-[#FFFFFF] border border-[#E8E8ED] p-6 flex flex-col justify-between space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeStage.key}-${sourceFilter}-${isUae ? 'UAE' : 'INDIA'}`}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-5"
                >
                  <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#E8E8ED]">
                    <div className="space-y-1">
                      <p className="font-mono-num text-xs font-semibold text-[#6E6E73]">
                        Stage {activeStage.step} Diagnostics
                      </p>
                      <h3 className="font-display text-2xl font-bold text-[#1D1D1F]">
                        {activeStage.label}
                      </h3>
                    </div>
                    <span className="w-10 h-10 rounded-2xl bg-[#F5F5F7] border border-[#E8E8ED] flex items-center justify-center text-[#1D1D1F] shrink-0">
                      <ActiveIcon className="w-5 h-5" aria-hidden="true" />
                    </span>
                  </div>

                  {/* Numeric Health Figures */}
                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="rounded-xl bg-[#F5F5F7] p-3 space-y-0.5">
                      <p className="text-[11px] text-[#6E6E73]">Volume</p>
                      <p className="font-mono-num text-lg font-bold text-[#1D1D1F]">
                        {activeStage.count}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#F5F5F7] p-3 space-y-0.5">
                      <p className="text-[11px] text-[#6E6E73]">Progression</p>
                      <p className="font-mono-num text-lg font-bold text-[#1D1D1F]">
                        {activeStage.stepConversionPct}%
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#F5F5F7] p-3 space-y-0.5">
                      <p className="text-[11px] text-[#6E6E73]">Drop-Off</p>
                      <p className="font-mono-num text-lg font-bold text-[#1D1D1F]">
                        {activeStage.dropOffPct}%
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 text-sm text-[#3A3A3F] leading-relaxed">
                    <p>{activeStage.description}</p>
                    <div className="rounded-xl bg-[#F5F5F7] border border-[#E8E8ED] p-3.5 space-y-1">
                      <p className="text-xs font-bold text-[#1D1D1F]">Retention &amp; Drop-Off Context</p>
                      <p className="text-xs text-[#6E6E73] leading-relaxed">
                        {activeStage.retentionNote}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#F5F5F7] border border-[#E8E8ED] p-3.5 space-y-1">
                      <p className="text-xs font-bold text-[#1D1D1F]">Operational Control</p>
                      <p className="text-xs text-[#6E6E73] leading-relaxed">
                        {activeStage.safeguardRule}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="pt-4 border-t border-[#E8E8ED] flex items-center justify-between gap-2 text-xs text-[#6E6E73]">
                <span>Net Intake-to-Viewing Yield</span>
                <span className="font-mono-num font-bold text-[#1D1D1F]">
                  {computedStages[2].count} / {computedStages[0].count} ({computedStages[2].ofTotalPct}%)
                </span>
              </div>
            </div>
          </div>
        </GlassPanel>
      </EditorialReveal>
    </section>
  );
}
