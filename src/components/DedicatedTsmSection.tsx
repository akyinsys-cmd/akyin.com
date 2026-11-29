import React, { useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Mail,
  MessageCircle,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { OFFICIAL_CONTACT, TSM_SERVICE_SPEC } from '../data/akyinData';
import { submitValidatedLead } from '../services/leadApi';
import { useMarket } from '../context/MarketContext';
import { EditorialReveal } from './EditorialReveal';
import { GlassButton, GlassPanel } from './liquid-glass';

interface DedicatedTsmSectionProps {
  sectionId?: string;
  backgroundClass?: string;
  compact?: boolean;
  defaultOpenForm?: boolean;
}

export function DedicatedTsmSection({
  sectionId = 'dedicated-tsm',
  backgroundClass = 'bg-[#FFFFFF]',
  compact = false,
  defaultOpenForm = false,
}: DedicatedTsmSectionProps) {
  const { isUae } = useMarket();
  const [formOpen, setFormOpen] = useState(defaultOpenForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);

  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [industry, setIndustry] = useState('');
  const [country, setCountry] = useState(isUae ? 'United Arab Emirates' : 'India');
  const [city, setCity] = useState('');
  const [businessSize, setBusinessSize] = useState('Growing SME (10–50 Team)');
  const [tsmRequirement, setTsmRequirement] = useState('Full-Scope Territory Coordination & Lead Follow-Up');
  const [responsibilities, setResponsibilities] = useState('');
  const [duration, setDuration] = useState('6 Months');
  const [optionalBudget, setOptionalBudget] = useState('To be proposed after scope review');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const handleOpenProposalForm = () => {
    setFormOpen(true);
    window.requestAnimationFrame(() => {
      document.getElementById(`${sectionId}-form`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    if (!fullName.trim() || !businessName.trim() || !industry.trim() || !city.trim()) {
      setSubmitError('Please fill in your name, business name, industry, and city/market.');
      return;
    }
    if (!mobileNumber.trim() || !email.trim()) {
      setSubmitError('Please provide your mobile number and corporate email so we can share the custom offer.');
      return;
    }
    if (!responsibilities.trim() || responsibilities.trim().length < 8) {
      setSubmitError('Please briefly describe the responsibilities expected from your Dedicated TSM.');
      return;
    }
    if (!consentAccepted) {
      setSubmitError('Please confirm consent so AKYIN Ventures can contact you with your custom TSM proposal.');
      return;
    }

    setSubmitting(true);
    try {
      const compiledMessage = [
        `Custom TSM Proposal Request`,
        `Industry: ${industry.trim()}`,
        `Business Size: ${businessSize}`,
        `TSM Requirement: ${tsmRequirement}`,
        `Expected Responsibilities: ${responsibilities.trim()}`,
        `Preferred Engagement Duration: ${duration}`,
        `Optional Budget Range: ${optionalBudget || 'Open to proposal'}`,
      ].join('\n');

      const result = await submitValidatedLead({
        fullName: fullName.trim(),
        businessName: businessName.trim(),
        mobileNumber: mobileNumber.trim(),
        email: email.trim(),
        city: city.trim(),
        country: country.trim() || 'India',
        businessCategory: industry.trim(),
        requiredService: 'Dedicated TSM Proposal (Custom Territory Sales Manager)',
        monthlyMarketingBudget: optionalBudget || 'Custom TSM Proposal',
        preferredContactMethod: 'Phone / Email',
        message: compiledMessage,
        consentAccepted: true,
        honeypot,
        source: 'Dedicated TSM Proposal Form',
        campaignSource: 'Dedicated TSM Service',
      });

      setSubmittedLeadId(result.leadId);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to submit your TSM proposal request. Please review details and retry.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id={sectionId}
      aria-label={TSM_SERVICE_SPEC.sectionTitle}
      className={`py-20 lg:py-24 border-t border-[#E8E8ED] ${backgroundClass}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Two-Column Architecture */}
        <EditorialReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                {TSM_SERVICE_SPEC.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] leading-[1.08] text-[#1D1D1F] text-balance">
                {TSM_SERVICE_SPEC.headline}
              </h2>
              <p className="text-base sm:text-lg text-[#3A3A3F] leading-relaxed max-w-2xl">
                {TSM_SERVICE_SPEC.description}
              </p>

              {/* Responsibilities List */}
              {!compact && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                  {TSM_SERVICE_SPEC.responsibilities.map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl bg-[#F5F5F7] border border-[#E8E8ED] p-4 flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#1D1D1F] shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-xs sm:text-sm text-[#1D1D1F] leading-relaxed">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Scope & Written Quotation Caveat */}
              <div className="rounded-2xl bg-[#F5F5F7] border border-[#E8E8ED] p-4 flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-[#1D1D1F] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-xs text-[#6E6E73] leading-relaxed">
                  {TSM_SERVICE_SPEC.caveatNote}
                </p>
              </div>
            </div>

            {/* Pricing Tailored to Your Business Card */}
            <div className="lg:col-span-5">
              <GlassPanel className="rounded-3xl p-7 sm:p-8 bg-[#F5F5F7]/90 border border-[#E8E8ED] space-y-6">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#FFFFFF] border border-[#E8E8ED] flex items-center justify-center text-[#1D1D1F]">
                    <UserCheck className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                    {TSM_SERVICE_SPEC.sectionTitle}
                  </p>
                  <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#1D1D1F]">
                    {TSM_SERVICE_SPEC.pricingHeading}
                  </h3>
                  <p className="text-sm text-[#6E6E73] leading-relaxed">
                    {TSM_SERVICE_SPEC.pricingDescription}
                  </p>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-[#E8E8ED] text-xs text-[#1D1D1F]">
                  <div className="flex items-center gap-2">
                    <Briefcase className="w-3.5 h-3.5 text-[#6E6E73] shrink-0" aria-hidden="true" />
                    <span>Tailored by industry, market region, and territory coverage</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ClipboardCheck className="w-3.5 h-3.5 text-[#6E6E73] shrink-0" aria-hidden="true" />
                    <span>Written quotation &amp; role scope approved prior to kickoff</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <GlassButton
                    variant="primary"
                    size="lg"
                    className="w-full"
                    onClick={handleOpenProposalForm}
                  >
                    <span>{TSM_SERVICE_SPEC.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </GlassButton>

                  <div className="flex items-center justify-between gap-3 text-xs text-[#6E6E73] pt-1">
                    <a
                      href={`mailto:${OFFICIAL_CONTACT.email}?subject=Dedicated%20TSM%20Proposal%20Request`}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#1D1D1F] hover:underline"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{OFFICIAL_CONTACT.email}</span>
                    </a>
                    <a
                      href={OFFICIAL_CONTACT.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#1D1D1F] hover:underline"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{OFFICIAL_CONTACT.whatsappLabel}</span>
                    </a>
                  </div>
                </div>
              </GlassPanel>
            </div>
          </div>
        </EditorialReveal>

        {/* Interactive 10-Field Custom TSM Proposal Form */}
        {formOpen && (
          <div id={`${sectionId}-form`} className="pt-4">
            <GlassPanel className="rounded-3xl p-7 sm:p-10 bg-[#F5F5F7] border border-[#E8E8ED]">
              {submittedLeadId ? (
                <div className="py-8 text-center max-w-xl mx-auto space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#1D1D1F] text-[#FFFFFF] flex items-center justify-center mx-auto">
                    <FileCheck2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#1D1D1F]">
                    Custom TSM Proposal Request Logged
                  </h3>
                  <p className="text-sm text-[#6E6E73] leading-relaxed">
                    Reference ID <span className="font-mono-num font-bold text-[#1D1D1F]">{submittedLeadId}</span>. Our commercial operations desk will review your industry, territory requirements, and responsibilities scope to prepare your tailored proposal.
                  </p>
                  <GlassButton
                    variant="glass"
                    size="sm"
                    onClick={() => {
                      setSubmittedLeadId(null);
                      setResponsibilitesReset();
                    }}
                  >
                    Submit Another Request
                  </GlassButton>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#E8E8ED]">
                    <div className="space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                        Custom TSM Proposal Builder
                      </p>
                      <h3 className="font-display text-2xl font-bold text-[#1D1D1F]">
                        Configure Your Dedicated Territory Sales Manager Brief
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFormOpen(false)}
                      className="text-xs font-semibold text-[#6E6E73] hover:text-[#1D1D1F] cursor-pointer self-start sm:self-auto"
                    >
                      Minimize Form
                    </button>
                  </div>

                  {/* Honeypot field hidden from human users */}
                  <input
                    type="text"
                    name="company_ref_code"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    <label className="space-y-1.5 text-xs font-semibold text-[#1D1D1F]">
                      <span>1. Your Full Name *</span>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Rajesh Verma"
                        className="w-full px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#E8E8ED] text-sm font-normal text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F]"
                      />
                    </label>

                    <label className="space-y-1.5 text-xs font-semibold text-[#1D1D1F]">
                      <span>2. Business Name *</span>
                      <input
                        type="text"
                        required
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="e.g. Apex Motors / Horizon Trading"
                        className="w-full px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#E8E8ED] text-sm font-normal text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F]"
                      />
                    </label>

                    <label className="space-y-1.5 text-xs font-semibold text-[#1D1D1F]">
                      <span>3. Industry *</span>
                      <input
                        type="text"
                        required
                        value={industry}
                        onChange={(e) => setIndustry(e.target.value)}
                        placeholder="e.g. Automotive, Real Estate, B2B Trade"
                        className="w-full px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#E8E8ED] text-sm font-normal text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F]"
                      />
                    </label>

                    <label className="space-y-1.5 text-xs font-semibold text-[#1D1D1F]">
                      <span>4. Country *</span>
                      <select
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#E8E8ED] text-sm font-normal text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F]"
                      >
                        <option value="India">India</option>
                        <option value="United Arab Emirates">United Arab Emirates</option>
                        <option value="Singapore">Singapore</option>
                        <option value="International / Multi-Region">International / Multi-Region</option>
                      </select>
                    </label>

                    <label className="space-y-1.5 text-xs font-semibold text-[#1D1D1F]">
                      <span>5. City / Target Market *</span>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g. Hyderabad, Mumbai, Dubai"
                        className="w-full px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#E8E8ED] text-sm font-normal text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F]"
                      />
                    </label>

                    <label className="space-y-1.5 text-xs font-semibold text-[#1D1D1F]">
                      <span>6. Business Size</span>
                      <select
                        value={businessSize}
                        onChange={(e) => setBusinessSize(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#E8E8ED] text-sm font-normal text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F]"
                      >
                        <option value="Founder-Led / Early Stage (1–10 Team)">Founder-Led / Early Stage (1–10 Team)</option>
                        <option value="Growing SME (10–50 Team)">Growing SME (10–50 Team)</option>
                        <option value="Multi-Branch Enterprise (50+ Team)">Multi-Branch Enterprise (50+ Team)</option>
                      </select>
                    </label>

                    <label className="space-y-1.5 text-xs font-semibold text-[#1D1D1F]">
                      <span>7. TSM Requirement</span>
                      <select
                        value={tsmRequirement}
                        onChange={(e) => setTsmRequirement(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#E8E8ED] text-sm font-normal text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F]"
                      >
                        <option value="Full-Scope Territory Coordination & Lead Follow-Up">
                          Full-Scope Territory Coordination &amp; Lead Follow-Up
                        </option>
                        <option value="Dealer / Channel Partner Coordination">
                          Dealer / Channel Partner Coordination
                        </option>
                        <option value="B2B / Institutional Outreach & Sales Discipline">
                          B2B / Institutional Outreach &amp; Sales Discipline
                        </option>
                        <option value="Real Estate / Automotive Showroom Coordination">
                          Real Estate / Automotive Showroom Coordination
                        </option>
                      </select>
                    </label>

                    <label className="space-y-1.5 text-xs font-semibold text-[#1D1D1F]">
                      <span>8. Preferred Engagement Duration</span>
                      <select
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#E8E8ED] text-sm font-normal text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F]"
                      >
                        <option value="3 Months Pilot">3 Months Pilot</option>
                        <option value="6 Months">6 Months</option>
                        <option value="12 Months Retainer">12 Months Retainer</option>
                        <option value="Project-Based Scope">Project-Based Scope</option>
                      </select>
                    </label>

                    <label className="space-y-1.5 text-xs font-semibold text-[#1D1D1F]">
                      <span>9. Optional Budget Range</span>
                      <input
                        type="text"
                        value={optionalBudget}
                        onChange={(e) => setOptionalBudget(e.target.value)}
                        placeholder={isUae ? 'e.g. AED 5,000–10,000 / mo (Optional)' : 'e.g. ₹40,000–₹80,000 / mo (Optional)'}
                        className="w-full px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#E8E8ED] text-sm font-normal text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F]"
                      />
                    </label>

                    <label className="space-y-1.5 text-xs font-semibold text-[#1D1D1F]">
                      <span>10a. Phone / WhatsApp Number *</span>
                      <input
                        type="tel"
                        required
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        placeholder="+91 98XXXXXXXX"
                        className="w-full px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#E8E8ED] text-sm font-normal text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F]"
                      />
                    </label>

                    <label className="space-y-1.5 text-xs font-semibold text-[#1D1D1F]">
                      <span>10b. Corporate Email *</span>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#E8E8ED] text-sm font-normal text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F]"
                      />
                    </label>
                  </div>

                  <label className="block space-y-1.5 text-xs font-semibold text-[#1D1D1F]">
                    <span>Responsibilities Expected From Your Dedicated TSM *</span>
                    <textarea
                      rows={3}
                      required
                      value={responsibilities}
                      onChange={(e) => setResponsibilities(e.target.value)}
                      placeholder="Outline key sales coordination, territory follow-up, dealer/client communication, or reporting responsibilities required..."
                      className="w-full px-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#E8E8ED] text-sm font-normal text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F]"
                    />
                  </label>

                  <label className="flex items-start gap-2.5 text-xs text-[#6E6E73] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consentAccepted}
                      onChange={(e) => setConsentAccepted(e.target.checked)}
                      className="mt-0.5 rounded border-[#D1D1D6] accent-[#1D1D1F]"
                    />
                    <span>
                      I authorize AKYIN Ventures to review these requirements and prepare a written custom TSM proposal via email or phone/WhatsApp.
                    </span>
                  </label>

                  {submitError && (
                    <p className="text-xs font-semibold text-[#1D1D1F] bg-[#FFFFFF] border border-[#1D1D1F]/25 rounded-xl px-4 py-3">
                      {submitError}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-[#6E6E73]">
                      No automatic obligation — scope &amp; pricing are confirmed in writing before engagement.
                    </p>
                    <GlassButton type="submit" variant="primary" size="lg" disabled={submitting}>
                      <span>{submitting ? 'Submitting Proposal Request...' : 'Request Custom TSM Proposal'}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </GlassButton>
                  </div>
                </form>
              )}
            </GlassPanel>
          </div>
        )}
      </div>
    </section>
  );

  function setResponsibilitesReset() {
    setResponsibilities('');
  }
}
