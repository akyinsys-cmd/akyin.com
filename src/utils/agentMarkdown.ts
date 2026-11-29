import {
  AKYIN_PARTNERS,
  GUMROAD_DIGITAL_PRODUCTS,
  MARKETING_SERVICES,
  OFFICIAL_CONTACT,
  PRIMARY_VENTURES,
  PUBLISHING_BOOKS,
  RATE_CARD_ITEMS,
  TSM_SERVICE_SPEC,
} from '../data/akyinData';

/**
 * Generates concise, AI-agent-friendly Markdown representations of AKYIN routes
 * for `/llms.txt` and `Accept: text/markdown` HTTP content negotiation.
 */
export function buildMarkdownForRoute(rawPath: string): string {
  const path = (rawPath || '/').split('?')[0].replace(/\/+$/, '') || '/';

  if (path === '/pricing') {
    const rateRows = RATE_CARD_ITEMS.map(
      (item) => `- **${item.service}** (${item.category}): ${item.fee} (${item.unit}) — ${item.notes}`
    ).join('\n');

    return [
      `# AKYIN Standalone Service Pricing & Rate Card (INR)`,
      ``,
      `Transparent standalone pricing for marketing, creative production, lead qualification, CRM systems, and training across India and the UAE.`,
      ``,
      `## Standalone Service Rate Card (${RATE_CARD_ITEMS.length} Services)`,
      rateRows,
      ``,
      `## Official Contact`,
      `- Website: ${OFFICIAL_CONTACT.domain}`,
      `- Email: ${OFFICIAL_CONTACT.email}`,
      `- Positioning: ${OFFICIAL_CONTACT.internationalSupportLine}`,
    ].join('\n');
  }

  if (path === '/marketing' || path === '/ventures/marketing' || path === '/marketing/business') {
    const serviceLines = MARKETING_SERVICES.map(
      (svc) => `- **${svc.number}. ${svc.title}** (${svc.categoryLabel}): ${svc.summary}`
    ).join('\n');

    return [
      `# AKYIN Marketing — Automotive, Businesses & Real Estate`,
      ``,
      `Three industry categories: Automotive Marketing (/marketing/automotive), Business Marketing (/marketing/business), and AKYIN Realty (/marketing/real-estate).`,
      ``,
      `## ${TSM_SERVICE_SPEC.sectionTitle}`,
      `${TSM_SERVICE_SPEC.headline} — ${TSM_SERVICE_SPEC.description}`,
      ``,
      `## Core Marketing & CRM Services`,
      serviceLines,
      ``,
      `- Interactive Pricing & Quotation Builder: ${OFFICIAL_CONTACT.domain}/pricing`,
      `- Contact: ${OFFICIAL_CONTACT.email}`,
    ].join('\n');
  }

  if (path === '/marketing/automotive') {
    return [
      `# AKYIN Automotive Marketing`,
      ``,
      `More Enquiries. Better Follow-up. Stronger Dealership Sales.`,
      ``,
      `Specialized dealership lead generation, WhatsApp showroom follow-up systems, commercial sales training, and pipeline qualification for automotive groups in India and the UAE.`,
      ``,
      `- Pricing & Custom Dealership Quotations: ${OFFICIAL_CONTACT.domain}/pricing`,
      `- Advisory Desk: ${OFFICIAL_CONTACT.domain}/advisory`,
      `- Contact: ${OFFICIAL_CONTACT.email}`,
    ].join('\n');
  }

  if (path === '/marketing/real-estate') {
    return [
      `# AKYIN Realty — Real Estate Growth Platform (India & UAE)`,
      ``,
      `Real Estate Growth, Made Simpler. An AI-assisted operating platform for real estate agencies in India (INR) and the UAE (AED) — from first enquiry to agent follow-up and property viewing.`,
      ``,
      `## Six-Step Lead Journey & Customer Profiles`,
      `- Profiles: Buyers, Sellers, Landlords, Tenants, and Investors with human Agent Review`,
      `- Lead Journey: 1. Capture -> 2. Assign -> 3. Contact -> 4. Qualify -> 5. Match Authorised Inventory -> 6. Book & Update`,
      `- Official 12-Slide Presentation PDF: ${OFFICIAL_CONTACT.domain}/assets/aistudio/AKYIN_Realty_India_UAE_Polished_12_Slides_5ecc8c13.pdf`,
      `- Interactive Property Campaign Planner: ${OFFICIAL_CONTACT.domain}/marketing/real-estate#realty-campaign-planner`,
      `- Pricing & Custom Quotations: ${OFFICIAL_CONTACT.domain}/pricing`,
      `- Contact: ${OFFICIAL_CONTACT.email}`,
    ].join('\n');
  }

  if (path === '/digital-products' || path === '/ventures/publishing') {
    const bookLines = PUBLISHING_BOOKS.map(
      (book) => `- **${book.title}** by ${book.author} — ${book.subtitle} ([Amazon](${book.amazonUrl}))`
    ).join('\n');
    const digitalLines = GUMROAD_DIGITAL_PRODUCTS.map(
      (prod) => `- **${prod.title}** — ${prod.description} ([Gumroad](${prod.gumroadUrl}))`
    ).join('\n');

    return [
      `# AKYIN Digital Products — E-books, PDF Products & Digital Bundles`,
      ``,
      `## 1. E-books`,
      bookLines,
      ``,
      `## 2 & 3. PDF Products & Digital Bundles`,
      digitalLines,
    ].join('\n');
  }

  if (path === '/partners') {
    const partnerLines = AKYIN_PARTNERS.map(
      (p) => `- **${p.name}** (${p.relationshipLabel})`
    ).join('\n');

    return [
      `# AKYIN Partners — Our Network Continues to Grow`,
      ``,
      `AKYIN works with businesses across different industries and markets. Our partner network continues to expand.`,
      ``,
      `## Verified Partners`,
      partnerLines,
      `- And many more`,
      ``,
      `- Become a Partner: ${OFFICIAL_CONTACT.domain}/partners#become-a-partner`,
      `- Contact: ${OFFICIAL_CONTACT.email}`,
    ].join('\n');
  }

  const ventureLines = PRIMARY_VENTURES.map(
    (v) => `- **${v.name}** (${v.sector}): ${v.description} -> ${OFFICIAL_CONTACT.domain}${v.route}`
  ).join('\n');

  return [
    `# ${OFFICIAL_CONTACT.parentBrand} — Multi-Business Group Across Four Core Divisions`,
    ``,
    `${OFFICIAL_CONTACT.internationalPositioning} ${OFFICIAL_CONTACT.internationalSupportLine}`,
    ``,
    `## 1. AKYIN Ventures (Primary Ventures)`,
    ventureLines,
    ``,
    `## 2. AKYIN Digital Products`,
    `- E-books, PDF Products, and Digital Bundles: ${OFFICIAL_CONTACT.domain}/digital-products`,
    ``,
    `## 3. AKYIN Marketing`,
    `- Automotive Marketing: ${OFFICIAL_CONTACT.domain}/marketing/automotive`,
    `- Business Marketing & Dedicated TSM: ${OFFICIAL_CONTACT.domain}/marketing/business`,
    `- AKYIN Realty (India & UAE): ${OFFICIAL_CONTACT.domain}/marketing/real-estate`,
    `- Transparent Rate Card & Quotation Builder: ${OFFICIAL_CONTACT.domain}/pricing`,
    ``,
    `## 4. AKYIN Partners`,
    `- Verified Partner Network & Partner Application: ${OFFICIAL_CONTACT.domain}/partners`,
    ``,
    `## Contact`,
    `- Email: ${OFFICIAL_CONTACT.email}`,
    `- Contact Lead: ${OFFICIAL_CONTACT.contactName}`,
  ].join('\n');
}
