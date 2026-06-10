"use client";

/**
 * RgvMap — interactive Leaflet + OpenStreetMap map of the Rio Grande Valley
 * with exactly three pins (McAllen, Edinburg, Mission), for /locations/.
 *
 * Constraints honored here:
 * - NO paid map APIs, NO API keys — public OSM tile server only, with the
 *   required OpenStreetMap attribution.
 * - Static-export safe: Leaflet JS is imported lazily inside an effect and
 *   never touches `window` during render/SSR. Only the CSS is imported
 *   statically.
 * - Core Web Vitals facade: a fixed-height pool-foam placeholder renders
 *   first (zero CLS) and Leaflet only initializes when the container scrolls
 *   within ~300px of the viewport (IntersectionObserver; immediate init if
 *   IO is unavailable).
 * - Bounded strictly to the Valley: maxBounds + viscosity 1.0, minZoom 9,
 *   maxZoom 14. Scroll-wheel zoom off so page scroll is never hijacked
 *   (zoom control + dragging + keyboard nav stay on).
 * - Pin/popup facts come from data/locations.ts and data/business.ts —
 *   nothing hardcoded. Pins are falcon-navy with a splash-aqua accent
 *   (orange is reserved for CTAs).
 * - Stacking: Leaflet panes/controls use z-index up to ~1000 and the site
 *   header is sticky z-40, so the wrapper is `relative z-0 isolate` to keep
 *   the map from ever floating over the header.
 */

import "leaflet/dist/leaflet.css";

import { useEffect, useRef, useState } from "react";
import type { Map as LeafletMapInstance } from "leaflet";

import { locations, type Location } from "@/data/locations";
import { business, cta } from "@/data/business";

/** RGV bounding box — the user cannot pan/zoom outside the Valley. */
const RGV_BOUNDS: [[number, number], [number, number]] = [
  [25.75, -99.1],
  [26.65, -96.9],
];

/**
 * Brand map pin: falcon-navy body, white outline for tile contrast,
 * splash-aqua droplet center. Inline SVG so no marker PNGs are needed
 * (Leaflet's default marker asset URLs break under bundling anyway).
 */
const PIN_SVG = `
<svg width="34" height="44" viewBox="0 0 34 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
  <path d="M17 1C9.27 1 3 7.27 3 15c0 10.4 11.3 23.8 13.2 26.1a1.05 1.05 0 0 0 1.6 0C19.7 38.8 31 25.4 31 15 31 7.27 24.73 1 17 1Z" fill="#13405e" stroke="#ffffff" stroke-width="2"/>
  <path d="M17 9.5c2.6 3 4.5 5.2 4.5 7.4a4.5 4.5 0 1 1-9 0c0-2.2 1.9-4.4 4.5-7.4Z" fill="#4fc9e8"/>
</svg>`;

/** Compact branded popup: bold city, Learn More link, click-to-call. */
function popupHtml(loc: Location): string {
  return `
<div style="min-width:170px;font-family:inherit;line-height:1.45">
  <p style="margin:0 0 4px;font-size:0.95rem;font-weight:700;color:#13405e">${loc.city}, ${loc.state}</p>
  <p style="margin:0;font-size:0.85rem">
    <a href="/locations/${loc.slug}/" style="color:#156a96;font-weight:600">${cta.learnMore}</a>
    <span style="color:#6b7280" aria-hidden="true"> &middot; </span>
    <a href="${business.phone.href}" style="color:#156a96;font-weight:600;white-space:nowrap">${business.phone.display}</a>
  </p>
</div>`;
}

export function RgvMap({ className }: { className?: string }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMapInstance | null>(null);
  const [mapReady, setMapReady] = useState(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    // React 19 strict mode runs effects twice in dev: `cancelled` aborts the
    // in-flight async init from the first pass, and the mapRef guard prevents
    // a second Leaflet instance on the same container.
    let cancelled = false;
    let observer: IntersectionObserver | null = null;

    async function init() {
      if (cancelled || mapRef.current || !mapContainerRef.current) return;

      const L = (await import("leaflet")).default;
      if (cancelled || mapRef.current || !mapContainerRef.current) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const map = L.map(mapContainerRef.current, {
        // Page scroll must never be hijacked; zoom control, dragging and
        // Leaflet's default keyboard navigation remain enabled.
        scrollWheelZoom: false,
        minZoom: 9,
        maxZoom: 14,
        maxBounds: L.latLngBounds(RGV_BOUNDS),
        maxBoundsViscosity: 1.0,
        zoomAnimation: !reducedMotion,
        fadeAnimation: !reducedMotion,
        markerZoomAnimation: !reducedMotion,
      });
      mapRef.current = map;

      // Public OSM tiles — no API key. Attribution is required by OSM.
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 14,
      }).addTo(map);

      const pinIcon = L.divIcon({
        html: PIN_SVG,
        className: "", // drop Leaflet's default white-box divIcon styling
        iconSize: [34, 44],
        iconAnchor: [17, 43],
        popupAnchor: [0, -40],
      });

      const pinLatLngs: [number, number][] = [];
      for (const loc of locations) {
        const latLng: [number, number] = [loc.coords.lat, loc.coords.lng];
        pinLatLngs.push(latLng);
        L.marker(latLng, {
          icon: pinIcon,
          title: `${loc.city}, ${loc.state}`,
          alt: `Falcon Pool Services — ${loc.city}, ${loc.state}`,
        })
          .addTo(map)
          .bindPopup(popupHtml(loc));
      }

      // Initial view: all three pins with generous padding.
      map.fitBounds(L.latLngBounds(pinLatLngs), { padding: [56, 56] });

      map.whenReady(() => {
        if (!cancelled) setMapReady(true);
      });
    }

    if (typeof IntersectionObserver === "undefined") {
      // No IO support → skip the facade and init immediately.
      void init();
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect();
            observer = null;
            void init();
          }
        },
        { rootMargin: "300px" },
      );
      observer.observe(wrapper);
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      mapRef.current?.remove();
      mapRef.current = null;
      setMapReady(false);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      role="region"
      aria-label="Map of Falcon Pool Services locations in the Rio Grande Valley"
      // z-0 + isolate: Leaflet panes/controls (z-index up to ~1000) must stay
      // below the sticky site header (z-40). Fixed heights → zero CLS.
      className={`relative isolate z-0 h-[420px] overflow-hidden rounded-wave shadow-card sm:h-[480px] ${
        className ?? ""
      }`}
    >
      <div
        ref={mapContainerRef}
        className="absolute inset-0 h-full w-full bg-pool-foam"
      />

      {/* Facade placeholder — shown until Leaflet is initialized. z above
          Leaflet's internal panes/controls (~1000) within this isolated
          stacking context only. */}
      {!mapReady && (
        <div className="absolute inset-0 z-[1100] flex flex-col items-center justify-center gap-3 bg-pool-foam">
          <svg
            width="40"
            height="52"
            viewBox="0 0 34 44"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            focusable="false"
            className="animate-pulse"
          >
            <path
              d="M17 1C9.27 1 3 7.27 3 15c0 10.4 11.3 23.8 13.2 26.1a1.05 1.05 0 0 0 1.6 0C19.7 38.8 31 25.4 31 15 31 7.27 24.73 1 17 1Z"
              fill="#13405e"
            />
            <path
              d="M17 9.5c2.6 3 4.5 5.2 4.5 7.4a4.5 4.5 0 1 1-9 0c0-2.2 1.9-4.4 4.5-7.4Z"
              fill="#4fc9e8"
            />
          </svg>
          <p className="text-sm font-semibold text-falcon-navy">
            Loading the Valley map&hellip;
          </p>
        </div>
      )}
    </div>
  );
}
