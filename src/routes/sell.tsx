import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { Valuation } from "@/components/site/Valuation";
import { FadeUp } from "@/components/site/FadeUp";
import { JsonLd } from "@/components/site/JsonLd";
import heroSell from "@/assets/hero-sell.jpg";
import { TrendingUp, Camera, Megaphone, HandshakeIcon } from "lucide-react";

const sellFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How do I sell my home in Union County, NJ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Start with a free home valuation to understand your property's market value. Michelle David Realty Group handles everything — professional photography, strategic pricing, targeted marketing, and skilled negotiation. Call (908) 208-3775 to get started.",
      },
    },
    {
      "@type": "Question",
      "name": "What is the best time to sell a home in New Jersey?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Spring (March–May) is traditionally the strongest season for home sales in New Jersey, but Union County's competitive market sees strong activity year-round. Michelle David Realty Group can advise on the optimal timing for your specific home.",
      },
    },
    {
      "@type": "Question",
      "name": "How much does it cost to sell a home in NJ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Typical costs when selling a home in New Jersey include real estate commissions (typically 5–6% of sale price), attorney fees, transfer taxes, and any agreed-upon repairs or concessions. Contact Michelle David Realty Group for a personalized net-proceeds estimate.",
      },
    },
    {
      "@type": "Question",
      "name": "How long does it take to sell a home in Westfield or Summit, NJ?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Well-priced homes in Westfield, Summit, Cranford, and Kenilworth often receive multiple offers within days. On average, homes sell in 2–4 weeks in a competitive Union County market. Pricing strategy and presentation are the biggest factors.",
      },
    },
  ],
};

export const Route = createFileRoute("/sell")({
  head: () => ({
    meta: [
      { title: "Sell Your Home in Union County NJ | Get Top Dollar | Michelle David Realty Group" },
      { name: "description", content: "Sell your Westfield, Summit, Cranford or Kenilworth NJ home with Michelle David Realty Group. Expert pricing, professional photography, targeted marketing, and proven results. Call (908) 208-3775." },
      { property: "og:title", content: "Sell Your Home in Union County, NJ | Michelle David Realty Group" },
      { property: "og:description", content: "Expert pricing, editorial marketing, and proven results for Union County, NJ home sellers in Westfield, Summit, Cranford and Kenilworth." },
      { property: "og:url", content: "https://www.michelledavidrealtygroup.com/sell" },
      { property: "og:image", content: "https://www.michelledavidrealtygroup.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.michelledavidrealtygroup.com/sell" }],
  }),
  component: SellPage,
});

function SellPage() {
  const steps = [
    { icon: TrendingUp, title: "Pricing Intelligence", body: "Live comps, micro-market data, and 30-day absorption modeling to land the right list price." },
    { icon: Camera, title: "Editorial Marketing", body: "Architectural photography, twilight imagery, drone, and a custom property site for every listing." },
    { icon: Megaphone, title: "Wide-Reach Exposure", body: "Syndication across Zillow, Realtor.com, Redfin, plus targeted social and our private buyer network." },
    { icon: HandshakeIcon, title: "Offer Strategy", body: "We orchestrate offer deadlines, escalation, and terms — not just price — to maximize your net." },
  ];
  return (
    <SiteLayout>
      <JsonLd data={sellFaqSchema} />
      <PageHero
        eyebrow="For Sellers"
        title={<>Sell for more, <span className="italic text-gold">with grace</span></>}
        subtitle="A concierge listing experience built around your home, your timeline, and your number — backed by editorial-grade marketing."
        image={heroSell}
        imageAlt="Elegant New Jersey home at golden hour with For Sale sign"
      />

      <section className="bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <FadeUp className="text-center">
            <p className="eyebrow">The Process</p>
            <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl text-balance">
              Four steps from listed to sold
            </h2>
          </FadeUp>
          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <FadeUp key={s.title} delay={i * 180}>
                <div className="rounded-sm border border-border bg-card p-7 h-full">
                  <div className="text-xs font-semibold tracking-[0.3em] text-gold">0{i + 1}</div>
                  <s.icon className="mt-4 h-6 w-6 text-navy" />
                  <h3 className="mt-4 font-serif text-xl text-navy">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <Valuation />

      {/* Contact CTA */}
      <section className="gradient-navy text-white">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center lg:px-10 lg:py-24">
          <FadeUp>
            <p className="eyebrow" style={{ color: "var(--gold)" }}>Ready to List?</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
              Let's talk about <span className="italic text-gold">your home</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-white/80">
              Schedule a no-obligation seller consultation. We'll walk you through current
              market conditions, a pricing strategy, and what we'll do to make your listing stand out.
            </p>
          </FadeUp>
          <FadeUp delay={150} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/contact"
              className="rounded-sm bg-gold px-8 py-3.5 text-xs font-semibold uppercase tracking-widest text-gold-foreground transition-all hover:bg-transparent hover:text-gold hover:ring-1 hover:ring-gold"
            >
              Book a Consultation
            </Link>
            <a
              href="tel:+19082083775"
              className="rounded-sm border border-white/40 px-8 py-3.5 text-xs font-semibold uppercase tracking-widest text-white transition-all hover:border-gold hover:text-gold"
            >
              Call (908) 208-3775
            </a>
          </FadeUp>
        </div>
      </section>
    </SiteLayout>
  );
}
