"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { PhoneIcon } from "@/components/ui/icons";
import { business, cta } from "@/data/business";
import { services } from "@/data/services";

/**
 * Quote form (blueprint §3.17.2). Static export — no API routes — so the
 * form does a plain HTML POST to a static-friendly form service
 * (Formspree-style) configured via `business.formEndpoint`, with a hidden
 * `_next` field redirecting to /thank-you/ on success.
 *
 * TODO-CONFIRM form tooling: `business.formEndpoint` is null (unconfigured).
 * While null, submit is intercepted and an inline click-to-call fallback is
 * shown — we never fake a success state.
 *
 * TODO-CONFIRM photo upload (§3.17.2): the optional "photo of your pool"
 * field is omitted until upload tooling/handling is confirmed.
 */

const cityOptions = [
  ...business.locationCities,
  "Other (Rio Grande Valley)",
];

const serviceOptions = [...services.map((s) => s.name), "Not sure yet"];

const labelClasses = "block font-bold text-falcon-navy";

const fieldClasses =
  "mt-1.5 block min-h-11 w-full rounded-pebble border-2 border-falcon-navy/15 bg-white px-4 py-2.5 text-charcoal placeholder:text-charcoal/45 focus:border-valley-blue focus:outline-2 focus:outline-offset-1 focus:outline-valley-deep";

function RequiredMark() {
  // The `required` attribute carries the semantics; the asterisk is visual.
  return (
    <span aria-hidden className="text-sunset-coral">
      {" "}
      *
    </span>
  );
}

export function ContactForm() {
  const [showFallback, setShowFallback] = useState(false);
  const endpoint = business.formEndpoint;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    if (endpoint === null) {
      event.preventDefault();
      setShowFallback(true);
    }
    // With an endpoint configured this is a plain HTML POST — no JS needed.
  }

  return (
    <form
      action={endpoint ?? undefined}
      method="POST"
      onSubmit={handleSubmit}
      noValidate={false}
      aria-label="Pool service quote request"
    >
      {endpoint !== null && (
        // Formspree-style redirect target after a successful submission.
        <input
          type="hidden"
          name="_next"
          value={`${business.domain}/thank-you/`}
        />
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClasses}>
            Name
            <RequiredMark />
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className={fieldClasses}
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className={labelClasses}>
            Phone
            <RequiredMark />
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            className={fieldClasses}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClasses}>
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            className={fieldClasses}
          />
        </div>
        <div>
          <label htmlFor="contact-city" className={labelClasses}>
            City
          </label>
          <select
            id="contact-city"
            name="city"
            defaultValue=""
            className={fieldClasses}
          >
            <option value="" disabled>
              Choose your city
            </option>
            {cityOptions.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-service" className={labelClasses}>
            Service needed
          </label>
          <select
            id="contact-service"
            name="service"
            defaultValue=""
            className={fieldClasses}
          >
            <option value="" disabled>
              Choose a service
            </option>
            {serviceOptions.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className={labelClasses}>
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            className={fieldClasses}
            placeholder="Tell us what's going on with your pool."
          />
        </div>
      </div>

      <div className="mt-6">
        <Button type="submit" size="lg">
          {cta.quote}
        </Button>
      </div>

      {/* Inline fallback while no form backend exists — announced via
          role="status"; the container always renders so the announcement
          fires reliably when content appears. */}
      <div role="status" aria-live="polite">
        {showFallback && (
          <div className="mt-6 rounded-wave border-2 border-valley-blue bg-pool-foam p-5 sm:p-6">
            <p className="font-semibold leading-relaxed text-falcon-navy">
              Our online form isn&rsquo;t taking submissions just yet — call{" "}
              <a
                href={business.phone.href}
                className="whitespace-nowrap underline decoration-splash-aqua decoration-2 underline-offset-2 hover:text-valley-deep"
              >
                {business.phone.display}
              </a>{" "}
              and a Valley local will take care of you right now.
            </p>
            <Button
              variant="secondary"
              href={business.phone.href}
              className="mt-4"
            >
              <PhoneIcon className="size-5" />
              {cta.call}
            </Button>
          </div>
        )}
      </div>

      {/* §3.0 follow-up promise — TODO-CONFIRM same-day callback; wording
          sources from business.callbackPromise. */}
      <p className="mt-6 text-sm leading-relaxed text-charcoal/70">
        Submit the form and a real person from our Valley team{" "}
        {business.callbackPromise}.
      </p>
    </form>
  );
}
