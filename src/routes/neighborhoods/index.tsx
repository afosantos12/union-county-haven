import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { Neighborhoods } from "@/components/site/Neighborhoods";
import heroNeighborhoods from "@/assets/hero-neighborhoods.jpg";

export const Route = createFileRoute("/neighborhoods/")({
  head: () => ({
    meta: [
      { title: "Westfield, Summit, Cranford & Kenilworth NJ Neighborhood Guides | MDRG" },
      { name: "description", content: "Hyper-local neighborhood guides for Union County, NJ. Schools, home prices, commute times, and lifestyle insights for Westfield, Summit, Cranford, Kenilworth, and more. Michelle David Realty Group." },
      { property: "og:title", content: "Westfield, Summit, Cranford & Kenilworth NJ Neighborhood Guides" },
      { property: "og:description", content: "Hyper-local intelligence on Westfield, Summit, Cranford, and Kenilworth — schools, market trends, and lifestyle guides for Union County, NJ." },
      { property: "og:url", content: "https://www.michelledavidrealtygroup.com/neighborhoods" },
      { property: "og:image", content: "https://www.michelledavidrealtygroup.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.michelledavidrealtygroup.com/neighborhoods" }],
  }),
  component: NeighborhoodsPage,
});

function NeighborhoodsPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Local Expertise · Statewide Reach"
        title={<>Deep roots, <span className="italic text-gold">everywhere you need us</span></>}
        subtitle="We've spent decades building block-by-block expertise across Union County — and we bring that same intelligence to buyers and sellers throughout New Jersey."
        image={heroNeighborhoods}
        imageAlt="Aerial view of Union County New Jersey neighborhood in autumn"
      />
      <Neighborhoods />
    </SiteLayout>
  );
}
