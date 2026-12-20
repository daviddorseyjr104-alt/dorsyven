# Dorsyven Industries — website

Corporate website for **Dorsyven Industries** (public brand **DORSYVEN**), an early-stage advisory and technology-procurement company for industrial robotics and life sciences automation, based in Southern California.

- Multi-page site in Next.js 16 (App Router) + React 19 + TypeScript
- Signature WebGL experience, *The Architecture of Progress*: a robotic arm assembles, transfers a microplate to a lab deck, and a molecular structure forms, all driven by native scroll
- Functional automation ROI calculator, six-step project intake, partnership and contact forms
- Server-side validation, spam protection and rate limiting; delivery by email (FormSubmit, or Resend with a receipt to the sender), Odoo CRM, a signed webhook or local file storage
- WCAG 2.2 AA-oriented build, with automated axe checks on every route

See [docs/PRODUCTION-READINESS.md](docs/PRODUCTION-READINESS.md) for test results, measured performance and what remains before launch.

---

## Quick start

Requires **Node.js ≥ 20.9** (developed on Node 24 LTS).

```bash
npm install
cp .env.example .env.local   # development defaults: file adapter on
npm run dev                  # http://localhost:3000
```

On this machine Node is installed in `~/.local/node`. If `node` is not found, run `export PATH=~/.local/node/bin:$PATH` first.

### Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Development server (Turbopack) |
| `npm run build` / `npm start` | Production build / server |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run test:unit` | ROI maths unit tests (Node's built-in test runner) |
| `npm run test:e2e` | Playwright: routes, links, SEO, security headers, axe accessibility, forms, API abuse cases, ROI, WebGL fallback, reduced motion, mobile navigation |
| `npm test` | Unit + e2e |
| `npm run brand:build` | Regenerates SVG logo files in `public/brand/` and `src/app/icon.svg` from `src/lib/brand/glyphs.ts` |

The first e2e run needs a browser: `npx playwright install chromium`. The e2e suite builds the site and serves it on port 3200 with the file adapter writing to `.data/test/`.

---

## Environment variables

All variables are listed in [.env.example](.env.example). None is exposed to the browser except `NEXT_PUBLIC_SITE_URL`.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical origin for canonical URLs, sitemap and Open Graph. **Required in production.** |
| `LEAD_ADAPTERS` | Comma list: `file`, `webhook`, `odoo`, `formsubmit`, `email`. Development defaults to `file`. **Production has no default.** |
| `LEADS_FILE_DIR` | Directory for `inquiries.ndjson` (file adapter) |
| `LEADS_WEBHOOK_URL`, `LEADS_WEBHOOK_SECRET` | Webhook adapter; body signed as `X-Dorsyven-Signature: sha256=<hex HMAC>` |
| `FORMSUBMIT_TO` | FormSubmit adapter: your inbox address, or the random string FormSubmit sends after activation. See below. |
| `RESEND_API_KEY`, `LEADS_EMAIL_TO`, `LEADS_EMAIL_FROM`, `LEADS_EMAIL_REPLY_TO`, `LEADS_EMAIL_CONFIRMATION` | Email adapter (Resend). See below. |
| `ODOO_URL`, `ODOO_DB`, `ODOO_USERNAME`, `ODOO_API_KEY`, `ODOO_API_MODE` | Odoo CRM adapter (`jsonrpc` default, or `json2` for Odoo 19+) |
| `RATE_LIMIT_MAX`, `RATE_LIMIT_WINDOW_SECONDS` | Per-IP submission limit (default 5 per 600 s) |

### How submissions behave

`POST /api/inquiry` checks, in order: same origin, JSON content type, rate limit, size limit (24 KB), Zod schema, honeypot, minimum and maximum fill time. It then delivers the inquiry to every configured adapter.

- **201** plus a reference ID only if at least one adapter stored it. The form shows success only in this case.
- **503 `not_configured`** if no adapter is configured. The form says the inquiry was **not sent**.
- **502 `delivery_failed`** if every configured adapter failed.
- **422** with field errors, **429** when rate-limited, **400/403/413/415** for rejected requests.

In development with only the file adapter, the forms show a "Development mode" notice saying submissions are saved locally and no CRM is connected.

### Email via FormSubmit (free, no account)

With `LEAD_ADAPTERS=formsubmit` and `FORMSUBMIT_TO=you@example.com`, the server sends each validated inquiry to FormSubmit, which emails it to you as a table with the reference in the subject. Reply-to is set to the sender.

Setup:
1. Set the two variables in `.env.local` and restart the server.
2. Submit any form once. FormSubmit emails you an **Activate Form** link. Until you click it, FormSubmit holds submissions rather than forwarding them.
3. Click the link. The held submissions and every later one arrive in your inbox. Activate before launch so nothing sits waiting. If FormSubmit ever answers with an error, the site tells the visitor their message was **not sent**.
4. FormSubmit then also emails you a random string. Put it in `FORMSUBMIT_TO` in place of your address.

Limits, from FormSubmit's documentation:
- Its auto-reply to the visitor doesn't work for AJAX submissions, so there is **no confirmation email**. The visitor sees their reference number on screen. For a confirmation email, use Resend (below).
- FormSubmit keeps submissions for 30 days. Name it in the privacy policy.
- Its response format is undocumented, so only an explicit `success: true` counts as delivered.
- Activation is tied to the address. Changing the address means activating again.

### Email (Resend)

With `LEAD_ADAPTERS=email` every inquiry is emailed to `LEADS_EMAIL_TO`, with all fields HTML-escaped and reply-to set to the sender, so you answer with one click. The inquiry counts as delivered only if Resend accepts that email; otherwise the visitor is told it was not sent. The sender then gets a short receipt with their reference number. The receipt repeats nothing they typed except a cleaned first name, so the public form can't be used to send other content to strangers. A failed receipt is logged and does not fail the inquiry.

Setup:
1. Create a Resend account and an API key with "sending access" only. Put it in `.env.local` (or your host's secret settings), never in code or chat.
2. In Resend, add and verify your domain (SPF and DKIM DNS records). Set `LEADS_EMAIL_FROM="Dorsyven Industries <hello@your-domain.com>"`.
3. Before the domain is verified, Resend only delivers to your own sign-up address: use `LEADS_EMAIL_FROM="Dorsyven <onboarding@resend.dev>"`, `LEADS_EMAIL_TO=<that address>` and `LEADS_EMAIL_CONFIRMATION=false`.
4. Combine with a store if you want a second copy: `LEAD_ADAPTERS=odoo,email` or `webhook,email`.

Free plan limits at the time of writing: 3,000 emails a month, 100 a day. Each inquiry uses two. The e2e tests run against a local mock (`tests/mocks/delivery-mock.mjs`).

### Odoo

The adapter creates a `crm.lead` with the contact, company, job title and phone fields, plus an HTML-escaped description holding all inquiry details. Use a dedicated integration user restricted to creating leads, with an **API key**, not a password. Odoo has announced that its XML-RPC/JSON-RPC external API is deprecated from Odoo 19. For Odoo 19+, set `ODOO_API_MODE=json2` and **verify the request format against your instance** before going live.

### Webhook signature verification (receiver side)

```js
const expected = "sha256=" + crypto.createHmac("sha256", SECRET).update(rawBody).digest("hex");
crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(req.headers["x-dorsyven-signature"]));
```

---

## Project structure

```
src/
  app/                    Routes (App Router). Each page.tsx is a server component.
    api/inquiry/route.ts  Lead intake endpoint
    sitemap.ts robots.ts opengraph-image.tsx icon.svg
  config/site.ts          Brand config, navigation, footer. The only place for contact or social links.
  content/                Business content: core.ts (process, applications, markets, solutions, FAQs), insights.ts (articles)
  components/
    brand/                Monogram + wordmark (React SVG)
    layout/               Header (accessible mega menu, mobile nav), Footer
    ui/                   Buttons, icons, Reveal motion, page blocks, legal layout
    three/                progressScene.ts (Three.js engine) + SceneCanvas.tsx (lazy loader, fallbacks, pause)
    diagrams/             Process loop, application explorer + schematics, decision network, illustrations, lab workflow
    roi/                  ROI calculator UI
    forms/                Field primitives, project intake, partnership and contact forms
    sections/             Shared page sections (industry portals, partner types)
  lib/
    roi.ts                ROI formulas (unit tested)
    validation/inquiry.ts Zod schemas shared by browser and server
    leads/                Adapter interface + file, webhook, Odoo, FormSubmit and Resend adapters
    rate-limit.ts seo/ brand/
public/brand/             Generated SVG logo files
tests/unit, tests/e2e     Node test runner + Playwright
docs/                     Production readiness, asset licences, brand guide
```

### Editing content

- **Copy for applications, solutions, FAQs and markets:** `src/content/core.ts`.
- **Articles:** `src/content/insights.ts`. Leave out dates and authors until they are real.
- **Navigation:** `src/config/site.ts`.
- **Social links:** add to `site.social` only once the accounts are verified. They then appear in the footer and the Organization JSON-LD automatically.

### Adding future capabilities

The information architecture already has places for growth:

- **New service:** add an entry to `solutions` in `src/content/core.ts`. Its page, sitemap entry and Service JSON-LD are generated.
- **New market** (e.g. advanced manufacturing): add to `markets` and `applications`, then add a route under `app/industries/`.
- **Products or software:** add a top-level nav group in `site.ts` and a route. The visual system needs no change.

---

## Technical decisions

- **Plain Three.js rather than React Three Fiber/Drei.** The scene is one imperative engine (`progressScene.ts`), a pure function of scroll progress. Writing it directly avoids two dependencies and a reconciler, keeps the 3D chunk separate and lazy, and makes pause and offscreen control explicit.
- **No GSAP or Motion.** Scroll progress comes from one passive listener and rAF; reveal effects are CSS transitions triggered by an IntersectionObserver. Native scrolling is never hijacked.
- **No React Hook Form.** The forms are small; Zod schemas are shared by client and server so validation messages match.
- **Custom CSS design system** (`src/app/globals.css`) instead of Tailwind: one file of tokens and components with a deliberate visual language (hairline grids, registration marks, mono annotations).
- **WebGL loading policy:** the scene loads after the page `load` event and idle time, renders at a DPR of 1.75 or less (1.25 on low tier), adapts quality if early frames are slow, pauses offscreen and in background tabs, has a user Pause control, and falls back to an SVG drawing without WebGL. On phones, low-memory devices and Save-Data connections the static drawing is shown by default, with a "Load 3D visualization" button.

---

## Deployment

No deployment, domain or paid service has been set up. Options:

1. **Vercel or another Next.js host.** Set the environment variables, and `LEAD_ADAPTERS=formsubmit`, `email`, `odoo` and/or `webhook`. **Do not use the file adapter on serverless hosts**: their file system is ephemeral.
2. **Node server or container.** `npm ci && npm run build && npm start` behind a TLS-terminating reverse proxy that sets `X-Forwarded-For`. The file adapter is usable here but should not be the only store.

Before launch, work through the checklist in [docs/PRODUCTION-READINESS.md](docs/PRODUCTION-READINESS.md).

---

Asset and font licensing: [docs/ASSET-LICENSES.md](docs/ASSET-LICENSES.md) · Brand system: [docs/BRAND.md](docs/BRAND.md)
