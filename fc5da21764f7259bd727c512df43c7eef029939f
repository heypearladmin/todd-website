"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { listings } from "@/lib/content/listings";
import { homeOfTheWeek } from "@/lib/content/home-of-the-week";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const WIDGET_SCRIPT_ID = "idxwidgetsrc-169131";
const WIDGET_ELEMENT_ID = "idx-listings-showcase-169131";
const WIDGET_SRC = "https://todd.homesforeveryday.com/idx/widgets/169131";
const IDX_DOMAIN = "todd.homesforeveryday.com";

/**
 * TEMPORARY: the IDX Broker widget below is currently broken (see internal
 * notes). While true, this renders a manually-built listings grid instead —
 * the listings in lib/content/listings.ts. Flip back to false to restore the
 * live IDX widget exactly as it was; none of the widget code below has been
 * removed.
 */
const IDX_TEMPORARILY_DISABLED = true;

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

// The Home of the Week gets its own homepage section, so it is left out of
// this grid. (/listings and the property pages still include it.)
const gridListings = listings.filter((l) => l.slug !== homeOfTheWeek.listingSlug);

function ManualListingsGrid() {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {gridListings.map((listing) => (
        <Link
          key={listing.slug}
          href={`/listings/${listing.slug}`}
          className="card-surface group block"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <Image
              src={listing.heroImage.src}
              alt={listing.heroImage.alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-cinema ease-cinema group-hover:scale-[1.04]"
            />
          </div>
          <div className="p-6">
            <p className="display-sm text-ink">{currencyFormatter.format(listing.price)}</p>
            <p className="mt-2 text-[0.9375rem] text-ink/65">
              {listing.streetAddress}, {listing.city}, {listing.state}
            </p>
            <p className="mt-3 text-[0.8125rem] font-medium tracking-wide text-ink/50">
              {listing.bedrooms} bed · {listing.bathrooms} bath · {listing.lotSizeAcres} acres
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}

/**
 * Renders Todd's official IDX Broker Listings Showcase widget (id 169131).
 *
 * The widget script inserts its own <idx-listings-showcase> element via
 * `document.getElementById(WIDGET_SCRIPT_ID).before(...)`, i.e. relative to
 * its own <script> tag's DOM position — not via next/script, which always
 * appends to the end of <body> regardless of JSX position. The script tag
 * has to be a real DOM node inside this component's container for the
 * widget to render here instead of at the bottom of the page.
 */
export function FeaturedListings() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (IDX_TEMPORARILY_DISABLED) return;

    const container = containerRef.current;
    if (!container) return;

    // Defensive cleanup in case a prior mount (React StrictMode double-invoke,
    // or client-side back/forward navigation) left a stale instance behind.
    document.getElementById(WIDGET_SCRIPT_ID)?.remove();
    document.getElementById(WIDGET_ELEMENT_ID)?.remove();

    const script = document.createElement("script");
    script.id = WIDGET_SCRIPT_ID;
    script.src = WIDGET_SRC;
    script.type = "text/javascript";
    script.setAttribute("charset", "UTF-8");
    container.appendChild(script);

    function onClick(e: MouseEvent) {
      const anchor = e
        .composedPath()
        .find((el): el is HTMLAnchorElement => el instanceof HTMLAnchorElement && !!el.href);
      if (!anchor || !anchor.href.includes(IDX_DOMAIN)) return;

      window.gtag?.("event", "listing_click", {
        agent: "todd",
        destination: "todd_idx",
        listing_url: anchor.href,
        page_url: window.location.href,
      });
    }

    // Capture phase: the widget renders inside an open shadow root, so this
    // still sees the click via composedPath(). No preventDefault — the
    // widget's own navigation is left completely untouched.
    container.addEventListener("click", onClick, { capture: true });

    return () => {
      container.removeEventListener("click", onClick, { capture: true });
      document.getElementById(WIDGET_SCRIPT_ID)?.remove();
      document.getElementById(WIDGET_ELEMENT_ID)?.remove();
    };
  }, []);

  if (IDX_TEMPORARILY_DISABLED) {
    return <ManualListingsGrid />;
  }

  return <div ref={containerRef} className="min-h-[420px] w-full" />;
}
