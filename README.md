# Falcon Pool Services — Website

Marketing site for Falcon Pool Services (pool cleaning & service, Rio Grande Valley, TX).
Next.js 15 (App Router) + Tailwind CSS v4, **static export** (`output: "export"`, trailing slashes).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export → out/
```

## Project layout

| Path | What it is |
|---|---|
| `data/business.ts` | **Single source of truth for business facts** (name, phone, cities, CTA labels). Anything marked `TODO-CONFIRM` is a placeholder — edit here, never hardcode facts in pages/components. |
| `data/services.ts`, `data/locations.ts` | The 8 launch services and 3 service locations (drive the dynamic routes via `generateStaticParams`). |
| `lib/seo.ts` | `pageMetadata()` — per-page title/description/canonical/OG helper. Pass the keyword title only; the brand suffix is appended (as an absolute title, so the layout template doesn't double it). |
| `app/` | All routes from the blueprint sitemap (`research/site-blueprint.md` §2). Pages still using `PagePlaceholder` get real content in Phases 3–5. |
| `research/` | Phase 1 deliverables: Poolwerx study, SEO playbook, site blueprint, RGV market scan. The blueprint §4 is the design canon. |

## Design system (blueprint §4)

**Tokens** live in `app/globals.css` (`@theme` — Tailwind v4 CSS-first; there is no `tailwind.config.js`):

- **Colors**: `falcon-navy`, `valley-blue`, `splash-aqua`, `pool-foam`, `sunset-orange`, `sunset-coral`, `sand-white`, `charcoal`, plus AA-derived `valley-deep` (link text) and `navy-deep` (hover surfaces). **Rule: orange is precious — CTAs and small accents only.**
- **Type**: Nunito (headings, `font-display`) + Nunito Sans (body), self-hosted via `next/font`; display scale `text-display-xl/lg/-/sm`.
- **Misc**: radii `rounded-pebble`/`rounded-wave`, navy-tinted `shadow-card`/`shadow-card-hover`, `--ease-water` easing, finite `animate-phone-pulse`. A global `prefers-reduced-motion` kill switch covers all animation.

**Shared components**:

- `components/ui/Button.tsx` — variants map 1:1 to the locked CTA vocabulary (`cta` in `data/business.ts`): `primary` (Request a Free Quote), `secondary` (Call …), `tertiary` (text link), `card` (Learn More). ≥44px touch targets; primary/secondary include the water-ripple press effect.
- `components/ui/Container.tsx`, `components/ui/Section.tsx` — layout primitives; Section background variants `white | foam | sand | navy` for alternating bands.
- `components/layout/Header.tsx` — sticky navy header, click-to-call CTA, mobile nav.
- `components/layout/Footer.tsx` — services/locations/company columns, service-area cities, sign-off line. Renders no address/email until confirmed in `data/business.ts`.
- `components/layout/MobileCallBar.tsx` — fixed bottom call bar (<1024px, blueprint §4.7), appears after 300px scroll.
- `components/ui/icons.tsx` — single-weight rounded line icons (stroke = `currentColor`).

**Pool-gimmick decor** (`components/decor/` — all `aria-hidden` except the 404 falcon, CSS-only motion):

- `WaveDivider` — `<WaveDivider crest="left" from="white" to="navy" />` joins two section bands; alternate `crest` down the page; `hero` for a deeper hero edge. Fixed height (no CLS).
- `Bubbles` — `<Bubbles placement="top-right" />` inside a `relative overflow-hidden` parent; slow float loop.
- `DropletStep` — numbered water-droplet badge for the 3-step module: `<DropletStep number={1} />`.
- `DiveArc` — falcon dive-arc line accent for under-H2 use (`currentColor`).
- `FalconEmptyPool` — 404 mascot illustration. The illustrated falcon may appear in **max 3 places sitewide** (404, form success, blog empty state).
- CSS utilities in `globals.css`: `ripple` (press effect), `card-sheen` (4px lift + aqua sweep on hover — for Phase 3 service cards).

## Rules for later phases

1. Business facts come from `data/*.ts` only. `TODO-CONFIRM` items (email, addresses, hours, pricing, guarantee terms, Spanish staffing) stay placeholders until the CTO confirms — never invent them, and ship nothing gated on an unconfirmed fact (e.g. no "se habla español" while `seHablaEspanol` is `false`).
2. Button copy = the 4 locked CTA labels in `data/business.ts` (`cta`). No new verbs.
3. Every page exports metadata via `pageMetadata()` with a trailing-slash `path`.
4. URL rules (SEO playbook §2): lowercase hyphenated slugs, trailing slashes, max depth 3.
