import {
  ComponentType,
  ReactNode,
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AppRoute,
  BUSINESS_VERTICAL_OPTIONS,
  ENQUIRY_CATEGORIES,
  ENQUIRY_TYPE_OPTIONS,
} from './data/akyinData';
import { BreadcrumbBar, resolveBreadcrumbTrail } from './components/BreadcrumbBar';
import { ConsultantAiWidget } from './components/ConsultantAiWidget';
import { CopyToast } from './components/CopyToast';
import { FloatingContactWidget } from './components/FloatingContactWidget';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ReadingProgressBar } from './components/ReadingProgressBar';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { GlobalLoadingSkeleton } from './components/GlobalLoadingSkeleton';
import { PageErrorBoundary } from './components/PageErrorBoundary';
import { HomePage } from './pages/HomePage';
import { MarketProvider } from './context/MarketContext';
import { RealtyShortlistProvider } from './context/RealtyShortlistContext';
import { RouteMetaProvider, useRouteMeta } from './context/RouteMetaContext';
import { SiteConfigProvider } from './context/SiteConfigContext';
import { registerAkyinWebMcpTools } from './utils/webmcp';

const CHUNK_LOAD_TIMEOUT_MS = 20_000;

async function loadModuleWithTimeout<T>(loader: () => Promise<T>): Promise<T> {
  let timerId: number | null = null;
  try {
    return await Promise.race([
      loader(),
      new Promise<never>((_, reject) => {
        if (typeof window !== 'undefined') {
          timerId = window.setTimeout(() => {
            reject(new Error('Page module timed out while loading. Please retry.'));
          }, CHUNK_LOAD_TIMEOUT_MS);
        }
      }),
    ]);
  } finally {
    if (timerId !== null && typeof window !== 'undefined') {
      window.clearTimeout(timerId);
    }
  }
}

function lazyPage<T extends ComponentType<any>>(loader: () => Promise<T>) {
  return lazy(async () => {
    try {
      return { default: await loadModuleWithTimeout(loader) };
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
      return { default: await loadModuleWithTimeout(loader) };
    }
  });
}

const AboutPage = lazyPage(() => import('./pages/AboutPage').then((m) => m.AboutPage));
const AdminPage = lazyPage(() => import('./pages/AdminPage').then((m) => m.AdminPage));
const AdvisoryPage = lazyPage(() => import('./pages/AdvisoryPage').then((m) => m.AdvisoryPage));
const AICalcPage = lazyPage(() => import('./pages/AICalcPage').then((m) => m.AICalcPage));
const BizNXTPage = lazyPage(() => import('./pages/BizNXTPage').then((m) => m.BizNXTPage));
const BudgetBazaarPage = lazyPage(() =>
  import('./pages/BudgetBazaarPage').then((m) => m.BudgetBazaarPage)
);
const BusinessMarketingPage = lazyPage(() =>
  import('./pages/BusinessMarketingPage').then((m) => m.BusinessMarketingPage)
);
const BusinessesPage = lazyPage(() =>
  import('./pages/BusinessesPage').then((m) => m.BusinessesPage)
);
const ContactPage = lazyPage(() => import('./pages/ContactPage').then((m) => m.ContactPage));
const DigitalProductsPage = lazyPage(() =>
  import('./pages/DigitalProductsPage').then((m) => m.DigitalProductsPage)
);
const InsightsPage = lazyPage(() => import('./pages/InsightsPage').then((m) => m.InsightsPage));
const KartigoPage = lazyPage(() => import('./pages/KartigoPage').then((m) => m.KartigoPage));
const MarketingPage = lazyPage(() => import('./pages/MarketingPage').then((m) => m.MarketingPage));
const AutomotiveMarketingPage = lazyPage(() =>
  import('./pages/AutomotiveMarketingPage').then((m) => m.AutomotiveMarketingPage)
);
const BusinessMarketingWrapperRoute = BusinessMarketingPage;
const RealEstateMarketingPage = lazyPage(() =>
  import('./pages/RealEstateMarketingPage').then((m) => m.RealEstateMarketingPage)
);
const PartnersPage = lazyPage(() => import('./pages/PartnersPage').then((m) => m.PartnersPage));
const PricingPage = lazyPage(() => import('./pages/PricingPage').then((m) => m.PricingPage));
const PublishingPage = lazyPage(() =>
  import('./pages/PublishingPage').then((m) => m.PublishingPage)
);
const QuotePortalPage = lazyPage(() =>
  import('./pages/QuotePortalPage').then((m) => m.QuotePortalPage)
);
const ServiceDetailPage = lazyPage(() =>
  import('./pages/ServiceDetailPage').then((m) => m.ServiceDetailPage)
);
const SitemapPage = lazyPage(() => import('./pages/SitemapPage').then((m) => m.SitemapPage));
const StorePage = lazyPage(() => import('./pages/StorePage').then((m) => m.StorePage));
const TermsPage = lazyPage(() => import('./pages/TermsPage').then((m) => m.TermsPage));
const ToolsPage = lazyPage(() => import('./pages/ToolsPage').then((m) => m.ToolsPage));

type StaticRoute = Exclude<AppRoute, `/services/${string}`>;

const VALID_ROUTES: StaticRoute[] = [
  '/',
  '/about',
  '/ventures',
  '/ventures/publishing',
  '/digital-products',
  '/marketing',
  '/ventures/marketing',
  '/marketing/automotive',
  '/marketing/business',
  '/marketing/real-estate',
  '/partners',
  '/ventures/store',
  '/ventures/aicalc',
  '/ventures/kartigo',
  '/ventures/biznxt',
  '/ventures/budget-bazaar',
  '/pricing',
  '/tools',
  '/quote',
  '/advisory',
  '/insights',
  '/terms',
  '/privacy',
  '/contact',
  '/sitemap',
  '/admin',
];

export interface RouteMetadata {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  ogSiteName?: string;
  twitterCard?: 'summary' | 'summary_large_image' | 'app' | 'player';
  structuredData: Record<string, unknown>;
}

export const ROUTE_META: Record<StaticRoute, RouteMetadata> = {
  '/': {
    title: 'AKYIN Ventures — Multi-Business Group & Marketing Agency',
    description:
      'AKYIN Ventures is a diversified multi-business group and marketing agency spanning publishing, automotive growth, retail, AI tools, B2B trade, and advisory.',
    ogSiteName: 'AKYIN Ventures',
    twitterCard: 'summary_large_image',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': 'https://akyin.com/#organization',
          name: 'AKYIN Ventures',
          alternateName: ['AKYIN', 'AKYIN MARKETINGS'],
          url: 'https://akyin.com/',
          logo: 'https://akyin.com/assets/aistudio/akyin_logo_clean.png',
          description:
            'Multi-business parent group structured into four divisions: AKYIN Ventures (Thrift Store, AICalc, Kartigo, BizNXT), Digital Products (E-books, PDF Products, Digital Bundles), AKYIN Marketing (Automotive, Businesses & Dedicated TSM, AKYIN Realty), and AKYIN Partners across India, UAE, and Singapore.',
          email: 'connect@akyin.com',
          founder: { '@type': 'Person', name: 'Shaikh Nazir' },
          areaServed: ['IN', 'AE'],
          sameAs: [
            'https://www.facebook.com/profile.php?id=61595204474890',
            'https://youtube.com/@akyinmarketing?si=hgB_tEfczt79H7wW',
            'https://www.instagram.com/akyinventures/',
            'https://whatsapp.com/channel/0029VbCz1qOJ3jurZuI6cM3U',
            'https://www.amazon.com/stores/author/B0DT3L2T15/allbooks',
            'https://play.google.com/store/books/details/Akyin_s_THE_DISCIPLINE_CODE?id=seHuEQAAQBAJ',
            'https://aicalc.in',
          ],
          contactPoint: [
            {
              '@type': 'ContactPoint',
              url: 'https://whatsapp.com/channel/0029VbCz1qOJ3jurZuI6cM3U',
              contactType: 'customer service',
              email: 'connect@akyin.com',
              availableLanguage: ['English', 'Hindi', 'Telugu'],
            },
          ],
        },
        {
          '@type': 'LocalBusiness',
          '@id': 'https://akyin.com/#localbusiness',
          name: 'AKYIN Ventures & Marketing Agency',
          image: 'https://akyin.com/assets/aistudio/akyin_logo_clean.png',
          url: 'https://akyin.com/',
          email: 'connect@akyin.com',
          priceRange: '₹1,999 - ₹49,999',
          address: {
            '@type': 'PostalAddress',
            addressCountry: 'IN',
          },
          sameAs: [
            'https://www.facebook.com/profile.php?id=61595204474890',
            'https://youtube.com/@akyinmarketing?si=hgB_tEfczt79H7wW',
            'https://www.instagram.com/akyinventures/',
            'https://whatsapp.com/channel/0029VbCz1qOJ3jurZuI6cM3U',
          ],
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.9',
            reviewCount: '8',
            bestRating: '5',
          },
        },
        {
          '@type': 'WebSite',
          '@id': 'https://akyin.com/#website',
          url: 'https://akyin.com/',
          name: 'AKYIN Ventures',
          publisher: { '@id': 'https://akyin.com/#organization' },
        },
        {
          '@type': 'Service',
          name: 'AKYIN Standalone Marketing, Lead Qualification & Business Services',
          provider: { '@id': 'https://akyin.com/#organization' },
          serviceType: 'Performance Marketing, Creative Design & Lead Qualification',
          areaServed: ['IN', 'AE', 'US', 'GB'],
          offers: [
            {
              '@type': 'Offer',
              name: 'Meta Ads Management',
              price: '40000',
              priceCurrency: 'INR',
              url: 'https://akyin.com/services/meta-ads-management',
            },
            {
              '@type': 'Offer',
              name: 'Lead Filtering & Qualification',
              price: '24000',
              priceCurrency: 'INR',
              url: 'https://akyin.com/services/lead-filtering',
            },
            {
              '@type': 'Offer',
              name: 'Bulk SMS Marketing (10,000 Credits)',
              price: '3000',
              priceCurrency: 'INR',
              url: 'https://akyin.com/services/bulk-sms',
            },
            {
              '@type': 'Offer',
              name: 'WhatsApp Business Messaging Setup (One-Time Setup)',
              price: '4999',
              priceCurrency: 'INR',
              url: 'https://akyin.com/services/whatsapp-business-setup',
            },
            {
              '@type': 'Offer',
              name: 'Commercial & Dealership Sales Training Workshop',
              price: '50000',
              priceCurrency: 'INR',
              url: 'https://akyin.com/services/commercial-dealership-sales-training',
            },
            {
              '@type': 'Offer',
              name: '1-on-1 Business Advisory Consultation (30 min IST)',
              price: '3998',
              priceCurrency: 'INR',
              url: 'https://akyin.com/advisory',
            },
          ],
        },
        {
          '@type': 'Product',
          name: 'THE DISCIPLINE CODE by Akyin S.',
          brand: { '@type': 'Brand', name: 'AKYIN Publishing' },
          description:
            'Independent book published by AKYIN Publishing on practical business and personal execution.',
          offers: {
            '@type': 'Offer',
            price: '299',
            priceCurrency: 'INR',
            availability: 'https://schema.org/InStock',
            url: 'https://play.google.com/store/books/details/Akyin_s_THE_DISCIPLINE_CODE?id=seHuEQAAQBAJ',
          },
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What businesses operate under AKYIN Ventures?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'AKYIN Ventures is organized into four divisions: AKYIN Ventures (Thrift Store, AICalc, Kartigo, BizNXT), AKYIN Digital Products (E-books, PDF Products, Digital Bundles), AKYIN Marketing (Automotive, Businesses & Dedicated TSM, and Real Estate — AKYIN Realty), and AKYIN Partners across India, UAE, and Singapore.',
              },
            },
            {
              '@type': 'Question',
              name: 'Are AKYIN Marketing services offered standalone or as combined packages?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Every service across all 10 categories is strictly standalone with zero compulsory bundles—clients can select Meta Ads Management (₹40,000/month), Lead Filtering (₹24,000/month), Logo Design (₹6,000), Bulk SMS (₹3,000 for 10,000 credits), WhatsApp Business Setup (₹4,999 one-time setup), Sales Training (₹50,000/session), or Business Advisory (₹3,998/session) independently.',
              },
            },
            {
              '@type': 'Question',
              name: 'How does ad billing work with AKYIN Marketing?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Advertising budgets are paid directly by clients to Meta or Google. AKYIN fees cover strategy, campaign setup, independent lead qualification, creative assets, and optional sales team training.',
              },
            },
          ],
        },
      ],
    },
  },
  '/about': {
    title: 'About AKYIN Ventures — Vision, Ventures & Track Record',
    description:
      'Corporate profile of AKYIN Ventures: 16+ years across marketing, publishing, retail, AI tools, and B2B commerce serving India and UAE businesses.',
    ogSiteName: 'AKYIN Ventures',
    twitterCard: 'summary_large_image',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: 'About AKYIN Ventures',
      url: 'https://akyin.com/about',
      description:
        'Corporate profile of AKYIN Ventures: 16+ years across marketing, publishing, retail, AI tools, and B2B commerce serving India and UAE businesses.',
      mainEntity: {
        '@type': 'Corporation',
        name: 'AKYIN Ventures',
        url: 'https://akyin.com',
      },
    },
  },
  '/ventures': {
    title: 'Our Ventures & Client Ecosystem | AKYIN Ventures',
    description:
      'Explore AKYIN Publishing, AKYIN Marketing Agency, AKYIN Store, and showcased platforms AICalc.in, Kartigo.online, BizNXT.online, and Budget Bazaar.',
    ogSiteName: 'AKYIN Ventures',
    twitterCard: 'summary_large_image',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Our Ventures & Client Ecosystem — AKYIN Ventures',
      url: 'https://akyin.com/ventures',
      description: 'Explore core operating ventures under AKYIN Ventures and featured client showcases.',
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'AKYIN Publishing',
            url: 'https://akyin.com/ventures/publishing',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'AKYIN Marketing Agency',
            url: 'https://akyin.com/ventures/marketing',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'AKYIN Store / AKYIN THRIFT',
            url: 'https://akyin.com/ventures/store',
          },
          {
            '@type': 'ListItem',
            position: 4,
            name: 'AICalc.in',
            url: 'https://akyin.com/ventures/aicalc',
          },
          {
            '@type': 'ListItem',
            position: 5,
            name: 'Kartigo.online',
            url: 'https://akyin.com/ventures/kartigo',
          },
          {
            '@type': 'ListItem',
            position: 6,
            name: 'BizNXT.online',
            url: 'https://akyin.com/ventures/biznxt',
          },
          {
            '@type': 'ListItem',
            position: 7,
            name: 'Budget Bazaar',
            url: 'https://akyin.com/ventures/budget-bazaar',
          },
        ],
      },
    },
  },
  '/digital-products': {
    title: 'AKYIN Digital Products — E-books, PDF Products & Digital Bundles',
    description:
      'Explore authored Amazon E-books alongside instant-download PDF guides, career kits, and personal finance bundles from AKYIN Digital Products on Gumroad.',
    ogSiteName: 'AKYIN Ventures',
    twitterCard: 'summary_large_image',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'AKYIN Digital Products — E-books, PDFs & Bundles',
      url: 'https://akyin.com/digital-products',
      description:
        'Three digital product categories from AKYIN: E-books on Amazon Kindle & Google Play, downloadable PDF Products, and multi-template Digital Bundles on Gumroad.',
    },
  },
  '/ventures/publishing': {
    title: 'AKYIN Publishing — Books & Digital Guides | AKYIN.com',
    description:
      'Explore eight published books on Amazon and three digital productivity & finance kits including The Discipline Code and The Money OS by AKYIN Publishing.',
    ogSiteName: 'AKYIN Ventures',
    twitterCard: 'summary_large_image',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          name: 'AKYIN Publishing',
          url: 'https://akyin.com/ventures/publishing',
          parentOrganization: { '@type': 'Corporation', name: 'AKYIN Ventures' },
        },
        {
          '@type': 'Book',
          name: 'The Discipline Code: Master Your Mind. Build Unbreakable Habits. Win Every Day.',
          author: { '@type': 'Person', name: 'Akyin S.' },
          publisher: { '@type': 'Organization', name: 'AKYIN Publishing' },
          inLanguage: 'en',
          bookFormat: 'https://schema.org/EBook',
          url: 'https://a.co/d/0ggfRzci',
        },
        {
          '@type': 'Book',
          name: 'BIOPIC OF LOSER: A Gritty Real-Life Biography of Failure, Resilience, and the Ultimate Corporate Automobile Hustle (1989–2013)',
          author: { '@type': 'Person', name: 'AKYIN S.' },
          publisher: { '@type': 'Organization', name: 'AKYIN Publishing' },
          inLanguage: 'en',
          bookFormat: 'https://schema.org/EBook',
          url: 'https://a.co/d/0ig3AHqX',
        },
        {
          '@type': 'Book',
          name: 'THE SCROLL RECOVERY PLAN: A 30-Day System to Stop Doomscrolling, Rebuild Focus, and Take Back Your Time',
          author: { '@type': 'Person', name: 'Akyin S.' },
          publisher: { '@type': 'Organization', name: 'AKYIN Publishing' },
          inLanguage: 'en',
          bookFormat: 'https://schema.org/EBook',
          url: 'https://a.co/d/0ewHC6eM',
        },
        {
          '@type': 'Book',
          name: 'The Wealth Trap: Why Smart People Stay Stuck, Make Emotional Money Mistakes, and Never Build the Wealth They Deserve',
          author: { '@type': 'Person', name: 'Akyin S.' },
          publisher: { '@type': 'Organization', name: 'AKYIN Publishing' },
          inLanguage: 'en',
          bookFormat: 'https://schema.org/EBook',
          url: 'https://a.co/d/0eUuZA8r',
        },
        {
          '@type': 'Book',
          name: 'THE RESET CODE: Why Smart People Stay Stuck, Self-Sabotage Success, and Repeat the Same Mistakes—And How to Finally Change Their Life',
          author: { '@type': 'Person', name: 'AKYIN S.' },
          publisher: { '@type': 'Organization', name: 'AKYIN Publishing' },
          inLanguage: 'en',
          bookFormat: 'https://schema.org/EBook',
          url: 'https://a.co/d/0h7g4V7g',
        },
        {
          '@type': 'Book',
          name: 'THE DISCIPLINE RESET: Break Bad Habits, Beat Distractions, Build Self-Discipline, and Achieve Consistent Success',
          author: { '@type': 'Person', name: 'Akyin S.' },
          publisher: { '@type': 'Organization', name: 'AKYIN Publishing' },
          inLanguage: 'en',
          bookFormat: 'https://schema.org/EBook',
          url: 'https://a.co/d/02kzLiOu',
        },
        {
          '@type': 'Book',
          name: 'THE OVERTHINKING RESET: Why Intelligent People Overthink, the Invisible Damage It Causes, and How to Break the First Mental Illusion',
          author: { '@type': 'Person', name: 'Akyin S.' },
          publisher: { '@type': 'Organization', name: 'AKYIN Publishing' },
          inLanguage: 'en',
          bookFormat: 'https://schema.org/EBook',
          url: 'https://a.co/d/0atu9L9M',
        },
        {
          '@type': 'Book',
          name: 'The Dopamine Reset Code: Break Phone Addiction, Rewire Your Brain, Build Laser Focus, and Reclaim Your Productivity in 30 Days',
          author: { '@type': 'Person', name: 'Akyin S.' },
          publisher: { '@type': 'Organization', name: 'AKYIN Publishing' },
          inLanguage: 'en',
          bookFormat: 'https://schema.org/EBook',
          url: 'https://a.co/d/0c9NrwA7',
        },
        {
          '@type': 'DigitalDocument',
          name: 'India ATS Resume & Job Search Kit',
          publisher: { '@type': 'Organization', name: 'AKYIN Publishing' },
          url: 'https://akyinspire.gumroad.com/l/atsresumekit',
        },
        {
          '@type': 'DigitalDocument',
          name: 'THE SCROLL RECOVERY PLAN',
          publisher: { '@type': 'Organization', name: 'AKYIN Publishing' },
          url: 'https://akyinspire.gumroad.com/l/THESCROLLRECOVERYPLAN?wanted=true',
        },
        {
          '@type': 'DigitalDocument',
          name: 'THE MONEY OS™ | Complete Personal Finance Planner & Budgeting System',
          publisher: { '@type': 'Organization', name: 'AKYIN Publishing' },
          url: 'https://akyinspire.gumroad.com/l/the-money-os?wanted=true',
        },
        {
          '@type': 'FAQPage',
          '@id': 'https://akyin.com/ventures/publishing#publishing-faq',
          name: 'AKYIN Publishing — Books & Digital Assets FAQ',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What books are published by AKYIN Publishing?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'AKYIN Publishing features eight published books by Akyin S., including The Discipline Code, Biopic of Loser, The Scroll Recovery Plan, The Wealth Trap, The Reset Code, The Discipline Reset, The Overthinking Reset, and The Dopamine Reset Code.',
              },
            },
            {
              '@type': 'Question',
              name: 'What digital assets and toolkits does AKYIN Publishing offer?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'AKYIN Publishing offers three downloadable digital assets on Gumroad: India ATS Resume & Job Search Kit, The Scroll Recovery Plan (digital edition), and The Money OS personal finance planner and budgeting system.',
              },
            },
            {
              '@type': 'Question',
              name: 'Where can I purchase AKYIN Publishing books and digital toolkits?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Published books are available on Amazon and Google Play Books, while digital productivity systems, career templates, and finance planners are available for instant download through AKYIN Publishing on Gumroad.',
              },
            },
            {
              '@type': 'Question',
              name: 'Does AKYIN Publishing support bulk book orders or distribution enquiries?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Institutional bulk book requests, licensing, and distribution discussions can be submitted directly via the Publishing Enquiries form on the page or by emailing connect@akyin.com.',
              },
            },
          ],
        },
      ],
    },
  },
  '/marketing': {
    title: 'AKYIN MARKETINGS — Full-Service Growth Marketing Agency',
    description:
      'Build Visibility. Attract Customers. Grow Your Business. Full-service digital marketing agency delivering lead generation, qualification, creative suites, and growth solutions.',
    ogSiteName: 'AKYIN Ventures',
    twitterCard: 'summary_large_image',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      '@id': 'https://akyin.com/marketing#service',
      name: 'AKYIN Marketing Agency',
      alternateName: 'AKYIN MARKETINGS',
      url: 'https://akyin.com/marketing',
      parentOrganization: { '@type': 'Corporation', name: 'AKYIN Ventures' },
      description:
        'Full-service digital marketing agency delivering Meta & Google lead generation, AI-assisted lead qualification, creative suites, and showroom sales training.',
      priceRange: '$$',
      areaServed: ['IN', 'AE', 'US', 'GB'],
      email: 'connect@akyin.com',
    },
  },
  '/ventures/marketing': {
    title: 'AKYIN MARKETINGS — Full-Service Growth Marketing Agency',
    description:
      'Full-service digital marketing agency delivering Meta & Google lead generation, AI-assisted lead qualification, creative suites, and showroom sales training.',
    ogSiteName: 'AKYIN Ventures',
    twitterCard: 'summary_large_image',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ProfessionalService',
          '@id': 'https://akyin.com/ventures/marketing#service',
          name: 'AKYIN Marketing Agency',
          alternateName: 'AKYIN MARKETINGS',
          url: 'https://akyin.com/ventures/marketing',
          parentOrganization: { '@type': 'Corporation', name: 'AKYIN Ventures' },
          description:
            'Full-service digital marketing agency delivering Meta & Google lead generation, AI-assisted lead qualification, creative suites, and showroom sales training.',
          priceRange: '$$',
          areaServed: ['IN', 'AE', 'US', 'GB'],
          email: 'connect@akyin.com',
        },
        {
          '@type': 'FAQPage',
          '@id': 'https://akyin.com/ventures/marketing#agency-faq',
          name: 'AKYIN MARKETINGS — Agency Services, Messaging & Pricing FAQ',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What marketing services does AKYIN MARKETINGS provide?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'AKYIN MARKETINGS provides 26 standalone agency and business-support services across Meta and Google lead generation, independent lead filtering and qualification, AI-assisted outbound calling, Bulk SMS Marketing, WhatsApp Business Messaging Setup, local SEO, influencer coordination, commercial sales training, and Business Creative & Documentation Services.',
              },
            },
            {
              '@type': 'Question',
              name: 'How are Lead Generation and Lead Filtering & Qualification separated?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Lead Generation and Lead Filtering & Qualification are strictly standalone deliverables. Lead Generation focuses on acquiring fresh buyer enquiries through targeted Meta and Google campaigns, while Lead Filtering & Qualification vets existing inbound enquiries via AI-assisted and human follow-up to deliver prioritized buyer sheets.',
              },
            },
            {
              '@type': 'Question',
              name: 'How are standalone agency services and advertising budgets billed?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Clients pay Meta and Google advertising spend directly from their own billing accounts. Agency fees apply independently per chosen service—for example Meta Ads Management is ₹40,000/month, Lead Filtering is ₹24,000/month, and Commercial Sales Training is ₹50,000 per session (applicable GST extra).',
              },
            },
            {
              '@type': 'Question',
              name: 'How are Bulk SMS Marketing and WhatsApp Business Messaging priced?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Bulk SMS Marketing is offered as a ₹3,000 package including 10,000 SMS credits (₹0.30 effective per SMS, with additional credits billed at the admin-configured rate). WhatsApp Business Messaging separates the ₹4,999 one-time setup fee from per-message usage billed at ₹1.50 per message. Messaging rates are subject to provider charges, applicable taxes, message category, destination, and delivery conditions confirmed in the written quotation.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can small businesses order creative and documentation services without an agency retainer?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Every service in Creative and Graphic Design, Business Documents and Presentations, and Excel and Reporting Services—including Logo Design, Thumbnail Design, Script Writing, PowerPoint Presentations, and Excel Reports—is available standalone as either a one-time project or a monthly option.',
              },
            },
            {
              '@type': 'Question',
              name: 'Does AKYIN sell standalone CRM software or operate as a managed service?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'AKYIN operates AI-assisted calling, lead qualification, and pipeline tracking internally as a managed agency service tailored to your campaign workflow rather than selling standalone SaaS CRM licenses.',
              },
            },
          ],
        },
      ],
    },
  },
  '/marketing/automotive': {
    title: 'Car Dealership Marketing & Test-Drive Leads | AKYIN',
    description:
      'Book qualified showroom test drives, not cold clicks. Targeted Meta & Google auto ads, lead vetting, and floor sales coaching for dealers. Get a quote.',
    ogSiteName: 'AKYIN Ventures',
    twitterCard: 'summary_large_image',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ProfessionalService',
          '@id': 'https://akyin.com/marketing/automotive#service',
          name: 'AKYIN Marketing — Automotive Division',
          url: 'https://akyin.com/marketing/automotive',
          parentOrganization: { '@type': 'Corporation', name: 'AKYIN Ventures' },
          description:
            'Book qualified showroom test drives, not cold clicks. Targeted Meta & Google auto ads, lead vetting, and floor sales coaching for dealers. Get a quote.',
          priceRange: '₹15,000 - ₹50,000',
          areaServed: ['IN', 'AE', 'US', 'GB'],
          email: 'connect@akyin.com',
        },
        {
          '@type': 'FAQPage',
          '@id': 'https://akyin.com/marketing/automotive#lead-qualification-faq',
          name: 'Lead Qualification FAQ — AKYIN Automotive Marketing',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'How does AKYIN filter high-intent automotive test-drive leads?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'AKYIN enforces strict separation between Meta/Google lead generation and multi-tier lead qualification. Every raw enquiry undergoes automated phone verification and AI-assisted plus human telephonic vetting to confirm vehicle model interest, budget readiness, purchase timeline, and preferred showroom or doorstep test-drive slot before routing.',
              },
            },
            {
              '@type': 'Question',
              name: 'What buyer signals are checked before routing a test-drive lead to dealership sales executives?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Each prospect is screened for target vehicle model and variant, on-road budget or financing readiness, purchase window (immediate vs. 30–90 days), local catchment proximity, and confirmed test-drive appointment intent, then classified as Hot, Warm, Future Follow-up, Unreachable, or Not Interested.',
              },
            },
            {
              '@type': 'Question',
              name: 'How quickly are qualified test-drive leads delivered to showroom teams?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Hot test-drive buyers are pushed within seconds via dealership CRM integrations and instant WhatsApp alerts to floor executives, backed by structured daily Excel qualification logs to eliminate follow-up leakage.',
              },
            },
            {
              '@type': 'Question',
              name: 'What is the difference between AKYIN lead generation and lead qualification?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Lead generation captures buyer demand through geo-fenced Meta and Google ads (with ad spend paid directly to platforms), while lead qualification vets incoming enquiries by phone and intent scoring so dealership sales teams focus exclusively on ready-to-visit test-drive buyers.',
              },
            },
          ],
        },
        {
          '@type': 'FAQPage',
          '@id': 'https://akyin.com/marketing/automotive#lead-impact-tracker-faq',
          name: 'Lead Impact Tracker FAQ — AKYIN Automotive Marketing',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What does the AKYIN Lead Impact Tracker measure for automotive dealerships?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'The Lead Impact Tracker lets dealerships simulate monthly ad budgets (₹30,000 to ₹5,00,000) across Hatchback/Compact Sedan, Midsize/Compact SUV, and Luxury/EV tiers to forecast Cost Per Test Drive (CPTD), showroom conversion rate, projected monthly test drives, and estimated car bookings.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can auto dealers download CSV reports from the Lead Impact Tracker?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Clicking Export CSV Report downloads a structured 30-day performance CSV containing daily Cost Per Test Drive (INR), estimated inbound leads, monthly ad budget, and selected vehicle tier for internal dealership records and management review.',
              },
            },
            {
              '@type': 'Question',
              name: 'How do the Cost Per Test Drive trend chart and zoom controls work?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'The interactive Recharts trend chart visualizes 30-day Cost Per Test Drive performance with 7D, 14D, and 30D zoom-in toggles and a draggable range brush in the 30-day view so dealers can inspect daily acquisition efficiency closely.',
              },
            },
            {
              '@type': 'Question',
              name: 'What does the 30-day moving average alert badge in the Lead Impact Tracker indicate?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'The benchmark alert badge automatically compares current Cost Per Test Drive against the 30-day moving average, notifying the dealership whenever CPTD exceeds the 30-day benchmark or confirming when efficiency is running below average.',
              },
            },
          ],
        },
      ],
    },
  },
  '/marketing/business': {
    title: 'AKYIN Business Marketing & Dedicated TSM | AKYIN',
    description:
      'Modular Meta & Google Ads, social content, creative design, conversion websites, and Dedicated Territory Sales Manager (TSM) proposals tailored to your business.',
    ogSiteName: 'AKYIN Ventures',
    twitterCard: 'summary_large_image',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      '@id': 'https://akyin.com/marketing/business#service',
      name: 'AKYIN Business Marketing & Dedicated TSM',
      url: 'https://akyin.com/marketing/business',
      parentOrganization: { '@type': 'Corporation', name: 'AKYIN Ventures' },
      description:
        'Business marketing agency services across digital acquisition, branding, conversion websites, and Dedicated Territory Sales Manager (TSM) coordination.',
      areaServed: ['IN', 'AE', 'SG'],
      email: 'connect@akyin.com',
    },
  },
  '/marketing/real-estate': {
    title: 'AKYIN Realty — Real Estate Growth Platform (India & UAE) | AKYIN',
    description:
      'Real Estate Growth, Made Simpler. An AI-assisted operating platform for real estate agencies in India and the UAE — from first enquiry to agent follow-up and property viewing.',
    ogSiteName: 'AKYIN Ventures',
    twitterCard: 'summary_large_image',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ProfessionalService',
          '@id': 'https://akyin.com/marketing/real-estate#service',
          name: 'AKYIN Realty — Real Estate Growth Division',
          url: 'https://akyin.com/marketing/real-estate',
          parentOrganization: { '@type': 'Corporation', name: 'AKYIN Ventures' },
          description:
            'AI-assisted operating platform and property agency marketing services for real estate agencies in India (INR) and the UAE (AED).',
          priceRange: '₹24,000 - ₹79,998',
          areaServed: ['IN', 'AE'],
          email: 'connect@akyin.com',
        },
        {
          '@type': 'FAQPage',
          '@id': 'https://akyin.com/marketing/real-estate#realty-faq',
          name: 'AKYIN Realty — India & UAE Real Estate Platform FAQ',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'How does AKYIN Realty support real estate agencies across India and the UAE?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'AKYIN Realty structures lead intake from approved sources, unified buyer profiles in INR or AED, follow-up ownership reminders, property shortlisting, agent handover, and agency manager oversight—supporting professional real estate agents rather than replacing their judgement.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can property agencies configure campaigns separately for India (INR) and the UAE (AED)?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. The AKYIN Realty Campaign Planner supports dedicated India INR budgets with city/locality and move-in readiness targeting alongside UAE AED budgets with Emirate, community, building, and overseas investor targeting.',
              },
            },
            {
              '@type': 'Question',
              name: 'Does AKYIN Realty replace property agents, or is human control preserved?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Human control is strictly preserved at every milestone. AI calling and messaging assist with initial intake and callback qualification with explicit opt-in and DND compliance, while licensed real estate advisors review every property shortlist and conduct all in-person or showroom viewings.',
              },
            },
            {
              '@type': 'Question',
              name: 'What enquiry sources and acquisition channels are supported for lead intake?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'AKYIN Realty captures inbound enquiries from agency and project websites, Meta Lead Ads (Facebook & Instagram), high-intent Google Search campaigns, WhatsApp Connect automated triage, and verified property portal feeds, attributing each lead to its verified source without unconsented scraping.',
              },
            },
            {
              '@type': 'Question',
              name: 'How does authorised property shortlisting work with agency inventory?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Shortlists match qualified buyer profiles exclusively from agency-authorised inventory—including RERA-registered developments, secondary resale homes, commercial spaces, and rental units—preventing unverified listings from reaching prospects.',
              },
            },
            {
              '@type': 'Question',
              name: 'What is the six-stage rollout sequence for deploying the Realty platform?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'The platform follows a disciplined six-stage implementation roadmap: 01 Discovery (audit current sources and branch structure), 02 Configuration (set INR/AED parameters and inventory rules), 03 Compliance Check (validate DND, TRAI, and UAE TDRA regulations), 04 Integration Test (sandbox lead capture and WhatsApp alerts), 05 Pilot (controlled single-branch or project run), and 06 Go-Live Review (full team handover and manager reporting sign-off).',
              },
            },
          ],
        },
      ],
    },
  },
  '/partners': {
    title: 'AKYIN Partners — Our Network Continues to Grow | AKYIN',
    description:
      'AKYIN works with businesses across different industries and markets. Explore our expanding verified partner network across India, UAE, and Singapore or apply to partner.',
    ogSiteName: 'AKYIN Ventures',
    twitterCard: 'summary_large_image',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'AKYIN Partners — Commercial Partner Network',
      url: 'https://akyin.com/partners',
      description:
        'AKYIN works with businesses across different industries and markets including BudgetBazaar, Autoclub, N S Traders, NYIKA Traders, Arusoco Ventures — Singapore, N S Corporation, L R Restaurant, and Al Falah Developer.',
    },
  },
  '/ventures/store': {
    title: 'AKYIN Store & AKYIN Thrift — Value Fashion Retail',
    description:
      'Shop curated men’s and women’s everyday fashion, apparel, and seasonal wardrobe collections at accessible discounted prices through AKYIN Thrift.',
    ogSiteName: 'AKYIN Ventures',
    twitterCard: 'summary_large_image',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'ClothingStore',
      name: 'AKYIN STORE · AKYIN THRIFT',
      url: 'https://akyin.com/ventures/store',
      parentOrganization: { '@type': 'Corporation', name: 'AKYIN Ventures' },
      description:
        'Curated men’s and women’s fashion and clothing at exceptional discounted prices through AKYIN THRIFT under AKYIN STORE.',
      priceRange: '$',
    },
  },
  '/ventures/aicalc': {
    title: 'AICalc.in — Smart AI & Manual Calculators | AKYIN',
    description:
      'Explore AICalc.in: combining natural-language AI calculation queries with classic manual financial, business, and everyday calculators online.',
    ogSiteName: 'AKYIN Ventures',
    twitterCard: 'summary_large_image',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'AICalc.in',
      url: 'https://aicalc.in',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'All',
      description:
        'Explore AICalc.in: combining natural-language AI calculation queries with classic manual financial, business, and everyday calculators online.',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
  },
  '/ventures/kartigo': {
    title: 'Kartigo — B2B Stock Supply & Wholesale Trade',
    description:
      'Connect with wholesale commercial inventory, bulk stock lots, and reliable B2B trade distribution opportunities across categories with Kartigo.',
    ogSiteName: 'AKYIN Ventures',
    twitterCard: 'summary_large_image',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WholesaleStore',
      name: 'Kartigo',
      url: 'https://akyin.com/ventures/kartigo',
      description:
        'B2B stock commerce and wholesale inventory supply platform connecting manufacturers, distributors, and retail buyers.',
    },
  },
  '/ventures/biznxt': {
    title: 'BizNXT — Business Clarity & Consulting',
    description:
      'Practical business clarity, commercial feasibility analysis, and structured opportunity exploration for founders and SMEs with BizNXT.',
    ogSiteName: 'AKYIN Ventures',
    twitterCard: 'summary_large_image',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'ConsultingService',
      name: 'BizNXT',
      url: 'https://akyin.com/ventures/biznxt',
      description:
        'Business guidance, feasibility analysis, and opportunity consulting for entrepreneurs and founders.',
    },
  },
  '/ventures/budget-bazaar': {
    title: 'Budget Bazaar — Everyday Value Retail | AKYIN Ventures',
    description:
      'Discover affordable household goods, everyday essentials, and value-first consumer retail selections curated by Budget Bazaar.',
    ogSiteName: 'AKYIN Ventures',
    twitterCard: 'summary_large_image',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'Store',
      name: 'Budget Bazaar',
      url: 'https://akyin.com/ventures/budget-bazaar',
      description:
        'Value-oriented retail brand bringing affordable household goods and everyday essentials directly to shoppers.',
    },
  },
  '/pricing': {
    title: 'Standalone Service Pricing & Quotation Builder (INR) | AKYIN Ventures',
    description:
      'Transparent INR pricing across every standalone AKYIN service—digital marketing, lead filtering, design, documents, Excel, Bulk SMS, WhatsApp setup, and training.',
    ogSiteName: 'AKYIN Ventures',
    twitterCard: 'summary_large_image',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          name: 'Standalone Service Pricing & Quotation Builder — AKYIN Ventures',
          url: 'https://akyin.com/pricing',
          mainEntity: {
            '@type': 'OfferCatalog',
            name: 'AKYIN Ventures Commercial Standalone Rate Card',
            itemListElement: [
              {
                '@type': 'Offer',
                name: 'Meta Ads Management',
                price: '40000',
                priceCurrency: 'INR',
              },
              {
                '@type': 'Offer',
                name: 'Lead Filtering & Qualification',
                price: '24000',
                priceCurrency: 'INR',
              },
              {
                '@type': 'Offer',
                name: 'Bulk SMS Marketing (10,000 Credits)',
                price: '3000',
                priceCurrency: 'INR',
              },
              {
                '@type': 'Offer',
                name: 'WhatsApp Business Messaging Setup (One-Time Setup)',
                price: '4999',
                priceCurrency: 'INR',
              },
              {
                '@type': 'Offer',
                name: 'Commercial & Dealership Sales Training',
                price: '50000',
                priceCurrency: 'INR',
              },
              {
                '@type': 'Offer',
                name: '1-on-1 Business Advisory (30 min IST)',
                price: '3998',
                priceCurrency: 'INR',
              },
            ],
          },
        },
        {
          '@type': 'FAQPage',
          name: 'AKYIN Commercial Pricing & Service Policy FAQs',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'Are AKYIN services sold as standalone offerings or forced bundles?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Every service across the AKYIN commercial rate card is 100% standalone. Clients can engage any individual service—such as Meta Ads management, Lead Filtering, Excel reporting, or WhatsApp setup—with zero mandatory bundles or compulsory lock-ins.',
              },
            },
            {
              '@type': 'Question',
              name: 'How does standalone flexibility work when customizing services?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'You can freely pick and choose any combination of standalone services, select your billing preference (one-time vs monthly retainer), and generate an instant tailored quotation with separate subtotals for setup and recurring commitments.',
              },
            },
            {
              '@type': 'Question',
              name: 'How are advertising media budgets billed?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Third-party advertising spend (Meta Ads, Google Ads) is billed directly to your own verified advertising account. AKYIN charges only for strategic management and creative execution, with zero markup on direct media spend.',
              },
            },
            {
              '@type': 'Question',
              name: 'What payment procedures, gateways, and methods are supported?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Payments are processed securely via Razorpay, supporting UPI, NetBanking, debit/credit cards, and corporate bank transfers. Standard rate cards are published in Indian Rupees (INR), with AED and USD invoices generated on request for international clients.',
              },
            },
            {
              '@type': 'Question',
              name: 'How do onboarding and invoice settlement procedures work?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Upon accepting your formal quotation or completing checkout, our operations desk reaches out within 24 business hours to set up your dedicated communication channel, verify credentials, and initiate the onboarding sprint.',
              },
            },
            {
              '@type': 'Question',
              name: 'Can I print or save a formatted copy of the rate card for internal company approvals?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes. Use the global Print Rate Card button on the /pricing page header to open an optimized print view with letterhead, breakdown tables, and terms formatted for executive reviews and corporate sign-offs.',
              },
            },
          ],
        },
      ],
    },
  },
  '/tools': {
    title: '20 Free Business, Marketing & Sales Tools | AKYIN.com',
    description:
      'Calculate marketing ROI, ROAS, CAC, CPL, break-even, GST, margins, commissions, and campaign quotes with 20 free interactive AKYIN business tools.',
    ogSiteName: 'AKYIN Ventures',
    twitterCard: 'summary_large_image',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'AKYIN Business, Marketing & Sales Calculators Suite',
      url: 'https://akyin.com/tools',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'All',
      description:
        'Suite of 20 free interactive calculators covering marketing ROI, ROAS, CAC, CPL, conversion rates, profit margins, break-even units, GST, sales commissions, and quotation estimates.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'INR',
      },
      provider: { '@id': 'https://akyin.com/#organization' },
    },
  },
  '/quote': {
    title: 'Official Quotation & Invoice Portal | AKYIN Ventures',
    description:
      'Review your AKYIN Ventures itemized commercial quotation, approve online, print an A4 PDF dossier, and complete verified Razorpay invoice payments.',
    ogSiteName: 'AKYIN Ventures',
    twitterCard: 'summary_large_image',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'AKYIN Ventures Quotation Portal',
      url: 'https://akyin.com/quote',
    },
  },
  '/advisory': {
    title: 'Book 1-on-1 Business Advisory (IST) | AKYIN Ventures',
    description:
      'Schedule a private 30-minute IST business advisory consultation with AKYIN Ventures for strategy, unit economics, feasibility, and sales conversion.',
    ogSiteName: 'AKYIN Ventures',
    twitterCard: 'summary_large_image',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'AKYIN Business Advisory & Consultation',
      url: 'https://akyin.com/advisory',
      provider: { '@type': 'Organization', name: 'AKYIN Ventures' },
      serviceType: 'Executive Business Advisory Session',
      description:
        '1-on-1 strategic consultation addressing business feasibility, sales conversion discipline, and venture execution on India Standard Time (Asia/Kolkata).',
      areaServed: ['IN', 'AE', 'Global'],
      offers: {
        '@type': 'Offer',
        price: '3998',
        priceCurrency: 'INR',
      },
    },
  },
  '/insights': {
    title: 'Business Insights & Automotive Trends | AKYIN Ventures',
    description:
      'Read practical perspectives on performance marketing, dealership test-drive conversion, publishing, retail positioning, and digital commerce from AKYIN.',
    ogSiteName: 'AKYIN Ventures',
    twitterCard: 'summary_large_image',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Insights & Business Philosophy — AKYIN Ventures',
      url: 'https://akyin.com/insights',
      description:
        'Operational perspectives and automotive marketing trends across publishing, full-service agency marketing, discounted fashion retail, AI tools, and B2B commerce.',
    },
  },
  '/terms': {
    title: 'Terms of Service & Billing Policy | AKYIN Ventures',
    description:
      'Read AKYIN Ventures Terms of Service, direct Meta & Google ad billing transparency, scope separation rules, and international commercial policies.',
    ogSiteName: 'AKYIN Ventures',
    twitterCard: 'summary_large_image',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Terms of Service — AKYIN Ventures',
      url: 'https://akyin.com/terms',
    },
  },
  '/privacy': {
    title: 'Privacy Policy & Data Protection | AKYIN Ventures',
    description:
      'Learn how AKYIN Ventures protects enquiry data with strict CSP rules, zero data-broker sharing, and verified security standards across akyin.com.',
    ogSiteName: 'AKYIN Ventures',
    twitterCard: 'summary_large_image',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Privacy Policy — AKYIN Ventures',
      url: 'https://akyin.com/privacy',
    },
  },
  '/contact': {
    title: 'Contact AKYIN Ventures — Enquiry & Advisory Desk',
    description:
      'Connect directly with AKYIN Ventures for marketing retainers, automotive lead systems, publishing, B2B commerce, and advisory across India and the UAE.',
    ogSiteName: 'AKYIN Ventures',
    twitterCard: 'summary_large_image',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Contact AKYIN Ventures',
      url: 'https://akyin.com/contact',
      mainEntity: {
        '@type': 'Corporation',
        name: 'AKYIN Ventures',
        url: 'https://whatsapp.com/channel/0029VbCz1qOJ3jurZuI6cM3U',
        email: 'connect@akyin.com',
      },
    },
  },
  '/sitemap': {
    title: 'Site Map & Complete Page Directory | AKYIN Ventures',
    description:
      'Browse all corporate pages, business calculators, operating venture showcases, pricing schedules, and official AKYIN Ventures channels in one directory.',
    ogSiteName: 'AKYIN Ventures',
    twitterCard: 'summary_large_image',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'ItemPage',
      name: 'Site Map & Directory — AKYIN Ventures',
      url: 'https://akyin.com/sitemap',
    },
  },
  '/admin': {
    title: 'AKYIN Ventures — Admin Management Console',
    description:
      'Restricted internal CRM, quotation, payment, and operational administration console for authorized AKYIN Ventures personnel.',
    ogSiteName: 'AKYIN Ventures',
    twitterCard: 'summary_large_image',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'AKYIN Ventures Admin Console',
      url: 'https://akyin.com/admin',
    },
  },
};

function parseRoute(pathname: string): AppRoute {
  const pathWithoutQueryAndHash = (pathname || '/').split('?')[0].split('#')[0];
  const cleaned = pathWithoutQueryAndHash.replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.includes(cleaned as StaticRoute)) {
    return cleaned as AppRoute;
  }
  if (/^\/services\/[a-z0-9-]+$/i.test(cleaned)) {
    return cleaned as AppRoute;
  }
  return '/';
}

function AppShell() {
  const shouldReduceMotion = useReducedMotion();
  const { routeMetaMap } = useRouteMeta();
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? parseRoute(window.location.pathname) : '/'
  );
  const mainRef = useRef<HTMLElement | null>(null);
  const pendingHashRef = useRef<string | null>(
    typeof window !== 'undefined' && window.location.hash
      ? window.location.hash.replace(/^#/, '')
      : null
  );
  const scrollCleanupRef = useRef<(() => void) | null>(null);
  const copyToastTimerRef = useRef<number | null>(null);
  const [copyToastVisible, setCopyToastVisible] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState('');

  const [contactDefaults, setContactDefaults] = useState({
    category: ENQUIRY_CATEGORIES[0] as string,
    vertical: BUSINESS_VERTICAL_OPTIONS[0] as string,
    enquiryType: ENQUIRY_TYPE_OPTIONS[0] as string,
  });

  const cancelPendingScroll = useCallback(() => {
    if (scrollCleanupRef.current) {
      scrollCleanupRef.current();
      scrollCleanupRef.current = null;
    }
  }, []);

  const scheduleHashScroll = useCallback(
    (hashId: string | null) => {
      cancelPendingScroll();
      if (typeof window === 'undefined') return;

      const behavior: ScrollBehavior = shouldReduceMotion ? 'auto' : 'smooth';
      if (!hashId) {
        pendingHashRef.current = null;
        window.scrollTo({ top: 0, behavior });
        return;
      }

      pendingHashRef.current = hashId;

      const tryScroll = (): boolean => {
        const target = document.getElementById(hashId);
        if (target) {
          target.scrollIntoView({ behavior, block: 'start' });
          pendingHashRef.current = null;
          return true;
        }
        return false;
      };

      let observer: MutationObserver | null = null;
      let timeoutId: number | null = null;

      const cleanup = () => {
        if (observer) {
          observer.disconnect();
          observer = null;
        }
        if (timeoutId !== null) {
          window.clearTimeout(timeoutId);
          timeoutId = null;
        }
      };

      const rafId = window.requestAnimationFrame(() => {
        if (tryScroll()) {
          cleanup();
          return;
        }

        const root = mainRef.current || document.body;
        observer = new MutationObserver(() => {
          if (tryScroll()) {
            cleanup();
          }
        });
        observer.observe(root, { childList: true, subtree: true });

        timeoutId = window.setTimeout(() => {
          cleanup();
          pendingHashRef.current = null;
        }, 5000);
      });

      scrollCleanupRef.current = () => {
        window.cancelAnimationFrame(rafId);
        cleanup();
      };
    },
    [cancelPendingScroll, shouldReduceMotion]
  );

  useEffect(() => {
    const handlePopState = () => {
      const nextRoute = parseRoute(window.location.pathname);
      const nextHash = window.location.hash ? window.location.hash.replace(/^#/, '') : null;
      pendingHashRef.current = nextHash;
      setCurrentRoute(nextRoute);
      if (nextRoute === currentRoute) {
        scheduleHashScroll(nextHash);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      cancelPendingScroll();
      if (copyToastTimerRef.current !== null) {
        window.clearTimeout(copyToastTimerRef.current);
      }
    };
  }, [cancelPendingScroll, currentRoute, scheduleHashScroll]);

  const handleCopyLink = useCallback(async () => {
    const targetUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${currentRoute}`
        : `https://akyin.com${currentRoute}`;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(targetUrl);
      }
      setCopiedUrl(targetUrl);
      setCopyToastVisible(true);
      if (copyToastTimerRef.current !== null) {
        window.clearTimeout(copyToastTimerRef.current);
      }
      copyToastTimerRef.current = window.setTimeout(() => {
        setCopyToastVisible(false);
        copyToastTimerRef.current = null;
      }, 2400);
    } catch {
      setCopiedUrl(targetUrl);
      setCopyToastVisible(true);
      if (copyToastTimerRef.current !== null) {
        window.clearTimeout(copyToastTimerRef.current);
      }
      copyToastTimerRef.current = window.setTimeout(() => {
        setCopyToastVisible(false);
        copyToastTimerRef.current = null;
      }, 2400);
    }
  }, [currentRoute]);

  useEffect(() => {
    const meta = !currentRoute.startsWith('/services/')
      ? (routeMetaMap[currentRoute] ?? ROUTE_META[currentRoute as StaticRoute])
      : null;

    if (meta) {
      document.title = meta.title;

      const canonicalUrl = `https://akyin.com${currentRoute === '/' ? '/' : currentRoute}`;
      let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.rel = 'canonical';
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', canonicalUrl);

      let descTag = document.querySelector('meta[name="description"]');
      if (!descTag) {
        descTag = document.createElement('meta');
        descTag.setAttribute('name', 'description');
        document.head.appendChild(descTag);
      }
      descTag.setAttribute('content', meta.description);

      // Enforce index/noindex directives per route
      const isPrivateRoute = currentRoute === '/admin' || currentRoute === '/quote';
      const robotsContent = isPrivateRoute
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
      let robotsTag = document.querySelector('meta[name="robots"]');
      if (!robotsTag) {
        robotsTag = document.createElement('meta');
        robotsTag.setAttribute('name', 'robots');
        document.head.appendChild(robotsTag);
      }
      robotsTag.setAttribute('content', robotsContent);

      // Update OpenGraph & Twitter tags (strictly keep og:title identical to <title>)
      const ogTitleValue = meta.title;
      const ogDescValue = meta.ogDescription || meta.description;
      const ogTypeValue = currentRoute === '/insights' ? 'article' : 'website';
      const ogSiteNameValue = meta.ogSiteName || 'AKYIN Ventures';
      const twitterCardValue = meta.twitterCard || 'summary_large_image';

      const upsertMetaTag = (attr: 'property' | 'name', key: string, content: string) => {
        let el = document.querySelector(`meta[${attr}="${key}"]`);
        if (!el) {
          el = document.createElement('meta');
          el.setAttribute(attr, key);
          document.head.appendChild(el);
        }
        el.setAttribute('content', content);
      };

      upsertMetaTag('property', 'og:site_name', ogSiteNameValue);
      upsertMetaTag('property', 'og:type', ogTypeValue);
      upsertMetaTag('property', 'og:title', ogTitleValue);
      upsertMetaTag('property', 'og:description', ogDescValue);
      upsertMetaTag('property', 'og:url', canonicalUrl);
      upsertMetaTag('property', 'og:image:alt', ogTitleValue);

      upsertMetaTag('name', 'twitter:card', twitterCardValue);
      upsertMetaTag('name', 'twitter:title', ogTitleValue);
      upsertMetaTag('name', 'twitter:description', ogDescValue);
      upsertMetaTag('name', 'twitter:image:alt', ogTitleValue);

      // Inject / update Schema.org structured data (JSON-LD) with automatic BreadcrumbList for sub-routes
      if (meta.structuredData) {
        let finalSchema: Record<string, unknown> = meta.structuredData;
        if (currentRoute !== '/' && currentRoute !== '/admin') {
          const trail = resolveBreadcrumbTrail(currentRoute);
          const breadcrumbItems = [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://akyin.com/',
            },
            ...trail.map((crumb, idx) => {
              const isLast = idx === trail.length - 1;
              const fallbackLabel = isLast
                ? meta.title.split('—')[0].split('|')[0].trim() || crumb.label
                : crumb.label;
              const targetPath = isLast
                ? currentRoute === '/marketing'
                  ? '/ventures/marketing'
                  : currentRoute
                : crumb.route || currentRoute;
              return {
                '@type': 'ListItem',
                position: idx + 2,
                name: currentRoute.startsWith('/services/') && isLast ? fallbackLabel : crumb.label,
                item: `https://akyin.com${targetPath}`,
              };
            }),
          ];
          const breadcrumbNode = {
            '@type': 'BreadcrumbList',
            itemListElement: breadcrumbItems,
          };
          if (Array.isArray((meta.structuredData as { '@graph'?: unknown[] })['@graph'])) {
            finalSchema = {
              '@context': 'https://schema.org',
              '@graph': [
                ...((meta.structuredData as { '@graph': unknown[] })['@graph'] || []),
                breadcrumbNode,
              ],
            };
          } else {
            const { ['@context']: _ctx, ...primaryNode } = meta.structuredData as Record<
              string,
              unknown
            >;
            finalSchema = {
              '@context': 'https://schema.org',
              '@graph': [primaryNode, breadcrumbNode],
            };
          }
        }

        let scriptTag = document.getElementById('akyin-schema-jsonld') as HTMLScriptElement | null;
        if (!scriptTag) {
          scriptTag = document.createElement('script');
          scriptTag.id = 'akyin-schema-jsonld';
          scriptTag.type = 'application/ld+json';
          document.head.appendChild(scriptTag);
        }
        scriptTag.textContent = JSON.stringify(finalSchema);
      }
    }
  }, [currentRoute, routeMetaMap]);

  const navigate = useCallback(
    (route: AppRoute) => {
      const [rawPath, hashPart] = route.split('#');
      const parsed = parseRoute(rawPath || '/');
      const cleanHash = hashPart ? hashPart.trim() : null;
      const fullTarget = cleanHash ? `${parsed}#${cleanHash}` : parsed;

      if (
        typeof window !== 'undefined' &&
        (window.location.pathname !== parsed ||
          (cleanHash && window.location.hash !== `#${cleanHash}`) ||
          (!cleanHash && window.location.hash))
      ) {
        window.history.pushState({}, '', fullTarget);
      }

      if (parsed === currentRoute) {
        scheduleHashScroll(cleanHash);
        return;
      }

      pendingHashRef.current = cleanHash;
      setCurrentRoute(parsed);
    },
    [currentRoute, scheduleHashScroll]
  );

  useEffect(() => {
    scheduleHashScroll(pendingHashRef.current);
  }, [currentRoute, scheduleHashScroll]);

  useEffect(() => {
    registerAkyinWebMcpTools(navigate);
  }, [navigate]);

  const navigateEcosystem = useCallback(() => {
    navigate('/#our-ecosystem' as AppRoute);
  }, [navigate]);

  const handleStartEnquiry = useCallback(
    (options: { category: string; vertical: string; enquiryType?: string }) => {
      setContactDefaults({
        category: options.category,
        vertical: options.vertical,
        enquiryType: options.enquiryType || ENQUIRY_TYPE_OPTIONS[0],
      });
      navigate('/contact');
    },
    [navigate]
  );

  const handleReturnHome = useCallback(() => navigate('/'), [navigate]);

  const renderLazyRoute = useCallback(
    (boundaryKey: string, pageLabel: string, element: ReactNode) => (
      <PageErrorBoundary key={boundaryKey} resetKey={boundaryKey} onReturnHome={handleReturnHome}>
        <Suspense key={boundaryKey} fallback={<GlobalLoadingSkeleton pageLabel={pageLabel} />}>
          {element}
        </Suspense>
      </PageErrorBoundary>
    ),
    [handleReturnHome]
  );

  const memoizedPageContent = useMemo(() => {
    if (currentRoute === '/admin') {
      return renderLazyRoute('/admin', 'Admin Console', <AdminPage onNavigate={navigate} />);
    }

    if (currentRoute.startsWith('/services/')) {
      const slug = currentRoute.slice('/services/'.length);
      return renderLazyRoute(
        `/services/${slug}`,
        'Service Scope & Pricing',
        <ServiceDetailPage slug={slug} onNavigate={navigate} />
      );
    }

    switch (currentRoute) {
      case '/':
        return (
          <PageErrorBoundary resetKey="/" onReturnHome={handleReturnHome}>
            <HomePage onNavigate={navigate} onStartEnquiry={handleStartEnquiry} />
          </PageErrorBoundary>
        );
      case '/about':
        return renderLazyRoute('/about', 'About AKYIN Ventures', <AboutPage onNavigate={navigate} />);
      case '/ventures':
        return renderLazyRoute(
          '/ventures',
          'Our Ventures Portfolio',
          <BusinessesPage onNavigate={navigate} onStartEnquiry={handleStartEnquiry} />
        );
      case '/ventures/publishing':
        return renderLazyRoute(
          '/ventures/publishing',
          'AKYIN Publishing',
          <PublishingPage onNavigate={navigate} />
        );
      case '/digital-products':
        return renderLazyRoute(
          '/digital-products',
          'AKYIN Digital Products',
          <DigitalProductsPage onNavigate={navigate} />
        );
      case '/marketing':
      case '/ventures/marketing':
        return renderLazyRoute(
          currentRoute,
          'AKYIN MARKETINGS',
          <MarketingPage onNavigate={navigate} />
        );
      case '/marketing/automotive':
        return renderLazyRoute(
          '/marketing/automotive',
          'Automotive Marketing',
          <AutomotiveMarketingPage onNavigate={navigate} />
        );
      case '/marketing/business':
        return renderLazyRoute(
          '/marketing/business',
          'Business Marketing & Dedicated TSM',
          <BusinessMarketingWrapperRoute onNavigate={navigate} />
        );
      case '/marketing/real-estate':
        return renderLazyRoute(
          '/marketing/real-estate',
          'AKYIN Realty (India & UAE)',
          <RealEstateMarketingPage onNavigate={navigate} />
        );
      case '/partners':
        return renderLazyRoute(
          '/partners',
          'AKYIN Partners',
          <PartnersPage onNavigate={navigate} />
        );
      case '/ventures/store':
        return renderLazyRoute('/ventures/store', 'AKYIN Store', <StorePage />);
      case '/ventures/aicalc':
        return renderLazyRoute('/ventures/aicalc', 'AICalc.in', <AICalcPage />);
      case '/ventures/kartigo':
        return renderLazyRoute('/ventures/kartigo', 'Kartigo.online', <KartigoPage />);
      case '/ventures/biznxt':
        return renderLazyRoute('/ventures/biznxt', 'BizNXT.online', <BizNXTPage onNavigate={navigate} />);
      case '/ventures/budget-bazaar':
        return renderLazyRoute('/ventures/budget-bazaar', 'Budget Bazaar', <BudgetBazaarPage />);
      case '/pricing':
        return renderLazyRoute(
          '/pricing',
          'Pricing & Quotation Builder',
          <PricingPage onNavigate={navigate} onStartEnquiry={handleStartEnquiry} />
        );
      case '/tools':
        return renderLazyRoute('/tools', 'Business Tools & Calculators', <ToolsPage onNavigate={navigate} />);
      case '/quote':
        return renderLazyRoute('/quote', 'Quotation & Invoice Portal', <QuotePortalPage onNavigate={navigate} />);
      case '/advisory':
        return renderLazyRoute('/advisory', 'Business Advisory', <AdvisoryPage onNavigate={navigate} />);
      case '/insights':
        return renderLazyRoute('/insights', 'Insights & Philosophy', <InsightsPage onNavigate={navigate} />);
      case '/terms':
        return renderLazyRoute('/terms', 'Terms of Service', <TermsPage onNavigate={navigate} section="terms" />);
      case '/privacy':
        return renderLazyRoute('/privacy', 'Privacy Policy', <TermsPage onNavigate={navigate} section="privacy" />);
      case '/contact':
        return renderLazyRoute(
          '/contact',
          'Contact AKYIN Ventures',
          <ContactPage
            defaultCategory={contactDefaults.category}
            defaultVertical={contactDefaults.vertical}
            defaultEnquiryType={contactDefaults.enquiryType}
            onNavigate={navigate}
          />
        );
      case '/sitemap':
        return renderLazyRoute('/sitemap', 'Sitemap Directory', <SitemapPage onNavigate={navigate} />);
      default:
        return (
          <PageErrorBoundary resetKey="/" onReturnHome={handleReturnHome}>
            <HomePage onNavigate={navigate} onStartEnquiry={handleStartEnquiry} />
          </PageErrorBoundary>
        );
    }
  }, [currentRoute, contactDefaults, navigate, handleStartEnquiry, handleReturnHome, renderLazyRoute]);

  return (
    <div
      data-route={currentRoute}
      className="min-h-screen flex flex-col bg-[#F5F5F7] text-[#1D1D1F]"
    >
      <ReadingProgressBar />

      <Navbar
        currentRoute={currentRoute}
        onNavigate={navigate}
        onNavigateEcosystem={navigateEcosystem}
      />

      <main ref={mainRef} className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentRoute}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10, scale: 0.996 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6, scale: 0.998 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            <BreadcrumbBar
              currentRoute={currentRoute}
              onNavigate={navigate}
              onCopyLink={handleCopyLink}
              copied={copyToastVisible}
            />
            {memoizedPageContent}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer
        onNavigate={navigate}
        onStartEnquiry={handleStartEnquiry}
        onCopyLink={handleCopyLink}
        copied={copyToastVisible}
      />

      <ScrollToTopButton currentRoute={currentRoute} />

      <ConsultantAiWidget currentRoute={currentRoute} onNavigate={navigate} />

      <FloatingContactWidget currentRoute={currentRoute} onNavigate={navigate} />

      <CopyToast visible={copyToastVisible} copiedUrl={copiedUrl} />
    </div>
  );
}

export default function App() {
  return (
    <MarketProvider>
      <RealtyShortlistProvider>
        <SiteConfigProvider>
          <RouteMetaProvider defaultRouteMeta={ROUTE_META}>
            <AppShell />
          </RouteMetaProvider>
        </SiteConfigProvider>
      </RealtyShortlistProvider>
    </MarketProvider>
  );
}
