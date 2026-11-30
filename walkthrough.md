# Security Summary

**Audit Scope**: Full-stack application (`server.ts`, `server/`, `src/`, `apps-script/`, `public/`, `package.json`, `bun.lock`)  
**Issues Resolved**: 5 (Current Audit) · 6 (Prior Hardening — Retained & Verified)  
**Dependency Audit**: 0 vulnerabilities found across 481 installed packages (`bun audit`)

### Issues Resolved (Current Audit)

| Area | File | Line | What Was Happening | Impact | Status | How It Was Fixed |
|---|---|---|---|---|---|---|
| Vulnerable Unused Dependency Tree | `package.json`, `bun.lock` | `package.json:35` | `react-pdf-viewer@^0.1.0` was listed in `dependencies` despite never being imported anywhere (PDF rendering uses `pdfjs-dist@^6.5.438`). Its legacy transitive dependency chain introduced 62 known package advisories (including critical `eventsource@0.1.6` and high `pdfjs-dist@2.16.105`, `node-forge@0.10.0`, `webpack-dev-server@2.11.5`, and `webpack-dev-middleware@1.12.2`). | Critical / High | Fixed | Removed unused `react-pdf-viewer` from `package.json`, regenerated `bun.lock`, and verified `bun audit` passes with 0 vulnerabilities across 481 packages. |
| Unsanitized External Links & Missing Insights Endpoint | `src/components/RealtyMarketInsightsWidget.tsx`, `src/components/AutomotiveMarketingTrends.tsx`, `src/components/liquid-glass/index.tsx`, `server.ts` | `RealtyMarketInsightsWidget.tsx:23,121`, `AutomotiveMarketingTrends.tsx:567`, `liquid-glass/index.tsx:96,372`, `server.ts:839` | `RealtyMarketInsightsWidget` rendered API-returned `src.uri` links directly without URL protocol validation or `noopener` protection, lacked a request timeout and HTML fallback check, and called `/api/realty/market-insights` before a server route existed. Generic `GlassButton`, `FloatingGlassCTA`, and `AutomotiveMarketingTrends` link elements also accepted raw `href` strings. | Medium / High | Fixed | Sanitized all external URLs with `sanitizeHref` (blocking `javascript:`, `data:`, and `//` URLs), enforced `rel="noopener noreferrer"` on external new-tab links, added a 15-second abort timeout and HTML content-type check, and implemented `GET /api/realty/market-insights` with IP rate limiting, caching, and strict `http:`/`https:` source URL filtering. |
| Unconfined File Resolution & Unsafe Download Filenames | `server.ts` | `220–236`, `421–449`, `1148–1155` | `resolvePublicOrDistFile` and the development `/assets/` middleware called `path.resolve` without verifying the resolved path stayed inside `dist/` or `public/`. `/downloads/:filename` placed `path.basename` directly into the `Content-Disposition` header without character allowlisting. | Medium | Fixed | Added `resolveConfinedFile(baseDir, relPath)` enforcing strict `baseDir + path.sep` directory confinement and regular-file checks, applied it across public/dist/asset lookups, and restricted `/downloads/:filename` to `^[A-Za-z0-9._-]+$` (rejecting hidden files, `..`, and special header characters). |
| Missing Strict Validation on Notification & Blocked-Date Endpoints | `server/routes.ts` | `238–244`, `3944–4000`, `5056–5096` | `PUT /api/suite/notifications` read fields directly from `req.body` without a schema parser, and `POST /api/suite/blocked-dates`, `DELETE /api/suite/blocked-dates/:date`, and availability date checks accepted impossible calendar dates such as `2026-02-31` or `2026-99-99`. | Medium | Fixed | Added `isValidCalendarDate` to reject invalid calendar dates, enforced strict `z.object(...).safeParse` validation on `POST /api/suite/blocked-dates` and `PUT /api/suite/notifications`, and validated `:date` params cleanly. |
| Preview Admin Session Token Persistence in Browser Storage | `src/utils/AkyinApiClient.ts` | `51–63`, `478–591`, `924–977` | While live admin session tokens were held strictly in module memory, local preview mode still persisted `activeToken` and `activeTokenExpiresAt` inside `localStorage` (`akyin_preview_db_v1`). | Medium | Fixed | Removed `activeToken` and `activeTokenExpiresAt` from `PreviewStoreState` so preview session tokens stay strictly in `memoryAdminSession`, and scrubbed any legacy token fields automatically when loading existing browser storage. |

### Safeguards Verified

| Area | File | How It's Protected |
|---|---|---|
| API Keys & Gateway Secrets | `.env.example`, `server.ts`, `server/routes.ts` | `GEMINI_API_KEY`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, and SMTP credentials are read strictly on the server from `process.env`; `.gitignore` excludes `.env*` and zero client `VITE_*` secrets exist. |
| Server-Authoritative Payments | `server/routes.ts`, `src/data/paymentCatalog.ts` | Checkout amounts and currencies are resolved server-side from catalog/invoice records, and Razorpay checkout & webhook signatures are verified with HMAC-SHA256 and `crypto.timingSafeEqual`. |
| Authentication, Password Hashing & RBAC | `server/auth.ts`, `server/routes.ts` | Admin/staff passwords use `scrypt` with random salts and `timingSafeEqual`; sessions are hashed with SHA-256 and expire automatically; all `/api/suite/*` routes enforce `requireAuth`, role checks, and permission checks (`401`/`403`). |
| Cross-Site Scripting & Open Redirects | `src/utils/security.ts`, `src/` | Zero `dangerouslySetInnerHTML`, `innerHTML`, `outerHTML`, `eval(`, `new Function`, or `document.write` sinks exist in `src/`; external links pass through `sanitizeHref` / `resolveSafeHref`. |
| Spreadsheet Formula Injection | `apps-script/Code.gs`, `server/routes.ts`, `src/components/admin/AdminEnquiriesPanel.tsx` | All CSV exports and Google Sheets writes neutralize leading `=`, `+`, `-`, `@`, `\t`, and `\r` characters via `sanitizeCsvCell`. |
| HTTP Hardening & Dotfile Protection | `server.ts`, `public/.htaccess` | `x-powered-by` is disabled, static serving uses `dotfiles: 'ignore'`, JSON payloads are capped (`128kb` / `256kb` raw webhook), invalid JSON returns structured `400 INVALID_JSON`, and baseline security headers preserve AI Studio iframe compatibility. |

---

## PoC Verification

### 1. Eliminating 62 Vulnerable Transitive Packages (`bun audit`)

#### Summary
| Field | Value |
|---|---|
| Issue Type | Outdated Unused Dependency Tree |
| Impact | Critical / High |
| Affected File | `package.json:35`, `bun.lock` |
| Test Scenario | Running `bun audit` before and after removing the unused `react-pdf-viewer@^0.1.0` dependency. |

#### How It Was Fixed
Removed unused `"react-pdf-viewer": "^0.1.0"` from `package.json` and refreshed `bun.lock` via `bun install`. Active PDF previews continue using `pdfjs-dist@^6.5.438` directly.

#### Step-by-Step Trace
| Step | What Happens | Outcome |
|---|---|---|
| 1 | `bun audit` scanned the previous lockfile with `react-pdf-viewer@0.1.0`. | Flagged 62 advisories (1 critical, 28 high, 24 moderate, 9 low). |
| 2 | Removed `react-pdf-viewer` from `package.json` and ran `bun install`. | Pruned legacy transitive chain while keeping `pdfjs-dist@^6.5.438` intact. |
| 3 | Re-ran `bun audit` against updated lockfile and node_modules. | **0 vulnerabilities found (checked 481 packages)** |

#### Conclusion
**Fix Verified** — Dependency tree contains zero known vulnerabilities and all PDF components compile and render normally.

---

### 2. Directory Confinement & Download Filename Validation (`server.ts`)

#### Summary
| Field | Value |
|---|---|
| Issue Type | Unconfined File Lookup & Header Filename Validation |
| Impact | Medium |
| Affected File | `server.ts:220–236`, `server.ts:421–449`, `server.ts:1148–1155` |
| Test Scenario | Sending live HTTP requests to the production build (`server.js`): `GET /downloads/..%2F..%2Fpackage.json`, `GET /downloads/.htaccess`, and `GET /downloads/AKYIN_All_Businesses_Presentation_Updated.pdf`. |

#### How It Was Fixed
Added `resolveConfinedFile(baseDir, relPath)` verifying `candidate.startsWith(rootDir + path.sep)` and `statSync(candidate).isFile()`, and enforced `^[A-Za-z0-9._-]+$` (rejecting dotfiles and `..`) in `/downloads/:filename`.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | `GET /downloads/..%2F..%2Fpackage.json` hits `/downloads/:filename` (`server.ts:421`). | Fails `^[A-Za-z0-9._-]+$` and `..` check -> returns HTTP `404 {"error":"Download file not found.","code":"DOWNLOAD_NOT_FOUND"}`. |
| 2 | `GET /downloads/.htaccess` hits `/downloads/:filename`. | Fails `!rawFilename.startsWith('.')` check -> returns HTTP `404 DOWNLOAD_NOT_FOUND`. |
| 3 | `GET /downloads/AKYIN_All_Businesses_Presentation_Updated.pdf` matches allowlist and `DOWNLOAD_PDF_ALIASES` via `resolveConfinedFile`. | Returns HTTP `200`, `Content-Type: application/pdf`, `Content-Disposition: inline; filename="AKYIN_All_Businesses_Presentation_Updated.pdf"`. |

#### Conclusion
**Fix Verified** — Verified via live production server requests that invalid/dotfile/traversal paths are rejected while legitimate PDF downloads succeed.

---

### 3. Input Validation, Date Integrity & Access Checks (`server/routes.ts`, `server.ts`)

#### Summary
| Field | Value |
|---|---|
| Issue Type | Missing Schema / Calendar Date Validation & Missing Market Insights Route |
| Impact | Medium |
| Affected File | `server/routes.ts:238–244, 3944–4000, 5056–5096`, `server.ts:839–910` |
| Test Scenario | Live HTTP requests to `/api/public/availability?date=2026-02-31`, `/api/realty/market-insights`, unauthenticated `POST /api/suite/blocked-dates`, and unauthenticated `PUT /api/suite/notifications`. |

#### How It Was Fixed
Enforced `isValidCalendarDate` on availability and blocked-date routes, wrapped `POST /api/suite/blocked-dates` and `PUT /api/suite/notifications` in strict Zod `.safeParse` schemas, and implemented `/api/realty/market-insights` with rate limiting and strict `http:`/`https:` URL filtering on grounding sources.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | `GET /api/public/availability?date=2026-02-31` hits `computeDateAvailability` (`server/routes.ts:245`). | `isValidCalendarDate('2026-02-31')` detects February does not have 31 days -> returns `{ blocked: true, reason: "Please choose a valid date (YYYY-MM-DD)." }`. |
| 2 | Unauthenticated `POST /api/suite/blocked-dates` and `PUT /api/suite/notifications` hit `requireAuth`. | Both return HTTP `401 AUTH_REQUIRED` before reaching Zod body validation or database mutations. |
| 3 | `GET /api/realty/market-insights` runs with no `GEMINI_API_KEY` configured in test environment. | Returns clean JSON HTTP `503 {"ok":false,"code":"API_KEY_MISSING",...}` without HTML fallbacks or upstream key leakage. |

#### Conclusion
**Fix Verified** — Verified via live server tests, `11/11` passing automated test suites (`tests/suite.test.ts`), `compile_applet`, and `lint_applet` (`tsc --noEmit`).
