# QA Report — Falcon Pool Services Website
**Phase 6 (QA, Polish & Final Review) · Lead: Tomás · 2026-06-10**
**Status: READY FOR CTO SIGN-OFF** — with the launch-blocking TODO-CONFIRM list in §6 and hosting requirements in §7.

---

## 1. Build & route inventory

`npm run build` (Next 15 static export) passes cleanly: **34 static pages**, zero errors, zero warnings. First Load JS 103–109 kB per route.

27 HTML routes verified (all render, all crawled, **zero broken internal links** — wget full-site spider + squirrelscan crawl):

- `/` · `/about/` · `/contact/` · `/guarantee/` · `/privacy-policy/` · `/thank-you/` · 404
- `/services/` + 8 service pages (pool-cleaning, one-time-pool-cleaning, green-pool-cleanup, pool-equipment-repair, pool-pump-filter-service, leak-detection, pool-inspections, commercial-pool-service)
- `/locations/` + mcallen / edinburg / mission
- `/blog/` + 6 posts across 5 categories
- `sitemap.xml` (index) + sitemap-pages / sitemap-locations / sitemap-blog + `robots.txt`

## 2. SEO playbook compliance (research/seo-playbook.md)

| Playbook item | Status |
|---|---|
| §1.1 robots.txt: allow all, disallow /thank-you/, one sitemap declaration | ✅ |
| §1.2/§2 sitemap index split by type (pages/locations/blog), thank-you excluded | ✅ |
| §2 three-silo URLs, lowercase-hyphenated, trailing slash, no /texas/ layer | ✅ |
| §3 title formula (front-loaded keywords + geo + brand suffix) | ✅ (see note A) |
| §3 meta descriptions 150–160 w/ phone or CTA | ✅ (homepage trimmed to 158; privacy + one-time-cleaning extended this phase) |
| §3 title/H1 divergence; exactly one H1/page | ✅ |
| §5 JSON-LD: Organization (home), HomeAndConstructionBusiness ×3, Service ×8, BreadcrumbList sitewide, FAQPage where rendered, BlogPosting ×6 | ✅ (see note B) |
| §6 internal linking: service→3 related+3 cities; city→services+siblings; blog→≥2 services+≥1 location; curated footer; breadcrumbs | ✅ verified per template |
| §9 canonical: self-referencing absolute canonicals on every page | ✅ |
| §9 OG + Twitter cards on all templates | ✅ — sitewide og:image **added this phase** (branded 1200×630 card, build-time generated) |
| §9 fonts: 2 families, self-hosted via next/font, display:swap | ✅ |
| §9 mobile: viewport meta, ≥44px touch targets, sticky tel: call bar | ✅ |
| §9 noindex thank-you | ✅ (robots disallow + excluded from sitemaps) |

**Note A — title lengths:** template titles run 64–74 chars vs the playbook's "≤60 where possible". The playbook's own §3 examples are 70+ chars (the Poolwerx SERP-verified pattern); Google truncates by pixel width and keeps the front-loaded keywords. Accepted as-is; shortening would cut city names.
**Note B — schema gaps, by design:** BlogPosting lacks `image` and `publisher.logo`; Organization lacks `logo`/`sameAs`; LocalBusiness lacks street address/geo/hours/priceRange. All are honest TODO-CONFIRM omissions under the Placeholder Policy (no invented facts). `publisher.name` was fixed this phase (inlined Organization node).

## 3. Verification evidence (qa-evidence/)

- **Visual/responsive:** 58 full-page captures (27 routes × 2 viewports) + scripted checks — no horizontal overflow at 390px, no broken images, no console errors, no failed requests on any route. Details: `qa-evidence/visual-audit.md`.
- **Accessibility:** axe-core WCAG 2.1 A/AA — **zero violations** on all 8 templates at both viewports after fixes. Details: `qa-evidence/a11y-audit.md`.
- **Site audit (squirrelscan, 25 pages):** 52 → **63** overall; Accessibility 92→**99**, Core SEO 82→**86**, failed checks 107→**57**. Remaining deductions are local-server artifacts (no HTTPS/HTTP2/compression/cache headers on `python -m http.server`) that resolve on real hosting — see §7.
- **Click-to-call:** `tel:+19566775087` present on **every** exported page (header, footer, mobile bar); phone visible in header+footer on all 58 captures.
- **Leaflet map:** verified live — 15 OSM tiles, 3 brand pins, popups, no console errors (`locations-map-scrolled.png`). "Stuck loading" in full-page screenshots is a capture artifact (lazy-init by IntersectionObserver), not a bug.

## 4. Fact & branding integrity (verified by grep over all exported HTML)

- **No invented business facts:** zero street addresses, zero emails, zero business hours anywhere in rendered output. Only confirmed facts appear: name, 956-677-5087, McAllen/Edinburg/Mission, RGV service area.
- **No Poolwerx leakage:** zero occurrences of "Poolwerx" or "Healthy Pool People" in rendered HTML (source-code comments referencing the research are fine — they don't render).
- All placeholders centralized in `data/business.ts` per the Placeholder Policy.

## 5. Issues found & fixed this phase

1. `/privacy-policy/` was still a visible Phase-3 placeholder page → replaced with a standard small-business policy (TODO-CONFIRM legal review).
2. `aria-controls="mobile-nav"` pointed at a non-existent element when the menu was closed → panel now always in DOM, toggled via `hidden`.
3. Mobile call bar aria-hidden/tabindex juggling → replaced with `inert`.
4. Contrast failures (AA): "Most popular" badge white-on-coral 3.26:1 → navy; `text-charcoal/60` on white 3.85:1 → `/70` (≈5.0:1) in 4 components.
5. No favicon → `app/icon.svg` (droplet mark, brand colors).
6. No og:image / twitter:image (card declared `summary_large_image` with no image) → build-time branded 1200×630 card (`app/opengraph-image.tsx`; `force-static` fix credited to the CTO's commit).
7. BlogPosting `publisher` was an unresolvable `@id` reference on post pages → inlined name/url.
8. Homepage meta description 161 chars → 158.

## 6. Open TODO-CONFIRM items for the owner (launch-blocking in bold)

1. **Domain.** The placeholder `falconpoolservices.com` is used in canonicals/sitemaps/JSON-LD — and **that domain is currently a live WordPress site** (our crawler pulled its real sitemap: /hello-world, /sample-page). Confirm ownership/replacement before launch; the value lives in one place: `data/business.ts → domain`.
2. **Privacy policy legal review** (content shipped this phase is a standard template).
3. **Guarantee terms** ("Falcon Clear-Water Guarantee" — name final, terms need sign-off).
4. **Contact form endpoint** (`formEndpoint: null` → form currently falls back to click-to-call; wire Formspree or similar).
5. "Free quote" qualifier, same-day-callback promise, hours, email, street addresses (or service-area designation), Spanish staffing ("se habla español" flag), plan pricing, real photos (green-to-clean before/afters), logo asset, named blog author, GBP strategy (§7 of playbook).

## 7. Hosting requirements (deployment is out of scope, but these are facts the deployer needs)

- Serve `out/` over **HTTPS** with HTTP/2, gzip/brotli, and cache headers (any static host: Netlify/Vercel/Cloudflare Pages does all of this by default) — this resolves every remaining "Security/Performance" audit deduction.
- Configure custom 404 → `out/404.html` (default on the hosts above).
- 301 the non-canonical host variant (www vs apex) once the domain is confirmed.
- Trailing-slash redirects must be preserved (default static-host behavior matches the export layout).

## 8. Out-of-scope observations (no action taken)
- Blog posts have no external authority links (audit suggestion; playbook doesn't require them) — editorial call.
- /contact/ (270 words) and /locations/ (259) sit just under the audit's 300-word heuristic — appropriate for their function.
- squirrelscan's "title too long" and "keyword density (pool 5.4%)" warnings conflict with the playbook templates / are natural for the vertical — documented, not "fixed".
