import Link from "next/link";
import { business, cta, serviceAreaCities } from "@/data/business";
import { locations } from "@/data/locations";
import { services } from "@/data/services";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PhoneIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/Logo";

const companyLinks = [
  { href: "/guarantee/", label: "Our Guarantee" },
  { href: "/about/", label: "About Us" },
  { href: "/blog/", label: "Blog" },
  { href: "/contact/", label: "Contact" },
  { href: "/privacy-policy/", label: "Privacy Policy" },
];

const footerLink =
  "inline-block py-1 text-sm text-white/80 transition-colors duration-150 hover:text-splash-aqua";

export function Footer() {
  const [firstWord, ...restWords] = business.name.split(" ");

  return (
    <footer className="bg-falcon-navy text-white [&_:focus-visible]:outline-splash-aqua">
      <Container className="grid gap-10 py-14 sm:py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-2 rounded-pebble">
            <Logo className="h-9 w-auto" />
            <span className="font-display text-xl font-extrabold tracking-tight">
              {firstWord}{" "}
              <span className="text-splash-aqua">{restWords.join(" ")}</span>
            </span>
          </Link>
          <p className="mt-3 text-white/80">{business.tagline}</p>
          <Button
            variant="secondary"
            size="sm"
            href={business.phone.href}
            className="mt-6"
          >
            <PhoneIcon className="size-4" />
            {cta.call}
          </Button>
          {/* NO street address or email here: business.addresses and
              business.email are unconfirmed (TODO-CONFIRM in data/business.ts).
              Render nothing until confirmed — never invent NAP facts. */}
          {business.email && (
            <p className="mt-4 text-sm text-white/80">
              <a href={`mailto:${business.email}`} className={footerLink}>
                {business.email}
              </a>
            </p>
          )}
        </div>

        <nav aria-label="Services">
          <p className="font-display text-sm font-bold tracking-wide text-splash-aqua uppercase">
            Services
          </p>
          <ul className="mt-3 space-y-0.5">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}/`} className={footerLink}>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Locations">
          <p className="font-display text-sm font-bold tracking-wide text-splash-aqua uppercase">
            Locations
          </p>
          <ul className="mt-3 space-y-0.5">
            {locations.map((l) => (
              <li key={l.slug}>
                <Link href={`/locations/${l.slug}/`} className={footerLink}>
                  {l.city}, {l.state}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
            Proudly serving {business.serviceAreaLabel}:{" "}
            {serviceAreaCities.join(", ")} and nearby communities.
          </p>
        </nav>

        <nav aria-label="Company">
          <p className="font-display text-sm font-bold tracking-wide text-splash-aqua uppercase">
            Company
          </p>
          <ul className="mt-3 space-y-0.5">
            {companyLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={footerLink}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-start justify-between gap-2 py-6 text-sm text-white/60 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </p>
          {/* Footer sign-off — blueprint §4.8 moment of delight #5 */}
          <p className="italic">
            Made in the Rio Grande Valley. Probably while it was 100° out.
          </p>
        </Container>
      </div>
    </footer>
  );
}
