import { useEffect, useState } from 'react';
import { Check, ChevronRight, Home, Link2 } from 'lucide-react';
import { AppRoute } from '../data/akyinData';
import { suiteApi, SuiteServiceItem } from '../services/suiteApi';

export interface BreadcrumbItem {
  label: string;
  route?: AppRoute;
}

export const ROUTE_BREADCRUMBS: Record<Exclude<AppRoute, '/'>, BreadcrumbItem[]> = {
  '/about': [{ label: 'About Us' }],
  '/ventures': [{ label: 'Our Ventures' }],
  '/ventures/publishing': [
    { label: 'Our Ventures', route: '/ventures' },
    { label: 'AKYIN Publishing' },
  ],
  '/marketing': [
    { label: 'Our Ventures', route: '/ventures' },
    { label: 'Marketing Agency' },
  ],
  '/ventures/marketing': [
    { label: 'Our Ventures', route: '/ventures' },
    { label: 'Marketing Agency' },
  ],
  '/marketing/automotive': [
    { label: 'Our Ventures', route: '/ventures' },
    { label: 'Marketing Agency', route: '/ventures/marketing' },
    { label: 'Automotive Marketing' },
  ],
  '/ventures/store': [
    { label: 'Our Ventures', route: '/ventures' },
    { label: 'AKYIN Store' },
  ],
  '/ventures/aicalc': [
    { label: 'Our Ventures', route: '/ventures' },
    { label: 'AICalc.in' },
  ],
  '/ventures/kartigo': [
    { label: 'Our Ventures', route: '/ventures' },
    { label: 'Kartigo.online' },
  ],
  '/ventures/biznxt': [
    { label: 'Our Ventures', route: '/ventures' },
    { label: 'BizNXT.online' },
  ],
  '/ventures/budget-bazaar': [
    { label: 'Our Ventures', route: '/ventures' },
    { label: 'Budget Bazaar' },
  ],
  '/pricing': [
    { label: 'Our Ventures', route: '/ventures' },
    { label: 'Marketing Agency', route: '/ventures/marketing' },
    { label: 'Pricing & Rate Card' },
  ],
  '/tools': [
    { label: 'Our Ventures', route: '/ventures' },
    { label: 'Marketing Agency', route: '/ventures/marketing' },
    { label: 'Business Tools (20 Calculators)' },
  ],
  '/quote': [
    { label: 'Our Ventures', route: '/ventures' },
    { label: 'Marketing Agency', route: '/ventures/marketing' },
    { label: 'Pricing & Rate Card', route: '/pricing' },
    { label: 'Quotation Portal' },
  ],
  '/advisory': [
    { label: 'Our Ventures', route: '/ventures' },
    { label: 'Marketing Agency', route: '/ventures/marketing' },
    { label: 'Business Advisory' },
  ],
  '/insights': [{ label: 'Insights' }],
  '/terms': [{ label: 'Terms of Service' }],
  '/privacy': [{ label: 'Privacy Policy' }],
  '/contact': [{ label: 'Contact' }],
  '/sitemap': [{ label: 'Sitemap' }],
  '/admin': [{ label: 'Admin' }],
};

// Lightweight module-level cache so deep-linked service breadcrumbs resolve exact category + title seamlessly
let cachedServicesList: SuiteServiceItem[] | null = null;
let cachedServicesPromise: Promise<SuiteServiceItem[]> | null = null;

function formatSlugFallbackLabel(slug: string): string {
  return slug
    .split('-')
    .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : ''))
    .join(' ');
}

export function resolveBreadcrumbTrail(
  currentRoute: AppRoute,
  serviceRecord?: { name: string; category: string } | null
): BreadcrumbItem[] {
  const staticTrail =
    ROUTE_BREADCRUMBS[currentRoute as Exclude<keyof typeof ROUTE_BREADCRUMBS, '/'>];
  if (staticTrail) return staticTrail;

  if (currentRoute.startsWith('/services/')) {
    const slug = currentRoute.slice('/services/'.length);
    const matched =
      serviceRecord || cachedServicesList?.find((item) => item.slug === slug) || null;
    const categoryLabel = matched?.category || 'Standalone Services';
    const serviceLabel = matched?.name || formatSlugFallbackLabel(slug) || 'Service Details';

    return [
      { label: 'Our Ventures', route: '/ventures' },
      { label: 'Marketing Agency', route: '/ventures/marketing' },
      { label: categoryLabel, route: '/pricing' },
      { label: serviceLabel },
    ];
  }

  return [{ label: 'Page' }];
}

interface BreadcrumbBarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onCopyLink: () => void;
  copied: boolean;
}

export function BreadcrumbBar({
  currentRoute,
  onNavigate,
  onCopyLink,
  copied,
}: BreadcrumbBarProps) {
  const [resolvedService, setResolvedService] = useState<SuiteServiceItem | null>(null);

  useEffect(() => {
    if (!currentRoute.startsWith('/services/')) {
      setResolvedService(null);
      return;
    }

    const slug = currentRoute.slice('/services/'.length);
    if (cachedServicesList) {
      setResolvedService(cachedServicesList.find((item) => item.slug === slug) || null);
      return;
    }

    let active = true;
    if (!cachedServicesPromise) {
      cachedServicesPromise = suiteApi
        .fetchPublicServices()
        .then((res) => {
          cachedServicesList = res.services || [];
          return cachedServicesList;
        })
        .catch(() => []);
    }

    void cachedServicesPromise.then((list) => {
      if (!active) return;
      setResolvedService(list.find((item) => item.slug === slug) || null);
    });

    return () => {
      active = false;
    };
  }, [currentRoute]);

  if (currentRoute === '/' || currentRoute === '/admin') {
    return null;
  }

  const trail = resolveBreadcrumbTrail(currentRoute, resolvedService);

  return (
    <div className="pt-14 lg:pt-16 liquid-glass-nav border-b border-white/80 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-11 flex items-center justify-between gap-4">
        <nav aria-label="Breadcrumb" className="min-w-0">
          <ol className="flex items-center gap-1.5 text-xs text-[#6E6E73] overflow-x-auto whitespace-nowrap">
            <li className="inline-flex items-center shrink-0">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/');
                }}
                className="inline-flex items-center gap-1.5 font-medium text-[#6E6E73] hover:text-[#1D1D1F] transition-colors rounded-md px-1.5 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]"
              >
                <Home className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Home</span>
              </a>
            </li>

            {trail.map((item, idx) => {
              const isLast = idx === trail.length - 1;
              return (
                <li key={`${idx}-${item.label}`} className="inline-flex items-center gap-1.5 shrink-0">
                  <ChevronRight className="w-3.5 h-3.5 text-[#A1A1A6]" aria-hidden="true" />
                  {item.route && !isLast ? (
                    <a
                      href={item.route}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.route!);
                      }}
                      className="font-medium text-[#6E6E73] hover:text-[#1D1D1F] transition-colors rounded-md px-1.5 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <span
                      aria-current="page"
                      className="font-semibold text-[#1D1D1F] px-1 py-0.5"
                    >
                      {item.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <button
          type="button"
          onClick={onCopyLink}
          aria-label="Copy current page link to clipboard"
          className="liquid-glass-cta inline-flex items-center gap-1.5 px-3 py-1 rounded-full hover:border-[#1D1D1F]/40 text-[11px] font-semibold text-[#1D1D1F] transition-colors shrink-0 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-[#1D1D1F]" aria-hidden="true" />
              <span className="text-[#1D1D1F]">Copied</span>
            </>
          ) : (
            <>
              <Link2 className="w-3 h-3 text-[#1D1D1F]" aria-hidden="true" />
              <span>Copy Link</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
