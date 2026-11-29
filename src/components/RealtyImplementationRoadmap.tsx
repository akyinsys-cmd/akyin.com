import { useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Compass,
  FileText,
  Layers,
  Rocket,
  ShieldCheck,
  Sliders,
  TestTube2,
} from 'lucide-react';
import { useMarket } from '../context/MarketContext';
import { EditorialReveal } from './EditorialReveal';
import { GlassPanel } from './liquid-glass';

export interface RoadmapStageSpec {
  step: string;
  title: string;
  timeframe: string;
  phaseCode: string;
  icon: typeof Compass;
  summary: string;
  deliverables: string[];
  indiaFocus: string;
  uaeFocus: string;
  milestoneSignOff: string;
}

const ROADMAP_STAGES: RoadmapStageSpec[] = [
  {
    step: '01',
    title: 'Discovery',
    timeframe: 'Week 1',
    phaseCode: 'PHASE 01 · AUDIT',
    icon: Compass,
    summary:
      'Comprehensive discovery audit mapping current enquiry channels, branch hierarchy, team roles, and target buyer segments across India or the UAE.',
    deliverables: [
      'Inbound source attribution audit (Meta, Google, Portals)',
      'Branch and desk routing topology mapping',
      'Market currency & qualification criteria alignment',
    ],
    indiaFocus: 'Corridor focus: Tier-1 hubs & metro micro-markets (₹25L–₹10Cr+)',
    uaeFocus: 'Freehold community & offshore investor desk alignment (AED 750K–15M+)',
    milestoneSignOff: 'Agency Architecture Brief & Routing Topology Approved',
  },
  {
    step: '02',
    title: 'Configuration',
    timeframe: 'Week 2',
    phaseCode: 'PHASE 02 · SETUP',
    icon: Sliders,
    summary:
      'Setup tailored agency workspaces, customer profile fields, budget thresholds, and exclusive authorised property inventory matching rules.',
    deliverables: [
      'Buyer, seller, landlord & tenant profile fields',
      'Authorised stock whitelist & RERA verification rules',
      'Automated SLA timers & callback allocation logic',
    ],
    indiaFocus: 'BHK carpet area rules, city localities, and RERA registration checks',
    uaeFocus: 'Emirate, community, tower/villa tags, and off-plan payment milestones',
    milestoneSignOff: 'Workspace Configuration & Profile Schema Freeze',
  },
  {
    step: '03',
    title: 'Compliance Check',
    timeframe: 'Week 3',
    phaseCode: 'PHASE 03 · GOVERNANCE',
    icon: ShieldCheck,
    summary:
      'Rigorous verification of telecommunications regulations, DND hygiene, consent collection, and regional consumer protection frameworks.',
    deliverables: [
      'TRAI / DLT regulatory caller ID and message templates (India)',
      'TDRA & UAE commercial messaging privacy compliance',
      'Explicit opt-in recording & instant DND opt-out mechanics',
    ],
    indiaFocus: 'TRAI commercial registration & DLT header template approval',
    uaeFocus: 'TDRA messaging hours compliance & cross-border investor privacy',
    milestoneSignOff: 'Regulatory Compliance Dossier & Consent Framework Signed',
  },
  {
    step: '04',
    title: 'Integration Test',
    timeframe: 'Week 4',
    phaseCode: 'PHASE 04 · SANDBOX',
    icon: TestTube2,
    summary:
      'End-to-end sandbox simulation of campaign lead capture, webhook triggers, AI messaging triage, and advisor mobile alert dispatch.',
    deliverables: [
      'Meta Lead Ads & Google Search webhook simulation',
      'WhatsApp automated triage & human escalation sandbox',
      'Advisor notification SLA & calendar viewing sync validation',
    ],
    indiaFocus: 'Simulated high-intent weekend traffic & multi-language IST callbacks',
    uaeFocus: 'Multi-timezone investor greeting & overseas WhatsApp routing test',
    milestoneSignOff: 'Sandbox End-to-End Latency & Data Integrity Certified',
  },
  {
    step: '05',
    title: 'Pilot Launch',
    timeframe: 'Weeks 5–6',
    phaseCode: 'PHASE 05 · CONTROLLED RUN',
    icon: Layers,
    summary:
      'Controlled live deployment focused on a single branch desk or specific property development launch batch to tune response SLAs.',
    deliverables: [
      'Dedicated pilot team onboarding & advisor coaching',
      'Real-world buyer enquiry qualification monitoring',
      'Live callback SLA tuning and conversion tracking',
    ],
    indiaFocus: 'Single metro branch trial (e.g., Bengaluru South or Mumbai MMR)',
    uaeFocus: 'Dedicated investor desk trial (e.g., Dubai Marina or Downtown)',
    milestoneSignOff: 'Pilot Performance Review & Advisor Calibration Complete',
  },
  {
    step: '06',
    title: 'Go-Live Review',
    timeframe: 'Week 7+',
    phaseCode: 'PHASE 06 · PRODUCTION',
    icon: Rocket,
    summary:
      'Full agency rollout with multi-branch RBAC governance, executive manager visibility dashboards, and ongoing commercial SLA sign-off.',
    deliverables: [
      'All branch desks & sales advisors active on platform',
      'Live Agency Visibility Dashboard enabled for directors',
      'Quarterly growth reviews & ongoing technical maintenance',
    ],
    indiaFocus: 'Pan-India branch rollout with developer mandate dashboards',
    uaeFocus: 'Multi-Emirate workspace rollout with international investor feeds',
    milestoneSignOff: 'Full Production Deployment & Executive Sign-Off',
  },
];

export function RealtyImplementationRoadmap() {
  const { isUae } = useMarket();
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);

  const activeStage = ROADMAP_STAGES[activeStageIndex];
  const ActiveIcon = activeStage.icon;

  return (
    <section
      id="implementation-roadmap"
      aria-label="Implementation Roadmap — Six-Stage Rollout"
      className="py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E8ED]"
    >
      <EditorialReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
              <Rocket className="w-3.5 h-3.5 text-[#1D1D1F]" aria-hidden="true" />
              <span className="text-[#1D1D1F]">Implementation Roadmap</span>
              <span aria-hidden="true">·</span>
              <span>Six-Stage Rollout Sequence (Slides 11–12)</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1D1D1F] text-balance">
              Disciplined Phased Rollout: Discovery to Go-Live.
            </h2>
            <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
              AKYIN Realty deploys through a structured, low-risk sequence. We audit enquiry sources, configure tailored workflows, verify strict regulatory compliance, and execute sandbox testing before launching live pilot desks across India and the UAE.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#6E6E73] shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F5F5F7] border border-[#E8E8ED] font-mono-num font-semibold text-[#1D1D1F]">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Typical Timeline: 6–7 Weeks</span>
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F5F5F7] border border-[#E8E8ED] font-semibold text-[#1D1D1F]">
              <span>Active Focus: {isUae ? '🇦🇪 UAE (AED)' : '🇮🇳 India (INR)'}</span>
            </span>
          </div>
        </div>

        {/* Timeline Progression Indicator */}
        <div className="relative">
          <div className="hidden lg:block absolute top-7 left-8 right-8 h-0.5 bg-[#E8E8ED] -z-0" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 relative z-10">
            {ROADMAP_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isCurrent = idx === activeStageIndex;
              const isPast = idx < activeStageIndex;

              return (
                <button
                  key={stage.step}
                  type="button"
                  aria-pressed={isCurrent}
                  onClick={() => setActiveStageIndex(idx)}
                  className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer group ${
                    isCurrent
                      ? 'bg-[#1D1D1F] text-white border-[#1D1D1F] shadow-sm'
                      : isPast
                      ? 'bg-white text-[#1D1D1F] border-[#1D1D1F]/20 hover:border-[#1D1D1F]/40'
                      : 'bg-white/80 text-[#1D1D1F] border-[#E8E8ED] hover:border-[#1D1D1F]/30 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 mb-2">
                    <span
                      className={`font-mono-num text-[11px] font-bold ${
                        isCurrent ? 'text-white/80' : 'text-[#6E6E73]'
                      }`}
                    >
                      Stage {stage.step}
                    </span>
                    <Icon
                      className={`w-3.5 h-3.5 ${
                        isCurrent ? 'text-white' : 'text-[#6E6E73] group-hover:text-[#1D1D1F]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="font-display text-xs font-bold truncate">{stage.title}</p>
                  <p
                    className={`font-mono-num text-[10px] mt-0.5 ${
                      isCurrent ? 'text-white/70' : 'text-[#6E6E73]'
                    }`}
                  >
                    {stage.timeframe}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Liquid-Glass 6-Stage Card Grid with Subtle CSS Hover Animations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ROADMAP_STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isSelected = idx === activeStageIndex;

            return (
              <div
                key={stage.step}
                onClick={() => setActiveStageIndex(idx)}
                className={`rounded-3xl p-6 sm:p-7 border transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-6 ${
                  isSelected
                    ? 'liquid-glass-card ring-2 ring-[#1D1D1F] shadow-lg -translate-y-1'
                    : 'liquid-glass-card hover:-translate-y-1 hover:shadow-md hover:border-[#1D1D1F]/35'
                }`}
              >
                <div className="space-y-4">
                  {/* Top Bar with Number, Icon, and Phase Code */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-num text-xs font-bold text-[#1D1D1F] bg-[#F5F5F7] border border-[#E8E8ED] px-2.5 py-1 rounded-lg">
                        {stage.step}
                      </span>
                      <span className="font-mono-num text-[11px] font-semibold text-[#6E6E73]">
                        {stage.timeframe}
                      </span>
                    </div>
                    <span className="w-8 h-8 rounded-xl bg-[#F5F5F7] border border-[#E8E8ED] flex items-center justify-center text-[#1D1D1F]">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>

                  {/* Title and Summary */}
                  <div className="space-y-1.5">
                    <h3 className="font-display text-xl font-bold text-[#1D1D1F] tracking-tight">
                      {stage.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                      {stage.summary}
                    </p>
                  </div>

                  {/* Key Deliverables */}
                  <div className="space-y-2 pt-2 border-t border-[#E8E8ED]">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6E6E73]">
                      Key Deliverables
                    </p>
                    <ul className="space-y-1.5">
                      {stage.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-xs text-[#1D1D1F]">
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-[#1D1D1F] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Regional Market Focus */}
                  <div className="rounded-2xl bg-[#F5F5F7] p-3 text-xs space-y-1">
                    <p className="font-semibold text-[#1D1D1F] flex items-center gap-1.5">
                      <span>{isUae ? '🇦🇪 UAE Focus' : '🇮🇳 India Focus'}</span>
                    </p>
                    <p className="text-[11px] text-[#6E6E73] leading-relaxed">
                      {isUae ? stage.uaeFocus : stage.indiaFocus}
                    </p>
                  </div>
                </div>

                {/* Milestone Sign-off Footer */}
                <div className="pt-3 border-t border-[#E8E8ED] flex items-center justify-between gap-2 text-xs">
                  <span className="text-[#6E6E73] flex items-center gap-1.5 truncate">
                    <FileText className="w-3 h-3 text-[#1D1D1F] shrink-0" aria-hidden="true" />
                    <span className="truncate">{stage.milestoneSignOff}</span>
                  </span>
                  <span className="font-mono-num font-semibold text-[#1D1D1F] shrink-0">
                    P{stage.step}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Stage Milestone Deep-Dive Banner */}
        <GlassPanel className="rounded-3xl p-6 sm:p-8 bg-[#F5F5F7] border border-[#E8E8ED]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-[#1D1D1F] text-white flex items-center justify-center shrink-0">
                  <ActiveIcon className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="font-mono-num text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  Selected Stage: Phase {activeStage.step} · {activeStage.title} ({activeStage.timeframe})
                </span>
              </div>
              <h4 className="font-display text-xl sm:text-2xl font-bold text-[#1D1D1F]">
                Sign-Off Criteria: {activeStage.milestoneSignOff}
              </h4>
              <p className="text-xs sm:text-sm text-[#6E6E73] max-w-3xl leading-relaxed">
                Before advancing from Stage {activeStage.step} to the subsequent rollout phase, agency stakeholders verify all deliverables against written technical specifications, ensuring operational readiness and zero downtime for active sales teams.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <a
                href="#realty-consultation"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1D1D1F] text-white text-xs font-semibold hover:bg-[#3A3A3F] transition-colors shadow-xs"
              >
                <CalendarCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Discuss Your Agency Timeline</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </GlassPanel>
      </EditorialReveal>
    </section>
  );
}
