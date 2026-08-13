import Link from "next/link";
import { business, cta } from "@/data/business";
import { Button } from "@/components/ui/Button";
import { PhoneIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/Logo";
import { MobileNav } from "@/components/layout/MobileNav";

export type NavLink = { href: string; label: string };

const navLinks: NavLink[] = [
  { href: "/services/", label: "Services" },
  { href: "/locations/", label: "Locations" },
  { href: "/guarantee/", label: "Guarantee" },
  { href: "/blog/", label: "Blog" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

export function Header() {
  // Derive wordmark parts from the data file — never hardcode the name.
  const [firstWord, ...restWords] = business.name.split(" ");

  return (
    <header className="sticky top-0 z-40 bg-falcon-navy text-white shadow-header [&_:focus-visible]:outline-splash-aqua">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand lockup: falcon-in-droplet mark + wordmark (blueprint §4.2).
            On the navy bar the mark's navy fill drops away and the aqua
            linework carries it. */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 rounded-pebble"
        >
          <Logo className="h-9 w-auto" />
          <span className="font-display text-xl font-extrabold tracking-tight">
            {firstWord}{" "}
            <span className="text-splash-aqua">{restWords.join(" ")}</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-sm font-semibold text-white/90 transition-colors duration-150 hover:bg-white/10 hover:text-splash-aqua"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button variant="secondary" size="sm" href={business.phone.href}>
            <span className="animate-phone-pulse">
              <PhoneIcon className="size-4" />
            </span>
            {cta.call}
          </Button>
          {/* Quote button needs xl width — at lg the nav + call CTA fill the bar */}
          <Button
            variant="primary"
            size="sm"
            href="/contact/"
            className="hidden xl:inline-flex"
          >
            {cta.quote}
          </Button>
        </div>

        <MobileNav links={navLinks} />
      </div>
    </header>
  );
}
