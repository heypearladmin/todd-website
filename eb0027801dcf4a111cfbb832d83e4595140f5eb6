import Image from "next/image";
import Link from "next/link";
import { findListing } from "@/lib/content/listings";
import { homeOfTheWeek } from "@/lib/content/home-of-the-week";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

/**
 * Featured property on the homepage. The property is chosen in
 * lib/content/home-of-the-week.ts; everything shown here comes from the
 * matching entry in lib/content/listings.ts.
 */
export function HomeOfTheWeek() {
  const listing = findListing(homeOfTheWeek.listingSlug);
  if (!listing) return null;

  const stats = [
    { label: "Beds", value: String(listing.bedrooms) },
    { label: "Baths", value: String(listing.bathrooms) },
    { label: "Sq Ft", value: `~${listing.livingAreaSqFt.toLocaleString("en-US")}` },
  ];

  return (
    <section className="section-wrap py-20 md:py-28 lg:py-32" aria-labelledby="home-of-the-week-heading">
      <div className="flex items-center gap-3">
        <span className="tick" aria-hidden />
        <p className="eyebrow">Home of the Week</p>
      </div>
      <div className="mt-10 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Link
          href={`/listings/${listing.slug}`}
          className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-ink/[0.04] shadow-surface ring-1 ring-ink/[0.06] transition-shadow duration-cinema ease-cinema hover:shadow-surface-hover"
        >
          <Image
            src={listing.heroImage.src}
            alt={listing.heroImage.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-cinema ease-cinema group-hover:scale-[1.03]"
          />
        </Link>

        <div>
          <h2 id="home-of-the-week-heading" className="display-lg text-ink">
            {listing.streetAddress}
          </h2>
          <p className="mt-3 text-[0.9375rem] text-ink/60">
            {listing.city}, {listing.state} {listing.zip} · MLS #{listing.mlsNumber}
          </p>
          <p className="display-sm mt-6 text-ink">{currencyFormatter.format(listing.price)}</p>

          <dl className="mt-8 grid max-w-md grid-cols-3 divide-x divide-ink/[0.1] border-y border-ink/[0.1] py-5">
            {stats.map((s) => (
              <div key={s.label} className="px-4 first:pl-0">
                <dt className="caption !text-ink/45">{s.label}</dt>
                <dd className="mt-1 text-[1.25rem] font-medium text-ink">{s.value}</dd>
              </div>
            ))}
          </dl>

          <p className="dek mt-8 max-w-xl">{listing.descriptionHeadline}</p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={homeOfTheWeek.idxUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              View Property on IDX
              <span aria-hidden className="text-base">→</span>
            </a>
            <Link href={`/listings/${listing.slug}`} className="btn-ghost">
              Property details
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
