import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Download,
  FileText,
  Layers,
  Mail,
  MessageCircle,
} from 'lucide-react';
import {
  AppRoute,
  BRAND_LOGOS,
  DIGITAL_PDF_AND_BUNDLE_ITEMS,
  DIGITAL_PRODUCT_CATEGORY_SPECS,
  DigitalProductCategoryId,
  IMAGES,
  OFFICIAL_CONTACT,
  PUBLISHING_BOOKS,
  PUBLISHING_LINKS,
  PdfCatalogItem,
} from '../data/akyinData';
import { ContactDispatcher } from '../components/ContactDispatcher';
import { EditorialReveal } from '../components/EditorialReveal';
import {
  GlassButton,
  GlassCard,
  GlassImageFrame,
  GlassModal,
  GlassPanel,
} from '../components/liquid-glass';
import { ResilientImage } from '../components/ResilientImage';
import { sanitizeHref } from '../utils/security';

interface DigitalProductsPageProps {
  onNavigate?: (route: AppRoute) => void;
}

export function DigitalProductsPage({ onNavigate }: DigitalProductsPageProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | DigitalProductCategoryId>('all');
  const [selectedPdfProduct, setSelectedPdfProduct] = useState<PdfCatalogItem | null>(null);

  const showEbooks = activeCategory === 'all' || activeCategory === 'ebooks';
  const showPdfProducts = activeCategory === 'all' || activeCategory === 'pdf-products';
  const showBundles = activeCategory === 'all' || activeCategory === 'digital-bundles';

  const pdfOnlyItems = DIGITAL_PDF_AND_BUNDLE_ITEMS.filter((i) => i.category === 'pdf-products');
  const bundleOnlyItems = DIGITAL_PDF_AND_BUNDLE_ITEMS.filter((i) => i.category === 'digital-bundles');

  const safeNavigate = (route: AppRoute) => {
    if (onNavigate) {
      onNavigate(route);
      return;
    }
    window.history.pushState({}, '', route);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <div className="bg-[#F5F5F7] text-[#1D1D1F] min-h-screen">
      {/* 1. Digital Products Hero */}
      <section className="surface-silver-gradient pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-[#E8E8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
              <img
                src={BRAND_LOGOS.publishing}
                alt="AKYIN Digital Products and Publishing mark"
                className="w-6 h-6 rounded-lg object-cover border border-[#E8E8ED] bg-[#FFFFFF]"
              />
              <span className="text-[#1D1D1F]">AKYIN Digital Products</span>
              <span aria-hidden="true">·</span>
              <span>E-books · PDF Products · Digital Bundles</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.03em] leading-[1.06] text-[#1D1D1F] text-balance">
              Practical Books, PDF Guides &amp; Digital Systems.
            </h1>

            <p className="text-base sm:text-lg text-[#3A3A3F] leading-relaxed max-w-2xl">
              Explore AKYIN’s verified library of authored books, instant-download PDF guides, and personal finance or career bundles published across Amazon, Google Play Books, and Gumroad.
            </p>

            {/* Category Switcher */}
            <div
              role="tablist"
              aria-label="Filter digital products by category"
              className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl liquid-glass-nav w-fit border border-[#E8E8ED]"
            >
              {[
                { id: 'all' as const, label: 'All Categories' },
                { id: 'ebooks' as const, label: `1. E-books (${PUBLISHING_BOOKS.length})` },
                { id: 'pdf-products' as const, label: `2. PDF Products (${pdfOnlyItems.length})` },
                { id: 'digital-bundles' as const, label: `3. Digital Bundles (${bundleOnlyItems.length})` },
              ].map((tab) => {
                const active = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#1D1D1F] text-[#FFFFFF] shadow-xs'
                        : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <GlassImageFrame>
              <div className="aspect-[4/3] bg-[#FFFFFF] overflow-hidden">
                <ResilientImage
                  src={IMAGES.publishingHero}
                  alt="AKYIN Digital Products hardcover book and glass e-reader studio preview"
                  loading="eager"
                  fallbackTitle="AKYIN Digital Products"
                  className="w-full h-full bg-[#FFFFFF]"
                  imageClassName="object-contain p-3"
                />
              </div>
            </GlassImageFrame>
          </div>
        </div>
      </section>

      {/* 2. Three Category Architecture Overview */}
      <section className="py-16 bg-[#FFFFFF] border-b border-[#E8E8ED]">
        <EditorialReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {DIGITAL_PRODUCT_CATEGORY_SPECS.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`text-left rounded-3xl p-6 sm:p-7 border transition-all cursor-pointer space-y-3 ${
                activeCategory === cat.id
                  ? 'bg-[#F5F5F7] border-[#1D1D1F]/35 shadow-sm'
                  : 'bg-[#F5F5F7]/60 border-[#E8E8ED] hover:bg-[#F5F5F7]'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-semibold text-[#6E6E73]">
                <span className="font-mono-num text-[#1D1D1F]">{cat.number}</span>
                <span>{cat.label}</span>
              </div>
              <h2 className="font-display text-xl font-bold text-[#1D1D1F]">{cat.headline}</h2>
              <p className="text-sm text-[#6E6E73] leading-relaxed">{cat.summary}</p>
              <p className="text-xs font-medium text-[#1D1D1F] pt-2 border-t border-[#E8E8ED]">
                {cat.accessSummary}
              </p>
            </button>
          ))}
        </EditorialReveal>
      </section>

      {/* 3. PDF Products — Dedicated Listing & Detail Inspection Layout */}
      {showPdfProducts && (
        <section
          id="pdf-products"
          className="py-20 bg-[#F5F5F7] border-b border-[#E8E8ED]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <EditorialReveal>
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  Category 02 · Dedicated PDF Listing &amp; Specification View
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1D1D1F]">
                  PDF Products &amp; Instant Toolkits.
                </h2>
                <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
                  Structured PDF manuals and career guides fulfilled instantly through Gumroad. Select any item to open full access specifications or proceed to checkout on the official storefront.
                </p>
              </div>
            </EditorialReveal>

            <div className="space-y-6">
              {pdfOnlyItems.map((item) => (
                <EditorialReveal key={item.id}>
                  <GlassCard className="p-6 sm:p-8 bg-[#FFFFFF] border border-[#E8E8ED] grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
                    <div className="lg:col-span-4 aspect-[16/10] rounded-2xl overflow-hidden bg-[#F5F5F7] border border-[#E8E8ED]">
                      <ResilientImage
                        src={item.coverImage}
                        alt={item.coverAlt}
                        loading="lazy"
                        fallbackTitle={item.shortTitle}
                        className="w-full h-full bg-[#FFFFFF]"
                        imageClassName="object-cover"
                      />
                    </div>

                    <div className="lg:col-span-8 space-y-4">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E6E73]">
                        <span className="font-mono-num font-bold text-[#1D1D1F]">PDF · {item.number}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.formatSummary}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.platformLabel}</span>
                      </div>

                      <h3 className="font-display text-2xl font-bold text-[#1D1D1F]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#6E6E73] leading-relaxed">
                        {item.description}
                      </p>

                      <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs text-[#1D1D1F]">
                        {item.highlights.map((hl) => (
                          <li key={hl} className="flex items-start gap-2 bg-[#F5F5F7] rounded-xl p-3 border border-[#E8E8ED]">
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <GlassButton
                          variant="glass"
                          size="sm"
                          onClick={() => setSelectedPdfProduct(item)}
                        >
                          <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>View Product Details</span>
                        </GlassButton>

                        <a
                          href={sanitizeHref(item.purchaseUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1D1D1F] hover:bg-[#3A3A3F] text-[#FFFFFF] text-xs font-semibold transition-colors"
                        >
                          <span>View / Pricing on Gumroad</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </GlassCard>
                </EditorialReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Digital Bundles Showcase */}
      {showBundles && (
        <section
          id="digital-bundles"
          className="py-20 bg-[#FFFFFF] border-b border-[#E8E8ED]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <EditorialReveal>
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                  Category 03 · Multi-Asset Systems
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1D1D1F]">
                  Digital Bundles &amp; Finance Systems.
                </h2>
                <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
                  Integrated planning bundles combining templates, trackers, and structured digital instructions. Live pricing is maintained directly on Gumroad.
                </p>
              </div>
            </EditorialReveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {bundleOnlyItems.map((bundle) => (
                <GlassPanel
                  key={bundle.id}
                  className="lg:col-span-12 rounded-3xl p-7 sm:p-9 bg-[#F5F5F7] border border-[#E8E8ED] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  <div className="lg:col-span-5 aspect-[16/10] rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#E8E8ED]">
                    <ResilientImage
                      src={bundle.coverImage}
                      alt={bundle.coverAlt}
                      loading="lazy"
                      fallbackTitle={bundle.shortTitle}
                      className="w-full h-full bg-[#FFFFFF]"
                      imageClassName="object-cover"
                    />
                  </div>
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#6E6E73]">
                      <Layers className="w-3.5 h-3.5 text-[#1D1D1F]" aria-hidden="true" />
                      <span>{bundle.platformLabel}</span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1D1D1F]">
                      {bundle.title}
                    </h3>
                    <p className="text-sm text-[#6E6E73] leading-relaxed">
                      {bundle.description}
                    </p>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[#1D1D1F]">
                      {bundle.highlights.map((hl) => (
                        <li key={hl} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <GlassButton
                        variant="glass"
                        size="md"
                        onClick={() => setSelectedPdfProduct(bundle)}
                      >
                        <span>Bundle Access Specs</span>
                      </GlassButton>
                      <a
                        href={sanitizeHref(bundle.purchaseUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#1D1D1F] hover:bg-[#3A3A3F] text-[#FFFFFF] text-xs font-semibold transition-colors"
                      >
                        <span>View / Pricing on Gumroad</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </GlassPanel>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. E-books Catalog (8 Published Amazon Editions) */}
      {showEbooks && (
        <section
          id="ebooks-catalog"
          className="py-20 bg-[#F5F5F7] border-b border-[#E8E8ED]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <EditorialReveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="max-w-2xl space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
                    Category 01 · Amazon &amp; Google Play Books
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#1D1D1F]">
                    Published E-books ({PUBLISHING_BOOKS.length} Titles).
                  </h2>
                  <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
                    Every published edition links directly to its official Amazon or Google Play Books listing for regional availability and current store pricing.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={sanitizeHref(PUBLISHING_LINKS.amazonAuthorStore)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1D1D1F] text-[#FFFFFF] text-xs font-semibold"
                  >
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Amazon Author Store</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <GlassButton
                    variant="glass"
                    size="sm"
                    onClick={() => safeNavigate('/ventures/publishing')}
                  >
                    <span>Publishing Overview</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </GlassButton>
                </div>
              </div>
            </EditorialReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PUBLISHING_BOOKS.map((book) => (
                <article
                  key={book.id}
                  className="bg-[#FFFFFF] rounded-3xl border border-[#E8E8ED] p-5 flex flex-col justify-between space-y-4 transition-all hover:shadow-md"
                >
                  <div className="space-y-3">
                    <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-[#F5F5F7] border border-[#E8E8ED]">
                      <ResilientImage
                        src={book.coverImage}
                        alt={book.coverAlt}
                        loading="lazy"
                        fallbackTitle={book.title}
                        className="w-full h-full bg-[#FFFFFF]"
                        imageClassName="object-cover"
                      />
                    </div>
                    <div className="text-[11px] font-medium text-[#6E6E73]">
                      <span className="font-mono-num font-bold text-[#1D1D1F]">{book.number}</span>
                      {' · '}
                      <span>{book.marketplaceLabel}</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#1D1D1F] leading-snug">
                      {book.title}
                    </h3>
                    <p className="text-xs text-[#6E6E73] line-clamp-3 leading-relaxed">
                      {book.subtitle}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E8E8ED] flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#6E6E73] truncate">{book.author}</span>
                    <a
                      href={sanitizeHref(book.amazonUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#1D1D1F] hover:underline shrink-0"
                    >
                      <span>Amazon Store</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Download Access & Customer Support Information */}
      <section className="py-16 bg-[#FFFFFF] border-b border-[#E8E8ED]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <GlassPanel className="rounded-3xl p-7 bg-[#F5F5F7] border border-[#E8E8ED] space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
              <Download className="w-4 h-4 text-[#1D1D1F]" aria-hidden="true" />
              <span>Instant Download &amp; Storefront Access</span>
            </div>
            <h2 className="font-display text-xl font-bold text-[#1D1D1F]">
              How Delivery &amp; Access Works
            </h2>
            <p className="text-sm text-[#6E6E73] leading-relaxed">
              E-books are delivered directly to your Kindle or Google Play library by Amazon and Google Play Books. PDF Products and Digital Bundles are delivered as instant digital download links by Gumroad immediately upon checkout.
            </p>
          </GlassPanel>

          <GlassPanel className="rounded-3xl p-7 bg-[#F5F5F7] border border-[#E8E8ED] space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#6E6E73]">
              <Mail className="w-4 h-4 text-[#1D1D1F]" aria-hidden="true" />
              <span>Digital Products Customer Support</span>
            </div>
            <h2 className="font-display text-xl font-bold text-[#1D1D1F]">
              Access Help or Institutional Bulk Orders
            </h2>
            <p className="text-sm text-[#6E6E73] leading-relaxed">
              For download assistance, missing receipt links, or institutional/team bulk licensing inquiries, reach our support desk directly.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#1D1D1F]">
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
          </GlassPanel>
        </div>
      </section>

      {/* 7. Digital Products Enquiry Desk */}
      <ContactDispatcher
        sectionId="digital-products-enquiry"
        defaultCategory="Digital Products Enquiry"
        defaultVertical="Akyin Digital Products & Publishing"
        defaultEnquiryType="Digital Products, E-books & PDF Enquiries"
        heading="Digital Products & Licensing Enquiries."
        subheading="Reach out for bulk academic/team editions, download help, or corporate publishing queries."
      />

      {/* Product Detail Inspection Modal for PDF & Digital Bundle Items */}
      <GlassModal
        open={Boolean(selectedPdfProduct)}
        onClose={() => setSelectedPdfProduct(null)}
        title={selectedPdfProduct ? selectedPdfProduct.title : 'Product Details'}
        maxWidthClass="max-w-3xl"
      >
        {selectedPdfProduct && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-5 aspect-[4/3] rounded-2xl overflow-hidden bg-[#F5F5F7] border border-[#E8E8ED]">
              <ResilientImage
                src={selectedPdfProduct.coverImage}
                alt={selectedPdfProduct.coverAlt}
                loading="eager"
                fallbackTitle={selectedPdfProduct.shortTitle}
                className="w-full h-full bg-[#FFFFFF]"
                imageClassName="object-cover"
              />
            </div>

            <div className="md:col-span-7 space-y-4">
              <p className="text-xs font-semibold text-[#6E6E73]">
                {selectedPdfProduct.formatSummary} · {selectedPdfProduct.platformLabel}
              </p>
              <p className="text-sm text-[#3A3A3F] leading-relaxed">
                {selectedPdfProduct.description}
              </p>

              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#1D1D1F]">
                  Included Highlights
                </p>
                <ul className="space-y-1.5 text-xs text-[#6E6E73]">
                  {selectedPdfProduct.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1D1D1F] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-[#F5F5F7] border border-[#E8E8ED] p-3.5 text-xs text-[#6E6E73] leading-relaxed">
                <strong className="text-[#1D1D1F]">Delivery &amp; Pricing Note: </strong>
                {selectedPdfProduct.accessDetails}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={sanitizeHref(selectedPdfProduct.purchaseUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#1D1D1F] text-[#FFFFFF] text-xs font-semibold hover:bg-[#3A3A3F] transition-colors"
                >
                  <span>Open on Gumroad</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <GlassButton
                  variant="glass"
                  size="sm"
                  onClick={() => setSelectedPdfProduct(null)}
                >
                  Close
                </GlassButton>
              </div>
            </div>
          </div>
        )}
      </GlassModal>
    </div>
  );
}
