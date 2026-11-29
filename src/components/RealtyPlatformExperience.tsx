import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Bot,
  Brain,
  Calendar,
  CheckCircle2,
  Cpu,
  Eye,
  Globe2,
  Layers,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserCheck,
  Zap,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useMarket } from '../context/MarketContext';
import { IMAGES } from '../data/akyinData';
import { EditorialReveal } from './EditorialReveal';
import { GlassButton, GlassImageFrame, GlassPanel } from './liquid-glass';
import { ResilientImage } from './ResilientImage';

interface FeatureHighlight {
  icon: typeof Activity;
  title: string;
  description: string;
  metric: string;
}

const DASHBOARD_FEATURES: FeatureHighlight[] = [
  {
    icon: Globe2,
    title: 'Dual INR & AED Currency Engine',
    description: 'Dynamic currency switching between Indian rupee Lakhs/Crores and UAE Dirham bands.',
    metric: 'Real-Time FX',
  },
  {
    icon: Activity,
    title: 'Precision Inbound Attribution',
    description: 'Direct webhook integration with Meta Lead Ads, Google Search, and verified portal feeds.',
    metric: '100% Attributed',
  },
  {
    icon: TrendingUp,
    title: 'Viewing Pipeline Velocity',
    description: 'Monitors time-to-first-callback and scheduled site visits without fabricated estimations.',
    metric: '< 15m Callback SLA',
  },
  {
    icon: Cpu,
    title: 'Automated Lead Scoring',
    description: 'Scores buyers based on budget capacity, move-in horizon, and financing readiness.',
    metric: '5 Profile Archetypes',
  },
];

const AI_CONCIERGE_FEATURES: FeatureHighlight[] = [
  {
    icon: Bot,
    title: 'Aurora Autonomous Triage',
    description: 'Polite, intelligent WhatsApp and web greeting that captures essential buyer requirements.',
    metric: '24/7 Intake',
  },
  {
    icon: ShieldCheck,
    title: 'DLT & TDRA Regulatory Hygiene',
    description: 'Enforces explicit consent records and DND filtering across India and UAE jurisdictions.',
    metric: 'Zero Robocall Spam',
  },
  {
    icon: Calendar,
    title: 'Frictionless Viewing Scheduling',
    description: 'Synchronizes confirmed slots directly into licensed advisor calendars with GPS directions.',
    metric: 'Instant Sync',
  },
  {
    icon: UserCheck,
    title: 'Human Broker Handover',
    description: 'Prepares an executive buyer dossier so the agent enters consultations fully briefed.',
    metric: '100% Agent Controlled',
  },
];

export function RealtyPlatformExperience() {
  const { isUae, currency, formatMarketPair } = useMarket();
  const shouldReduceMotion = useReducedMotion();
  const [activeConsoleTab, setActiveConsoleTab] = useState<'all' | 'analytics' | 'concierge'>('all');

  return (
    <section
      id="realty-platform-experience"
      className="py-20 lg:py-28 bg-[#FFFFFF] border-b border-[#E8E8ED] relative overflow-hidden"
      aria-label="AKYIN Realty Platform Experience"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <EditorialReveal className="max-w-3xl space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
            <Sparkles className="w-3.5 h-3.5 text-[#1D1D1F]" aria-hidden="true" />
            <span>Platform Experience · Next-Generation Architecture</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1D1D1F] text-balance">
            Spatial Intelligence &amp; Autonomous Concierge Triage.
          </h2>
          <p className="text-base sm:text-lg text-[#6E6E73] leading-relaxed">
            Discover the dual synergy powering AKYIN Realty: floating real-time analytics consoles providing total agency visibility, alongside autonomous AI concierge devices structuring inbound enquiries before licensed broker handover.
          </p>

          {/* Interactive View Filter */}
          <div className="pt-2 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveConsoleTab('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeConsoleTab === 'all'
                  ? 'bg-[#1D1D1F] text-white shadow-xs'
                  : 'bg-[#F5F5F7] text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              All Innovations
            </button>
            <button
              type="button"
              onClick={() => setActiveConsoleTab('analytics')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeConsoleTab === 'analytics'
                  ? 'bg-[#1D1D1F] text-white shadow-xs'
                  : 'bg-[#F5F5F7] text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              Floating Analytics Console
            </button>
            <button
              type="button"
              onClick={() => setActiveConsoleTab('concierge')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeConsoleTab === 'concierge'
                  ? 'bg-[#1D1D1F] text-white shadow-xs'
                  : 'bg-[#F5F5F7] text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              Aurora AI Concierge
            </button>
          </div>
        </EditorialReveal>

        {/* 2-Card Immersive Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {/* Card 1: 3D Floating Liquid Glass Analytics Console */}
          {(activeConsoleTab === 'all' || activeConsoleTab === 'analytics') && (
            <GlassPanel className="p-7 sm:p-9 bg-[#F5F5F7] border border-[#E8E8ED] rounded-3xl flex flex-col justify-between space-y-8 shadow-sm">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                      Spatial Architecture
                    </span>
                    <h3 className="font-display text-2xl font-bold text-[#1D1D1F]">
                      Floating Analytics Console
                    </h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white border border-[#E8E8ED] font-mono-num text-xs font-bold text-[#1D1D1F]">
                    {currency} Mode
                  </span>
                </div>

                {/* 3D Render Image Container */}
                <GlassImageFrame className="rounded-2xl">
                  <div className="aspect-[16/10] bg-[#FFFFFF] overflow-hidden relative group">
                    <ResilientImage
                      src={IMAGES.realtyFloatingDashboard}
                      alt="3D render of a futuristic floating liquid-glass analytics dashboard displaying real estate KPIs in INR and AED"
                      loading="lazy"
                      fallbackTitle="Floating Analytics Console"
                      className="w-full h-full bg-[#FFFFFF]"
                      imageClassName="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                  </div>
                </GlassImageFrame>

                <p className="text-sm text-[#6E6E73] leading-relaxed">
                  Suspended in translucent liquid-glass layers, the analytics console provides agency founders and sales managers with live telemetry on enquiry volume, callback velocity, and viewing conversions across branches.
                </p>

                {/* Animated Feature Grid with Framer Motion Scroll Trigger */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {DASHBOARD_FEATURES.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={item.title}
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: 0.4, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="p-4 rounded-2xl bg-white border border-[#E8E8ED] space-y-1.5 shadow-2xs hover:shadow-xs transition-shadow"
                      >
                        <div className="flex items-center justify-between">
                          <div className="w-7 h-7 rounded-lg bg-[#F5F5F7] text-[#1D1D1F] flex items-center justify-center">
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <span className="text-[10px] font-mono-num font-bold text-[#6E6E73] uppercase tracking-wider">
                            {item.metric}
                          </span>
                        </div>
                        <h4 className="font-display text-xs font-bold text-[#1D1D1F]">
                          {item.title}
                        </h4>
                        <p className="text-[11px] text-[#6E6E73] leading-relaxed">
                          {item.description}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-[#E8E8ED] flex items-center justify-between text-xs text-[#6E6E73]">
                <span>100% Real Time Data Tracking</span>
                <span className="font-mono-num font-semibold text-[#1D1D1F]">
                  {formatMarketPair('India MMR & Corridors', 'UAE Freehold & Waterfront')}
                </span>
              </div>
            </GlassPanel>
          )}

          {/* Card 2: Autonomous AI Concierge Assistant (Aurora AI) */}
          {(activeConsoleTab === 'all' || activeConsoleTab === 'concierge') && (
            <GlassPanel className="p-7 sm:p-9 bg-[#F5F5F7] border border-[#E8E8ED] rounded-3xl flex flex-col justify-between space-y-8 shadow-sm">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                      Autonomous Triage
                    </span>
                    <h3 className="font-display text-2xl font-bold text-[#1D1D1F]">
                      Aurora AI Concierge Device
                    </h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white border border-[#E8E8ED] font-mono-num text-xs font-bold text-[#1D1D1F]">
                    Intake &amp; Qualification
                  </span>
                </div>

                {/* 3D Render Image Container */}
                <GlassImageFrame className="rounded-2xl">
                  <div className="aspect-[16/10] bg-[#FFFFFF] overflow-hidden relative group">
                    <ResilientImage
                      src={IMAGES.realtyAiAssistantRobot}
                      alt="Sleek minimalist 3D autonomous AI real estate concierge assistant device sitting on a travertine consultation table"
                      loading="lazy"
                      fallbackTitle="Aurora AI Concierge Assistant"
                      className="w-full h-full bg-[#FFFFFF]"
                      imageClassName="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                  </div>
                </GlassImageFrame>

                <p className="text-sm text-[#6E6E73] leading-relaxed">
                  Sculpted in matte ceramic and brushed titanium, Aurora AI handles initial inbound greetings, WhatsApp triage, and budget verification—scheduling qualified buyer visits while leaving commercial negotiations in licensed advisor hands.
                </p>

                {/* Animated Feature Grid with Framer Motion Scroll Trigger */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {AI_CONCIERGE_FEATURES.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={item.title}
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: 0.4, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="p-4 rounded-2xl bg-white border border-[#E8E8ED] space-y-1.5 shadow-2xs hover:shadow-xs transition-shadow"
                      >
                        <div className="flex items-center justify-between">
                          <div className="w-7 h-7 rounded-lg bg-[#1D1D1F] text-white flex items-center justify-center">
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          </div>
                          <span className="text-[10px] font-mono-num font-bold text-[#6E6E73] uppercase tracking-wider">
                            {item.metric}
                          </span>
                        </div>
                        <h4 className="font-display text-xs font-bold text-[#1D1D1F]">
                          {item.title}
                        </h4>
                        <p className="text-[11px] text-[#6E6E73] leading-relaxed">
                          {item.description}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-[#E8E8ED] flex items-center justify-between text-xs text-[#6E6E73]">
                <span>TRAI DLT &amp; UAE TDRA Compliant</span>
                <span className="font-mono-num font-semibold text-[#1D1D1F]">
                  Zero Robocalls · Strict Opt-In
                </span>
              </div>
            </GlassPanel>
          )}
        </div>
      </div>
    </section>
  );
}
