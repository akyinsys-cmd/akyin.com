import React, { useState } from 'react';
import {
  ArrowRight,
  Building2,
  FileCheck2,
  Globe2,
  Handshake,
  Mail,
  MessageCircle,
  Plus,
} from 'lucide-react';
import {
  AKYIN_PARTNERS,
  AppRoute,
  OFFICIAL_CONTACT,
} from '../data/akyinData';
import { submitValidatedLead } from '../services/leadApi';
import { useMarket } from '../context/MarketContext';
import { EditorialReveal } from '../components/EditorialReveal';
import { GlassButton, GlassCard, GlassPanel } from '../components/liquid-glass';

interface PartnersPageProps {
  onNavigate?: (route: AppRoute) => void;
}

export function PartnersPage({ onNavigate }: PartnersPageProps) {
  const { isUae } = useMarket();
  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [industry, setIndustry] = useState('');
  const [country, setCountry] = useState(isUae ? 'United Arab Emirates' : 'India');
  const [city, setCity] = useState('');
  const [website, setWebsite] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [partnershipInterest, setPartnershipInterest] = useState('Commercial / Marketing Partnership');
  const [message, setMessage] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);

  const safeNavigate = (route: AppRoute) => {
    if (onNavigate) {
      onNavigate(route);
      return;
    }
    window.history.pushState({}, '', route);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    if (!fullName.trim() || !businessName.trim() || !city.trim() || !mobileNumber.trim() || !email.trim()) {
      setSubmitError('Please provide your name, business name, city, phone/WhatsApp, and corporate email.');
      return;
    }
    if (!message.trim() || message.trim().length < 8) {
      setSubmitError('Please write a brief note describing your collaboration or partnership interest.');
      return;
    }
    if (!consentAccepted) {
      setSubmitError('Please confirm consent so AKYIN Ventures can contact you regarding your partnership enquiry.');
      return;
    }

    setSubmitting(true);
    try {
      const compiled = [
        `AKYIN Partners Enquiry (${partnershipInterest})`,
        industry.trim() ? `Industry / Sector: ${industry.trim()}` : '',
        `Details: ${message.trim()}`,
      ]
        .filter(Boolean)
        .join('\n');

      const result = await submitValidatedLead({
        fullName: fullName.trim(),
        businessName: businessName.trim(),
        mobileNumber: mobileNumber.trim(),
        email: email.trim(),
        website: website.trim(),
        city: city.trim(),
        country: country.trim() || 'India',
        businessCategory: industry.trim() || 'Partner Enquiry',
        requiredService: 'Become an AKYIN Partner',
        monthlyMarketingBudget: partnershipInterest,
        preferredContactMethod: 'Email / WhatsApp',
        message: compiled,
        consentAccepted: true,
        honeypot,
        source: 'Partners Page Form',
        campaignSource: 'Become a Partner',
      });

      setSubmittedLeadId(result.leadId);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to submit partnership enquiry. Please verify details and retry.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F5F5F7] text-[#1D1D1F] min-h-screen">
      {/* 1. Partners Hero */}
      <section className="surface-silver-gradient pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-[#E8E8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
              AKYIN Partners · Corporate Network
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.03em] leading-[1.06] text-[#1D1D1F] text-balance">
              Our Network Continues to Grow.
            </h1>
            <p className="text-base sm:text-lg text-[#3A3A3F] leading-relaxed max-w-2xl">
              AKYIN works with businesses across different industries and markets. Our partner network continues to expand.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <GlassButton
                variant="primary"
                size="lg"
                onClick={() => {
                  document.getElementById('become-a-partner')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  });
                }}
              >
                <span>Become a Partner</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </GlassButton>
              <GlassButton
                variant="glass"
                size="lg"
                onClick={() => safeNavigate('/ventures')}
              >
                <span>View AKYIN Ventures</span>
              </GlassButton>
            </div>
          </div>

          <div className="lg:col-span-4">
            <GlassPanel className="rounded-3xl p-7 bg-[#FFFFFF] border border-[#E8E8ED] space-y-4">
              <div className="w-10 h-10 rounded-2xl bg-[#F5F5F7] border border-[#E8E8ED] flex items-center justify-center text-[#1D1D1F]">
                <Handshake className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-lg font-bold text-[#1D1D1F]">
                Verified Commercial Collaborations
              </h2>
              <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                Every partner listed below reflects a verified commercial relationship across retail, trading, hospitality, automotive, real estate, and cross-border markets.
              </p>
            </GlassPanel>
          </div>
        </div>
      </section>

      {/* 2. Verified Partner Directory Grid */}
      <section className="py-20 bg-[#FFFFFF] border-b border-[#E8E8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <EditorialReveal>
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                Verified Partner Directory
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1D1D1F]">
                Trusted Commercial Partners Across Markets.
              </h2>
            </div>
          </EditorialReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {AKYIN_PARTNERS.map((partner) => (
              <EditorialReveal key={partner.id}>
                <GlassCard className="h-full p-7 bg-[#F5F5F7]/75 border border-[#E8E8ED] flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      {partner.logo ? (
                        <div className="w-14 h-14 rounded-2xl bg-[#FFFFFF] border border-[#E8E8ED] p-2 flex items-center justify-center overflow-hidden">
                          <img
                            src={partner.logo}
                            alt={partner.logoAlt || partner.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      ) : (
                        <div className="w-14 h-14 rounded-2xl bg-[#FFFFFF] border border-[#E8E8ED] flex items-center justify-center font-display text-lg font-bold text-[#1D1D1F] tracking-tight">
                          {partner.monogram}
                        </div>
                      )}

                      <span className="text-[11px] font-medium text-[#6E6E73]">
                        {partner.country ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-[#1D1D1F]">
                            <Globe2 className="w-3 h-3" aria-hidden="true" />
                            <span>{partner.country}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1">
                            <Building2 className="w-3 h-3" aria-hidden="true" />
                            <span>{partner.relationshipLabel}</span>
                          </span>
                        )}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h3 className="font-display text-2xl font-bold text-[#1D1D1F] tracking-tight">
                        {partner.name}
                      </h3>
                      <p className="text-xs text-[#6E6E73]">{partner.relationshipLabel}</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E8E8ED]">
                    {partner.internalRoute ? (
                      <button
                        type="button"
                        onClick={() => safeNavigate(partner.internalRoute!)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D1D1F] hover:underline cursor-pointer"
                      >
                        <span>{partner.ctaLabel || 'View Profile'}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    ) : (
                      <span className="text-xs text-[#6E6E73]">Verified AKYIN Partner</span>
                    )}
                  </div>
                </GlassCard>
              </EditorialReveal>
            ))}

            {/* Closing "And many more" card */}
            <EditorialReveal>
              <GlassCard className="h-full p-7 bg-[#1D1D1F] text-[#FFFFFF] border border-[#1D1D1F] flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#FFFFFF]/10 border border-[#FFFFFF]/20 flex items-center justify-center">
                    <Plus className="w-6 h-6 text-[#FFFFFF]" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-2xl font-bold text-[#FFFFFF]">
                      And many more
                    </h3>
                    <p className="text-xs sm:text-sm text-[#D1D1D6] leading-relaxed">
                      Our network continues to grow across India, the UAE, and international markets.
                    </p>
                  </div>
                </div>
                <div className="pt-4 border-t border-[#FFFFFF]/15">
                  <button
                    type="button"
                    onClick={() => {
                      document.getElementById('become-a-partner')?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start',
                      });
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFFFFF] hover:underline cursor-pointer"
                  >
                    <span>Discuss a Partnership</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </GlassCard>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* 3. Become a Partner Enquiry Form */}
      <section
        id="become-a-partner"
        aria-label="Become an AKYIN Partner"
        className="py-20 lg:py-24 bg-[#F5F5F7]"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <GlassPanel className="rounded-3xl p-7 sm:p-10 bg-[#FFFFFF] border border-[#E8E8ED] space-y-6">
            <div className="space-y-2 border-b border-[#E8E8ED] pb-5">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                Partner Collaboration Desk
              </p>
              <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-[#1D1D1F]">
                Become an AKYIN Partner.
              </h2>
              <p className="text-sm text-[#6E6E73] leading-relaxed">
                Explore strategic collaboration across retail, B2B supply, dealership growth, real estate channels, or regional market operations.
              </p>
            </div>

            {submittedLeadId ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#1D1D1F] text-[#FFFFFF] flex items-center justify-center mx-auto">
                  <FileCheck2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#1D1D1F]">
                  Partner Enquiry Received
                </h3>
                <p className="text-sm text-[#6E6E73] max-w-md mx-auto">
                  Reference ID <span className="font-mono-num font-bold text-[#1D1D1F]">{submittedLeadId}</span>. Our partner desk will review your organization details and respond shortly.
                </p>
                <GlassButton
                  variant="glass"
                  size="sm"
                  onClick={() => {
                    setSubmittedLeadId(null);
                    setMessage('');
                  }}
                >
                  Submit Another Partner Enquiry
                </GlassButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <input
                  type="text"
                  name="partner_ref"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="space-y-1.5 text-xs font-semibold text-[#1D1D1F]">
                    <span>Full Name *</span>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F5F7] border border-[#E8E8ED] text-sm font-normal text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F]"
                    />
                  </label>

                  <label className="space-y-1.5 text-xs font-semibold text-[#1D1D1F]">
                    <span>Company / Brand Name *</span>
                    <input
                      type="text"
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Registered company or trading name"
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F5F7] border border-[#E8E8ED] text-sm font-normal text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F]"
                    />
                  </label>

                  <label className="space-y-1.5 text-xs font-semibold text-[#1D1D1F]">
                    <span>Industry / Sector</span>
                    <input
                      type="text"
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                      placeholder="e.g. Retail, Real Estate, B2B Trade, Automotive"
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F5F7] border border-[#E8E8ED] text-sm font-normal text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F]"
                    />
                  </label>

                  <label className="space-y-1.5 text-xs font-semibold text-[#1D1D1F]">
                    <span>Partnership Focus</span>
                    <select
                      value={partnershipInterest}
                      onChange={(e) => setPartnershipInterest(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F5F7] border border-[#E8E8ED] text-sm font-normal text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F]"
                    >
                      <option value="Commercial / Marketing Partnership">Commercial / Marketing Partnership</option>
                      <option value="Channel / Distribution Alliance">Channel / Distribution Alliance</option>
                      <option value="B2B Supply / Kartigo Onboarding">B2B Supply / Kartigo Onboarding</option>
                      <option value="Dedicated Growth & Territory Support">Dedicated Growth &amp; Territory Support</option>
                    </select>
                  </label>

                  <label className="space-y-1.5 text-xs font-semibold text-[#1D1D1F]">
                    <span>Country *</span>
                    <select
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F5F7] border border-[#E8E8ED] text-sm font-normal text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F]"
                    >
                      <option value="India">India</option>
                      <option value="United Arab Emirates">United Arab Emirates</option>
                      <option value="Singapore">Singapore</option>
                      <option value="Other International Market">Other International Market</option>
                    </select>
                  </label>

                  <label className="space-y-1.5 text-xs font-semibold text-[#1D1D1F]">
                    <span>City *</span>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City / Emirate"
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F5F7] border border-[#E8E8ED] text-sm font-normal text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F]"
                    />
                  </label>

                  <label className="space-y-1.5 text-xs font-semibold text-[#1D1D1F]">
                    <span>Phone / WhatsApp *</span>
                    <input
                      type="tel"
                      required
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="+91 / +971 / +65"
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F5F7] border border-[#E8E8ED] text-sm font-normal text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F]"
                    />
                  </label>

                  <label className="space-y-1.5 text-xs font-semibold text-[#1D1D1F]">
                    <span>Corporate Email *</span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="partner@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F5F7] border border-[#E8E8ED] text-sm font-normal text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F]"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5 text-xs font-semibold text-[#1D1D1F]">
                  <span>Website (Optional)</span>
                  <input
                    type="url"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://company.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F5F7] border border-[#E8E8ED] text-sm font-normal text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F]"
                  />
                </label>

                <label className="block space-y-1.5 text-xs font-semibold text-[#1D1D1F]">
                  <span>Partnership Overview &amp; Objectives *</span>
                  <textarea
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share how your organization would like to collaborate with AKYIN Ventures..."
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F5F7] border border-[#E8E8ED] text-sm font-normal text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F]"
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
                    I authorize AKYIN Ventures to contact me regarding this partnership application.
                  </span>
                </label>

                {submitError && (
                  <p className="text-xs font-semibold text-[#1D1D1F] bg-[#F5F5F7] border border-[#1D1D1F]/25 rounded-xl px-4 py-3">
                    {submitError}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex items-center gap-4 text-xs font-semibold text-[#1D1D1F]">
                    <a href={`mailto:${OFFICIAL_CONTACT.email}`} className="inline-flex items-center gap-1.5 hover:underline">
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{OFFICIAL_CONTACT.email}</span>
                    </a>
                    <a
                      href={OFFICIAL_CONTACT.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:underline"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{OFFICIAL_CONTACT.whatsappLabel}</span>
                    </a>
                  </div>

                  <GlassButton type="submit" variant="primary" size="lg" disabled={submitting}>
                    <span>{submitting ? 'Sending Application...' : 'Submit Partner Enquiry'}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </GlassButton>
                </div>
              </form>
            )}
          </GlassPanel>
        </div>
      </section>
    </div>
  );
}
