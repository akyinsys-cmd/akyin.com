import {
  GUMROAD_DIGITAL_PRODUCTS,
  MARKETING_SERVICES,
  OFFICIAL_CONTACT,
  PUBLISHING_BOOKS,
  RATE_CARD_ITEMS,
  VENTURES_PORTFOLIO,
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

  if (path === '/marketing' || path === '/ventures/marketing') {
    const serviceLines = MARKETING_SERVICES.map(
      (svc) => `- **${svc.number}. ${svc.title}** (${svc.categoryLabel}): ${svc.summary}`
    ).join('\n');

    return [
      `# AKYIN Marketing — Standalone Growth & Creative Services`,
      ``,
      `Build Visibility. Attract Customers. Grow Your Business.`,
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

  if (path === '/ventures/publishing') {
    const bookLines = PUBLISHING_BOOKS.map(
      (book) => `- **${book.title}** by ${book.author} — ${book.subtitle} ([Amazon](${book.amazonUrl}))`
    ).join('\n');
    const digitalLines = GUMROAD_DIGITAL_PRODUCTS.map(
      (prod) => `- **${prod.title}** — ${prod.description} ([Gumroad](${prod.gumroadUrl}))`
    ).join('\n');

    return [
      `# AKYIN Publishing — Books & Digital Assets`,
      ``,
      `## Published Titles`,
      bookLines,
      ``,
      `## Digital Playbooks & Toolkits`,
      digitalLines,
    ].join('\n');
  }

  const ventureLines = VENTURES_PORTFOLIO.map(
    (v) => `- **${v.name}** (${v.sector}): ${v.description} -> ${OFFICIAL_CONTACT.domain}${v.route}`
  ).join('\n');

  return [
    `# ${OFFICIAL_CONTACT.parentBrand} — Multi-Business Group & Marketing Agency`,
    ``,
    `${OFFICIAL_CONTACT.internationalPositioning} ${OFFICIAL_CONTACT.internationalSupportLine}`,
    ``,
    `## Ventures & Core Divisions`,
    ventureLines,
    ``,
    `## Key Routes`,
    `- Standalone Marketing Services: ${OFFICIAL_CONTACT.domain}/marketing`,
    `- Automotive Dealership Marketing: ${OFFICIAL_CONTACT.domain}/marketing/automotive`,
    `- Transparent INR Rate Card & Quotation Builder: ${OFFICIAL_CONTACT.domain}/pricing`,
    `- 1-on-1 Business Advisory: ${OFFICIAL_CONTACT.domain}/advisory`,
    `- AKYIN Publishing: ${OFFICIAL_CONTACT.domain}/ventures/publishing`,
    ``,
    `## Contact`,
    `- Email: ${OFFICIAL_CONTACT.email}`,
    `- Contact Lead: ${OFFICIAL_CONTACT.contactName}`,
  ].join('\n');
}
