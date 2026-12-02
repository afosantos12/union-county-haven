import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { FeaturedListings } from "@/components/site/FeaturedListings";
import { Neighborhoods } from "@/components/site/Neighborhoods";
import { BuyerSeller } from "@/components/site/BuyerSeller";
import { Testimonials } from "@/components/site/Testimonials";
import { Valuation } from "@/components/site/Valuation";
import { Footer } from "@/components/site/Footer";
import { JsonLd } from "@/components/site/JsonLd";

const homeFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What areas does Michelle David Realty Group serve?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Michelle David Realty Group serves buyers and sellers throughout Union County, NJ — including Westfield, Summit, Cranford, Kenilworth, and surrounding communities. We also work across New Jersey.",
      },
    },
    {
      "@type": "Question",
      "name": "How do I find homes for sale in Union County, NJ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Search every active MLS listing in Union County, NJ directly on our website. We provide real-time access to GSMLS, Jersey MLS, and Ocean/Monmouth MLS. Contact us at (908) 208-3775 for a personalized search.",
      },
    },
    {
      "@type": "Question",
      "name": "How much is my home worth in Union County, NJ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Home values in Union County, NJ vary by town and neighborhood. Michelle David Realty Group offers free, no-obligation home valuations. Request yours online or call (908) 208-3775.",
      },
    },
    {
      "@type": "Question",
      "name": "Who is the best real estate agent in Westfield, NJ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Michelle David Realty Group is a boutique, highly-rated brokerage based in Kenilworth, NJ with deep expertise across Westfield, Summit, Cranford, and all of Union County. Contact us at (908) 208-3775.",
      },
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Homes for Sale in Union County, NJ | Michelle David Realty Group" },
      {
        name: "description",
        content:
          "Michelle David Realty Group — boutique real estate in Westfield, Summit, Cranford & Kenilworth, NJ. Search homes for sale, get a free home valuation, or call (908) 208-3775.",
      },
      { property: "og:title", content: "Homes for Sale in Union County, NJ | Michelle David Realty Group" },
      {
        property: "og:description",
        content:
          "Boutique real estate in Westfield, Summit, Cranford & Kenilworth, NJ. Expert buying & selling guidance from a team that knows every block.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.michelledavidrealtygroup.com/" },
      { property: "og:image", content: "https://www.michelledavidrealtygroup.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Homes for Sale in Union County, NJ | Michelle David Realty Group" },
      { name: "twitter:image", content: "https://www.michelledavidrealtygroup.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.michelledavidrealtygroup.com/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <JsonLd data={homeFaqSchema} />
      <Navbar />
      <main>
        <Hero />
        <FeaturedListings />
        <Neighborhoods />
        <BuyerSeller />
        <Testimonials />
        <Valuation />
      </main>
      <Footer />
    </div>
  );
}
