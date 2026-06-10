import type { BlogPost } from "@/data/blog";

/**
 * Phase 5 starter posts — implements research/seo-playbook.md §8 topics
 * 1, 2, 3, 4, 5, and 13, localized to the RGV per site-blueprint.md §1
 * (blog tone dial 3–4: friendly teacher, local references, helpful first).
 *
 * All copy is ORIGINAL — no Poolwerx copy, headlines, or series branding.
 * Business facts used: name, phone 956-677-5087, McAllen/Edinburg/Mission
 * locations, RGV service area. Price figures appear ONLY in the cost post
 * (slug pool-service-cost-mcallen) and ONLY as published Texas market
 * ranges per research/rgv-market-scan.md §4 — never as Falcon's prices.
 * Internal links: every post carries 2+ service-page links and 1+
 * location-page link per playbook §6.
 */
export const posts: BlogPost[] = [
  {
    slug: "rgv-hard-water-pool-guide",
    category: "water-quality",
    title: "How RGV Hard Water Affects Your Pool (and What to Do)",
    metaDescription:
      "Hard Valley water leaves calcium scale on tile and strains equipment. Here's how to manage it — or call Falcon Pool Services at 956-677-5087.",
    excerpt:
      "That white crust creeping along your tile line isn't a defect — it's Valley water doing what Valley water does. Here's how to keep hard water from aging your pool.",
    datePublished: "2026-06-10",
    sections: [
      {
        blocks: [
          {
            kind: "p",
            text: "If you've lived in the Rio Grande Valley through even one summer, you already know our water is hard. You see it on your faucets, on your shower glass, and — if you own a pool — in the chalky white ring creeping along your tile line. That ring isn't a defect in your pool. It's the water itself, and every pool from McAllen to Mission fills up with the same stuff.",
          },
          {
            kind: "p",
            text: "Here's the good news: hard water is manageable. You can't change what comes out of the tap, but you can keep minerals from shortening your equipment's life or turning your waterline into a geology exhibit. This guide covers what hard water is, what it actually does to a pool, and which fixes are worth your time.",
          },
        ],
      },
      {
        heading: "What makes Valley water so hard?",
        blocks: [
          {
            kind: "p",
            text: "Water hardness is mostly dissolved calcium and magnesium. South Texas water carries a heavy load of both — it picks up minerals long before it ever reaches your hose bib, so a freshly filled pool here starts out harder than pools in most of the country.",
          },
          {
            kind: "p",
            text: "Then our climate makes it worse. Valley heat evaporates pool water at a remarkable pace, and evaporation only removes the water — the minerals stay behind. Every time you top off the pool, you add more calcium to a pot that never empties. By late summer, a pool that started the season at a reasonable hardness level can drift well above the comfort zone without you changing a thing.",
          },
        ],
      },
      {
        heading: "What does hard water actually do to a pool?",
        blocks: [
          {
            kind: "ul",
            items: [
              "Scale at the waterline — the white, crusty ring on tile that won't wipe off once it hardens.",
              "Cloudy water — when calcium levels climb high enough, minerals fall out of solution and haze up the pool.",
              "Scale inside heaters and plumbing — mineral deposits coat heat exchangers and narrow pipes, making equipment work harder for the same result.",
              "Crusty salt cells — if you have a saltwater system, scale builds on the cell plates and chokes chlorine production.",
              "Rough surfaces — plaster and pebble finishes slowly take on a sandpaper feel as calcium deposits accumulate.",
            ],
          },
          {
            kind: "p",
            text: "The equipment damage is the expensive part. Scale acts like insulation inside a heater, so it burns more energy to do less work, and it shortens the life of salt cells that aren't cheap to replace. The tile ring is what you notice; the buildup you can't see is what costs you.",
          },
        ],
      },
      {
        heading: "How do I know calcium is my problem?",
        blocks: [
          {
            kind: "p",
            text: "Test for it. Calcium hardness is one of the standard water tests, and the generally accepted comfort zone for plaster pools is roughly 200 to 400 parts per million. Valley pools drift toward the high side of that range — and past it — as summer evaporation does its thing, so it's worth testing monthly during the hot months instead of once a season.",
          },
          {
            kind: "p",
            text: "Your hands can confirm what the test kit says. Run your fingers along the tile just below the waterline: if it feels like fine sandpaper, or there's a pale ring that brushing won't remove, calcium has already started settling in.",
          },
        ],
      },
      {
        heading: "What actually helps (and what doesn't)",
        blocks: [
          {
            kind: "ol",
            items: [
              "Keep pH and alkalinity in line. High pH is scale's best friend — calcium drops out of solution much faster in basic water. Steady pH does more to slow scale than any miracle product.",
              "Brush the tile line every week. Fresh mineral film wipes off easily; month-old scale needs serious elbow grease or professional attention. Weekly brushing is the difference.",
              "Keep your filter clean. A filter already loaded with debris can't help polish out the fine particles that make hard water look hazy.",
              "Use a sequestrant when hardness runs high. These additives hold minerals in solution so they can't settle on surfaces. They manage the problem rather than remove it, but they buy you time.",
              "Consider a partial drain-and-refill when levels get extreme. Replacing a portion of the water with fresh fill is the only way to actually lower calcium hardness — the refill is hard too, but less concentrated than what years of evaporation produced.",
            ],
          },
          {
            kind: "p",
            text: "What doesn't help: filling a pool through a household water softener (most systems can't handle thousands of gallons without giving up), and ignoring the ring until it needs to be bead-blasted off. Hard-water care rewards small, boring, consistent effort — which is exactly what a [weekly pool cleaning plan](/services/pool-cleaning/) is built around. Regular testing and tile brushing catch scale while it still wipes off.",
          },
          {
            kind: "p",
            text: "Equipment deserves the same attention. Scale quietly loads up filters and salt cells all season, so periodic [pump and filter service](/services/pool-pump-filter-service/) keeps mineral buildup from turning into a repair bill. We see the same story all over [McAllen](/locations/mcallen/) — pools that looked great in March wearing a white collar by July, with a filter that's been fighting calcium haze the whole time.",
          },
        ],
      },
      {
        heading: "Can't I just drain the pool and start fresh?",
        blocks: [
          {
            kind: "p",
            text: "Tempting, but be careful. Fully draining a pool in Valley summer heat can damage exposed plaster, and after wet spells a high water table can push an empty shell out of the ground. That's why partial drains are usually the smarter play — and why timing matters.",
          },
          {
            kind: "p",
            text: "And remember: the refill is hard water too. A drain resets the clock; it doesn't stop it. Hard water in the RGV is a maintenance rhythm, not a one-time fix. If you're not sure whether your pool needs a partial drain or just better week-to-week care, call 956-677-5087 and talk it through with someone who tests Valley water every day.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What calcium hardness level should my pool be at?",
        a: "For plaster pools, the widely used comfort zone is about 200–400 ppm. RGV pools tend to drift above that range over the summer because evaporation concentrates minerals, so test monthly during hot months and plan a partial drain-and-refill when levels run well past 400.",
      },
      {
        q: "Will hard water damage my pool equipment?",
        a: "Over time, yes. Scale coats heater heat exchangers, narrows plumbing, and builds up on salt-cell plates — all of which make equipment work harder and fail sooner. Keeping pH in line and having your filter and salt cell serviced regularly slows the damage dramatically.",
      },
      {
        q: "Can I fill my pool through a water softener?",
        a: "It's rarely practical. Household softeners aren't built to process the thousands of gallons a pool needs, and the salt and resin costs add up fast. Managing hardness in the pool — pH control, brushing, sequestrant, and occasional partial drains — is the realistic approach in the Valley.",
      },
      {
        q: "Why does the white ring on my tile keep coming back?",
        a: "Because the source never goes away: evaporation keeps concentrating the minerals in your water, and fresh fill water adds more. Weekly brushing removes the film before it hardens. If the ring is already crusty, it may need professional cleaning — then a better maintenance rhythm keeps it from returning.",
      },
    ],
    related: [
      "why-rgv-pools-turn-green-summer",
      "how-often-clean-pool-filter-rgv",
      "pool-service-cost-mcallen",
    ],
    cities: ["mcallen"],
  },
  {
    slug: "hurricane-season-pool-prep-checklist",
    category: "seasonal",
    title: "Hurricane Season Pool Prep Checklist for RGV Homeowners",
    metaDescription:
      "Don't drain, kill the power, clear the yard: a pre-storm pool checklist for RGV homeowners. Questions? Call Falcon Pool Services at 956-677-5087.",
    excerpt:
      "Hurricane season runs June through November in the Valley, and the pool is usually the last thing anyone preps. Here's the one-hour checklist that saves you a week of cleanup.",
    datePublished: "2026-06-10",
    featured: true,
    sections: [
      {
        blocks: [
          {
            kind: "p",
            text: "Hurricane season in the Rio Grande Valley runs June 1 through November 30, and Valley families know the routine by heart: water, batteries, gas, plywood. The pool usually gets remembered last — somewhere around the time the first outer band shows up on the radar app.",
          },
          {
            kind: "p",
            text: "That's a shame, because a pool that rides out a storm well isn't luck. It's about an hour of prep, and most of it can be done the day before landfall. Here's the checklist we'd hand any pool owner from McAllen to Mission, in the order that matters.",
          },
        ],
      },
      {
        heading: "Should you drain the pool before a hurricane?",
        blocks: [
          {
            kind: "p",
            text: "No — and this is the single most important thing on this page. A full pool is a heavy pool, and that weight is what holds the shell in the ground. When tropical rain saturates the soil, an empty or mostly empty pool can literally float upward and pop out of the ground like a boat. That's a catastrophic, rebuild-level failure, and it happens to well-meaning homeowners after big rain events.",
          },
          {
            kind: "p",
            text: "If heavy rain is forecast, lowering the water a few inches to a foot below its normal level gives the sky somewhere to put all that water without flooding your deck. But the pool stays full enough to stay put. Leaves and murky water are a cleanup job; a floated shell is a construction project.",
          },
        ],
      },
      {
        heading: "The day-before checklist",
        blocks: [
          {
            kind: "ol",
            items: [
              "Test and balance the water, then add a strong dose of chlorine. A pool that enters the storm sanitized and balanced is far easier to recover, even if the power is out for days afterward.",
              "Turn off power to all pool equipment at the breaker. Pumps, heaters, salt systems, automation — everything. Storm surge, flooding, and power flickers are brutal on energized equipment.",
              "Clear the yard. Patio furniture, umbrellas, pool toys, planters — anything the wind can throw goes indoors or into the garage. Not into the pool (more on that below).",
              "Remove and stow loose pool gear: skimmer lids, automatic cleaners, solar covers, ladders or rails that detach easily.",
              "Leave the pool uncovered. A cover won't survive flying debris, and a shredded cover tangled in a debris-filled pool is a worse mess than leaves on the bottom.",
              "Take photos of the pool and the equipment pad. Five minutes with your phone gives you a clean before-and-after record if you ever need to document storm damage.",
            ],
          },
        ],
      },
      {
        heading: "What about the pump and the equipment pad?",
        blocks: [
          {
            kind: "p",
            text: "Power off at the breaker is the non-negotiable step. Beyond that, if your equipment pad sits low and flooding is likely, anything you can safely do to raise or shield the pump motor helps — flooded motors are one of the most common post-storm casualties in the Valley.",
          },
          {
            kind: "p",
            text: "The smarter move happens before a storm ever forms: get nagging equipment problems fixed early in the season. A pump that's already limping in June is the one that fails right when you need to filter a yard's worth of debris out of your water. A [pool equipment repair](/services/pool-equipment-repair/) visit in early summer beats an emergency scramble in September, when every pool tech in the Valley is buried in storm recovery work.",
          },
        ],
      },
      {
        heading: "Prep that starts before there's anything on the map",
        blocks: [
          {
            kind: "p",
            text: "The biggest post-storm mess in most Valley pools isn't storm surge — it's the trees. Trimming back limbs that overhang the pool early in the season removes the ammunition before the wind ever picks it up. Yards in [Mission](/locations/mission/), where mature ash, mesquite, and old citrus shade the neighborhoods, see this more than anywhere: less canopy over the water means days less cleanup after a blow.",
          },
          {
            kind: "p",
            text: "It also pays to start hurricane season with a clean, balanced pool instead of one that's already struggling. A [one-time deep clean](/services/one-time-pool-cleaning/) in early June resets the pool — clean filter, balanced water, empty baskets — so any storm that comes later is starting from zero instead of from a deficit.",
          },
        ],
      },
      {
        heading: "What to skip",
        blocks: [
          {
            kind: "ul",
            items: [
              "Don't drain the pool. Worth repeating. The water is your pool's anchor.",
              "Don't throw patio furniture into the pool. It scratches and stains the finish, it's miserable to haul out, and metal pieces can leave rust marks that outlast the season.",
              "Don't leave equipment energized to keep the pool circulating through the storm. Whatever clarity you preserve isn't worth a fried pump or a safety hazard.",
              "Don't stretch a cover over the water. Debris on the pool floor is recoverable; a destroyed cover is just one more thing to replace.",
            ],
          },
        ],
      },
      {
        heading: "And when the storm has passed?",
        blocks: [
          {
            kind: "p",
            text: "Recovery is its own job with its own order of operations — including a couple of expensive mistakes to avoid in the first hour. We wrote a full guide to [getting your pool back after a hurricane or tropical storm](/blog/seasonal/pool-care-after-hurricane-tropical-storm/), and the short version is: stay safe around power, don't drain, and get the big debris out before you run anything.",
          },
          {
            kind: "p",
            text: "If you'd rather walk through your pool's storm readiness with a person instead of a checklist, call 956-677-5087 — that's what we're here for, June through November and every month in between.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Should I drain my pool before a hurricane?",
        a: "No. The water's weight anchors the pool shell in the ground. After heavy tropical rain saturates the soil, an empty pool can float and pop out of the ground — a catastrophic failure. At most, lower the water level a few inches to a foot to make room for rainfall.",
      },
      {
        q: "Should I put my patio furniture in the pool to keep it from blowing away?",
        a: "No. Furniture scratches and stains pool finishes, metal parts can leave rust marks, and hauling waterlogged furniture out afterward is a chore. Store loose items indoors or in the garage instead.",
      },
      {
        q: "Should I cover my pool before a storm?",
        a: "No. Pool covers rarely survive hurricane-force wind and flying debris, and a shredded cover tangled into a debris-filled pool makes cleanup harder. Leave the pool open — leaves and silt are easier to remove than a destroyed cover.",
      },
      {
        q: "When is hurricane season in the Rio Grande Valley?",
        a: "Atlantic hurricane season runs June 1 through November 30 every year. For Valley pool owners, the practical takeaway is to handle tree trimming and equipment repairs early in the summer, then run through a short pre-storm checklist whenever a system heads for South Texas.",
      },
    ],
    related: [
      "pool-care-after-hurricane-tropical-storm",
      "why-rgv-pools-turn-green-summer",
      "how-often-clean-pool-filter-rgv",
    ],
    cities: ["mcallen", "edinburg", "mission"],
  },
  {
    slug: "pool-care-after-hurricane-tropical-storm",
    category: "seasonal",
    title: "Pool Care After a Hurricane or Tropical Storm",
    metaDescription:
      "Don't drain it, don't power up flooded equipment: how to bring your pool back after a storm. Need help? Call Falcon Pool Services at 956-677-5087.",
    excerpt:
      "The storm has passed and your pool looks like a pond. Here's the recovery order that works — and the two expensive mistakes to avoid in the first hour.",
    datePublished: "2026-06-10",
    sections: [
      {
        blocks: [
          {
            kind: "p",
            text: "The wind has died down, the neighborhood is comparing fence damage, and your pool looks like a pond someone dragged a tree through. Branches, leaves, lawn furniture you're pretty sure isn't yours, and water somewhere between tea-colored and green. Where do you even start?",
          },
          {
            kind: "p",
            text: "Order matters more than speed here. The two most expensive mistakes Valley pool owners make after a storm both happen in the first hour: flipping the breaker on flooded equipment, and draining the pool. Avoid those two, and everything else is just patient cleanup.",
          },
        ],
      },
      {
        heading: "Safety first: check the power before you touch anything",
        blocks: [
          {
            kind: "p",
            text: "If your equipment pad flooded or took on standing water, do not turn the breaker back on until the equipment has been inspected. Water inside a pump motor, control panel, or salt system turns re-energizing into both a safety hazard and a great way to destroy hardware that might have been salvageable after a proper dry-out and inspection.",
          },
          {
            kind: "p",
            text: "The same caution applies to the yard itself: downed lines, standing water near electrical sources, and damaged conduit all come before any pool work. The pool isn't going anywhere. Take care of the dangerous stuff first.",
          },
        ],
      },
      {
        heading: "Rule one: don't drain the pool",
        blocks: [
          {
            kind: "p",
            text: "After a tropical system dumps rain on the Valley, the ground is saturated and the water table is as high as it ever gets. That groundwater pushes up against the pool shell from below, and the only thing pushing back is the weight of the water inside the pool. Drain it, and the shell can lift right out of the ground — turning a dirty pool into a structural rebuild.",
          },
          {
            kind: "p",
            text: "Even genuinely gross water stays in the pool. Chemistry and filtration can fix almost anything floating in that water. Nothing fixes a floated shell.",
          },
        ],
      },
      {
        heading: "Get the big debris out first",
        blocks: [
          {
            kind: "p",
            text: "Before any equipment runs, get the large debris out by hand and net. A sturdy leaf rake on a pole handles most of it. Working from big to small protects your plumbing — branches and palm fronds that get pulled toward the main drain or skimmer can clog lines that are expensive to clear.",
          },
          {
            kind: "ul",
            items: [
              "Skim and rake branches, fronds, and leaf mats off the surface and the floor by hand.",
              "Don't send an automatic pool cleaner after storm debris — big material jams and burns out cleaners fast.",
              "Empty the skimmer baskets and pump basket, and expect to do it again every few hours for the first day or two.",
              "Hold off on vacuuming until the big stuff is gone; then vacuum the silt slowly so you don't just stir it into the water.",
            ],
          },
        ],
      },
      {
        heading: "Restarting the equipment",
        blocks: [
          {
            kind: "p",
            text: "Once the pad is dry and the equipment shows no signs of flooding or damage, restore power and get the filter running — and plan on running it long hours for several days. Watch the filter pressure closely: storm water loads filters fast, so expect to backwash or clean the filter more often than you ever have.",
          },
          {
            kind: "p",
            text: "If the pump was submerged, hums without starting, trips the breaker, or just sounds wrong, stop and have it looked at. A [pool equipment repair](/services/pool-equipment-repair/) call to diagnose a storm-damaged pump costs far less than replacing a motor that was run to death while full of floodwater.",
          },
        ],
      },
      {
        heading: "Bringing the water back from the swamp",
        blocks: [
          {
            kind: "p",
            text: "Storm water isn't just dirty — runoff carries contaminants, organic debris, and algae food straight into your pool. Once circulation is going: test the water, correct the pH, then shock it hard with chlorine. Brush the walls and floor to break up settled material, keep the filter running around the clock, and re-test daily. Most pools come back over several days of this rhythm.",
          },
          {
            kind: "p",
            text: "If the power was out for days in summer heat, the pool may have gone fully green before you could do anything about it — that's a Valley classic, and it doesn't mean you failed. It means the recovery is a bigger job: a professional [green pool cleanup](/services/green-pool-cleanup/) takes the pool from swamp to swim-ready without you burning a week of evenings on it. After a big blow, the same mature trees that make [Mission](/locations/mission/) yards so pleasantly shady can fill a pool to the bottom with leaves — and all that organic material is rocket fuel for algae.",
          },
        ],
      },
      {
        heading: "When to call in help",
        blocks: [
          {
            kind: "p",
            text: "Some post-storm problems are worth handing off: a flooded or non-starting pump, water that won't clear after several days of shocking and filtering, suspected damage to the shell or plumbing, or simply more debris than your free time can handle. Call 956-677-5087 and describe what you're seeing — we'll tell you honestly whether it's a DIY situation or a crew situation.",
          },
          {
            kind: "p",
            text: "And once this pool is blue again, do future-you a favor: our [hurricane season pool prep checklist](/blog/seasonal/hurricane-season-pool-prep-checklist/) covers the one-hour routine that makes the next storm recovery dramatically easier.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "My pool pump was underwater during the storm. Can I just turn it back on?",
        a: "No — don't re-energize equipment that flooded until it's been inspected. Water inside a motor or control panel makes powering up both a safety hazard and a good way to destroy equipment that might have been salvageable. Keep the breaker off and have it checked first.",
      },
      {
        q: "Should I drain the pool to get rid of the dirty storm water?",
        a: "No. After heavy rain the water table is high, and groundwater pressure can float an empty pool shell out of the ground. Keep the water in the pool — chemistry, brushing, and filtration can recover even very dirty water.",
      },
      {
        q: "How long after a storm until we can swim again?",
        a: "It depends on how much debris and contamination came in. With power on, steady filtering, and proper shocking, many pools clear within several days. Don't swim until the water is clear and chlorine and pH test in normal range — storm runoff carries contaminants you can't see.",
      },
      {
        q: "The pool turned green while the power was out. Now what?",
        a: "Days of summer heat with no circulation is a recipe for algae, so this is common. You can attempt recovery yourself with repeated shock, brushing, and round-the-clock filtering, or hand it to a green pool cleanup crew. Call 956-677-5087 if you'd like an honest read on which your pool needs.",
      },
    ],
    related: [
      "hurricane-season-pool-prep-checklist",
      "why-rgv-pools-turn-green-summer",
      "rgv-hard-water-pool-guide",
    ],
    cities: ["mission"],
  },
  {
    slug: "why-rgv-pools-turn-green-summer",
    category: "maintenance",
    title: "Why RGV Pools Turn Green Fast in Summer (and How to Fix It)",
    metaDescription:
      "Valley heat burns off chlorine fast, and algae can take over in a weekend. Here's the fix — or call Falcon Pool Services at 956-677-5087.",
    excerpt:
      "Clear on Thursday, green by Sunday — the classic Valley summer pool story. Here's why our heat makes algae move so fast, and the step-by-step fix.",
    datePublished: "2026-06-10",
    sections: [
      {
        blocks: [
          {
            kind: "p",
            text: "It's a story every Valley pool owner tells eventually: the pool was clear on Thursday, you went to South Padre for the weekend, and by Sunday evening it looked like a lime paleta melted into the deep end. Nobody touched it. Nothing broke. It just... turned.",
          },
          {
            kind: "p",
            text: "Here's the thing — that's not carelessness, it's chemistry. RGV summer conditions are close to a laboratory setup for growing algae, and once you understand why, both the fix and the prevention get a lot simpler.",
          },
        ],
      },
      {
        heading: "Why does Valley heat make algae explode?",
        blocks: [
          {
            kind: "p",
            text: "Algae is a plant, and plants love what the RGV serves up from June through September: warm water, long days, and intense sun. By early summer, Valley pools run bathwater-warm, and warm water speeds up algae growth the same way a warm kitchen speeds up rising dough.",
          },
          {
            kind: "p",
            text: "Meanwhile, the same sun that's growing the algae is destroying your defense. Ultraviolet light breaks down chlorine, and on a cloudless 100-degree Valley afternoon, an unprotected pool can lose most of its chlorine in hours. Add the summer crowd — more swimmers means more sunscreen, sweat, and organic load for chlorine to deal with — and the demand for sanitizer roughly doubles right when it's disappearing fastest. A chlorine level that coasted all spring quietly hits zero in July, and algae never misses an open door.",
          },
        ],
      },
      {
        heading: "The usual suspects behind a green pool",
        blocks: [
          {
            kind: "ul",
            items: [
              "Chlorine hit zero — by far the most common cause. Summer demand outran the supply, even if you added the same amount you always have.",
              "Pump run time set for spring — circulation hours that were plenty in March can't keep up with July. Stagnant water is algae's favorite water.",
              "A dirty filter — a loaded filter can't remove what the chlorine kills, so the pool stays hazy and the cycle feeds itself.",
              "Debris feeding the bloom — leaves, grass clippings, and storm runoff break down into nutrients that fertilize algae.",
              "pH drift — when pH climbs too high, chlorine gets dramatically less effective at killing anything, even when the test strip shows plenty of it.",
              "Stabilizer out of range — too little, and the sun strips chlorine in hours; too much, and the chlorine you have works at a fraction of its strength.",
            ],
          },
          {
            kind: "p",
            text: "These suspects rarely work alone. A typical Valley green-pool story stacks two or three of them: the filter was a little dirty, so the pump ran less efficiently, so circulation dropped, so the chlorine got used up unevenly — and then a 102-degree weekend finished the job. That's also why the fix below has multiple steps. Killing the algae without addressing what let it in just schedules the rematch.",
          },
        ],
      },
      {
        heading: "How do I fix a green pool myself?",
        blocks: [
          {
            kind: "ol",
            items: [
              "Test the water and correct the pH first — shocking a pool with high pH wastes most of the chlorine you're about to pour in.",
              "Brush everything: walls, floor, steps, behind ladders. Brushing breaks up the algae layer so the chlorine can reach it.",
              "Shock the pool heavily. A green pool needs far more than a routine dose — this is the step underdosing ruins.",
              "Run the filter continuously, around the clock, until the water clears.",
              "Watch the filter pressure and clean or backwash as it loads up with dead algae — expect to do this more than once.",
              "Re-test, re-brush, and re-shock daily until the green gives way to cloudy blue, then let filtration finish the job. Vacuum the dead algae off the floor at the end.",
            ],
          },
          {
            kind: "p",
            text: "Expect this to take several days of attention. And know when it's beyond the home remedy: if the water is closer to black-green than lime, if you can't see the first step, or if debris has been stewing in there for weeks, repeated shocking may just burn money. That's the point where a professional [green pool cleanup](/services/green-pool-cleanup/) is the faster and often cheaper path — the job gets done once, with the right equipment, instead of four more weekends of chemical roulette.",
          },
        ],
      },
      {
        heading: "How do I keep it from happening again?",
        blocks: [
          {
            kind: "p",
            text: "Green pools almost always grow in a gap — the vacation week, the busy month, the stretch where testing slipped. Algae doesn't take weekends off in a Valley summer, so the fix is rhythm: test more than you think you need to, keep chlorine topped up ahead of demand, lengthen pump run times for the season, and brush weekly even when the water looks perfect. That consistency is exactly what a [weekly pool cleaning plan](/services/pool-cleaning/) exists to provide — the pool gets its checkup whether your calendar cooperates or not.",
          },
          {
            kind: "p",
            text: "We see this lesson land hardest with new pool owners. All the brand-new pools going in across [Edinburg](/locations/edinburg/) are gorgeous in April — and then the owners meet their first Valley August, when the water is 90 degrees and chlorine evaporates like spilled coffee on a sidewalk. One green-pool experience usually settles the question of whether summer pool care here can run on autopilot. (It can't.) If your pool has already turned, or you'd rather skip that rite of passage entirely, call 956-677-5087.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How fast can a pool turn green in RGV summer heat?",
        a: "Over a weekend. Once chlorine hits zero in 90-degree water under full sun, algae can bloom visibly within 24 to 72 hours. That's why summer pool care in the Valley is about never letting the chlorine gap open in the first place.",
      },
      {
        q: "Can I swim in a pool that's only a little green?",
        a: "Skip it. Visible algae means the sanitizer has failed, and water that can't control algae also isn't controlling bacteria. Get the water tested, shocked, and back to clear with normal chlorine readings before anyone swims.",
      },
      {
        q: "Will shock alone fix my green pool?",
        a: "Rarely. Shock kills algae, but without brushing it can't reach what's clinging to surfaces, and without long filter run times the dead algae just stays in the water as haze. The combination — balance pH, brush, shock heavily, filter continuously, clean the filter — is what works.",
      },
      {
        q: "Why does my pool turn green every single August?",
        a: "Because August stacks every factor at once: peak water temperature, peak sun, peak swimmer load, and often a vacation week in the middle. If it happens every year, the pool's summer routine — chlorine feed, pump hours, and testing frequency — is set for a milder climate than the one we live in.",
      },
    ],
    related: [
      "rgv-hard-water-pool-guide",
      "pool-care-after-hurricane-tropical-storm",
      "pool-service-cost-mcallen",
    ],
    cities: ["edinburg"],
  },
  {
    slug: "pool-service-cost-mcallen",
    category: "local",
    title: "How Much Does Weekly Pool Service Cost in McAllen, TX?",
    metaDescription:
      "Texas market guides put weekly pool service near $150–$300 a month. For a real McAllen quote, call Falcon Pool Services at 956-677-5087.",
    excerpt:
      "Published Texas market guides put full-service weekly pool cleaning at roughly $150–$300 a month. Here's what moves that number — and how to get a real quote for your McAllen pool.",
    datePublished: "2026-06-10",
    sections: [
      {
        blocks: [
          {
            kind: "p",
            text: "Straight answer first: published Texas market guides put full-service weekly pool cleaning at roughly $150 to $300 per month, with the statewide average landing right around $198. Those are market reference figures — not our rate card, and not a quote for your pool — but they give you an honest bracket before you start calling around.",
          },
          {
            kind: "p",
            text: "The more useful question is what moves a pool from one end of that range to the other. That part is knowable, it applies directly to McAllen pools, and it's what this post covers — along with what a weekly visit should actually include and how to turn a statewide average into a real number for your backyard.",
          },
        ],
      },
      {
        heading: "What does pool service typically cost in Texas?",
        blocks: [
          {
            kind: "p",
            text: "Here's how the published Texas-market ranges break down by service type. Again: these are market figures from statewide cost guides, useful for orientation, not anyone's price list.",
          },
          {
            kind: "ul",
            items: [
              "Full-service weekly cleaning: roughly $50–$60 per visit, or about $150–$300 per month, with the Texas average near $198 per month.",
              "Chemical-only or partial service: roughly $80–$150 per month — they test and balance the water, you handle the skimming and brushing.",
              "Premium or concierge plans (filter cleans, salt-cell care, extra storm visits): roughly $300–$550+ per month.",
              "Total annual spend on routine maintenance: commonly $1,200–$2,500 per year for Texas pools.",
            ],
          },
          {
            kind: "p",
            text: "One local note: these are statewide ranges that include big-metro markets, and quotes vary with each market and each pool. Treat the brackets as a sanity check on any quote you receive — here or anywhere in Texas — rather than a prediction of yours.",
          },
        ],
      },
      {
        heading: "What makes a quote higher or lower?",
        blocks: [
          {
            kind: "ul",
            items: [
              "Pool size and volume — more surface to brush, more water to treat, more time on site.",
              "Trees and debris load — a pool under mature ash trees needs meaningfully more work per visit than one in a brand-new subdivision with two-foot saplings.",
              "Equipment on the pad — salt systems, heaters, automation, and attached spas add items to check and maintain.",
              "Starting condition — a pool that's currently green needs a recovery before any weekly plan makes sense; published Texas ranges put chemical green-pool recovery around $300–$800 as a separate job.",
              "Access and extras — gated access, pets in the yard, water features, and special requests all shape the time a visit takes.",
              "Visit frequency — weekly is the standard for our climate; some owners ask about bi-weekly, which costs less per month but gives algae a seven-day head start every cycle in summer.",
            ],
          },
          {
            kind: "p",
            text: "If your pool is in that already-green category, the recovery is its own project — our [green pool cleanup](/services/green-pool-cleanup/) page explains how the swamp-to-swim-ready process works and why it's priced separately from weekly care.",
          },
        ],
      },
      {
        heading: "What's actually included in weekly service?",
        blocks: [
          {
            kind: "p",
            text: "When you're comparing quotes, make sure you're comparing the same job. A genuine full-service weekly visit should cover the items below — if a quote is far below market range, this list is usually where the difference is hiding.",
          },
          {
            kind: "ul",
            items: [
              "Skimming the surface and netting out debris",
              "Brushing walls, steps, and the tile line",
              "Vacuuming the pool floor as needed",
              "Emptying skimmer and pump baskets",
              "Testing the water and balancing chemicals",
              "A working check of the pump, filter pressure, and visible equipment",
            ],
          },
          {
            kind: "p",
            text: "That last item matters more than it looks: a tech who eyeballs your equipment every week catches the small stuff — a pressure creep, a weeping pump seal — before it becomes a repair bill. You can see how we structure this on our [weekly pool cleaning plans](/services/pool-cleaning/) page.",
          },
        ],
      },
      {
        heading: "Is paying for weekly service worth it versus DIY?",
        blocks: [
          {
            kind: "p",
            text: "Honest answer: DIY is legitimate if you enjoy the routine and you're consistent. You'll still buy chemicals, a decent test kit, and brushes — and you'll spend a chunk of every weekend in the maintenance loop, because Valley summers don't allow skipped weeks.",
          },
          {
            kind: "p",
            text: "The hidden cost of DIY is the slip-up. One missed week in August can turn a pool green, and the published Texas market range for a chemical green-pool recovery is $300–$800 — several months of weekly service, spent fixing a single gap. What a good service really sells is consistency: the pool gets tested, brushed, and balanced every week whether you're home, traveling, or just busy.",
          },
        ],
      },
      {
        heading: "How do I get a real number for my McAllen pool?",
        blocks: [
          {
            kind: "p",
            text: "By now the pattern is clear: no two pools price the same, because no two pools are the same. A 12,000-gallon play pool in a new development and a 30,000-gallon diving pool under three decades-old ash trees are different jobs, and any company quoting both sight-unseen the same number isn't really quoting either.",
          },
          {
            kind: "p",
            text: "So the only accurate price is one based on your actual pool. If you're in [McAllen](/locations/mcallen/) or anywhere nearby in the Valley, call 956-677-5087 and tell us about it — size, trees, equipment, current condition — and we'll give you a real quote instead of a statewide average. Every plan we run is backed by [The Falcon Clear-Water Guarantee](/guarantee/), so you'll know exactly what you're getting before you commit to anything.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How much does weekly pool service cost per month in McAllen?",
        a: "Published Texas market guides put full-service weekly cleaning at roughly $150–$300 per month, with the statewide average around $198. Your pool's size, tree cover, and equipment move the number, so treat those figures as a bracket and call 956-677-5087 for a quote based on your actual pool.",
      },
      {
        q: "Why don't pool companies post exact prices online?",
        a: "Because the job varies so much pool to pool — volume, debris load, equipment, and condition can easily double the time a visit takes. A posted flat price would either overcharge easy pools or shortchange hard ones. Market ranges plus a real quote is the honest approach.",
      },
      {
        q: "Is chemical-only service worth the lower price?",
        a: "It can be, if you genuinely keep up with the skimming, brushing, and vacuuming yourself. Texas market figures put chemical-only service around $80–$150 per month. The risk is that the physical cleaning is exactly what slips during busy stretches — and debris left in the pool feeds the algae the chemicals are fighting.",
      },
      {
        q: "Does pool service cost more in the summer?",
        a: "Recurring weekly plans are typically priced as a steady monthly rate year-round, which fits the Valley's nearly year-round swim season. What does spike seasonally is one-off work — green pool recoveries and post-storm cleanups cost the most in the months when demand for them peaks.",
      },
    ],
    related: [
      "rgv-hard-water-pool-guide",
      "why-rgv-pools-turn-green-summer",
      "how-often-clean-pool-filter-rgv",
    ],
    cities: ["mcallen"],
  },
  {
    slug: "how-often-clean-pool-filter-rgv",
    category: "equipment",
    title: "How Often Should You Clean Your Pool Filter in the RGV?",
    metaDescription:
      "In a year-round swim climate, pool filters need cleaning every few months — not once a year. Ask Falcon Pool Services at 956-677-5087.",
    excerpt:
      "Filter-cleaning schedules written for pools that hibernate all winter don't survive the Valley. Here's the year-round-climate schedule, by filter type.",
    datePublished: "2026-06-10",
    sections: [
      {
        blocks: [
          {
            kind: "p",
            text: "Quick answer: in a year-round swim climate like the Rio Grande Valley, plan on deep-cleaning a cartridge filter every three to four months, backwashing a sand or DE filter whenever the pressure gauge tells you to (more on that below), and giving any filter a thorough service at least once a year.",
          },
          {
            kind: "p",
            text: "If that sounds more frequent than what the manual or a national article suggests, it is — and there's a good reason. Most filter-cleaning advice is written for pools that spend four months asleep under a winter cover. Valley pools don't get that nap.",
          },
        ],
      },
      {
        heading: "Why does a year-round swim climate change the schedule?",
        blocks: [
          {
            kind: "p",
            text: "Your filter's workload is measured in months of operation, not calendar years. A pool in Denver might filter water hard for five months and idle the rest; a Valley pool runs ten-plus months at full effort — warmer water, more swimmers, more sunscreen and organic load, plus everything our weather contributes: spring winds full of dust, months of pollen, and the leafy aftermath of every June-to-November storm.",
          },
          {
            kind: "p",
            text: "So when a national guide says to clean the cartridge every six months, translate it: that's six months of work, and a Valley filter packs six months of work into three or four. The schedule isn't stricter here — the year is just longer.",
          },
        ],
      },
      {
        heading: "Cleaning schedule by filter type",
        blocks: [
          {
            kind: "ul",
            items: [
              "Cartridge filters: hose off the cartridges every few weeks during heavy summer use, and do a full deep clean — cartridges out, soaked, and washed pleat by pleat — every 3 to 4 months in our climate. Replace cartridges when the pleats fray, the bands stretch, or cleanings stop restoring good pressure.",
              "Sand filters: backwash whenever pressure rises about 8–10 psi over the clean baseline — in a Valley summer that's typically every few weeks. The sand itself wears smooth over time; most pools need a sand change roughly every 3 to 5 years.",
              "DE filters: backwash on the same pressure rule and recharge with fresh DE afterward. At least once a year, do a full teardown — grids out, cleaned, and inspected — to clear what backwashing leaves behind.",
            ],
          },
        ],
      },
      {
        heading: "Let the pressure gauge set your schedule",
        blocks: [
          {
            kind: "p",
            text: "Calendars are a backstop; the pressure gauge on top of your filter is the real schedule. Note the reading right after a thorough cleaning — that's your clean baseline. As the filter loads up with debris, pressure climbs. When it reads about 8 to 10 psi above the baseline, the filter is choking and it's time to clean, whatever the calendar says.",
          },
          {
            kind: "p",
            text: "This is why two identical filters two streets apart can need totally different schedules. The gauge doesn't care about averages — it tells you what your pool, your trees, and your swimmers are actually doing to your filter.",
          },
        ],
      },
      {
        heading: "Signs your filter is overdue",
        blocks: [
          {
            kind: "ul",
            items: [
              "Cloudy water even though the chemistry tests fine — the chlorine is killing things the filter isn't removing.",
              "Weak flow from the return jets, or an automatic cleaner that's lost its hustle.",
              "Pressure that climbs back to the cleaning threshold within days of a clean — the filter media itself may be worn out.",
              "A pump that sounds strained; pushing water through a clogged filter makes the motor work harder and run hotter.",
              "You honestly can't remember the last cleaning. In this climate, that alone is the answer.",
            ],
          },
        ],
      },
      {
        heading: "When cleaning isn't the answer anymore",
        blocks: [
          {
            kind: "p",
            text: "Filters are wear items. Cartridges lose their filtering ability after enough cleaning cycles, sand rounds off and lets fine debris slide through, and DE grids tear. There's also the supporting cast — o-rings, air relief valves, pressure gauges, multiport valves — that fails quietly and gets blamed on the filter. When cleanings stop fixing the problem, a proper [pump and filter service](/services/pool-pump-filter-service/) sorts out whether you need a deep clean, new media, or a worn part swapped.",
          },
          {
            kind: "p",
            text: "And sometimes the filter was never the culprit: a tired pump can't push enough water to filter properly no matter how clean the cartridge is. If the motor is loud, weak, or cycling oddly, that's a [pool equipment repair](/services/pool-equipment-repair/) question rather than a filter one. Valley filters earn their keep everywhere, but the workload varies street by street — between the construction dust around the new subdivisions in [Edinburg](/locations/edinburg/) and the leaf load under the mature canopies in [Mission](/locations/mission/), the right schedule is always the one your own pressure gauge demands. Not sure what yours is telling you? Call 956-677-5087 and we'll help you read it.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How often should I backwash a sand filter in the RGV?",
        a: "Backwash when the pressure gauge reads about 8–10 psi above its clean baseline. During a Valley summer that typically means every few weeks, and more often after storms or heavy swimming. Avoid backwashing constantly, though — a sand filter actually polishes water best when it's slightly dirty.",
      },
      {
        q: "Can I clean a cartridge filter with just a garden hose?",
        a: "A hose rinse between deep cleans is fine and helpful — spray down each pleat from the top. But rinsing doesn't remove the oils and fine debris packed deep in the pleats, so every 3 to 4 months in our climate the cartridges need a real deep clean with a filter-cleaning solution, or a professional service.",
      },
      {
        q: "How long do filter cartridges last?",
        a: "It depends on workload, and Valley workloads are heavy. When cleanings no longer restore good pressure, the pleats look frayed, or flow stays weak right after a deep clean, the cartridge is done regardless of age. Letting a spent cartridge limp along strains the pump — the more expensive part.",
      },
      {
        q: "What should my filter pressure be?",
        a: "There's no universal number — the correct pressure is your system's own clean baseline, which depends on your pump, plumbing, and filter size. Record the gauge reading right after a thorough cleaning and treat that as zero. Cleaning time is when the gauge runs about 8–10 psi above it.",
      },
    ],
    related: [
      "rgv-hard-water-pool-guide",
      "why-rgv-pools-turn-green-summer",
      "hurricane-season-pool-prep-checklist",
    ],
    cities: ["edinburg", "mission"],
  },
];
