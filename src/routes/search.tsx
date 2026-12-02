import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { IdxSearch } from "@/components/site/IdxSearch";
import { FadeUp } from "@/components/site/FadeUp";
import heroListings from "@/assets/hero-journal.jpg";

export const Route = createFileRoute("/search")({
  head: () => ({
    meta: [
      { title: "Search Homes for Sale in Union County NJ | Live MLS Listings | MDRG" },
      { name: "description", content: "Browse real-time MLS listings in Westfield, Summit, Cranford, Kenilworth and all of Union County, NJ. Updated daily from GSMLS, Jersey MLS, and Ocean/Monmouth MLS. Call (908) 208-3775." },
      { property: "og:title", content: "Search Homes for Sale in Union County NJ | Live MLS Listings" },
      { property: "og:description", content: "Real-time MLS listings for Westfield, Summit, Cranford, Kenilworth and all of Union County, NJ — updated daily." },
      { property: "og:url", content: "https://www.michelledavidrealtygroup.com/search" },
      { property: "og:image", content: "https://www.michelledavidrealtygroup.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.michelledavidrealtygroup.com/search" }],
  }),
  component: SearchPage,
});

function SearchPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="MLS Search"
        title={<>Browse every home <span className="italic text-gold">for sale in NJ</span></>}
        subtitle="Live listings pulled directly from GSMLS, Jersey MLS, and Ocean/Monmouth MLS — every active property, updated in real time."
        image={heroListings}
        imageAlt="Brass house key on marble — New Jersey real estate listings"
      />

      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <FadeUp className="mb-10 flex flex-col gap-2">
            <p className="eyebrow">All MLS Feeds</p>
            <h2 className="font-serif text-3xl text-navy md:text-4xl">
              Search <span className="italic">every listing</span>
            </h2>
            <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Not just our own — every property on the market across Union County and beyond, including listings from other agents and brokerages.
            </p>
          </FadeUp>

          <FadeUp delay={150}>
            <IdxSearch />
          </FadeUp>
        </div>
      </section>
    </SiteLayout>
  );
}
