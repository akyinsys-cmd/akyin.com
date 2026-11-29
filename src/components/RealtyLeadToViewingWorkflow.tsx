import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BellRing,
  Building2,
  CalendarCheck2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Inbox,
  Pause,
  Play,
  PhoneCall,
  UserCheck,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useMarket } from '../context/MarketContext';
import { IMAGES } from '../data/akyinData';
import { EditorialReveal } from './EditorialReveal';
import { GlassImageFrame, GlassPanel } from './liquid-glass';
import { ResilientImage } from './ResilientImage';

interface WorkflowStage {
  step: string;
  title: string;
  shortLabel: string;
  icon: typeof Inbox;
  summary: string;
  inputSignal: string;
  systemAction: string;
  humanControlRule: string;
  indiaExample: string;
  uaeExample: string;
}

const LEAD_TO_VIEWING_STAGES: WorkflowStage[] = [
  {
    step: '01',
    title: 'Lead Intake',
    shortLabel: 'Capture',
    icon: Inbox,
    summary:
      'Enquiries enter cleanly from approved Meta Lead Ads, Google Search landing pages, WhatsApp Connect workflows, and verified agency portals.',
    inputSignal: 'Campaign form submission or verified WhatsApp inbound enquiry',
    systemAction: 'Deduplicates contact, captures source attribution, and creates buyer record',
    humanControlRule: 'Unverified scraping or unconsented lists are excluded',
    indiaExample: 'Whitefield 3BHK enquiry captured via Meta Lead Form (₹1.4Cr–₹1.8Cr band)',
    uaeExample: 'Dubai Marina 2BR waterfront buyer captured via Google Search (AED 2.6M band)',
  },
  {
    step: '02',
    title: 'Branch & Owner Assignment',
    shortLabel: 'Assign',
    icon: BellRing,
    summary:
      'Enquiries route immediately to the appropriate city branch, Emirate desk, and single accountable property advisor.',
    inputSignal: 'Location tag, language preference, and property category',
    systemAction: 'Assigns named advisor and starts callback SLA countdown reminder',
    humanControlRule: 'Single-owner accountability with zero orphaned leads',
    indiaExample: 'Assigned to Bengaluru South Desk · IST 09:00–20:00 callback window',
    uaeExample: 'Assigned to Marina Advisory Desk · GST & UK/IST overseas window',
  },
  {
    step: '03',
    title: 'First-Touch Contact',
    shortLabel: 'Contact',
    icon: PhoneCall,
    summary:
      'Structured AI voice or WhatsApp messaging confirms intent and availability within minutes while keeping conversation notes clear.',
    inputSignal: 'Advisor SLA trigger & opted-in buyer phone/WhatsApp channel',
    systemAction: 'Confirms preferred callback slot and logs structured transcript summary',
    humanControlRule: 'DND compliance, opt-out hygiene, and live handover remain enforced',
    indiaExample: 'WhatsApp confirmation sent in English/Hindi within 4 minutes',
    uaeExample: 'English/Arabic greeting confirms investor call slot for 16:00 GST',
  },
  {
    step: '04',
    title: 'Profile Qualification',
    shortLabel: 'Qualify',
    icon: ClipboardCheck,
    summary:
      'Captures precise budget band, location corridor, bedroom or unit size, financing readiness, and move-in timeline.',
    inputSignal: 'Buyer responses recorded across structured qualification fields',
    systemAction: 'Updates Customer Profile with verified requirement completeness',
    humanControlRule: 'Advisors can override or refine notes at any moment',
    indiaExample: 'Ready-to-move 3BHK · ₹1.6Cr pre-approved loan · 60-day timeline',
    uaeExample: 'Cash investor · AED 2.5M–AED 3.2M yield apartment · Q4 handover',
  },
  {
    step: '05',
    title: 'Authorised Matching',
    shortLabel: 'Match',
    icon: Building2,
    summary:
      'Filters strictly agency-authorised residential, off-plan, resale, or commercial inventory matching the buyer’s brief.',
    inputSignal: 'Qualified budget band + locality + possession criteria',
    systemAction: 'Prepares a 3-to-5 option shortlist for advisor inspection',
    humanControlRule: 'Mandatory human Agent Approval required before any shortlist goes out',
    indiaExample: '3 verified RERA-registered projects shortlisted in Whitefield corridor',
    uaeExample: '4 authorised waterfront residences shortlisted across Marina & Emaar Beachfront',
  },
  {
    step: '06',
    title: 'Property Viewing',
    shortLabel: 'Viewing',
    icon: CalendarCheck2,
    summary:
      'Schedules site visits or virtual tours with full conversation context handed over cleanly to the attending property agent.',
    inputSignal: 'Agent-approved shortlist + buyer confirmed slot',
    systemAction: 'Books calendar viewing and updates Branch Manager Visibility Console',
    humanControlRule: 'Licensed agent leads tour, pricing discussion, and closing negotiation',
    indiaExample: 'Saturday 11:30 AM escorted site tour confirmed with Senior Advisor',
    uaeExample: 'Thursday 17:00 GST private showroom & unit viewing confirmed with Broker',
  },
];

export function RealtyLeadToViewingWorkflow() {
  const { isUae } = useMarket();
  const shouldReduceMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    if (!autoPlay || shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % LEAD_TO_VIEWING_STAGES.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [autoPlay, shouldReduceMotion]);

  const activeStage = LEAD_TO_VIEWING_STAGES[activeIndex];
  const ActiveIcon = activeStage.icon;
  const progressRatio = ((activeIndex + 1) / LEAD_TO_VIEWING_STAGES.length) * 100;

  const marketExample = useMemo(
    () => (isUae ? activeStage.uaeExample : activeStage.indiaExample),
    [isUae, activeStage]
  );

  return (
    <section
      id="realty-lead-to-viewing"
      aria-label="Interactive Lead-to-Viewing Workflow"
      className="py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E8ED]"
    >
      <EditorialReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header + Sequence Playback Control */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-medium text-[#6E6E73]">
              Interactive Workflow · Lead Intake to Property Viewing · {isUae ? 'UAE (AED)' : 'India (INR)'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1D1D1F] text-balance">
              Lead-to-Viewing Sequence Under Human Control.
            </h2>
            <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
              Hover or select any stage below to trace how AKYIN Realty moves an inbound enquiry cleanly from Lead Intake through Qualification and Authorised Shortlisting to a confirmed Property Viewing.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setAutoPlay((prev) => !prev)}
              aria-pressed={autoPlay}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F5F5F7] border border-[#E8E8ED] text-xs font-semibold text-[#1D1D1F] hover:bg-[#E8E8ED] transition-colors cursor-pointer whitespace-nowrap"
            >
              {autoPlay ? (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pause Walkthrough</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Play Transition</span>
                </>
              )}
            </button>

            <div className="inline-flex items-center gap-1">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) =>
                    prev === 0 ? LEAD_TO_VIEWING_STAGES.length - 1 : prev - 1
                  )
                }
                aria-label="Previous workflow stage"
                className="p-2 rounded-full bg-[#F5F5F7] border border-[#E8E8ED] text-[#1D1D1F] hover:bg-[#E8E8ED] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev + 1) % LEAD_TO_VIEWING_STAGES.length)
                }
                aria-label="Next workflow stage"
                className="p-2 rounded-full bg-[#F5F5F7] border border-[#E8E8ED] text-[#1D1D1F] hover:bg-[#E8E8ED] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Animated Progress Connector + Interactive 6-Stage Grid */}
        <div className="space-y-4">
          <div className="relative h-1.5 w-full rounded-full bg-[#F5F5F7] overflow-hidden border border-[#E8E8ED]">
            <motion.div
              className="h-full bg-[#1D1D1F] rounded-full"
              initial={false}
              animate={{ width: `${progressRatio}%` }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 260, damping: 28 }
              }
            />
          </div>

          <div
            role="tablist"
            aria-label="Lead-to-Viewing workflow stages"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3.5"
          >
            {LEAD_TO_VIEWING_STAGES.map((stage, index) => {
              const Icon = stage.icon;
              const isActive = index === activeIndex;
              return (
                <motion.button
                  key={stage.step}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => {
                    setAutoPlay(false);
                    setActiveIndex(index);
                  }}
                  whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.015 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative text-left rounded-2xl p-4 border transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] ${
                    isActive
                      ? 'bg-[#1D1D1F] text-[#FFFFFF] border-[#1D1D1F] shadow-md'
                      : 'bg-[#F5F5F7]/75 text-[#1D1D1F] border-[#E8E8ED] hover:bg-[#FFFFFF] hover:border-[#1D1D1F]/35'
                  }`}
                >
                  {isActive && !shouldReduceMotion && (
                    <motion.span
                      layoutId="lead-viewing-active-highlight"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-2xl ring-2 ring-[#1D1D1F]/15 pointer-events-none"
                    />
                  )}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`font-mono-num text-xs font-bold ${
                        isActive ? 'text-[#FFFFFF]/80' : 'text-[#6E6E73]'
                      }`}
                    >
                      Stage {stage.step}
                    </span>
                    <Icon
                      className={`w-4 h-4 ${isActive ? 'text-[#FFFFFF]' : 'text-[#1D1D1F]'}`}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="font-display text-sm font-bold leading-snug">{stage.title}</p>
                  <p
                    className={`text-[11px] mt-1 leading-snug ${
                      isActive ? 'text-[#FFFFFF]/75' : 'text-[#6E6E73]'
                    }`}
                  >
                    {stage.shortLabel}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Animated Stage Inspection Panel */}
        <GlassPanel className="rounded-3xl p-6 sm:p-8 bg-[#F5F5F7] border border-[#E8E8ED] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeStage.step}-${isUae ? 'UAE' : 'INDIA'}`}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-2xl bg-[#1D1D1F] text-[#FFFFFF] flex items-center justify-center shrink-0">
                    <ActiveIcon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono-num text-xs font-semibold text-[#6E6E73]">
                      Stage {activeStage.step} of 06
                    </p>
                    <h3 className="font-display text-2xl font-bold text-[#1D1D1F]">
                      {activeStage.title}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-[#3A3A3F] leading-relaxed">{activeStage.summary}</p>

                {/* Workflow 3D Illustration Showcase */}
                <GlassImageFrame className="rounded-2xl">
                  <div className="aspect-[16/10] bg-[#FFFFFF] overflow-hidden group">
                    <ResilientImage
                      src={
                        activeStage.step === '01'
                          ? IMAGES.workflowLeadCapture
                          : activeStage.step === '04'
                          ? IMAGES.workflowQualification
                          : activeStage.step === '06'
                          ? IMAGES.workflowViewing
                          : IMAGES.realtyManagerDashboard
                      }
                      alt={`3D illustration for Realty Workflow Stage ${activeStage.step} - ${activeStage.title}`}
                      loading="lazy"
                      fallbackTitle={`Workflow Stage ${activeStage.step} (${activeStage.title})`}
                      className="w-full h-full bg-[#FFFFFF]"
                      imageClassName="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </GlassImageFrame>

                <div className="pt-1 flex items-center gap-2 text-xs font-semibold text-[#1D1D1F]">
                  <UserCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{activeStage.humanControlRule}</span>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#FFFFFF] border border-[#E8E8ED] p-4 space-y-1.5">
                  <p className="text-[11px] font-semibold text-[#6E6E73]">Input Signal</p>
                  <p className="text-xs font-medium text-[#1D1D1F] leading-relaxed">
                    {activeStage.inputSignal}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#FFFFFF] border border-[#E8E8ED] p-4 space-y-1.5">
                  <p className="text-[11px] font-semibold text-[#6E6E73]">Platform Transition</p>
                  <p className="text-xs font-medium text-[#1D1D1F] leading-relaxed">
                    {activeStage.systemAction}
                  </p>
                </div>

                <div className="sm:col-span-2 rounded-2xl bg-[#FFFFFF] border border-[#E8E8ED] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-[11px] font-semibold text-[#6E6E73]">
                      Illustrative {isUae ? 'UAE (AED)' : 'India (INR)'} Scenario
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[#1D1D1F]">
                      {marketExample}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => (prev + 1) % LEAD_TO_VIEWING_STAGES.length)
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#1D1D1F] text-[#FFFFFF] text-xs font-semibold hover:bg-[#3A3A3F] transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
                  >
                    <span>
                      {activeIndex === LEAD_TO_VIEWING_STAGES.length - 1
                        ? 'Restart Intake'
                        : `Next: ${LEAD_TO_VIEWING_STAGES[activeIndex + 1].shortLabel}`}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </GlassPanel>
      </EditorialReveal>
    </section>
  );
}
