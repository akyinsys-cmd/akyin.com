export type AppRoute =
  | '/'
  | '/about'
  | '/ventures'
  | '/ventures/publishing'
  | '/digital-products'
  | '/marketing'
  | '/ventures/marketing'
  | '/marketing/automotive'
  | '/marketing/business'
  | '/marketing/real-estate'
  | '/partners'
  | '/ventures/store'
  | '/ventures/aicalc'
  | '/ventures/kartigo'
  | '/ventures/biznxt'
  | '/ventures/budget-bazaar'
  | '/pricing'
  | '/advisory'
  | '/insights'
  | '/terms'
  | '/privacy'
  | '/contact'
  | '/tools'
  | '/quote'
  | '/sitemap'
  | '/admin'
  | `/services/${string}`;

export interface VentureOverview {
  id: string;
  code: string;
  name: string;
  shortName: string;
  route: AppRoute;
  sector: string;
  positioning: string;
  description: string;
  externalUrl?: string;
  externalLabel?: string;
  image: string;
  imageAlt: string;
  logo?: string;
  logoAlt?: string;
}

export type ServiceCategory =
  | 'all'
  | 'lead-crm'
  | 'creative-media'
  | 'campaigns-local'
  | 'sales-training'
  | 'creative-docs';

export interface MarketingService {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  scopeNote?: string;
  summary: string;
  deliverables: string[];
  rateCardMatch: string;
}

export interface ExperienceMilestone {
  number: string;
  title: string;
  spectrum: string;
  description: string;
}

export interface PricingPackage {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  setupFee: string;
  monthlyFee: string;
  includes: string[];
  excludes: string[];
  enquiryServiceValue: string;
  featured?: boolean;
}

export type RateCardFilterGroup =
  | 'All'
  | 'Marketing'
  | 'Design & Content'
  | 'Lead & Messaging'
  | 'Systems & Support'
  | 'Training';

export const RATE_CARD_FILTER_GROUPS: readonly Exclude<RateCardFilterGroup, 'All'>[] = [
  'Marketing',
  'Design & Content',
  'Lead & Messaging',
  'Systems & Support',
  'Training',
] as const;

export interface RateCardItem {
  id: string;
  service: string;
  category: string;
  filterGroup: Exclude<RateCardFilterGroup, 'All'>;
  fee: string;
  numericFee: number;
  lastQuarterFee: string;
  lastQuarterNumericFee: number;
  unit: string;
  notes: string;
}

export const SERVICE_MARKETPLACE_CATEGORIES = [
  'Automotive Marketing',
  'Digital Marketing',
  'Social Media Management',
  'Creative and Graphic Design',
  'Video and Content Services',
  'Business Documents and Presentations',
  'Excel and Reporting Services',
  'Messaging and Communication',
  'Lead Management and CRM',
  'Business Consulting and Training',
] as const;

export const MESSAGING_DISCLAIMER =
  'Messaging rates are subject to provider charges, applicable taxes, message category, destination and delivery conditions. Final charges are confirmed in the quotation.';

export const OFFICIAL_CONTACT = {
  parentBrand: 'AKYIN VENTURES',
  contactName: 'Shaikh Nazir',
  domain: 'https://akyin.com',
  websiteLabel: 'akyin.com',
  email: 'connect@akyin.com',
  whatsappLabel: 'WhatsApp Connect',
  whatsappChannelUrl: 'https://whatsapp.com/channel/0029VbCz1qOJ3jurZuI6cM3U',
  whatsappUrl: 'https://whatsapp.com/channel/0029VbCz1qOJ3jurZuI6cM3U',
  internationalPositioning: 'Building Businesses. Creating Opportunities.',
  internationalSupportLine: 'Serving businesses across India and the UAE.',
  regionIndicator: 'INDIA 🇮🇳 | UAE 🇦🇪',
  marketingSocialHandle: '@akyinventures',
  marketingSocials: [
    {
      id: 'facebook',
      name: 'Facebook',
      displayLabel: 'Facebook – Follow AKYIN',
      url: 'https://www.facebook.com/profile.php?id=61595204474890',
      handle: 'Follow AKYIN',
    },
    {
      id: 'youtube',
      name: 'YouTube',
      displayLabel: 'YouTube – Subscribe to AKYIN Marketing',
      url: 'https://youtube.com/@akyinmarketing?si=hgB_tEfczt79H7wW',
      handle: 'Subscribe to AKYIN Marketing',
    },
    {
      id: 'instagram',
      name: 'Instagram',
      displayLabel: 'Instagram – Follow AKYIN Ventures',
      url: 'https://www.instagram.com/akyinventures/',
      handle: 'Follow AKYIN Ventures',
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      displayLabel: 'WhatsApp – Join AKYIN Updates',
      url: 'https://whatsapp.com/channel/0029VbCz1qOJ3jurZuI6cM3U',
      handle: 'Join AKYIN Updates',
    },
  ],
} as const;

export interface PublishedBook {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  author: string;
  amazonUrl: string;
  asin: string;
  coverImage: string;
  coverAlt: string;
  marketplaceLabel: string;
}

export interface DigitalProduct {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  gumroadUrl: string;
  coverImage: string;
  coverAlt: string;
  platformLabel: string;
}

export const PUBLISHING_LINKS = {
  amazonAuthorStore:
    'https://www.amazon.com/stores/Akyin-S/author/B0H6SY7N3T?_encoding=UTF8&pd_rd_w=r7GRE&content-id=amzn1.sym.7e190e19-9f6f-4df8-807a-5a7608594741&pd_rd_wg=EdC74&pd_rd_r=d01ba7b6-b1c7-4bd2-87fb-cbd0fc9deddb&ref=ap_rdr&shoppingPortalEnabled=true&ccs_id=98bb1963-9c8a-4dab-9f1b-d21a6f908208',
  googlePlayDisciplineCode:
    'https://play.google.com/store/books/details/Akyin_s_THE_DISCIPLINE_CODE?id=seHuEQAAQBAJ',
  pinterest: 'https://pin.it/1R8DhimEe',
} as const;

export const PUBLISHING_BOOKS: PublishedBook[] = [
  {
    id: 'book-discipline-code',
    number: '01',
    title: 'The Discipline Code',
    subtitle: 'Master Your Mind. Build Unbreakable Habits. Win Every Day.',
    author: 'Akyin S.',
    amazonUrl: 'https://a.co/d/0ggfRzci',
    asin: 'B0H6R3BCQR',
    coverImage: '/assets/books/the-discipline-code.jpg',
    coverAlt: 'Official Amazon book cover of The Discipline Code by Akyin S.',
    marketplaceLabel: 'Amazon · Kindle Edition',
  },
  {
    id: 'book-biopic-of-loser',
    number: '02',
    title: 'BIOPIC OF LOSER',
    subtitle:
      'A Gritty Real-Life Biography of Failure, Resilience, and the Ultimate Corporate Automobile Hustle (1989–2013)',
    author: 'AKYIN S. & MAULA S.',
    amazonUrl: 'https://a.co/d/0ig3AHqX',
    asin: 'B0H2QTMXP9',
    coverImage: '/assets/books/biopic-of-loser.jpg',
    coverAlt: 'Official Amazon book cover of Biopic of Loser by AKYIN S. and MAULA S.',
    marketplaceLabel: 'Amazon · Kindle Edition',
  },
  {
    id: 'book-scroll-recovery-plan',
    number: '03',
    title: 'THE SCROLL RECOVERY PLAN',
    subtitle:
      'A 30-Day System to Stop Doomscrolling, Rebuild Focus, and Take Back Your Time',
    author: 'Akyin S.',
    amazonUrl: 'https://a.co/d/0ewHC6eM',
    asin: 'B0HKQ8DDSY',
    coverImage: '/assets/books/the-scroll-recovery-plan.jpg',
    coverAlt: 'Official Amazon book cover of The Scroll Recovery Plan by Akyin S.',
    marketplaceLabel: 'Amazon · Kindle Edition',
  },
  {
    id: 'book-wealth-trap',
    number: '04',
    title: 'The Wealth Trap',
    subtitle:
      'Why Smart People Stay Stuck, Make Emotional Money Mistakes, and Never Build the Wealth They Deserve',
    author: 'Akyin S.',
    amazonUrl: 'https://a.co/d/0eUuZA8r',
    asin: 'B0H4YG4CM9',
    coverImage: '/assets/books/the-wealth-trap.jpg',
    coverAlt: 'Official Amazon book cover of The Wealth Trap by Akyin S.',
    marketplaceLabel: 'Amazon · Kindle Edition',
  },
  {
    id: 'book-reset-code',
    number: '05',
    title: 'THE RESET CODE',
    subtitle:
      'Why Smart People Stay Stuck, Self-Sabotage Success, and Repeat the Same Mistakes—And How to Finally Change Their Life',
    author: 'AKYIN S.',
    amazonUrl: 'https://a.co/d/0h7g4V7g',
    asin: 'B0H5DRF16M',
    coverImage: '/assets/books/the-reset-code.jpg',
    coverAlt: 'Official Amazon book cover of The Reset Code by AKYIN S.',
    marketplaceLabel: 'Amazon · Kindle Edition',
  },
  {
    id: 'book-discipline-reset',
    number: '06',
    title: 'THE DISCIPLINE RESET',
    subtitle:
      'Break Bad Habits, Beat Distractions, Build Self-Discipline, and Achieve Consistent Success',
    author: 'Akyin S.',
    amazonUrl: 'https://a.co/d/02kzLiOu',
    asin: 'B0H4X1BPH7',
    coverImage: '/assets/books/the-discipline-reset.jpg',
    coverAlt: 'Official Amazon book cover of The Discipline Reset by Akyin S.',
    marketplaceLabel: 'Amazon · Kindle Edition',
  },
  {
    id: 'book-overthinking-reset',
    number: '07',
    title: 'THE OVERTHINKING RESET',
    subtitle:
      'Why Intelligent People Overthink, the Invisible Damage It Causes, and How to Break the First Mental Illusion',
    author: 'Akyin S.',
    amazonUrl: 'https://a.co/d/0atu9L9M',
    asin: 'B0GY8NZGKB',
    coverImage: '/assets/books/the-overthinking-reset.jpg',
    coverAlt: 'Official Amazon book cover of The Overthinking Reset by Akyin S.',
    marketplaceLabel: 'Amazon · Kindle Edition',
  },
  {
    id: 'book-dopamine-reset-code',
    number: '08',
    title: 'The Dopamine Reset Code',
    subtitle:
      'Break Phone Addiction, Rewire Your Brain, Build Laser Focus, and Reclaim Your Productivity in 30 Days',
    author: 'Akyin S.',
    amazonUrl: 'https://a.co/d/0c9NrwA7',
    asin: 'B0H7M6R3RH',
    coverImage: '/assets/books/the-dopamine-reset-code.jpg',
    coverAlt: 'Official Amazon book cover of The Dopamine Reset Code by Akyin S.',
    marketplaceLabel: 'Amazon · Kindle Edition',
  },
];

export const GUMROAD_DIGITAL_PRODUCTS: DigitalProduct[] = [
  {
    id: 'digital-ats-resume-kit',
    number: '01',
    title: 'India ATS Resume & Job Search Kit',
    shortTitle: 'ATS Resume Kit',
    description:
      'Land your next opportunity with a smarter job-search system. The India ATS Resume & Job Search Kit by Akyin is a complete digital career toolkit.',
    gumroadUrl: 'https://akyinspire.gumroad.com/l/atsresumekit',
    coverImage: '/assets/digital-products/ats-resume-kit.png',
    coverAlt: 'Official cover artwork for India ATS Resume & Job Search Kit on Gumroad',
    platformLabel: 'Gumroad · Digital Career Toolkit',
  },
  {
    id: 'digital-scroll-recovery-plan',
    number: '02',
    title: 'THE SCROLL RECOVERY PLAN',
    shortTitle: 'The Scroll Recovery Plan',
    description:
      'A 30-Day System to Stop Doomscrolling, Rebuild Focus, and Take Back Your Time.',
    gumroadUrl: 'https://akyinspire.gumroad.com/l/THESCROLLRECOVERYPLAN?wanted=true',
    coverImage: '/assets/digital-products/scroll-recovery-plan.png',
    coverAlt: 'Official cover artwork for The Scroll Recovery Plan digital guide on Gumroad',
    platformLabel: 'Gumroad · 30-Day Focus System',
  },
  {
    id: 'digital-money-os',
    number: '03',
    title: 'THE MONEY OS™ | Complete Personal Finance Planner & Budgeting System',
    shortTitle: 'The Money OS',
    description:
      'Take control of your money with a system you’ll actually use. THE MONEY OS™ is a practical personal finance planner designed to organize your personal finances.',
    gumroadUrl: 'https://akyinspire.gumroad.com/l/the-money-os?wanted=true',
    coverImage: '/assets/digital-products/the-money-os.png',
    coverAlt: 'Official cover artwork for THE MONEY OS Complete Personal Finance Planner on Gumroad',
    platformLabel: 'Gumroad · Personal Finance OS',
  },
];

export const EXTERNAL_VERTICAL_URLS = {
  aicalc: 'https://aicalc.in',
} as const;

export const BRAND_LOGOS = {
  publishing: '/src/assets/images/publishing_brand_logo_1795890142591.jpg',
  marketing: '/src/assets/images/marketing_brand_logo_1795890142877.jpg',
  store: '/src/assets/images/store_brand_logo_1795890143819.jpg',
  aicalc: '/src/assets/images/aicalc_brand_logo_1795890144455.jpg',
  kartigo: '/src/assets/images/kartigo_brand_logo_1795890144591.jpg',
  biznxt: '/src/assets/images/biznxt_brand_logo_1795890159151.jpg',
  budgetBazaar: '/src/assets/images/budget_bazaar_logo_1795890161599.jpg',
} as const;

export const IMAGES = {
  liquidGlassHero: '/src/assets/images/apple_hero_glass_monolith_1795345424385.jpg',
  liquidGlassVentures: '/src/assets/images/apple_ventures_stack_1795345421049.jpg',
  liquidGlassAdvisory: '/src/assets/images/apple_advisory_console_1795345421545.jpg',
  warmCorporateHero: '/src/assets/images/apple_hero_glass_monolith_1795345424385.jpg',
  warmEditorialStudio: '/src/assets/images/apple_ventures_stack_1795345421049.jpg',
  aicalcWorkspace: '/src/assets/images/aicalc_hero_asset_1795890178813.jpg',
  publishingHero: '/src/assets/images/publishing_hero_asset_1795890162107.jpg',
  disciplineCodeBook: '/src/assets/images/apple_discipline_book_1795345421096.jpg',
  heroShowroom: '/src/assets/images/apple_sales_coaching_1795345420916.jpg',
  salesTraining: '/src/assets/images/marketing_hero_asset_1795890162835.jpg',
  automotiveHeritage: '/src/assets/images/apple_agency_heritage_1795345553029.jpg',
  thriftHero: '/src/assets/images/store_hero_asset_1795890163107.jpg',
  thriftFlatlay: '/src/assets/images/apple_store_thrift_stack_1795345421794.jpg',
  kartigoWarehouse: '/src/assets/images/apple_kartigo_cubes_1795345421779.jpg',
  biznxtConsulting: '/src/assets/images/apple_biznxt_compass_1795345424719.jpg',
  biznxtStrategy: '/src/assets/images/apple_biznxt_playbook_1795345421019.jpg',
  budgetBazaarRetail: '/src/assets/images/apple_budget_bazaar_goods_1795345421332.jpg',
  pricingHero: '/src/assets/images/pricing_hero_monolith_1795888558322.jpg',
  pricingLeadCrm: '/src/assets/images/pricing_lead_crm_studio_neutral_1795888778232.jpg',
  pricingMessaging: '/src/assets/images/pricing_messaging_studio_neutral_1795888778736.jpg',
  realtyHero: '/src/assets/images/realty_miniature_city_hero_1795972593618.jpg',
  realtyMiniatureCity: '/src/assets/images/realty_miniature_city_hero_1795972593618.jpg',
  realtyFloatingDashboard: '/src/assets/images/realty_floating_dashboard_3d_1795972595297.jpg',
  realtyAiAssistantRobot: '/src/assets/images/realty_ai_concierge_robot_3d_1795972595123.jpg',
  realtyIndia: '/src/assets/images/realty_india_isometric_township_1795972596353.jpg',
  realtyIndiaIsometric: '/src/assets/images/realty_india_isometric_township_1795972596353.jpg',
  realtyUae: '/src/assets/images/realty_uae_isometric_skyline_1795972594956.jpg',
  realtyUaeIsometric: '/src/assets/images/realty_uae_isometric_skyline_1795972594956.jpg',
  realtyManagerDashboard: '/src/assets/images/realty_manager_dashboard_3d_1795973066676.jpg',
  workflowLeadCapture: '/src/assets/images/workflow_lead_capture_3d_1795973066384.jpg',
  workflowQualification: '/src/assets/images/workflow_qualification_3d_1795973067719.jpg',
  workflowViewing: '/src/assets/images/workflow_viewing_3d_1795973066522.jpg',
  realtyAdvisoryGallery: '/src/assets/images/realty_advisory_gallery_1795972154173.jpg',
  realtyEnquiryDesk: '/src/assets/images/realty_enquiry_desk_1795972155431.jpg',
  realtyPavilionArt: '/src/assets/images/realty_hero_masterpiece_1795972152618.jpg',
} as const;

export const VENTURES_PORTFOLIO: VentureOverview[] = [
  {
    id: 'publishing',
    code: '01',
    name: 'AKYIN Publishing',
    shortName: 'Akyin Publishing',
    route: '/ventures/publishing',
    sector: 'Book & Digital Publishing · 8 Books',
    positioning: 'Stories, Knowledge & Ideas Worth Sharing.',
    description:
      'Discover books published by AKYIN, created to inspire learning, personal development, and new perspectives across Amazon and Google Play Books.',
    externalUrl: PUBLISHING_LINKS.amazonAuthorStore,
    externalLabel: 'Amazon Author Store',
    image: IMAGES.publishingHero,
    imageAlt: 'Isolated matte hardcover edition and glass e-reader stamped with AKYIN emblem',
    logo: BRAND_LOGOS.publishing,
    logoAlt: 'AKYIN Publishing minimalist monochrome logo',
  },
  {
    id: 'marketing',
    code: '02',
    name: 'AKYIN Marketing',
    shortName: 'Akyin Marketing',
    route: '/ventures/marketing',
    sector: 'Full-Service Marketing Agency & Growth Strategy',
    positioning: 'Build Brand Demand. Convert Better Enquiries.',
    description:
      'Full-service performance marketing agency helping retail, service businesses, commercial brands, and automotive dealers acquire buyers, qualify existing enquiries, and strengthen sales execution.',
    image: IMAGES.salesTraining,
    imageAlt: 'Isolated brushed aluminum analytics slate, glass prism, and AKYIN emblem block',
    logo: BRAND_LOGOS.marketing,
    logoAlt: 'AKYIN Marketing minimalist monochrome logo',
  },
  {
    id: 'store',
    code: '03',
    name: 'AKYIN Store · AKYIN Thrift',
    shortName: 'Akyin Store',
    route: '/ventures/store',
    sector: 'Clothing & Fashion Retail',
    positioning: 'Affordable Fashion. Exceptional Discounts.',
    description:
      'Consumer clothing retail brand featuring fashion sub-brand AKYIN THRIFT, focused on offering carefully selected men’s and women’s apparel at exceptional discounted prices.',
    image: IMAGES.thriftHero,
    imageAlt: 'Tailored monochrome jacket on brushed titanium hanger with AKYIN metal tag',
    logo: BRAND_LOGOS.store,
    logoAlt: 'AKYIN Store and Thrift minimalist monochrome logo',
  },
  {
    id: 'aicalc',
    code: '04',
    name: 'AICalc',
    shortName: 'AICalc',
    route: '/ventures/aicalc',
    sector: 'AI Math & Productivity Workspace',
    positioning: 'Fast, Smart Calculations Made Effortless.',
    description:
      'Natural-language math, unit conversions, financial formulas, and smart workspace calculations powered by modern AI engines for professionals and students.',
    externalUrl: 'https://aicalc.in',
    externalLabel: 'Launch aicalc.in',
    image: IMAGES.aicalcWorkspace,
    imageAlt: 'Monochrome precision AI hardware console and computational device stamped with AICalc emblem',
    logo: BRAND_LOGOS.aicalc,
    logoAlt: 'AICalc minimalist monochrome logo',
  },
  {
    id: 'kartigo',
    code: '05',
    name: 'Kartigo',
    shortName: 'Kartigo',
    route: '/ventures/kartigo',
    sector: 'B2B Wholesale & Supply Chain',
    positioning: 'Bulk Commerce. Reliable Sourcing.',
    description:
      'Wholesale procurement and supply platform connecting manufacturers, distributors, and retail businesses with verified inventory and streamlined logistics.',
    image: IMAGES.kartigoWarehouse,
    imageAlt: 'Isolated architectural frosted glass cubes stamped with Kartigo geometric symbol',
    logo: BRAND_LOGOS.kartigo,
    logoAlt: 'Kartigo minimalist monochrome logo',
  },
  {
    id: 'biznxt',
    code: '06',
    name: 'BizNXT',
    shortName: 'BizNXT',
    route: '/ventures/biznxt',
    sector: 'Business Consulting & Incubation',
    positioning: 'Empowering Next-Gen Enterprises.',
    description:
      'Strategic advisory, digital transformation playbooks, and commercial guidance for emerging entrepreneurs and established enterprises scaling across sectors.',
    image: IMAGES.biznxtConsulting,
    imageAlt: 'Isolated precision brushed compass and strategic navigation instruments with BizNXT emblem',
    logo: BRAND_LOGOS.biznxt,
    logoAlt: 'BizNXT minimalist monochrome logo',
  },
  {
    id: 'budget-bazaar',
    code: '07',
    name: 'Budget Bazaar',
    shortName: 'Budget Bazaar',
    route: '/ventures/budget-bazaar',
    sector: 'Everyday Value Retail',
    positioning: 'Everyday Essentials. Real Savings.',
    description:
      'Value-oriented retail network providing quality everyday household essentials, groceries, and consumer merchandise at honest, budget-conscious prices.',
    image: IMAGES.budgetBazaarRetail,
    imageAlt: 'Curated household essentials and sleek stainless vessels with Budget Bazaar insignia',
    logo: BRAND_LOGOS.budgetBazaar,
    logoAlt: 'Budget Bazaar minimalist monochrome logo',
  },
];

/**
 * Corporate Division A: AKYIN Ventures
 * Strictly the 4 primary AKYIN ventures & platforms — never mixed with marketing services or client partners.
 */
export const PRIMARY_VENTURES: VentureOverview[] = [
  {
    id: 'thrift-store',
    code: '01',
    name: 'Thrift Store',
    shortName: 'Thrift Store',
    route: '/ventures/store',
    sector: 'Fashion & Discounted Apparel Retail',
    positioning: 'Curated Wardrobe Value. Accessible Pricing.',
    description:
      'AKYIN’s consumer clothing and value-apparel retail venture operating AKYIN Store and AKYIN Thrift with curated men’s and women’s collections.',
    image: IMAGES.thriftHero,
    imageAlt: 'Tailored monochrome jacket on brushed titanium hanger representing AKYIN Thrift Store',
    logo: BRAND_LOGOS.store,
    logoAlt: 'AKYIN Thrift Store minimalist monochrome logo',
  },
  {
    id: 'aicalc',
    code: '02',
    name: 'AICalc',
    shortName: 'AICalc',
    route: '/ventures/aicalc',
    sector: 'AI Utilities & Smart Calculators',
    positioning: 'Natural-Language & Classic Precision Tools.',
    description:
      'Digital calculation workspace at AICalc.in combining conversational AI calculation assistance with instant financial, GST, and everyday math utilities.',
    externalUrl: EXTERNAL_VERTICAL_URLS.aicalc,
    externalLabel: 'Open aicalc.in',
    image: IMAGES.aicalcWorkspace,
    imageAlt: 'Monochrome precision hardware console representing AICalc workspace',
    logo: BRAND_LOGOS.aicalc,
    logoAlt: 'AICalc minimalist monochrome logo',
  },
  {
    id: 'kartigo',
    code: '03',
    name: 'Kartigo',
    shortName: 'Kartigo',
    route: '/ventures/kartigo',
    sector: 'B2B Stock Supply & Wholesale Commerce',
    positioning: 'Wholesale Inventory. Structured Sourcing.',
    description:
      'B2B commercial stock trade platform (Kartigo.online) connecting wholesale buyers, distributors, and retail merchants with verified lot inventory.',
    image: IMAGES.kartigoWarehouse,
    imageAlt: 'Isolated architectural frosted glass cubes representing Kartigo B2B stock supply',
    logo: BRAND_LOGOS.kartigo,
    logoAlt: 'Kartigo minimalist monochrome logo',
  },
  {
    id: 'biznxt',
    code: '04',
    name: 'BizNXT',
    shortName: 'BizNXT',
    route: '/ventures/biznxt',
    sector: 'Business Guidance & Growth Platforms',
    positioning: 'Commercial Clarity for Emerging Founders.',
    description:
      'Business clarity and structured entrepreneurial advisory platform (BizNXT.online) guiding opportunity validation, unit economics, and execution readiness.',
    image: IMAGES.biznxtConsulting,
    imageAlt: 'Precision brushed compass and navigation tools representing BizNXT business guidance',
    logo: BRAND_LOGOS.biznxt,
    logoAlt: 'BizNXT minimalist monochrome logo',
  },
];

export type DigitalProductCategoryId = 'ebooks' | 'pdf-products' | 'digital-bundles';

export interface DigitalProductCategorySpec {
  id: DigitalProductCategoryId;
  number: string;
  label: string;
  headline: string;
  summary: string;
  accessSummary: string;
}

export const DIGITAL_PRODUCT_CATEGORY_SPECS: DigitalProductCategorySpec[] = [
  {
    id: 'ebooks',
    number: '01',
    label: 'E-books',
    headline: 'Published Books & Digital Editions',
    summary:
      'Eight authored books covering self-discipline, focus recovery, personal wealth discipline, and corporate hustle on Amazon Kindle and Google Play Books.',
    accessSummary: 'Fulfilled directly through official Amazon Kindle and Google Play Books storefronts.',
  },
  {
    id: 'pdf-products',
    number: '02',
    label: 'PDF Products',
    headline: 'Structured PDF Guides & Career Toolkits',
    summary:
      'Focused, printable digital PDF guides and career checklists distributed directly via AKYIN’s official Gumroad storefront.',
    accessSummary: 'Delivered as instant downloadable PDF assets upon Gumroad checkout completion.',
  },
  {
    id: 'digital-bundles',
    number: '03',
    label: 'Digital Bundles',
    headline: 'Productivity & Personal Finance Bundles',
    summary:
      'Multi-template digital operating systems uniting guided planners, tracking sheets, and execution playbooks on Gumroad.',
    accessSummary: 'Instant bundled download package with setup guide provided via Gumroad.',
  },
];

export interface PdfCatalogItem {
  id: string;
  number: string;
  category: 'pdf-products' | 'digital-bundles';
  title: string;
  shortTitle: string;
  formatSummary: string;
  description: string;
  highlights: string[];
  accessDetails: string;
  purchaseUrl: string;
  platformLabel: string;
  coverImage: string;
  coverAlt: string;
}

export const DIGITAL_PDF_AND_BUNDLE_ITEMS: PdfCatalogItem[] = [
  {
    id: 'pdf-scroll-recovery-plan',
    number: '01',
    category: 'pdf-products',
    title: 'THE SCROLL RECOVERY PLAN (Digital PDF Edition)',
    shortTitle: 'The Scroll Recovery Plan PDF',
    formatSummary: 'Digital PDF Guide · 30-Day Structured Protocol',
    description:
      'A 30-Day System to Stop Doomscrolling, Rebuild Focus, and Take Back Your Time — formatted for immediate screen reading or personal printing.',
    highlights: [
      'Structured 30-day distraction-reduction action roadmap',
      'Printable daily habit & attention recovery worksheets',
      'Instant digital download with lifetime personal access on Gumroad',
    ],
    accessDetails:
      'Instant PDF download link delivered immediately by Gumroad to your checkout email. Pricing and taxes are displayed transparently on the official storefront.',
    purchaseUrl: 'https://akyinspire.gumroad.com/l/THESCROLLRECOVERYPLAN?wanted=true',
    platformLabel: 'Gumroad · Official PDF Storefront',
    coverImage: '/assets/digital-products/scroll-recovery-plan.png',
    coverAlt: 'Official cover artwork for The Scroll Recovery Plan PDF guide on Gumroad',
  },
  {
    id: 'pdf-ats-resume-kit',
    number: '02',
    category: 'pdf-products',
    title: 'India ATS Resume & Job Search Kit (PDF & Template Pack)',
    shortTitle: 'India ATS Resume & Job Search Kit',
    formatSummary: 'PDF Guide + Editable ATS Templates · Multi-File Download',
    description:
      'Land your next opportunity with a smarter job-search system tailored for Indian corporate and tech hiring workflows.',
    highlights: [
      'Clean ATS-compliant resume layout guidance (PDF instruction manual)',
      'Structured job-application workflow & outreach checklist',
      'Delivered digitally on Gumroad for immediate personal customization',
    ],
    accessDetails:
      'Delivered as an instant downloadable ZIP / PDF folder immediately after checkout on Gumroad. Current pricing is shown directly on Gumroad.',
    purchaseUrl: 'https://akyinspire.gumroad.com/l/atsresumekit',
    platformLabel: 'Gumroad · Digital Career Toolkit',
    coverImage: '/assets/digital-products/ats-resume-kit.png',
    coverAlt: 'Official cover artwork for India ATS Resume & Job Search Kit on Gumroad',
  },
  {
    id: 'bundle-money-os',
    number: '03',
    category: 'digital-bundles',
    title: 'THE MONEY OS™ | Complete Personal Finance Planner & Budgeting Bundle',
    shortTitle: 'THE MONEY OS™ Digital Bundle',
    formatSummary: 'Complete Finance System Bundle · Trackers & Guided Manual',
    description:
      'Take control of your money with a practical personal finance operating system combining budgeting trackers, savings rules, and review templates.',
    highlights: [
      'Monthly cash-flow, expense & savings allocation sheets',
      'Structured goal & debt payoff organization system',
      'Digital bundle delivered immediately through Gumroad',
    ],
    accessDetails:
      'Immediate digital download via Gumroad upon completion. View live pricing, currency conversion, and bundle contents on the official Gumroad listing.',
    purchaseUrl: 'https://akyinspire.gumroad.com/l/the-money-os?wanted=true',
    platformLabel: 'Gumroad · Digital Bundle System',
    coverImage: '/assets/digital-products/the-money-os.png',
    coverAlt: 'Official cover artwork for THE MONEY OS Complete Personal Finance Planner on Gumroad',
  },
];

export interface AkyinPartnerRecord {
  id: string;
  name: string;
  monogram: string;
  country?: string;
  relationshipLabel: string;
  logo?: string;
  logoAlt?: string;
  internalRoute?: AppRoute;
  ctaLabel?: string;
}

/**
 * Corporate Division D: AKYIN Partners
 * Verified partner names only — zero fabricated logos, addresses, industries, or testimonials.
 */
export const AKYIN_PARTNERS: AkyinPartnerRecord[] = [
  {
    id: 'partner-budget-bazaar',
    name: 'BudgetBazaar',
    monogram: 'BB',
    relationshipLabel: 'Verified Partner',
    logo: BRAND_LOGOS.budgetBazaar,
    logoAlt: 'BudgetBazaar minimalist monochrome brand logo',
    internalRoute: '/ventures/budget-bazaar',
    ctaLabel: 'View Partner Profile',
  },
  {
    id: 'partner-autoclub',
    name: 'Autoclub',
    monogram: 'AC',
    relationshipLabel: 'Verified Partner',
  },
  {
    id: 'partner-ns-traders',
    name: 'N S Traders',
    monogram: 'NS',
    relationshipLabel: 'Verified Partner',
  },
  {
    id: 'partner-nyika-traders',
    name: 'NYIKA Traders',
    monogram: 'NT',
    relationshipLabel: 'Verified Partner',
  },
  {
    id: 'partner-arusoco-singapore',
    name: 'Arusoco Ventures — Singapore',
    monogram: 'AV',
    country: 'Singapore',
    relationshipLabel: 'International Partner · Singapore',
  },
  {
    id: 'partner-ns-corporation',
    name: 'N S Corporation',
    monogram: 'NC',
    relationshipLabel: 'Verified Partner',
  },
  {
    id: 'partner-lr-restaurant',
    name: 'L R Restaurant',
    monogram: 'LR',
    relationshipLabel: 'Verified Partner',
  },
  {
    id: 'partner-al-falah-developer',
    name: 'Al Falah Developer',
    monogram: 'AF',
    relationshipLabel: 'Verified Partner',
  },
];

export const TSM_SERVICE_SPEC = {
  eyebrow: 'Dedicated TSM Service · AKYIN Marketing',
  sectionTitle: 'A Dedicated TSM for Your Business',
  headline: 'Your Business. Your Dedicated Growth Manager.',
  description:
    'AKYIN can provide one dedicated Territory Sales Manager (TSM) to support and handle your business requirements, coordinate activities and help manage the agreed sales and growth responsibilities.',
  responsibilities: [
    'Coordinate agreed business development, dealer/client outreach, and territory follow-up cycles',
    'Organize enquiry responses, buyer shortlisting, and sales team reporting discipline',
    'Support marketing campaign alignment, ground/remote coordination, and manager briefings',
    'Maintain transparent weekly activity visibility tailored to agreed scope',
  ],
  caveatNote:
    'TSM responsibilities, scope, working hours, industry alignment, and commercial terms are governed strictly by the agreed written quotation and scope document—no guaranteed revenue targets or unverified staffing claims.',
  pricingHeading: 'Pricing Tailored to Your Business',
  pricingDescription:
    'Every business has different requirements. Our pricing varies according to the responsibilities, scope, industry, location and level of support required. We provide tailored offers designed around your business.',
  ctaLabel: 'Get Your Custom TSM Proposal',
} as const;

export const REALTY_12_SLIDE_SPEC = {
  pdfPath: '/assets/aistudio/AKYIN_Realty_India_UAE_Polished_12_Slides_5ecc8c13.pdf',
  pdfFileName: 'AKYIN_Realty_India_UAE_Polished_12_Slides.pdf',
  presentationTitle: 'Realty Platform Presentation',
  slideCountLabel: '12-Slide Official Presentation',
  marketsLabel: 'India (INR) & UAE (AED)',
  customerProfiles: [
    {
      title: 'Buyers',
      detail: 'Capture property type, preferred area, budget band in INR or AED, bedroom configuration, and timeline.',
    },
    {
      title: 'Sellers',
      detail: 'Collect property specs, owner intent, location metadata, and valuation readiness for agency listing review.',
    },
    {
      title: 'Landlords',
      detail: 'Record lease availability, furnishing status, asking yield/rent, and handover timeline cleanly.',
    },
    {
      title: 'Tenants',
      detail: 'Qualify residential or commercial rental criteria, move-in dates, family/staff profile, and budget.',
    },
    {
      title: 'Investors',
      detail: 'Structure off-plan, ready-yield, or commercial investment briefs—including overseas UAE buyer time zones.',
    },
  ],
  journeySteps: [
    { step: '01', label: 'Capture', detail: 'Ingest approved website, campaign & WhatsApp enquiries.' },
    { step: '02', label: 'Assign', detail: 'Route to the right branch, market (IN/UAE), and owner.' },
    { step: '03', label: 'Contact', detail: 'Structured timely first touch in buyer-preferred language.' },
    { step: '04', label: 'Qualify', detail: 'Confirm budget, area, configuration, purpose & readiness.' },
    { step: '05', label: 'Match Authorised Inventory', detail: 'Present agency-approved listings only—never unverified stock.' },
    { step: '06', label: 'Book & Update', detail: 'Schedule viewings cleanly with full notes for agent review.' },
  ],
  aiCommunicationCapabilities: [
    {
      title: 'Inbound FAQs',
      detail: 'Structured responses to initial availability, location, and callback enquiries.',
    },
    {
      title: 'Outbound Follow-Up',
      detail: 'Timely callback workflows confirming buyer timing, budget band, and preferred viewing slots.',
    },
    {
      title: 'Language Options',
      detail: 'Regional Indian languages and English/Arabic handling where configured & supported by the provider.',
    },
    {
      title: 'Call Summaries',
      detail: 'Clear conversation notes logged inside the customer profile before agent handover.',
    },
    {
      title: 'Human Handover',
      detail: 'Seamless escalation to licensed agency advisors—human control stays intact at every stage.',
    },
    {
      title: 'Contact Controls',
      detail: 'Consent rules, opt-out hygiene, DND compliance, and region-specific calling windows.',
    },
  ],
  aiCommunicationDisclaimer:
    'Provider credentials, API integration, DLT/regulatory permissions, and end-to-end testing are required prior to live deployment.',
  propertyMatchingFields: [
    'Budget Band (INR / AED)',
    'Location (City / Locality / Emirate / Community)',
    'Property Type (Resale, New Launch, Commercial, Villa, Rental)',
    'Purpose (End-Use, Investment, Leasing)',
    'Possession & Move-In Timing',
    'Mandatory Agent Approval Before Shortlist Send',
  ],
  managerDashboardMetrics: [
    { label: 'New Leads', detail: 'Source-attributed daily inbound volume' },
    { label: 'Contact Status', detail: 'First-touch responsiveness & pending callbacks' },
    { label: 'Qualified Leads', detail: 'Budget, area & timeline verified enquiries' },
    { label: 'Follow-Ups Due', detail: 'Owner-assigned overdue & scheduled actions' },
    { label: 'Viewings', detail: 'Confirmed site & showroom viewing calendar' },
    { label: 'Team Reports', detail: 'Daily branch & advisor conversion summaries' },
  ],
  multiAgencyControls: [
    'Agency Workspaces (segregated tenant workspaces per brokerage)',
    'User Roles (Principal, Branch Manager, Advisor, Ops Coordinator RBAC)',
    'Lead Ownership (explicit single-owner accountability & SLA tracking)',
    'Service Settings (India INR vs UAE AED currency, working hours & routing)',
    'Integrations (Meta, Google, Approved Portals, Telephony & WhatsApp APIs)',
    'Billing & Reports (audit logs, usage visibility & commercial reporting)',
  ],
  rolloutStages: [
    { step: '01', title: 'Discovery', detail: 'Audit branches, markets (India/UAE), and current enquiry sources.' },
    { step: '02', title: 'Configuration', detail: 'Set INR/AED workflows, customer profiles, and approved inventory rules.' },
    { step: '03', title: 'Compliance Check', detail: 'Verify provider permissions, consent capture, and regional regulations.' },
    { step: '04', title: 'Integration Test', detail: 'End-to-end sandbox validation of lead capture, messaging, and alerts.' },
    { step: '05', title: 'Pilot', detail: 'Controlled live rollout with a focused brokerage desk or project batch.' },
    { step: '06', title: 'Go-Live Review', detail: 'Team handover verification, SLA tuning, and manager reporting sign-off.' },
  ],
  realtyFaqs: [
    {
      question: 'How does AKYIN Realty support real estate agencies across India and the UAE?',
      answer:
        'AKYIN Realty structures lead intake from approved sources, unified buyer profiles in INR or AED, follow-up ownership reminders, property shortlisting, agent handover, and agency manager oversight—supporting professional real estate agents rather than replacing their judgement.',
    },
    {
      question: 'Can property agencies configure campaigns separately for India (INR) and the UAE (AED)?',
      answer:
        'Yes. The AKYIN Realty Campaign Planner supports dedicated India INR budgets with city/locality and move-in readiness targeting alongside UAE AED budgets with Emirate, community, building, and overseas investor targeting.',
    },
    {
      question: 'Does AKYIN Realty replace property agents, or is human control preserved?',
      answer:
        'Human control is strictly preserved at every milestone. AI calling and messaging assist with initial intake and callback qualification with explicit opt-in and DND compliance, while licensed real estate advisors review every property shortlist and conduct all in-person or showroom viewings.',
    },
    {
      question: 'What enquiry sources and acquisition channels are supported for lead intake?',
      answer:
        'AKYIN Realty captures inbound enquiries from agency and project websites, Meta Lead Ads (Facebook & Instagram), high-intent Google Search campaigns, WhatsApp Connect automated triage, and verified property portal feeds, attributing each lead to its verified source without unconsented scraping.',
    },
    {
      question: 'How does authorised property shortlisting work with agency inventory?',
      answer:
        'Shortlists match qualified buyer profiles exclusively from agency-authorised inventory—including RERA-registered developments, secondary resale homes, commercial spaces, and rental units—preventing unverified listings from reaching prospects.',
    },
    {
      question: 'What is the six-stage rollout sequence for deploying the Realty platform?',
      answer:
        'The platform follows a disciplined six-stage implementation roadmap: 01 Discovery (audit current sources and branch structure), 02 Configuration (set INR/AED parameters and inventory rules), 03 Compliance Check (validate DND, TRAI, and UAE TDRA regulations), 04 Integration Test (sandbox lead capture and WhatsApp alerts), 05 Pilot (controlled single-branch or project run), and 06 Go-Live Review (full team handover and manager reporting sign-off).',
    },
  ],
} as const;

export interface EcosystemBrandEntry {
  id: string;
  name: string;
  relationshipLabel: string;
  category: 'venture' | 'client' | 'platform';
  iconKey?: 'amazon' | 'google-play' | 'shopify' | 'instagram' | 'facebook' | 'youtube' | 'whatsapp';
  externalUrl?: string;
  internalRoute?: AppRoute;
  wordmarkStyle?: 'serif' | 'sans' | 'mono';
}

export const ECOSYSTEM_VENTURES_TICKER: EcosystemBrandEntry[] = [
  {
    id: 'eco-akyin-ventures',
    name: 'AKYIN Ventures',
    relationshipLabel: 'Parent Group',
    category: 'venture',
    externalUrl: 'https://akyin.com',
    internalRoute: '/',
    wordmarkStyle: 'sans',
  },
  {
    id: 'eco-publishing',
    name: 'AKYIN Publishing',
    relationshipLabel: 'AKYIN Venture',
    category: 'venture',
    externalUrl: PUBLISHING_LINKS.amazonAuthorStore,
    internalRoute: '/ventures/publishing',
    wordmarkStyle: 'serif',
  },
  {
    id: 'eco-marketing',
    name: 'AKYIN Marketing',
    relationshipLabel: 'Marketing Agency',
    category: 'venture',
    internalRoute: '/ventures/marketing',
    wordmarkStyle: 'sans',
  },
  {
    id: 'eco-store',
    name: 'AKYIN Store',
    relationshipLabel: 'AKYIN Venture',
    category: 'venture',
    internalRoute: '/ventures/store',
    wordmarkStyle: 'sans',
  },
];

export const ECOSYSTEM_CLIENTS_TICKER: EcosystemBrandEntry[] = [
  {
    id: 'eco-biznxt',
    name: 'BizNXT.online',
    relationshipLabel: 'Client',
    category: 'client',
    internalRoute: '/ventures/biznxt',
    wordmarkStyle: 'sans',
  },
  {
    id: 'eco-kartigo',
    name: 'Kartigo.online',
    relationshipLabel: 'Client',
    category: 'client',
    internalRoute: '/ventures/kartigo',
    wordmarkStyle: 'sans',
  },
  {
    id: 'eco-thrift-store',
    name: 'Thrift Store',
    relationshipLabel: 'Client',
    category: 'client',
    internalRoute: '/ventures/store',
    wordmarkStyle: 'serif',
  },
  {
    id: 'eco-budget-bazaar',
    name: 'Budget Bazaar',
    relationshipLabel: 'Client',
    category: 'client',
    internalRoute: '/ventures/budget-bazaar',
    wordmarkStyle: 'sans',
  },
  {
    id: 'eco-autoclub',
    name: 'AutoClub',
    relationshipLabel: 'Client',
    category: 'client',
    wordmarkStyle: 'sans',
  },
  {
    id: 'eco-arosco',
    name: 'Arosco Ventures',
    relationshipLabel: 'Client',
    category: 'client',
    wordmarkStyle: 'sans',
  },
  {
    id: 'eco-mei-cosmetics',
    name: 'MEI Cosmetics',
    relationshipLabel: 'Client',
    category: 'client',
    wordmarkStyle: 'serif',
  },
  {
    id: 'eco-krutika-cosmetics',
    name: 'Krutika Cosmetics',
    relationshipLabel: 'Client',
    category: 'client',
    wordmarkStyle: 'serif',
  },
  {
    id: 'eco-nyika-traders',
    name: 'Nyika Traders',
    relationshipLabel: 'Client',
    category: 'client',
    wordmarkStyle: 'sans',
  },
  {
    id: 'eco-ns-traders',
    name: 'NS Traders',
    relationshipLabel: 'Client',
    category: 'client',
    wordmarkStyle: 'sans',
  },
  {
    id: 'eco-aicalc',
    name: 'AICalc',
    relationshipLabel: 'Client',
    category: 'client',
    internalRoute: '/ventures/aicalc',
    wordmarkStyle: 'mono',
  },
];

export const ECOSYSTEM_PLATFORMS_TICKER: EcosystemBrandEntry[] = [
  {
    id: 'eco-amazon',
    name: 'Amazon',
    relationshipLabel: 'Publishing marketplace',
    category: 'platform',
    iconKey: 'amazon',
    externalUrl: PUBLISHING_LINKS.amazonAuthorStore,
  },
  {
    id: 'eco-google-play-books',
    name: 'Google Play Books',
    relationshipLabel: 'Digital publishing and distribution platform',
    category: 'platform',
    iconKey: 'google-play',
    externalUrl: PUBLISHING_LINKS.googlePlayDisciplineCode,
  },
  {
    id: 'eco-shopify',
    name: 'Shopify',
    relationshipLabel: 'Commerce platform',
    category: 'platform',
    iconKey: 'shopify',
    externalUrl: 'https://www.shopify.com',
  },
  {
    id: 'eco-facebook',
    name: 'Facebook',
    relationshipLabel: 'Follow AKYIN',
    category: 'platform',
    iconKey: 'facebook',
    externalUrl: 'https://www.facebook.com/profile.php?id=61595204474890',
  },
  {
    id: 'eco-youtube',
    name: 'YouTube',
    relationshipLabel: 'Subscribe to AKYIN Marketing',
    category: 'platform',
    iconKey: 'youtube',
    externalUrl: 'https://youtube.com/@akyinmarketing?si=hgB_tEfczt79H7wW',
  },
  {
    id: 'eco-instagram',
    name: 'Instagram',
    relationshipLabel: 'Follow AKYIN Ventures',
    category: 'platform',
    iconKey: 'instagram',
    externalUrl: 'https://www.instagram.com/akyinventures/',
  },
  {
    id: 'eco-whatsapp-channel',
    name: 'WhatsApp Channel',
    relationshipLabel: 'Join AKYIN Updates',
    category: 'platform',
    iconKey: 'whatsapp',
    externalUrl: 'https://whatsapp.com/channel/0029VbCz1qOJ3jurZuI6cM3U',
  },
];

export const ECOSYSTEM_CLIENT: EcosystemBrandEntry = ECOSYSTEM_CLIENTS_TICKER[4]; // AutoClub

export const FULL_ECOSYSTEM_TICKER: EcosystemBrandEntry[] = [
  ...ECOSYSTEM_VENTURES_TICKER,
  ...ECOSYSTEM_CLIENTS_TICKER,
  ...ECOSYSTEM_PLATFORMS_TICKER,
];

export const ABOUT_PILLARS = [
  {
    number: '01',
    title: 'Multi-Sector Performance Marketing',
    meta: 'Lead Generation · Creative Strategy',
    description:
      'Structured Meta lead campaigns, launch creatives, creator collaborations, and local SEO engineered for retail, service enterprises, consumer brands, and automotive dealers.',
  },
  {
    number: '02',
    title: 'Managed Lead Qualification & CRM',
    meta: 'AI-Assisted Calling · Zero Leakage',
    description:
      'Disciplined qualification of existing inbound enquiries through structured AI-assisted outbound calling, buyer readiness classification, and daily Excel pipeline reports.',
  },
  {
    number: '03',
    title: '16 Years Commercial & Sales Coaching',
    meta: 'Maruti Suzuki to Audi Pedigree · Team Training',
    description:
      'Grounded in sixteen years of direct commercial and automotive retail leadership—equipping sales executives with practical presentation, communication, and closing craft.',
  },
];

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services (26)' },
  { id: 'lead-crm', label: 'Lead Gen, Filtering & CRM' },
  { id: 'creative-media', label: 'Creative, Video & Social' },
  { id: 'campaigns-local', label: 'Campaigns & Local Growth' },
  { id: 'sales-training', label: 'Sales Training & Coaching' },
  { id: 'creative-docs', label: 'Creative & Documentation' },
];

export const MARKETING_SERVICES: MarketingService[] = [
  {
    id: 'lead-generation',
    number: '01',
    title: 'Lead Generation',
    category: 'lead-crm',
    categoryLabel: 'New Customer Acquisition',
    scopeNote: 'Focused strictly on generating new high-intent buyer enquiries',
    summary:
      'Meta Ads, targeted brand and product promotions, instant lead forms, conversion landing pages, retargeting, and attribution reporting for growth-focused businesses.',
    deliverables: [
      'Meta Ads setup & ongoing campaign management',
      'Product, service & seasonal offer creatives',
      'Instant lead forms & dedicated conversion landing pages',
      'Audience retargeting & lead source reporting',
    ],
    rateCardMatch: 'Meta lead generation management',
  },
  {
    id: 'lead-filtering-qualification',
    number: '02',
    title: 'Lead Filtering & Qualification',
    category: 'lead-crm',
    categoryLabel: 'Existing Enquiry Qualification',
    scopeNote: 'Qualifies existing inbound enquiries — does NOT generate new leads',
    summary:
      'Managed AI-assisted calling of existing business enquiries to verify buyer readiness, budget, and timeline before sales team follow-up.',
    deliverables: [
      'Captures product/service interest, budget, purchase timeline & booking intent',
      'Logs preferred callback timing for sales teams',
      'Classifies leads: Hot, Warm, Future Follow-up, Unreachable & Not Interested',
      'Delivers Daily Excel reports, call summaries, classification & monthly review',
    ],
    rateCardMatch: 'Lead filtering and qualification',
  },
  {
    id: 'ai-assisted-calling',
    number: '03',
    title: 'AI-Assisted Calling',
    category: 'lead-crm',
    categoryLabel: 'Managed Agency Operations',
    scopeNote: 'Operated internally by AKYIN — not sold as standalone software',
    summary:
      'Structured AI-assisted outbound enquiry calling workflows operated directly by the AKYIN Marketing Agency team to maintain rapid response discipline.',
    deliverables: [
      'Custom calling script & commercial workflow alignment',
      'Up to 1,000 mins/month included in retainer packages (subject to vendor plan)',
      'Structured call outcome logging & priority escalation',
      'Zero client-side software management overhead',
    ],
    rateCardMatch: 'AI calling workflow management',
  },
  {
    id: 'crm-pipeline-management',
    number: '04',
    title: 'CRM & Lead Pipeline Management',
    category: 'lead-crm',
    categoryLabel: 'Pipeline Hygiene',
    scopeNote: 'AKYIN manages pipeline tracking internally — we do NOT sell CRM software',
    summary:
      'Disciplined enquiry tracking, stage updates, and daily Excel / pipeline summaries so business leaders see every open prospect clearly.',
    deliverables: [
      'Enquiry stage hygiene & duplicate cleanup',
      'Priority routing for Hot & scheduled demo/visit callbacks',
      'Daily Excel reporting sheets for sales desks',
      'Monthly qualification & stage breakdown summary',
    ],
    rateCardMatch: 'CRM and lead pipeline management',
  },
  {
    id: 'social-media-marketing',
    number: '05',
    title: 'Social Media Marketing',
    category: 'creative-media',
    categoryLabel: 'Brand Presence',
    summary:
      'Consistent brand social presence across Instagram and Facebook showcasing products, customer stories, operational highlights, and market credibility.',
    deliverables: [
      'Monthly brand content calendar & scheduled posting',
      'Product spotlights & company milestones',
      'Unified visual art direction & tone standards',
      'Monthly content & engagement overview',
    ],
    rateCardMatch: 'Social media management',
  },
  {
    id: 'influencer-marketing',
    number: '06',
    title: 'Influencer Marketing',
    category: 'creative-media',
    categoryLabel: 'Creator Collaborations',
    summary:
      'Coordinating regional and niche creators for authentic product walkthroughs, brand reviews, lifestyle reels, and audience reach.',
    deliverables: [
      'Creator shortlisting & campaign briefing',
      'Shoot scheduling & on-brand production coordination',
      'Influencer video editing & upload workflow',
      'Enquiry link & conversion CTA alignment',
    ],
    rateCardMatch: 'Influencer campaign coordination',
  },
  {
    id: 'video-creative-production',
    number: '07',
    title: 'Video & Creative Production',
    category: 'creative-media',
    categoryLabel: 'Visual Assets',
    summary:
      'High-retention vertical reels and crisp static graphic creatives designed for Meta feeds, stories, and regional digital campaigns.',
    deliverables: [
      '8 promotional reels packages',
      '10 graphic creatives packages',
      'Offer, pricing & product feature visual layouts',
      'Multi-placement aspect ratio formatting',
    ],
    rateCardMatch: '8 promotional reels',
  },
  {
    id: 'product-brand-presentations',
    number: '08',
    title: 'Product & Brand Pitch Presentations',
    category: 'creative-media',
    categoryLabel: 'Sales Enablement',
    summary:
      'Structured commercial presentation PPT decks equipping sales teams to communicate product tiers, key advantages, and brand value clearly.',
    deliverables: [
      'Product, service & package comparison PPT decks',
      'Key value, capability & ROI callout slides',
      'Clean tablet, desktop & digital share format',
      'B2B, retail & specialty dealership pitch adaptation',
    ],
    rateCardMatch: 'Product & pitch presentation PPT',
  },
  {
    id: 'product-launch-campaigns',
    number: '09',
    title: 'Product & Model Launch Campaigns',
    category: 'campaigns-local',
    categoryLabel: 'Go-To-Market Rollouts',
    summary:
      'Focused digital promotion and early-booking enquiry funnels built around new product launches, flagship rollouts, and store unveilings.',
    deliverables: [
      'Pre-launch teaser & early enquiry campaign',
      'Launch event promotional creatives',
      'VIP preview & store unveiling invite assets',
      'Priority lead capture for launch-week buyers',
    ],
    rateCardMatch: 'Product / model launch campaign',
  },
  {
    id: 'appointment-visit-campaigns',
    number: '10',
    title: 'Store Visit & Demo Booking Campaigns',
    category: 'campaigns-local',
    categoryLabel: 'Customer Footfall',
    summary:
      'Hyper-local conversion campaigns structured to move interested prospects from digital ads into scheduled showroom visits, consultations, or product demos.',
    deliverables: [
      'Local visit, demo & test-drive booking ads',
      'City catchment radius audience targeting',
      'Preferred date & time slot capture',
      'Team handover for confirmed appointment scheduling',
    ],
    rateCardMatch: 'Demo / visit booking campaign',
  },
  {
    id: 'upgrade-exchange-campaigns',
    number: '11',
    title: 'Upgrade & Trade-In Event Campaigns',
    category: 'campaigns-local',
    categoryLabel: 'Promotional Camps',
    summary:
      'Event-driven lead generation campaigns promoting weekend pop-ups, customer exchange camps, and limited-time upgrade bonus offers.',
    deliverables: [
      'Upgrade bonus & trade-in offer creatives',
      'Event-week local awareness & instant lead forms',
      'Buyer qualification details captured on entry',
      'Weekend footfall & callout support',
    ],
    rateCardMatch: 'Upgrade / exchange event campaign',
  },
  {
    id: 'festive-campaigns',
    number: '12',
    title: 'Festive Campaigns',
    category: 'campaigns-local',
    categoryLabel: 'Seasonal Peaks',
    summary:
      'High-intent seasonal campaigns aligned with major festive buying calendars and year-end retail peaks when consumer demand accelerates.',
    deliverables: [
      'Festive offer creative suite',
      'Time-bound seasonal lead capture',
      'Retargeting of active pipeline enquiries',
      'Limited-window booking urgency messaging',
    ],
    rateCardMatch: 'Festive campaign',
  },
  {
    id: 'google-business-local-marketing',
    number: '13',
    title: 'Google Business Profile & Local Marketing',
    category: 'campaigns-local',
    categoryLabel: 'Local Discovery',
    summary:
      'Optimizing brand discovery across Google Search and Maps so nearby customers find accurate locations, hours, services, and click-to-call links.',
    deliverables: [
      'Google Business Profile management & hygiene',
      'Local SEO management for city catchment searches',
      'Visual showcase & seasonal offer updates',
      'Call & direction intent tracking',
    ],
    rateCardMatch: 'Google Business Profile management',
  },
  {
    id: 'specialty-inventory-campaigns',
    number: '14',
    title: 'Catalog & Specialty Stock Campaigns',
    category: 'campaigns-local',
    categoryLabel: 'Inventory Rotation',
    summary:
      'Dedicated catalog advertising for retail collections, certified pre-owned divisions, and high-margin stock lines to accelerate monthly inventory movement.',
    deliverables: [
      'Catalog & stock highlight creatives',
      'Budget & buyer-segment targeted ads',
      'Direct inventory enquiry capture',
      'Consistent monthly catalog rotation support',
    ],
    rateCardMatch: 'Catalog & stock rotation marketing',
  },
  {
    id: 'customer-retention-campaigns',
    number: '15',
    title: 'Customer Retention Campaigns',
    category: 'campaigns-local',
    categoryLabel: 'Repeat Business',
    summary:
      'Existing-customer outreach campaigns designed to drive repeat purchases, service centre visits, maintenance bookings, and loyalty engagement.',
    deliverables: [
      'Retention & repeat-visit campaign creatives',
      'Seasonal check-up & VIP customer promotions',
      'Add-on, subscription & accessory awareness',
      'Structured customer re-engagement cadence',
    ],
    rateCardMatch: 'Customer retention campaign',
  },
  {
    id: 'corporate-b2b-marketing',
    number: '16',
    title: 'Corporate & B2B Institutional Marketing',
    category: 'campaigns-local',
    categoryLabel: 'B2B & Enterprise',
    summary:
      'Targeted B2B outreach and campaign support focused on corporate procurement, institutional buyers, and commercial fleet or bulk accounts.',
    deliverables: [
      'Corporate & B2B buyer campaign outreach',
      'Institutional ROI & commercial value framing',
      'Bulk enquiry capture & qualification',
      'Dedicated pitch deck & sales alignment',
    ],
    rateCardMatch: 'Corporate / B2B campaign',
  },
  {
    id: 'commercial-sales-training',
    number: '17',
    title: 'Sales Team & Showroom Training',
    category: 'sales-training',
    categoryLabel: '16 Years Commercial Pedigree',
    scopeNote: '₹50,000 per session · Scope, duration & location agreed before booking',
    summary:
      'Practical frontline sales and retail coaching backed by 16 years of high-trust selling experience from Maruti Suzuki to Audi.',
    deliverables: [
      'Customer greeting & hospitality etiquette standards',
      'Structured product discovery & demonstration walkarounds',
      'Calm objection handling & value-based negotiation',
      'Follow-up discipline & deal closing craft',
    ],
    rateCardMatch: 'Sales training',
  },
  {
    id: 'personality-development',
    number: '18',
    title: 'Personality Development',
    category: 'sales-training',
    categoryLabel: 'Executive Readiness',
    scopeNote: '₹50,000 per session · Tailored for customer-facing teams',
    summary:
      'Dedicated grooming, communication clarity, body language, and executive presence workshops for client-facing sales and advisory staff.',
    deliverables: [
      'Professional grooming & poised body language',
      'Verbal clarity, active listening & consultative tone',
      'Confidence building for high-value client conversations',
      'Consistent team-wide brand representation standards',
    ],
    rateCardMatch: 'Personality development training',
  },
  {
    id: 'bulk-sms-marketing',
    number: '19',
    title: 'Bulk SMS Marketing',
    category: 'campaigns-local',
    categoryLabel: 'Direct Messaging Campaigns',
    scopeNote:
      'Package price: ₹3,000 · Included credits: 10,000 SMS · Effective rate: ₹0.30 per SMS (Provider API pending credential setup)',
    summary:
      'High-throughput promotional and provider-supported transactional SMS campaign management with upload, scheduling, usage tracking, and additional credits calculated at admin-configured rates.',
    deliverables: [
      'Bulk promotional SMS',
      'Transactional SMS, if supported by the selected provider',
      'Contact list upload',
      'Campaign scheduling',
      'Delivery reports, where supported',
      'SMS credit usage tracking',
      'Campaign history',
    ],
    rateCardMatch: 'Bulk SMS Marketing (10,000 SMS Package)',
  },
  {
    id: 'whatsapp-business-messaging-setup',
    number: '20',
    title: 'WhatsApp Business Messaging Setup',
    category: 'lead-crm',
    categoryLabel: 'WhatsApp Business Onboarding',
    scopeNote:
      'One-time setup fee: ₹4,999 (separate from Messaging charge: ₹1.50 per message · Provider API pending credential setup)',
    summary:
      'Structured WhatsApp Business setup assistance, profile configuration, and messaging workflow design. One-time onboarding setup fee is billed strictly separate from per-message usage charges.',
    deliverables: [
      'WhatsApp Business setup assistance',
      'Business profile configuration',
      'Messaging workflow setup',
      'Customer communication setup',
      'Campaign and message tracking, where supported',
      'Usage and billing reports',
    ],
    rateCardMatch: 'WhatsApp Business Messaging Setup (One-Time Fee)',
  },
  {
    id: 'logo-branding-design',
    number: '21',
    title: 'Logo and Branding Design',
    category: 'creative-docs',
    categoryLabel: 'Business Creative & Documentation Services',
    scopeNote: 'Standalone project: ₹6,000 · Monthly retainer option: ₹10,000/mo',
    summary:
      'Distinctive corporate identity and vector logo development with variations, typography pairing, brand color guidance, and export-ready files.',
    deliverables: [
      'Business logo design',
      'Logo variations',
      'Basic brand identity',
      'Brand colour and typography suggestions',
      'Export-ready files',
    ],
    rateCardMatch: 'Logo and Branding Design (Standalone Project)',
  },
  {
    id: 'social-media-thumbnail-design',
    number: '22',
    title: 'Social Media Thumbnail Design',
    category: 'creative-docs',
    categoryLabel: 'Business Creative & Documentation Services',
    scopeNote: 'Starter 5-pack: ₹3,000 · Monthly retainer option: ₹8,000/mo',
    summary:
      'High-CTR visual thumbnails and promotional creatives engineered to capture attention across YouTube, Instagram, and Facebook feeds.',
    deliverables: [
      'YouTube thumbnails',
      'Instagram promotional thumbnails',
      'Facebook creatives',
      'Advertising creatives',
      'Custom promotional graphics',
    ],
    rateCardMatch: 'Social Media Thumbnail Design (5-Pack)',
  },
  {
    id: 'script-writing',
    number: '23',
    title: 'Script Writing',
    category: 'creative-docs',
    categoryLabel: 'Business Creative & Documentation Services',
    scopeNote: 'Standalone 3-pack: ₹4,000 · Monthly retainer option: ₹12,000/mo',
    summary:
      'Strategic video, reel, and commercial scriptwriting designed to communicate business value clearly and prompt viewer conversion.',
    deliverables: [
      'Promotional video scripts',
      'Reels and short-video scripts',
      'YouTube scripts',
      'Advertisement scripts',
      'Business presentation scripts',
    ],
    rateCardMatch: 'Script Writing (3-Pack)',
  },
  {
    id: 'powerpoint-presentation',
    number: '24',
    title: 'PowerPoint Presentation',
    category: 'creative-docs',
    categoryLabel: 'Business Creative & Documentation Services',
    scopeNote: 'Standalone 12-slide deck: ₹6,000 · Monthly retainer option: ₹14,000/mo',
    summary:
      'Polished executive presentations, sales pitch decks, investor overviews, and company profiles with clear visual storytelling.',
    deliverables: [
      'Business presentations',
      'Sales presentations',
      'Company profiles',
      'Pitch decks',
      'Marketing presentations',
    ],
    rateCardMatch: 'PowerPoint Presentation (12 Slides)',
  },
  {
    id: 'excel-reports',
    number: '25',
    title: 'Excel Reports',
    category: 'creative-docs',
    categoryLabel: 'Business Creative & Documentation Services',
    scopeNote: 'Custom automated model: ₹5,000 · Monthly maintenance: ₹10,000/mo',
    summary:
      'Clean spreadsheet architecture, sales performance dashboards, inventory logs, and automated mathematical calculation formulas.',
    deliverables: [
      'Business data sheets',
      'Sales tracking templates',
      'Lead management sheets',
      'Inventory tracking sheets',
      'Custom automated calculation formulas',
    ],
    rateCardMatch: 'Excel Reports (Custom Automated Sheet)',
  },
  {
    id: 'additional-business-support',
    number: '26',
    title: 'Additional Business Support',
    category: 'creative-docs',
    categoryLabel: 'Business Creative & Documentation Services',
    scopeNote: 'Standalone 10-hour sprint: ₹4,000 · Monthly 25-hour retainer: ₹8,000/mo',
    summary:
      'Reliable commercial assistance for business data hygiene, document formatting, customer enquiry sorting, and ad-hoc documentation.',
    deliverables: [
      'Data entry',
      'Document formatting',
      'Basic customer enquiry handling',
      'Basic CRM data entry',
      'Custom business documentation',
    ],
    rateCardMatch: 'Additional Business Support (Task Sprint)',
  },
];

export const EXPERIENCE_MILESTONES: ExperienceMilestone[] = [
  {
    number: '01',
    title: 'Cross-Industry Agency Execution',
    spectrum: 'Retail, D2C, B2B & Dealerships',
    description:
      'Uniting paid acquisition, short-form video, social media, and search visibility into measurable lead pipelines tailored to each sector.',
  },
  {
    number: '02',
    title: 'High-Trust Buyer Psychology',
    spectrum: 'Mass-Market to Luxury Segment Insights',
    description:
      'Sixteen years of frontline commercial exposure (from Maruti Suzuki to Audi) reveals how everyday consumers and premium buyers compare options and decide trust.',
  },
  {
    number: '03',
    title: 'Product Story & Presentation',
    spectrum: 'First Impression to Customer Handover',
    description:
      'Structuring memorable demonstrations, clear benefit storytelling, and customer experiences that convert first-time enquiries into referrals.',
  },
  {
    number: '04',
    title: 'CRM & Enquiry Discipline',
    spectrum: 'Zero-Leakage Pipeline Hygiene',
    description:
      'Eliminating missed callbacks through clean lead classification (Hot, Warm, Future Follow-up), structured notes, and daily reporting accountability.',
  },
  {
    number: '05',
    title: 'Full-Funnel Sales Alignment',
    spectrum: 'Ad Click → Qualification → Visit → Close',
    description:
      'Bridging digital ad impressions and frontline sales desks so marketing investment translates directly into qualified meetings and closed revenue.',
  },
  {
    number: '06',
    title: 'Executive Team Development',
    spectrum: 'Grooming, Etiquette & Closing Confidence',
    description:
      'Hands-on coaching for frontline consultants and sales executives on communication clarity, body language, objection handling, and disciplined follow-up.',
  },
];

export const TRAINING_CURRICULUM = [
  'Personality development & executive mindset',
  'Professional grooming & frontline readiness',
  'Structured verbal & non-verbal communication',
  'Client hospitality etiquette & greeting standards',
  '6-point product walkthrough & presentation',
  'Purposeful live demonstration & value framing',
  'Calm, factual objection handling',
  'Value-anchored commercial negotiation',
  'Daily CRM & multi-touch follow-up discipline',
  'Confident booking & closing techniques',
];

export const RATE_CARD_ITEMS: RateCardItem[] = [
  {
    id: 'rc-1',
    service: 'Meta lead generation management',
    category: 'Lead Generation',
    filterGroup: 'Marketing',
    fee: '₹40,000',
    numericFee: 40000,
    lastQuarterFee: '₹44,000',
    lastQuarterNumericFee: 44000,
    unit: '/month',
    notes: 'Campaign strategy, ad setup & optimization (ad spend extra)',
  },
  {
    id: 'rc-2',
    service: 'Lead filtering and qualification',
    category: 'Lead Qualification',
    filterGroup: 'Lead & Messaging',
    fee: '₹24,000',
    numericFee: 24000,
    lastQuarterFee: '₹26,000',
    lastQuarterNumericFee: 26000,
    unit: '/month',
    notes: 'Existing enquiry calling & Hot/Warm/Future classification',
  },
  {
    id: 'rc-3',
    service: 'AI calling workflow management',
    category: 'Lead Qualification',
    filterGroup: 'Lead & Messaging',
    fee: '₹10,000',
    numericFee: 10000,
    lastQuarterFee: '₹12,000',
    lastQuarterNumericFee: 12000,
    unit: '/month',
    notes: 'Managed internally by AKYIN (not standalone software)',
  },
  {
    id: 'rc-4',
    service: 'CRM and lead pipeline management',
    category: 'CRM & Pipeline',
    filterGroup: 'Systems & Support',
    fee: '₹10,000',
    numericFee: 10000,
    lastQuarterFee: '₹10,000',
    lastQuarterNumericFee: 10000,
    unit: '/month',
    notes: 'Pipeline hygiene, status tracking & Excel/summary reporting',
  },
  {
    id: 'rc-5',
    service: 'Social media management',
    category: 'Creative & Social',
    filterGroup: 'Design & Content',
    fee: '₹16,000',
    numericFee: 16000,
    lastQuarterFee: '₹18,000',
    lastQuarterNumericFee: 18000,
    unit: '/month',
    notes: 'Scheduled brand content & page hygiene',
  },
  {
    id: 'rc-6',
    service: '8 promotional reels',
    category: 'Creative & Social',
    filterGroup: 'Design & Content',
    fee: '₹20,000',
    numericFee: 20000,
    lastQuarterFee: '₹22,000',
    lastQuarterNumericFee: 22000,
    unit: '/month',
    notes: 'Edited vertical reels from client or curated footage',
  },
  {
    id: 'rc-7',
    service: '10 graphic creatives',
    category: 'Creative & Social',
    filterGroup: 'Design & Content',
    fee: '₹8,000',
    numericFee: 8000,
    lastQuarterFee: '₹9,000',
    lastQuarterNumericFee: 9000,
    unit: '/month',
    notes: 'Static offer, product highlight & festive templates',
  },
  {
    id: 'rc-8',
    service: 'Influencer campaign coordination',
    category: 'Influencer',
    filterGroup: 'Marketing',
    fee: '₹5,000',
    numericFee: 5000,
    lastQuarterFee: '₹5,000',
    lastQuarterNumericFee: 5000,
    unit: '/campaign',
    notes: 'Creator shortlisting, brief & shoot scheduling',
  },
  {
    id: 'rc-9',
    service: 'Influencer video and upload',
    category: 'Influencer',
    filterGroup: 'Marketing',
    fee: '₹12,000',
    numericFee: 12000,
    lastQuarterFee: '₹12,500',
    lastQuarterNumericFee: 12500,
    unit: '/creator',
    notes: 'Coordination & content publishing workflow (creator fees separate)',
  },
  {
    id: 'rc-10',
    service: 'Product / model launch campaign',
    category: 'Campaigns',
    filterGroup: 'Marketing',
    fee: '₹20,000',
    numericFee: 20000,
    lastQuarterFee: '₹22,000',
    lastQuarterNumericFee: 22000,
    unit: '/campaign',
    notes: 'Dedicated new product/model unveiling & booking promotion',
  },
  {
    id: 'rc-11',
    service: 'Demo / visit booking campaign',
    category: 'Campaigns',
    filterGroup: 'Marketing',
    fee: '₹15,000',
    numericFee: 15000,
    lastQuarterFee: '₹17,500',
    lastQuarterNumericFee: 17500,
    unit: '/campaign',
    notes: 'Targeted local appointment, demo or test-drive booking drive',
  },
  {
    id: 'rc-12',
    service: 'Upgrade / exchange event campaign',
    category: 'Campaigns',
    filterGroup: 'Marketing',
    fee: '₹20,000',
    numericFee: 20000,
    lastQuarterFee: '₹20,000',
    lastQuarterNumericFee: 20000,
    unit: '/campaign',
    notes: 'Promotional weekend event & upgrade valuation push',
  },
  {
    id: 'rc-13',
    service: 'Festive campaign',
    category: 'Campaigns',
    filterGroup: 'Marketing',
    fee: '₹20,000',
    numericFee: 20000,
    lastQuarterFee: '₹22,500',
    lastQuarterNumericFee: 22500,
    unit: '/campaign',
    notes: 'Seasonal offer rollout & customer footfall drive',
  },
  {
    id: 'rc-14',
    service: 'Catalog & stock rotation marketing',
    category: 'Campaigns',
    filterGroup: 'Marketing',
    fee: '₹16,000',
    numericFee: 16000,
    lastQuarterFee: '₹18,000',
    lastQuarterNumericFee: 18000,
    unit: '/month',
    notes: 'Specialty inventory & pre-owned stock promotion',
  },
  {
    id: 'rc-15',
    service: 'Google Business Profile management',
    category: 'Local Search',
    filterGroup: 'Marketing',
    fee: '₹6,000',
    numericFee: 6000,
    lastQuarterFee: '₹6,500',
    lastQuarterNumericFee: 6500,
    unit: '/month',
    notes: 'Listing hygiene, updates & local Maps discovery',
  },
  {
    id: 'rc-16',
    service: 'Local SEO management',
    category: 'Local Search',
    filterGroup: 'Marketing',
    fee: '₹12,000',
    numericFee: 12000,
    lastQuarterFee: '₹13,500',
    lastQuarterNumericFee: 13500,
    unit: '/month',
    notes: 'Catchment keyword & regional search visibility',
  },
  {
    id: 'rc-17',
    service: 'Customer retention campaign',
    category: 'Retention',
    filterGroup: 'Marketing',
    fee: '₹16,000',
    numericFee: 16000,
    lastQuarterFee: '₹16,000',
    lastQuarterNumericFee: 16000,
    unit: '/month',
    notes: 'Repeat customer & service centre booking outreach',
  },
  {
    id: 'rc-18',
    service: 'Corporate / B2B campaign',
    category: 'B2B / Institutional',
    filterGroup: 'Marketing',
    fee: '₹20,000',
    numericFee: 20000,
    lastQuarterFee: '₹18,500',
    lastQuarterNumericFee: 18500,
    unit: '/campaign',
    notes: 'Institutional, corporate & commercial buyer acquisition',
  },
  {
    id: 'rc-19',
    service: 'Product & pitch presentation PPT',
    category: 'Presentations & Decks',
    filterGroup: 'Design & Content',
    fee: '₹6,000',
    numericFee: 6000,
    lastQuarterFee: '₹6,500',
    lastQuarterNumericFee: 6500,
    unit: '/presentation',
    notes: 'Structured offering, product & pricing sales deck',
  },
  {
    id: 'rc-20',
    service: 'Sales training',
    category: 'Sales Training',
    filterGroup: 'Training',
    fee: '₹50,000',
    numericFee: 50000,
    lastQuarterFee: '₹45,000',
    lastQuarterNumericFee: 45000,
    unit: '/session',
    notes: 'Product presentation, objection handling & deal closing',
  },
  {
    id: 'rc-21',
    service: 'Personality development training',
    category: 'Executive Grooming',
    filterGroup: 'Training',
    fee: '₹50,000',
    numericFee: 50000,
    lastQuarterFee: '₹45,000',
    lastQuarterNumericFee: 45000,
    unit: '/session',
    notes: 'Grooming, communication & executive frontline etiquette',
  },
  {
    id: 'rc-22',
    service: 'Bulk SMS Marketing (10,000 SMS Package)',
    category: 'Direct Messaging',
    filterGroup: 'Lead & Messaging',
    fee: '₹3,000',
    numericFee: 3000,
    lastQuarterFee: '₹3,500',
    lastQuarterNumericFee: 3500,
    unit: '/10,000 SMS (₹0.30/SMS)',
    notes: 'Promotional/provider-supported transactional SMS; additional credits billed at admin-configured rate',
  },
  {
    id: 'rc-23',
    service: 'Additional Bulk SMS Credits',
    category: 'Direct Messaging',
    filterGroup: 'Lead & Messaging',
    fee: '₹0.30',
    numericFee: 0.3,
    lastQuarterFee: '₹0.30',
    lastQuarterNumericFee: 0.3,
    unit: '/SMS (admin configurable)',
    notes: 'Calculated using admin-configured per-SMS rate; subject to provider & DLT conditions',
  },
  {
    id: 'rc-24',
    service: 'WhatsApp Business Messaging Setup (One-Time Fee)',
    category: 'WhatsApp Messaging',
    filterGroup: 'Lead & Messaging',
    fee: '₹4,999',
    numericFee: 4999,
    lastQuarterFee: '₹5,499',
    lastQuarterNumericFee: 5499,
    unit: '/one-time setup',
    notes: 'Setup & workflow configuration ONLY — strictly separate from per-message usage charges',
  },
  {
    id: 'rc-25',
    service: 'WhatsApp Business Message Usage',
    category: 'WhatsApp Messaging',
    filterGroup: 'Lead & Messaging',
    fee: '₹1.50',
    numericFee: 1.5,
    lastQuarterFee: '₹1.50',
    lastQuarterNumericFee: 1.5,
    unit: '/message (billed separately)',
    notes: 'Metered per message according to configured billing unit; provider API activated per client credentials',
  },
  {
    id: 'rc-26',
    service: 'Logo and Branding Design (Standalone Project)',
    category: 'Creative & Branding',
    filterGroup: 'Design & Content',
    fee: '₹6,000',
    numericFee: 6000,
    lastQuarterFee: '₹7,000',
    lastQuarterNumericFee: 7000,
    unit: '/project',
    notes: 'Vector logo, mark variations, palette & high-res production files',
  },
  {
    id: 'rc-27',
    service: 'Logo and Branding Design (Monthly Retainer)',
    category: 'Creative & Branding',
    filterGroup: 'Design & Content',
    fee: '₹10,000',
    numericFee: 10000,
    lastQuarterFee: '₹11,000',
    lastQuarterNumericFee: 11000,
    unit: '/month',
    notes: 'Continuous brand collateral, graphic asset updates & guidelines',
  },
  {
    id: 'rc-28',
    service: 'Social Media Thumbnail Design (5-Pack)',
    category: 'Creative & Social',
    filterGroup: 'Design & Content',
    fee: '₹3,000',
    numericFee: 3000,
    lastQuarterFee: '₹3,500',
    lastQuarterNumericFee: 3500,
    unit: '/pack (5 creatives)',
    notes: 'High-CTR YouTube, Instagram & Facebook promotional creatives',
  },
  {
    id: 'rc-29',
    service: 'Social Media Thumbnail Retainer',
    category: 'Creative & Social',
    filterGroup: 'Design & Content',
    fee: '₹8,000',
    numericFee: 8000,
    lastQuarterFee: '₹8,500',
    lastQuarterNumericFee: 8500,
    unit: '/month (15 creatives)',
    notes: 'Monthly continuous video thumbnail and social asset production',
  },
  {
    id: 'rc-30',
    service: 'Script Writing (3-Pack)',
    category: 'Content & Scripting',
    filterGroup: 'Design & Content',
    fee: '₹4,000',
    numericFee: 4000,
    lastQuarterFee: '₹4,500',
    lastQuarterNumericFee: 4500,
    unit: '/pack (3 scripts)',
    notes: 'Commercial video, reels, explainer & presentation scripts',
  },
  {
    id: 'rc-31',
    service: 'Script Writing Retainer',
    category: 'Content & Scripting',
    filterGroup: 'Design & Content',
    fee: '₹12,000',
    numericFee: 12000,
    lastQuarterFee: '₹12,000',
    lastQuarterNumericFee: 12000,
    unit: '/month (12 scripts)',
    notes: 'Ongoing monthly video scripts, ad copy & commercial scripting',
  },
  {
    id: 'rc-32',
    service: 'PowerPoint Presentation (12 Slides)',
    category: 'Presentations & Decks',
    filterGroup: 'Design & Content',
    fee: '₹6,000',
    numericFee: 6000,
    lastQuarterFee: '₹6,500',
    lastQuarterNumericFee: 6500,
    unit: '/presentation',
    notes: 'Company profiles, pitch decks, sales presentations & proposals',
  },
  {
    id: 'rc-33',
    service: 'PowerPoint Deck Maintenance Retainer',
    category: 'Presentations & Decks',
    filterGroup: 'Design & Content',
    fee: '₹14,000',
    numericFee: 14000,
    lastQuarterFee: '₹13,000',
    lastQuarterNumericFee: 13000,
    unit: '/month',
    notes: 'Monthly presentation updates, client pitch decks & revision support',
  },
  {
    id: 'rc-34',
    service: 'Excel Reports (Custom Automated Sheet)',
    category: 'Excel & Reporting',
    filterGroup: 'Systems & Support',
    fee: '₹5,000',
    numericFee: 5000,
    lastQuarterFee: '₹5,500',
    lastQuarterNumericFee: 5500,
    unit: '/report sheet',
    notes: 'Custom sales tracking, lead pipeline & inventory formula sheets',
  },
  {
    id: 'rc-35',
    service: 'Excel Reporting Retainer',
    category: 'Excel & Reporting',
    filterGroup: 'Systems & Support',
    fee: '₹10,000',
    numericFee: 10000,
    lastQuarterFee: '₹10,000',
    lastQuarterNumericFee: 10000,
    unit: '/month',
    notes: 'Weekly data refresh, automated models & custom business calculations',
  },
  {
    id: 'rc-36',
    service: 'Additional Business Support (Task Sprint)',
    category: 'Business Support',
    filterGroup: 'Systems & Support',
    fee: '₹4,000',
    numericFee: 4000,
    lastQuarterFee: '₹4,500',
    lastQuarterNumericFee: 4500,
    unit: '/10-hour sprint',
    notes: 'Data entry, document formatting, CRM hygiene & customer enquiry sorting',
  },
  {
    id: 'rc-37',
    service: 'Additional Business Support Retainer',
    category: 'Business Support',
    filterGroup: 'Systems & Support',
    fee: '₹8,000',
    numericFee: 8000,
    lastQuarterFee: '₹8,500',
    lastQuarterNumericFee: 8500,
    unit: '/month (25 hours)',
    notes: 'Dedicated monthly operational and administrative business assistance',
  },
];

export const ENQUIRY_CATEGORIES = [
  'General Business Enquiry',
  'Digital Products Enquiry',
  'Publishing Enquiry',
  'Marketing Services Enquiry',
  'Dedicated TSM Proposal',
  'Retail and Store Enquiry',
  'AICalc Enquiry',
  'Kartigo Business Enquiry',
  'BizNXT Consulting Enquiry',
  'Partner Enquiry',
  'Budget Bazaar Enquiry',
  'Partnership Enquiry',
] as const;

export const BUSINESS_VERTICAL_OPTIONS = [
  'AKYIN Ventures (Corporate Group)',
  'Akyin Digital Products & Publishing',
  'Akyin Marketing',
  'Akyin Thrift Store',
  'AICalc (aicalc.in)',
  'Kartigo (kartigo.online)',
  'BizNXT (biznxt.online)',
  'AKYIN Partners',
  'Budget Bazaar',
] as const;

export const ENQUIRY_TYPE_OPTIONS: string[] = [
  'General Consultation / Proposal',
  'Dedicated TSM Proposal (Custom Territory Sales Manager)',
  'Business Marketing & Growth Proposal',
  'Automotive Dealership Marketing & Sales Strategy',
  'AKYIN Realty — Real Estate Growth & Lead Operations',
  'Become an AKYIN Partner',
  'Digital Products, E-books & PDF Enquiries',
  'Meta Ads Management',
  'Online Lead Generation Campaigns',
  'Lead Filtering & Qualification',
  'Bulk SMS Marketing',
  'WhatsApp Business Messaging Setup',
  'Logo Design',
  'PowerPoint Presentation Design',
  'Excel Reports & Automation',
  ...RATE_CARD_ITEMS.map((item) => item.service),
  'Book Distribution / Publishing Rights',
  'AKYIN THRIFT Wholesale / Shopping Enquiry',
  'AICalc Platform / Integration Enquiry',
  'Kartigo B2B Buyer / Supplier Onboarding',
  'BizNXT Business Guidance & Consulting Enquiry',
  'Budget Bazaar Retail & Product Enquiry',
  'Strategic Business Partnership',
];

export interface LeadershipMember {
  id: string;
  name: string;
  title: string;
  divisionFocus: string;
  experienceLabel: string;
  expertise: string;
  headshot: string;
  headshotAlt: string;
  route: AppRoute;
  ctaLabel: string;
}

export const LEADERSHIP_TEAM: LeadershipMember[] = [
  {
    id: 'leader-akyin',
    name: 'Akyin S.',
    title: 'Founder & Managing Director',
    divisionFocus: 'AKYIN Ventures · Publishing & Advisory',
    experienceLabel: '16+ Years Commercial Pedigree',
    expertise:
      'Directs corporate strategy across all seven AKYIN Ventures divisions, authors five books including The Discipline Code, and brings 16 years of automotive and commercial sales leadership spanning Maruti Suzuki to Audi.',
    headshot: '/src/assets/images/leadership_founder_1795529855952.jpg',
    headshotAlt: 'Studio corporate portrait of Akyin S., Founder and Managing Director at AKYIN Ventures',
    route: '/advisory',
    ctaLabel: 'Business Advisory',
  },
  {
    id: 'leader-arjun',
    name: 'Arjun Kulkarni',
    title: 'Director, Automotive Growth & Training',
    divisionFocus: 'AKYIN MARKETINGS · Dealership Division',
    experienceLabel: 'Multi-Brand Showroom Strategy',
    expertise:
      'Architects high-intent Meta and Google Search dealership lead engines, showroom test-drive conversion campaigns, and on-site sales executive training workshops across partner dealership networks.',
    headshot: '/src/assets/images/leadership_automotive_director_1795529855874.jpg',
    headshotAlt:
      'Studio corporate portrait of Arjun Kulkarni, Director of Automotive Growth and Sales Enablement',
    route: '/marketing/automotive',
    ctaLabel: 'Automotive Marketing',
  },
  {
    id: 'leader-meera',
    name: 'Meera Subramanian',
    title: 'Head of Lead Qualification & Operations',
    divisionFocus: 'Lead Filtering · AICalc.in & Kartigo Ops',
    experienceLabel: 'AI-Assisted Vetting & Digital Systems',
    expertise:
      'Leads AKYIN’s strict two-tier AI and telephonic enquiry screening desk, daily CRM pipeline reporting, and operational execution connecting AICalc.in, Kartigo.online B2B trade, and consumer retail units.',
    headshot: '/src/assets/images/leadership_performance_head_1795529856500.jpg',
    headshotAlt:
      'Studio corporate portrait of Meera Subramanian, Head of Lead Qualification and Ecosystem Operations',
    route: '/ventures/marketing',
    ctaLabel: 'Marketing Agency',
  },
];

export interface ClientTestimonial {
  id: string;
  segment: 'automotive' | 'business';
  verticalLabel: string;
  metricValue: string;
  metricLabel: string;
  timeframe: string;
  headline: string;
  quote: string;
  clientName: string;
  role: string;
  organization: string;
  location: string;
  route: AppRoute;
  ctaLabel: string;
}

export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [
  {
    id: 'cs-autoclub',
    segment: 'automotive',
    verticalLabel: 'Automotive Dealership Marketing',
    metricValue: '+42%',
    metricLabel: 'Test-Drive Completion Rate',
    timeframe: 'Within 60 Days · 4 Showrooms',
    headline: 'Separating Paid Meta Campaigns from Automated Buyer Vetting',
    quote:
      'By keeping Meta lead generation strictly separate from AKYIN’s automated WhatsApp and telephonic pre-qualification, our floor team stopped chasing cold clicks. Test-drive completions increased 42% across four branches in 60 days.',
    clientName: 'Praveen Rajagopalan',
    role: 'Managing Director',
    organization: 'AutoClub Multi-Brand Showrooms',
    location: 'Bengaluru, India',
    route: '/marketing/automotive',
    ctaLabel: 'Explore Automotive Marketing',
  },
  {
    id: 'cs-crestline',
    segment: 'automotive',
    verticalLabel: 'Festive & Exchange Campaigns',
    metricValue: '-38%',
    metricLabel: 'Cost Per Qualified Lead',
    timeframe: 'Q4 Festive Drive · 71% Show-Up',
    headline: 'Showroom Footfall Surged Without Expanding Ad Waste',
    quote:
      'During our festive exchange carnival, AKYIN paired geo-fenced Search and Meta campaigns with rapid WhatsApp valuation workflows and sales coaching. Unqualified calls dropped sharply while weekend showroom walk-ins hit a seasonal high.',
    clientName: 'Vikramaditya Rao',
    role: 'Dealer Principal',
    organization: 'Crestline Motors & Pre-Owned Hub',
    location: 'Hyderabad, India',
    route: '/marketing/automotive',
    ctaLabel: 'View Dealership Funnel',
  },
  {
    id: 'cs-auramobility',
    segment: 'automotive',
    verticalLabel: 'EV Retail & Local Search',
    metricValue: '3.1x',
    metricLabel: 'Faster Callback Response Time',
    timeframe: 'Pune & Mumbai EV Showrooms',
    headline: 'Turning High-Ticket EV Queries into Home Test Drives',
    quote:
      'Prospective EV buyers expect quick, technical clarity. AKYIN rebuilt our doorstep test-drive landing flows, Google Maps visibility, and daily target tracker—giving general managers real-time visibility from ad click to booking.',
    clientName: 'Nikhil Deshmukh',
    role: 'Head of Sales Operations',
    organization: 'Aura EV & Luxury Mobility',
    location: 'Pune & Mumbai, India',
    route: '/marketing/automotive',
    ctaLabel: 'Estimate Dealership ROI',
  },
  {
    id: 'cs-apexretail',
    segment: 'business',
    verticalLabel: '1-on-1 Business Advisory',
    metricValue: '4 Months',
    metricLabel: 'Retail Unit-Economics Payback',
    timeframe: 'Post-Advisory Store Launch',
    headline: 'Pragmatic Commercial Clarity Before Signing New Leases',
    quote:
      'Our 1-on-1 Business Advisory session with AKYIN Ventures gave us an unvarnished audit of customer acquisition costs and working-capital buffers before we locked in a multi-year retail lease. It saved months of trial and error.',
    clientName: 'Sunil Krishnamurthy',
    role: 'Founder & CEO',
    organization: 'Apex Retail Ventures',
    location: 'Hyderabad, India',
    route: '/advisory',
    ctaLabel: 'Book Business Advisory',
  },
  {
    id: 'cs-kartigo',
    segment: 'business',
    verticalLabel: 'B2B Stock Supply · Kartigo.online',
    metricValue: '3.2x',
    metricLabel: 'Wholesale Reorder Velocity',
    timeframe: 'Regional B2B Trade Partner',
    headline: 'Predictable Commercial Lot Sourcing Without Middleman Friction',
    quote:
      'Kartigo.online structured how our regional trade desk sources bulk inventory lots. Transparent unit pricing and verified stock availability cut our procurement turnaround time by more than half across repeat cycles.',
    clientName: 'Ramesh Patel',
    role: 'Wholesale Logistics Director',
    organization: 'Gujarat Commercial Trade',
    location: 'Ahmedabad, India',
    route: '/ventures/kartigo',
    ctaLabel: 'Explore Kartigo.online',
  },
  {
    id: 'cs-biznxt',
    segment: 'business',
    verticalLabel: 'Growth Agency & BizNXT Advisory',
    metricValue: '+28%',
    metricLabel: 'B2B Pipeline Conversion Lift',
    timeframe: 'Two-State Expansion Cohort',
    headline: 'Aligning Digital Lead Quality with Frontline Sales Closing',
    quote:
      'Combining AKYIN MARKETINGS lead filtering with BizNXT expansion guidance transformed how our B2B sales consultants handled inbound corporate enquiries. Every callback started with verified budget and timeline context.',
    clientName: 'Priya Nambiar',
    role: 'Managing Partner',
    organization: 'Apex Industrial & B2B Cohort',
    location: 'Chennai, India',
    route: '/ventures/marketing',
    ctaLabel: 'Explore Marketing Agency',
  },
];

