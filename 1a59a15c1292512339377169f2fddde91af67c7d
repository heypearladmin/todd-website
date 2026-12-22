import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { insightCards, getPublishedPosts } from "@/lib/home-content";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/seo/schemas";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "New Braunfels Real Estate Journal — Local Guides by Todd Spencer" },
  description:
    "Flood zones, school districts, commute times, river life, and what homes actually cost — honest field notes for buyers and newcomers to New Braunfels, TX.",
  alternates: {
    canonical: `${site.websiteUrl}/blog`,
  },
  openGraph: {
    title: "New Braunfels Real Estate Journal — Todd Spencer",
    description:
      "Flood zones, school districts, commute times, river life, and what homes actually cost — honest field notes for buyers and newcomers to New Braunfels, TX.",
    url: `${site.websiteUrl}/blog`,
    type: "website",
    images: [{ url: "https://todd-spencer.com/images/og-todd-spencer-new-braunfels.jpg", width: 1200, height: 630, alt: "Todd Spencer — New Braunfels Real Estate Agent" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "New Braunfels Real Estate Journal — Todd Spencer",
    description: "Honest local guides for New Braunfels buyers — flood zones, schools, commute times, river life, and what homes actually cost.",
    images: ["https://todd-spencer.com/images/og-todd-spencer-new-braunfels.jpg"],
  },
};

// Scheduled posts go live on their publishDate: regenerate hourly.
export const revalidate = 3600;

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd
        schema={
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Journal", href: "/blog" },
          ]) as Record<string, unknown>
        }
      />
    <main id="main" className="bg-paper">
      <section className="section-wrap py-20 md:py-28 lg:py-32">
        <div className="flex items-center gap-3">
          <span className="tick" aria-hidden />
          <p className="eyebrow">Journal</p>
        </div>
        <h1 className="display-lg mt-6 max-w-3xl text-ink">
          Field notes from the corridor.
        </h1>
        <p className="dek mt-8">
          Honest, plain English guides for the questions buyers, sellers, and the curious actually ask. New entries posted regularly.
        </p>

        {/* New journal articles */}
        <div className="mt-16 grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-8">
          {getPublishedPosts().map((post) => (
            <article key={post.slug} className="group">
              <Link href={`/blog/${post.slug}`} className="block">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] bg-ink/[0.04] shadow-surface ring-1 ring-ink/[0.06] transition-shadow duration-cinema ease-cinema group-hover:shadow-surface-hover">
                  <Image
                    src={post.imageSrc}
                    alt={post.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-cinema ease-cinema group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-ink/[0.08] to-transparent"
                  />
                  <div className="absolute left-6 top-6 flex items-center gap-2">
                    <span className="caption rounded-full bg-ink/60 px-3 py-1 !text-paper backdrop-blur-sm">{post.eyebrow}</span>
                    {post.isNew && (
                      <span className="rounded-full bg-primary px-2.5 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-paper">
                        New
                      </span>
                    )}
                  </div>
                </div>
                <div className="mt-6">
                  <h2 className="display-sm text-ink">{post.title}</h2>
                  <p className="mt-3 text-[0.9375rem] leading-[1.7] text-ink/65">{post.dek}</p>
                  {post.publishDate && (
                    <p className="mt-2 text-[0.8125rem] text-ink/45">{post.publishDate}</p>
                  )}
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors duration-cinema ease-cinema group-hover:text-copper">
                    Continue reading
                    <span aria-hidden className="block h-px w-8 bg-primary transition-all duration-cinema ease-cinema group-hover:w-12 group-hover:bg-copper" />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {/* Evergreen guides */}
        <div className="mt-20 border-t border-ink/[0.08] pt-16">
          <p className="eyebrow text-ink/50">Evergreen guides</p>
          <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-8">
            {insightCards.map((card) => (
              <article key={card.href} className="group">
                <Link href={card.href} className="block">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] bg-ink/[0.04] shadow-surface ring-1 ring-ink/[0.06] transition-shadow duration-cinema ease-cinema group-hover:shadow-surface-hover">
                    <Image
                      src={card.imageSrc}
                      alt={card.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-cinema ease-cinema group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-ink/[0.08] to-transparent"
                    />
                    <div className="absolute left-6 top-6 flex items-center gap-2">
                      <span className="caption rounded-full bg-ink/60 px-3 py-1 !text-paper backdrop-blur-sm">{card.eyebrow}</span>
                    </div>
                  </div>
                  <div className="mt-6">
                    <h2 className="display-sm text-ink">{card.title}</h2>
                    <p className="mt-3 text-[0.9375rem] leading-[1.7] text-ink/65">{card.dek}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors duration-cinema ease-cinema group-hover:text-copper">
                      Continue reading
                      <span aria-hidden className="block h-px w-8 bg-primary transition-all duration-cinema ease-cinema group-hover:w-12 group-hover:bg-copper" />
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
    </>
  );
}
