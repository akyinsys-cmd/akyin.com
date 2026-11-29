import { useState, useId } from 'react';
import {
  ArrowRight,
  Building,
  Building2,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  ExternalLink,
  HelpCircle,
  Home,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useMarket } from '../context/MarketContext';
import { IMAGES, OFFICIAL_CONTACT } from '../data/akyinData';
import { submitValidatedLead } from '../services/leadApi';
import {
  buildEmailDispatchUrl,
  buildFormattedEnquiryText,
  buildWhatsAppDispatchUrl,
  EnquiryPayload,
} from '../utils/dispatchEnquiry';
import { sanitizeTextInput } from '../utils/security';
import { EditorialReveal } from './EditorialReveal';
import { GlassButton, GlassImageFrame, GlassPanel } from './liquid-glass';
import { ResilientImage } from './ResilientImage';

export type LeadPersona =
  | 'Buyer / Investor'
  | 'Seller / Landlord'
  | 'Channel Partner / Broker'
  | 'Developer Mandate';

const INDIA_LOCATIONS = [
  'Mumbai (MMR & Suburbs)',
  'Bengaluru (Outer Ring & South)',
  'Delhi NCR (Gurugram & Noida)',
  'Pune (Kharadi, Baner & Hinjawadi)',
  'Hyderabad (HITEC City & Gachibowli)',
  'Chennai (OMR & ECR Corridors)',
  'Other India Metro / Tier-1 Corridor',
];

const UAE_LOCATIONS = [
  'Dubai Marina, JBR & Bluewaters',
  'Downtown Dubai & Business Bay',
  'Palm Jumeirah & Waterfront Estates',
  'Dubai Hills Estate & Arabian Ranches',
  'Creek Harbour & Meydan',
  'Abu Dhabi (Saadiyat & Yas Island)',
  'Sharjah & Northern Emirates Freehold',
];

const PROPERTY_CATEGORIES = [
  'Luxury Apartment / Penthouse',
  'Gated Villa / Townhouse',
  'Off-Plan Investment / Masterplan',
  'Commercial Office / Retail Plaza',
  'Plotted Development / Land Parcel',
];

const INDIA_BUDGETS = [
  '₹45L – ₹1.2Cr (Entry Residential)',
  '₹1.2Cr – ₹2.5Cr (Prime Suburban)',
  '₹2.5Cr – ₹6Cr (Luxury / Gated Villa)',
  '₹6Cr – ₹15Cr+ (High Net-Worth / Commercial)',
];

const UAE_BUDGETS = [
  'AED 850K – AED 1.8M (High Yield Studio / 1BR)',
  'AED 1.8M – AED 4M (Prime 2–3BR Waterfront)',
  'AED 4M – AED 10M (Luxury Villa / Penthouse)',
  'AED 10M – AED 30M+ (Ultra-Prime / Mansions)',
];

const TIMELINE_OPTIONS = [
  'Immediate (Ready to Move / Urgent)',
  '3 to 6 Months (Active Search)',
  'Under Construction / Off-Plan (1–3 Years)',
  'Portfolio Exploration / Market Advisory',
];

export function RealtyPropertyEnquiryForm() {
  const { market, setMarket, isUae, currency } = useMarket();
  const formId = useId();

  // Form state
  const [persona, setPersona] = useState<LeadPersona>('Buyer / Investor');
  const [preferredLocation, setPreferredLocation] = useState<string>(
    isUae ? UAE_LOCATIONS[0] : INDIA_LOCATIONS[0]
  );
  const [propertyCategory, setPropertyCategory] = useState<string>(PROPERTY_CATEGORIES[0]);
  const [budgetBand, setBudgetBand] = useState<string>(
    isUae ? UAE_BUDGETS[1] : INDIA_BUDGETS[1]
  );
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[1]);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [specificRequirements, setSpecificRequirements] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(true);
  const [honeypot, setHoneypot] = useState('');

  // Submission state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);
  const [submittedPayload, setSubmittedPayload] = useState<EnquiryPayload | null>(null);
  const [copiedDossier, setCopiedDossier] = useState(false);

  // Sync default location/budget when market changes
  const handleMarketChange = (newMarket: 'INDIA' | 'UAE') => {
    setMarket(newMarket);
    if (newMarket === 'UAE') {
      setPreferredLocation(UAE_LOCATIONS[0]);
      setBudgetBand(UAE_BUDGETS[1]);
    } else {
      setPreferredLocation(INDIA_LOCATIONS[0]);
      setBudgetBand(INDIA_BUDGETS[1]);
    }
  };

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      errs.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Please provide a valid email address.';
    }
    const cleanPhone = mobileNumber.replace(/\D/g, '');
    if (!cleanPhone || cleanPhone.length < 7 || cleanPhone.length > 15) {
      errs.mobileNumber = 'Please provide a valid phone/WhatsApp number (minimum 7 digits).';
    }
    if (!consentAccepted) {
      errs.consent = 'You must confirm the privacy & telecommunications consent to proceed.';
    }
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    if (honeypot) return;

    setIsSubmitting(true);
    setFormErrors({});

    const sanitizedName = sanitizeTextInput(fullName, 100, false);
    const sanitizedEmail = sanitizeTextInput(email, 160, false);
    const sanitizedPhone = sanitizeTextInput(mobileNumber, 28, false);
    const sanitizedCompany = sanitizeTextInput(companyName || 'Independent Client', 120, false);
    const country = isUae ? 'United Arab Emirates' : 'India';

    const composedMessage = [
      `[AKYIN REALTY PROPERTY ENQUIRY]`,
      `Client Persona: ${persona}`,
      `Target Region: ${country} (${currency})`,
      `Preferred Locality / Emirate: ${preferredLocation}`,
      `Property Category: ${propertyCategory}`,
      `Investment / Price Range: ${budgetBand}`,
      `Acquisition Timeline: ${timeline}`,
      companyName ? `Agency / Organisation: ${sanitizedCompany}` : '',
      specificRequirements
        ? `Specific Criteria: ${sanitizeTextInput(specificRequirements, 1000, true)}`
        : '',
      `Privacy & DND Consent: Confirmed by user in accordance with regional TRAI / TDRA standards.`,
    ]
      .filter(Boolean)
      .join('\n');

    const leadPayload = {
      fullName: sanitizedName,
      businessName: sanitizedCompany,
      mobileNumber: sanitizedPhone,
      email: sanitizedEmail,
      city: preferredLocation,
      country,
      businessCategory: 'Real Estate Growth & Acquisition',
      requiredService: `AKYIN Realty Property Enquiry · ${persona}`,
      monthlyMarketingBudget: budgetBand,
      preferredContactMethod: 'WhatsApp / Advisor Callback',
      message: composedMessage,
      consentAccepted: true,
      honeypot: '',
      source: 'AKYIN Realty Dedicated Enquiry Form',
      campaignSource: 'Website',
    };

    try {
      const res = await submitValidatedLead(leadPayload);
      if (res && res.ok) {
        setSubmittedLeadId(res.leadId);
        setSubmittedPayload({
          category: 'Real Estate Growth & Lead Operations',
          vertical: 'Akyin Marketing — Realty Division',
          enquiryType: `Property Enquiry (${persona})`,
          name: sanitizedName,
          company: sanitizedCompany,
          email: sanitizedEmail,
          phone: sanitizedPhone,
          country,
          city: preferredLocation,
          message: composedMessage,
        });
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to submit enquiry. Please retry.';
      setFormErrors({ submit: msg });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyDossier = async () => {
    if (!submittedPayload) return;
    const text = buildFormattedEnquiryText(submittedPayload);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedDossier(true);
      setTimeout(() => setCopiedDossier(false), 3000);
    } catch {
      // ignore
    }
  };

  const handleReset = () => {
    setSubmittedLeadId(null);
    setSubmittedPayload(null);
    setFullName('');
    setEmail('');
    setMobileNumber('');
    setCompanyName('');
    setSpecificRequirements('');
    setFormErrors({});
  };

  return (
    <section
      id="realty-property-enquiry"
      className="py-20 lg:py-24 bg-[#FFFFFF] border-b border-[#E8E8ED]"
      aria-labelledby={`${formId}-heading`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <EditorialReveal className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
            Dedicated Enquiry Routing · India &amp; UAE
          </p>
          <h2
            id={`${formId}-heading`}
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F]"
          >
            Direct Property &amp; Mandate Enquiry Form.
          </h2>
          <p className="text-base text-[#6E6E73] leading-relaxed">
            Whether you are acquiring a prime residence, allocating portfolio capital, commissioning a project sales mandate, or seeking licensed advisory in India or the UAE, submit your criteria below for authenticated routing.
          </p>
        </EditorialReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Visual Showcase & Operational Assurances */}
          <div className="lg:col-span-5 space-y-6">
            <GlassPanel className="p-6 sm:p-7 bg-[#F5F5F7] border border-[#E8E8ED] space-y-5 rounded-3xl">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  Consultation Standards
                </span>
                <span className="font-mono-num text-xs font-bold text-[#1D1D1F]">
                  {isUae ? '🇦🇪 AED Market' : '🇮🇳 INR Market'}
                </span>
              </div>

              <GlassImageFrame className="rounded-2xl">
                <div className="aspect-[4/3] bg-[#FFFFFF] overflow-hidden">
                  <ResilientImage
                    src={IMAGES.realtyEnquiryDesk}
                    alt="Italian travertine architectural desk with luxury property blueprints and dossiers"
                    loading="lazy"
                    fallbackTitle="Property Mandate Consultation"
                    className="w-full h-full bg-[#FFFFFF]"
                    imageClassName="object-cover"
                  />
                </div>
              </GlassImageFrame>

              <div className="space-y-3">
                <h3 className="font-display text-lg font-bold text-[#1D1D1F]">
                  Direct Agency &amp; Investor Routing
                </h3>
                <p className="text-xs text-[#6E6E73] leading-relaxed">
                  Every enquiry is attributed to a verified source, logged with an immutable identifier, and routed exclusively to certified broker desks or authorized property representatives.
                </p>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-[#E8E8ED]">
                <div className="flex items-start gap-2.5 text-xs text-[#1D1D1F]">
                  <ShieldCheck className="w-4 h-4 text-[#1D1D1F] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>100% Licensed Broker Handover:</strong> Advisors review every shortlist before any in-person viewing or sales discussion.
                  </span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-[#1D1D1F]">
                  <CheckCircle2 className="w-4 h-4 text-[#1D1D1F] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>Authorised Listings Only:</strong> Direct RERA / Trakheesi regulatory alignment. Zero speculative or unverified inventory.
                  </span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-[#1D1D1F]">
                  <Sparkles className="w-4 h-4 text-[#1D1D1F] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>Strict Anti-Spam Governance:</strong> DND hygiene and verified opt-ins prevent unwanted robotic robocalls.
                  </span>
                </div>
              </div>
            </GlassPanel>

            {/* Quick Contact Micro-Card */}
            <div className="p-5 rounded-2xl bg-white border border-[#E8E8ED] flex items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  Direct Founder Desk
                </p>
                <p className="text-xs font-bold text-[#1D1D1F]">
                  {OFFICIAL_CONTACT.contactName} · {OFFICIAL_CONTACT.email}
                </p>
              </div>
              <a
                href={OFFICIAL_CONTACT.whatsappChannelUrl}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-xl bg-[#1D1D1F] text-white text-xs font-semibold flex items-center gap-1.5 hover:bg-black transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Dedicated Interactive Enquiry Form */}
          <div className="lg:col-span-7">
            <GlassPanel className="p-7 sm:p-9 bg-white border border-[#E8E8ED] rounded-3xl shadow-sm">
              <AnimatePresence mode="wait">
                {submittedLeadId && submittedPayload ? (
                  /* Success Feedback State */
                  <motion.div
                    key="success-state"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-[#1D1D1F] text-white flex items-center justify-center">
                        <Check className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                          Enquiry Successfully Recorded
                        </span>
                        <h3 className="font-display text-xl font-bold text-[#1D1D1F]">
                          Thank You, {submittedPayload.name}.
                        </h3>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-[#F5F5F7] border border-[#E8E8ED] p-5 space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#6E6E73]">Reference Dossier ID:</span>
                        <span className="font-mono-num font-bold text-[#1D1D1F]">
                          {submittedLeadId}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#6E6E73]">Market &amp; Location:</span>
                        <span className="font-medium text-[#1D1D1F]">
                          {submittedPayload.city}, {submittedPayload.country}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#6E6E73]">Persona &amp; Property Focus:</span>
                        <span className="font-medium text-[#1D1D1F]">
                          {persona} · {propertyCategory}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#6E6E73]">Budget Allocation:</span>
                        <span className="font-mono-num font-medium text-[#1D1D1F]">
                          {budgetBand}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-[#6E6E73] leading-relaxed">
                      Your property requirements have been securely logged in the AKYIN client management registry. An authenticated advisor will review your criteria and contact you shortly. For immediate priority triage, you may dispatch your pre-formatted brief via WhatsApp or Email below:
                    </p>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={buildWhatsAppDispatchUrl(submittedPayload)}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2.5 rounded-xl bg-[#1D1D1F] text-white text-xs font-semibold flex items-center gap-2 hover:bg-black transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </a>
                      <a
                        href={buildEmailDispatchUrl(submittedPayload)}
                        className="px-4 py-2.5 rounded-xl bg-[#F5F5F7] border border-[#E8E8ED] text-[#1D1D1F] text-xs font-semibold flex items-center gap-2 hover:bg-[#E8E8ED] transition-colors"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Open Email Draft</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyDossier}
                        className="px-4 py-2.5 rounded-xl bg-[#F5F5F7] border border-[#E8E8ED] text-[#1D1D1F] text-xs font-semibold flex items-center gap-2 hover:bg-[#E8E8ED] transition-colors cursor-pointer"
                      >
                        {copiedDossier ? (
                          <>
                            <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                            <span>Copied to Clipboard</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" aria-hidden="true" />
                            <span>Copy Dossier Text</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="pt-4 border-t border-[#E8E8ED]">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="text-xs font-semibold text-[#6E6E73] hover:text-[#1D1D1F] underline underline-offset-4 cursor-pointer"
                      >
                        Submit another property enquiry or mandate
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  /* Interactive Form Input */
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Persona Selector Tabs */}
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                        1. Your Property Role / Intent
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {(
                          [
                            'Buyer / Investor',
                            'Seller / Landlord',
                            'Channel Partner / Broker',
                            'Developer Mandate',
                          ] as LeadPersona[]
                        ).map((p) => {
                          const isSelected = persona === p;
                          return (
                            <button
                              key={p}
                              type="button"
                              onClick={() => setPersona(p)}
                              className={`py-2 px-2.5 text-xs font-semibold rounded-xl border text-center transition-all cursor-pointer whitespace-nowrap truncate ${
                                isSelected
                                  ? 'bg-[#1D1D1F] text-white border-[#1D1D1F] shadow-xs'
                                  : 'bg-[#F5F5F7] text-[#6E6E73] border-[#E8E8ED] hover:text-[#1D1D1F] hover:bg-white'
                              }`}
                            >
                              {p}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Regional Market Toggle (India vs UAE) */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                          2. Target Regional Jurisdiction &amp; Currency
                        </label>
                        <span className="text-[11px] font-mono-num text-[#6E6E73]">
                          Active: {isUae ? 'AED (Emirates)' : 'INR ₹ (India)'}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-[#F5F5F7] border border-[#E8E8ED]">
                        <button
                          type="button"
                          onClick={() => handleMarketChange('INDIA')}
                          className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                            !isUae
                              ? 'bg-[#1D1D1F] text-white shadow-xs'
                              : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                          }`}
                        >
                          <span>🇮🇳 India · INR (₹)</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMarketChange('UAE')}
                          className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                            isUae
                              ? 'bg-[#1D1D1F] text-white shadow-xs'
                              : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                          }`}
                        >
                          <span>🇦🇪 UAE · AED</span>
                        </button>
                      </div>
                    </div>

                    {/* Location & Property Category in 2-Columns */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor={`${formId}-location`}
                          className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]"
                        >
                          {isUae ? 'Preferred Emirate / Community' : 'Preferred City / Micro-Market'}
                        </label>
                        <select
                          id={`${formId}-location`}
                          value={preferredLocation}
                          onChange={(e) => setPreferredLocation(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E8ED] bg-[#F5F5F7] text-xs font-medium text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F] focus:bg-white"
                        >
                          {(isUae ? UAE_LOCATIONS : INDIA_LOCATIONS).map((loc) => (
                            <option key={loc} value={loc}>
                              {loc}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor={`${formId}-category`}
                          className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]"
                        >
                          Property Asset Class
                        </label>
                        <select
                          id={`${formId}-category`}
                          value={propertyCategory}
                          onChange={(e) => setPropertyCategory(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E8ED] bg-[#F5F5F7] text-xs font-medium text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F] focus:bg-white"
                        >
                          {PROPERTY_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Budget Band & Timeline in 2-Columns */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor={`${formId}-budget`}
                          className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]"
                        >
                          Investment / Ticket Size ({currency})
                        </label>
                        <select
                          id={`${formId}-budget`}
                          value={budgetBand}
                          onChange={(e) => setBudgetBand(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E8ED] bg-[#F5F5F7] text-xs font-medium text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F] focus:bg-white"
                        >
                          {(isUae ? UAE_BUDGETS : INDIA_BUDGETS).map((b) => (
                            <option key={b} value={b}>
                              {b}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor={`${formId}-timeline`}
                          className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]"
                        >
                          Anticipated Timeline
                        </label>
                        <select
                          id={`${formId}-timeline`}
                          value={timeline}
                          onChange={(e) => setTimeline(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E8ED] bg-[#F5F5F7] text-xs font-medium text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F] focus:bg-white"
                        >
                          {TIMELINE_OPTIONS.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Contact Details Grid */}
                    <div className="pt-2 border-t border-[#E8E8ED] space-y-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                        3. Verified Contact Information
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label
                            htmlFor={`${formId}-fullname`}
                            className="block text-xs font-semibold text-[#1D1D1F]"
                          >
                            Full Name *
                          </label>
                          <input
                            id={`${formId}-fullname`}
                            type="text"
                            required
                            placeholder="e.g. Rahul Sharma or Tariq Al-Nuaimi"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F] bg-[#F5F5F7] focus:bg-white ${
                              formErrors.fullName ? 'border-red-500' : 'border-[#E8E8ED]'
                            }`}
                          />
                          {formErrors.fullName && (
                            <p className="text-[11px] text-red-600">{formErrors.fullName}</p>
                          )}
                        </div>

                        <div className="space-y-1">
                          <label
                            htmlFor={`${formId}-email`}
                            className="block text-xs font-semibold text-[#1D1D1F]"
                          >
                            Corporate / Personal Email *
                          </label>
                          <input
                            id={`${formId}-email`}
                            type="email"
                            required
                            placeholder="e.g. client@domain.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F] bg-[#F5F5F7] focus:bg-white ${
                              formErrors.email ? 'border-red-500' : 'border-[#E8E8ED]'
                            }`}
                          />
                          {formErrors.email && (
                            <p className="text-[11px] text-red-600">{formErrors.email}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label
                            htmlFor={`${formId}-phone`}
                            className="block text-xs font-semibold text-[#1D1D1F]"
                          >
                            Mobile / WhatsApp (with country code) *
                          </label>
                          <input
                            id={`${formId}-phone`}
                            type="tel"
                            required
                            placeholder={isUae ? '+971 50 123 4567' : '+91 98765 43210'}
                            value={mobileNumber}
                            onChange={(e) => setMobileNumber(e.target.value)}
                            className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F] bg-[#F5F5F7] focus:bg-white ${
                              formErrors.mobileNumber ? 'border-red-500' : 'border-[#E8E8ED]'
                            }`}
                          />
                          {formErrors.mobileNumber && (
                            <p className="text-[11px] text-red-600">{formErrors.mobileNumber}</p>
                          )}
                        </div>

                        <div className="space-y-1">
                          <label
                            htmlFor={`${formId}-company`}
                            className="block text-xs font-semibold text-[#1D1D1F]"
                          >
                            Agency, Developer or Firm (Optional)
                          </label>
                          <input
                            id={`${formId}-company`}
                            type="text"
                            placeholder="e.g. Apex Realty or Private Investor"
                            value={companyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E8ED] bg-[#F5F5F7] focus:bg-white text-xs text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F]"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label
                          htmlFor={`${formId}-requirements`}
                          className="block text-xs font-semibold text-[#1D1D1F]"
                        >
                          Specific Requirements or Property Notes
                        </label>
                        <textarea
                          id={`${formId}-requirements`}
                          rows={3}
                          placeholder="e.g. Seeking high-floor 3BHK with sea view; or developer seeking channel partner lead generation mandate in Whitefield..."
                          value={specificRequirements}
                          onChange={(e) => setSpecificRequirements(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8E8ED] bg-[#F5F5F7] focus:bg-white text-xs text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F] resize-none"
                        />
                      </div>
                    </div>

                    {/* Honeypot field (hidden from users) */}
                    <div className="hidden" aria-hidden="true">
                      <input
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>

                    {/* Consent Checkbox */}
                    <div className="space-y-1">
                      <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#6E6E73] select-none">
                        <input
                          type="checkbox"
                          checked={consentAccepted}
                          onChange={(e) => setConsentAccepted(e.target.checked)}
                          className="mt-0.5 rounded border-[#E8E8ED] text-[#1D1D1F] focus:ring-[#1D1D1F]"
                        />
                        <span>
                          I confirm explicit consent for authenticated advisory consultation and property matching in compliance with regional TRAI (DLT) and TDRA telecommunication regulations. No automated cold-calling or unconsented spam.
                        </span>
                      </label>
                      {formErrors.consent && (
                        <p className="text-[11px] text-red-600">{formErrors.consent}</p>
                      )}
                    </div>

                    {formErrors.submit && (
                      <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                        {formErrors.submit}
                      </div>
                    )}

                    {/* Action Button */}
                    <div className="pt-2">
                      <GlassButton
                        type="submit"
                        variant="primary"
                        size="lg"
                        className="w-full justify-center"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <span>Authenticating &amp; Recording...</span>
                        ) : (
                          <>
                            <span>Submit Property Enquiry ({currency})</span>
                            <ArrowRight className="w-4 h-4 ml-1" aria-hidden="true" />
                          </>
                        )}
                      </GlassButton>
                    </div>
                  </form>
                )}
              </AnimatePresence>
            </GlassPanel>
          </div>
        </div>
      </div>
    </section>
  );
}
