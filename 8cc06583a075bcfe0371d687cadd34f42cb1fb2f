import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findListing, getAllListingSlugs } from "@/lib/content/listings";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, singleFamilyResidenceListingSchema } from "@/lib/seo/schemas";

type Params = { slug: string };

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const numberFormatter = new Intl.NumberFormat("en-US");

export async function generateStaticParams() {
  return getAllListingSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const listing = findListing(slug);
  if (!listing) return {};

  const fullAddress = `${listing.streetAddress}, ${listing.city}, ${listing.state} ${listing.zip}`;
  const title = `${fullAddress} | ${currencyFormatter.format(listing.price)} | ${site.brand}`;
  const description = `${listing.bedrooms} bed, ${listing.bathrooms} bath, ${numberFormatter.format(listing.livingAreaSqFt)} sq ft home on ${listing.lotSizeAcres} acres at ${fullAddress}. Listed at ${currencyFormatter.format(listing.price)}. MLS #${listing.mlsNumber}.`;
  const url = `${site.websiteUrl}/listings/${listing.slug}`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      images: [{ url: `${site.websiteUrl}${listing.heroImage.src}`, width: 1200, height: 800, alt: listing.heroImage.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${site.websiteUrl}${listing.heroImage.src}`],
    },
  };
}

export default async function ListingPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const listing = findListing(slug);
  if (!listing) notFound();

  const fullAddress = `${listing.streetAddress}, ${listing.city}, ${listing.state} ${listing.zip}`;
  const pricePerSqFt = Math.round(listing.price / listing.livingAreaSqFt);

  const stats = [
    { label: "Price", value: currencyFormatter.format(listing.price) },
    { label: "Bedrooms", value: String(listing.bedrooms) },
    { label: "Bathrooms", value: String(listing.bathrooms) },
    { label: "Living area", value: `${numberFormatter.format(listing.livingAreaSqFt)} sq ft` },
    { label: "Lot size", value: `${listing.lotSizeAcres} acres` },
  ];

  const details = [
    {
      label: "Status",
      value: listing.status === "Active" || listing.status === "Price Change" ? "For sale" : listing.status,
    },
    { label: "Price", value: currencyFormatter.format(listing.price) },
    { label: "Price per sq ft", value: `≈ ${currencyFormatter.format(pricePerSqFt)}` },
    { label: "Bedrooms", value: String(listing.bedrooms) },
    { label: "Bathrooms", value: String(listing.bathrooms) },
    { label: "Living area", value: `${numberFormatter.format(listing.livingAreaSqFt)} sq ft` },
    { label: "Lot size", value: `${listing.lotSizeAcres} acres` },
    ...(listing.yearBuilt ? [{ label: "Year built", value: String(listing.yearBuilt) }] : []),
    { label: "MLS #", value: listing.mlsNumber },
  ];

  return (
    <>
      <JsonLd
        schema={
          singleFamilyResidenceListingSchema({
            streetAddress: listing.streetAddress,
            city: listing.city,
            state: listing.state,
            zip: listing.zip,
            description: listing.description[0],
            urlPath: `/listings/${listing.slug}`,
            imageUrls: listing.gallery.map((img) => img.src),
            price: listing.price,
            bedrooms: listing.bedrooms,
            bathrooms: listing.bathrooms,
            livingAreaSqFt: listing.livingAreaSqFt,
            lotSizeAcres: listing.lotSizeAcres,
          }) as Record<string, unknown>
        }
      />
      <JsonLd
        schema={
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: fullAddress, href: `/listings/${listing.slug}` },
          ]) as Record<string, unknown>
        }
      />
      <main id="main" className="bg-paper">
        {/* hero */}
        <section className="relative isolate overflow-hidden bg-ink text-paper">
          <div className="absolute inset-0 -z-10">
            <Image
              src={listing.heroImage.src}
              alt={listing.heroImage.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/55 to-ink/10"
          />
          <div className="section-wrap relative py-24 pt-32 md:py-32 md:pt-40 lg:py-40 lg:pt-48">
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="caption !text-paper transition-colors duration-cinema ease-cinema hover:!text-paper/80"
              >
                Home
              </Link>
              <span aria-hidden className="h-px w-6 bg-paper/60" />
              <span className="caption !text-paper">Featured listing</span>
            </div>
            <h1 className="display-xl mt-6 max-w-4xl !text-paper">{fullAddress}</h1>
            <p className="dek mt-6 !text-paper/85">
              {currencyFormatter.format(listing.price)} · MLS #{listing.mlsNumber}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link href={site.contactPath} className="btn-on-dark">
                Schedule a tour
                <span aria-hidden className="text-base">→</span>
              </Link>
              <a href={site.phoneHref} className="editorial-link editorial-link-light text-sm font-medium tracking-wide">
                {site.phone}
              </a>
            </div>
          </div>
        </section>

        {/* quick stats */}
        <section className="section-wrap border-b border-ink/[0.07] py-10">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-5">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="display-sm text-ink">{stat.value}</p>
                <p className="mt-1 text-[0.8125rem] font-medium tracking-wide text-ink/55">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* description */}
        <section className="section-wrap py-20 md:py-28">
          <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="tick" aria-hidden />
                <p className="eyebrow">About this property</p>
              </div>
              <h2 className="display-lg mt-6 text-ink">
                {listing.descriptionHeadline}
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 space-y-5">
              {listing.description.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="text-[1.0625rem] leading-[1.78] text-ink/75">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* features */}
        <section className="section-wrap border-t border-ink/[0.07] py-20 md:py-28">
          <div className="flex items-center gap-3">
            <span className="tick" aria-hidden />
            <p className="eyebrow">Key features</p>
          </div>
          <h2 className="display-lg mt-6 text-ink">What makes this property stand out.</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {listing.features.map((feature) => (
              <li
                key={feature}
                className="flex gap-3 rounded-[20px] border border-ink/[0.08] bg-paper p-5 shadow-surface"
              >
                <span aria-hidden className="mt-[0.45em] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                <span className="text-[0.9375rem] leading-[1.65] text-ink/75">{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* gallery */}
        <section className="section-wrap border-t border-ink/[0.07] py-20 md:py-28">
          <div className="flex items-center gap-3">
            <span className="tick" aria-hidden />
            <p className="eyebrow">Gallery</p>
          </div>
          <h2 className="display-lg mt-6 text-ink">All {listing.gallery.length} photos.</h2>
          <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
            {listing.gallery.map((image, i) => (
              <a
                key={image.src}
                href={image.src}
                target="_blank"
                rel="noopener noreferrer"
                className="card-surface block break-inside-avoid"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={800}
                  height={533}
                  loading={i < 4 ? "eager" : "lazy"}
                  className="h-auto w-full object-cover transition-transform duration-cinema ease-cinema hover:scale-[1.02]"
                />
              </a>
            ))}
          </div>
        </section>

        {/* community amenities */}
        {listing.communityAmenities && (
          <section className="section-wrap border-t border-ink/[0.07] py-20 md:py-28">
            <div className="flex items-center gap-3">
              <span className="tick" aria-hidden />
              <p className="eyebrow">The community</p>
            </div>
            <h2 className="display-lg mt-6 text-ink">
              Life in {listing.communityAmenities.communityName}.
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {listing.communityAmenities.images.map((image) => (
                <div key={image.src} className="card-surface relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            {listing.communityAmenities.neighborhoodPath && (
              <Link
                href={listing.communityAmenities.neighborhoodPath}
                className="mt-8 inline-flex items-center gap-2.5 text-sm font-medium text-primary transition-colors duration-300 ease-editorial hover:text-copper"
              >
                Read the full {listing.communityAmenities.communityName} neighborhood guide
                <span aria-hidden>→</span>
              </Link>
            )}
          </section>
        )}

        {/* details */}
        <section className="section-wrap border-t border-ink/[0.07] py-20 md:py-28">
          <div className="flex items-center gap-3">
            <span className="tick" aria-hidden />
            <p className="eyebrow">Property details</p>
          </div>
          <h2 className="display-lg mt-6 text-ink">The specifics.</h2>
          <dl className="mt-10 grid gap-x-10 gap-y-0 divide-y divide-ink/[0.07] sm:grid-cols-2">
            {details.map((d) => (
              <div key={d.label} className="flex items-center justify-between gap-6 py-4">
                <dt className="text-[0.9375rem] text-ink/55">{d.label}</dt>
                <dd className="text-[0.9375rem] font-medium text-ink">{d.value}</dd>
              </div>
            ))}
          </dl>
          {listing.floorPlanImage && (
            <div className="mt-10 max-w-xl">
              <p className="mb-3 text-[0.8125rem] font-medium tracking-wide text-ink/55">Floor plan</p>
              <div className="card-surface overflow-hidden">
                <Image
                  src={listing.floorPlanImage.src}
                  alt={listing.floorPlanImage.alt}
                  width={1200}
                  height={900}
                  className="h-auto w-full"
                />
              </div>
            </div>
          )}
          {listing.detailsPending.length > 0 && (
            <p className="mt-8 max-w-2xl text-[0.875rem] leading-[1.7] text-ink/50">
              Additional details — {listing.detailsPending.join(", ").toLowerCase()} — are not yet
              available and will be added once confirmed. Contact Todd for the full listing sheet.
            </p>
          )}
        </section>

        {/* cta */}
        <section className="relative isolate overflow-hidden bg-paper-deep py-20 md:py-28">
          <div aria-hidden className="paper-grain pointer-events-none absolute inset-0 opacity-60" />
          <div className="section-wrap relative">
            <div className="grid gap-y-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-3">
                  <span className="tick" aria-hidden />
                  <p className="eyebrow">Interested in this property?</p>
                </div>
                <h2 className="display-lg mt-6 text-ink">
                  Let&apos;s get you inside {listing.streetAddress}.
                </h2>
                <p className="dek mt-6 max-w-[42rem]">
                  Reach out to schedule a private tour or ask any question about this property —
                  no pressure, just straight answers.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-5 lg:col-span-4 lg:justify-end">
                <Link href={site.contactPath} className="btn-primary">
                  Contact Todd
                  <span aria-hidden className="text-base">→</span>
                </Link>
                <a href={site.phoneHref} className="editorial-link text-sm font-medium tracking-wide">
                  {site.phone}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
