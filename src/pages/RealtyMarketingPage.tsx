import { useState } from 'react';
import { ArrowRight, BarChart3, Building2, CheckCircle2, ClipboardCheck, Globe2, Headset, MapPin, Megaphone, MessageSquareText, PhoneCall, Search, Sparkles, Target, Users } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ContactDispatcher } from '../components/ContactDispatcher';
import { GlassCard, GlassImageFrame, GlassButton } from '../components/liquid-glass';
import { ResilientImage } from '../components/ResilientImage';
import { RealtyCampaignPlanner } from '../components/RealtyCampaignPlanner';

interface RealtyMarketingPageProps { onNavigate?: (route: import('../data/akyinData').AppRoute) => void; }
const SERVICES = [
  { icon: Megaphone, title: 'Project & Property Campaigns', text: 'Campaign strategy and creative for residential, commercial, plotted-development and rental inventory.' },
  { icon: Target, title: 'Buyer & Seller Lead Generation', text: 'Build enquiry pipelines around location, property type, budget range and campaign intent.' },
  { icon: ClipboardCheck, title: 'Lead Qualification & CRM', text: 'Organise incoming enquiries, capture requirements and prioritise follow-up for your sales team.' },
  { icon: MapPin, title: 'Site-Visit Enquiry Coordination', text: 'Capture preferred locations and visit windows, then route qualified requests to your team for confirmation.' },
  { icon: Headset, title: 'AI-Assisted Inbound & Outbound Calls', text: 'Support enquiry response and follow-up workflows with multilingual AI calling, subject to configured language and telephony availability.' },
  { icon: MessageSquareText, title: 'WhatsApp, Email & Content', text: 'Campaign creatives, landing-page copy and structured messaging to keep prospects informed.' },
  { icon: Globe2, title: 'Local Visibility & Digital Presence', text: 'Improve discoverability with location-focused content, business profile support and landing pages.' },
  { icon: Users, title: 'Sales Team Enablement', text: 'Lead response workflows, call scripts, enquiry tracking and practical follow-up playbooks.' },
];
const AUDIENCES = [
  ['Property Developers', 'Project launches, inventory campaigns and buyer enquiry pipelines.'],
  ['Builders & Construction Firms', 'Local project visibility, location-led campaigns and site enquiry capture.'],
  ['Real Estate Brokers', 'Buyer and seller lead acquisition, qualification and follow-up coordination.'],
  ['Property Consultants & Rental Teams', 'Rental, leasing and resale enquiry management across target locations.'],
];
const PROCESS = [
  ['01', 'Understand the inventory', 'Property type, location, pricing band, availability and target audience.'],
  ['02', 'Build the campaign', 'Positioning, landing pages, creatives, audience targeting and enquiry capture.'],
  ['03', 'Qualify enquiries', 'Capture budget, location, requirements and preferred contact or visit window.'],
  ['04', 'Route to your team', 'Share structured enquiries and support timely follow-up and reporting.'],
];
export function RealtyMarketingPage({ onNavigate }: RealtyMarketingPageProps) {
  const reduceMotion = useReducedMotion();
  void onNavigate;
  const [selectedService, setSelectedService] = useState('Real Estate Marketing & Growth Proposal');
  const [plannerBrief, setPlannerBrief] = useState('');
  const jumpToEnquiry = (service: string) => {
    setSelectedService(service);
    document.getElementById('realty-enquiry')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  };
  return <div className="bg-white text-[#1D1D1F]">
    <section className="surface-silver-gradient border-b border-[#E8E8ED] pt-12 pb-16 lg:pt-20 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-emerald-900"><Building2 className="w-3.5 h-3.5" /> AKYIN VENTURES <span className="text-[#A1A1A6]">/</span> REALTY</div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6E6E73]">Real Estate Marketing &amp; Growth Division</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-[-0.035em] leading-[1.04]">Make Every Property Enquiry Count.</h1>
          <p className="text-base sm:text-lg text-[#6E6E73] leading-relaxed max-w-xl">AKYIN Realty helps developers, builders, brokers and property consultants create stronger digital visibility, generate relevant enquiries and organise the journey from first contact to site-visit request.</p>
          <div className="flex flex-wrap gap-3 pt-1"><GlassButton variant="primary" size="lg" onClick={() => jumpToEnquiry('Real Estate Marketing & Growth Proposal')}>Discuss Your Project <ArrowRight className="w-4 h-4" /></GlassButton><GlassButton variant="glass" size="lg" href="#realty-services">Explore Services</GlassButton><GlassButton variant="glass" size="lg" href="#realty-campaign-planner"><BarChart3 className="w-4 h-4" /> Build a Campaign Plan</GlassButton></div>
          <p className="text-xs text-[#86868B]">Marketing and enquiry-management services. Property transactions, brokerage and legal due diligence remain with the appointed property professionals.</p>
        </motion.div>
        <div className="lg:col-span-6 space-y-4">
          <GlassImageFrame><div className="aspect-[5/4] overflow-hidden bg-[#F3F5F2]"><ResilientImage src="/src/assets/images/corporate_architecture_hero_1795331973186.jpg" alt="Contemporary premium commercial architecture with glass facade" loading="eager" className="h-full w-full" imageClassName="h-full w-full object-cover" fallbackTitle="AKYIN Realty · Property Marketing" /></div></GlassImageFrame>
          <div className="grid grid-cols-2 gap-3"><div className="rounded-2xl border border-[#E8E8ED] bg-white p-4"><Building2 className="w-5 h-5 text-emerald-800 mb-2" /><p className="text-sm font-semibold">Residential &amp; Commercial</p><p className="text-xs text-[#86868B] mt-1">Multiple property segments</p></div><div className="rounded-2xl border border-[#E8E8ED] bg-white p-4"><PhoneCall className="w-5 h-5 text-emerald-800 mb-2" /><p className="text-sm font-semibold">Enquiry to Follow-up</p><p className="text-xs text-[#86868B] mt-1">Connected campaign workflows</p></div></div>
        </div>
      </div>
    </section>
    <section className="py-16 lg:py-20 bg-white"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"><div className="lg:col-span-5 space-y-4"><p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-800">A specialist growth partner</p><h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">From project awareness to organised sales conversations.</h2><p className="text-sm sm:text-base leading-relaxed text-[#6E6E73]">Real estate buyers compare locations, budgets, amenities and timelines. Your marketing should help your team understand what each prospect is looking for — not just collect a phone number.</p></div><div className="lg:col-span-7"><GlassImageFrame><div className="aspect-[16/9] overflow-hidden bg-[#F4F4F2]"><ResilientImage src="/src/assets/images/liquid_glass_ventures_architecture_1795344148939.jpg" alt="Modern architectural glass building and landscaped development" className="w-full h-full" imageClassName="w-full h-full object-cover" fallbackTitle="Property marketing and development" /></div></GlassImageFrame></div></div></section>
    <section id="realty-services" className="py-20 bg-[#F5F5F7] border-y border-[#E8E8ED]"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-9"><div className="max-w-3xl space-y-3"><p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-800">What we do</p><h2 className="font-display text-3xl sm:text-4xl font-bold">A complete property marketing workflow.</h2><p className="text-sm sm:text-base text-[#6E6E73]">Choose individual services or combine them into a campaign shaped around your inventory, locations and sales process.</p></div><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">{SERVICES.map((service, index) => { const Icon = service.icon; return <motion.div key={service.title} initial={reduceMotion ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.035 }}><GlassCard interactive className="h-full p-6 space-y-4"><div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center"><Icon className="w-5 h-5 text-emerald-800" /></div><h3 className="font-display text-lg font-bold">{service.title}</h3><p className="text-sm text-[#6E6E73] leading-relaxed">{service.text}</p><button type="button" onClick={() => jumpToEnquiry(service.title)} className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-900 hover:gap-3 transition-all">Enquire <ArrowRight className="w-4 h-4" /></button></GlassCard></motion.div>; })}</div></div></section>
    <RealtyCampaignPlanner onBuildBrief={(brief) => { setPlannerBrief(brief); setSelectedService('Real Estate Campaign Strategy & Proposal'); document.getElementById('realty-enquiry')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }); }} />
    <section className="py-20 bg-white"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8"><div className="max-w-3xl space-y-3"><p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-800">Who we support</p><h2 className="font-display text-3xl sm:text-4xl font-bold">Built around your property business.</h2></div><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">{AUDIENCES.map(([title, body]) => <div key={title} className="rounded-3xl border border-[#E8E8ED] p-6 bg-[#FAFAFA]"><h3 className="font-semibold">{title}</h3><p className="text-sm text-[#6E6E73] mt-2 leading-relaxed">{body}</p></div>)}</div></div></section>
    <section className="py-20 bg-[#F5F5F7]"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8"><div className="max-w-3xl space-y-3"><p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-800">How it works</p><h2 className="font-display text-3xl sm:text-4xl font-bold">A clear path from campaign to conversation.</h2></div><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">{PROCESS.map(([number, title, body]) => <div key={number} className="rounded-3xl bg-white border border-[#E8E8ED] p-6"><p className="font-mono-num text-sm text-emerald-800 font-bold">{number}</p><h3 className="font-semibold mt-3">{title}</h3><p className="text-sm text-[#6E6E73] mt-2 leading-relaxed">{body}</p></div>)}</div></div></section>
    <section className="py-16 bg-white border-y border-[#E8E8ED]"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-4"><div className="rounded-3xl p-6 bg-[#F5F5F7]"><Search className="w-5 h-5 text-emerald-800" /><h3 className="font-semibold mt-3">Clear targeting</h3><p className="text-sm text-[#6E6E73] mt-2">Focus campaigns by micro-market, property type and intended audience.</p></div><div className="rounded-3xl p-6 bg-[#F5F5F7]"><Sparkles className="w-5 h-5 text-emerald-800" /><h3 className="font-semibold mt-3">Connected tools</h3><p className="text-sm text-[#6E6E73] mt-2">Bring landing pages, campaign creatives, CRM and calling workflows together.</p></div><div className="rounded-3xl p-6 bg-[#F5F5F7]"><CheckCircle2 className="w-5 h-5 text-emerald-800" /><h3 className="font-semibold mt-3">Actionable reporting</h3><p className="text-sm text-[#6E6E73] mt-2">Review enquiry sources, qualification progress and follow-up activity.</p></div></div></section>
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-3"><p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-800">Frequently asked questions</p><h2 className="font-display text-3xl sm:text-4xl font-bold">Clear answers before we begin.</h2></div>
        <div className="divide-y divide-[#E8E8ED] border-y border-[#E8E8ED]">
          <details className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">Does AKYIN Realty sell or broker properties?<span className="text-emerald-800 text-xl transition-transform group-open:rotate-45">+</span></summary><p className="pt-3 pr-8 text-sm leading-relaxed text-[#6E6E73]">AKYIN Realty is positioned as a marketing and enquiry-management division. Property sales, brokerage, legal checks, pricing commitments and transaction execution remain with the appointed developer, broker or authorised property professional.</p></details>
          <details className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">Can you work with our existing in-house sales team?<span className="text-emerald-800 text-xl transition-transform group-open:rotate-45">+</span></summary><p className="pt-3 pr-8 text-sm leading-relaxed text-[#6E6E73]">Yes. Campaign enquiries can be structured for hand-off to your existing team, with agreed qualification fields, response ownership and reporting workflows.</p></details>
          <details className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">Can you promise a fixed number of leads or site visits?<span className="text-emerald-800 text-xl transition-transform group-open:rotate-45">+</span></summary><p className="pt-3 pr-8 text-sm leading-relaxed text-[#6E6E73]">No fixed result is promised. Outcomes depend on market demand, location, inventory, offer, competition, budget, campaign quality and follow-up speed. Targets and reporting measures are agreed during proposal planning.</p></details>
          <details className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">Can we start with one project or one location?<span className="text-emerald-800 text-xl transition-transform group-open:rotate-45">+</span></summary><p className="pt-3 pr-8 text-sm leading-relaxed text-[#6E6E73]">Yes. The initial scope can focus on one development, inventory category or micro-market, then expand when the workflow and reporting are working well.</p></details>
        </div>
      </div>
    </section>
    <section id="realty-enquiry" className="py-20 bg-[#F5F5F7]"><ContactDispatcher sectionId="realty-enquiry-form" defaultCategory="Marketing Services Enquiry" defaultVertical="Akyin Marketing — AKYIN Realty" defaultEnquiryType={selectedService} defaultMessage={plannerBrief} heading="Let's market your next property project." subheading="Tell us about your development, brokerage or property portfolio. Our team will review your requirements and respond with a suitable marketing approach." /></section>
  </div>;
}
