# Accessibility Audit — Falcon Pool Services
**Date:** 2026-06-10 · **Standard:** WCAG 2.1 A/AA · **Tooling:** axe-core via @axe-core/playwright (Chromium), 390px and 1440px viewports, plus manual ARIA/source review.

## Templates scanned
Homepage, service page (/services/pool-cleaning/), city page (/locations/mcallen/), blog post (/blog/water-quality/rgv-hard-water-pool-guide/), contact, locations index (Leaflet map), blog index, privacy policy.

## Findings & resolutions

| # | Issue | WCAG | Severity | Resolution |
|---|---|---|---|---|
| 1 | `aria-controls="mobile-nav"` referenced an element that only existed while the menu was open | 4.1.2 | major | **Fixed** — panel now always in the DOM, toggled with `hidden` (components/layout/MobileNav.tsx) |
| 2 | Mobile call bar: focusable links inside `aria-hidden` container (mitigated by tabindex=-1, but fragile and flagged by tooling) | 4.1.2 | minor | **Fixed** — replaced aria-hidden + per-link tabindex with `inert` (components/layout/MobileCallBar.tsx) |
| 3 | "Most popular" badge: white on coral #f25c54 = 3.26:1 at 12px bold | 1.4.3 | major | **Fixed** — badge background now falcon-navy (≈12.6:1); card keeps its coral outline (components/sections/Plans.tsx) |
| 4 | `text-charcoal/60` body text on white = 3.85:1 (plan "Everything in…, plus:" lines, contact "Fastest way to reach us" label, blog card dates) | 1.4.3 | major | **Fixed** — bumped to `text-charcoal/70` (≈5.0:1) in Plans.tsx, contact/page.tsx, PostCard.tsx, FeaturedPostCard.tsx |

## Post-fix verification (axe, wcag2a + wcag2aa tags)
```
home @390: PASS        home @1440: PASS
services @390: PASS    services @1440: PASS
contact @390: PASS     contact @1440: PASS
privacy @390: PASS     privacy @1440: PASS
blog @390: PASS        blog @1440: PASS
city-mcallen: PASS (both)   blog-post: PASS (both)   locations-map: PASS (both)
```
**Zero WCAG A/AA violations remain** on any scanned template at either viewport.

## Manual checks (pass)
- Landmarks: one `<main>`, labeled header/footer/nav; one h1 per page; no skipped heading levels (per scan + source review).
- Decorative SVGs (waves, bubbles, dive arc, falcon) all `aria-hidden`; map region has an aria-label; pins carry alt text.
- Keyboard: hamburger is a real `<button>` with `aria-expanded`/`aria-controls`; focus-visible outlines present (splash-aqua on navy header, valley-deep on light backgrounds).
- Forms: contact inputs labeled; required marker is text+symbol, not color-only.
- Leaflet: scroll-wheel zoom disabled (no scroll hijack), keyboard nav retained, no focus trap observed.
- `prefers-reduced-motion`: honored in globals.css and in the map's animation options.

## Notes
- Remaining "color contrast" entries in the squirrelscan report are heuristics ("white text — verify background") on white-over-navy/orange sections; axe computed all of these as passing.
- "Learn More" generic link text on service cards: the card title is part of the same stretched link target, so the accessible name includes the service name — acceptable.
