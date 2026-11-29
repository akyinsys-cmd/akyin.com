import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AppRoute, PRIMARY_VENTURES } from '../data/akyinData';
import { useSiteConfig } from '../context/SiteConfigContext';
import { EditorialReveal } from '../components/EditorialReveal';
import { GlassButton, GlassPanel } from '../components/liquid-glass';
import { ResilientImage } from '../components/ResilientImage';

interface BusinessesPageProps {
  onNavigate: (route: AppRoute) => void;
  onStartEnquiry: (options: {
    category: string;
    vertical: string;
    enquiryType?: string;
  }) => void;
}

export function BusinessesPage({ onNavigate, onStartEnquiry }: BusinessesPageProps) {
  const { ventures: ventureOverrides } = useSiteConfig();

  // Strictly AKYIN's 4 Primary Ventures — separated cleanly from Digital Products, Marketing & Partners
  const primaryVentures = PRIMARY_VENTURES.map((baseVenture) => {
    const override = ventureOverrides.find(
      (v) => v.id === baseVenture.id || (baseVenture.id === 'thrift-store' && v.id === 'store')
    );
    return {
      ...baseVenture,
      name: override?.title || baseVenture.name,
      sector: override?.category || baseVenture.sector,
      description: override?.description || baseVenture.description,
      externalUrl: override?.externalUrl || baseVenture.externalUrl,
    };
  });

  return (
    <div className="bg-[#F5F5F7] text-[#1D1D1F] min-h-screen">
      <section className="surface-silver-gradient text-[#1D1D1F] pt-12 pb-16 lg:pt-16 lg:pb-20 border-b border-[#E8E8ED]">
        <EditorialReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
            Division 01 · AKYIN Ventures
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.025em] text-balance">
            Four Core Ventures &amp; Operating Platforms.
          </h1>
          <p className="text-base sm:text-lg text-[#6E6E73] max-w-2xl leading-relaxed">
            AKYIN Ventures operates four dedicated business ventures across fashion retail, AI calculation utilities, B2B stock commerce, and entrepreneurial business consulting.
          </p>
        </EditorialReveal>
      </section>

      <section className="py-20 bg-[#F5F5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {primaryVentures.map((venture, idx) => (
            <EditorialReveal key={venture.id} delay={(idx % 2) * 0.08} className="h-full">
              <article className="h-full group liquid-glass-card rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl bg-white border border-[#E8E8ED]">
                <div>
                  <div className="relative aspect-[16/10] bg-[#FFFFFF] overflow-hidden border-b border-[#E8E8ED]/70">
                    <ResilientImage
                      src={venture.image}
                      alt={venture.imageAlt}
                      loading="lazy"
                      fallbackTitle={venture.name}
                      className="w-full h-full bg-[#FFFFFF]"
                      imageClassName="object-contain p-5 group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    />
                    {venture.logo && (
                      <div className="absolute top-4 left-4 w-11 h-11 rounded-xl bg-white/95 p-1.5 border border-[#E8E8ED] shadow-sm backdrop-blur-md overflow-hidden flex items-center justify-center">
                        <img
                          src={venture.logo}
                          alt={venture.logoAlt || `${venture.name} logo`}
                          className="w-full h-full object-contain"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <div className="absolute top-4 right-4 text-[11px] font-mono-num font-bold text-[#6E6E73]">
                      {venture.code}
                    </div>
                  </div>
                  <div className="p-7 sm:p-8 space-y-2.5">
                    <p className="text-xs font-semibold text-[#6E6E73]">{venture.sector}</p>
                    <h2 className="font-display text-2xl font-bold tracking-[-0.015em] text-[#1D1D1F]">
                      {venture.name}
                    </h2>
                    <p className="text-xs sm:text-sm font-semibold text-[#1D1D1F]/80">
                      {venture.positioning}
                    </p>
                    <p className="text-sm text-[#6E6E73] leading-relaxed">
                      {venture.description}
                    </p>
                  </div>
                </div>

                <div className="px-7 sm:px-8 pb-7 pt-4 border-t border-[#1D1D1F]/8 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <GlassButton
                      variant="primary"
                      size="sm"
                      onClick={() => onNavigate(venture.route)}
                    >
                      <span>Explore {venture.shortName}</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </GlassButton>
                    <GlassButton
                      variant="subtle"
                      size="sm"
                      onClick={() =>
                        onStartEnquiry({
                          category:
                            venture.id === 'thrift-store'
                              ? 'Retail and Store Enquiry'
                              : venture.id === 'aicalc'
                                ? 'AICalc Enquiry'
                                : venture.id === 'kartigo'
                                  ? 'Kartigo Business Enquiry'
                                  : 'BizNXT Consulting Enquiry',
                          vertical: venture.name,
                        })
                      }
                    >
                      Enquire
                    </GlassButton>
                  </div>

                  {venture.externalUrl && (
                    <a
                      href={venture.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#6E6E73] hover:text-[#1D1D1F] transition-colors"
                    >
                      {venture.externalLabel || 'Visit Site'}
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            </EditorialReveal>
          ))}
        </div>
      </section>

      {/* Cross-Links to Other Three Corporate Divisions */}
      <section className="py-16 bg-[#FFFFFF] border-t border-[#E8E8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
              Other AKYIN Corporate Divisions
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1D1D1F]">
              Explore Digital Products, Marketing &amp; Partners.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <GlassPanel className="rounded-3xl p-6 bg-[#F5F5F7] border border-[#E8E8ED] flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#6E6E73]">Division 02</p>
                <h3 className="font-display text-xl font-bold text-[#1D1D1F]">AKYIN Digital Products</h3>
                <p className="text-xs sm:text-sm text-[#6E6E73]">
                  Eight E-books on Amazon, downloadable PDF products, and complete digital productivity bundles.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/digital-products')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D1D1F] hover:underline cursor-pointer"
              >
                <span>Open Digital Products</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </GlassPanel>

            <GlassPanel className="rounded-3xl p-6 bg-[#F5F5F7] border border-[#E8E8ED] flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#6E6E73]">Division 03</p>
                <h3 className="font-display text-xl font-bold text-[#1D1D1F]">AKYIN Marketing</h3>
                <p className="text-xs sm:text-sm text-[#6E6E73]">
                  Automotive Marketing, Business Marketing, AKYIN Realty (India &amp; UAE), and Dedicated TSM service.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/marketing')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D1D1F] hover:underline cursor-pointer"
              >
                <span>Open AKYIN Marketing</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </GlassPanel>

            <GlassPanel className="rounded-3xl p-6 bg-[#F5F5F7] border border-[#E8E8ED] flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#6E6E73]">Division 04</p>
                <h3 className="font-display text-xl font-bold text-[#1D1D1F]">AKYIN Partners</h3>
                <p className="text-xs sm:text-sm text-[#6E6E73]">
                  Verified commercial partner network across India, UAE, and Singapore plus partner applications.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/partners')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D1D1F] hover:underline cursor-pointer"
              >
                <span>View AKYIN Partners</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </GlassPanel>
          </div>
        </div>
      </section>
    </div>
  );
}
