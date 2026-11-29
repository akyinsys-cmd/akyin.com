import { useMemo, useState } from 'react';
import { ArrowDown, Bookmark, BookmarkCheck, Check, Trash2 } from 'lucide-react';
import { MarketRegion, useMarket } from '../context/MarketContext';
import { useRealtyShortlist } from '../context/RealtyShortlistContext';
import { EditorialReveal } from './EditorialReveal';
import { GlassPanel } from './liquid-glass';

interface ShortlistCatalogEntry {
  id: string;
  title: string;
  kind: 'Property Category' | 'Campaign Type';
  market: MarketRegion;
  subtitle: string;
}

const SHORTLIST_CATALOG: ShortlistCatalogEntry[] = [
  // Campaign Types
  {
    id: 'camp-site-visits',
    title: 'Site Visits & Property Viewings',
    kind: 'Campaign Type',
    market: 'INDIA',
    subtitle: 'Escorted weekend & weekday property tours with SLA callback routing',
  },
  {
    id: 'camp-project-launch',
    title: 'New Project Launch Demand',
    kind: 'Campaign Type',
    market: 'INDIA',
    subtitle: 'Pre-launch VIP registrations, floorplan downloads & developer launch drives',
  },
  {
    id: 'camp-resale-closures',
    title: 'Ready Inventory & Resale Closures',
    kind: 'Campaign Type',
    market: 'INDIA',
    subtitle: 'Pre-vetted homebuyers matched to ready-to-move apartments and villas',
  },
  {
    id: 'camp-overseas-investors',
    title: 'Overseas & Commercial Investors',
    kind: 'Campaign Type',
    market: 'UAE',
    subtitle: 'Cross-border yield and capital-appreciation campaigns for NRI & global buyers',
  },
  // India Property Categories
  {
    id: 'prop-in-apartments',
    title: 'Residential Apartments (INR)',
    kind: 'Property Category',
    market: 'INDIA',
    subtitle: '1/2/3/4+ BHK metro & Tier-1 gated community buyer qualification',
  },
  {
    id: 'prop-in-new-dev',
    title: 'RERA New Developments',
    kind: 'Property Category',
    market: 'INDIA',
    subtitle: 'Phased possession launches and developer channel-partner allocation',
  },
  {
    id: 'prop-in-commercial',
    title: 'Commercial Offices & Retail',
    kind: 'Property Category',
    market: 'INDIA',
    subtitle: 'High-street retail, Grade-A office leases, and commercial investment buyers',
  },
  // UAE Property Categories
  {
    id: 'prop-uae-apartments',
    title: 'Waterfront & Marina Apartments (AED)',
    kind: 'Property Category',
    market: 'UAE',
    subtitle: 'Dubai Marina, Downtown, Creek Harbour & Abu Dhabi waterfront towers',
  },
  {
    id: 'prop-uae-villas',
    title: 'Freehold Villas & Townhouses',
    kind: 'Property Category',
    market: 'UAE',
    subtitle: 'Master community gated villas & family townhouses across the Emirates',
  },
  {
    id: 'prop-uae-offplan',
    title: 'UAE Off-Plan Developments',
    kind: 'Property Category',
    market: 'UAE',
    subtitle: 'Developer payment-plan releases structured for resident & overseas investors',
  },
];

export function RealtyShortlistBoard() {
  const { market, isUae } = useMarket();
  const { items, isShortlisted, toggleItem, clearAll } = useRealtyShortlist();
  const [filterMarket, setFilterMarket] = useState<'ACTIVE' | 'ALL'>('ALL');

  const visibleEntries = useMemo(() => {
    if (filterMarket === 'ACTIVE') {
      return SHORTLIST_CATALOG.filter((entry) => entry.market === market);
    }
    return SHORTLIST_CATALOG;
  }, [filterMarket, market]);

  const campaignTypes = useMemo(
    () => visibleEntries.filter((e) => e.kind === 'Campaign Type'),
    [visibleEntries]
  );
  const propertyCategories = useMemo(
    () => visibleEntries.filter((e) => e.kind === 'Property Category'),
    [visibleEntries]
  );

  const scrollToFooterWishlist = () => {
    document.getElementById('footer-wishlist')?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    });
  };

  return (
    <section
      id="realty-shortlist"
      aria-label="Shortlist Property Categories and Campaign Types"
      className="py-20 lg:py-24 bg-[#F5F5F7] border-b border-[#E8E8ED]"
    >
      <EditorialReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-medium text-[#6E6E73]">
              Real Estate Shortlist Builder · Synced With Footer Wishlist
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1D1D1F] text-balance">
              Shortlist Property Categories &amp; Campaign Types.
            </h2>
            <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
              Mark the property categories and campaign models relevant to your agency. Your selections save locally to the persistent Wishlist panel in the footer across page navigation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div
              role="group"
              aria-label="Filter shortlist catalog"
              className="inline-flex items-center p-1 rounded-full bg-[#FFFFFF] border border-[#E8E8ED]"
            >
              <button
                type="button"
                aria-pressed={filterMarket === 'ALL'}
                onClick={() => setFilterMarket('ALL')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  filterMarket === 'ALL'
                    ? 'bg-[#1D1D1F] text-[#FFFFFF]'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                All Markets
              </button>
              <button
                type="button"
                aria-pressed={filterMarket === 'ACTIVE'}
                onClick={() => setFilterMarket('ACTIVE')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  filterMarket === 'ACTIVE'
                    ? 'bg-[#1D1D1F] text-[#FFFFFF]'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                {isUae ? 'UAE Only' : 'India Only'}
              </button>
            </div>

            {items.length > 0 && (
              <button
                type="button"
                onClick={scrollToFooterWishlist}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1D1D1F] text-[#FFFFFF] text-xs font-semibold hover:bg-[#3A3A3F] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span className="font-mono-num">{items.length}</span>
                <span>in Footer Wishlist</span>
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <GlassPanel className="rounded-3xl p-6 sm:p-8 bg-[#FFFFFF] border border-[#E8E8ED] space-y-8">
          {/* Campaign Types */}
          {campaignTypes.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E8E8ED]">
                <h3 className="font-display text-lg font-bold text-[#1D1D1F]">
                  Campaign Types
                </h3>
                <span className="font-mono-num text-xs text-[#6E6E73]">
                  {campaignTypes.length} options
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {campaignTypes.map((entry) => {
                  const saved = isShortlisted(entry.id);
                  return (
                    <div
                      key={entry.id}
                      className={`rounded-2xl p-5 border flex flex-col justify-between space-y-4 transition-all ${
                        saved
                          ? 'bg-[#F5F5F7] border-[#1D1D1F] shadow-xs'
                          : 'bg-[#FFFFFF] border-[#E8E8ED] hover:border-[#1D1D1F]/35'
                      }`}
                    >
                      <div className="space-y-1.5">
                        <p className="text-[11px] font-medium text-[#6E6E73]">
                          {entry.kind} · {entry.market === 'UAE' ? 'UAE (AED)' : 'India (INR)'}
                        </p>
                        <h4 className="font-display text-base font-bold text-[#1D1D1F]">
                          {entry.title}
                        </h4>
                        <p className="text-xs text-[#6E6E73] leading-relaxed">
                          {entry.subtitle}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-pressed={saved}
                        onClick={() => toggleItem(entry)}
                        className={`w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                          saved
                            ? 'bg-[#1D1D1F] text-[#FFFFFF]'
                            : 'bg-[#F5F5F7] text-[#1D1D1F] border border-[#E8E8ED] hover:bg-[#ECECF0]'
                        }`}
                      >
                        {saved ? (
                          <>
                            <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Shortlisted</span>
                          </>
                        ) : (
                          <>
                            <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Add to Shortlist</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Property Categories */}
          {propertyCategories.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E8E8ED]">
                <h3 className="font-display text-lg font-bold text-[#1D1D1F]">
                  Property Categories
                </h3>
                <span className="font-mono-num text-xs text-[#6E6E73]">
                  {propertyCategories.length} options
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {propertyCategories.map((entry) => {
                  const saved = isShortlisted(entry.id);
                  return (
                    <div
                      key={entry.id}
                      className={`rounded-2xl p-5 border flex flex-col justify-between space-y-4 transition-all ${
                        saved
                          ? 'bg-[#F5F5F7] border-[#1D1D1F] shadow-xs'
                          : 'bg-[#FFFFFF] border-[#E8E8ED] hover:border-[#1D1D1F]/35'
                      }`}
                    >
                      <div className="space-y-1.5">
                        <p className="text-[11px] font-medium text-[#6E6E73]">
                          {entry.kind} · {entry.market === 'UAE' ? 'UAE (AED)' : 'India (INR)'}
                        </p>
                        <h4 className="font-display text-base font-bold text-[#1D1D1F]">
                          {entry.title}
                        </h4>
                        <p className="text-xs text-[#6E6E73] leading-relaxed">
                          {entry.subtitle}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-pressed={saved}
                        onClick={() => toggleItem(entry)}
                        className={`w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                          saved
                            ? 'bg-[#1D1D1F] text-[#FFFFFF]'
                            : 'bg-[#F5F5F7] text-[#1D1D1F] border border-[#E8E8ED] hover:bg-[#ECECF0]'
                        }`}
                      >
                        {saved ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Shortlisted</span>
                          </>
                        ) : (
                          <>
                            <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Add to Shortlist</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Inline Confirmation Strip Linking to Footer Wishlist */}
          <div className="pt-4 border-t border-[#E8E8ED] flex flex-wrap items-center justify-between gap-3 text-xs">
            <p className="text-[#6E6E73]">
              <strong className="font-mono-num text-[#1D1D1F]">{items.length}</strong>{' '}
              {items.length === 1 ? 'selection' : 'selections'} saved in local browser state and visible inside the{' '}
              <button
                type="button"
                onClick={scrollToFooterWishlist}
                className="font-semibold text-[#1D1D1F] underline underline-offset-2 cursor-pointer"
              >
                Footer Wishlist Panel
              </button>
              .
            </p>

            {items.length > 0 && (
              <button
                type="button"
                onClick={clearAll}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6E6E73] hover:text-[#1D1D1F] cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Clear Shortlist</span>
              </button>
            )}
          </div>
        </GlassPanel>
      </EditorialReveal>
    </section>
  );
}
