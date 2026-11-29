import { ArrowUp, ArrowUpRight, Bookmark, Globe, Mail, MessageCircle, Trash2, X } from 'lucide-react';
import { AppRoute, OFFICIAL_CONTACT } from '../data/akyinData';
import { useMarket } from '../context/MarketContext';
import { useRealtyShortlist } from '../context/RealtyShortlistContext';
import { useSiteConfig } from '../context/SiteConfigContext';
import { sanitizeHref } from '../utils/security';
import { AkyinLogo } from './AkyinLogo';
import { EditorialReveal } from './EditorialReveal';
import { GlassPanel } from './liquid-glass';
import { SocialLinks } from './SocialLinks';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
  onStartEnquiry?: (options: {
    category: string;
    vertical: string;
    enquiryType?: string;
  }) => void;
  onCopyLink?: () => void;
  copied?: boolean;
}

export function Footer({ onNavigate }: FooterProps) {
  const { settings } = useSiteConfig();
  const { regionLabel } = useMarket();
  const { items: wishlistItems, removeItem, clearAll } = useRealtyShortlist();
  const displayEmail = settings.contactEmail || OFFICIAL_CONTACT.email;
  const whatsappHref = sanitizeHref(OFFICIAL_CONTACT.whatsappUrl, OFFICIAL_CONTACT.whatsappChannelUrl);
  const safeEmailHref = sanitizeHref(`mailto:${displayEmail}`, `mailto:${OFFICIAL_CONTACT.email}`, true);
  const footerDescription =
    settings.footerTagline ||
    'A diversified business group working across marketing, publishing, technology, commerce and business solutions.';

  const handleLink = (e: React.MouseEvent, route: AppRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="surface-silver-gradient text-[#1D1D1F] border-t border-[#E8E8ED]">
      <EditorialReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 lg:pt-18 lg:pb-12">
        {/* Sophisticated 4-Column Apple-Inspired Liquid Glass Footer */}
        <GlassPanel className="p-7 sm:p-10 mb-10 print:hidden">
          {/* Brand & International Availability Bar */}
          <div className="pb-8 mb-8 border-b border-[#E8E8ED] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <AkyinLogo wordmark={settings.brandWordmark || 'AKYIN'} size="sm" showSubtext />
              <p className="text-sm font-semibold text-[#1D1D1F]">
                Building Ideas Into Businesses. Creating Lasting Opportunities.
              </p>
              <p className="text-xs text-[#6E6E73]">
                {footerDescription}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-xs bg-white/70 backdrop-blur-sm border border-[#E8E8ED] rounded-2xl px-4 py-3 shrink-0">
              <span className="font-semibold text-[#1D1D1F]">
                {OFFICIAL_CONTACT.regionIndicator}
              </span>
              <span className="hidden sm:inline text-[#A1A1A6]" aria-hidden="true">|</span>
              <span className="text-[#6E6E73]">
                {regionLabel}
              </span>
            </div>
          </div>

          {/* Local-State AKYIN Realty Wishlist Panel */}
          <div
            id="footer-wishlist"
            aria-label="Real Estate Wishlist Panel"
            className="mb-8 rounded-2xl bg-white/75 backdrop-blur-sm border border-[#E8E8ED] p-5 space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-[#F5F5F7] border border-[#E8E8ED] flex items-center justify-center text-[#1D1D1F] shrink-0">
                  <Bookmark className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#1D1D1F]">
                    Realty Wishlist{' '}
                    <span className="font-mono-num text-xs font-semibold text-[#6E6E73]">
                      ({wishlistItems.length})
                    </span>
                  </h3>
                  <p className="text-xs text-[#6E6E73]">
                    {wishlistItems.length > 0
                      ? 'Shortlisted property categories and campaign types saved in local browser state.'
                      : 'Shortlist property categories or campaign types on AKYIN Realty to build your consultation brief.'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {wishlistItems.length > 0 ? (
                  <>
                    <button
                      type="button"
                      onClick={() => onNavigate('/marketing/real-estate#realty-consultation' as AppRoute)}
                      className="px-3.5 py-1.5 rounded-full bg-[#1D1D1F] text-[#FFFFFF] text-xs font-semibold hover:bg-[#3A3A3F] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Enquire With Wishlist &rarr;
                    </button>
                    <button
                      type="button"
                      onClick={clearAll}
                      aria-label="Clear all saved wishlist items"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#F5F5F7] border border-[#E8E8ED] text-xs font-medium text-[#6E6E73] hover:text-[#1D1D1F] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Trash2 className="w-3 h-3" aria-hidden="true" />
                      <span>Clear</span>
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate('/marketing/real-estate#realty-shortlist' as AppRoute)}
                    className="px-3.5 py-1.5 rounded-full bg-[#F5F5F7] border border-[#E8E8ED] text-xs font-semibold text-[#1D1D1F] hover:bg-[#ECECF0] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Open Realty Shortlist &rarr;
                  </button>
                )}
              </div>
            </div>

            {wishlistItems.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2 border-t border-[#E8E8ED]">
                {wishlistItems.map((entry) => (
                  <div
                    key={entry.id}
                    className="rounded-xl bg-[#F5F5F7] border border-[#E8E8ED] px-3.5 py-2.5 flex items-start justify-between gap-2.5"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-[#6E6E73]">
                        {entry.kind} · {entry.market === 'UAE' ? 'UAE (AED)' : 'India (INR)'}
                      </p>
                      <p className="text-xs font-bold text-[#1D1D1F] truncate">{entry.title}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(entry.id)}
                      aria-label={`Remove ${entry.title} from wishlist`}
                      className="p-1 rounded-lg text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-[#E8E8ED] transition-colors cursor-pointer shrink-0"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* COLUMN 1 – AKYIN VENTURES (4 PRIMARY VENTURES) */}
            <div className="space-y-4">
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                AKYIN Ventures
              </h3>
              <ul className="space-y-2.5 text-sm text-[#1D1D1F]">
                <li>
                  <a
                    href="/ventures/store"
                    onClick={(e) => handleLink(e, '/ventures/store')}
                    className="hover:text-[#3A3A3F] transition-colors"
                  >
                    Thrift Store (AKYIN Store)
                  </a>
                </li>
                <li>
                  <a
                    href="/ventures/aicalc"
                    onClick={(e) => handleLink(e, '/ventures/aicalc')}
                    className="inline-flex items-center gap-1.5 hover:text-[#3A3A3F] transition-colors"
                  >
                    <span>AICalc</span>
                    <ArrowUpRight className="w-3 h-3 text-[#A1A1A6]" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href="/ventures/kartigo"
                    onClick={(e) => handleLink(e, '/ventures/kartigo')}
                    className="hover:text-[#3A3A3F] transition-colors"
                  >
                    Kartigo
                  </a>
                </li>
                <li>
                  <a
                    href="/ventures/biznxt"
                    onClick={(e) => handleLink(e, '/ventures/biznxt')}
                    className="hover:text-[#3A3A3F] transition-colors"
                  >
                    BizNXT
                  </a>
                </li>
                <li className="pt-2 border-t border-[#E8E8ED]">
                  <a
                    href="/ventures"
                    onClick={(e) => handleLink(e, '/ventures')}
                    className="text-xs font-semibold text-[#1D1D1F] hover:underline"
                  >
                    All Primary Ventures &rarr;
                  </a>
                </li>
                <li>
                  <a
                    href="/about"
                    onClick={(e) => handleLink(e, '/about')}
                    className="text-xs text-[#6E6E73] hover:text-[#1D1D1F] transition-colors"
                  >
                    About AKYIN Ventures
                  </a>
                </li>
              </ul>
            </div>

            {/* COLUMN 2 – DIGITAL PRODUCTS & PARTNERS */}
            <div className="space-y-4">
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                Digital Products &amp; Partners
              </h3>
              <ul className="space-y-2.5 text-sm text-[#1D1D1F]">
                <li>
                  <a
                    href="/digital-products"
                    onClick={(e) => handleLink(e, '/digital-products')}
                    className="hover:text-[#3A3A3F] transition-colors"
                  >
                    Digital Products Overview
                  </a>
                </li>
                <li>
                  <a
                    href="/digital-products#ebooks-catalog"
                    onClick={(e) => handleLink(e, '/digital-products#ebooks-catalog' as AppRoute)}
                    className="text-xs text-[#6E6E73] hover:text-[#1D1D1F] transition-colors"
                  >
                    ↳ E-books (Amazon &amp; Google Play)
                  </a>
                </li>
                <li>
                  <a
                    href="/digital-products#pdf-products"
                    onClick={(e) => handleLink(e, '/digital-products#pdf-products' as AppRoute)}
                    className="text-xs text-[#6E6E73] hover:text-[#1D1D1F] transition-colors"
                  >
                    ↳ PDF Products (Gumroad)
                  </a>
                </li>
                <li>
                  <a
                    href="/digital-products#digital-bundles"
                    onClick={(e) => handleLink(e, '/digital-products#digital-bundles' as AppRoute)}
                    className="text-xs text-[#6E6E73] hover:text-[#1D1D1F] transition-colors"
                  >
                    ↳ Digital Bundles
                  </a>
                </li>
                <li className="pt-2 border-t border-[#E8E8ED]">
                  <a
                    href="/partners"
                    onClick={(e) => handleLink(e, '/partners')}
                    className="font-medium hover:text-[#3A3A3F] transition-colors"
                  >
                    AKYIN Partners Directory
                  </a>
                </li>
                <li>
                  <a
                    href="/partners#become-a-partner"
                    onClick={(e) => handleLink(e, '/partners#become-a-partner' as AppRoute)}
                    className="text-xs font-semibold text-[#1D1D1F] hover:underline"
                  >
                    Become a Partner &rarr;
                  </a>
                </li>
              </ul>
            </div>

            {/* COLUMN 3 – AKYIN MARKETING & TOOLS */}
            <div className="space-y-4">
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                AKYIN Marketing &amp; Tools
              </h3>
              <ul className="space-y-2.5 text-sm text-[#1D1D1F]">
                <li>
                  <a
                    href="/marketing"
                    onClick={(e) => handleLink(e, '/marketing')}
                    className="hover:text-[#3A3A3F] transition-colors"
                  >
                    Marketing Division Overview
                  </a>
                </li>
                <li>
                  <a
                    href="/marketing/automotive"
                    onClick={(e) => handleLink(e, '/marketing/automotive')}
                    className="hover:text-[#3A3A3F] transition-colors"
                  >
                    Automotive Marketing
                  </a>
                </li>
                <li>
                  <a
                    href="/marketing/business"
                    onClick={(e) => handleLink(e, '/marketing/business')}
                    className="hover:text-[#3A3A3F] transition-colors"
                  >
                    Business Marketing &amp; TSM
                  </a>
                </li>
                <li>
                  <a
                    href="/marketing/real-estate"
                    onClick={(e) => handleLink(e, '/marketing/real-estate')}
                    className="hover:text-[#3A3A3F] transition-colors"
                  >
                    AKYIN Realty (India &amp; UAE)
                  </a>
                </li>
                <li>
                  <a
                    href="/advisory"
                    onClick={(e) => handleLink(e, '/advisory')}
                    className="hover:text-[#3A3A3F] transition-colors"
                  >
                    1-on-1 Business Advisory
                  </a>
                </li>
                <li>
                  <a
                    href="/tools"
                    onClick={(e) => handleLink(e, '/tools')}
                    className="hover:text-[#3A3A3F] transition-colors"
                  >
                    Business Tools (20 Calculators)
                  </a>
                </li>
                <li className="pt-2 border-t border-[#E8E8ED]">
                  <a
                    href="/pricing"
                    onClick={(e) => handleLink(e, '/pricing')}
                    className="text-xs font-semibold text-[#1D1D1F] hover:underline"
                  >
                    Pricing &amp; Rate Card &rarr;
                  </a>
                </li>
              </ul>
            </div>

            {/* COLUMN 4 – CONTACT & SOCIAL MEDIA */}
            <div className="space-y-5">
              <div className="space-y-3">
                <h3 className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  Contact &amp; Social Media
                </h3>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#1D1D1F] hover:text-[#1D1D1F] transition-colors font-medium"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#1D1D1F] shrink-0" aria-hidden="true" />
                      <span>WhatsApp Connect</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#A1A1A6]" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={safeEmailHref}
                      className="inline-flex items-center gap-2 text-[#1D1D1F] hover:text-[#1D1D1F] transition-colors font-medium break-all"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#1D1D1F] shrink-0" aria-hidden="true" />
                      <span>{displayEmail}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="/contact"
                      onClick={(e) => handleLink(e, '/contact')}
                      className="inline-flex items-center gap-2 text-[#1D1D1F] hover:text-[#1D1D1F] transition-colors font-medium"
                    >
                      <Globe className="w-3.5 h-3.5 text-[#1D1D1F] shrink-0" aria-hidden="true" />
                      <span>Enquiry &amp; Office Desk</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#A1A1A6]" aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-[#E8E8ED] space-y-3">
                <h4 className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  Follow AKYIN
                </h4>
                <SocialLinks variant="compact" />
              </div>
            </div>
          </div>
        </GlassPanel>

        {/* Bottom Copyright Bar */}
        <div className="pt-4 border-t border-[#E8E8ED] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6E6E73]">
          <p className="text-[#1D1D1F] font-medium">
            © 2026 AKYIN. All Rights Reserved.
          </p>

          <p className="hidden print:block text-[#1D1D1F]">
            https://akyin.com · {displayEmail} · WhatsApp Connect
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 print:hidden">
            <a
              href="/privacy"
              onClick={(e) => handleLink(e, '/privacy')}
              className="hover:text-[#1D1D1F] transition-colors"
            >
              Privacy Policy
            </a>
            <span aria-hidden="true" className="text-[#A1A1A6]">·</span>
            <a
              href="/terms"
              onClick={(e) => handleLink(e, '/terms')}
              className="hover:text-[#1D1D1F] transition-colors"
            >
              Terms &amp; Conditions
            </a>
            <span aria-hidden="true" className="text-[#A1A1A6]">·</span>
            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Scroll back to top of page"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full liquid-glass-cta text-[11px] font-semibold text-[#1D1D1F] hover:border-[#1D1D1F]/35 transition-all cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3 h-3" aria-hidden="true" />
            </button>
          </div>
        </div>
      </EditorialReveal>
    </footer>
  );
}
