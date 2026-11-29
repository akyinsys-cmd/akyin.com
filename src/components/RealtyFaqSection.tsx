import { useMemo, useState } from 'react';
import {
  Building2,
  ChevronDown,
  Compass,
  HelpCircle,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useMarket } from '../context/MarketContext';
import { EditorialReveal } from './EditorialReveal';
import { GlassPanel } from './liquid-glass';

export interface RealtyFaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  indiaNote?: string;
  uaeNote?: string;
}

export const REALTY_FAQS: RealtyFaqItem[] = [
  {
    id: 'realty-faq-support',
    category: 'Platform Scope',
    question: 'How does AKYIN Realty support real estate agencies across India and the UAE?',
    answer:
      'AKYIN Realty structures lead intake from approved sources, unified buyer profiles in INR or AED, follow-up ownership reminders, property shortlisting, agent handover, and agency manager oversight—supporting professional real estate agents rather than replacing their judgement.',
    indiaNote: 'Pan-India coverage supporting developers and multi-branch brokerages in Tier-1 & metro corridors.',
    uaeNote: 'Tailored for Dubai, Abu Dhabi, and Northern Emirates brokerages handling resident and overseas investors.',
  },
  {
    id: 'realty-faq-markets',
    category: 'Market Support',
    question: 'Can property agencies configure campaigns separately for India (INR) and the UAE (AED)?',
    answer:
      'Yes. The AKYIN Realty Campaign Planner supports dedicated India INR budgets with city/locality and move-in readiness targeting alongside UAE AED budgets with Emirate, community, building, and overseas investor targeting.',
    indiaNote: 'Budget ranges from ₹50,000 to ₹10L+ monthly media with BHK and carpet area segmentation.',
    uaeNote: 'Budget ranges from AED 3,000 to AED 60,000+ monthly media with off-plan and waterfront filtering.',
  },
  {
    id: 'realty-faq-human-control',
    category: 'Human Control',
    question: 'Does AKYIN Realty replace property agents, or is human control preserved?',
    answer:
      'Human control is strictly preserved at every milestone. AI calling and messaging assist with initial intake and callback qualification with explicit opt-in and DND compliance, while licensed real estate advisors review every property shortlist and conduct all in-person or showroom viewings.',
    indiaNote: 'Escorted weekend site visits and local developer sales desk handovers remain advisor-led.',
    uaeNote: 'RERA-registered brokers lead client consultations, off-plan allocations, and closing discussions.',
  },
  {
    id: 'realty-faq-lead-sources',
    category: 'Lead Intake',
    question: 'What enquiry sources and acquisition channels are supported for lead intake?',
    answer:
      'AKYIN Realty captures inbound enquiries from agency and project websites, Meta Lead Ads (Facebook & Instagram), high-intent Google Search campaigns, WhatsApp Connect automated triage, and verified property portal feeds, attributing each lead to its verified source without unconsented scraping.',
    indiaNote: 'Direct integration with 99acres, MagicBricks, and direct WhatsApp Business API lines.',
    uaeNote: 'Direct attribution across Bayut, Property Finder, Google Search, and international Meta campaigns.',
  },
  {
    id: 'realty-faq-inventory',
    category: 'Inventory Rules',
    question: 'How does authorised property shortlisting work with agency inventory?',
    answer:
      'Shortlists match qualified buyer profiles exclusively from agency-authorised inventory—including RERA-registered developments, secondary resale homes, commercial spaces, and rental units—preventing unverified listings from reaching prospects.',
    indiaNote: 'RERA registration numbers and verified carpet area dimensions are validated prior to presentation.',
    uaeNote: 'Trakheesi permit compliance and verified developer NOCs ensure clean inventory shortlists.',
  },
  {
    id: 'realty-faq-rollout',
    category: 'Implementation Roadmap',
    question: 'What is the six-stage rollout sequence for deploying the Realty platform?',
    answer:
      'The platform follows a disciplined six-stage implementation roadmap: 01 Discovery (audit current sources and branch structure), 02 Configuration (set INR/AED parameters and inventory rules), 03 Compliance Check (validate DND, TRAI, and UAE TDRA regulations), 04 Integration Test (sandbox lead capture and WhatsApp alerts), 05 Pilot (controlled single-branch or project run), and 06 Go-Live Review (full team handover and manager reporting sign-off).',
    indiaNote: 'Phased 6–7 week rollout avoiding disruption to active branch closing cycles.',
    uaeNote: 'Structured timezone testing for European, GCC, and Asian investor callback windows.',
  },
];

export function RealtyFaqSection() {
  const { market, setMarket, isUae } = useMarket();
  const [openIds, setOpenIds] = useState<Set<string>>(new Set(['realty-faq-support', 'realty-faq-markets']));
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = useMemo(() => {
    return ['All', 'Platform Scope', 'Market Support', 'Human Control', 'Lead Intake', 'Inventory Rules', 'Implementation Roadmap'];
  }, []);

  const toggleFaq = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const expandAll = () => {
    setOpenIds(new Set(REALTY_FAQS.map((q) => q.id)));
  };

  const collapseAll = () => {
    setOpenIds(new Set());
  };

  const filteredFaqs = useMemo(() => {
    return REALTY_FAQS.filter((faq) => {
      const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
      if (!matchesCategory) return false;

      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        faq.question.toLowerCase().includes(q) ||
        faq.answer.toLowerCase().includes(q) ||
        (faq.indiaNote && faq.indiaNote.toLowerCase().includes(q)) ||
        (faq.uaeNote && faq.uaeNote.toLowerCase().includes(q)) ||
        faq.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section
      id="realty-faq"
      aria-label="AKYIN Realty — India & UAE Real Estate Platform FAQ"
      className="py-20 lg:py-24 bg-[#F5F5F7] border-b border-[#E8E8ED]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <EditorialReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
              <HelpCircle className="w-3.5 h-3.5 text-[#1D1D1F]" aria-hidden="true" />
              <span>Direct Search &amp; Platform Answers</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1D1D1F] text-balance">
              AKYIN Realty — India &amp; UAE Real Estate Platform FAQ
            </h2>
            <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
              Clear answers for property developers, brokerages, and agency directors evaluating India (INR) and UAE (AED) platform capabilities, human control protocols, and rollout timelines.
            </p>
          </div>

          {/* Interactive Regional Market Focus & Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div
              role="group"
              aria-label="FAQ Regional Market Focus"
              className="inline-flex items-center p-1 rounded-2xl bg-white border border-[#E8E8ED] shadow-2xs"
            >
              <button
                type="button"
                onClick={() => setMarket('INDIA')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                  !isUae
                    ? 'bg-[#1D1D1F] text-white shadow-xs'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                <span>🇮🇳 India (INR)</span>
              </button>
              <button
                type="button"
                onClick={() => setMarket('UAE')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                  isUae
                    ? 'bg-[#1D1D1F] text-white shadow-xs'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                <span>🇦🇪 UAE (AED)</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={expandAll}
                className="px-3 py-1.5 rounded-xl bg-white/80 border border-[#E8E8ED] text-[11px] font-semibold text-[#1D1D1F] hover:bg-white transition-colors cursor-pointer"
              >
                Expand All
              </button>
              <button
                type="button"
                onClick={collapseAll}
                className="px-3 py-1.5 rounded-xl bg-white/80 border border-[#E8E8ED] text-[11px] font-semibold text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-white transition-colors cursor-pointer"
              >
                Collapse
              </button>
            </div>
          </div>
        </EditorialReveal>

        {/* Dynamic Category Filtering & Live Search */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer select-none ${
                    isSelected
                      ? 'bg-[#1D1D1F] text-white shadow-xs'
                      : 'bg-white/80 text-[#6E6E73] border border-[#E8E8ED] hover:text-[#1D1D1F] hover:bg-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative min-w-[260px] max-w-sm">
            <Search className="w-4 h-4 text-[#6E6E73] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="text"
              placeholder="Search real estate answers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2 text-xs rounded-xl bg-white border border-[#E8E8ED] text-[#1D1D1F] placeholder:text-[#6E6E73] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F]"
            />
          </div>
        </div>

        {/* Dynamic Accordion Container */}
        <GlassPanel className="rounded-3xl p-6 sm:p-8 bg-white border border-[#E8E8ED] divide-y divide-[#E8E8ED] overflow-hidden shadow-xs">
          {filteredFaqs.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <p className="text-sm font-semibold text-[#1D1D1F]">
                No answers found for "{searchQuery}"
              </p>
              <p className="text-xs text-[#6E6E73]">
                Try searching for "UAE", "INR", "RERA", "WhatsApp", "SLA", or select another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-2 text-xs font-semibold text-[#1D1D1F] underline underline-offset-4 cursor-pointer"
              >
                Reset FAQ Filters
              </button>
            </div>
          ) : (
            filteredFaqs.map((item) => {
              const isOpen = openIds.has(item.id);
              const triggerId = `realty-faq-trigger-${item.id}`;
              const panelId = `realty-faq-panel-${item.id}`;

              return (
                <div key={item.id} className="transition-colors py-2 first:pt-0 last:pb-0">
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleFaq(item.id)}
                    className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#F5F5F7]/70 rounded-2xl px-3 sm:px-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]"
                  >
                    <div className="space-y-1 min-w-0 pr-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6E6E73]">
                          {item.category}
                        </span>
                        <span className="text-[10px] text-[#A1A1A6]">·</span>
                        <span className="text-[11px] font-mono-num text-[#6E6E73]">
                          {isUae ? '🇦🇪 UAE Ready' : '🇮🇳 India Ready'}
                        </span>
                      </div>
                      <h3 className="font-display text-base sm:text-lg font-bold text-[#1D1D1F] leading-snug">
                        {item.question}
                      </h3>
                    </div>
                    <div
                      className={`w-7 h-7 rounded-full bg-[#F5F5F7] border border-[#E8E8ED] flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 bg-[#1D1D1F] text-white' : 'text-[#6E6E73]'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-3 sm:px-4 pb-5 pt-1 space-y-3.5">
                          <p className="text-sm text-[#3A3A3F] leading-relaxed">
                            {item.answer}
                          </p>

                          {/* Dynamic Market Insight Badge */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                            <div
                              className={`rounded-2xl p-3.5 text-xs transition-all border ${
                                !isUae
                                  ? 'bg-[#FFFFFF] border-[#1D1D1F] shadow-xs'
                                  : 'bg-[#F5F5F7] border-[#E8E8ED] opacity-75'
                              }`}
                            >
                              <div className="flex items-center gap-1.5 font-bold text-[#1D1D1F] mb-1">
                                <span>🇮🇳 India Operational Insight:</span>
                                {!isUae && (
                                  <span className="text-[10px] font-semibold text-[#6E6E73] bg-[#F5F5F7] px-1.5 py-0.5 rounded-md">
                                    Active Focus
                                  </span>
                                )}
                              </div>
                              <p className="text-[#6E6E73] leading-relaxed">
                                {item.indiaNote}
                              </p>
                            </div>

                            <div
                              className={`rounded-2xl p-3.5 text-xs transition-all border ${
                                isUae
                                  ? 'bg-[#FFFFFF] border-[#1D1D1F] shadow-xs'
                                  : 'bg-[#F5F5F7] border-[#E8E8ED] opacity-75'
                              }`}
                            >
                              <div className="flex items-center gap-1.5 font-bold text-[#1D1D1F] mb-1">
                                <span>🇦🇪 UAE Operational Insight:</span>
                                {isUae && (
                                  <span className="text-[10px] font-semibold text-[#6E6E73] bg-[#F5F5F7] px-1.5 py-0.5 rounded-md">
                                    Active Focus
                                  </span>
                                )}
                              </div>
                              <p className="text-[#6E6E73] leading-relaxed">
                                {item.uaeNote}
                              </p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          )}
        </GlassPanel>
      </div>
    </section>
  );
}
