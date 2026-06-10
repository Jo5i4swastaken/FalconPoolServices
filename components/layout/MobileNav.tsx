"use client";

import { useState } from "react";
import Link from "next/link";
import { business, cta } from "@/data/business";
import { Button } from "@/components/ui/Button";
import { CloseIcon, MenuIcon, PhoneIcon } from "@/components/ui/icons";
import type { NavLink } from "@/components/layout/Header";

export function MobileNav({ links }: { links: NavLink[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
        className="flex size-11 items-center justify-center rounded-pebble text-white transition-colors duration-150 hover:bg-white/10"
      >
        {open ? (
          <CloseIcon className="size-6" />
        ) : (
          <MenuIcon className="size-6" />
        )}
      </button>

      {/* Always in the DOM so aria-controls always resolves; `hidden` (not
          conditional render) keeps the toggle/panel ARIA relationship valid
          when closed. */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="absolute inset-x-0 top-full border-t border-white/10 bg-falcon-navy shadow-header"
      >
        <nav aria-label="Main" className="flex flex-col px-4 py-3">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-pebble px-3 py-3 font-semibold text-white/90 transition-colors duration-150 hover:bg-white/10 hover:text-splash-aqua"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col gap-3 px-7 pt-1 pb-6">
          <Button variant="primary" href="/contact/">
            {cta.quote}
          </Button>
          <Button variant="secondary" href={business.phone.href}>
            <PhoneIcon className="size-4" />
            {cta.call}
          </Button>
        </div>
      </div>
    </div>
  );
}
