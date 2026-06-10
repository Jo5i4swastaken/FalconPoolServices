import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";

/**
 * Sitewide button matching the locked 4-label CTA system (blueprint §3.0).
 * Pass labels from `cta` in data/business.ts — never invent button copy.
 *
 * - primary   → "Request a Free Quote" (Sunset Orange)
 * - secondary → "Call 956-677-5087" (works on navy and light backgrounds)
 * - tertiary  → "See Plans & Pricing" (text link)
 * - card      → "Learn More" (card-level only, never a page's primary CTA)
 *
 * Non-obvious constraint: primary uses Charcoal text, not white — white on
 * #f4793b is ~2.7:1 (fails WCAG AA); Charcoal passes at ~4.9:1.
 */

type ButtonVariant = "primary" | "secondary" | "tertiary" | "card";
type ButtonSize = "sm" | "md" | "lg";

type BaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
};

export type ButtonProps =
  | (BaseProps & { href: string } & Omit<
        React.ComponentPropsWithoutRef<"a">,
        "href" | "className" | "children"
      >)
  | (BaseProps & { href?: undefined } & Omit<
        React.ComponentPropsWithoutRef<"button">,
        "className" | "children"
      >);

/* `ripple` is the §4.4(1) CSS-only press effect from globals.css. */
const solidBase =
  "ripple inline-flex items-center justify-center gap-2 rounded-full font-bold whitespace-nowrap transition duration-150 ease-water active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2";

const variantClasses: Record<ButtonVariant, string> = {
  primary: `${solidBase} bg-sunset-orange text-charcoal shadow-card hover:-translate-y-0.5 hover:shadow-card-hover hover:brightness-105 focus-visible:outline-valley-deep`,
  secondary: `${solidBase} border-2 border-valley-blue bg-white text-falcon-navy hover:-translate-y-0.5 hover:bg-pool-foam hover:shadow-card focus-visible:outline-splash-aqua`,
  tertiary:
    "inline-flex min-h-11 items-center gap-1.5 font-bold text-valley-deep underline decoration-splash-aqua decoration-2 underline-offset-4 transition-colors duration-150 hover:text-falcon-navy hover:decoration-valley-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-valley-deep",
  card: "group/btn inline-flex min-h-11 items-center gap-1.5 font-bold text-valley-deep transition-colors duration-150 hover:text-falcon-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-valley-deep",
};

/* ≥44px touch targets on every size (min-h-11 = 44px). */
const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-11 px-4 text-sm",
  md: "min-h-11 px-6 text-base",
  lg: "min-h-12 px-8 text-lg",
};

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className } = props;
  const isSolid = variant === "primary" || variant === "secondary";
  const classes = [
    variantClasses[variant],
    isSolid ? sizeClasses[size] : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {props.children}
      {variant === "card" && (
        <ArrowRightIcon className="size-4 transition-transform duration-150 ease-water group-hover/btn:translate-x-0.5" />
      )}
    </>
  );

  if (props.href !== undefined) {
    const { variant: _v, size: _s, className: _c, href, children: _ch, ...anchor } = props;
    if (href.startsWith("/")) {
      return (
        <Link href={href} className={classes} {...anchor}>
          {content}
        </Link>
      );
    }
    return (
      <a href={href} className={classes} {...anchor}>
        {content}
      </a>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, ...button } = props;
  return (
    <button className={classes} {...button}>
      {content}
    </button>
  );
}
