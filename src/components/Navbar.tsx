import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Clock, Menu, Search, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AppRoute,
  DIGITAL_PRODUCT_CATEGORY_SPECS,
  OFFICIAL_CONTACT,
  PRIMARY_VENTURES,
  SERVICE_MARKETPLACE_CATEGORIES,
} from '../data/akyinData';
import { ServiceCategoryRecord, SuiteServiceItem, suiteApi } from '../services/suiteApi';
import { useMarket } from '../context/MarketContext';
import { useSiteConfig } from '../context/SiteConfigContext';
import { isSafeImageSrc } from '../utils/security';
import {
  generatePortalSearchIndex,
  generateServiceSearchIndex,
  HighlightText,
} from '../utils/serviceSearchIndex';
import { useSearch } from '../hooks/useSearch';
import { useRecentSearches } from '../hooks/useRecentSearches';
import { AkyinLogo } from './AkyinLogo';
import { HeaderSearch } from './HeaderSearch';
import {
  GlassButton,
  GlassDropdown,
  GlassNavigation,
  LiquidGlassHeader,
} from './liquid-glass';
import { SocialLinks } from './SocialLinks';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onNavigateEcosystem: () => void;
}

const FALLBACK_MENU_SERVICES: Array<{ slug: string; name: string; category: string }> = [
  { slug: 'automotive-marketing', name: 'Automotive Dealership Marketing & Sales Strategy', category: 'Automotive Marketing' },
  { slug: 'test-drive-lead-generation', name: 'Test-Drive Lead Generation', category: 'Automotive Marketing' },
  { slug: 'lead-generation', name: 'Online Lead Generation Campaigns', category: 'Digital Marketing' },
  { slug: 'meta-ads-management', name: 'Meta Ads Management', category: 'Digital Marketing' },
  { slug: 'google-ads-management', name: 'Google Ads Management', category: 'Digital Marketing' },
  { slug: 'social-media-management', name: 'Instagram & Facebook Management', category: 'Social Media Management' },
  { slug: 'logo-design', name: 'Logo Design', category: 'Creative and Graphic Design' },
  { slug: 'youtube-thumbnail-design', name: 'YouTube & Social Media Thumbnail Design', category: 'Creative and Graphic Design' },
  { slug: 'script-writing', name: 'Script Writing', category: 'Video and Content Services' },
  { slug: 'presentation-design', name: 'PowerPoint Presentation Design', category: 'Business Documents and Presentations' },
  { slug: 'excel-reporting', name: 'Excel Reports & Automation', category: 'Excel and Reporting Services' },
  { slug: 'bulk-sms', name: 'Bulk SMS Marketing', category: 'Messaging and Communication' },
  { slug: 'whatsapp-business-setup', name: 'WhatsApp Business Messaging Setup', category: 'Messaging and Communication' },
  { slug: 'lead-filtering', name: 'Lead Filtering & Qualification', category: 'Lead Management and CRM' },
  { slug: 'business-advisory-session', name: '1-on-1 Business Advisory Session', category: 'Business Consulting and Training' },
  { slug: 'commercial-dealership-sales-training', name: 'Commercial & Dealership Sales Training', category: 'Business Consulting and Training' },
];

export function Navbar({
  currentRoute,
  onNavigate,
}: NavbarProps) {
  const { settings } = useSiteConfig();
  const { market, setMarket } = useMarket();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [digitalDropdownOpen, setDigitalDropdownOpen] = useState(false);
  const [partnersDropdownOpen, setPartnersDropdownOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileExpandedCategory, setMobileExpandedCategory] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const [catalogServices, setCatalogServices] = useState<SuiteServiceItem[]>([]);
  const [catalogCategories, setCatalogCategories] = useState<ServiceCategoryRecord[]>([]);

  // Client-side instant portal search (ventures, services, business tools) + service-only filters
  const serviceSearchIndex = useMemo(
    () => generateServiceSearchIndex(catalogServices.length > 0 ? catalogServices : null),
    [catalogServices]
  );
  const portalSearchIndex = useMemo(
    () => generatePortalSearchIndex(catalogServices.length > 0 ? catalogServices : null),
    [catalogServices]
  );
  const navHeaderSearch = useSearch(portalSearchIndex, { limit: 10 });
  const megaSearch = useSearch(serviceSearchIndex, { limit: 12 });
  const mobileSearch = useSearch(serviceSearchIndex, { limit: 8 });

  const [navDropdownOpen, setNavDropdownOpen] = useState(false);
  const [megaDropdownOpen, setMegaDropdownOpen] = useState(false);
  const [activeNavIdx, setActiveNavIdx] = useState(-1);

  const {
    recentSearches,
    addRecentSearch,
    removeRecentSearch,
    clearRecentSearches,
  } = useRecentSearches('akyin_navbar_recent_searches', 5);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const digitalDropdownRef = useRef<HTMLDivElement>(null);
  const partnersDropdownRef = useRef<HTMLDivElement>(null);
  const servicesButtonRef = useRef<HTMLDivElement>(null);
  const megaMenuPanelRef = useRef<HTMLDivElement>(null);
  const megaSearchInputRef = useRef<HTMLInputElement>(null);
  const navSearchContainerRef = useRef<HTMLDivElement>(null);
  const navSearchInputRef = useRef<HTMLInputElement>(null);
  const megaSearchContainerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setActiveNavIdx(-1);
  }, [navHeaderSearch.query, navDropdownOpen]);

  useEffect(() => {
    let active = true;
    suiteApi
      .fetchPublicServices()
      .then((res) => {
        if (!active) return;
        setCatalogServices(res.services || []);
        setCatalogCategories(res.categoryRecords || []);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (dropdownRef.current && !dropdownRef.current.contains(target)) {
        setDropdownOpen(false);
      }
      if (digitalDropdownRef.current && !digitalDropdownRef.current.contains(target)) {
        setDigitalDropdownOpen(false);
      }
      if (partnersDropdownRef.current && !partnersDropdownRef.current.contains(target)) {
        setPartnersDropdownOpen(false);
      }
      if (navSearchContainerRef.current && !navSearchContainerRef.current.contains(target)) {
        setNavDropdownOpen(false);
      }
      if (megaSearchContainerRef.current && !megaSearchContainerRef.current.contains(target)) {
        setMegaDropdownOpen(false);
      }
      const insideServicesBtn = servicesButtonRef.current?.contains(target);
      const insideMegaPanel = megaMenuPanelRef.current?.contains(target);
      if (!insideServicesBtn && !insideMegaPanel) {
        setServicesMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setDigitalDropdownOpen(false);
        setPartnersDropdownOpen(false);
        setServicesMenuOpen(false);
        setMobileMenuOpen(false);
        setSearchOpen(false);
        setNavDropdownOpen(false);
        setMegaDropdownOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setDropdownOpen(false);
        setDigitalDropdownOpen(false);
        setPartnersDropdownOpen(false);
        setServicesMenuOpen(false);
        setMobileMenuOpen(false);
        setNavDropdownOpen(true);
        navSearchInputRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const navigateTo = (route: AppRoute) => {
    setDropdownOpen(false);
    setDigitalDropdownOpen(false);
    setPartnersDropdownOpen(false);
    setServicesMenuOpen(false);
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
    setNavDropdownOpen(false);
    setMegaDropdownOpen(false);
    navHeaderSearch.clearQuery();
    megaSearch.clearQuery();
    mobileSearch.clearQuery();
    onNavigate(route);
  };

  const navigateToQuote = (_serviceName?: string) => {
    setDropdownOpen(false);
    setDigitalDropdownOpen(false);
    setPartnersDropdownOpen(false);
    setServicesMenuOpen(false);
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
    setNavDropdownOpen(false);
    setMegaDropdownOpen(false);
    onNavigate('/pricing#quotation-builder' as AppRoute);
  };

  const commitNavSearchTerm = (term?: string) => {
    const clean = (term ?? navHeaderSearch.query).trim();
    if (clean.length > 0) {
      addRecentSearch(clean);
    }
  };

  const orderedCategories = useMemo(() => {
    if (catalogCategories.length > 0) {
      return catalogCategories
        .filter((c) => c.active)
        .slice()
        .sort((a, b) => (a.menuOrder ?? a.sortOrder) - (b.menuOrder ?? b.sortOrder))
        .map((c) => c.name);
    }
    return [...SERVICE_MARKETPLACE_CATEGORIES];
  }, [catalogCategories]);

  const menuServicesPool = useMemo(() => {
    if (catalogServices.length > 0) {
      return catalogServices
        .filter((s) => s.active && s.showInMenu !== false && Boolean(s.slug))
        .slice()
        .sort((a, b) => (a.menuOrder ?? a.sortOrder) - (b.menuOrder ?? b.sortOrder))
        .map((s) => ({
          slug: s.slug,
          name: s.name,
          category: s.category,
          description: s.description,
        }));
    }
    return FALLBACK_MENU_SERVICES.map((item) => ({ ...item, description: '' }));
  }, [catalogServices]);

  const servicesByCategory = useMemo(() => {
    const grouped: Record<string, Array<{ slug: string; name: string; category: string }>> = {};
    for (const cat of orderedCategories) {
      grouped[cat] = [];
    }
    for (const svc of menuServicesPool) {
      if (!grouped[svc.category]) grouped[svc.category] = [];
      grouped[svc.category].push(svc);
    }
    return grouped;
  }, [orderedCategories, menuServicesPool]);

  const visibleMegaCategories = useMemo(() => {
    if (!megaSearch.hasQuery) return orderedCategories;
    return orderedCategories.filter((cat) =>
      (servicesByCategory[cat] || []).some((svc) => megaSearch.isMatchingItem(svc))
    );
  }, [orderedCategories, servicesByCategory, megaSearch]);

  const isVentureActive =
    currentRoute === '/ventures' ||
    currentRoute === '/ventures/store' ||
    currentRoute === '/ventures/aicalc' ||
    currentRoute === '/ventures/kartigo' ||
    currentRoute === '/ventures/biznxt';

  const isDigitalProductsActive =
    currentRoute === '/digital-products' ||
    currentRoute === '/ventures/publishing';

  const isServicesActive =
    currentRoute === '/marketing' ||
    currentRoute === '/ventures/marketing' ||
    currentRoute === '/marketing/automotive' ||
    currentRoute === '/marketing/business' ||
    currentRoute === '/marketing/real-estate' ||
    currentRoute === '/pricing' ||
    currentRoute === '/tools' ||
    currentRoute.startsWith('/services/');

  const isPartnersActive =
    currentRoute === '/partners' ||
    currentRoute === '/ventures/budget-bazaar';

  const linkClass = (isActive: boolean) =>
    `relative px-2 xl:px-2.5 py-1.5 rounded-full text-[12px] xl:text-[13px] font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] ${
      isActive
        ? 'frosted-glass-pill text-[#1D1D1F] font-semibold shadow-[0_2px_10px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,1)] border border-white/95'
        : 'text-[#1D1D1F]/85 hover:text-[#1D1D1F] hover:bg-white/70'
    }`;

  return (
    <>
      <LiquidGlassHeader
        scrolled={scrolled}
        className="border-b border-[#E8E8ED]/90"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 lg:h-16 flex items-center justify-between gap-3">
          {/* Left: Original AKYIN Logo */}
          <a
            href="/"
            aria-label="AKYIN Ventures Home"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/');
            }}
            className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] rounded-xl px-1 py-0.5 transition-opacity hover:opacity-85"
          >
            {settings.logoUrl && isSafeImageSrc(settings.logoUrl) ? (
              <img
                src={settings.logoUrl}
                alt={settings.brandWordmark || 'AKYIN'}
                className="h-7 w-auto object-contain"
              />
            ) : (
              <AkyinLogo wordmark={settings.brandWordmark || 'AKYIN'} size="sm" />
            )}
          </a>

          {/* Center: 4 Corporate Divisions + Core Navigation */}
          <GlassNavigation ariaLabel="Primary navigation" className="gap-0.5">
            <a
              href="/"
              aria-current={currentRoute === '/' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/');
              }}
              className={linkClass(currentRoute === '/')}
            >
              Home
            </a>

            {/* 1. AKYIN Ventures Dropdown (4 Primary Ventures) */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => {
                setDropdownOpen(true);
                setDigitalDropdownOpen(false);
                setPartnersDropdownOpen(false);
                setServicesMenuOpen(false);
              }}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                aria-expanded={dropdownOpen}
                aria-haspopup="menu"
                onClick={() => {
                  setDropdownOpen((prev) => !prev);
                  setDigitalDropdownOpen(false);
                  setPartnersDropdownOpen(false);
                  setServicesMenuOpen(false);
                }}
                className={`inline-flex items-center gap-1 ${linkClass(isVentureActive)}`}
              >
                <span>AKYIN Ventures</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <GlassDropdown open={dropdownOpen} className="w-76">
                <div className="space-y-0.5">
                  {PRIMARY_VENTURES.map((venture) => (
                    <a
                      key={venture.id}
                      role="menuitem"
                      href={venture.route}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(venture.route);
                      }}
                      className={`block px-3.5 py-2 rounded-xl transition-all ${
                        currentRoute === venture.route
                          ? 'frosted-glass text-[#1D1D1F] font-semibold shadow-xs'
                          : 'hover:bg-white/85 text-[#1D1D1F]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold">{venture.name}</span>
                        <span
                          className={`font-mono-num text-[11px] ${
                            currentRoute === venture.route
                              ? 'text-[#1D1D1F] font-bold'
                              : 'text-[#6E6E73]'
                          }`}
                        >
                          {venture.code}
                        </span>
                      </div>
                      <p className="text-[11px] mt-0.5 truncate text-[#6E6E73]">
                        {venture.sector}
                      </p>
                    </a>
                  ))}

                  <div className="pt-1.5 mt-1.5 border-t border-[#E8E8ED]">
                    <a
                      href="/ventures"
                      role="menuitem"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo('/ventures');
                      }}
                      className="block px-3.5 py-2 rounded-xl text-xs font-semibold text-[#1D1D1F] hover:bg-white/90 transition-colors"
                    >
                      All 4 Primary Ventures &rarr;
                    </a>
                  </div>
                </div>
              </GlassDropdown>
            </div>

            {/* 2. Digital Products Dropdown (3 Categories) */}
            <div
              ref={digitalDropdownRef}
              className="relative"
              onMouseEnter={() => {
                setDigitalDropdownOpen(true);
                setDropdownOpen(false);
                setPartnersDropdownOpen(false);
                setServicesMenuOpen(false);
              }}
              onMouseLeave={() => setDigitalDropdownOpen(false)}
            >
              <button
                type="button"
                aria-expanded={digitalDropdownOpen}
                aria-haspopup="menu"
                onClick={() => {
                  setDigitalDropdownOpen((prev) => !prev);
                  setDropdownOpen(false);
                  setPartnersDropdownOpen(false);
                  setServicesMenuOpen(false);
                }}
                className={`inline-flex items-center gap-1 ${linkClass(isDigitalProductsActive)}`}
              >
                <span>Digital Products</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    digitalDropdownOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <GlassDropdown open={digitalDropdownOpen} className="w-76">
                <div className="space-y-0.5">
                  {DIGITAL_PRODUCT_CATEGORY_SPECS.map((cat) => {
                    const hashTarget =
                      cat.id === 'ebooks'
                        ? ('/digital-products#ebooks-catalog' as AppRoute)
                        : cat.id === 'pdf-products'
                          ? ('/digital-products#pdf-products' as AppRoute)
                          : ('/digital-products#digital-bundles' as AppRoute);
                    return (
                      <a
                        key={cat.id}
                        role="menuitem"
                        href={hashTarget}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo(hashTarget);
                        }}
                        className="block px-3.5 py-2 rounded-xl hover:bg-white/85 text-[#1D1D1F] transition-all"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold">{cat.label}</span>
                          <span className="font-mono-num text-[11px] text-[#6E6E73]">{cat.number}</span>
                        </div>
                        <p className="text-[11px] mt-0.5 truncate text-[#6E6E73]">
                          {cat.headline}
                        </p>
                      </a>
                    );
                  })}

                  <div className="pt-1.5 mt-1.5 border-t border-[#E8E8ED] space-y-0.5">
                    <a
                      href="/digital-products"
                      role="menuitem"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo('/digital-products');
                      }}
                      className="block px-3.5 py-2 rounded-xl text-xs font-semibold text-[#1D1D1F] hover:bg-white/90 transition-colors"
                    >
                      All Digital Products &rarr;
                    </a>
                    <a
                      href="/ventures/publishing"
                      role="menuitem"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo('/ventures/publishing');
                      }}
                      className="block px-3.5 py-1.5 rounded-xl text-[11px] font-medium text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-white/80 transition-colors"
                    >
                      AKYIN Publishing Storefront Archive
                    </a>
                  </div>
                </div>
              </GlassDropdown>
            </div>

            {/* 3. AKYIN Marketing (Mega-Menu: 3 Industry Categories + 10 Service Categories + TSM + Pricing) */}
            <div
              ref={servicesButtonRef}
              className="relative"
              onMouseEnter={() => {
                setServicesMenuOpen(true);
                setDropdownOpen(false);
                setDigitalDropdownOpen(false);
                setPartnersDropdownOpen(false);
              }}
            >
              <button
                type="button"
                aria-expanded={servicesMenuOpen}
                aria-haspopup="menu"
                onClick={() => {
                  setServicesMenuOpen((prev) => {
                    const next = !prev;
                    if (next) {
                      setTimeout(() => megaSearchInputRef.current?.focus(), 40);
                    }
                    return next;
                  });
                  setDropdownOpen(false);
                  setDigitalDropdownOpen(false);
                  setPartnersDropdownOpen(false);
                }}
                className={`inline-flex items-center gap-1 ${linkClass(isServicesActive)}`}
              >
                <span>Marketing</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesMenuOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* 4. AKYIN Partners Dropdown */}
            <div
              ref={partnersDropdownRef}
              className="relative"
              onMouseEnter={() => {
                setPartnersDropdownOpen(true);
                setDropdownOpen(false);
                setDigitalDropdownOpen(false);
                setServicesMenuOpen(false);
              }}
              onMouseLeave={() => setPartnersDropdownOpen(false)}
            >
              <button
                type="button"
                aria-expanded={partnersDropdownOpen}
                aria-haspopup="menu"
                onClick={() => {
                  setPartnersDropdownOpen((prev) => !prev);
                  setDropdownOpen(false);
                  setDigitalDropdownOpen(false);
                  setServicesMenuOpen(false);
                }}
                className={`inline-flex items-center gap-1 ${linkClass(isPartnersActive)}`}
              >
                <span>Partners</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    partnersDropdownOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <GlassDropdown open={partnersDropdownOpen} className="w-72">
                <div className="space-y-0.5">
                  <a
                    role="menuitem"
                    href="/partners"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('/partners');
                    }}
                    className={`block px-3.5 py-2 rounded-xl transition-all ${
                      currentRoute === '/partners'
                        ? 'frosted-glass text-[#1D1D1F] font-semibold shadow-xs'
                        : 'hover:bg-white/85 text-[#1D1D1F]'
                    }`}
                  >
                    <span className="text-xs font-semibold block">Verified Partner Network</span>
                    <span className="text-[11px] text-[#6E6E73] block mt-0.5">
                      BudgetBazaar, Autoclub, Arusoco SG &amp; more
                    </span>
                  </a>
                  <a
                    role="menuitem"
                    href="/partners#become-a-partner"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('/partners#become-a-partner' as AppRoute);
                    }}
                    className="block px-3.5 py-2 rounded-xl hover:bg-white/85 text-[#1D1D1F] transition-all"
                  >
                    <span className="text-xs font-semibold block">Become a Partner &rarr;</span>
                    <span className="text-[11px] text-[#6E6E73] block mt-0.5">
                      Submit a commercial collaboration brief
                    </span>
                  </a>
                </div>
              </GlassDropdown>
            </div>

            <a
              href="/about"
              aria-current={currentRoute === '/about' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/about');
              }}
              className={linkClass(currentRoute === '/about')}
            >
              About
            </a>

            <a
              href="/contact"
              aria-current={currentRoute === '/contact' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/contact');
              }}
              className={linkClass(currentRoute === '/contact')}
            >
              Contact
            </a>
          </GlassNavigation>

          {/* Right: Market Switcher + Integrated Search Bar + Primary Let's Connect CTA */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Compact Desktop India / UAE Market & Currency Switcher */}
            <div
              role="group"
              aria-label="Global India and UAE market switcher"
              className="hidden sm:inline-flex items-center p-0.5 rounded-full bg-white/85 border border-[#E8E8ED] shadow-2xs shrink-0"
            >
              <button
                type="button"
                data-market-option="INDIA"
                aria-pressed={market === 'INDIA'}
                aria-label="Switch to India market (INR)"
                onClick={() => setMarket('INDIA')}
                title="India Market · INR (₹)"
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  market === 'INDIA'
                    ? 'bg-[#1D1D1F] text-white shadow-xs'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                <span aria-hidden="true">🇮🇳 </span>
                <span className="hidden xl:inline">India · ₹</span>
                <span className="xl:hidden">IN · ₹</span>
              </button>
              <button
                type="button"
                data-market-option="UAE"
                aria-pressed={market === 'UAE'}
                aria-label="Switch to UAE market (AED)"
                onClick={() => setMarket('UAE')}
                title="UAE Market · AED"
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  market === 'UAE'
                    ? 'bg-[#1D1D1F] text-white shadow-xs'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                <span aria-hidden="true">🇦🇪 </span>
                <span className="hidden xl:inline">UAE · AED</span>
                <span className="xl:hidden">AE · AED</span>
              </button>
            </div>

            {/* Integrated Desktop Navbar Search Bar with Absolute liquid-glass-dropdown */}
            <div ref={navSearchContainerRef} className="relative hidden md:block">
              <div className="relative flex items-center">
                <Search
                  className="w-3.5 h-3.5 text-[#6E6E73] absolute left-3 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  ref={navSearchInputRef}
                  type="search"
                  value={navHeaderSearch.query}
                  onChange={(e) => {
                    navHeaderSearch.setQuery(e.target.value);
                    setNavDropdownOpen(true);
                  }}
                  onFocus={() => {
                    setNavDropdownOpen(true);
                    setDropdownOpen(false);
                    setServicesMenuOpen(false);
                  }}
                  onBlur={(e) => {
                    const nextFocus = e.relatedTarget as Node | null;
                    if (!nextFocus || !navSearchContainerRef.current?.contains(nextFocus)) {
                      if (navHeaderSearch.query.trim().length >= 2) {
                        addRecentSearch(navHeaderSearch.query.trim());
                      }
                    }
                  }}
                  onKeyDown={(e) => {
                    const listLength = navHeaderSearch.hasQuery
                      ? navHeaderSearch.results.length
                      : recentSearches.length;

                    if (e.key === 'Escape') {
                      setNavDropdownOpen(false);
                      navSearchInputRef.current?.blur();
                    } else if (e.key === 'ArrowDown' && listLength > 0) {
                      e.preventDefault();
                      setNavDropdownOpen(true);
                      setActiveNavIdx((prev) => (prev + 1) % listLength);
                    } else if (e.key === 'ArrowUp' && listLength > 0) {
                      e.preventDefault();
                      setNavDropdownOpen(true);
                      setActiveNavIdx((prev) => (prev <= 0 ? listLength - 1 : prev - 1));
                    } else if (e.key === 'Enter') {
                      if (navHeaderSearch.hasQuery) {
                        if (navHeaderSearch.results.length > 0) {
                          e.preventDefault();
                          const target =
                            activeNavIdx >= 0 && navHeaderSearch.results[activeNavIdx]
                              ? navHeaderSearch.results[activeNavIdx]
                              : navHeaderSearch.results[0];
                          commitNavSearchTerm(navHeaderSearch.query);
                          setNavDropdownOpen(false);
                          navigateTo(target.url as AppRoute);
                        } else {
                          commitNavSearchTerm(navHeaderSearch.query);
                        }
                      } else if (
                        recentSearches.length > 0 &&
                        activeNavIdx >= 0 &&
                        recentSearches[activeNavIdx]
                      ) {
                        e.preventDefault();
                        const selectedRecent = recentSearches[activeNavIdx];
                        navHeaderSearch.setQuery(selectedRecent);
                        addRecentSearch(selectedRecent);
                      }
                    }
                  }}
                  placeholder="Search ventures, services, tools..."
                  aria-label="Search ventures, marketing services, and business tools"
                  aria-expanded={navDropdownOpen}
                  aria-controls="navbar-search-dropdown"
                  className="w-48 lg:w-60 xl:w-68 pl-8 pr-7 py-1.5 text-xs rounded-full border border-black/10 bg-white/75 hover:bg-white/95 focus:bg-white focus:w-56 lg:focus:w-64 xl:focus:w-72 focus:outline-none focus:ring-2 focus:ring-[#1D1D1F] transition-all text-[#1D1D1F] placeholder:text-[#86868B] shadow-xs"
                />
                {navHeaderSearch.hasQuery ? (
                  <button
                    type="button"
                    onClick={() => {
                      navHeaderSearch.clearQuery();
                      navSearchInputRef.current?.focus();
                    }}
                    aria-label="Clear search"
                    className="absolute right-2.5 text-[#6E6E73] hover:text-[#1D1D1F] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                ) : (
                  <kbd className="hidden xl:inline-flex items-center absolute right-2.5 px-1.5 py-0.5 text-[10px] font-mono text-[#86868B] bg-black/5 rounded pointer-events-none">
                    ⌘K
                  </kbd>
                )}
              </div>

              {/* Absolute liquid-glass-dropdown below input: Recent Searches when focused/empty, Highlighted Matches when typing */}
              <AnimatePresence>
                {navDropdownOpen && (
                  <motion.div
                    id="navbar-search-dropdown"
                    role="region"
                    aria-label={navHeaderSearch.hasQuery ? 'Service search results' : 'Recent searches'}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: 4 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-2 w-84 sm:w-92 xl:w-96 rounded-2xl liquid-glass-dropdown p-2.5 shadow-2xl z-50 border border-white/80 max-h-[75vh] overflow-y-auto"
                  >
                    {!navHeaderSearch.hasQuery ? (
                      <div className="space-y-1.5">
                        <div className="px-2.5 py-1.5 border-b border-black/5 flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#6E6E73]">
                            <Clock className="w-3 h-3" aria-hidden="true" />
                            <span>Recent Searches</span>
                          </span>
                          {recentSearches.length > 0 && (
                            <button
                              type="button"
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={() => {
                                clearRecentSearches();
                                navSearchInputRef.current?.focus();
                              }}
                              className="text-[11px] font-semibold text-[#6E6E73] hover:text-[#1D1D1F] cursor-pointer"
                            >
                              Clear
                            </button>
                          )}
                        </div>

                        {recentSearches.length > 0 ? (
                          <div className="py-0.5 space-y-0.5">
                            {recentSearches.map((term, idx) => (
                              <div
                                key={term}
                                className={`group flex items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 transition-all ${
                                  idx === activeNavIdx
                                    ? 'bg-white shadow-2xs border border-[#1D1D1F]/20'
                                    : 'hover:bg-white/85 border border-transparent'
                                }`}
                              >
                                <button
                                  type="button"
                                  onMouseDown={(e) => e.preventDefault()}
                                  onClick={() => {
                                    navHeaderSearch.setQuery(term);
                                    addRecentSearch(term);
                                    setNavDropdownOpen(true);
                                    navSearchInputRef.current?.focus();
                                  }}
                                  className="min-w-0 flex-1 flex items-center gap-2 text-left text-xs font-medium text-[#1D1D1F] hover:text-[#3A3A3F] cursor-pointer"
                                >
                                  <Clock className="w-3.5 h-3.5 text-[#86868B] shrink-0" aria-hidden="true" />
                                  <span className="truncate">{term}</span>
                                </button>
                                <button
                                  type="button"
                                  onMouseDown={(e) => e.preventDefault()}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    removeRecentSearch(term);
                                    navSearchInputRef.current?.focus();
                                  }}
                                  aria-label={`Remove ${term} from recent searches`}
                                  className="p-1 rounded-md text-[#86868B] hover:text-[#1D1D1F] hover:bg-black/5 opacity-70 group-hover:opacity-100 transition-opacity cursor-pointer"
                                >
                                  <X className="w-3 h-3" aria-hidden="true" />
                                </button>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="px-2.5 py-3 space-y-2">
                            <p className="text-xs text-[#6E6E73]">
                              No recent searches yet. Try a quick topic:
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {['Automotive Marketing', 'AICalc.in', 'ROI Calculator', 'Meta Ads'].map((sample) => (
                                <button
                                  key={sample}
                                  type="button"
                                  onMouseDown={(e) => e.preventDefault()}
                                  onClick={() => {
                                    navHeaderSearch.setQuery(sample);
                                    addRecentSearch(sample);
                                    navSearchInputRef.current?.focus();
                                  }}
                                  className="px-2.5 py-1 rounded-lg bg-white/85 hover:bg-white border border-black/10 text-[11px] font-medium text-[#1D1D1F] hover:text-[#3A3A3F] transition-colors cursor-pointer"
                                >
                                  {sample}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="pt-2 px-2.5 pb-1 border-t border-black/5 flex items-center justify-between text-[11px] text-[#86868B]">
                          <span>Last 5 searches · Session storage</span>
                          <button
                            type="button"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => {
                              setServicesMenuOpen(true);
                              setNavDropdownOpen(false);
                              setTimeout(() => megaSearchInputRef.current?.focus(), 40);
                            }}
                            className="font-medium text-[#1D1D1F] hover:underline cursor-pointer"
                          >
                            Browse All 10 Categories &rarr;
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="px-2.5 py-1.5 border-b border-black/5 flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6E6E73]">
                            Portal Matches ({navHeaderSearch.resultCount})
                          </span>
                          <button
                            type="button"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => {
                              commitNavSearchTerm(navHeaderSearch.query);
                              megaSearch.setQuery(navHeaderSearch.query);
                              setServicesMenuOpen(true);
                              setNavDropdownOpen(false);
                            }}
                            className="text-[11px] font-semibold text-[#1D1D1F] hover:underline cursor-pointer"
                          >
                            Filter Services Menu &rarr;
                          </button>
                        </div>

                        {navHeaderSearch.resultCount === 0 ? (
                          <div className="p-4 text-center space-y-2">
                            <p className="text-xs text-[#6E6E73]">
                              No ventures, services, or tools matched &ldquo;{navHeaderSearch.query}&rdquo;.
                            </p>
                            <button
                              type="button"
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={() => {
                                commitNavSearchTerm(navHeaderSearch.query);
                                navigateTo('/sitemap');
                              }}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D1D1F] hover:underline cursor-pointer"
                            >
                              <span>Browse Full Site Directory</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        ) : (
                          <div className="py-1 space-y-1">
                            {navHeaderSearch.results.map((item, idx) => {
                              const kindLabel =
                                item.kind === 'venture'
                                  ? 'Venture'
                                  : item.kind === 'tool'
                                    ? 'Tool'
                                    : 'Service';
                              const kindBadgeCls =
                                item.kind === 'venture'
                                  ? 'bg-[#1D1D1F] text-white border-[#1D1D1F]'
                                  : item.kind === 'tool'
                                    ? 'bg-[#F5F5F7] text-[#1D1D1F] border-[#D2D2D7]'
                                    : 'bg-[#1D1D1F]/8 text-[#1D1D1F] border-[#1D1D1F]/15';
                              return (
                                <div
                                  key={item.id}
                                  className={`group rounded-xl p-2 transition-all flex items-center justify-between gap-2 ${
                                    idx === activeNavIdx
                                      ? 'bg-white border border-[#1D1D1F]/25 shadow-2xs'
                                      : 'hover:bg-white/90 border border-transparent hover:border-[#1D1D1F]/20'
                                  }`}
                                >
                                  <a
                                    href={item.url}
                                    onMouseDown={(e) => e.preventDefault()}
                                    onClick={(e) => {
                                      e.preventDefault();
                                      commitNavSearchTerm(navHeaderSearch.query);
                                      setNavDropdownOpen(false);
                                      navigateTo(item.url as AppRoute);
                                    }}
                                    className="min-w-0 flex-1 block"
                                  >
                                    <div className="flex items-center gap-1.5">
                                      <span
                                        className={`inline-flex items-center px-1.5 py-0.5 rounded-md border text-[10px] font-semibold shrink-0 ${kindBadgeCls}`}
                                      >
                                        {kindLabel}
                                      </span>
                                      <p className="text-xs font-medium text-[#1D1D1F] group-hover:text-[#3A3A3F] transition-colors truncate">
                                        <HighlightText
                                          text={item.name}
                                          query={navHeaderSearch.query}
                                          highlightClassName="bg-[#E8E8ED] text-[#1D1D1F] font-bold rounded-xs px-0.5"
                                        />
                                      </p>
                                    </div>
                                    <div className="flex items-center gap-1.5 mt-0.5 text-[11px] text-[#6E6E73]">
                                      <span className="truncate">
                                        <HighlightText
                                          text={item.category}
                                          query={navHeaderSearch.query}
                                          highlightClassName="bg-[#E8E8ED] text-[#1D1D1F] font-bold rounded-xs px-0.5"
                                        />
                                      </span>
                                      {(item.oneTimePrice || item.monthlyPrice || item.packagePrice) && (
                                        <>
                                          <span>·</span>
                                          <span className="font-mono-num font-medium text-[#1D1D1F]">
                                            {item.oneTimePrice
                                              ? `₹${item.oneTimePrice.toLocaleString('en-IN')}`
                                              : item.monthlyPrice
                                              ? `₹${item.monthlyPrice.toLocaleString('en-IN')}/mo`
                                              : `₹${(item.packagePrice || 0).toLocaleString('en-IN')}`}
                                          </span>
                                        </>
                                      )}
                                    </div>
                                  </a>
                                  {item.kind === 'service' ? (
                                    <button
                                      type="button"
                                      onMouseDown={(e) => e.preventDefault()}
                                      onClick={() => {
                                        commitNavSearchTerm(navHeaderSearch.query);
                                        navigateToQuote(item.name);
                                      }}
                                      title={`Request Quote for ${item.name}`}
                                      className="shrink-0 px-2.5 py-1 text-[11px] font-semibold text-[#1D1D1F] bg-[#F5F5F7] hover:bg-[#1D1D1F] hover:text-white rounded-lg border border-[#1D1D1F]/20 transition-all cursor-pointer shadow-2xs"
                                    >
                                      Quote
                                    </button>
                                  ) : (
                                    <button
                                      type="button"
                                      onMouseDown={(e) => e.preventDefault()}
                                      onClick={() => {
                                        commitNavSearchTerm(navHeaderSearch.query);
                                        setNavDropdownOpen(false);
                                        navigateTo(item.url as AppRoute);
                                      }}
                                      className="shrink-0 px-2.5 py-1 text-[11px] font-semibold text-[#1D1D1F] bg-[#F5F5F7] hover:bg-[#1D1D1F] hover:text-white rounded-lg border border-[#E8E8ED] transition-all cursor-pointer"
                                    >
                                      Open
                                    </button>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}

                        <div className="pt-2 px-2.5 pb-1 border-t border-black/5 flex items-center justify-between text-[11px] text-[#86868B]">
                          <span>Ventures · Services · Business Tools</span>
                          <button
                            type="button"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => {
                              commitNavSearchTerm(navHeaderSearch.query);
                              navigateTo('/tools');
                            }}
                            className="font-medium text-[#1D1D1F] hover:underline cursor-pointer"
                          >
                            Open 20 Tools &rarr;
                          </button>
                        </div>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => {
                setDropdownOpen(false);
                setServicesMenuOpen(false);
                setMobileMenuOpen(false);
                setSearchOpen(true);
              }}
              aria-label="Search AKYIN Ventures and pages (Ctrl+K)"
              aria-expanded={searchOpen}
              aria-haspopup="dialog"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full liquid-glass-cta text-[#1D1D1F] hover:border-[#1D1D1F]/35 hover:text-[#3A3A3F] transition-all cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>

            <GlassButton
              variant="primary"
              size="sm"
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/contact');
              }}
              className="hidden sm:inline-flex hover:bg-[#3A3A3F]"
            >
              Let&apos;s Connect
            </GlassButton>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full liquid-glass-cta text-[#1D1D1F] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Desktop Searchable 10-Category Services Mega-Menu */}
        <AnimatePresence>
          {servicesMenuOpen && (
            <motion.div
              ref={megaMenuPanelRef}
              onMouseLeave={() => setServicesMenuOpen(false)}
              initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:block fixed top-14 lg:top-16 inset-x-0 z-50 px-4 sm:px-6 lg:px-8 pt-2 pointer-events-none"
            >
              <div className="max-w-6xl mx-auto pointer-events-auto rounded-3xl border border-[#E8E8ED] bg-white/95 backdrop-blur-2xl shadow-[0_24px_60px_rgba(0,0,0,0.14)] overflow-hidden">
                {/* Mega-Menu Search Bar Header with absolute liquid-glass-dropdown */}
                <div className="p-4 sm:px-6 border-b border-[#E8E8ED] flex items-center justify-between gap-4 bg-[#F5F5F7]/70">
                  <div ref={megaSearchContainerRef} className="relative flex-1 max-w-xl">
                    <Search
                      className="w-4 h-4 text-[#6E6E73] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      ref={megaSearchInputRef}
                      type="search"
                      value={megaSearch.query}
                      onChange={(e) => {
                        megaSearch.setQuery(e.target.value);
                        setMegaDropdownOpen(true);
                      }}
                      onFocus={() => setMegaDropdownOpen(true)}
                      placeholder="Search services, e.g. logo, leads, PPT..."
                      aria-label="Search standalone services"
                      className="w-full pl-10 pr-8 py-2 rounded-xl border border-[#D2D2D7] bg-white text-xs text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F]"
                    />
                    {megaSearch.hasQuery && (
                      <button
                        type="button"
                        onClick={() => {
                          megaSearch.clearQuery();
                          megaSearchInputRef.current?.focus();
                        }}
                        aria-label="Clear service search"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6E6E73] hover:text-[#1D1D1F] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}

                    {/* Absolute liquid-glass-dropdown below mega search input */}
                    <AnimatePresence>
                      {megaDropdownOpen && megaSearch.hasQuery && (
                        <motion.div
                          initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={shouldReduceMotion ? undefined : { opacity: 0, y: 4 }}
                          transition={{ duration: 0.15 }}
                          className="absolute left-0 right-0 top-full mt-2 rounded-2xl liquid-glass-dropdown p-2 shadow-2xl z-50 border border-white/90 max-h-[50vh] overflow-y-auto"
                        >
                          <div className="px-3 py-1.5 border-b border-black/5 flex items-center justify-between text-[11px] font-semibold text-[#6E6E73]">
                            <span>Instant Matches ({megaSearch.resultCount})</span>
                            <span className="text-[#86868B]">Also highlighted across 10 categories below</span>
                          </div>
                          {megaSearch.resultCount === 0 ? (
                            <div className="p-3 text-center text-xs text-[#6E6E73] space-y-1.5">
                              <p>No matching services found for &ldquo;{megaSearch.query}&rdquo;.</p>
                              <button
                                type="button"
                                onClick={() => {
                                  setMegaDropdownOpen(false);
                                  navigateToQuote();
                                }}
                                className="text-xs font-semibold text-[#1D1D1F] hover:underline cursor-pointer"
                              >
                                Request Custom Service Quote &rarr;
                              </button>
                            </div>
                          ) : (
                            <div className="py-1 space-y-1">
                              {megaSearch.results.slice(0, 6).map((svc) => (
                                <div
                                  key={svc.id}
                                  className="flex items-center justify-between gap-2 p-2 rounded-xl hover:bg-white/90 border border-transparent hover:border-[#1D1D1F]/20 transition-all"
                                >
                                    <a
                                      href={svc.url}
                                      onMouseDown={(e) => e.preventDefault()}
                                      onClick={(e) => {
                                        e.preventDefault();
                                        addRecentSearch(megaSearch.query.trim() || svc.name);
                                        setMegaDropdownOpen(false);
                                        navigateTo(svc.url as AppRoute);
                                      }}
                                      className="min-w-0 flex-1 block"
                                    >
                                        <p className="text-xs font-medium text-[#1D1D1F] truncate">
                                        <HighlightText
                                          text={svc.name}
                                          query={megaSearch.query}
                                          highlightClassName="bg-[#E8E8ED] text-[#1D1D1F] font-bold rounded-xs px-0.5"
                                        />
                                      </p>
                                      <p className="text-[11px] text-[#6E6E73] truncate">
                                        <HighlightText
                                          text={svc.category}
                                          query={megaSearch.query}
                                          highlightClassName="bg-[#E8E8ED] text-[#1D1D1F] font-bold rounded-xs px-0.5"
                                        />
                                      </p>
                                    </a>
                                    <button
                                      type="button"
                                      onMouseDown={(e) => e.preventDefault()}
                                      onClick={() => {
                                        addRecentSearch(megaSearch.query.trim() || svc.name);
                                        setMegaDropdownOpen(false);
                                        navigateToQuote(svc.name);
                                      }}
                                      className="shrink-0 px-2.5 py-1 text-[11px] font-semibold text-[#1D1D1F] bg-[#F5F5F7] hover:bg-[#1D1D1F] hover:text-white rounded-lg border border-[#1D1D1F]/20 transition-all cursor-pointer shadow-2xs"
                                    >
                                      Quote
                                    </button>
                                  </div>
                                ))}
                              </div>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="flex flex-wrap items-center gap-3.5 text-xs shrink-0">
                      <button
                        type="button"
                        onClick={() => navigateTo('/marketing')}
                        className="font-semibold text-[#1D1D1F] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Marketing Hub
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateTo('/marketing/automotive')}
                        className="font-semibold text-[#1D1D1F] hover:text-[#3A3A3F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Automotive
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateTo('/marketing/business')}
                        className="font-semibold text-[#1D1D1F] hover:text-[#3A3A3F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Businesses &amp; TSM
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateTo('/marketing/real-estate')}
                        className="font-semibold text-[#1D1D1F] hover:text-[#3A3A3F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        AKYIN Realty
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateToQuote()}
                        className="font-semibold text-[#1D1D1F] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Pricing &rarr;
                      </button>
                    </div>
                  </div>

                  {/* Filtered Search Results OR Full 10-Category Directory */}
                  <div className="p-5 sm:p-6 max-h-[62vh] overflow-y-auto">
                    {megaSearch.hasQuery && (
                      <div className="mb-4 rounded-2xl border border-[#E8E8ED] bg-[#F5F5F7] px-4 py-2.5 text-xs text-[#6E6E73] flex items-center justify-between gap-4">
                        {visibleMegaCategories.length === 0 ? (
                          <span>No matching services found for &ldquo;{megaSearch.query}&rdquo;.</span>
                        ) : (
                          <span>
                            Showing <strong className="text-[#1D1D1F]">{megaSearch.resultCount}</strong> filtered service match{megaSearch.resultCount === 1 ? '' : 'es'} across {visibleMegaCategories.length} categor{visibleMegaCategories.length === 1 ? 'y' : 'ies'}.
                          </span>
                        )}
                        <div className="flex items-center gap-3 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              megaSearch.clearQuery();
                              megaSearchInputRef.current?.focus();
                            }}
                            className="font-semibold text-[#1D1D1F] hover:underline cursor-pointer"
                          >
                            Clear Filter
                          </button>
                          <button
                            type="button"
                            onClick={() => navigateToQuote()}
                            className="font-semibold text-[#1D1D1F] hover:underline cursor-pointer"
                          >
                            Custom Quote &rarr;
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-2 lg:grid-cols-5 gap-x-5 gap-y-6">
                      {visibleMegaCategories.map((categoryName) => {
                        const items = servicesByCategory[categoryName] || [];
                        const matchingInCategory = items.filter((svc) =>
                          megaSearch.isMatchingItem(svc)
                        );
                        const hasMatches = matchingInCategory.length > 0;
                        const displayedItems = megaSearch.hasQuery
                          ? matchingInCategory
                          : items.slice(0, 5);

                        return (
                          <div key={categoryName} className="space-y-2 min-w-0">
                            <div className="flex items-center justify-between border-b border-[#E8E8ED] pb-1.5 gap-1">
                              <p
                                className={`text-[11px] font-bold uppercase tracking-[0.08em] leading-tight truncate ${
                                  hasMatches ? 'text-[#1D1D1F]' : 'text-[#3A3A3F]'
                                }`}
                              >
                                {categoryName}
                              </p>
                              {megaSearch.hasQuery && hasMatches && (
                                <span className="text-[10px] font-bold text-[#1D1D1F] bg-[#F5F5F7] border border-[#1D1D1F]/20 px-1.5 py-0.2 rounded-full shrink-0">
                                  {matchingInCategory.length}
                                </span>
                              )}
                            </div>
                            <ul className="space-y-1">
                              {displayedItems.map((svc) => {
                                const isMatch = megaSearch.hasQuery && megaSearch.isMatchingItem(svc);

                                return (
                                  <li key={svc.slug} className="transition-all duration-200">
                                    <div
                                      className={`group rounded-lg px-2 py-1 transition-all ${
                                        isMatch
                                          ? 'bg-gradient-to-r from-[#F5F5F7] via-white to-white border border-[#1D1D1F]/35 ring-2 ring-[#1D1D1F]/15 shadow-xs'
                                          : 'hover:bg-[#F5F5F7]/80'
                                      }`}
                                    >
                                      <div className="flex items-center justify-between gap-1.5">
                                        <a
                                          href={`/services/${svc.slug}`}
                                          onClick={(e) => {
                                            e.preventDefault();
                                            if (megaSearch.hasQuery) {
                                              addRecentSearch(megaSearch.query.trim());
                                            }
                                            navigateTo(`/services/${svc.slug}` as AppRoute);
                                          }}
                                          className={`block text-[12px] leading-snug truncate flex-1 ${
                                            isMatch
                                              ? 'text-[#1D1D1F] font-semibold'
                                              : currentRoute === `/services/${svc.slug}`
                                              ? 'text-[#1D1D1F] font-semibold'
                                              : 'text-[#4A4A4F] hover:text-[#1D1D1F]'
                                          }`}
                                        >
                                          <HighlightText
                                            text={svc.name}
                                            query={megaSearch.query}
                                            highlightClassName="bg-[#E8E8ED] text-[#1D1D1F] font-bold px-0.5 rounded-xs"
                                          />
                                        </a>

                                        {isMatch ? (
                                          <button
                                            type="button"
                                            onClick={(e) => {
                                              e.preventDefault();
                                              e.stopPropagation();
                                              addRecentSearch(megaSearch.query.trim());
                                              navigateToQuote(svc.name);
                                            }}
                                            title={`Request quote for ${svc.name}`}
                                            className="shrink-0 text-[10px] font-bold text-[#1D1D1F] bg-white border border-[#1D1D1F]/30 hover:bg-[#1D1D1F] hover:text-white px-1.5 py-0.5 rounded shadow-2xs transition-colors cursor-pointer"
                                          >
                                            Quote
                                          </button>
                                        ) : null}
                                      </div>
                                    </div>
                                  </li>
                                );
                              })}
                              {!megaSearch.hasQuery && items.length > 5 && (
                                <li>
                                  <a
                                    href="/ventures/marketing"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      navigateTo('/ventures/marketing');
                                    }}
                                    className="inline-block text-[11px] font-semibold text-[#1D1D1F] hover:underline pt-0.5 px-2"
                                  >
                                    +{items.length - 5} more in catalogue
                                  </a>
                                </li>
                              )}
                            </ul>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                {/* Mega-Menu Footer Bar */}
                <div className="px-6 py-3 border-t border-[#E8E8ED] bg-[#F5F5F7]/90 flex items-center justify-between gap-4 text-xs">
                  <p className="text-[#6E6E73]">
                    3 Industry Divisions · Dedicated TSM · 100% Standalone Services.
                  </p>
                  <div className="flex items-center gap-5 shrink-0 font-semibold">
                    <a
                      href="/marketing#dedicated-tsm"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo('/marketing#dedicated-tsm' as AppRoute);
                      }}
                      className="text-[#1D1D1F] hover:underline transition-colors"
                    >
                      Dedicated TSM
                    </a>
                    <a
                      href="/tools"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo('/tools');
                      }}
                      className="text-[#1D1D1F] hover:underline transition-colors"
                    >
                      Business Tools
                    </a>
                    <a
                      href="/pricing#quotation-builder"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo('/pricing#quotation-builder' as AppRoute);
                      }}
                      className="text-[#1D1D1F] hover:underline"
                    >
                      Request Quotation
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Responsive Mobile Liquid Glass Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              id="mobile-navigation-drawer"
              role="region"
              aria-label="Mobile Navigation Menu"
              className="lg:hidden mt-3 max-h-[82vh] overflow-y-auto overflow-x-hidden p-4 rounded-3xl bg-white/95 backdrop-blur-2xl border border-[#E8E8ED] shadow-xl space-y-2 text-[#1D1D1F]"
            >
              {/* Prominent Accessible Mobile India / UAE Market Switcher (Top of Drawer) */}
              <div className="pb-3 mb-2 border-b border-[#E8E8ED]">
                <div className="rounded-2xl bg-white/85 border border-[#E8E8ED] p-2.5 space-y-2 shadow-2xs">
                  <div className="flex items-center justify-between px-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                    <span>Market &amp; Currency</span>
                    <span className="font-mono-num text-[11px] text-[#1D1D1F]">
                      {market === 'UAE' ? 'AED (Emirates)' : 'INR ₹ (India)'}
                    </span>
                  </div>
                  <div
                    role="group"
                    aria-label="Mobile India and UAE market switcher"
                    className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#F5F5F7] border border-[#E8E8ED]"
                  >
                    <button
                      type="button"
                      data-market-option="INDIA"
                      aria-pressed={market === 'INDIA'}
                      aria-label="Switch to India market (INR)"
                      onClick={() => setMarket('INDIA')}
                      className={`w-full py-2 px-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer select-none whitespace-nowrap ${
                        market === 'INDIA'
                          ? 'bg-[#1D1D1F] text-white shadow-xs'
                          : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                      }`}
                    >
                      <span aria-hidden="true">🇮🇳</span>
                      <span>India · ₹</span>
                    </button>
                    <button
                      type="button"
                      data-market-option="UAE"
                      aria-pressed={market === 'UAE'}
                      aria-label="Switch to UAE market (AED)"
                      onClick={() => setMarket('UAE')}
                      className={`w-full py-2 px-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer select-none whitespace-nowrap ${
                        market === 'UAE'
                          ? 'bg-[#1D1D1F] text-white shadow-xs'
                          : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                      }`}
                    >
                      <span aria-hidden="true">🇦🇪</span>
                      <span>UAE · AED</span>
                    </button>
                  </div>
                </div>
              </div>

              <a
                href="/"
                aria-current={currentRoute === '/' ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/');
                }}
                className="block px-3.5 py-2.5 text-sm font-semibold rounded-xl hover:bg-white/85"
              >
                Home
              </a>
              <a
                href="/about"
                aria-current={currentRoute === '/about' ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/about');
                }}
                className="block px-3.5 py-2.5 text-sm font-semibold rounded-xl hover:bg-white/85"
              >
                About AKYIN
              </a>

              {/* Expandable Mobile Services Marketplace */}
              <div className="rounded-2xl border border-[#E8E8ED]/80 bg-white/55 overflow-hidden">
                <button
                  type="button"
                  aria-expanded={mobileServicesOpen}
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="w-full px-3.5 py-2.5 text-sm font-semibold flex items-center justify-between text-left cursor-pointer"
                >
                  <span>Services (10 Categories)</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileServicesOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {mobileServicesOpen && (
                  <div className="px-3 pb-3 space-y-2.5 border-t border-[#E8E8ED]/80 pt-2.5">
                    <div className="relative">
                      <Search
                        className="w-3.5 h-3.5 text-[#6E6E73] absolute left-3 top-1/2 -translate-y-1/2"
                        aria-hidden="true"
                      />
                      <input
                        type="search"
                        value={mobileSearch.query}
                        onChange={(e) => mobileSearch.setQuery(e.target.value)}
                        placeholder="Search services..."
                        className="w-full pl-8 pr-3 py-2 rounded-xl border border-[#D2D2D7] bg-white text-xs text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#1D1D1F]"
                      />
                    </div>

                    {mobileSearch.hasQuery ? (
                      <div className="space-y-1">
                        {mobileSearch.results.map((svc) => (
                          <a
                            key={svc.slug}
                            href={svc.url}
                            onClick={(e) => {
                              e.preventDefault();
                              addRecentSearch(mobileSearch.query.trim() || svc.name);
                              navigateTo(svc.url as AppRoute);
                            }}
                            className="block px-2.5 py-2 rounded-xl bg-white/85 text-xs"
                          >
                            <span className="font-medium text-[#1D1D1F] block truncate">
                              <HighlightText
                                text={svc.name}
                                query={mobileSearch.query}
                                highlightClassName="bg-[#E8E8ED] text-[#1D1D1F] font-bold rounded-xs px-0.5"
                              />
                            </span>
                            <span className="text-[11px] text-[#6E6E73] block truncate">
                              <HighlightText
                                text={svc.category}
                                query={mobileSearch.query}
                                highlightClassName="bg-[#E8E8ED] text-[#1D1D1F] font-bold rounded-xs px-0.5"
                              />
                            </span>
                          </a>
                        ))}
                        {mobileSearch.resultCount === 0 && (
                          <p className="text-xs text-[#6E6E73] px-1 py-1">No matching services found.</p>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {recentSearches.length > 0 && (
                          <div className="rounded-xl bg-white/80 border border-[#E8E8ED]/80 p-2.5 space-y-1.5">
                            <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-[#6E6E73]">
                              <span className="inline-flex items-center gap-1">
                                <Clock className="w-3 h-3" aria-hidden="true" />
                                <span>Recent Searches</span>
                              </span>
                              <button
                                type="button"
                                onClick={clearRecentSearches}
                                className="hover:text-[#1D1D1F] cursor-pointer"
                              >
                                Clear
                              </button>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {recentSearches.map((term) => (
                                <button
                                  key={term}
                                  type="button"
                                  onClick={() => mobileSearch.setQuery(term)}
                                  className="px-2 py-1 rounded-lg bg-[#F5F5F7] text-[11px] font-medium text-[#1D1D1F] hover:text-[#3A3A3F] cursor-pointer"
                                >
                                  {term}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                        <div className="space-y-1">
                        {orderedCategories.map((cat) => {
                          const items = servicesByCategory[cat] || [];
                          const expanded = mobileExpandedCategory === cat;
                          return (
                            <div key={cat} className="rounded-xl bg-white/75 border border-[#E8E8ED]/70">
                              <button
                                type="button"
                                onClick={() =>
                                  setMobileExpandedCategory((prev) => (prev === cat ? null : cat))
                                }
                                className="w-full px-3 py-2 text-xs font-semibold flex items-center justify-between text-left cursor-pointer"
                              >
                                <span className="truncate pr-2">{cat}</span>
                                <ChevronDown
                                  className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                                    expanded ? 'rotate-180' : ''
                                  }`}
                                  aria-hidden="true"
                                />
                              </button>
                              {expanded && items.length > 0 && (
                                <div className="px-3 pb-2 space-y-1 border-t border-[#E8E8ED]/60 pt-1.5">
                                  {items.map((svc) => (
                                    <a
                                      key={svc.slug}
                                      href={`/services/${svc.slug}`}
                                      onClick={(e) => {
                                        e.preventDefault();
                                        navigateTo(`/services/${svc.slug}` as AppRoute);
                                      }}
                                      className="block py-1 text-xs text-[#4A4A4F] hover:text-[#1D1D1F]"
                                    >
                                      {svc.name}
                                    </a>
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        })}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-2 pt-1 text-xs font-semibold">
                      <a
                        href="/marketing"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo('/marketing');
                        }}
                        className="text-[#1D1D1F] hover:underline"
                      >
                        Marketing Hub
                      </a>
                      <a
                        href="/pricing#quotation-builder"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo('/pricing#quotation-builder' as AppRoute);
                        }}
                        className="text-[#1D1D1F] hover:underline"
                      >
                        Request Quotation &rarr;
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-2 pb-1 px-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  01 · AKYIN Ventures (Primary 4)
                </p>
              </div>
              <div className="pl-3 space-y-0.5">
                {PRIMARY_VENTURES.map((venture) => (
                  <a
                    key={venture.id}
                    href={venture.route}
                    aria-current={currentRoute === venture.route ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(venture.route);
                    }}
                    className={`block px-3.5 py-2 text-sm rounded-xl transition-colors ${
                      currentRoute === venture.route
                        ? 'frosted-glass font-semibold text-[#1D1D1F]'
                        : 'text-[#1D1D1F] hover:bg-white/85'
                    }`}
                  >
                    {venture.name}
                  </a>
                ))}
                <a
                  href="/ventures"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/ventures');
                  }}
                  className="block px-3.5 py-1.5 text-xs font-semibold text-[#1D1D1F] hover:underline"
                >
                  All Primary Ventures &rarr;
                </a>
              </div>

              <div className="pt-2 pb-1 px-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  02 · AKYIN Digital Products
                </p>
              </div>
              <div className="pl-3 space-y-0.5">
                <a
                  href="/digital-products"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/digital-products');
                  }}
                  className="block px-3.5 py-2 text-sm font-semibold rounded-xl hover:bg-white/85"
                >
                  E-books, PDF Products &amp; Digital Bundles
                </a>
              </div>

              <div className="pt-2 pb-1 px-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  03 · AKYIN Marketing Divisions
                </p>
              </div>
              <div className="pl-3 space-y-0.5">
                <a
                  href="/marketing/automotive"
                  aria-current={currentRoute === '/marketing/automotive' ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/marketing/automotive');
                  }}
                  className="block px-3.5 py-2 text-sm rounded-xl hover:bg-white/85"
                >
                  Automotive Marketing
                </a>
                <a
                  href="/marketing/business"
                  aria-current={currentRoute === '/marketing/business' ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/marketing/business');
                  }}
                  className="block px-3.5 py-2 text-sm rounded-xl hover:bg-white/85"
                >
                  Business Marketing &amp; Dedicated TSM
                </a>
                <a
                  href="/marketing/real-estate"
                  aria-current={currentRoute === '/marketing/real-estate' ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/marketing/real-estate');
                  }}
                  className="block px-3.5 py-2 text-sm rounded-xl hover:bg-white/85"
                >
                  Real Estate — AKYIN Realty (India &amp; UAE)
                </a>
              </div>

              <a
                href="/partners"
                aria-current={currentRoute === '/partners' ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/partners');
                }}
                className="block px-3.5 py-2.5 text-sm font-semibold rounded-xl hover:bg-white/85"
              >
                04 · AKYIN Partners
              </a>

              <a
                href="/pricing"
                aria-current={currentRoute === '/pricing' ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/pricing');
                }}
                className="block px-3.5 py-2.5 text-sm font-semibold rounded-xl hover:bg-white/85"
              >
                Pricing &amp; Quotation Builder
              </a>

              <a
                href="/tools"
                aria-current={currentRoute === '/tools' ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/tools');
                }}
                className="block px-3.5 py-2.5 text-sm font-semibold rounded-xl hover:bg-white/85"
              >
                Business Tools (20 Calculators)
              </a>

              <a
                href="/contact"
                aria-current={currentRoute === '/contact' ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/contact');
                }}
                className="block px-3.5 py-2.5 text-sm font-semibold rounded-xl hover:bg-white/85"
              >
                Contact
              </a>

              <div className="pt-3 border-t border-[#E8E8ED] space-y-2.5">
                <div className="px-3.5 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                    Market &amp; Currency
                  </span>
                  <div
                    role="group"
                    aria-label="Mobile India and UAE market switcher"
                    className="inline-flex items-center p-0.5 rounded-full bg-white border border-[#E8E8ED]"
                  >
                    <button
                      type="button"
                      data-market-option="INDIA"
                      aria-pressed={market === 'INDIA'}
                      aria-label="Switch to India market (INR)"
                      onClick={() => setMarket('INDIA')}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold cursor-pointer ${
                        market === 'INDIA' ? 'bg-[#1D1D1F] text-white' : 'text-[#6E6E73]'
                      }`}
                    >
                      🇮🇳 India · ₹
                    </button>
                    <button
                      type="button"
                      data-market-option="UAE"
                      aria-pressed={market === 'UAE'}
                      aria-label="Switch to UAE market (AED)"
                      onClick={() => setMarket('UAE')}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold cursor-pointer ${
                        market === 'UAE' ? 'bg-[#1D1D1F] text-white' : 'text-[#6E6E73]'
                      }`}
                    >
                      🇦🇪 UAE · AED
                    </button>
                  </div>
                </div>
                <p className="px-3.5 text-[11px] font-semibold tracking-wide text-[#6E6E73]">
                  {OFFICIAL_CONTACT.regionIndicator} · {OFFICIAL_CONTACT.internationalSupportLine}
                </p>
                <div className="px-3.5 space-y-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                    Follow AKYIN
                  </p>
                  <SocialLinks variant="icon-row" />
                </div>
              </div>

              <div className="pt-3">
                <GlassButton
                  variant="primary"
                  size="lg"
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/contact');
                  }}
                  className="w-full"
                >
                  Let&apos;s Connect
                </GlassButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </LiquidGlassHeader>

      <HeaderSearch
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigateTo}
      />
    </>
  );
}
