/**
 * Single-weight rounded line icons per blueprint §4.6 — stroke follows
 * currentColor so each icon takes exactly one accent color from its context.
 * No multicolor clip-art, no emoji-as-icons.
 */

type IconProps = {
  className?: string;
};

function iconAttrs(className?: string) {
  return {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    className: className ?? "size-5",
  } as const;
}

export function PhoneIcon({ className }: IconProps) {
  return (
    <svg {...iconAttrs(className)}>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    </svg>
  );
}

export function DropletIcon({ className }: IconProps) {
  return (
    <svg {...iconAttrs(className)}>
      <path d="M12 3c3.5 4.2 6 7.4 6 10.5a6 6 0 0 1-12 0C6 10.4 8.5 7.2 12 3Z" />
    </svg>
  );
}

export function ArrowRightIcon({ className }: IconProps) {
  return (
    <svg {...iconAttrs(className)}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function MenuIcon({ className }: IconProps) {
  return (
    <svg {...iconAttrs(className)}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg {...iconAttrs(className)}>
      <path d="m6 6 12 12" />
      <path d="M18 6 6 18" />
    </svg>
  );
}

/* ---- Phase 3 additions: per-service + section icons (§4.6 style) ---- */

export function CheckIcon({ className }: IconProps) {
  return (
    <svg {...iconAttrs(className)}>
      <path d="m5 13 4 4L19 7" />
    </svg>
  );
}

export function MapPinIcon({ className }: IconProps) {
  return (
    <svg {...iconAttrs(className)}>
      <path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function SunIcon({ className }: IconProps) {
  return (
    <svg {...iconAttrs(className)}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2.5" />
      <path d="M12 19v2.5" />
      <path d="M2.5 12H5" />
      <path d="M19 12h2.5" />
      <path d="m5.3 5.3 1.8 1.8" />
      <path d="m16.9 16.9 1.8 1.8" />
      <path d="m18.7 5.3-1.8 1.8" />
      <path d="m7.1 16.9-1.8 1.8" />
    </svg>
  );
}

export function WaveIcon({ className }: IconProps) {
  return (
    <svg {...iconAttrs(className)}>
      <path d="M3 9c2.25-2.5 4.5-2.5 6.75 0S14.25 11.5 16.5 9 20.25 6.5 21 7.3" />
      <path d="M3 15c2.25-2.5 4.5-2.5 6.75 0s4.5 2.5 6.75 0 3.75-2.5 4.5-1.7" />
    </svg>
  );
}

/** Skimmer net on a pole — weekly pool cleaning */
export function SkimmerIcon({ className }: IconProps) {
  return (
    <svg {...iconAttrs(className)}>
      <path d="m3 21 8.2-8.2" />
      <circle cx="15.5" cy="8.5" r="5" />
      <path d="M13 6.2c1.6 1.5 3.4 3.3 4.9 4.9" />
      <path d="M11.9 9.4c1 .9 1.9 1.8 2.8 2.8" />
    </svg>
  );
}

/** Sparkle — one-time / party-ready cleaning */
export function SparkleIcon({ className }: IconProps) {
  return (
    <svg {...iconAttrs(className)}>
      <path d="M12 4l1.7 4.8L18.5 10.5l-4.8 1.7L12 17l-1.7-4.8L5.5 10.5l4.8-1.7L12 4Z" />
      <path d="M18.5 16.5v4" />
      <path d="M16.5 18.5h4" />
    </svg>
  );
}

/** Circular recovery arrow — green-to-clean */
export function RecoverIcon({ className }: IconProps) {
  return (
    <svg {...iconAttrs(className)}>
      <path d="M3 4v5h5" />
      <path d="M3.5 9A9 9 0 1 1 6 18.5" />
      <path d="M12 8.5c1.6 1.9 2.75 3.4 2.75 4.85a2.75 2.75 0 0 1-5.5 0c0-1.45 1.15-2.95 2.75-4.85Z" />
    </svg>
  );
}

/** Wrench — equipment repair */
export function WrenchIcon({ className }: IconProps) {
  return (
    <svg {...iconAttrs(className)}>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" />
    </svg>
  );
}

/** Pressure gauge — pump & filter service */
export function GaugeIcon({ className }: IconProps) {
  return (
    <svg {...iconAttrs(className)}>
      <path d="M5.2 18.5a9 9 0 1 1 13.6 0" />
      <path d="M12 13.5 15.5 9" />
      <circle cx="12" cy="14" r="1" />
    </svg>
  );
}

/** Magnifier over water — leak detection */
export function SearchWaterIcon({ className }: IconProps) {
  return (
    <svg {...iconAttrs(className)}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
      <path d="M7.5 11c1-.9 2-.9 3 0s2 .9 3 0" />
    </svg>
  );
}

/** Clipboard with check — inspections */
export function ClipboardCheckIcon({ className }: IconProps) {
  return (
    <svg {...iconAttrs(className)}>
      <rect x="5" y="4.5" width="14" height="17" rx="2" />
      <path d="M9 4.5a3 3 0 0 1 6 0" />
      <path d="m9 13.5 2.25 2.25L15.5 11" />
    </svg>
  );
}

/** Building over a wave — commercial pools */
export function BuildingIcon({ className }: IconProps) {
  return (
    <svg {...iconAttrs(className)}>
      <path d="M6 17V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v12" />
      <path d="M10 8h.01" />
      <path d="M14 8h.01" />
      <path d="M10 12h.01" />
      <path d="M14 12h.01" />
      <path d="M3 19.5c2.25-2.5 4.5-2.5 6.75 0s4.5 2.5 6.75 0c1.5-1.67 3-2.17 4.5-1.5" />
    </svg>
  );
}

/** Shield with droplet — the guarantee */
export function ShieldDropletIcon({ className }: IconProps) {
  return (
    <svg {...iconAttrs(className)}>
      <path d="M12 21c-5-2-8-5.5-8-10.5V6l8-3 8 3v4.5C20 15.5 17 19 12 21Z" />
      <path d="M12 8c1.5 1.8 2.5 3.1 2.5 4.4a2.5 2.5 0 0 1-5 0C9.5 11.1 10.5 9.8 12 8Z" />
    </svg>
  );
}
