# Falcon Pool Services — Site Blueprint (Build-Ready)

**Prepared:** 2026-06-10
**Inputs:** `research/poolwerx-study.md` (structural model), `research/seo-playbook.md` (URL/title/schema canon — Sections 2–4 govern this document), `research/rgv-market-scan.md` (positioning gaps).
**Confirmed business facts (the ONLY facts stated as fact anywhere in this blueprint):**
- Business name: **Falcon Pool Services**
- Phone: **956-677-5087**
- Locations: **McAllen, Edinburg, Mission (TX)**
- Service area: **Rio Grande Valley, TX**

Every other business detail — pricing, years in business, owners, email, address, hours, guarantees, licenses, Spanish-speaking staff, the exact service list — is marked **TODO-CONFIRM** wherever it appears. Copywriters and developers: a TODO-CONFIRM item may NOT ship as-is; it must be confirmed or removed.

**Hard rule observed throughout:** zero Poolwerx copy reused. No "Healthy Pool People," no "We Create Poolside Memories," no "Your local pool & spa experts in {City}," no "Poolrite," no "Algae-Free Guarantee." All copy below is original.

---

# SECTION 1 — BRAND VOICE & POSITIONING

## 1.1 Positioning statement

> **For Rio Grande Valley homeowners with a pool, Falcon Pool Services is the local, Valley-born pool care team — not a national franchise template — that keeps pools swim-ready through the RGV's nearly year-round swim season. Unlike franchise operations run from out-of-region playbooks, Falcon is built around Valley realities: hard water and calcium scale, relentless summer algae pressure, and June-to-November storm season. TODO-CONFIRM supporting proof points (ownership story, years in business, licensing) before publishing any version of this statement as customer-facing copy.**

Three positioning pillars (each maps to a verified competitor gap in `rgv-market-scan.md` §5):

1. **Local vs. franchise.** Poolwerx RGV and ASP RGV run national templates; no competitor sounds genuinely local. Falcon's voice, photos, and examples are RGV-specific on every page.
2. **Year-round Valley pool care.** The RGV swims 8–10+ months a year; "pool season never really ends here" is the recurring frame. Winterization is a footnote; year-round plans are the product.
3. **Radical clarity.** Transparent plan pricing (TODO-CONFIRM rates), a named guarantee (TODO-CONFIRM terms), no contracts (TODO-CONFIRM), photo service reports (TODO-CONFIRM capability) — Falcon says plainly what everyone else hides behind a quote form.

## 1.2 Brand voice rules (do / don't)

1. **Talk like a Valley neighbor, not a brochure.**
   - Do: "August in the Valley is brutal on pools. We check chlorine like our own backyard depends on it."
   - Don't: "We leverage industry-leading solutions to deliver superior aquatic outcomes."

2. **Be specific about RGV conditions — heat, hard water, storms.**
   - Do: "Hard Valley water leaves white calcium scale on your tile line. We watch for it on every visit."
   - Don't: "We handle all your water chemistry needs." (Could be written from anywhere in America.)

3. **Promise only what's confirmed; mark the rest.**
   - Do: "We call you back the same business day. (TODO-CONFIRM before publishing.)"
   - Don't: Invent stats, years, reviews, or certifications. If it isn't in the confirmed-facts list, it carries TODO-CONFIRM.

4. **Benefit first, process second.**
   - Do: "Your Saturday back. Your pool handled."
   - Don't: Lead with equipment model numbers or chemical names; save specifics for the body copy where searchers want them.

5. **Playful, never silly — the falcon is a sharp-eyed professional, not a cartoon clown.**
   - Do: "Sharp eyes on your water." A wing-tip wave divider. A subtle splash on button press.
   - Don't: Puns in safety or pricing contexts; jokes about green pools a customer is embarrassed about.

6. **Plain words, short sentences, active voice.**
   - Do: "We skim, brush, vacuum, and test. Then we send you photos." (TODO-CONFIRM photo reports.)
   - Don't: "Services are performed in accordance with comprehensive maintenance protocols."

7. **Respect both languages of the Valley.**
   - Do: Natural, correct Spanish where used ("Se habla español" — TODO-CONFIRM staff capability); never machine-translated filler.
   - Don't: Token Spanish sprinkled for decoration, or Spanglish that talks down to readers.

## 1.3 Tone spectrum by page type

Per the Poolwerx study's synthesis (§9.1 takeaway): playful where people browse, literal where people search.

| Page type | Tone dial (1 = literal, 5 = playful) | Notes |
|---|---|---|
| Homepage hero & section heads | 4 | Warm, confident, light falcon/water wordplay allowed |
| Blog posts | 3–4 | Friendly teacher; local references; helpful first |
| Guarantee page | 3 | Confident promise up top, precise plain-English terms below |
| Services hub | 2–3 | Scannable cards, clear labels, one warm intro line |
| Individual service pages | 2 | H1s and H2s literal/searchable; warmth only in transitions |
| City/location pages | 2 | Local color in intros, but H1/headings stay keyword-literal |
| About | 3–4 | Story-driven; the one page where personality leads |
| Contact / Privacy | 1–2 | Zero cleverness; clarity and reassurance only |

## 1.4 Bilingual strategy

- **Launch (Phase 1): English site** with visible Spanish hooks:
  - Header utility line and footer: "Se habla español — 956-677-5087" (**TODO-CONFIRM Spanish-speaking staff before this ships**).
  - Contact page note: "¿Prefiere hablar en español? Llámenos al 956-677-5087." (TODO-CONFIRM)
  - GBP attributes and review responses in both languages where authentic (TODO-CONFIRM).
- **Phase 2: full `/es/` mirror** of homepage, services hub, top 4 service pages, 3 city pages, and contact — professionally written (not machine-translated), with `en`/`es` hreflang pairs + x-default per `seo-playbook.md` §9. Rationale: ~81% of Hidalgo County speaks Spanish at home and zero competitors have any Spanish content (`rgv-market-scan.md` §3) — but a half-translated site at launch would undercut trust, so hooks first, full mirror second.
- Never gate the phone number behind language choice; 956-677-5087 answers in both (TODO-CONFIRM).

## 1.5 Tagline shortlist (5 original options)

All original; none echo Poolwerx's slogans or anything adjacent.

1. **"Valley clear, all year."** ← recommended. Locks the year-round-RGV positioning into four words; works in hero, GBP, truck wrap.
2. **"Sharp eyes on your water."** Falcon vision metaphor + the photo-report differentiator.
3. **"Pool care that knows the Valley."** Literal local-expertise claim; safest, most searchable.
4. **"Your weekends, returned."** Pure benefit play; pairs well with playful homepage art.
5. **"Born in the RGV. Built for your backyard."** Local-vs-franchise story in one line (pair with ownership story — TODO-CONFIRM).

Spanish companion line for Phase 2 (TODO-CONFIRM translation review): "Agua clara todo el año."

---

# SECTION 2 — FULL SITEMAP

URL architecture adopted **verbatim** from `seo-playbook.md` Section 2, plus one addition: the named-guarantee landing page `/guarantee/` ("The Falcon Clear-Water Guarantee"), per the risk-reversal recommendation in `poolwerx-study.md` §8.5 and `rgv-market-scan.md` §5.4.

```
/                                     Homepage — convert + route; PK: pool service rio grande valley
├── /services/                        Services hub; PK: pool services mcallen edinburg mission
│   ├── /services/pool-cleaning/              Weekly/recurring plans (money page); PK: pool cleaning service rgv  [TODO-CONFIRM offered]
│   ├── /services/one-time-pool-cleaning/     Single-visit clean / party prep; PK: one time pool cleaning  [TODO-CONFIRM offered]
│   ├── /services/green-pool-cleanup/         Green-to-clean recovery; PK: green pool cleanup  [TODO-CONFIRM offered]
│   ├── /services/pool-equipment-repair/      Pumps, heaters, automation; PK: pool equipment repair  [TODO-CONFIRM offered]
│   ├── /services/pool-pump-filter-service/   Filter cleans, sand changes, pump care; PK: pool filter cleaning service  [TODO-CONFIRM offered]
│   ├── /services/leak-detection/             Find & fix leaks; PK: pool leak detection  [TODO-CONFIRM offered]
│   ├── /services/pool-inspections/           Pre-purchase & safety inspections; PK: pool inspection  [TODO-CONFIRM offered]
│   └── /services/commercial-pool-service/    HOAs, apartments, hotels; PK: commercial pool service  [TODO-CONFIRM offered]
├── /guarantee/                       "The Falcon Clear-Water Guarantee" landing page; PK: pool service guarantee  [TODO-CONFIRM terms]
├── /locations/                       Locations index; PK: pool service near me rgv
│   ├── /locations/mcallen/                   City page; PK: pool service mcallen tx
│   ├── /locations/edinburg/                  City page; PK: pool service edinburg tx
│   └── /locations/mission/                   City page; PK: pool service mission tx
├── /blog/                            Blog index; PK: pool care tips rio grande valley
│   └── /blog/{category}/{post-slug}/         Categories: maintenance, water-quality, seasonal, equipment, local [taxonomy TODO-CONFIRM]
├── /about/                           E-E-A-T / team story; PK: about falcon pool services
├── /contact/                         One form + one phone; PK: contact falcon pool services
└── /privacy-policy/                  Legal; noindex-eligible boilerplate
```

Rules carried over from the playbook (do not violate): lowercase hyphenated slugs, trailing slashes, no `/texas/` layer, max depth 3, sitemap index → pages/locations/blog child sitemaps, future cities slot in as `/locations/{city}/`. Only build service pages for services Falcon actually offers — **TODO-CONFIRM the final 8 against the real service list before build.**

---

# SECTION 3 — PAGE-BY-PAGE OUTLINES + COPY DECK

## 3.0 CTA system (sitewide, fixed vocabulary)

Per the study's CTA-discipline finding (§9.2): **4 CTA verbs maximum.** These are the only button labels allowed on the site:

| # | Label (exact) | Style | Where it appears |
|---|---|---|---|
| 1 | **Request a Free Quote** | Primary (sunset orange) — TODO-CONFIRM "free" | Hero, end of every page, sticky desktop header, plan cards, mid-page CTA bands |
| 2 | **Call 956-677-5087** | Secondary (tel: link `tel:+19566775087`) | Header sitewide, mobile sticky bar, hero secondary, every "how it works" block, footer |
| 3 | **See Plans & Pricing** | Tertiary/text link | Homepage plans teaser, service cross-sells, blog post CTAs → `/services/pool-cleaning/` |
| 4 | **Learn More** | Card-level only | Service cards, blog cards, city cards — never a page's primary CTA |

Commercial-intent variant: on `/services/commercial-pool-service/` only, label #1 reads **"Request a Commercial Quote"** (same verb, B2B qualifier — mirrors the residential/commercial split observed in the study §2.8).

Form follow-up promise, repeated under every quote form: "Submit the form and a real person from our Valley team calls you back the same business day." — **TODO-CONFIRM same-day callback before launch; fallback copy: "calls you back within one business day" (also TODO-CONFIRM).**

---

## 3.1 Homepage — `/`

- **Title:** `Pool Cleaning & Repair in the Rio Grande Valley, TX | Falcon Pool Services`
- **Meta:** `Weekly pool cleaning, green pool cleanup, and equipment repair across McAllen, Edinburg, and Mission. Call Falcon Pool Services at 956-677-5087 for a free quote. (TODO-CONFIRM "free quote")`
- **H1:** `Pool Care Built for the Rio Grande Valley`

**Section order** (conversion-trust alternation per study §8.15: every ask is followed by reassurance):

### S1 — Hero (ask)
- H1: **Pool Care Built for the Rio Grande Valley**
- Subhead: *"Weekly cleaning, repairs, and green-pool rescues for McAllen, Edinburg, Mission, and the whole Valley — where pool season never really ends."*
- Support line: "Valley clear, all year." (or final tagline pick)
- CTAs: [Request a Free Quote] [Call 956-677-5087]
- Utility line above nav: "Se habla español — TODO-CONFIRM"
- Visual: real RGV backyard pool, golden-hour light, palms (TODO-CONFIRM photo assets; no stock if avoidable).

### S2 — Trust-stat row (reassure)
Four icon cards. **Every number is TODO-CONFIRM — do not launch with placeholders visible:**
1. "TODO-CONFIRM X years caring for Valley pools"
2. "TODO-CONFIRM XXX+ pools serviced in the RGV"
3. "Locally owned & operated in the Valley" (TODO-CONFIRM ownership story)
4. "Licensed & insured" (TODO-CONFIRM license/insurance status)
If fewer than 4 are confirmed at launch, swap in confirmed-fact cards: "Serving McAllen, Edinburg & Mission," "One local number: 956-677-5087."

### S3 — Services grid (ask)
- H2: **What can we take off your plate?**
- 6 cards (top services only, per internal-linking rules): Weekly Pool Cleaning · Green Pool Cleanup · Equipment Repair · One-Time Cleaning · Filter & Pump Service · Commercial Pools. Each: line icon + name + one line + [Learn More].
- Card one-liners:
  - Weekly Pool Cleaning — "Skim, brush, vacuum, balance. Every week, like clockwork."
  - Green Pool Cleanup — "From swamp to swim-ready. Before-and-after proof included."
  - Equipment Repair — "Pumps, filters, heaters, automation — diagnosed and fixed."
  - One-Time Cleaning — "Party this weekend? We'll have the pool ready."
  - Filter & Pump Service — "The quiet maintenance that prevents loud repair bills."
  - Commercial Pools — "HOAs, apartments, and hotels across the Valley."

### S4 — Why Falcon / local story (reassure)
- H2: **The Valley is our backyard too**
- Body (draft, ~80 words): *"Franchise pool companies service the RGV from a national playbook. We live here. We know what 100-degree Augusts do to chlorine, what hard Valley water does to your tile line, and what a June storm drops into your deep end. Falcon Pool Services is based in McAllen, Edinburg, and Mission and serves the whole Rio Grande Valley — one local team, one local number: 956-677-5087."* (TODO-CONFIRM ownership/team framing.)
- Inline link → `/about/` and `/guarantee/`.

### S5 — Plans teaser, 3 tiers (ask)
- H2: **Simple plans. Honest pricing. No contracts.** (TODO-CONFIRM no-contract policy)
- Three named tiers (original names; full detail lives on `/services/pool-cleaning/`):

| | **GLIDE** | **SOAR** ("Most popular" badge) | **APEX** |
|---|---|---|---|
| Tagline | "Chemistry handled." | "The full weekly clean." | "Never think about your pool again." |
| Includes | Weekly water testing & chemical balancing (TODO-CONFIRM scope) | Everything in Glide + skim, brush, vacuum, empty baskets, equipment check (TODO-CONFIRM scope) | Everything in Soar + **chemicals included**, filter cleans, storm-season checkups, priority scheduling (TODO-CONFIRM scope) |
| Price | **TODO-CONFIRM $X/mo** | **TODO-CONFIRM $X/mo** | **TODO-CONFIRM $X/mo** |

- Under-table line: *"Every plan comes with The Falcon Clear-Water Guarantee and a photo report after every visit."* (TODO-CONFIRM guarantee + photo reports)
- CTA: [See Plans & Pricing]
- Note to build team: publishing real prices is a market-first differentiator (`rgv-market-scan.md` §1 — zero competitors show package pricing). If pricing is not confirmed by launch, ship "Plans from TODO-CONFIRM $X/mo" or fall back to quote-only — decision needed.

### S6 — Guarantee band (reassure)
- H2: **The Falcon Clear-Water Guarantee**
- Body (~50 words): *"If your water isn't clear and swim-ready, we make it right — on us. No fine-print runaround, no contracts holding you hostage. The exact terms are short enough to actually read."* (**TODO-CONFIRM Falcon can honor this and all terms**)
- CTA: [Learn More] → `/guarantee/`

### S7 — Before/after strip (reassure + ask)
- H2: **Green to clean. See for yourself.**
- 3 before/after sliders of REAL Falcon jobs (TODO-CONFIRM photo library; **never use stock or competitor photos here**). Each captioned with city only ("Mission, TX — TODO-CONFIRM job details").
- CTA: [Request a Free Quote]

### S8 — Testimonials (reassure)
- H2: **What Valley neighbors say**
- **Placeholder guidance — do not fabricate:** ship this section ONLY with real, permissioned reviews. Format target (per study §8.7): first name + last initial + city + technician name where permitted ("— Maria G., McAllen"). Until 3+ real reviews exist, replace the section with a Google-review CTA band: "We're collecting reviews from real Valley customers — read them on Google." (TODO-CONFIRM GBP link.)

### S9 — Service area (ask)
- H2: **Serving the Rio Grande Valley**
- Three city cards (McAllen / Edinburg / Mission) → city pages + line: "Don't see your town? We likely cover it — call 956-677-5087." (TODO-CONFIRM coverage)
- Embedded service-area map (TODO-CONFIRM embed; load facade-first per playbook §9).

### S10 — Blog teaser (reassure)
- H2: **Valley pool know-how**
- 3 latest posts (launch picks: hard water, hurricane prep, why pools turn green — playbook §8 topics 1/2/4). [Learn More] per card.

### S11 — Final CTA band
- H2: **Ready for a pool you don't have to think about?**
- Sub: "Tell us about your pool. A Valley local calls you back the same business day." (TODO-CONFIRM)
- CTAs: [Request a Free Quote] [Call 956-677-5087]

---

## 3.2 Services hub — `/services/`

- **Title:** `Pool Services in McAllen, Edinburg & Mission, TX | Falcon Pool Services`
- **Meta:** `Weekly cleaning plans, green pool recovery, equipment repair, leak detection, and more — across the Rio Grande Valley. Call 956-677-5087.`
- **H1:** `Pool Services for the Rio Grande Valley`

**Outline & copy:**
1. H1 + intro (~70 words): *"From a once-a-week clean to a full green-pool rescue, Falcon Pool Services covers everything a Valley pool needs to stay swim-ready in a climate that never gives it a break. Pick a service below, or call 956-677-5087 and describe what's going on — we'll point you to the right fix, even if the answer is 'you don't need us yet.'"*
2. Trust card row (4): reuse homepage S2 cards (same TODO-CONFIRMs).
3. **Full service grid** — all 8 services, card = icon + name + 1–2 lines + [Learn More]. The 6 homepage one-liners plus:
   - Leak Detection — "Losing more than an inch a week? Let's find out where it's going."
   - Pool Inspections — "Buying a home with a pool in Hidalgo County? Know before you close."
4. 3-step **How it works** module (universal — repeated on every service page):
   - **1. Tell us about your pool.** Two-minute form or call 956-677-5087.
   - **2. We call you back the same business day.** (TODO-CONFIRM) A local tech, not a call center.
   - **3. We get you scheduled.** You'll know who's coming and when.
5. Plans teaser band (Glide/Soar/Apex mini-version of homepage S5) → [See Plans & Pricing].
6. Guarantee band (homepage S6 reuse) → `/guarantee/`.
7. "Where we work" — links to all 3 city pages.
8. Final CTA band.

---

## 3.3 Service page template (applies to 3.4–3.11)

Per `seo-playbook.md` §4 (service-page anatomy) and study §2.10:
1. H1 + intro paragraph (primary keyword in first 100 words)
2. H2 "What's included" — bulleted scope
3. H2 "How it works" — universal 3-step block (same-day callback TODO-CONFIRM) ending in [Request a Free Quote]
4. H2 "Why choose Falcon Pool Services" — local angle + guarantee link (license/insurance claims TODO-CONFIRM)
5. H2 FAQ (3–4 questions, rendered visibly; feeds FAQPage schema)
6. H2 "Related services" — 3 sibling cards
7. H2 "Where we work" — McAllen / Edinburg / Mission links
8. Sticky CTA: 956-677-5087 + [Request a Free Quote]

All 8 services below: **TODO-CONFIRM each is actually offered before building its page.**

---

## 3.4 `/services/pool-cleaning/` — Weekly Pool Cleaning Plans

- **Title:** `Weekly Pool Cleaning in the Rio Grande Valley, TX | Falcon Pool Services`
- **Meta:** `Weekly pool cleaning plans with honest pricing and no contracts. Serving McAllen, Edinburg, Mission, and the Rio Grande Valley. Call 956-677-5087. (TODO-CONFIRM pricing/no-contract)`
- **H1:** `Weekly Pool Cleaning Plans`

**Intro (~90 words):** *"In the Rio Grande Valley, a pool doesn't get an off-season. Triple-digit heat feeds algae, hard water leaves scale on your tile, and a windy week fills your skimmer with palm debris. Our weekly pool cleaning plans keep all of it handled — same technician, same day each week, every week of the year (TODO-CONFIRM scheduling model). Pick the plan that fits how hands-off you want to be, and we'll keep your pool swim-ready in McAllen, Edinburg, Mission, and across the Valley."*

**What's included** — present the full Glide/Soar/Apex comparison table (the homepage teaser links here). Per-tier bullets (all scopes TODO-CONFIRM):
- **Glide — "Chemistry handled."** Weekly water testing · chlorine/pH/alkalinity balancing · chemical dosing log · photo report after every visit (TODO-CONFIRM). You handle skimming and vacuuming. **TODO-CONFIRM $X/mo.**
- **Soar — "The full weekly clean."** Everything in Glide + skim surface · brush walls & tile line · vacuum floor · empty skimmer & pump baskets · visual equipment check. **TODO-CONFIRM $X/mo.** ("Most popular" badge.)
- **Apex — "Never think about your pool again."** Everything in Soar + **all chemicals included** · scheduled filter cleans · hard-water scale watch on tile lines · pre-storm and post-storm checkups in hurricane season · priority scheduling. **TODO-CONFIRM $X/mo.**
- Under-table: "No contracts. Pause or cancel anytime. (TODO-CONFIRM policy)"

**Why choose Falcon (~60 words):** *"Every visit ends with a photo report, so you see what we saw — water test numbers included (TODO-CONFIRM). And every plan is backed by The Falcon Clear-Water Guarantee: if your water isn't clear, we make it right (TODO-CONFIRM terms). We're local, so 'my tech didn't show' calls go to a Valley phone, not a national queue: 956-677-5087."*

**FAQ:**
1. **How much does weekly pool service cost in the RGV?** Draft: "Our plans start at TODO-CONFIRM $X/month and the exact price depends on pool size and condition. Unlike most Valley companies, we publish our plan pricing — see the table above, or call 956-677-5087 for an exact quote."
2. **Do I have to sign a contract?** Draft: "TODO-CONFIRM — intended answer: No. Plans are month-to-month and you can pause or cancel anytime."
3. **Do you really service pools year-round here?** Draft: "Yes — the Valley swims 8 to 10+ months a year, and an untreated pool in our winter still grows algae. Year-round care costs less than a spring green-pool rescue."
4. **What if it rains on my service day?** Draft: "TODO-CONFIRM rain policy — intended answer: we still come; rain changes your water chemistry, which makes the visit more important, not less."

**Related services:** One-Time Pool Cleaning · Green Pool Cleanup · Pool Pump & Filter Service.

---

## 3.5 `/services/one-time-pool-cleaning/` — One-Time Pool Cleaning

- **Title:** `One-Time Pool Cleaning in the Rio Grande Valley, TX | Falcon Pool Services`
- **Meta:** `Single-visit pool cleaning for parties, listings, and catch-up care in McAllen, Edinburg & Mission. Call 956-677-5087 for a fast quote.`
- **H1:** `One-Time Pool Cleaning`

**Intro (~80 words):** *"Quinceañera on Saturday? Family in town for the holidays? Putting the house on the market? A one-time pool cleaning gets your pool guest-ready in a single visit — no plan required. We bring the full weekly-service treatment to your pool once: skim, brush, vacuum, baskets, water test, and chemical balance, plus an honest read on anything that needs attention before your event. Serving McAllen, Edinburg, Mission, and the rest of the Valley."*

**What's included (bullets, scope TODO-CONFIRM):** surface skim & debris removal · brush walls, steps, tile line · full floor vacuum · empty skimmer/pump baskets · water test & chemical balance · filter pressure check · quick equipment once-over · photo report (TODO-CONFIRM).

**Event framing block** — H2: **Pool party in 72 hours? Call now.** Body (~50 words): *"Birthday, quinceañera, graduation, carne asada — if people are about to see your pool, tell us the date when you call 956-677-5087 and we'll work backward from it. For badly neglected water, we may recommend a green pool cleanup instead; we'll tell you straight which one you need."* (Scheduling promise TODO-CONFIRM.)

**FAQ:**
1. **How far in advance should I book before a party?** Draft: "TODO-CONFIRM lead time — intended answer: 3–5 days for a standard clean; green pools need 1–2 weeks."
2. **Is a one-time clean the same as your weekly service?** Draft: "It's the same checklist as our Soar weekly visit, done once (TODO-CONFIRM scope match). If you like the result, that visit can roll into a plan."
3. **My pool is green — will one visit fix it?** Draft: "Usually no. Green water needs a multi-visit recovery — see our Green Pool Cleanup service. We'll tell you honestly which you need before you pay for anything."
4. **How much does it cost?** Draft: "TODO-CONFIRM $X starting price, depending on size and condition. Call 956-677-5087 with a photo of your pool for the fastest quote."

**Related services:** Weekly Pool Cleaning · Green Pool Cleanup · Pool Inspections.

---

## 3.6 `/services/green-pool-cleanup/` — Green Pool Cleanup

- **Title:** `Green Pool Cleanup in the Rio Grande Valley, TX | Falcon Pool Services`
- **Meta:** `Green pool? We turn Valley swamps back into swimming pools — with before-and-after photos to prove it. Call 956-677-5087.`
- **H1:** `Green Pool Cleanup & Recovery`

This is the signature proof page (study §2.3: the strongest page pattern observed — education + before/after + FAQ).

**Intro (~90 words):** *"A pool can turn green in a single Valley weekend. Triple-digit heat, a rain dump from a June storm, a filter that quietly gave up — algae here doesn't wait for an invitation. Green pool cleanup is a staged recovery, not a single mop-up: we kill the algae, clear the water, and get your chemistry stable so it doesn't come right back. You'll get before-and-after photos of the whole transformation. Serving McAllen, Edinburg, Mission, and the entire Rio Grande Valley."*

**Educational block** — H2: **Why Valley pools turn green so fast** (3 short subsections: Heat & sunlight · Storm runoff & debris · Circulation/filtration failures — each 40–60 words, written for the "why is my pool green" query).

**What's included (TODO-CONFIRM process):** algae assessment & water test · shock treatment & algaecide protocol · brush-down of all surfaces · staged vacuuming as water clears · filter clean/backwash during recovery · final balance & prevention plan · before/after photo set. Severe cases: drain-and-clean option (TODO-CONFIRM offered).

**Before/after gallery** — H2: **Recent rescues across the Valley.** REAL Falcon jobs only (TODO-CONFIRM photo assets; never stock).

**FAQ:**
1. **How long does it take to clear a green pool?** Draft: "Typically TODO-CONFIRM X–X days depending on severity — light tint clears fastest; black-green swamps take longer or may need a drain-and-clean. We give you a realistic timeline after the first visit."
2. **Is it safe to swim in a green pool?** Draft: "No. Algae itself usually won't hurt you, but green water means sanitizer has failed, so bacteria can thrive — and you can't see the bottom, which is a drowning hazard. Stay out until it's clear and balanced."
3. **How much does green pool cleanup cost?** Draft: "TODO-CONFIRM $X–$X typical range based on severity and pool size. We quote before we start — no surprise add-ons."
4. **Will it just turn green again?** Draft: "Not if the cause gets fixed. Every recovery ends with a prevention plan, and our weekly plans exist precisely so you never meet the swamp again — that's what The Falcon Clear-Water Guarantee is for (TODO-CONFIRM terms)."

**Related services:** Weekly Pool Cleaning · Pool Pump & Filter Service · One-Time Pool Cleaning.

---

## 3.7 `/services/pool-equipment-repair/` — Pool Equipment Repair

- **Title:** `Pool Equipment Repair in the Rio Grande Valley, TX | Falcon Pool Services`
- **Meta:** `Pool pump, filter, heater, and automation repair across McAllen, Edinburg & Mission. Diagnosed fast, fixed right. Call 956-677-5087.`
- **H1:** `Pool Equipment Repair`

**Intro (~80 words):** *"When the pump goes quiet or the pressure gauge climbs, every hot Valley day works against you — still water turns green fast in South Texas heat. Falcon Pool Services diagnoses and repairs pool equipment across the Rio Grande Valley, and we'll tell you honestly when a repair makes sense and when replacement saves you money over the next two summers. Call 956-677-5087 and describe the symptom; we've probably heard it before."*

**What we repair (explicit list — long-tail capture per study §8.13; final list TODO-CONFIRM):** pool pumps & motors · filters (cartridge, sand, DE) · chlorinators & salt systems · heaters & heat pumps · pool lighting · timers & automation systems · valves & visible plumbing · skimmers & returns · "and more — if it's attached to your pool, ask."

**Brand note:** "We service major equipment brands including Pentair, Hayward, Jandy, and Polaris (TODO-CONFIRM brands serviced + logo usage rights before displaying logos)."

**FAQ:**
1. **My pump is humming but not moving water — what's wrong?** Draft: "Often a blocked impeller, a failing capacitor, or an air leak on the suction side. Shut it off to avoid burning the motor and call 956-677-5087 — running dry destroys pumps fast."
2. **Should I repair or replace my pool pump?** Draft: "Rule of thumb: if the repair costs more than about half a new unit, or the pump is past TODO-CONFIRM X years, replacement usually wins — especially since a variable-speed pump can cut its share of your electric bill substantially (TODO-CONFIRM savings claim)."
3. **Do you charge to diagnose the problem?** Draft: "TODO-CONFIRM diagnostic fee policy — state plainly whichever is true."
4. **How fast can you come out?** Draft: "TODO-CONFIRM response time — equipment failures in summer heat are time-sensitive and we prioritize them."

**Related services:** Pool Pump & Filter Service · Leak Detection · Weekly Pool Cleaning.

---

## 3.8 `/services/pool-pump-filter-service/` — Pool Pump & Filter Service

- **Title:** `Pool Pump & Filter Service in the Rio Grande Valley, TX | Falcon Pool Services`
- **Meta:** `Filter cleans, sand changes, and pump tune-ups that prevent expensive failures. Serving McAllen, Edinburg & Mission. Call 956-677-5087.`
- **H1:** `Pool Pump & Filter Service`

**Intro (~80 words):** *"Your filter and pump do the invisible work — and in the Valley they work overtime. Year-round swim season means year-round runtime, and our hard, mineral-heavy water is tough on cartridges and salt cells. Regular filter cleans and pump checkups are the cheapest insurance a pool owner can buy: they keep water clear, cut energy use, and catch small failures before they become a dead pump in a 102-degree week."*

**What's included (TODO-CONFIRM scope):** cartridge deep-clean or DE recharge · sand changes (TODO-CONFIRM offered) · pump basket, seal & o-ring inspection · pressure & flow check · salt cell inspection/descale for hard-water buildup · timer/runtime review for energy savings.

**RGV angle block** — H2: **Hard Valley water is hard on equipment.** Body (~50 words): *"RGV water carries heavy minerals. Calcium scale that shows up on your tile line is also building inside your salt cell and filter. We descale and inspect on a schedule so it never becomes a replacement bill."* (Frequency recommendation TODO-CONFIRM.)

**FAQ:**
1. **How often should a pool filter be cleaned in the RGV?** Draft: "More often than the national advice says — our pools run nearly year-round. Typical guidance is TODO-CONFIRM every X months, more after storms or a green-pool recovery."
2. **What does high filter pressure mean?** Draft: "Usually a dirty filter — about 8–10 PSI over your clean baseline means it's time. Chronically high pressure strains the pump."
3. **Is this included in weekly plans?** Draft: "Filter cleans are included in our Apex plan and available as add-ons to Glide and Soar (TODO-CONFIRM plan scopes)."

**Related services:** Pool Equipment Repair · Weekly Pool Cleaning · Green Pool Cleanup.

---

## 3.9 `/services/leak-detection/` — Pool Leak Detection

- **Title:** `Pool Leak Detection in the Rio Grande Valley, TX | Falcon Pool Services`
- **Meta:** `Losing water fast? Professional pool leak detection in McAllen, Edinburg, Mission & the RGV. Find it before it gets expensive. Call 956-677-5087.`
- **H1:** `Pool Leak Detection`

**Intro (~85 words):** *"Every Valley pool loses some water to evaporation — our heat guarantees it. But if you're topping off more than about a quarter inch a day, or your autofill never seems to rest, you may be paying for a leak twice: once on the water bill and again in chemicals washing down the drain. Falcon Pool Services finds leaks in liners, shells, fittings, and plumbing across the Rio Grande Valley, and tells you exactly what the fix involves before any work starts."* (Detection methods TODO-CONFIRM.)

**What's included (TODO-CONFIRM methods):** evaporation-vs-leak bucket test verification · dye testing at fittings, lights, skimmers · pressure testing of plumbing lines (TODO-CONFIRM capability) · equipment-pad inspection · written findings with photos and repair options.

**FAQ:**
1. **How do I know if my pool is leaking or just evaporating?** Draft: "Try the bucket test: set a bucket of water on a step, mark both levels, wait 24 hours with the pump off. If the pool dropped more than the bucket, call us — that's a leak."
2. **How much water loss is normal in the RGV?** Draft: "In peak summer, up to TODO-CONFIRM ~¼ inch a day from evaporation alone. More than that, or loss that continues in mild weather, points to a leak."
3. **Can a leak damage my house or deck?** Draft: "Over time, yes — escaping water can undermine decking and soil. Finding it early is dramatically cheaper than finding it late."
4. **Do you repair the leak too?** Draft: "TODO-CONFIRM repair scope — state which repairs Falcon performs in-house vs. refers out."

**Related services:** Pool Equipment Repair · Pool Inspections · Pool Pump & Filter Service.

---

## 3.10 `/services/pool-inspections/` — Pool Inspections

- **Title:** `Pool Inspections in the Rio Grande Valley, TX | Falcon Pool Services`
- **Meta:** `Buying a home with a pool in Hidalgo County? Get a pool inspection before you close. McAllen, Edinburg & Mission. Call 956-677-5087.`
- **H1:** `Pool Inspections`

**Intro (~85 words):** *"A backyard pool can be the best line item on a Valley home listing — or a five-figure surprise waiting under blue water. A general home inspector typically gives the pool a glance; we give it the full hour it deserves. Falcon Pool Services inspects pools across the Rio Grande Valley for home buyers, sellers, and owners who want a straight answer on what's solid, what's tired, and what it'll cost to make right."* (Inspection scope/credentials TODO-CONFIRM.)

**What's included (TODO-CONFIRM scope):** shell, tile & coping condition · decking & drainage around the pool · pump, filter, heater & electrical-pad check · visible plumbing & valves · water chemistry snapshot · safety items (drain covers, fencing/barriers, gates — code claims TODO-CONFIRM legal review) · written photo report you can take to the negotiating table.

**Audience block** — H2: **For buyers, sellers, and realtors.** Body (~55 words): *"Buyers: know before you close. Sellers: a clean inspection report is a selling tool. Realtors: a pool question shouldn't stall your closing — we work around option periods (TODO-CONFIRM turnaround time). One report, plain English, real photos."*

**FAQ:**
1. **Does a regular home inspection cover the pool?** Draft: "Usually only superficially — many home inspectors explicitly exclude pool equipment. A dedicated pool inspection covers the systems a general inspection skips."
2. **How long does a pool inspection take?** Draft: "TODO-CONFIRM X hours on site, with the written report delivered within TODO-CONFIRM X business days."
3. **How much does it cost?** Draft: "TODO-CONFIRM $X flat rate for standard residential pools. Call 956-677-5087 to schedule around your option period."

**Related services:** Leak Detection · Pool Equipment Repair · One-Time Pool Cleaning.

---

## 3.11 `/services/commercial-pool-service/` — Commercial Pool Service

- **Title:** `Commercial Pool Service in the Rio Grande Valley, TX | Falcon Pool Services`
- **Meta:** `Pool maintenance for HOAs, apartments, and hotels in McAllen, Edinburg, Mission & the RGV. Documented service, one local contact. Call 956-677-5087.`
- **H1:** `Commercial Pool Service`

**Intro (~85 words):** *"A community pool isn't a luxury line item — it's a liability you're responsible for and an amenity your residents judge you on. Falcon Pool Services maintains commercial pools across the Rio Grande Valley for HOAs, apartment communities, hotels, and gyms (TODO-CONFIRM segments served), with documented visits and water-test logs you can produce when the health inspector or the board asks. One local account contact. One local number: 956-677-5087."* (Compliance/certification claims TODO-CONFIRM — e.g., CPO certification.)

**Who we serve (cards, TODO-CONFIRM list):** HOAs & community pools · Apartment & condo communities · Hotels & short-term rentals · Gyms & fitness centers · Property managers & realtors.

**What's included (TODO-CONFIRM scope):** scheduled cleaning & chemical balancing sized to bather load · documented water-test logs per visit · equipment monitoring & repair coordination · storm-season prep and post-storm recovery for amenity pools · incident-response support (TODO-CONFIRM).

**CTA throughout this page:** [Request a Commercial Quote].

**FAQ:**
1. **Can you take over mid-season from another company?** Draft: "Yes — TODO-CONFIRM onboarding process; intended answer: we audit the pool's current state, document it, and transition without closing the pool."
2. **Do you provide the documentation our inspector requires?** Draft: "TODO-CONFIRM exact documentation; intended answer: every visit produces a logged water test and service record you can export."
3. **Are your technicians certified for commercial pools?** Draft: "TODO-CONFIRM certifications (e.g., Certified Pool Operator) — do not publish until verified."

**Related services:** Weekly Pool Cleaning · Pool Equipment Repair · Green Pool Cleanup.

---

## 3.12 `/guarantee/` — The Falcon Clear-Water Guarantee

- **Title:** `The Falcon Clear-Water Guarantee | Falcon Pool Services`
- **Meta:** `If your water isn't clear and swim-ready, we make it right. Read the plain-English terms of the Falcon Clear-Water Guarantee. Call 956-677-5087. (TODO-CONFIRM terms)`
- **H1:** `The Falcon Clear-Water Guarantee`

**ENTIRE PAGE IS TODO-CONFIRM: the guarantee's existence, terms, and remedies must be approved by ownership before this page is built.** Name is original (deliberately distinct from any competitor's guarantee branding). Structure mirrors the risk-reversal landing-page pattern from the study (§7): bold promise → how we keep it → plain terms → CTA.

1. **Hero.** H1 + sub: *"Here's the deal: if you're on a Falcon plan and your water isn't clear and swim-ready, we fix it — on us."* (TODO-CONFIRM) CTAs: [Request a Free Quote] [Call 956-677-5087].
2. H2: **What we promise.** (~70 words, TODO-CONFIRM every clause): *"Clear, balanced, swim-ready water on every plan, every week. If algae blooms or your water clouds while you're on an active Falcon plan, we return and make it right at no charge — extra visits, extra labor, TODO-CONFIRM whether chemicals included. No contracts hold you here; the guarantee is why customers stay."*
3. H2: **How we keep it.** 3 steps: weekly testing & balancing → proactive filter/circulation checks → photo report after every visit so problems can't hide (each TODO-CONFIRM).
4. H2: **The plain-English terms.** Bulleted conditions (the study notes a bold promise must be made safe by precise conditions — define Falcon's equivalents): active plan in good standing · pump runtime requirements · equipment in working order · access on service day · exclusions (e.g., post-storm debris events) — **all TODO-CONFIRM with ownership + legal review.**
5. H2: **Covered everywhere we work.** Links to McAllen / Edinburg / Mission pages.
6. Final CTA band.

---

## 3.13 `/locations/` — Locations index

- **Title:** `Service Areas — McAllen, Edinburg & Mission, TX | Falcon Pool Services`
- **Meta:** `Falcon Pool Services covers the Rio Grande Valley: McAllen, Edinburg, Mission, and nearby communities. One local number: 956-677-5087.`
- **H1:** `Pool Service Across the Rio Grande Valley`

**Outline & copy (static page, no JS finder — per playbook §1.7):**
1. H1 + intro (~60 words): *"One Valley team, one phone number, the whole Rio Grande Valley. Falcon Pool Services is based in McAllen, Edinburg, and Mission and serves pools across the region. Find your city below — and if your town isn't listed, call 956-677-5087; odds are we already drive past you every week."* (Coverage TODO-CONFIRM.)
2. Three rich city cards: city name + 1-line local hook + 956-677-5087 + [Learn More] → city page.
   - McAllen: "From north McAllen subdivisions to long-established neighborhoods — weekly care that survives August."
   - Edinburg: "Fast-growing city, brand-new pools — we keep them from learning bad habits."
   - Mission: "Sharyland to the citrus groves' edge — pool care under all those mature trees."
3. Embedded service-area map (TODO-CONFIRM embed; facade-load).
4. "Coming soon / also serving" note: surrounding communities listed as text (Pharr, San Juan, Alamo, Palmview, Alton, Weslaco — **TODO-CONFIRM actual coverage before listing any town**). Future city pages slot in per playbook §2.
5. Final CTA band.

---

## 3.14 City page template + the 3 city pages

Anatomy per `seo-playbook.md` §4 (location page): H1 + unique 150–250-word intro → location details block (NAP: street address TODO-CONFIRM or service-area statement; phone 956-677-5087; hours TODO-CONFIRM; map TODO-CONFIRM) → "Pool services in {City}" curated cards → "Meet the team" (TODO-CONFIRM names/photos) → "Areas we serve near {City}" (TODO-CONFIRM coverage + ZIPs) → Reviews (real only — never fabricate; omit section until reviews exist) → city FAQ → cross-links to the other two cities.

**Original city-H1 formula (playbook §3, distinct from Poolwerx's):** `Your {City} Pool Service Experts`.

### 3.14a `/locations/mcallen/`

- **Title:** `Pool Cleaning & Repair in McAllen, TX | Falcon Pool Services`
- **Meta:** `Professional pool cleaning, maintenance, and repair in McAllen, TX and nearby Rio Grande Valley communities. Call Falcon Pool Services at 956-677-5087 for a free quote. (TODO-CONFIRM "free")`
- **H1:** `Your McAllen Pool Service Experts`

**Localized intro (~190 words, draft):**
*"McAllen backyards work hard. The palms that make the City of Palms beautiful also drop fronds and seed pods straight into your skimmer, and the same sun that gives us swim weather in February pushes pool water past 90 degrees by July — prime algae territory. Falcon Pool Services keeps McAllen pools clear through all of it, from newer subdivisions on the north side (TODO-CONFIRM specific neighborhoods served) to established neighborhoods closer to the heart of town.*

*Two McAllen-specific realities shape how we service pools here. First, hard water: the mineral content in our supply leaves white calcium scale along tile lines and inside salt cells faster than most national maintenance schedules assume, so we brush tile lines and check cells on a Valley schedule, not a textbook one (TODO-CONFIRM service protocol). Second, the season that never ends: when much of Texas closes pools in October, McAllen keeps swimming — which means October chemistry matters as much as June's.*

*We're based here, not dispatched here (TODO-CONFIRM base/address). One local number reaches the team that actually services your pool: 956-677-5087."*

**Areas served near McAllen (suggestions — TODO-CONFIRM every town + ZIPs before publishing):** Pharr · San Juan · Alamo · north McAllen / Tres Lagos area · Edinburg border neighborhoods. Use city + ZIP format (e.g., "McAllen (78504)") per the local-SEO ZIP tactic.

**City FAQ:**
1. **Do you offer weekly pool cleaning in McAllen?** Draft: "Yes — our Glide, Soar, and Apex weekly plans all run year-round in McAllen (TODO-CONFIRM offered). See plans and pricing, or call 956-677-5087."
2. **Does McAllen's hard water really affect my pool?** Draft: "Yes. High mineral content causes calcium scale on tile and inside equipment. It's cosmetic at first and expensive later — our weekly visits include a scale watch (TODO-CONFIRM plan scope)."
3. **Which McAllen neighborhoods do you cover?** Draft: "All of McAllen, plus surrounding communities (TODO-CONFIRM list). If you're nearby, call — the answer is probably yes."

### 3.14b `/locations/edinburg/`

- **Title:** `Pool Cleaning & Repair in Edinburg, TX | Falcon Pool Services`
- **Meta:** `Professional pool cleaning, maintenance, and repair in Edinburg, TX and nearby Rio Grande Valley communities. Call Falcon Pool Services at 956-677-5087 for a free quote. (TODO-CONFIRM "free")`
- **H1:** `Your Edinburg Pool Service Experts`

**Localized intro (~185 words, draft):**
*"Edinburg is one of the fastest-growing cities in the Valley, and you can read that growth in its backyards: new developments going up across the north and east sides (TODO-CONFIRM specific areas served), many with pools that are only a season or two old. New pools come with new-pool problems — plaster that's still curing and drinking up chemicals, builder-default equipment settings that were never tuned for South Texas runtime, and owners who were handed a net and a 'good luck' at closing. That's where we come in.*

*Falcon Pool Services gives Edinburg pools a routine built for Hidalgo County conditions: weekly chemistry that accounts for our hard water, runtime settings that match a swim season stretching from spring break past Thanksgiving, and honest guidance for first-time pool owners — including UTRGV-area landlords and hosts whose pools see heavier-than-average use (TODO-CONFIRM rental/landlord service offering).*

*Whether your pool is brand-new or has watched twenty Edinburg summers, the routine that keeps it clear lives one phone call away: 956-677-5087. Based in the Valley, serving Edinburg every week (TODO-CONFIRM base/address)."*

**Areas served near Edinburg (suggestions — TODO-CONFIRM all):** north Edinburg developments · Faysville-area county pockets · San Carlos · McAllen border neighborhoods · Alamo. City + ZIP format (e.g., "Edinburg (78539, 78541)" — TODO-CONFIRM ZIPs).

**City FAQ:**
1. **I just bought a new-construction home with a pool in Edinburg — what do I actually need?** Draft: "For the first year: patient chemistry while the plaster cures, correct pump runtime, and someone watching the details weekly. Our Soar plan covers it (TODO-CONFIRM); we'll also walk you through your equipment on the first visit."
2. **Do you service pools near UTRGV for rental properties?** Draft: "TODO-CONFIRM landlord/rental offering — intended answer: yes, with documented visits so owners can verify service remotely."
3. **Do Edinburg pools need service in winter?** Draft: "Yes — lighter, but real. Valley winters are mild enough that algae never fully clocks out, and a $TODO-CONFIRM winter month is cheaper than a spring green-pool recovery."

### 3.14c `/locations/mission/`

- **Title:** `Pool Cleaning & Repair in Mission, TX | Falcon Pool Services`
- **Meta:** `Professional pool cleaning, maintenance, and repair in Mission, TX and nearby Rio Grande Valley communities. Call Falcon Pool Services at 956-677-5087 for a free quote. (TODO-CONFIRM "free")`
- **H1:** `Your Mission Pool Service Experts`

**Localized intro (~185 words, draft):**
*"Mission pools live under more shade than most of the Valley — and pay for it in debris. This is citrus country, home of the grapefruit that made the town famous, and between mature trees in established Sharyland-area neighborhoods (TODO-CONFIRM specific areas served) and the brush that blows in off the river corridor on a windy day, a Mission skimmer basket fills faster than its McAllen cousin. Left alone, that organic load eats your chlorine and feeds algae; handled weekly, it's a non-issue.*

*Falcon Pool Services builds Mission routes around exactly that: thorough skimming and basket duty every visit, brushing where leaf tannins stain steps and benches, and chemistry adjusted for debris load — not just temperature. Winter Texans and snowbird homeowners (TODO-CONFIRM seasonal-resident offering) get an extra layer of comfort: photo reports after every visit, so a pool in Mission can be verified from a phone in Michigan.*

*From Sharyland to the Palmview line (TODO-CONFIRM coverage), one local number reaches the crew that knows your street: 956-677-5087."*

**Areas served near Mission (suggestions — TODO-CONFIRM all):** Sharyland area · Palmview · Alton · western McAllen border · Granjeno/river-corridor pockets. City + ZIP format ("Mission (78572, 78573, 78574)" — TODO-CONFIRM ZIPs).

**City FAQ:**
1. **My Mission pool gets a lot of leaves — do I need extra visits?** Draft: "Usually weekly is enough if every visit includes real skimming and basket duty (ours do). Heavy-shade pools sometimes add a second weekly skim in fall (TODO-CONFIRM add-on offering)."
2. **Can you watch our pool while we're away for the season?** Draft: "TODO-CONFIRM seasonal/absentee service — intended answer: yes; our photo reports after each visit were practically made for snowbird owners."
3. **Do you cover Palmview and Alton too?** Draft: "TODO-CONFIRM — intended answer: yes; call 956-677-5087 and we'll confirm your address is on a route."

---

## 3.15 `/blog/` — Blog index

- **Title:** `Pool Care Tips for Rio Grande Valley Pool Owners | Falcon Pool Services`
- **Meta:** `Hard water, hurricane prep, algae season: pool care advice written for the RGV, by the local team at Falcon Pool Services. Call 956-677-5087.`
- **H1:** `Valley Pool Know-How`

**Outline:**
1. H1 + intro (~50 words): *"Pool advice written for here — not for Phoenix, not for Florida. Hard Valley water, ten-month swim seasons, June storms: this is the stuff national pool blogs skip. New posts twice a month (TODO-CONFIRM cadence) from the Falcon team."*
2. Featured post slot (launch: hurricane-prep checklist in season; hard-water guide otherwise).
3. Filterable card grid by category: Maintenance · Water Quality · Seasonal & Storms · Equipment · Local (taxonomy TODO-CONFIRM per playbook §2). "Seasonal & Storms" is the hurricane-content home — a category no local competitor owns.
4. Newsletter capture (a verified Poolwerx gap): *"One useful pool email a month. No spam, ever."* (TODO-CONFIRM email tooling + sender address.)
5. Per playbook §8: every post gets a real named author with bio (TODO-CONFIRM who), ≥2 service-page links, ≥1 location link, FAQ block, end-of-post CTA with 956-677-5087. Launch posts: topics 1, 2, 4, 5 from the playbook's editorial table.

---

## 3.16 `/about/` — About

- **Title:** `About Falcon Pool Services | RGV Pool Experts`
- **Meta:** `Meet the local team keeping Rio Grande Valley pools clear all year. Based in McAllen, Edinburg & Mission. Call 956-677-5087.`
- **H1:** `The Valley's Pool People, Born and Based Here` (TODO-CONFIRM "born and based" against real ownership story)

**Outline & copy:**
1. H1 + origin story (~100 words — **structure provided; facts TODO-CONFIRM with ownership before a word is written as fact**): who started Falcon, why, the RGV connection, what bothered them about how pool service was being done here. Draft scaffold: *"Falcon Pool Services started because [TODO-CONFIRM founder story]. What we kept seeing in the Valley was the same: national franchises servicing the RGV from a corporate playbook, and local operators who cared but couldn't be reached. We built Falcon to be both things at once — local enough to know your street, professional enough to show you photos of every visit (TODO-CONFIRM)."*
2. H2: **Why the falcon?** (~50 words): *"Falcons hunt by sight — nothing gets past them. That's the standard for every visit: sharp eyes on your water, your tile line, your equipment pad. (Also: have you seen one? Great-looking bird.)"*
3. H2: **Meet the team.** Real names, real photos, real bios (TODO-CONFIRM — omit section until available; never stock-photo a fake team).
4. H2: **How we work.** 3 values with one-liners: *Show up* ("Same tech, same day, every week — TODO-CONFIRM") · *Show your work* ("Photo report after every visit — TODO-CONFIRM") · *Say it straight* ("If you don't need a service, we'll tell you").
5. H2: **Credentials & coverage.** Licensing, insurance, certifications — **all TODO-CONFIRM; publish nothing unverified.** Links to the 3 city pages + guarantee.
6. Final CTA band.

---

## 3.17 `/contact/` — Contact

- **Title:** `Contact Falcon Pool Services | 956-677-5087`
- **Meta:** `Get a pool service quote in McAllen, Edinburg, or Mission. Call 956-677-5087 or send the form — a Valley local calls you back the same business day. (TODO-CONFIRM)`
- **H1:** `Talk to a Valley Local`

**Outline & copy (one form + one phone — deliberately simpler than the franchise routing pattern):**
1. H1 + intro (~40 words): *"No phone tree, no national call center. Call 956-677-5087 or send the form below, and someone from our Valley team calls you back the same business day (TODO-CONFIRM). ¿Prefiere español? Llámenos — se habla español (TODO-CONFIRM)."*
2. **Quote form** fields: name · phone · email · city (dropdown: McAllen / Edinburg / Mission / Other-RGV) · service needed (dropdown of the 8) · message · optional photo upload ("a photo of your pool gets you a faster, more accurate quote") (TODO-CONFIRM form tooling + photo handling). Submit button: [Request a Free Quote].
3. Contact block: phone 956-677-5087 (tel link) · email TODO-CONFIRM · hours TODO-CONFIRM · address or "service-area business" statement TODO-CONFIRM.
4. Service-area note + 3 city links + map embed (TODO-CONFIRM).
5. Post-submit thank-you page (`/thank-you/`, noindexed per playbook): *"Got it. A real person will call you back the same business day (TODO-CONFIRM). Pool emergency? Call us right now: 956-677-5087."*

---

## 3.18 `/privacy-policy/` — Privacy Policy

- **Title:** `Privacy Policy | Falcon Pool Services`
- **Meta:** `How Falcon Pool Services collects, uses, and protects your information.`
- **H1:** `Privacy Policy`
- Content: standard small-business privacy policy (data collected via forms/analytics, use, retention, contact for requests). **TODO-CONFIRM with legal review; TODO-CONFIRM business contact email/address for the policy.** Tone dial: 1. No playfulness. Footer-linked sitewide.

---

# SECTION 4 — PLAYFUL POOL-THEME UI DIRECTION

Design intent in one line: **"A sharp-eyed local pro who clearly loves this place"** — playful where Poolwerx is corporate, but trustworthy enough for a homeowner handing over backyard access.

## 4.1 Color palette (suggested hex values — adjust in design)

| Token | Hex (suggestion) | Use |
|---|---|---|
| Falcon Navy | `#13405E` | Headers, footer, body headings — the "professional" anchor |
| Valley Blue | `#1B7FB4` | Primary brand blue, links, section tints |
| Splash Aqua | `#4FC9E8` | Accents, dividers, hover states, water motifs |
| Pool Foam | `#EAF7FB` | Tinted section backgrounds (alternate with white) |
| Sunset Orange | `#F4793B` | PRIMARY CTA color — every "Request a Free Quote" button; the warm RGV-sunset counterpoint to all that blue |
| Sunset Coral | `#F25C54` | Sparse secondary accent (badges, "Most popular" tag) |
| Sand White | `#FBF7F0` | Warm neutral backgrounds (about, blog) |
| Charcoal | `#2B2F33` | Body text |

Rule: sunset tones are precious — CTAs and small accents only. If a page is more than ~10% orange, dial it back. Verify WCAG AA contrast on all text/background pairs.

## 4.2 Falcon mascot / icon motif

- **Logo-adjacent mark:** geometric falcon head in profile, single sharp eye — reads at favicon size (TODO-CONFIRM existing logo/brand assets before designing anything).
- **"Dive" motif:** a falcon dive-arc line (steep swoop ending in a small splash) as a recurring graphic device — under H2s, as list bullets, in the 3-step process connector.
- **Mascot usage ceiling:** illustrated falcon appears in at most 3 places sitewide (404 page, form success state, blog empty state). It never replaces real photography on money pages; service and city pages get the icon mark only.
- Numbered step badges: circles styled as water droplets with the step number.

## 4.3 Section dividers & water texture

- Wave/ripple SVG dividers between alternating white / Pool Foam sections — gentle 2-curve wave, not a theme-park scallop. Two variants (crest left, crest right) alternated down the page.
- Hero bottom edge: slightly deeper wave + optional subtle parallax ripple (CSS-only; respect `prefers-reduced-motion`).
- Keep dividers ≤80px tall on desktop, ≤48px mobile — rhythm, not decoration. They must never cause CLS (reserve space).

## 4.4 Micro-interactions (performance-budgeted, all honoring `prefers-reduced-motion`)

1. **Button ripple:** CTA press emits a quick water-ripple radial — 250ms, subtle.
2. **Card hover:** service cards lift 4px with a faint aqua "wet sheen" gradient sweep.
3. **Before/after slider:** drag handle styled as a droplet; the drag itself is the delight — no extra animation needed.
4. **Scroll-in:** stat numbers count up once when the trust row enters viewport.
5. **Nav phone link:** gentle pulse on the phone icon once per page load, then static (never looping — looping pulses read as spam).

## 4.5 Photography direction

- **Signature asset: real green-to-clean before/afters from Falcon jobs** (TODO-CONFIRM photo library; build the capture habit into every job from day one — same angle, before and after, landscape orientation).
- Real RGV backyards: palms, block fences, warm light; shoot golden hour for heroes. People in photos = real team and (with releases — TODO-CONFIRM) real customers' backyards. No northern-suburb stock pools, no obviously-Arizona deserts.
- Tech-at-work shots: testing water, brushing tile, at the equipment pad — uniformed (TODO-CONFIRM uniforms/branding).
- File discipline per playbook §9: AVIF/WebP, <150KB, descriptive filenames (`green-pool-cleanup-mission-tx-before.jpg`), alt text with city only when genuinely local.

## 4.6 Iconography

- Single-weight rounded line icons, custom-friendly style: skimmer net, droplet with checkmark, pump, magnifying-glass-over-water (inspections), wave + building (commercial), shield + droplet (guarantee).
- One accent color per icon (Valley Blue stroke, Splash Aqua single accent fill). No multicolor clip-art, no emoji-as-icons.

## 4.7 Mobile sticky call bar (spec)

- Fixed bottom bar, mobile/tablet only (<1024px), 56px tall + `env(safe-area-inset-bottom)`.
- Two segments: **[ Call 956-677-5087 ]** (Sunset Orange, `tel:+19566775087`, phone icon, 60% width) | **[ Get a Quote ]** (Falcon Navy, 40% width, → contact form). Note: "Get a Quote" here is shorthand for CTA #1 — the only permitted label deviation, for space.
- Appears after 300px scroll; hides on downward scroll past footer (don't cover the footer NAP); never overlaps form inputs (suppress when keyboard is open).
- Fire GA4 `call_click` / `quote_click` events (playbook §9 measurement).
- This bar is a verified Poolwerx absence — ship it at launch.

## 4.8 Moments of delight (3–5, pick all)

1. **404 page:** illustrated falcon staring at an empty pool. Copy: *"This page took a dive. The rest of the site is right where we left it."* + [Request a Free Quote] / home link.
2. **Form success:** falcon dive-arc animates into a small splash + *"Got it. A Valley local will call you back the same business day."* (TODO-CONFIRM promise)
3. **Before/after slider easter egg:** dragging fully to "after" triggers a one-time sparkle glint on the water.
4. **Seasonal nav accent (June–Nov):** tiny storm-cloud icon next to the "Seasonal & Storms" blog link during hurricane season — a quiet local wink that doubles as wayfinding.
5. **Footer sign-off line:** *"Made in the Rio Grande Valley. Probably while it was 100° out."*

---

# SECTION 5 — DIFFERENTIATORS CHECKLIST

Every feature below is a verified competitor gap (`rgv-market-scan.md` §1/§5; `poolwerx-study.md` §9.4). Where it lives + what must be confirmed:

| # | Differentiator | Where it lives in the sitemap | Status / TODO-CONFIRM |
|---|---|---|---|
| 1 | **Bilingual hooks (EN launch)** | Header utility line + footer ("Se habla español — 956-677-5087"); `/contact/` Spanish note; GBP attributes | **TODO-CONFIRM Spanish-speaking staff** before any "se habla español" ships |
| 2 | **Full Spanish site (Phase 2)** | `/es/` mirror of home, services hub, top 4 services, 3 city pages, contact; hreflang en/es | TODO-CONFIRM budget + native-quality translation resource |
| 3 | **Transparent plan pricing** | Homepage S5 tiles; full table on `/services/pool-cleaning/`; price-anchor FAQ answers on service pages | **TODO-CONFIRM rate card** — zero competitors publish package pricing; this is the loudest trust move available |
| 4 | **Named guarantee + no contracts** | `/guarantee/` landing page; guarantee band on homepage + services hub; plan-table footnote | **TODO-CONFIRM ownership approves terms, remedies, and no-contract policy** (entire page gated on this) |
| 5 | **Online quote/booking CTA above the fold** | [Request a Free Quote] in hero, sticky header, mobile sticky bar; `/contact/` form with photo upload | TODO-CONFIRM form/booking tooling; "free" qualifier; same-day-callback promise |
| 6 | **Photo service reports** | Plan inclusions on `/services/pool-cleaning/`; Mission city page (snowbird angle); guarantee page "show your work" step; About values | **TODO-CONFIRM operational capability + tooling** before any mention ships |
| 7 | **Hurricane-prep & storm content** | Blog "Seasonal & Storms" category (playbook topics 2 & 3); Apex plan storm-checkup inclusion; commercial page storm-recovery bullet | TODO-CONFIRM Apex storm-visit inclusion; blog topics ready to write — uncontested SEO territory |
| 8 | **Hard-water / RGV-specific expertise** | Blog topic 1 (launch post); McAllen city intro; `/services/pool-pump-filter-service/` RGV block | Content-only; no operational confirmation needed beyond protocols (TODO-CONFIRM descaling scope) |
| 9 | **Mobile sticky call bar** | Sitewide (<1024px) per §4.7 spec | Build task only — verified Poolwerx absence |
| 10 | **Google reviews + map on city pages** | Reviews section + map embed on all 3 `/locations/` pages (both absent from Poolwerx's RGV pages) | TODO-CONFIRM GBP setup (playbook §7 decision: 1 vs 3 profiles), review-generation tooling; **never fabricate reviews — omit section until real ones exist** |
| 11 | **Newsletter capture** | `/blog/` index + post footers | TODO-CONFIRM email platform + sender identity |
| 12 | **Free first-touch offer** (water test or inspection) | Homepage final band variant; `/contact/`; GBP posts | **TODO-CONFIRM offer exists** — do not ship "free" anything unconfirmed; strong lead magnet per ASP/Pinch A Penny pattern |
| 13 | **Local story with real faces** | `/about/` team section; city-page team blocks; named testimonials format | TODO-CONFIRM ownership story, team names, photos, releases |
| 14 | **Equipment-brand strip** | Footer + `/services/pool-equipment-repair/` | TODO-CONFIRM brands serviced AND logo usage rights |

## Open items blocking build (consolidated)

1. Final service list (which of the 8 pages actually ship) — gates the sitemap.
2. Rate card → pricing display decision (real prices vs. "from $X" vs. quote-only fallback).
3. Guarantee terms + no-contract policy sign-off — gates `/guarantee/` and all guarantee bands.
4. Same-day callback promise — gates the universal 3-step module copy.
5. Spanish capability — gates every "se habla español" hook.
6. Photo service reports capability — gates plan copy, Mission angle, About values.
7. NAP details: address(es) or service-area designation, hours, email — gates contact page, footer, all LocalBusiness schema.
8. Ownership/team story, names, photos — gates About and city team blocks.
9. Domain confirmation (playbook placeholder: falconpoolservices.com).
10. Photo library kickoff: before/after capture habit + RGV backyard shoot.

---

*End of blueprint. Companion documents: `poolwerx-study.md` (patterns), `seo-playbook.md` (technical canon — schema in §5, internal linking in §6, launch order in §10), `rgv-market-scan.md` (competitive evidence).*
