"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { business, cta } from "@/data/business";
import { PhoneIcon } from "@/components/ui/icons";

/**
 * Mobile sticky call bar — blueprint §4.7 spec.
 * Fixed bottom, <1024px only, 56px + safe-area inset, appears after 300px
 * scroll. Body bottom padding below lg is reserved in globals.css so the bar
 * never covers footer content.
 * "Get a Quote" (cta.quoteShort) is the only permitted CTA label deviation.
 */
export function MobileCallBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // TODO(Phase 5): fire GA4 call_click / quote_click events per §4.7, and
  // suppress the bar while a form input has focus (keyboard open).
  return (
    <div
      // `inert` removes the hidden bar from focus order AND the a11y tree in
      // one shot (no aria-hidden + per-link tabIndex juggling, which audit
      // tools flag as focusable-inside-aria-hidden).
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-50 flex shadow-header transition-transform duration-300 ease-water lg:hidden ${
        visible ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
    >
      <a
        href={business.phone.href}
        className="flex h-[calc(3.5rem+env(safe-area-inset-bottom))] w-3/5 items-center justify-center gap-2 bg-sunset-orange pb-[env(safe-area-inset-bottom)] font-bold text-charcoal focus-visible:outline-splash-aqua"
      >
        <PhoneIcon className="size-5" />
        {cta.call}
      </a>
      <Link
        href="/contact/"
        className="flex h-[calc(3.5rem+env(safe-area-inset-bottom))] w-2/5 items-center justify-center bg-falcon-navy pb-[env(safe-area-inset-bottom)] font-bold text-white focus-visible:outline-splash-aqua"
      >
        {cta.quoteShort}
      </Link>
    </div>
  );
}
