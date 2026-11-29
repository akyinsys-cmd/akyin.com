import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  History,
  Lock,
  Mail,
  MessageCircle,
  Minus,
  Printer,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  TrendingUp,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  AppRoute,
  IMAGES,
  MESSAGING_DISCLAIMER,
  OFFICIAL_CONTACT,
  RATE_CARD_FILTER_GROUPS,
  RATE_CARD_ITEMS,
  RateCardFilterGroup,
  RateCardItem,
} from '../data/akyinData';
import { PAYMENT_CATALOG_LIST, type PaymentSku } from '../data/paymentCatalog';
import { useMarket } from '../context/MarketContext';
import { AkyinBrandMarkSvg, AkyinLogo } from '../components/AkyinLogo';
import { EditorialReveal } from '../components/EditorialReveal';
import { InteractiveQuotationBuilder } from '../components/InteractiveQuotationBuilder';
import { LiquidGlowCard } from '../components/LiquidGlowCard';
import {
  GlassButton,
  GlassCard,
  GlassImageFrame,
  GlassPanel,
} from '../components/liquid-glass';
import { PricingLiveChatWidget } from '../components/PricingLiveChatWidget';
import { PricingTrendChart } from '../components/PricingTrendChart';
import { RazorpayCheckoutButton } from '../components/RazorpayCheckoutButton';
import { ResilientImage } from '../components/ResilientImage';
import { ServiceBillingDisclaimer } from '../components/ServiceBillingDisclaimer';
import {
  CompareFloatingDock,
  ServiceCompareModal,
} from '../components/ServiceCompareModal';
import { exportRateCardToPdf } from '../utils/pdfExport';

interface PricingPageProps {
  onNavigate: (route: AppRoute) => void;
  onStartEnquiry: (options: {
    category: string;
    vertical: string;
    enquiryType?: string;
  }) => void;
}

interface FeaturedServiceCard {
  sku: PaymentSku;
  filterGroup: Exclude<RateCardFilterGroup, 'All'>;
  category: string;
  slug: AppRoute;
  title: string;
  fee: string;
  numericFee: number;
  lastQuarterFee: string;
  lastQuarterNumericFee: number;
  setupNote: string;
  description: string;
  image: string;
  imageAlt: string;
}

const FEATURED_STANDALONE_CARDS: FeaturedServiceCard[] = [
  {
    sku: PAYMENT_CATALOG_LIST[1].sku,
    filterGroup: 'Marketing',
    category: 'Digital Marketing',
    slug: '/services/meta-ads-management',
    title: 'Full-Service Growth Marketing & Meta Ads',
    fee: '₹40,000 / mo',
    numericFee: 40000,
    lastQuarterFee: '₹44,000 / mo',
    lastQuarterNumericFee: 44000,
    setupNote: 'Optional onboarding setup: ₹79,998 one-time',
    description:
      'Dedicated Google & Meta advertising setup, creative testing, and conversion reporting. Paid independently without mandatory bundles.',
    image: IMAGES.salesTraining,
    imageAlt: 'Apple-style anodized aluminum marketing agency workstation with AKYIN emblem',
  },
  {
    sku: PAYMENT_CATALOG_LIST[2].sku,
    filterGroup: 'Lead & Messaging',
    category: 'Lead Qualification & Filtering',
    slug: '/services/lead-filtering',
    title: 'Lead Filtering & Qualification',
    fee: '₹24,000 / mo',
    numericFee: 24000,
    lastQuarterFee: '₹26,000 / mo',
    lastQuarterNumericFee: 26000,
    setupNote: 'Optional onboarding setup: ₹29,998 one-time',
    description:
      'Standalone screening and verification of your existing inbound leads into Hot, Warm, and Follow-up priorities.',
    image: IMAGES.pricingLeadCrm,
    imageAlt: 'Minimal translucent glass sorting prism and frosted silver trays representing lead qualification pipelines',
  },
  {
    sku: PAYMENT_CATALOG_LIST[3].sku,
    filterGroup: 'Training',
    category: 'Sales Training',
    slug: '/services/commercial-dealership-sales-training',
    title: 'Commercial & Dealership Sales Training',
    fee: '₹50,000 / session',
    numericFee: 50000,
    lastQuarterFee: '₹45,000 / session',
    lastQuarterNumericFee: 45000,
    setupNote: 'On-site showroom or executive team workshop',
    description:
      'Single-session structured sales coaching covering client greeting, product walkthroughs, objection handling, and closing.',
    image: IMAGES.heroShowroom,
    imageAlt: 'Frosted presentation tablet stand representing showroom sales coaching and team workshops',
  },
];

function formatQuarterDiffBadge(current: number, previous: number): {
  pctText: string;
  direction: 'down' | 'up' | 'flat';
} {
  if (!previous || previous <= 0) {
    return { pctText: '0%', direction: 'flat' };
  }
  const rawPct = ((current - previous) / previous) * 100;
  const rounded = Math.round(rawPct * 10) / 10;
  if (Math.abs(rounded) < 0.05) {
    return { pctText: '0%', direction: 'flat' };
  }
  const formatted = Number.isInteger(rounded) ? `${Math.abs(rounded)}` : Math.abs(rounded).toFixed(1);
  if (rounded < 0) {
    return { pctText: `-${formatted}%`, direction: 'down' };
  }
  return { pctText: `+${formatted}%`, direction: 'up' };
}

function QuarterDiffBadge({
  current,
  previous,
}: {
  current: number;
  previous: number;
}) {
  const { pctText, direction } = formatQuarterDiffBadge(current, previous);

  if (direction === 'down') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50/90 border border-emerald-200/80 text-[11px] font-mono-num font-semibold text-emerald-700 whitespace-nowrap shrink-0">
        <TrendingDown className="w-3 h-3" aria-hidden="true" />
        <span>{pctText} vs Q3</span>
      </span>
    );
  }
  if (direction === 'up') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50/90 border border-amber-200/80 text-[11px] font-mono-num font-semibold text-amber-800 whitespace-nowrap shrink-0">
        <TrendingUp className="w-3 h-3" aria-hidden="true" />
        <span>{pctText} vs Q3</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F5F5F7] border border-[#E8E8ED] text-[11px] font-mono-num font-semibold text-[#6E6E73] whitespace-nowrap shrink-0">
      <Minus className="w-3 h-3" aria-hidden="true" />
      <span>0% vs Q3</span>
    </span>
  );
}

export function PricingPage({ onNavigate, onStartEnquiry }: PricingPageProps) {
  const { currency, isUae, formatMarketAmount } = useMarket();
  const [selectedCategory, setSelectedCategory] = useState<RateCardFilterGroup>('All');
  const [rateSearch, setRateSearch] = useState('');
  const [compareLastQuarter, setCompareLastQuarter] = useState<boolean>(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const [compareSelectedIds, setCompareSelectedIds] = useState<string[]>([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState<boolean>(false);
  const [compareNotice, setCompareNotice] = useState<string | null>(null);

  const handleToggleCompare = useCallback((id: string) => {
    setCompareSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        setCompareNotice('You can select a maximum of 3 services for side-by-side comparison.');
        if (typeof window !== 'undefined') {
          setTimeout(() => setCompareNotice(null), 3500);
        }
        return prev;
      }
      return [...prev, id];
    });
  }, []);

  const handleRemoveCompareItem = useCallback((id: string) => {
    setCompareSelectedIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const handleClearCompare = useCallback(() => {
    setCompareSelectedIds([]);
  }, []);

  const handleApplyPresetCompare = useCallback((ids: string[]) => {
    setCompareSelectedIds(ids);
    setIsCompareModalOpen(true);
  }, []);

  const selectedCompareItems = useMemo(() => {
    return RATE_CARD_ITEMS.filter((item) => compareSelectedIds.includes(item.id));
  }, [compareSelectedIds]);

  const [quickBookItems, setQuickBookItems] = useState<RateCardItem[]>([]);
  const [quickBookNotice, setQuickBookNotice] = useState<string | null>(null);

  const handleQuickBook = useCallback((item: RateCardItem) => {
    setQuickBookItems((prev) => {
      if (prev.some((i) => i.id === item.id)) {
        setQuickBookNotice(`"${item.service}" is already in your Quick Book summary.`);
        if (typeof window !== 'undefined') {
          setTimeout(() => setQuickBookNotice(null), 3000);
        }
        return prev;
      }
      setQuickBookNotice(`Added "${item.service}" to Quick Book summary.`);
      if (typeof window !== 'undefined') {
        setTimeout(() => setQuickBookNotice(null), 3000);
      }
      return [...prev, item];
    });
  }, []);

  const handleClearQuickBook = useCallback(() => {
    setQuickBookItems([]);
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null && typeof window !== 'undefined') {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyService = useCallback(async (key: string, title: string, priceLabel: string) => {
    const shareText = `${title} — ${priceLabel}`;
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareText);
      } else if (typeof document !== 'undefined') {
        const area = document.createElement('textarea');
        area.value = shareText;
        area.setAttribute('readonly', 'true');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
      }
      setCopiedKey(key);
      if (copyTimerRef.current !== null && typeof window !== 'undefined') {
        window.clearTimeout(copyTimerRef.current);
      }
      if (typeof window !== 'undefined') {
        copyTimerRef.current = window.setTimeout(() => {
          setCopiedKey(null);
          copyTimerRef.current = null;
        }, 2000);
      }
    } catch {
      // Ignore clipboard failures in restricted browser environments
    }
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<RateCardFilterGroup, number> = {
      All: RATE_CARD_ITEMS.length,
      Marketing: 0,
      'Design & Content': 0,
      'Lead & Messaging': 0,
      'Systems & Support': 0,
      Training: 0,
    };
    for (const item of RATE_CARD_ITEMS) {
      counts[item.filterGroup] += 1;
    }
    return counts;
  }, []);

  const filteredRateCardItems: RateCardItem[] = useMemo(() => {
    const query = rateSearch.trim().toLowerCase();
    return RATE_CARD_ITEMS.filter((item) => {
      if (selectedCategory !== 'All' && item.filterGroup !== selectedCategory) return false;
      if (!query) return true;
      return (
        item.service.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.notes.toLowerCase().includes(query) ||
        item.fee.toLowerCase().includes(query)
      );
    });
  }, [selectedCategory, rateSearch]);

  const quarterlyBreakdownSummary = useMemo(() => {
    let reduced = 0;
    let unchanged = 0;
    let adjusted = 0;
    for (const item of filteredRateCardItems) {
      const { direction } = formatQuarterDiffBadge(item.numericFee, item.lastQuarterNumericFee);
      if (direction === 'down') reduced += 1;
      else if (direction === 'up') adjusted += 1;
      else unchanged += 1;
    }
    return { reduced, unchanged, adjusted };
  }, [filteredRateCardItems]);

  const jumpToRateCardCategory = (group: RateCardFilterGroup) => {
    setSelectedCategory(group);
    setRateSearch('');
    document.getElementById('rate-card')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="print-page-pricing" data-print-page="pricing">
      {/* Printer-Friendly Letterhead Banner (Visible only in Print) */}
      <div className="hidden print:flex items-end justify-between border-b-2 border-[#1D1D1F] pb-3.5 mb-5 max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-3">
          <AkyinBrandMarkSvg className="w-8 h-8 shrink-0" title="AKYIN Ventures" />
          <div className="space-y-0.5">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#3A3A3F]">
              AKYIN Ventures · Transparent Commercial Schedule
            </p>
            <p className="font-display text-lg font-bold text-[#000000]">
              Standalone Service Pricing &amp; Modular Rate Card ({currency})
            </p>
          </div>
        </div>
        <div className="text-right text-[10px] font-mono-num text-[#3A3A3F] leading-snug">
          <p>{OFFICIAL_CONTACT.email}</p>
          <p>https://akyin.com/pricing</p>
        </div>
      </div>

      {/* 1. Editorial Liquid-Glass Hero Showcase */}
      <section className="surface-silver-gradient text-[#1D1D1F] pt-12 pb-16 lg:pt-16 lg:pb-24 border-b border-[#E8E8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <AkyinLogo size="sm" wordmark="AKYIN Ventures" showSubtext />
              <div className="flex items-center gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  Commercial Rate Card · {currency}
                </p>
                <button
                  type="button"
                  data-print-hide="true"
                  onClick={() => {
                    if (typeof window !== 'undefined') window.print();
                  }}
                  title="Print or Save PDF of Standalone Rate Card for Internal Approvals"
                  aria-label="Print or Save PDF of Standalone Rate Card"
                  className="pricing-print-hide inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E8E8ED] bg-white/90 hover:bg-white text-xs font-semibold text-[#1D1D1F] transition-all shadow-xs hover:-translate-y-0.5 cursor-pointer print:hidden"
                >
                  <Printer className="w-3.5 h-3.5 text-[#1D1D1F]" aria-hidden="true" />
                  <span>Print Rate Card</span>
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.025em] leading-[1.06] text-balance">
                Standalone Service Rates, Advisory Fees &amp; Custom Quotes.
              </h1>
              <p className="text-base sm:text-lg text-[#6E6E73] leading-relaxed">
                Every standalone marketing service, creative production retainer, messaging setup, and executive advisory consultation is published openly with zero forced bundles. Paid media budgets go directly to Meta or Google.
              </p>
            </div>

            {/* Clean Quick-Jump Anchors */}
            <div
              data-print-hide="true"
              className="pricing-print-hide flex flex-wrap items-center gap-2.5 print:hidden"
            >
              <GlassButton
                onClick={() => {
                  document.getElementById('quotation-builder')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                variant="primary"
                size="md"
                className="shadow-sm"
              >
                <Sparkles className="w-4 h-4 text-white" aria-hidden="true" />
                <span>Get Quick Quote</span>
              </GlassButton>
              <GlassButton
                onClick={() => exportRateCardToPdf('pricing-page-container', 'AKYIN_Commercial_Rate_Card.pdf')}
                variant="glass"
                size="md"
              >
                <Download className="w-4 h-4 text-[#1D1D1F]" aria-hidden="true" />
                <span>Download PDF Quote</span>
              </GlassButton>
              <GlassButton href="#rate-card" variant="glass" size="md">
                <span>Filter Rate Card ({RATE_CARD_ITEMS.length})</span>
              </GlassButton>
              <GlassButton
                onClick={() => {
                  if (typeof window !== 'undefined') window.print();
                }}
                variant="subtle"
                size="md"
              >
                <Printer className="w-4 h-4 text-[#1D1D1F]" aria-hidden="true" />
                <span>Print</span>
              </GlassButton>
            </div>

            <div
              data-print-hide="true"
              className="pricing-print-hide flex flex-wrap items-center gap-4 pt-1 text-xs print:hidden"
            >
              <a
                href={`mailto:${OFFICIAL_CONTACT.email}`}
                className="inline-flex items-center gap-1.5 font-semibold text-[#1D1D1F] hover:underline"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{OFFICIAL_CONTACT.email}</span>
              </a>
              <span aria-hidden="true" className="text-[#A1A1A6]">·</span>
              <a
                href={OFFICIAL_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#1D1D1F] hover:text-[#1D1D1F] hover:underline"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp Connect</span>
              </a>
              <span aria-hidden="true" className="text-[#A1A1A6]">·</span>
              <a
                href="/terms"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/terms');
                }}
                className="font-semibold text-[#1D1D1F] hover:underline"
              >
                Engagement Terms
              </a>
            </div>
          </div>

          {/* Right: Studio Pricing Product Sculpture */}
          <div className="lg:col-span-6 relative">
            <GlassImageFrame>
              <div className="aspect-[4/3] bg-[#FFFFFF] overflow-hidden">
                <ResilientImage
                  src={IMAGES.pricingHero}
                  alt="Apple-style minimalist frosted glass slate and brushed titanium pedestal representing AKYIN transparent standalone pricing"
                  loading="eager"
                  fallbackTitle="AKYIN Transparent Pricing"
                  className="w-full h-full bg-[#FFFFFF]"
                  imageClassName="object-contain p-3"
                />
              </div>
            </GlassImageFrame>

            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-5 sm:right-5">
              <GlassPanel className="rounded-2xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-[#1D1D1F]/8 text-[#1D1D1F] flex items-center justify-center shrink-0">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <div className="text-xs">
                    <p className="font-semibold text-[#1D1D1F]">
                      {RATE_CARD_ITEMS.length} Modular Services · 5 Structured Categories
                    </p>
                    <p className="text-[#6E6E73]">
                      Showing {currency} equivalents with Q3 benchmark comparison &amp; live quotes
                    </p>
                  </div>
                </div>
                <span className="font-mono-num text-[11px] font-semibold text-[#1D1D1F]">
                  Zero Forced Bundles
                </span>
              </GlassPanel>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Standalone Offerings with Visual Studio Thumbnails */}
      <section id="core-offerings" className="py-16 lg:py-24 bg-[#FFFFFF]">
        <EditorialReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                AKYIN MARKETINGS · Flagship Standalone Services
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1D1D1F]">
                Independent Growth, Qualification &amp; Coaching.
              </h2>
              <p className="text-sm text-[#6E6E73]">
                Book individual scopes or pay onboarding fees directly via Razorpay. Copy any item straight into internal emails or compare rates against last quarter below.
              </p>
            </div>
            <div data-print-hide="true" className="pricing-print-hide flex flex-wrap items-center gap-2.5 print:hidden shrink-0">
              <GlassButton
                href="/ventures/marketing#marketing-services"
                variant="glass"
                size="md"
                onClick={(e: React.MouseEvent) => {
                  e.preventDefault();
                  onNavigate('/ventures/marketing');
                }}
              >
                <span>Explore Full Agency Catalogue</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </GlassButton>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED_STANDALONE_CARDS.map((item) => {
              const isCopied = copiedKey === `featured-${item.sku}`;
              const unitSuffix = item.fee.includes('/ session') ? ' / session' : ' / mo';
              const displayFee = `${formatMarketAmount(item.numericFee)}${unitSuffix}`;
              const displayLastQuarterFee = `${formatMarketAmount(item.lastQuarterNumericFee)}${unitSuffix}`;
              const setupNoteText =
                item.sku === 'growth-marketing-setup'
                  ? `Optional onboarding setup: ${formatMarketAmount(79998)} one-time`
                  : item.sku === 'lead-filtering-setup'
                    ? `Optional onboarding setup: ${formatMarketAmount(29998)} one-time`
                    : item.setupNote;
              return (
                <LiquidGlowCard
                  key={item.sku}
                  className="liquid-glass-card rounded-3xl p-6 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-4">
                    <GlassImageFrame className="rounded-2xl">
                      <div className="aspect-[16/10] bg-[#FFFFFF] overflow-hidden">
                        <ResilientImage
                          src={item.image}
                          alt={item.imageAlt}
                          loading="lazy"
                          fallbackTitle={item.title}
                          className="w-full h-full bg-[#FFFFFF]"
                          imageClassName="object-contain p-2.5"
                        />
                      </div>
                    </GlassImageFrame>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => jumpToRateCardCategory(item.filterGroup)}
                          className="text-xs font-semibold text-[#3A3A3F] uppercase tracking-wider hover:text-[#1D1D1F] hover:underline text-left cursor-pointer"
                        >
                          {item.category}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyService(`featured-${item.sku}`, item.title, `${displayFee} (${currency})`)
                          }
                          aria-label={`Copy ${item.title} and price to clipboard`}
                          className="print:hidden inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full frosted-glass-pill text-[11px] font-semibold text-[#1D1D1F] hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-600" aria-hidden="true" />
                              <span className="text-emerald-700">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3 text-[#6E6E73]" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>

                      <h3 className="font-display text-xl font-bold text-[#1D1D1F]">
                        {item.title}
                      </h3>

                      <div className="py-3 border-y border-[#1D1D1F]/10 space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="font-mono-num text-2xl font-bold text-[#1D1D1F]">
                            {displayFee}
                          </p>
                          {compareLastQuarter && (
                            <QuarterDiffBadge
                              current={item.numericFee}
                              previous={item.lastQuarterNumericFee}
                            />
                          )}
                        </div>
                        {compareLastQuarter && (
                          <p className="font-mono-num text-xs text-[#6E6E73]">
                            Last quarter reference:{' '}
                            <span className="line-through">{displayLastQuarterFee}</span>
                          </p>
                        )}
                        <p className="text-xs text-[#6E6E73]">{setupNoteText}</p>
                      </div>

                      <p className="text-xs text-[#6E6E73] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div
                    data-print-hide="true"
                    className="pricing-print-hide space-y-2.5 print:hidden"
                  >
                    <GlassButton
                      variant="primary"
                      size="md"
                      className="w-full"
                      onClick={() => onNavigate(item.slug)}
                    >
                      <span>View Standalone Scope</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </GlassButton>
                    <RazorpayCheckoutButton
                      sku={item.sku}
                      label={
                        item.sku === 'sales-training'
                          ? `Pay ₹50,000 Session Fee${isUae ? ' (INR Base)' : ''}`
                          : item.sku === 'growth-marketing-setup'
                            ? `Pay ₹79,998 Setup Fee${isUae ? ' (INR Base)' : ''}`
                            : `Pay ₹29,998 Setup Fee${isUae ? ' (INR Base)' : ''}`
                      }
                      variant="glass"
                      size="sm"
                      className="w-full"
                    />
                  </div>
                </LiquidGlowCard>
              );
            })}
          </div>

          {/* Executive Advisory & Public Ecosystem Cards with Studio Visuals */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GlassCard className="p-6 sm:p-7 flex flex-col justify-between space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                <div className="sm:col-span-5">
                  <GlassImageFrame className="rounded-2xl">
                    <div className="aspect-[4/3] bg-[#FFFFFF] overflow-hidden">
                      <ResilientImage
                        src={IMAGES.liquidGlassAdvisory}
                        alt="Sculpted frosted glass executive strategy console representing 1-on-1 business advisory"
                        loading="lazy"
                        fallbackTitle="Business Advisory"
                        className="w-full h-full bg-[#FFFFFF]"
                        imageClassName="object-contain p-2"
                      />
                    </div>
                  </GlassImageFrame>
                </div>
                <div className="sm:col-span-7 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#6E6E73]">
                      Executive Advisory
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyService(
                          'featured-advisory',
                          '1-on-1 Business Advisory',
                          `${formatMarketAmount(3998)} / 30-min IST session (${currency})`
                        )
                      }
                      aria-label="Copy 1-on-1 Business Advisory and price to clipboard"
                      className="print:hidden inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full frosted-glass-pill text-[11px] font-semibold text-[#1D1D1F] hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedKey === 'featured-advisory' ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" aria-hidden="true" />
                          <span className="text-emerald-700">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 text-[#6E6E73]" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#1D1D1F]">
                    1-on-1 Business Advisory
                  </h3>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono-num text-2xl font-bold text-[#1D1D1F]">
                      {formatMarketAmount(3998)}{' '}
                      <span className="text-xs font-medium text-[#6E6E73]">
                        / 30-min IST session
                      </span>
                    </p>
                    {compareLastQuarter && <QuarterDiffBadge current={3998} previous={4500} />}
                  </div>
                  {compareLastQuarter && (
                    <p className="font-mono-num text-xs text-[#6E6E73]">
                      Last quarter: <span className="line-through">{formatMarketAmount(4500)} / session</span>
                    </p>
                  )}
                  <p className="text-xs text-[#6E6E73] leading-relaxed">
                    Private strategy session covering business feasibility, sales conversion discipline, and venture scaling.
                  </p>
                </div>
              </div>
              <div
                data-print-hide="true"
                className="pricing-print-hide flex flex-wrap items-center gap-3 pt-1 print:hidden"
              >
                <div className="flex-1 min-w-[200px]">
                  <RazorpayCheckoutButton
                    sku="advisory-session"
                    label={`Pay ₹3,998 via Razorpay${isUae ? ' (INR Base)' : ''}`}
                    variant="glass"
                    size="sm"
                    className="w-full"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/advisory')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D1D1F] hover:text-[#1D1D1F] hover:underline cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Select IST Slot &amp; Book</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </GlassCard>

            <GlassCard className="p-6 sm:p-7 flex flex-col justify-between space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                <div className="sm:col-span-5">
                  <GlassImageFrame className="rounded-2xl">
                    <div className="aspect-[4/3] bg-[#FFFFFF] overflow-hidden">
                      <ResilientImage
                        src={IMAGES.publishingHero}
                        alt="Matte hardcover editions and glass e-reader representing AKYIN Publishing books and AI utilities"
                        loading="lazy"
                        fallbackTitle="Books, Retail & AI Tools"
                        className="w-full h-full bg-[#FFFFFF]"
                        imageClassName="object-contain p-2"
                      />
                    </div>
                  </GlassImageFrame>
                </div>
                <div className="sm:col-span-7 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#6E6E73]">
                      Publishing &amp; Platforms
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyService(
                          'featured-ecosystem',
                          'AKYIN Books, Retail & AI Tools',
                          `${formatMarketAmount(0)} – ${formatMarketAmount(999)} / public access (${currency})`
                        )
                      }
                      aria-label="Copy Books, Retail & AI Tools pricing to clipboard"
                      className="print:hidden inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full frosted-glass-pill text-[11px] font-semibold text-[#1D1D1F] hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedKey === 'featured-ecosystem' ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" aria-hidden="true" />
                          <span className="text-emerald-700">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 text-[#6E6E73]" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#1D1D1F]">
                    Books, Retail &amp; AI Tools
                  </h3>
                  <p className="font-mono-num text-2xl font-bold text-[#1D1D1F]">
                    {formatMarketAmount(0)} – {formatMarketAmount(999)}{' '}
                    <span className="text-xs font-medium text-[#6E6E73]">/ public access</span>
                  </p>
                  <p className="text-xs text-[#6E6E73] leading-relaxed">
                    AICalc.in basic AI calculation tools are free; AKYIN Publishing editions on Amazon, Gumroad digital toolkits, and AKYIN Thrift feature transparent pricing.
                  </p>
                </div>
              </div>
              <div
                data-print-hide="true"
                className="pricing-print-hide flex flex-wrap items-center gap-4 pt-1 print:hidden"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('/ventures/publishing')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D1D1F] hover:text-[#1D1D1F] hover:underline cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>AKYIN Publishing</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/tools')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D1D1F] hover:text-[#1D1D1F] hover:underline cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>20 Free Business Tools</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </GlassCard>
          </div>

          {/* Razorpay Verified Online Settlement Desk Banner */}
          <GlassPanel className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <span className="w-9 h-9 rounded-2xl frosted-glass-pill flex items-center justify-center text-[#1D1D1F] shrink-0">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              </span>
              <div className="space-y-1">
                <p className="text-sm font-bold text-[#1D1D1F]">
                  Razorpay INR Checkout · UPI, Cards &amp; NetBanking
                </p>
                <p className="text-xs text-[#6E6E73] leading-relaxed">
                  All online setup fees, training workshops, and advisory settlements verify server-side with HMAC-SHA256 signatures. Ad media budgets remain billed directly to Meta or Google.
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full frosted-glass-pill text-[11px] font-mono-num font-semibold text-[#1D1D1F] shrink-0">
              <Lock className="w-3 h-3" aria-hidden="true" />
              <span>Razorpay Secured · INR</span>
            </span>
          </GlassPanel>
        </EditorialReveal>
      </section>

      {/* 3. Modular Rate Card — Placed Prominently Right Below Core Offerings */}
      <section
        id="rate-card"
        className="py-16 lg:py-24 surface-silver-gradient border-t border-[#E8E8ED]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="flex items-start gap-3.5">
              <AkyinBrandMarkSvg
                className="w-10 h-10 shrink-0 mt-0.5 print:hidden"
                title="AKYIN Ventures Official Rate Card"
              />
              <div className="space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  Modular Pricing Schedule · Showing {filteredRateCardItems.length} of{' '}
                  {RATE_CARD_ITEMS.length} Line Items
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1D1D1F]">
                  Individual Service Rate Card ({currency})
                </h2>
                <p className="text-xs text-[#6E6E73] max-w-3xl leading-relaxed">
                  Indicative standalone fees subject to written quotation · Applicable GST extra · Third-party ad spend billed directly to Meta / Google. {MESSAGING_DISCLAIMER}
                </p>
              </div>
            </div>

            {/* Single Authoritative Last-Quarter Comparison Switch (Syncs across Core Cards & Rate Card) */}
            <div data-print-hide="true" className="pricing-print-hide print:hidden shrink-0">
              <button
                type="button"
                aria-pressed={compareLastQuarter}
                onClick={() => setCompareLastQuarter((prev) => !prev)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  compareLastQuarter
                    ? 'liquid-glass-pill-dark text-white'
                    : 'liquid-glass-cta text-[#1D1D1F]'
                }`}
              >
                <History className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Compare vs Last Quarter (Q3): {compareLastQuarter ? 'ON' : 'OFF'}</span>
              </button>
            </div>
          </div>

          {/* Unified Liquid-Glass Filter & Search Command Bar */}
          <div
            data-print-hide="true"
            className="pricing-print-hide print:hidden frosted-glass-panel rounded-3xl p-3 sm:p-3.5 space-y-3"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              {/* Liquid-Glass Category Filter Pills */}
              <div
                role="group"
                aria-label="Filter standalone rate card by category"
                className="flex flex-wrap items-center gap-1.5"
              >
                {(['All', ...RATE_CARD_FILTER_GROUPS] as RateCardFilterGroup[]).map((group) => {
                  const active = selectedCategory === group;
                  return (
                    <button
                      key={group}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedCategory(group)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'liquid-glass-pill-dark text-white shadow-sm'
                          : 'frosted-glass-pill text-[#1D1D1F] hover:bg-white'
                      }`}
                    >
                      <span>{group}</span>
                      <span
                        className={`font-mono-num text-[11px] ${
                          active ? 'text-white/80' : 'text-[#6E6E73]'
                        }`}
                      >
                        ({categoryCounts[group]})
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Integrated Rate Card Search Box */}
              <div className="relative w-full lg:w-72 shrink-0">
                <Search
                  className="w-4 h-4 text-[#A1A1A6] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  maxLength={80}
                  value={rateSearch}
                  onChange={(e) => setRateSearch(e.target.value)}
                  placeholder="Search service or category..."
                  aria-label="Search standalone rate card"
                  className="w-full pl-10 pr-9 py-2 rounded-full bg-white/90 border border-[#E8E8ED] text-xs text-[#1D1D1F] placeholder:text-[#A1A1A6] focus:outline-none focus:bg-white focus:border-[#1D1D1F]"
                />
                {rateSearch && (
                  <button
                    type="button"
                    aria-label="Clear search query"
                    onClick={() => setRateSearch('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6E6E73] hover:text-[#1D1D1F] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {compareLastQuarter && (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#1D1D1F]/8 px-1 text-[11px] font-medium text-[#6E6E73]">
                <div className="flex flex-wrap items-center gap-2">
                  <span>Quarterly Rate Audit (vs Q3 Reference):</span>
                  <span className="font-mono-num text-emerald-700 font-semibold">
                    {quarterlyBreakdownSummary.reduced} lower
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-num text-[#1D1D1F]">
                    {quarterlyBreakdownSummary.unchanged} unchanged
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-num text-amber-800 font-semibold">
                    {quarterlyBreakdownSummary.adjusted} adjusted
                  </span>
                </div>
                <span className="text-[11px] text-[#6E6E73]">
                  Applies to featured cards &amp; messaging rates too
                </span>
              </div>
            )}
          </div>

          {/* Quick Side-by-Side Comparison Presets & Notice */}
          <div
            data-print-hide="true"
            className="pricing-print-hide print:hidden flex flex-wrap items-center justify-between gap-3 text-xs bg-white/70 border border-[#E8E8ED] rounded-2xl px-4 py-2.5 backdrop-blur-sm"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-[#1D1D1F]">Compare Presets:</span>
              <button
                type="button"
                onClick={() => handleApplyPresetCompare(['rc-1', 'rc-2'])}
                className="px-2.5 py-1 rounded-lg bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] font-medium transition-colors cursor-pointer"
              >
                Meta Ads vs Lead Qualification
              </button>
              <button
                type="button"
                onClick={() => handleApplyPresetCompare(['rc-22', 'rc-20'])}
                className="px-2.5 py-1 rounded-lg bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] font-medium transition-colors cursor-pointer"
              >
                WhatsApp Setup vs Bulk SMS
              </button>
              <button
                type="button"
                onClick={() => handleApplyPresetCompare(['rc-18', 'rc-2'])}
                className="px-2.5 py-1 rounded-lg bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F] font-medium transition-colors cursor-pointer"
              >
                Sales Training vs Lead Retainer
              </button>
            </div>

            <div className="flex items-center gap-2 text-[#6E6E73]">
              <span>Select checkboxes to compare up to 3 services</span>
              {compareSelectedIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setIsCompareModalOpen(true)}
                  className="font-bold text-[#1D1D1F] hover:underline cursor-pointer"
                >
                  View Table ({compareSelectedIds.length}) →
                </button>
              )}
            </div>
          </div>

          {compareNotice && (
            <div
              data-print-hide="true"
              className="pricing-print-hide print:hidden p-3 rounded-2xl bg-[#1D1D1F] text-white text-xs flex items-center justify-between shadow-md"
            >
              <span>{compareNotice}</span>
              <button
                type="button"
                onClick={() => setCompareNotice(null)}
                className="text-white/60 hover:text-white p-0.5"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {filteredRateCardItems.length === 0 ? (
            <GlassPanel className="rounded-3xl p-10 text-center space-y-3 bg-white/90">
              <p className="text-sm font-semibold text-[#1D1D1F]">
                No rate card items matched &ldquo;{rateSearch}&rdquo; inside {selectedCategory}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setRateSearch('');
                }}
                className="inline-flex items-center px-4 py-2 rounded-full liquid-glass-cta text-xs font-semibold text-[#1D1D1F] cursor-pointer"
              >
                Reset Category &amp; Search
              </button>
            </GlassPanel>
          ) : (
            <GlassPanel className="pricing-rate-card-panel rounded-3xl overflow-hidden bg-white/90">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E8E8ED] text-xs font-semibold text-[#6E6E73]">
                      <th
                        data-print-hide="true"
                        className="pricing-print-hide w-12 py-3.5 px-3 text-center print:hidden"
                      >
                        Compare
                      </th>
                      <th className="py-3.5 px-5">Service</th>
                      <th className="py-3.5 px-4">Category</th>
                      <th className="py-3.5 px-4 hidden md:table-cell print:table-cell">Scope Notes</th>
                      {compareLastQuarter && (
                        <th className="py-3.5 px-4 text-right whitespace-nowrap">Last Quarter</th>
                      )}
                      <th className="py-3.5 px-4 text-right whitespace-nowrap">
                        {compareLastQuarter ? `Current Fee (${currency})` : `Fee (${currency})`}
                      </th>
                      <th
                        data-print-hide="true"
                        className="pricing-print-hide py-3.5 px-5 text-right print:hidden"
                      >
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8E8ED] text-sm">
                    {filteredRateCardItems.map((item) => {
                      const rowCopyKey = `rc-${item.id}`;
                      const isCopied = copiedKey === rowCopyKey;
                      const isCompareSelected = compareSelectedIds.includes(item.id);
                      const displayRowFee =
                        item.numericFee > 0 ? formatMarketAmount(item.numericFee) : item.fee;
                      const displayRowLastQuarterFee =
                        item.lastQuarterNumericFee > 0
                          ? formatMarketAmount(item.lastQuarterNumericFee)
                          : item.lastQuarterFee;
                      return (
                        <tr key={item.id} className="hover:bg-[#F5F5F7]/70 transition-colors">
                          <td
                            data-print-hide="true"
                            className="pricing-print-hide py-3.5 px-3 text-center print:hidden"
                          >
                            <input
                              type="checkbox"
                              checked={isCompareSelected}
                              onChange={() => handleToggleCompare(item.id)}
                              aria-label={`Select ${item.service} for comparison`}
                              className="w-4 h-4 rounded border-[#D1D1D6] text-[#1D1D1F] focus:ring-0 focus:outline-none cursor-pointer accent-[#1D1D1F]"
                            />
                          </td>
                          <td className="py-3.5 px-5 font-semibold text-[#1D1D1F]">{item.service}</td>
                          <td className="py-3.5 px-4 text-xs whitespace-nowrap">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#F5F5F7] border border-[#E8E8ED] text-[11px] font-medium text-[#3A3A3F]">
                              {item.category}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-xs text-[#6E6E73] hidden md:table-cell print:table-cell">
                            {item.notes}
                          </td>
                          {compareLastQuarter && (
                            <td className="py-3.5 px-4 text-right whitespace-nowrap">
                              <div className="inline-flex flex-col items-end gap-1">
                                <span className="font-mono-num text-xs text-[#6E6E73] line-through">
                                  {displayRowLastQuarterFee}
                                  {item.unit}
                                </span>
                                <QuarterDiffBadge
                                  current={item.numericFee}
                                  previous={item.lastQuarterNumericFee}
                                />
                              </div>
                            </td>
                          )}
                          <td className="py-3.5 px-4 text-right whitespace-nowrap">
                            <motion.span
                              layout
                              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                              key={`${item.id}-${compareLastQuarter}-${currency}`}
                              className="font-mono-num font-bold text-[#1D1D1F] inline-block"
                            >
                              {displayRowFee}
                            </motion.span>
                            <span className="text-xs text-[#6E6E73]">{item.unit}</span>
                          </td>
                          <td
                            data-print-hide="true"
                            className="pricing-print-hide py-3.5 px-5 text-right whitespace-nowrap print:hidden"
                          >
                            <div className="inline-flex items-center justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => handleQuickBook(item)}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#1D1D1F] text-white text-xs font-semibold hover:bg-[#3A3A3F] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
                              >
                                Quick Book
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  handleCopyService(
                                    rowCopyKey,
                                    item.service,
                                    `${displayRowFee}${item.unit} ${currency}`
                                  )
                                }
                                aria-label={`Copy ${item.service} and fee ${displayRowFee}${item.unit} to clipboard`}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full frosted-glass-pill hover:bg-white text-xs font-semibold text-[#1D1D1F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                              >
                                {isCopied ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                                    <span className="text-emerald-700">Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3.5 h-3.5 text-[#6E6E73]" aria-hidden="true" />
                                    <span>Copy</span>
                                  </>
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  onStartEnquiry({
                                    category: 'Marketing Services Enquiry',
                                    vertical: 'Akyin Marketing',
                                    enquiryType: item.service,
                                  })
                                }
                                className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#ECECF0] hover:bg-[#1D1D1F] text-[#1D1D1F] hover:text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                              >
                                Enquire
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </GlassPanel>
          )}
        </div>
      </section>

      {/* 4. Bulk SMS & WhatsApp Business Messaging Services with Studio Visuals */}
      <section className="py-16 lg:py-24 bg-[#FFFFFF] border-t border-[#E8E8ED]">
        <EditorialReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                Business Messaging &amp; Direct Communication · Default INR (AED/USD Configurable)
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1D1D1F]">
                Bulk SMS Marketing &amp; WhatsApp Business Messaging Setup.
              </h2>
              <p className="text-sm text-[#6E6E73] leading-relaxed">
                All default prices are published in INR, with international AED and USD schedules available inside custom quotations. Provider APIs activate only once client DLT and provider credentials are verified.
              </p>
            </div>
            <div className="lg:col-span-5">
              <GlassImageFrame className="rounded-3xl">
                <div className="aspect-[16/10] bg-[#FFFFFF] overflow-hidden">
                  <ResilientImage
                    src={IMAGES.pricingMessaging}
                    alt="Minimal translucent mint and cobalt glass messaging tiles beside brushed aluminum bar"
                    loading="lazy"
                    fallbackTitle="AKYIN Messaging Infrastructure"
                    className="w-full h-full bg-[#FFFFFF]"
                    imageClassName="object-contain p-3"
                  />
                </div>
              </GlassImageFrame>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Bulk SMS Marketing */}
            <LiquidGlowCard className="liquid-glass-card rounded-3xl p-7 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-num text-xs font-bold text-[#1D1D1F]">
                    SERVICE 01 · BULK SMS
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyService(
                          'featured-bulk-sms',
                          'Bulk SMS Marketing (10,000 SMS Package)',
                          `${formatMarketAmount(3000)} / 10,000 SMS (${formatMarketAmount(0.3, { exact: true })}/SMS) ${currency}`
                        )
                      }
                      aria-label="Copy Bulk SMS Marketing and price to clipboard"
                      className="print:hidden inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full frosted-glass-pill text-[11px] font-semibold text-[#1D1D1F] hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedKey === 'featured-bulk-sms' ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" aria-hidden="true" />
                          <span className="text-emerald-700">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 text-[#6E6E73]" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                    <span className="px-2.5 py-1 rounded-full bg-[#FFF7ED] border border-[#FED7AA] text-[10px] font-semibold text-[#C2410C]">
                      Provider API Pending Setup
                    </span>
                  </div>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#1D1D1F]">
                    Bulk SMS Marketing
                  </h3>
                  <p className="text-xs text-[#6E6E73] mt-1">
                    Additional SMS credits calculated dynamically using admin-configured per-SMS rate.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3 py-4 border-y border-[#1D1D1F]/10">
                  <div>
                    <p className="text-[11px] text-[#6E6E73]">Package Price</p>
                    <p className="font-mono-num text-xl font-bold text-[#1D1D1F] mt-0.5">
                      {formatMarketAmount(3000)}
                    </p>
                    {compareLastQuarter && (
                      <div className="mt-1 space-y-0.5">
                        <p className="font-mono-num text-[11px] text-[#6E6E73] line-through">{formatMarketAmount(3500)}</p>
                        <QuarterDiffBadge current={3000} previous={3500} />
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="text-[11px] text-[#6E6E73]">Included Credits</p>
                    <p className="font-mono-num text-xl font-bold text-[#1D1D1F] mt-0.5">
                      10,000 SMS
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#6E6E73]">Effective Rate</p>
                    <p className="font-mono-num text-xl font-bold text-[#1D1D1F] mt-0.5">
                      {formatMarketAmount(0.3, { exact: true })}/SMS
                    </p>
                  </div>
                </div>

                <ul className="space-y-2 text-sm text-[#1D1D1F]">
                  {[
                    'Bulk promotional SMS',
                    'Transactional SMS, if supported by the selected provider',
                    'Contact list upload',
                    'Campaign scheduling',
                    'Delivery reports, where supported',
                    'SMS credit usage tracking',
                    'Campaign history',
                  ].map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-[#1D1D1F] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                data-print-hide="true"
                className="pricing-print-hide space-y-2.5 pt-2 print:hidden"
              >
                <GlassButton
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={() =>
                    onStartEnquiry({
                      category: 'Marketing Services Enquiry',
                      vertical: 'Akyin Marketing',
                      enquiryType: 'Bulk SMS Marketing',
                    })
                  }
                >
                  <span>Request Bulk SMS Quotation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </GlassButton>
                <RazorpayCheckoutButton
                  sku="bulk-sms-starter"
                  label="Book 10,000 SMS Package (₹3,000 via Razorpay)"
                  variant="glass"
                  size="md"
                  className="w-full"
                />
              </div>
            </LiquidGlowCard>

            {/* WhatsApp Business Messaging Setup */}
            <LiquidGlowCard className="liquid-glass-card rounded-3xl p-7 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-num text-xs font-bold text-[#1D1D1F]">
                    SERVICE 02 · WHATSAPP BUSINESS
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyService(
                          'featured-whatsapp',
                          'WhatsApp Business Messaging Setup',
                          `${formatMarketAmount(4999)} one-time setup + ${formatMarketAmount(1.5, { exact: true })}/msg usage (${currency})`
                        )
                      }
                      aria-label="Copy WhatsApp Business Messaging Setup and price to clipboard"
                      className="print:hidden inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full frosted-glass-pill text-[11px] font-semibold text-[#1D1D1F] hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedKey === 'featured-whatsapp' ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" aria-hidden="true" />
                          <span className="text-emerald-700">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 text-[#6E6E73]" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                    <span className="px-2.5 py-1 rounded-full bg-[#FFF7ED] border border-[#FED7AA] text-[10px] font-semibold text-[#C2410C]">
                      Provider API Pending Setup
                    </span>
                  </div>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#1D1D1F]">
                    WhatsApp Business Messaging Setup
                  </h3>
                  <p className="text-xs text-[#6E6E73] mt-1">
                    One-time setup fee is strictly separated from per-message usage charges.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#1D1D1F]/10">
                  <div>
                    <p className="text-[11px] text-[#6E6E73]">One-Time Setup Fee</p>
                    <p className="font-mono-num text-2xl font-bold text-[#1D1D1F] mt-0.5">
                      {formatMarketAmount(4999)}
                    </p>
                    {compareLastQuarter && (
                      <div className="mt-1 space-y-0.5">
                        <p className="font-mono-num text-[11px] text-[#6E6E73] line-through">{formatMarketAmount(5499)}</p>
                        <QuarterDiffBadge current={4999} previous={5499} />
                      </div>
                    )}
                    <p className="text-[11px] text-[#6E6E73] mt-0.5">Onboarding &amp; workflow only</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#6E6E73]">Messaging Charge (Separate)</p>
                    <p className="font-mono-num text-2xl font-bold text-[#1D1D1F] mt-0.5">
                      {formatMarketAmount(1.5, { exact: true })}{' '}
                      <span className="text-xs font-medium text-[#6E6E73]">/ message</span>
                    </p>
                    {compareLastQuarter && (
                      <div className="mt-1 space-y-0.5">
                        <QuarterDiffBadge current={1.5} previous={1.5} />
                      </div>
                    )}
                    <p className="text-[11px] text-[#6E6E73] mt-0.5">Per configured billing unit</p>
                  </div>
                </div>

                <ul className="space-y-2 text-sm text-[#1D1D1F]">
                  {[
                    'WhatsApp Business setup assistance',
                    'Business profile configuration',
                    'Messaging workflow setup',
                    'Customer communication setup',
                    'Campaign and message tracking, where supported',
                    'Usage and billing reports',
                  ].map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-[#1D1D1F] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                data-print-hide="true"
                className="pricing-print-hide space-y-2.5 pt-2 print:hidden"
              >
                <GlassButton
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={() =>
                    onStartEnquiry({
                      category: 'Marketing Services Enquiry',
                      vertical: 'Akyin Marketing',
                      enquiryType: 'WhatsApp Business Messaging Setup',
                    })
                  }
                >
                  <span>Request WhatsApp Setup Quotation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </GlassButton>
                <RazorpayCheckoutButton
                  sku="whatsapp-business-setup"
                  label="Pay One-Time Setup Fee (₹4,999 via Razorpay)"
                  variant="glass"
                  size="md"
                  className="w-full"
                />
              </div>
            </LiquidGlowCard>
          </div>

          <ServiceBillingDisclaimer className="mt-2" />
        </EditorialReveal>
      </section>

      {/* 4B. Interactive Price Trend Chart (12 Months Historical Trajectory) */}
      <PricingTrendChart />

      {/* 5. Interactive Multi-Currency Quotation Builder (Hidden in print on rate-card sheets) */}
      <section
        id="quotation-builder"
        data-print-hide="true"
        className="pricing-print-hide py-16 lg:py-24 bg-[#F5F5F7] border-t border-[#E8E8ED] print:hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InteractiveQuotationBuilder />
        </div>
      </section>

      <PricingLiveChatWidget onStartEnquiry={onStartEnquiry} />

      {/* Floating Comparison Dock at bottom of Pricing Page */}
      <CompareFloatingDock
        selectedItems={selectedCompareItems}
        onOpenCompare={() => setIsCompareModalOpen(true)}
        onRemoveItem={handleRemoveCompareItem}
        onClearAll={handleClearCompare}
      />

      {/* Side-by-Side Comparison Modal */}
      <ServiceCompareModal
        isOpen={isCompareModalOpen}
        onClose={() => setIsCompareModalOpen(false)}
        selectedItems={selectedCompareItems}
        onRemoveItem={handleRemoveCompareItem}
        onClearAll={handleClearCompare}
        onSelectForQuotation={() => {
          document.getElementById('quotation-builder')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
        onStartEnquiry={onStartEnquiry}
      />

      {/* Quick Book Floating Dock */}
      {quickBookItems.length > 0 && (
        <div
          data-print-hide="true"
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40 max-w-xl w-[92%] sm:w-auto bg-[#1D1D1F]/95 text-white rounded-2xl p-3.5 shadow-2xl border border-white/10 backdrop-blur-xl flex items-center justify-between gap-4 animate-in slide-in-from-bottom-5 duration-300 print:hidden"
        >
          <div className="flex items-center gap-3 overflow-hidden">
            <span className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center text-xs font-mono-num font-bold text-white shrink-0">
              {quickBookItems.length}
            </span>
            <div className="space-y-0.5">
              <div className="text-xs font-bold text-white">Quick Book Summary</div>
              <div className="text-[11px] text-white/70 truncate max-w-[200px] sm:max-w-[300px]">
                {quickBookItems.map((i) => i.service).join(' · ')}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleClearQuickBook}
              className="text-xs text-white/60 hover:text-white px-2 py-1 transition-colors cursor-pointer"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => {
                document.getElementById('quotation-builder')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-[#1D1D1F] text-xs font-bold transition-all hover:bg-white/90 cursor-pointer shadow-sm"
            >
              <span>Open in Quotation Builder →</span>
            </button>
          </div>
        </div>
      )}

      {quickBookNotice && (
        <div
          data-print-hide="true"
          className="fixed top-24 left-1/2 -translate-x-1/2 z-50 p-3 rounded-2xl bg-[#1D1D1F] text-white text-xs shadow-xl border border-white/20 animate-in fade-in duration-200 print:hidden"
        >
          {quickBookNotice}
        </div>
      )}
    </div>
  );
}
