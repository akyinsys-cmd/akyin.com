export interface PresentationSlideMeta {
  slide: number;
  title: string;
  subtitle: string;
}

export interface PresentationDeckConfig {
  id: 'all-businesses' | 'automotive';
  label: string;
  badge: string;
  title: string;
  description: string;
  pdfUrl: string;
  downloadFilename: string;
  slides: PresentationSlideMeta[];
}

export const ALL_BUSINESSES_DECK: PresentationDeckConfig = {
  id: 'all-businesses',
  label: 'All Businesses & Digital Solutions',
  badge: '11 Slides · General B2B & B2C',
  title: 'AKYIN Marketing — Business Growth & Digital Solutions',
  description:
    'Complete 11-slide compact presentation covering marketing, digital solutions, and business support for retail, e-commerce, professional services, education, manufacturing, B2B, and growing brands.',
  pdfUrl: '/assets/akyin-all-businesses-marketing.pdf',
  downloadFilename: 'AKYIN_All_Businesses_Marketing_Compact_11_Slides.pdf',
  slides: [
    {
      slide: 1,
      title: 'AKYIN Marketing — Business Growth & Digital Solutions',
      subtitle: 'Build visibility. Attract customers. Grow your business.',
    },
    {
      slide: 2,
      title: 'Who We Help: One Partner for Business Growth',
      subtitle: 'Support for B2C and B2B businesses across Retail & E-Commerce, Professional Services, Education & Hospitality, and Manufacturing & B2B.',
    },
    {
      slide: 3,
      title: 'Complete Service Catalogue: 5 Clear Areas',
      subtitle: 'Everything your business needs across Lead Generation, Creative & Communication, Campaigns & Growth, AI Calling & Digital Solutions, and Messaging & Billing.',
    },
    {
      slide: 4,
      title: 'Two Separate Services: Find Customers. Then Identify the Right Enquiries.',
      subtitle: 'Lead generation and lead qualification work together as independent services to attract enquiries and focus on the right buyers.',
    },
    {
      slide: 5,
      title: 'Creative & Communication: Make Your Brand Easy to Notice and Understand',
      subtitle: 'One connected creative service group for influencer marketing, video production, graphic design, and business presentations.',
    },
    {
      slide: 6,
      title: 'Campaigns & Customer Growth: Turn Attention into Visits, Sales & Repeat Business',
      subtitle: 'Promote product launches, appointments, festive offers, local marketing, retention, and B2B growth.',
    },
    {
      slide: 7,
      title: 'AI Calling & Digital Solutions: AI Calling That Speaks Your Customers’ Language',
      subtitle: 'Inbound and outbound AI calling workflows alongside websites, landing pages, custom apps, and reporting.',
    },
    {
      slide: 8,
      title: 'Business Messaging: Reach Customers Through Messaging',
      subtitle: 'Bulk SMS and WhatsApp Business support with setup, package credits, and usage shown clearly and separately.',
    },
    {
      slide: 9,
      title: 'Invoicing & Billing: Invoicing Software + Billing Support',
      subtitle: 'Set up the system, manage routine billing, or choose both with transparent software setup and managed invoicing.',
    },
    {
      slide: 10,
      title: 'How We Work: A Simple Process From Enquiry to Results',
      subtitle: 'Clear steps and responsibilities across Enquiry, Quotation, Approval, Execution, and Revenue Reporting.',
    },
    {
      slide: 11,
      title: 'Partner With AKYIN: Let’s Grow Your Business',
      subtitle: 'Your partner for marketing, digital solutions, and customer growth — connect@akyin.com · WhatsApp Connect.',
    },
  ],
};

export const AUTOMOTIVE_DECK: PresentationDeckConfig = {
  id: 'automotive',
  label: 'Automotive Dealership Growth',
  badge: '11 Slides · Dealership Specialists',
  title: 'AKYIN Automotive Marketing — More Enquiries & Better Sales',
  description:
    'Official 11-slide dealership marketing deck covering automotive services from geo-fenced lead generation and database filtering to AI calling, messaging, and showroom sales training.',
  pdfUrl: '/assets/akyin-automotive-marketing.pdf',
  downloadFilename: 'AKYIN_Automotive_Marketing_Compact_11_Slides.pdf',
  slides: [
    {
      slide: 1,
      title: 'AKYIN Automotive Marketing',
      subtitle: 'More enquiries. Better follow-up. Stronger dealership sales.',
    },
    {
      slide: 2,
      title: 'Who We Are: Built for Dealership Growth',
      subtitle: 'Automotive experience and practical business support to reach local buyers, qualify enquiries, and support showroom teams.',
    },
    {
      slide: 3,
      title: 'Complete Service Catalogue: 5 Clear Areas',
      subtitle: 'Everything your dealership needs across 5 clear areas — choose one service or combine support based on showroom goals.',
    },
    {
      slide: 4,
      title: 'Two Separate Services: Find Customers. Then Identify the Right Enquiries.',
      subtitle: 'Lead generation and lead qualification work independently to attract test-drive enquiries and verify serious buyers.',
    },
    {
      slide: 5,
      title: 'Creative & Communication: Make Your Brand Easy to Notice and Understand',
      subtitle: 'One clear message across influencer marketing, vehicle walkaround videos, graphic design, and showroom presentations.',
    },
    {
      slide: 6,
      title: 'Campaigns & Customer Growth: Turn Attention into Visits, Sales & Repeat Business',
      subtitle: 'Launches, test drives, exchange carnivals, local visibility, after-sales retention, pre-owned inventory, and fleet marketing.',
    },
    {
      slide: 7,
      title: 'AI Calling & Digital Solutions: AI Calling That Speaks Your Customers’ Language',
      subtitle: 'Inbound follow-up calls, custom dealership lead apps, websites, analytics, and sales team coaching.',
    },
    {
      slide: 8,
      title: 'Business Messaging: Reach Customers Through Messaging',
      subtitle: 'Bulk SMS and WhatsApp Business support with setup, package credits, and per-message usage shown separately.',
    },
    {
      slide: 9,
      title: 'Invoicing & Billing: Invoicing Software + Billing Support',
      subtitle: 'Configure invoicing for vehicle, parts, labour, and service billing with managed invoice preparation.',
    },
    {
      slide: 10,
      title: 'How We Work: A Simple Process From Enquiry to Results',
      subtitle: 'Clear steps, clear responsibilities, and connected quotation-to-billing execution for dealerships.',
    },
    {
      slide: 11,
      title: 'Partner With AKYIN: Grow Your Dealership With AKYIN',
      subtitle: 'Your partner for automotive marketing and business support — connect@akyin.com · WhatsApp Connect.',
    },
  ],
};
