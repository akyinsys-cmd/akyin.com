import 'dotenv/config';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import type { GoogleGenAI } from '@google/genai';
import { z } from 'zod';
import { buildMarkdownForRoute } from './src/utils/agentMarkdown';
import {
  OFFICIAL_CONTACT,
  VENTURES_PORTFOLIO,
} from './src/data/akyinData';
import { handleRazorpayWebhook, registerSuiteRoutes } from './server/routes';
import { readDb } from './server/storage';
import { buildDynamicSitemapXml, renderSeoHtml } from './server/seoRenderer';
import { startSubscriptionReminderScheduler } from './server/scheduler';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3000;

interface NewsArticle {
  headline: string;
  summary: string;
  category: string;
  publisher: string;
  publishedHint: string;
  url: string;
}

interface GroundingSource {
  title: string;
  url: string;
}

const TOPIC_PROMPTS: Record<string, string> = {
  all: 'latest automotive dealership sales trends, digital marketing strategies, meta and search lead generation, and showroom conversion benchmarks in 2025 and 2026',
  leadgen:
    'latest automotive dealership digital lead generation trends, Meta and Google vehicle ads, cost per lead optimization, and automotive marketing campaigns in 2025 and 2026',
  ev:
    'latest electric vehicle EV dealership marketing trends, online car buying journeys, digital showroom tools, and customer acquisition strategies in 2025 and 2026',
  crm:
    'latest automotive dealership CRM automation, AI lead qualification, WhatsApp showroom follow-up, and automotive sales training trends in 2025 and 2026',
};

type GeminiClientResult =
  | {
      client: GoogleGenAI;
      ThinkingLevel: typeof import('@google/genai').ThinkingLevel;
      Type: typeof import('@google/genai').Type;
      reason: null;
    }
  | {
      client: null;
      ThinkingLevel: null;
      Type: null;
      reason: 'API_KEY_MISSING' | 'API_KEY_INVALID_FORMAT';
    };

async function createGeminiClient(): Promise<GeminiClientResult> {
  let apiKey = (process.env.GEMINI_API_KEY ?? '')
    .trim()
    .replace(/^(['"])(.*)\1$/, '$2')
    .trim()
    .replace(/^Bearer\s+/i, '')
    .trim();

  if (
    !apiKey ||
    apiKey === 'MY_GEMINI_API_KEY' ||
    /^(your_|replace_|test_|changeme|<.*>)/i.test(apiKey)
  ) {
    return { client: null, ThinkingLevel: null, Type: null, reason: 'API_KEY_MISSING' };
  }

  // OAuth access tokens (ya29.*) or tokens with whitespace are rejected by x-goog-api-key
  if (/\s/.test(apiKey) || apiKey.startsWith('ya29.')) {
    return { client: null, ThinkingLevel: null, Type: null, reason: 'API_KEY_INVALID_FORMAT' };
  }

  const { GoogleGenAI: GenAIClient, ThinkingLevel, Type } = await import('@google/genai');
  return {
    client: new GenAIClient({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    }),
    ThinkingLevel,
    Type,
    reason: null,
  };
}

interface ClassifiedGeminiError {
  httpStatus: number;
  code: string;
  clientMessage: string;
  retryable: boolean;
  isAuthError: boolean;
}

function classifyGeminiError(
  err: unknown,
  featureLabel = 'Live Google Search headlines'
): ClassifiedGeminiError {
  const rawMessage = err instanceof Error ? err.message : String(err ?? '');
  const statusProp =
    typeof err === 'object' && err !== null && 'status' in err
      ? Number((err as { status?: unknown }).status)
      : NaN;

  const isAuthError =
    statusProp === 401 ||
    statusProp === 403 ||
    /"code"\s*:\s*(401|403)/.test(rawMessage) ||
    /API_KEY_INVALID|ACCESS_TOKEN_TYPE_UNSUPPORTED|API key not valid|UNAUTHENTICATED|PERMISSION_DENIED/i.test(
      rawMessage
    );

  if (isAuthError) {
    return {
      httpStatus: 401,
      code: 'API_KEY_INVALID',
      clientMessage: `${featureLabel} require a valid Gemini API key in Settings > Secrets.`,
      retryable: false,
      isAuthError: true,
    };
  }

  const isQuotaError =
    statusProp === 429 ||
    /"code"\s*:\s*429/.test(rawMessage) ||
    /RESOURCE_EXHAUSTED/i.test(rawMessage);

  if (isQuotaError) {
    return {
      httpStatus: 429,
      code: 'QUOTA_EXCEEDED',
      clientMessage: `${featureLabel} quota is temporarily exhausted. Please check your Gemini API plan or retry shortly.`,
      retryable: true,
      isAuthError: false,
    };
  }

  const isModelNotFound =
    statusProp === 404 ||
    /"code"\s*:\s*404/.test(rawMessage) ||
    /NOT_FOUND/i.test(rawMessage);

  if (isModelNotFound) {
    return {
      httpStatus: 502,
      code: 'MODEL_NOT_FOUND',
      clientMessage: `The configured ${featureLabel} model is currently unavailable.`,
      retryable: false,
      isAuthError: false,
    };
  }

  const isClientBadRequest = statusProp === 400 || /"code"\s*:\s*400/.test(rawMessage);
  if (isClientBadRequest) {
    return {
      httpStatus: 502,
      code: 'INVALID_UPSTREAM_REQUEST',
      clientMessage: `Unable to complete ${featureLabel} lookup right now.`,
      retryable: false,
      isAuthError: false,
    };
  }

  return {
    httpStatus: 502,
    code: 'UPSTREAM_ERROR',
    clientMessage: `${featureLabel} is temporarily unavailable. Please try again shortly.`,
    retryable: true,
    isAuthError: false,
  };
}



function extractJsonArray(rawText: string): NewsArticle[] {
  const cleaned = rawText
    .replace(/```json\s*/gi, '')
    .replace(/```\s*/g, '')
    .trim();

  const startIdx = cleaned.indexOf('[');
  const endIdx = cleaned.lastIndexOf(']');
  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
    return [];
  }

  try {
    const parsed = JSON.parse(cleaned.slice(startIdx, endIdx + 1)) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
      .map((item) => ({
        headline: typeof item.headline === 'string' ? item.headline.trim() : '',
        summary: typeof item.summary === 'string' ? item.summary.trim() : '',
        category: typeof item.category === 'string' ? item.category.trim() : 'Dealership Growth',
        publisher: typeof item.publisher === 'string' ? item.publisher.trim() : 'Automotive Press',
        publishedHint:
          typeof item.publishedHint === 'string' ? item.publishedHint.trim() : 'Recent',
        url: typeof item.url === 'string' ? item.url.trim() : '',
      }))
      .filter((item) => item.headline.length > 0 && item.summary.length > 0)
      .slice(0, 6);
  } catch {
    return [];
  }
}

function resolveConfinedFile(baseDir: string, relPath: string): string | null {
  const rootDir = path.resolve(baseDir);
  const candidate = path.resolve(rootDir, relPath);
  if (candidate !== rootDir && !candidate.startsWith(rootDir + path.sep)) {
    return null;
  }
  try {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  } catch {
    return null;
  }
  return null;
}

function resolvePublicOrDistFile(relPath: string): string | null {
  return (
    resolveConfinedFile(path.resolve(__dirname, 'dist'), relPath) ||
    resolveConfinedFile(path.resolve(__dirname, 'public'), relPath)
  );
}

function wantsMarkdown(req: Request): boolean {
  if (req.method !== 'GET' && req.method !== 'HEAD') return false;
  const accept = (req.headers.accept || '').toLowerCase();
  if (!accept.includes('text/markdown')) return false;
  if (
    req.path.startsWith('/api/') ||
    req.path.startsWith('/assets/') ||
    req.path.startsWith('/downloads/') ||
    req.path.startsWith('/.well-known/')
  ) {
    return false;
  }
  if (/\.[a-z0-9]{2,6}$/i.test(req.path)) return false;
  return true;
}

interface RateLimitBucket {
  count: number;
  resetAt: number;
}

function createRateLimiter(options: {
  windowMs: number;
  max: number;
  code: string;
  message: string;
}) {
  const buckets = new Map<string, RateLimitBucket>();
  let lastPrune = Date.now();

  return (req: Request, res: Response, next: NextFunction) => {
    const now = Date.now();
    if (now - lastPrune > options.windowMs || buckets.size > 2000) {
      for (const [k, entry] of buckets.entries()) {
        if (entry.resetAt <= now) {
          buckets.delete(k);
        }
      }
      lastPrune = now;
    }

    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const existing = buckets.get(clientIp);
    if (!existing || existing.resetAt <= now) {
      buckets.set(clientIp, { count: 1, resetAt: now + options.windowMs });
      next();
      return;
    }

    if (existing.count >= options.max) {
      const retryAfterSec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
      res.setHeader('Retry-After', String(retryAfterSec));
      res.status(429).json({
        error: options.message,
        code: options.code,
      });
      return;
    }

    existing.count += 1;
    next();
  };
}

interface CachedNewsEntry {
  expiresAt: number;
  payload: {
    topic: string;
    fetchedAt: string;
    articles: NewsArticle[];
    sources: GroundingSource[];
  };
}

const automotiveNewsCache = new Map<string, CachedNewsEntry>();
const AUTOMOTIVE_NEWS_CACHE_TTL_MS = 5 * 60 * 1000;

interface CachedRealtyInsightsEntry {
  expiresAt: number;
  payload: {
    ok: true;
    insights: string;
    sources: Array<{ title: string; uri: string }>;
    fetchedAt: string;
  };
}

let realtyInsightsCache: CachedRealtyInsightsEntry | null = null;

function sanitizeExternalHttpUrl(rawUrl: string): string {
  const trimmed = String(rawUrl || '').trim();
  if (!trimmed || trimmed.startsWith('//')) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.username || parsed.password) return '';
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Baseline security, robots & agent Content-Signal headers (preserve AI Studio iframe compatibility)
  app.use((req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader(
      'Permissions-Policy',
      'camera=(), geolocation=(), microphone=(self), payment=(self "https://checkout.razorpay.com")'
    );
    res.setHeader('Content-Signal', 'search=yes, ai-input=yes, ai-train=no');
    if (
      req.path.startsWith('/api/') ||
      req.path === '/admin' ||
      req.path.startsWith('/admin/') ||
      req.path === '/quote' ||
      req.path.startsWith('/quote/')
    ) {
      res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    }
    if (
      process.env.NODE_ENV === 'production' &&
      (req.secure || req.headers['x-forwarded-proto'] === 'https')
    ) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    next();
  });

  // Raw body route for Razorpay Webhooks MUST execute before express.json()
  app.post(
    '/api/razorpay/webhook',
    express.raw({ type: 'application/json', limit: '256kb' }),
    (req: Request, res: Response) => {
      void handleRazorpayWebhook(req, res);
    }
  );

  app.use(express.json({ limit: '128kb' }));
  app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (err instanceof SyntaxError && 'status' in err && (err as { status?: number }).status === 400) {
      res.status(400).json({ error: 'Invalid JSON request payload.', code: 'INVALID_JSON' });
      return;
    }
    next(err);
  });

  const mcpRateLimiter = createRateLimiter({
    windowMs: 60_000,
    max: 60,
    code: 'MCP_RATE_LIMITED',
    message: 'Too many MCP requests. Please wait a minute before retrying.',
  });

  const newsRateLimiter = createRateLimiter({
    windowMs: 60_000,
    max: 20,
    code: 'NEWS_RATE_LIMITED',
    message: 'Too many headline sync requests. Please wait a minute before refreshing.',
  });

  // Explicit agent discovery endpoints (works identically in dev and prod)
  app.get('/robots.txt', (_req: Request, res: Response) => {
    const file = resolvePublicOrDistFile('robots.txt');
    if (file) {
      res.type('text/plain; charset=utf-8').sendFile(file);
      return;
    }
    res
      .type('text/plain; charset=utf-8')
      .send('User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /quote\nDisallow: /api/\nContent-Signal: search=yes, ai-input=yes, ai-train=no\nSitemap: https://akyin.com/sitemap.xml\n');
  });

  app.get('/llms.txt', (_req: Request, res: Response) => {
    const file = resolvePublicOrDistFile('llms.txt');
    if (file) {
      res.type('text/markdown; charset=utf-8').sendFile(file);
      return;
    }
    res.type('text/markdown; charset=utf-8').send(buildMarkdownForRoute('/'));
  });

  app.get('/sitemap.xml', (_req: Request, res: Response) => {
    try {
      const db = readDb();
      const xml = buildDynamicSitemapXml(db);
      res.type('application/xml; charset=utf-8').send(xml);
    } catch {
      const file = resolvePublicOrDistFile('sitemap.xml');
      if (file) {
        res.type('application/xml; charset=utf-8').sendFile(file);
        return;
      }
      res.status(404).send('Sitemap not found.');
    }
  });

  app.get('/.well-known/mcp/server-card.json', (_req: Request, res: Response) => {
    const file = resolvePublicOrDistFile(path.join('.well-known', 'mcp', 'server-card.json'));
    res.setHeader('Access-Control-Allow-Origin', '*');
    if (file) {
      res.type('application/json; charset=utf-8').sendFile(file);
      return;
    }
    res.status(404).json({ error: 'MCP server card not found.' });
  });

  const DOWNLOAD_PDF_ALIASES: Record<string, string> = {
    'AKYIN_All_Businesses_Presentation_Updated.pdf': 'assets/aistudio/All_Businesses_Presentation_72c79302.pdf',
    'AKYIN_Marketing_All_Businesses_Presentation.pdf': 'assets/aistudio/All_Businesses_Presentation_72c79302.pdf',
    'AKYIN_Automotive_Marketing_Presentation_Updated.pdf': 'assets/aistudio/Automotive_Presentation_4a4e967e.pdf',
  };

  // Explicit route for downloadable business presentations & pricing documents (PDFs)
  app.get('/downloads/:filename', (req: Request, res: Response) => {
    const rawFilename = String(req.params.filename || '');
    if (
      !rawFilename ||
      rawFilename.startsWith('.') ||
      rawFilename.includes('..') ||
      !/^[A-Za-z0-9._-]+$/.test(rawFilename)
    ) {
      res.status(404).json({ error: 'Download file not found.', code: 'DOWNLOAD_NOT_FOUND' });
      return;
    }

    const sanitizedFilename = path.basename(rawFilename).replace(/[^A-Za-z0-9._-]/g, '_');
    const aliasRelPath = DOWNLOAD_PDF_ALIASES[sanitizedFilename];
    const resolvedPath =
      resolvePublicOrDistFile(path.join('downloads', sanitizedFilename)) ||
      (aliasRelPath ? resolvePublicOrDistFile(aliasRelPath) : null);

    if (resolvedPath) {
      if (sanitizedFilename.toLowerCase().endsWith('.pdf')) {
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `inline; filename="${sanitizedFilename}"`);
      }
      res.setHeader('Cache-Control', 'public, max-age=86400');
      return res.sendFile(resolvedPath);
    }
    res.status(404).json({ error: 'Download file not found.', code: 'DOWNLOAD_NOT_FOUND' });
  });

  // Markdown content negotiation for AI agents requesting Accept: text/markdown
  app.use((req: Request, res: Response, next: NextFunction) => {
    if (wantsMarkdown(req)) {
      const markdown = buildMarkdownForRoute(req.path);
      res.setHeader('Vary', 'Accept');
      res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
      res.status(200).send(markdown);
      return;
    }
    next();
  });

  // Lightweight MCP Streamable HTTP endpoint (SEP-1649 target)
  app.get('/api/mcp', (_req: Request, res: Response) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.json({
      name: 'akyin-ventures',
      version: '1.0.0',
      protocol: 'mcp-streamable-http',
      protocolVersion: '2024-11-05',
      endpoint: `${OFFICIAL_CONTACT.domain}/api/mcp`,
      capabilities: {
        tools: { listChanged: false },
        resources: { listChanged: false },
      },
    });
  });

  app.post('/api/mcp', mcpRateLimiter, (req: Request, res: Response) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    const body = req.body as {
      jsonrpc?: string;
      id?: string | number | null;
      method?: string;
      params?: Record<string, unknown>;
    };

    const id = body?.id ?? null;
    const method = body?.method || '';

    if (method === 'initialize') {
      res.json({
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: '2024-11-05',
          capabilities: {
            tools: { listChanged: false },
            resources: { listChanged: false },
          },
          serverInfo: {
            name: 'akyin-ventures',
            version: '1.0.0',
          },
        },
      });
      return;
    }

    if (method === 'tools/list') {
      res.json({
        jsonrpc: '2.0',
        id,
        result: {
          tools: [
            {
              name: 'get_ventures',
              description:
                'List all seven operating ventures under AKYIN Ventures with descriptions, domains, and internal routes.',
              inputSchema: {
                type: 'object',
                properties: {
                  sector: { type: 'string', description: 'Optional sector filter.' },
                },
              },
            },
            {
              name: 'get_marketing_pricing',
              description:
                'Retrieve transparent INR standalone service catalogue and pricing across all 10 AKYIN MARKETINGS categories.',
              inputSchema: {
                type: 'object',
                properties: {
                  category: { type: 'string', description: 'Optional service category.' },
                },
              },
            },
            {
              name: 'get_contact_channels',
              description:
                'Get official corporate email, WhatsApp Connect, legal links, and social handles for AKYIN Ventures.',
              inputSchema: {
                type: 'object',
                properties: {},
              },
            },
          ],
        },
      });
      return;
    }

    if (method === 'tools/call') {
      const toolName = String(body?.params?.name || '');
      const args = (body?.params?.arguments || {}) as Record<string, unknown>;

      if (toolName === 'get_ventures') {
        const sector = typeof args.sector === 'string' ? args.sector.trim().toLowerCase() : '';
        const list = sector
          ? VENTURES_PORTFOLIO.filter(
              (v) =>
                v.sector.toLowerCase().includes(sector) ||
                v.name.toLowerCase().includes(sector)
            )
          : VENTURES_PORTFOLIO;

        res.json({
          jsonrpc: '2.0',
          id,
          result: {
            content: [
              {
                type: 'text',
                text: JSON.stringify(
                  list.map((v) => ({
                    code: v.code,
                    name: v.name,
                    sector: v.sector,
                    positioning: v.positioning,
                    url: `${OFFICIAL_CONTACT.domain}${v.route}`,
                    externalUrl: v.externalUrl || null,
                  })),
                  null,
                  2
                ),
              },
            ],
          },
        });
        return;
      }

      if (toolName === 'get_marketing_pricing') {
        const db = readDb();
        const cat = typeof args.category === 'string' ? args.category.trim().toLowerCase() : '';
        const activeServices = db.services
          .filter((s) => s.active)
          .filter((s) => !cat || s.category.toLowerCase().includes(cat))
          .sort((a, b) => (a.menuOrder ?? a.sortOrder) - (b.menuOrder ?? b.sortOrder))
          .map((s) => ({
            id: s.id,
            slug: s.slug,
            name: s.name,
            category: s.category,
            pricingModel: s.pricingModel,
            oneTimePrice: s.oneTimePrice,
            monthlyPrice: s.monthlyPrice,
            billingCycle: s.billingCycle,
            url: `${OFFICIAL_CONTACT.domain}/services/${s.slug}`,
          }));

        res.json({
          jsonrpc: '2.0',
          id,
          result: {
            content: [
              {
                type: 'text',
                text: JSON.stringify(
                  {
                    currency: 'INR',
                    pricingUrl: `${OFFICIAL_CONTACT.domain}/pricing`,
                    categories: (db.serviceCategories || []).filter((c) => c.active).map((c) => c.name),
                    services: activeServices,
                  },
                  null,
                  2
                ),
              },
            ],
          },
        });
        return;
      }

      if (toolName === 'get_contact_channels') {
        res.json({
          jsonrpc: '2.0',
          id,
          result: {
            content: [
              {
                type: 'text',
                text: JSON.stringify(
                  {
                    organization: OFFICIAL_CONTACT.parentBrand,
                    email: OFFICIAL_CONTACT.email,
                    whatsappConnect: OFFICIAL_CONTACT.whatsappUrl,
                    whatsappUrl: OFFICIAL_CONTACT.whatsappUrl,
                    socials: OFFICIAL_CONTACT.marketingSocials,
                    termsUrl: `${OFFICIAL_CONTACT.domain}/terms`,
                    privacyUrl: `${OFFICIAL_CONTACT.domain}/privacy`,
                  },
                  null,
                  2
                ),
              },
            ],
          },
        });
        return;
      }

      res.status(404).json({
        jsonrpc: '2.0',
        id,
        error: { code: -32601, message: `Unknown tool: ${toolName}` },
      });
      return;
    }

    if (method === 'resources/list') {
      res.json({
        jsonrpc: '2.0',
        id,
        result: {
          resources: [
            {
              uri: 'https://akyin.com/llms.txt',
              name: 'AKYIN Ventures LLMs Summary',
              mimeType: 'text/markdown',
            },
            {
              uri: 'https://akyin.com/pricing',
              name: 'AKYIN Ventures INR Pricing & Rate Card',
              mimeType: 'text/markdown',
            },
          ],
        },
      });
      return;
    }

    res.status(400).json({
      jsonrpc: '2.0',
      id,
      error: { code: -32601, message: `Unsupported MCP method: ${method}` },
    });
  });

  // Health check endpoint for monitoring and readiness probes
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      status: 'healthy',
      timestamp: new Date().toISOString(),
    });
  });

  // Mount AKYIN Business Management Suite routes (CRM, Clients, Services, Quotations, Invoices, Razorpay, Reports, Appointments, Auth & Audit)
  registerSuiteRoutes(app);
  // Start background cron-like scheduler for upcoming monthly subscription renewal SMTP reminders
  startSubscriptionReminderScheduler();

  app.get('/api/automotive-news', newsRateLimiter, async (req: Request, res: Response) => {
    const topicKey =
      typeof req.query.topic === 'string' && req.query.topic in TOPIC_PROMPTS
        ? req.query.topic
        : 'all';

    const cached = automotiveNewsCache.get(topicKey);
    if (cached && cached.expiresAt > Date.now()) {
      res.json(cached.payload);
      return;
    }

    const { client: ai, ThinkingLevel, reason } = await createGeminiClient();
    if (!ai || !ThinkingLevel) {
      res.status(503).json({
        error:
          reason === 'API_KEY_INVALID_FORMAT'
            ? 'Configured GEMINI_API_KEY is not a valid API key format. Please update GEMINI_API_KEY in Settings > Secrets.'
            : 'Live Google Search headlines require GEMINI_API_KEY to be configured in Settings > Secrets.',
        code: reason,
      });
      return;
    }

    const topicFocus = TOPIC_PROMPTS[topicKey];

    try {
      const requestParams = {
        model: 'gemini-4-hydrogen',
        contents: `Use Google Search to find 4 to 6 current, real-world industry news headlines and trends about ${topicFocus}.

Return ONLY a valid JSON array (no extra commentary) where each object contains:
- "headline": concise, factual headline (max 110 characters)
- "summary": 1-2 sentence practical takeaway for automotive dealership marketing & sales leaders (max 240 characters)
- "category": short category label such as "Lead Generation", "EV Retail", "CRM & AI", or "Showroom Sales"
- "publisher": publication or organization name
- "publishedHint": month/year or timeframe (e.g. "2026" or "Nov 2026")
- "url": source URL if found in search results, otherwise empty string ""`,
        config: {
          tools: [{ googleSearch: {} }],
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      };

      let response;
      const maxAttempts = 3;
      for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
        try {
          response = await ai.models.generateContent(requestParams);
          break;
        } catch (attemptErr: unknown) {
          const classified = classifyGeminiError(attemptErr);
          if (!classified.retryable || attempt === maxAttempts) {
            throw attemptErr;
          }
          const delayMs = 300 * 2 ** (attempt - 1);
          await new Promise((resolve) => setTimeout(resolve, delayMs));
        }
      }

      if (!response) {
        throw new Error('Empty response from Gemini API.');
      }

      const rawText = response.text ?? '';
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];

      const groundingSources: GroundingSource[] = [];
      const seenUrls = new Set<string>();
      for (const chunk of chunks) {
        const uri = chunk.web?.uri?.trim();
        const title = chunk.web?.title?.trim();
        if (uri && !seenUrls.has(uri)) {
          seenUrls.add(uri);
          groundingSources.push({
            title: title || uri,
            url: uri,
          });
        }
      }

      let articles = extractJsonArray(rawText);

      articles = articles.map((article, idx) => ({
        ...article,
        url: article.url || groundingSources[idx]?.url || groundingSources[0]?.url || '',
      }));

      if (articles.length === 0 && groundingSources.length > 0) {
        articles = groundingSources.slice(0, 6).map((src) => ({
          headline: src.title,
          summary:
            rawText.slice(0, 220).trim() ||
            'Recent industry coverage surfaced via Google Search grounding for automotive dealership marketing.',
          category: 'Industry Coverage',
          publisher: new URL(src.url).hostname.replace(/^www\./, ''),
          publishedHint: 'Google Search',
          url: src.url,
        }));
      }

      if (articles.length === 0) {
        res.status(502).json({
          error: 'Search completed but returned no structured automotive headlines. Please try syncing again.',
          code: 'EMPTY_RESULTS',
        });
        return;
      }

      const payload = {
        topic: topicKey,
        fetchedAt: new Date().toISOString(),
        articles,
        sources: groundingSources.slice(0, 8),
      };
      automotiveNewsCache.set(topicKey, {
        expiresAt: Date.now() + AUTOMOTIVE_NEWS_CACHE_TTL_MS,
        payload,
      });
      res.json(payload);
    } catch (err: unknown) {
      const classified = classifyGeminiError(err);
      if (classified.isAuthError) {
        console.warn(
          '[/api/automotive-news] Gemini API key rejected by upstream (401/403). Check GEMINI_API_KEY in Settings > Secrets.'
        );
      } else {
        const message =
          err instanceof Error ? err.message : 'Unable to fetch grounded automotive headlines.';
        console.warn(`[/api/automotive-news] ${classified.code}:`, message);
      }
      res.status(classified.httpStatus).json({
        error: classified.clientMessage,
        code: classified.code,
      });
    }
  });

  app.get('/api/realty/market-insights', newsRateLimiter, async (_req: Request, res: Response) => {
    if (realtyInsightsCache && realtyInsightsCache.expiresAt > Date.now()) {
      res.json(realtyInsightsCache.payload);
      return;
    }

    const { client: ai, ThinkingLevel, reason } = await createGeminiClient();
    if (!ai || !ThinkingLevel) {
      res.status(503).json({
        ok: false,
        error:
          reason === 'API_KEY_INVALID_FORMAT'
            ? 'Configured GEMINI_API_KEY is not a valid API key format. Please update GEMINI_API_KEY in Settings > Secrets.'
            : 'Real-time Realty insights require GEMINI_API_KEY to be configured in Settings > Secrets.',
        code: reason,
      });
      return;
    }

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents:
          'Summarize the latest 2025-2026 residential real estate market demand, developer launches, rental yields, and regulatory updates across major India cities (Bengaluru, Mumbai, NCR, Hyderabad) and UAE hubs (Dubai, Abu Dhabi) in 4 concise executive bullet paragraphs.',
        config: {
          tools: [{ googleSearch: {} }],
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const insights = (response.text ?? '').trim();
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
      const sources: Array<{ title: string; uri: string }> = [];
      const seenUris = new Set<string>();

      for (const chunk of chunks) {
        const safeUri = sanitizeExternalHttpUrl(chunk.web?.uri || '');
        const title = (chunk.web?.title || '').trim() || safeUri;
        if (safeUri && !seenUris.has(safeUri)) {
          seenUris.add(safeUri);
          sources.push({ title: title.slice(0, 140), uri: safeUri });
        }
        if (sources.length >= 8) break;
      }

      if (!insights) {
        res.status(502).json({
          ok: false,
          error: 'Search returned no summary insights. Please try refreshing.',
          code: 'EMPTY_RESULTS',
        });
        return;
      }

      const payload: CachedRealtyInsightsEntry['payload'] = {
        ok: true,
        insights,
        sources,
        fetchedAt: new Date().toISOString(),
      };
      realtyInsightsCache = {
        expiresAt: Date.now() + AUTOMOTIVE_NEWS_CACHE_TTL_MS,
        payload,
      };
      res.json(payload);
    } catch (err: unknown) {
      const classified = classifyGeminiError(err, 'Real-time Realty insights');
      res.status(classified.httpStatus).json({
        ok: false,
        error: classified.clientMessage,
        code: classified.code,
      });
    }
  });

  const consultantAiRateLimiter = createRateLimiter({
    windowMs: 60 * 1000,
    max: 25,
    code: 'CONSULTANT_RATE_LIMITED',
    message: 'Too many Consultant AI questions in a short window. Please wait a minute and retry.',
  });

  const consultantRequestSchema = z.object({
    message: z.string().trim().min(1, 'Please enter a question.').max(800),
    currentRoute: z.string().trim().max(120).optional(),
    history: z
      .array(
        z.object({
          role: z.enum(['user', 'assistant']),
          text: z.string().trim().max(1200),
        })
      )
      .max(8)
      .optional(),
  });

  const ALLOWED_STATIC_ROUTES = new Set<string>([
    '/',
    '/about',
    '/ventures',
    '/digital-products',
    '/ventures/publishing',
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
    '/contact',
    '/sitemap',
  ]);

  const AKYIN_PORTAL_CATALOG_GUIDE = `
OFFICIAL AKYIN PORTAL MAP & TOOLS:
- "/" : AKYIN Ventures Group Home (4 core corporate divisions across India & UAE)
- "/ventures" : Complete AKYIN Ventures Portfolio (4 Primary Ventures: Thrift Store, AICalc, Kartigo, BizNXT)
- "/digital-products" : AKYIN Digital Products (E-books on Amazon/Google Play, PDF Products & Digital Bundles on Gumroad)
- "/ventures/marketing" : AKYIN Marketing Agency (all 10 service categories, Dedicated TSM overview, standalone deliverables)
- "/marketing/automotive" : AKYIN Automotive Marketing (car dealerships, EV & two-wheeler showrooms, test-drive lead systems, showroom sales training)
- "/marketing/business" : AKYIN Business Marketing & Dedicated Territory Sales Manager (TSM) custom proposal service
- "/marketing/real-estate" : AKYIN Realty (India INR & UAE AED real estate growth platform: 12-slide presentation, 6-stage lead intake, authorised inventory matching, manager dashboard, interactive Property Campaign Planner)
- "/partners" : AKYIN Partners ("Our Network Continues to Grow" + verified partners & Become a Partner application form)
- "/pricing" : Transparent Rate Card & Standalone Pricing + Interactive Multi-Currency Quotation Builder (INR/AED/USD, GST toggle, Compare Plans One-Time vs Monthly, Last-Quarter Rate comparison)
- "/quote" : Official Quotation & Invoice Portal + Interactive Quotation Builder (lookup share token or build self-serve itemized estimate & export Client Pitch Deck)
- "/tools" : 20 Free Interactive Business Calculators across 3 groups:
  * Marketing (7): Marketing ROI Calculator, ROAS Calculator, Cost Per Lead (CPL), Customer Acquisition Cost (CAC), Conversion Rate Calculator, Ad Budget Planner, Campaign Net Profit Calculator
  * Sales (7): Sales Target Reverse Planner, Monthly Revenue Forecast, Quotation Estimator, Discount Calculator, India GST Calculator (18% inclusive/exclusive), Profit Margin & Markup, Break-Even Calculator
  * Business Operations (6): Lead Qualification Scorecard, Marketing Campaign Planner, Business Growth Checklist, Service Selection Tool, Appointment Booking Widget (6:00 PM - 7:00 PM IST), Enquiry Submission Tool
- "/advisory" : 1-on-1 Business Advisory & Growth Clarity Sessions (₹3,998 standalone consultation)
- "/ventures/publishing" : AKYIN Publishing (books on Amazon & Google Play + Gumroad digital kits)
- "/ventures/store" : AKYIN Store & AKYIN Thrift
- "/ventures/aicalc" : AICalc.in · "/ventures/kartigo" : Kartigo.online · "/ventures/biznxt" : BizNXT.online · "/ventures/budget-bazaar" : Budget Bazaar
- "/contact" : Direct Enquiry Desk (${OFFICIAL_CONTACT.email}, WhatsApp Connect, Serving India & UAE)
`;

  app.post('/api/consultant-ai', consultantAiRateLimiter, async (req: Request, res: Response) => {
    const parsed = consultantRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: parsed.error.issues[0]?.message || 'Invalid Consultant AI request.',
        code: 'INVALID_REQUEST',
      });
      return;
    }

    const { client: ai, ThinkingLevel, Type, reason } = await createGeminiClient();
    if (!ai || !ThinkingLevel || !Type) {
      res.status(503).json({
        error:
          reason === 'API_KEY_INVALID_FORMAT'
            ? 'Configured GEMINI_API_KEY is not a valid API key format. Please update GEMINI_API_KEY in Settings > Secrets.'
            : 'Consultant AI requires GEMINI_API_KEY to be configured in Settings > Secrets.',
        code: reason,
      });
      return;
    }

    const db = readDb();
    const activeServices = db.services.filter((s) => s.active !== false);
    const validServiceSlugs = new Set(activeServices.map((s) => `/services/${s.slug}`));

    const servicesSummary = activeServices
      .map((s) => {
        const oneTime = s.oneTimePrice || s.setupFee || s.packagePrice || 0;
        const monthly = s.monthlyPrice || s.recurringFee || 0;
        const rateParts: string[] = [];
        if (s.id === 'srv-bulk-sms') {
          rateParts.push(`₹3,000 for 10,000 SMS (₹0.30/SMS)`);
        } else if (s.id === 'srv-whatsapp-messaging') {
          rateParts.push(`₹4,999 one-time setup + ₹1.50/message usage strictly separate`);
        } else {
          if (oneTime > 0) rateParts.push(`One-Time: ₹${oneTime.toLocaleString('en-IN')}`);
          if (monthly > 0) rateParts.push(`Monthly: ₹${monthly.toLocaleString('en-IN')}/mo`);
          if (oneTime === 0 && monthly === 0) rateParts.push('Custom Quote on Request');
        }
        if (s.deliveryPeriod) rateParts.push(`Turnaround: ${s.deliveryPeriod}`);
        return `- ${s.name} [/services/${s.slug}] | Category: ${s.category} | ${rateParts.join(' · ')} | ${s.description.slice(0, 140)}`;
      })
      .join('\n');

    const venturesSummary = VENTURES_PORTFOLIO.map(
      (v) => `- ${v.name} [${v.route}] (${v.sector}): ${v.description}`
    ).join('\n');

    const historyText = (parsed.data.history || [])
      .slice(-6)
      .map((turn) => `${turn.role === 'user' ? 'Client' : 'Consultant'}: ${turn.text}`)
      .join('\n');

    const promptText = [
      parsed.data.currentRoute ? `Current page user is viewing: ${parsed.data.currentRoute}` : '',
      historyText ? `Recent conversation:\n${historyText}` : '',
      `Client question: ${parsed.data.message}`,
    ]
      .filter(Boolean)
      .join('\n\n');

    try {
      const requestParams = {
        model: 'gemini-4-hydrogen',
        contents: promptText,
        config: {
          systemInstruction: `You are AKYIN Consultant AI, the official commercial navigation & advisory guide for akyin.com (AKYIN Ventures, India & UAE).

STRICT GROUNDING RULES:
1. Answer ONLY using the verified AKYIN catalog, pricing, ventures, and 20 calculators listed below. Never invent prices, discounts, bundles, guarantees, or external URLs.
2. Emphasize that ALL AKYIN services are 100% standalone (never bundled as Package A/B/C). Meta/Google ad spend is paid directly to the ad platform. Bulk SMS is ₹3,000 for 10,000 SMS (₹0.30/SMS). WhatsApp Setup is ₹4,999 one-time + ₹1.50/msg billed separately.
3. Keep "answer" concise, executive, plain text (under 140 words, clear short sentences or line breaks, no markdown headers/# or markdown tables).
4. Include 1 to 3 relevant "suggestedLinks" whose "route" MUST match an exact route or "/services/<slug>" from the list below, helping the user jump right to the best page (pricing, tools calculator group, service detail page, quote builder, advisory, or automotive page).

VERIFIED VENTURES:
${venturesSummary}

${AKYIN_PORTAL_CATALOG_GUIDE}

LIVE ACTIVE SERVICES (${activeServices.length}):
${servicesSummary}`,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              answer: {
                type: Type.STRING,
                description: 'Concise, grounded plain-text guidance answering the user question accurately.',
              },
              suggestedLinks: {
                type: Type.ARRAY,
                description: '1 to 3 relevant internal navigation links on akyin.com.',
                items: {
                  type: Type.OBJECT,
                  properties: {
                    label: { type: Type.STRING },
                    route: { type: Type.STRING },
                    note: { type: Type.STRING },
                  },
                  required: ['label', 'route'],
                },
              },
            },
            required: ['answer', 'suggestedLinks'],
          },
        },
      };

      let response;
      const maxAttempts = 3;
      for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
        try {
          response = await ai.models.generateContent(requestParams);
          break;
        } catch (attemptErr: unknown) {
          const classified = classifyGeminiError(attemptErr, 'Consultant AI');
          if (!classified.retryable || attempt === maxAttempts) {
            throw attemptErr;
          }
          const delayMs = 300 * 2 ** (attempt - 1);
          await new Promise((resolve) => setTimeout(resolve, delayMs));
        }
      }

      if (!response) {
        throw new Error('Empty response from Gemini API.');
      }

      const rawText = (response.text ?? '').trim();
      let parsedJson: {
        answer?: unknown;
        suggestedLinks?: Array<{ label?: unknown; route?: unknown; note?: unknown }>;
      } = {};
      try {
        parsedJson = JSON.parse(rawText);
      } catch {
        parsedJson = { answer: rawText, suggestedLinks: [] };
      }

      const answer =
        typeof parsedJson.answer === 'string' && parsedJson.answer.trim()
          ? parsedJson.answer.trim()
          : 'I can help you navigate AKYIN standalone services, transparent pricing, and our 20 business tools. Explore Pricing or Business Tools below.';

      const rawLinks = Array.isArray(parsedJson.suggestedLinks) ? parsedJson.suggestedLinks : [];
      const seenRoutes = new Set<string>();
      const suggestedLinks = rawLinks
        .map((item) => {
          const route = typeof item.route === 'string' ? item.route.trim() : '';
          const label = typeof item.label === 'string' ? item.label.trim() : '';
          const note = typeof item.note === 'string' ? item.note.trim() : '';
          return { route, label, note };
        })
        .filter((item) => {
          if (!item.route || !item.label) return false;
          const baseRoute = item.route.split('#')[0];
          const isValid = ALLOWED_STATIC_ROUTES.has(baseRoute) || validServiceSlugs.has(baseRoute);
          if (!isValid || seenRoutes.has(item.route)) return false;
          seenRoutes.add(item.route);
          return true;
        })
        .slice(0, 3);

      res.json({
        answer,
        suggestedLinks,
      });
    } catch (err: unknown) {
      const classified = classifyGeminiError(err, 'Consultant AI');
      if (classified.isAuthError) {
        console.warn(
          '[/api/consultant-ai] Gemini API key rejected by upstream (401/403). Check GEMINI_API_KEY in Settings > Secrets.'
        );
      } else {
        const message = err instanceof Error ? err.message : 'Unable to complete Consultant AI reply.';
        console.warn(`[/api/consultant-ai] ${classified.code}:`, message);
      }
      res.status(classified.httpStatus).json({
        error: classified.clientMessage,
        code: classified.code,
      });
    }
  });

  // Return structured JSON 404 for unknown /api/* routes instead of falling through to HTML SPA fallback
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API route not found.', code: 'NOT_FOUND' });
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    const indexFile = path.join(distDir, 'index.html');
    const cachedIndexHtml = fs.existsSync(indexFile) ? fs.readFileSync(indexFile, 'utf8') : null;

    app.use(express.static(distDir, { dotfiles: 'ignore' }));
    app.get('*', (req: Request, res: Response) => {
      const reqPath = req.path || '/';
      if (
        reqPath.startsWith('/api/') ||
        reqPath.startsWith('/assets/') ||
        reqPath.startsWith('/downloads/') ||
        /\.[a-z0-9]{1,8}$/i.test(reqPath)
      ) {
        res.status(404).end('Resource not found.');
        return;
      }
      if (!cachedIndexHtml) {
        res.status(404).send('Build output not found.');
        return;
      }
      const renderedHtml = renderSeoHtml(cachedIndexHtml, req.path, readDb());
      res.setHeader('Vary', 'Accept');
      res.type('text/html; charset=utf-8').send(renderedHtml);
    });
  } else {
    const vitePromise = import('vite')
      .then(({ createServer: createViteServer }) =>
        createViteServer({
          server: {
            middlewareMode: true,
            hmr: false,
            watch: null,
          },
          appType: 'spa',
        })
      );
    vitePromise.catch((err) => {
      console.error('[Vite initialization error]', err);
    });
    const devIndexPath = path.resolve(__dirname, 'index.html');

    app.use(async (req: Request, res: Response, next: NextFunction) => {
      try {
        const reqPath = req.path || '/';
        if (reqPath.startsWith('/assets/')) {
          const publicAssetPath = resolveConfinedFile(
            path.resolve(__dirname, 'public'),
            reqPath.slice(1)
          );
          if (!publicAssetPath) {
            res.status(404).end('Asset not found.');
            return;
          }
        }

        const vite = await vitePromise;
        const isPageNavigation =
          (req.method === 'GET' || req.method === 'HEAD') &&
          !reqPath.startsWith('/api/') &&
          !reqPath.startsWith('/assets/') &&
          !reqPath.startsWith('/downloads/') &&
          !reqPath.startsWith('/@') &&
          !reqPath.startsWith('/src/') &&
          !reqPath.startsWith('/node_modules/') &&
          !reqPath.startsWith('/.well-known/') &&
          !/\.[a-z0-9]{1,8}$/i.test(reqPath);

        if (isPageNavigation && fs.existsSync(devIndexPath)) {
          const baseTemplate = fs.readFileSync(devIndexPath, 'utf8');
          const ssrHtml = renderSeoHtml(baseTemplate, req.originalUrl, readDb());
          const transformedHtml = await vite.transformIndexHtml(req.originalUrl, ssrHtml);
          res.setHeader('Vary', 'Accept');
          res.status(200).type('text/html; charset=utf-8').end(transformedHtml);
          return;
        }

        vite.middlewares(req, res, next);
      } catch (err) {
        next(err);
      }
    });
  }

  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    console.error('[Server Error]', err instanceof Error ? err.message : err);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Internal server error.', code: 'INTERNAL_ERROR' });
    }
  });

  const isNumericPort = typeof PORT === 'number' || (typeof PORT === 'string' && /^\d+$/.test(PORT));
  if (isNumericPort) {
    const portNumber = Number(PORT);
    app.listen(portNumber, '0.0.0.0', () => {
      console.log(`AKYIN server listening on port ${portNumber}`);
    });
  } else {
    app.listen(PORT, () => {
      console.log(`AKYIN server listening on socket ${PORT}`);
    });
  }
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
