export interface DownloadablePdfDocument {
  id: 'all-businesses' | 'automotive-marketing';
  categoryBadge: string;
  categoryType: 'all-businesses' | 'automotive';
  displayTitle: string;
  description: string;
  pageCount: number;
  pageCountLabel: string;
  filename: string;
  downloadPath: string;
  buttonText: string;
  seoTitle: string;
  seoDescription: string;
  highlights: string[];
  themeColor: {
    accent: string;
    pillBg: string;
    border: string;
  };
}

export const DOWNLOADABLE_PDF_DOCUMENTS: DownloadablePdfDocument[] = [
  {
    id: 'all-businesses',
    categoryBadge: 'General Business Portfolio',
    categoryType: 'all-businesses',
    displayTitle: 'Business Services & Digital Solutions (11 Slides)',
    description:
      "Explore AKYIN's complete 11-slide business support portfolio, including lead generation, marketing solutions, messaging setup, branding, and monthly business support packages.",
    pageCount: 11,
    pageCountLabel: '11 slides',
    filename: 'AKYIN_All_Businesses_Marketing_Compact_11_Slides.pdf',
    downloadPath: '/assets/akyin-all-businesses-marketing.pdf',
    buttonText: 'Download Business Services PDF',
    seoTitle: 'AKYIN Business Services and Digital Solutions – 11-Slide Presentation & Pricing',
    seoDescription:
      "Explore AKYIN's complete 11-slide business support portfolio, including lead generation, marketing solutions, messaging setup, branding, and monthly business support packages.",
    highlights: [
      'Lead Generation & Qualification',
      'Branding & Content Creation',
      'Campaigns & Customer Growth',
      'Bulk SMS & WhatsApp Messaging',
      'Invoicing Software & Billing',
      'Connected Commercial Workflow',
      'Monthly Retainer Packages',
    ],
    themeColor: {
      accent: 'text-[#1D1D1F]',
      pillBg: 'bg-[#1D1D1F]/8 text-[#1D1D1F] border-[#1D1D1F]/15',
      border: 'hover:border-[#1D1D1F]/35',
    },
  },
  {
    id: 'automotive-marketing',
    categoryBadge: 'Specialist Automotive Sector',
    categoryType: 'automotive',
    displayTitle: 'Automotive Marketing & Dealership Growth (11 Slides)',
    description:
      "Explore AKYIN's official 11-slide automotive marketing presentation, dealership lead generation, lead filtering, vehicle promotions, messaging setup, and showroom sales training.",
    pageCount: 11,
    pageCountLabel: '11 slides',
    filename: 'AKYIN_Automotive_Marketing_Compact_11_Slides.pdf',
    downloadPath: '/assets/akyin-automotive-marketing.pdf',
    buttonText: 'Download Automotive Marketing PDF',
    seoTitle: 'AKYIN Automotive Marketing – 11-Slide Dealership Presentation & Services',
    seoDescription:
      "Explore AKYIN's official 11-slide automotive marketing presentation, dealership lead generation, lead filtering, vehicle promotions, messaging setup, and showroom sales training.",
    highlights: [
      'Dealership Lead Generation',
      'Lead Filtering & Qualification',
      'Test-Drive & Launch Campaigns',
      'Bulk SMS & WhatsApp Messaging',
      'Dealership Invoicing & Billing',
      'Sales Team Training & Coaching',
      'Monthly Dealership Packages',
    ],
    themeColor: {
      accent: 'text-[#34C759]',
      pillBg: 'bg-[#34C759]/10 text-[#1B7931] border-[#34C759]/25',
      border: 'hover:border-[#34C759]/40',
    },
  },
];
