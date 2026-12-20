# Production-readiness report: Dorsyven Industries website

**Date:** 19 December 2026 · **Build:** Next.js 16.5.3, React 19.3, Three.js 0.187, Node 24 LTS

## Summary

The website is built, runs locally, and passes its automated checks: type checking, unit tests, and 108 Playwright tests covering every route on desktop and mobile. It is **not yet ready for public launch**. Launch needs these items:

- a production domain and `NEXT_PUBLIC_SITE_URL`;
- a configured lead destination (FormSubmit, Resend, Odoo and/or webhook);
- a shared rate-limit store if the site runs on more than one instance;
- legal review of the draft Privacy and Terms pages;
- testing in Safari and Firefox and on real phones.

## What was delivered

| Area | Status |
|---|---|
| Routes (16 required + 5 Insights articles + 404) | ✅ All render, with unique titles, descriptions and canonical URLs |
| Brand: wordmark, monogram, lockups, favicon, OG image | ✅ Original SVG geometry (see BRAND.md) |
| Homepage cinematic narrative (10 sections) | ✅ |
| Signature WebGL experience, *The Architecture of Progress* | ✅ Scroll-driven; reverses on scroll up; pointer-reactive lighting |
| Industry 3D heroes (industrial loop, laboratory loop) | ✅ |
| Interactive process loop, application explorer (12 schematics), decision network | ✅ |
| ROI calculator | ✅ Formulas unit-tested; validation, chart, table view, assumptions, disclaimer |
| Six-step project intake | ✅ Per-step validation, review and edit, prefill from links |
| Partnership and contact forms | ✅ |
| Backend: validation, honeypot, timing check, origin check, size limit, rate limit | ✅ |
| Lead delivery: FormSubmit, email (Resend), Odoo, signed webhook, file | ✅ Code complete. FormSubmit and Resend tested against local mocks, including FormSubmit errors (visitor told "not sent"). **Live FormSubmit confirmed working on 2026-12-19**: a test inquiry (ref 889A02AF) arrived in the owner's inbox with all fields after activation. Note: free FormSubmit emails include a FormSubmit sponsor ad. ⚠️ Resend, Odoo and webhook not tested against live services |
| SEO: metadata, canonical, OG/Twitter, sitemap, robots, JSON-LD (Organization, Service, BreadcrumbList, Article) | ✅ |
| Security headers (CSP, frame denial, nosniff, referrer, permissions, COOP, HSTS in prod) | ✅ |
| Docs: README, .env.example, licences, brand guide, this report | ✅ |

## Test results

| Suite | Result |
|---|---|
| `tsc --noEmit` | Pass |
| Unit tests (ROI maths, 5 tests) | 5 / 5 pass |
| Playwright e2e (desktop Chrome 1440×900 and Pixel 7 emulation) | **108 pass, 1 skipped by design** (mobile-only test in the desktop project) |

The e2e suite covers:

- every route renders with exactly one `<h1>`, has metadata and logs no console errors;
- titles are unique, and every internal link on every page resolves;
- sitemap, robots, OG image and 404 work, and security headers are present;
- **axe-core reports zero WCAG 2.0/2.1/2.2 A and AA violations on all 21 routes**, desktop and mobile;
- keyboard: skip link works, and the mega menu opens with Enter and closes with Escape, returning focus;
- the full intake submission persists to storage with a matching reference, and the partnership form persists;
- the API rejects invalid data (422), honeypot and too-fast submissions (400), cross-origin and non-JSON requests (403/415), and rate-limits (429);
- the ROI calculator gives correct results, flags invalid input and offers a table view;
- the application explorer, process loop and network respond to input;
- WebGL ready and pause states work, the no-WebGL fallback works, reduced motion is honoured, and mobile navigation works.

I also checked by hand that a production server with **no** lead adapter returns `503 not_configured`, and that the form then says the inquiry was **not sent**.

## Performance (measured, production build, local server)

Lighthouse 12. All 21 routes audited in each mode.

| Mode | Perf | A11y | Best pr. | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Mobile, simulated throttling (the default in PageSpeed Insights and Chrome DevTools), behind a 40 ms-per-request latency proxy | **100 on all 21 routes** (a few needed a rerun; first runs ranged 96–99) | 100 | 100 | 100 | 1.4–1.9 s | 0 ms | 0 |
| Mobile, DevTools (real) throttling | 100 on 18 routes, 99 on `/`, `/about`, `/solutions` (FCP ≈ 1.6 s, right at the scoring edge) | 100 | 100 | 100 | 0.8–1.6 s | 0 ms | 0 |
| Desktop | **100 on all 21 routes** | 100 | 100 | 100 | ≤ 0.6 s | 0 ms | 0 |

How to read these numbers:

- **The homepage is the most variable page** (heaviest HTML, plus the 3D scene). After the design pass, repeated simulated-mobile runs gave 95–100; other pages hold steady at 100.
- **Lighthouse varies by 1–3 points between runs.** Scores at the 99/100 edge will flicker. Measure several times and look at the median.
- **Why a latency proxy for the simulated run.** Against bare `localhost`, every file arrives in ~0 ms, so the framework JavaScript has finished downloading before the first paint. Lighthouse's simulation then wrongly counts ~170 KB of JavaScript as blocking LCP and reports 2.4–2.7 s (scores 96–98). Adding a realistic 40 ms per request restores the real ordering. A deployed site behind a CDN behaves like the proxied run, but **confirm with PageSpeed Insights after deployment**; it was not possible to run it here.
- **Do not audit `npm run dev`.** Development builds are unminified and score far lower. Use `npm run build && npm start`.
- **These are lab values, not field data.** The site has no traffic yet. After launch, check Chrome UX Report or real-user monitoring for LCP, INP and CLS at the 75th percentile.
- **INP** cannot be measured in a lab. TBT is 0 ms and interactions are lightweight.

Fixes made while tuning:

- The page-level opacity transition and the JavaScript-gated hero reveal were removed; they delayed LCP.
- The WebGL scene loads only after page load and idle time, initialises in yielding steps with asynchronous shader compilation, and is opt-in on phones and constrained devices (homepage TBT 4,000 ms → 0 ms).
- All three fonts use `font-display: optional`. Display fonts: real-throttled LCP 2.7 s → 1.6 s. Geist Mono was on `swap`, and its late swap re-wrapped labels and caused CLS 0.107 on `/industries/industrial-robotics` and 0.065 on `/start-project` under slow 4G; now 0. Trade-off: a first visit on a slow connection may show the metric-matched fallback fonts.
- Geist Mono loads only weight 400 (10.8 KB instead of the 24 KB variable font).
- Microplate drawings use tiled SVG patterns instead of one `<circle>` per well, and computed SVG coordinates are rounded to 2 dp. Homepage HTML: 38 KB → 28.6 KB gzipped; Life Sciences 30 KB → 24 KB. React sends server-rendered SVG twice (markup and RSC payload), so inline-SVG size matters double.
- `experimental.inlineCss` was **tried and rejected**. It removes a stylesheet round trip, but Next.js also embeds the CSS in the RSC payload, which roughly tripled small pages' HTML (`/about` 11 KB → 40 KB) and lowered the simulated score.
- Zod runs in jitless mode, removing a CSP report.
- Generic "Learn more" links now carry visually hidden context (SEO link-text audit), and the industry portals use `<h2>` on `/industries` (heading-order audit).

## Accessibility

Axe finds no automated violations. Built in:

- semantic landmarks, a skip link, and one `<h1>` per page;
- a disclosure-pattern mega menu with Escape and outside-click handling;
- ARIA tabs in the application explorer;
- forms with programmatic labels, hints, inline errors, a focused error summary and live status;
- visible focus styles, colour contrast checked by axe, and reduced-motion support;
- decorative canvases are `aria-hidden` with text alternatives;
- decorative loops stop within 5 s, and the 3D scene has a Pause control;
- static SVG alternatives replace WebGL wherever it is unavailable.

**Not yet done:** manual screen-reader testing (VoiceOver, NVDA) and testing with real users. Automated tools find only part of WCAG issues.

## Design research

These reference sites were reviewed as extracted page text: Figure, Automata, ATS Automation, Linear, Stripe, Danaher and Lusion. **Anduril and Palantir served script-only pages, howtorobot.com returned HTTP 403, and Apple, SpaceX, NVIDIA, Awwwards, Active Theory, Siemens, Honeywell, Thermo Fisher and ATS Life Sciences were not fetched.** Typography and colour could not be judged from text extraction. The principles applied were:

- short hero headlines with one primary CTA;
- workflow-numbered storytelling;
- routing by segment and application at the form;
- action-specific CTAs.

The credibility patterns those sites rely on (customer quotes, metrics, certification badges) were deliberately **not** imitated, because Dorsyven does not yet have them and must not fabricate them.

## Truthfulness review

- No customers, projects, testimonials, partner logos, certifications, revenue, employees or facilities are claimed.
- Services are described as "we help evaluate", "we facilitate sourcing" and "through qualified technical partners".
- Every 3D scene and conceptual graphic is labelled *Illustrative*. Future capabilities are labelled as ambitions.
- The Technology page states that no proprietary software platform exists.
- Articles have no invented authors, dates or statistics, and their references point to real standards bodies.
- No address, phone number, email or social account is published. `site.social` is empty.

## Outstanding integrations and limitations

| # | Item | Impact | Action |
|---|---|---|---|
| 1 | **Lead destination set only in local `.env.local`** (FormSubmit, activated) | On the live host, forms return "not sent" until the same variables are set there | On the host, set `LEAD_ADAPTERS=formsubmit` and `FORMSUBMIT_TO` (preferably FormSubmit's random string), then submit once from the live site and confirm it arrives |
| 2 | Odoo adapter untested against a real instance; `json2` mode written from documentation | Possible field or format mismatch | Test against staging Odoo; confirm the version and API mode |
| 3 | FormSubmit and Resend untested against the live services; FormSubmit's response format is undocumented | Possible delivery issue; FormSubmit sends no visitor confirmation | Submit each form once after activation and check the inbox (and spam folder) |
| 4 | Rate limiter is in-memory, per instance | Weaker on serverless or multi-instance hosting | Replace with Redis/Upstash; trust `X-Forwarded-For` only from your proxy or platform |
| 5 | CSP needs `'unsafe-inline'` for scripts | Weaker XSS defence-in-depth | Add nonce-based CSP via middleware (this makes pages dynamic) |
| 6 | No CAPTCHA | Honeypot and timing stop simple bots only | Add Cloudflare Turnstile or similar if spam appears; update the CSP and privacy notice |
| 7 | Privacy and Terms are **drafts** with marked gaps | Legal exposure | Counsel review: providers, retention, applicable laws (e.g. CCPA/CPRA), liability, governing law |
| 8 | `NEXT_PUBLIC_SITE_URL` and domain not set | Canonical URLs and sitemap point at localhost | Register the domain (needs your authorisation) and set the variable |
| 9 | Tested in Chromium only (headless; WebGL through SwiftShader) | Unverified in Safari, Firefox and on real GPUs or phones | Run Playwright WebKit/Firefox projects and test on physical iOS and Android devices |
| 10 | No analytics | No conversion data | If added, choose a privacy-respecting tool and update the privacy notice and CSP |
| 11 | No licensed photography | Life sciences page uses procedural 3D and illustration only | Optional: commission or license photography and record it in ASSET-LICENSES.md |
| 12 | Founder biography, verified socials and company contact email absent | Thinner About and footer | Add once the information is verified |
| 13 | Insights articles have no publication dates | Intended until published | Add real dates at publication; consider named authors |

## Launch checklist

- [ ] Domain registered; `NEXT_PUBLIC_SITE_URL` set
- [ ] `LEAD_ADAPTERS` set for production; live test submission received in the CRM
- [ ] Shared rate-limit store or a platform WAF in place
- [ ] Privacy and Terms reviewed by counsel; draft banners removed
- [ ] Safari, Firefox, iOS and Android checked; WebGL scenes checked on real GPUs
- [ ] `npm test` passes on the release commit
- [ ] Search Console set up and sitemap submitted
- [ ] Field Core Web Vitals monitored after launch
