import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { listings } from "@/lib/content/listings";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/seo/schemas";
import { site } from "@/lib/site";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export const metadata: Metadata = {
  title: { absolute: "Active Listings — Todd Spencer" },
  description:
    "Browse Todd Spencer's current property listings in New Braunfels and the surrounding Texas Hill Country.",
  alternates: {
    canonical: `${site.websiteUrl}/listings`,
  },
  openGraph: {
    title: "Active Listings · Todd Spencer",
    description:
      "Browse Todd Spencer's current property listings in New Braunfels and the surrounding Texas Hill Country.",
    url: `${site.websiteUrl}/listings`,
    type: "website",
    images: [{ url: "https://todd-spencer.com/images/og-todd-spencer-new-braunfels.jpg", width: 1200, height: 630, alt: "Todd Spencer — New Braunfels Real Estate Agent" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Active Listings — Todd Spencer",
    description: "Browse Todd Spencer's current property listings in New Braunfels and the Texas Hill Country.",
    images: ["https://todd-spencer.com/images/og-todd-spencer-new-braunfels.jpg"],
  },
};

export default function ListingsIndexPage() {
  return (
    <>
      <JsonLd
        schema={
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Listings", href: "/listings" },
          ]) as Record<string, unknown>
        }
      />
      <main id="main" className="bg-paper">
        <section className="section-wrap py-20 md:py-28 lg:py-32">
          <div className="flex items-center gap-3">
            <span className="tick" aria-hidden />
            <p className="eyebrow">On the market now</p>
          </div>
          <h1 className="display-lg mt-6 max-w-3xl text-ink">Active listings.</h1>
          <p className="dek mt-8">
            Todd&apos;s current properties available for sale in New Braunfels and the surrounding Hill Country.
          </p>
          <a
            href={site.idxSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-8 inline-flex"
          >
            Search all homes for sale
            <span aria-hidden className="text-base">→</span>
          </a>

          {listings.length > 0 ? (
            <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:gap-y-20">
              {listings.map((listing) => (
                <Link key={listing.slug} href={`/listings/${listing.slug}`} className="group block">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-ink/[0.04] shadow-surface ring-1 ring-ink/[0.06] transition-shadow duration-cinema ease-cinema group-hover:shadow-surface-hover">
                    <Image
                      src={listing.heroImage.src}
                      alt={listing.heroImage.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-cinema ease-cinema group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-ink/[0.08] to-transparent"
                    />
                  </div>
                  <div className="mt-6 flex flex-col gap-3">
                    <div className="flex items-baseline justify-between gap-4">
                      <h2 className="display-sm text-ink">{currencyFormatter.format(listing.price)}</h2>
                      <span className="caption !text-ink/45">{listing.city}, {listing.state}</span>
                    </div>
                    <p className="text-[0.9375rem] leading-[1.7] text-ink/65">
                      {listing.streetAddress} · {listing.bedrooms} bed · {listing.bathrooms} bath ·{" "}
                      {listing.lotSizeAcres} acres
                    </p>
                    <span className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors duration-cinema ease-cinema group-hover:text-copper">
                      View listing
                      <span aria-hidden className="block h-px w-8 bg-primary transition-all duration-cinema ease-cinema group-hover:w-12 group-hover:bg-copper" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="mt-16 max-w-xl text-[1.0625rem] leading-[1.78] text-ink/65">
              No active listings are posted here right now. Contact Todd directly for current inventory.
            </p>
          )}
        </section>
      </main>
    </>
  );
}
