import { useState } from 'react';
import { ArrowRight, BarChart3, FileCheck2, Wallet } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ResilientImage } from './ResilientImage';
import { useAkyinMarket } from './MarketSwitcher';

interface RealtyCampaignPlannerProps {
  onBuildBrief: (brief: string) => void;
}

const formatBudget = (amount: number, market: 'IN' | 'AE') =>
  new Intl.NumberFormat(market === 'IN' ? 'en-IN' : 'en-AE', { style: 'currency', currency: market === 'IN' ? 'INR' : 'AED', maximumFractionDigits: 0 }).format(amount);

export function RealtyCampaignPlanner({ onBuildBrief }: RealtyCampaignPlannerProps) {
  const reduceMotion = useReducedMotion();
  const market = useAkyinMarket();
  const [propertyType, setPropertyType] = useState('Residential apartments');
  const [campaignGoal, setCampaignGoal] = useState('Qualified buyer enquiries');
  const [campaignBudget, setCampaignBudget] = useState(75000);
  const [targetMarket, setTargetMarket] = useState('');
  const [campaignTimeline, setCampaignTimeline] = useState('90 days');
  const budgetSplit = campaignGoal === 'Site-visit requests'
    ? [{ label: 'Audience campaigns', percent: 40 }, { label: 'Creative & content', percent: 20 }, { label: 'Landing page & tracking', percent: 15 }, { label: 'Lead qualification', percent: 15 }, { label: 'Reporting & optimisation', percent: 10 }]
    : campaignGoal === 'Project awareness'
      ? [{ label: 'Audience campaigns', percent: 55 }, { label: 'Creative & content', percent: 20 }, { label: 'Landing page & tracking', percent: 10 }, { label: 'Lead qualification', percent: 10 }, { label: 'Reporting & optimisation', percent: 5 }]
      : [{ label: 'Audience campaigns', percent: 45 }, { label: 'Creative & content', percent: 15 }, { label: 'Landing page & tracking', percent: 15 }, { label: 'Lead qualification', percent: 15 }, { label: 'Reporting & optimisation', percent: 10 }];

  const createBrief = () => onBuildBrief([
    'AKYIN Realty campaign planning request',
    'Property type: ' + propertyType,
    'Primary objective: ' + campaignGoal,
    'Market: ' + (market === 'IN' ? 'India' : 'UAE'),
    'Indicative monthly campaign budget: ' + formatBudget(campaignBudget, market),
    'Target market: ' + (targetMarket.trim() || 'To be discussed'),
    'Preferred campaign timeline: ' + campaignTimeline,
    'Please review the scope, channel mix, deliverables and final commercial proposal.',
  ].join('\n'));

  return (
    <section id="realty-campaign-planner" className="py-20 bg-[#F5F5F7] border-y border-[#E8E8ED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-800">Interactive campaign studio</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">Shape your property campaign before the first call.</h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#6E6E73]">Build a starting brief around your property category, growth objective, target market and monthly budget. AKYIN Realty can use it to scope a more relevant proposal.</p>
          <div className="rounded-3xl overflow-hidden border border-[#E4E6E3] bg-white">
            <div className="aspect-[16/9] overflow-hidden"><ResilientImage src="/src/assets/images/corporate_architecture_hero_1795331973186.jpg" alt="Contemporary property development architecture" className="w-full h-full" imageClassName="w-full h-full object-cover" fallbackTitle="Property campaign studio" /></div>
            <div className="p-5 flex items-start gap-3"><div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0"><FileCheck2 className="w-5 h-5 text-emerald-800" /></div><div><p className="font-semibold text-sm">A better first briefing</p><p className="text-xs text-[#86868B] mt-1">Your selections are added to the enquiry message. Nothing is published or sent until you submit the form.</p></div></div>
          </div>
        </div>
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }} className="lg:col-span-7 rounded-[28px] border border-[#E5E5EA] bg-white p-5 sm:p-8 shadow-[0_18px_60px_rgba(20,30,20,0.06)] space-y-7">
          <div className="flex items-center justify-between gap-3"><div><p className="text-xs uppercase tracking-wider text-emerald-800 font-semibold">Campaign brief builder</p><h3 className="font-display text-xl sm:text-2xl font-bold mt-1">Your project snapshot</h3></div><div className="w-11 h-11 rounded-2xl bg-emerald-50 flex items-center justify-center"><BarChart3 className="w-5 h-5 text-emerald-800" /></div></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <label className="space-y-2"><span className="text-sm font-semibold">Property category</span><select value={propertyType} onChange={(e) => setPropertyType(e.target.value)} className="w-full rounded-xl border border-[#DADAE0] bg-white px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"><option>Residential apartments</option><option>Villas &amp; gated communities</option><option>Plots &amp; land</option><option>Commercial offices &amp; retail</option><option>Industrial &amp; warehouse</option><option>Rental &amp; leasing</option><option>Mixed-use development</option></select></label>
            <label className="space-y-2"><span className="text-sm font-semibold">Primary campaign goal</span><select value={campaignGoal} onChange={(e) => setCampaignGoal(e.target.value)} className="w-full rounded-xl border border-[#DADAE0] bg-white px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"><option>Qualified buyer enquiries</option><option>Site-visit requests</option><option>Project awareness</option></select></label>
            <label className="space-y-2 sm:col-span-2"><span className="text-sm font-semibold">Target city / micro-market</span><input value={targetMarket} onChange={(e) => setTargetMarket(e.target.value)} placeholder="e.g. Kalaburagi, Whitefield, Pune West" maxLength={100} className="w-full rounded-xl border border-[#DADAE0] bg-white px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700" /></label>
            <label className="space-y-2"><span className="text-sm font-semibold">Campaign duration</span><select value={campaignTimeline} onChange={(e) => setCampaignTimeline(e.target.value)} className="w-full rounded-xl border border-[#DADAE0] bg-white px-3 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"><option>30 days</option><option>60 days</option><option>90 days</option><option>6 months</option></select></label>
            <div className="space-y-2"><div className="flex items-center justify-between gap-2"><span className="text-sm font-semibold">Indicative monthly budget</span><span className="text-sm font-bold text-emerald-900 tabular-nums">{formatBudget(campaignBudget, market)}</span></div><input aria-label="Indicative monthly campaign budget" type="range" min={15000} max={300000} step={5000} value={campaignBudget} onChange={(e) => setCampaignBudget(Number(e.target.value))} className="w-full accent-emerald-800 mt-3" /><div className="flex justify-between text-[11px] text-[#86868B]"><span>{formatBudget(15000, market)}</span><span>{formatBudget(300000, market)}</span></div></div>
          </div>
          <div className="rounded-2xl bg-[#F7F8F6] border border-[#E9ECE7] p-4 sm:p-5 space-y-4">
            <div className="flex items-center gap-2"><Wallet className="w-4 h-4 text-emerald-800" /><h4 className="text-sm font-bold">Illustrative budget allocation</h4></div>
            <div className="h-3 rounded-full overflow-hidden flex bg-[#E5E7E2]">{budgetSplit.map((item) => <div key={item.label} style={{ width: item.percent + '%' }} className="h-full bg-emerald-700 even:bg-emerald-500" title={item.label + ': ' + item.percent + '%'} />)}</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-3">{budgetSplit.map((item) => <div key={item.label} className="flex items-center justify-between gap-3 text-xs"><span className="text-[#6E6E73]">{item.label} · {item.percent}%</span><span className="font-semibold tabular-nums">{formatBudget(Math.round(campaignBudget * item.percent / 100), market)}</span></div>)}</div>
            <p className="text-[11px] text-[#86868B] leading-relaxed">Planning illustration only. Final channel mix, platform spend, agency fees, taxes and deliverables are confirmed after discovery. No lead volume or sales outcome is guaranteed.</p>
          </div>
          <button type="button" onClick={createBrief} className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1D1D1F] text-white px-6 py-3.5 text-sm font-semibold hover:bg-emerald-900 transition-colors">Use this brief in my enquiry <ArrowRight className="w-4 h-4" /></button>
        </motion.div>
      </div>
    </section>
  );
}
