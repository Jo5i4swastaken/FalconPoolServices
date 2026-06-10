import {
  MapPinIcon,
  PhoneIcon,
  SunIcon,
  WaveIcon,
} from "@/components/ui/icons";
import { business } from "@/data/business";

/**
 * Trust row (blueprint §3.1 S2). Every blueprint stat (years in business,
 * pools serviced, locally-owned story, licensed & insured) is TODO-CONFIRM,
 * so this ships the blueprint's confirmed-fact fallback cards. Swap real
 * stat cards in here once the CTO confirms them — and add the §4.4(4)
 * count-up animation when real numbers exist.
 */
const cityList = `${business.locationCities.slice(0, -1).join(", ")} & ${
  business.locationCities[business.locationCities.length - 1]
}`;

const items: {
  icon: (props: { className?: string }) => React.JSX.Element;
  text: string;
  href?: string;
}[] = [
  { icon: MapPinIcon, text: `Serving ${cityList}` },
  {
    icon: PhoneIcon,
    text: `One local number: ${business.phone.display}`,
    href: business.phone.href,
  },
  { icon: WaveIcon, text: "Covering the whole Rio Grande Valley" },
  { icon: SunIcon, text: "Year-round pool care — no off-season here" },
];

export function TrustRow() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(({ icon: Icon, text, href }) => {
        const inner = (
          <>
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-pool-foam text-valley-blue">
              <Icon className="size-5" />
            </span>
            <span className="font-display font-bold text-falcon-navy">
              {text}
            </span>
          </>
        );
        return (
          <li key={text}>
            {href ? (
              <a
                href={href}
                className="flex h-full items-center gap-3 rounded-wave bg-white p-4 shadow-card transition-shadow duration-150 hover:shadow-card-hover"
              >
                {inner}
              </a>
            ) : (
              <div className="flex h-full items-center gap-3 rounded-wave bg-white p-4 shadow-card">
                {inner}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
