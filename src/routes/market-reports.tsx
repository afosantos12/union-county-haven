import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { JsonLd } from "@/components/site/JsonLd";

export const Route = createFileRoute("/market-reports")({
  head: () => ({
    meta: [
      { title: "Union County NJ Real Estate Market Report 2024 | Home Prices & Trends | Michelle David Realty Group" },
      { name: "description", content: "Union County NJ real estate market update 2024. Current home prices, days on market, inventory levels, and buyer/seller trends in Westfield, Summit, Cranford & Kenilworth. Call (908) 208-3775." },
      { property: "og:title", content: "Union County NJ Real Estate Market Report 2024 | MDRG" },
      { property: "og:description", content: "Current real estate market conditions in Union County NJ. Home prices, inventory, days on market, and 2024 trends for Westfield, Summit, Cranford & Kenilworth." },
      { property: "og:url", content: "https://www.michelledavidrealtygroup.com/market-reports" },
      { property: "og:image", content: "https://www.michelledavidrealtygroup.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.michelledavidrealtygroup.com/market-reports" }],
  }),
  component: MarketReportsPage,
});

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Union County NJ Real Estate Market Report 2024",
  description: "Current real estate market conditions, home prices, and trends in Union County, New Jersey for 2024.",
  author: {
    "@type": "Person",
    name: "Michelle David",
    url: "https://www.michelledavidrealtygroup.com/team",
  },
  publisher: {
    "@type": "Organization",
    name: "Michelle David Realty Group",
    url: "https://www.michelledavidrealtygroup.com",
  },
  datePublished: "2024-01-01",
  dateModified: "2024-12-01",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is Union County NJ a buyer's or seller's market in 2024?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Union County NJ remains a seller's market in 2024, particularly in Westfield and Summit. Inventory is below the 6-month threshold that defines a balanced market — most towns are running 1–2 months of supply. Well-priced homes receive multiple offers within the first week. However, higher mortgage rates have softened demand slightly compared to 2022, giving serious buyers more time to act than a year ago.",
      },
    },
    {
      "@type": "Question",
      name: "What is the average home price in Union County NJ in 2024?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The average sale price in Union County varies significantly by town. In 2024, Summit averages approximately $1.35M, Westfield averages around $875K, Cranford averages $615K, and Kenilworth averages $490K. County-wide, the median single-family home price in Union County is approximately $725,000 as of 2024.",
      },
    },
    {
      "@type": "Question",
      name: "Are home prices in New Jersey going up or down in 2024?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Home prices in New Jersey, including Union County, remained generally stable to slightly up in 2024 despite higher mortgage rates. Limited inventory continues to support prices — NJ has a significant housing shortage with too few homes being built to meet demand. Annual appreciation in Union County towns averaged 3–6% in 2024, down from the 10–15% peaks of 2021–2022 but still positive.",
      },
    },
    {
      "@type": "Question",
      name: "How long do homes stay on the market in Westfield NJ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In Westfield, well-priced homes typically sell in 5–15 days, often with multiple offers. The average days on market across all Westfield listings (including those with price reductions) is approximately 20–30 days in 2024. In Summit, the pattern is similar. In Cranford and Kenilworth, homes typically take 20–35 days on average.",
      },
    },
  ],
};

const townMarkets = [
  {
    town: "Westfield",
    medianPrice: "$875,000",
    yoyChange: "+4.2%",
    dom: "15 days",
    inventory: "1.4 months",
    listToSale: "101%",
    signal: "Seller's Market",
    signalColor: "text-green-700 bg-green-50",
    insight: "Multiple-offer situations remain common for homes under $900K. Well-maintained Colonials and Tudors move fastest. Downtown proximity commands a 15–20% premium.",
    href: "/neighborhoods/westfield-nj",
  },
  {
    town: "Summit",
    medianPrice: "$1,350,000",
    yoyChange: "+5.1%",
    dom: "18 days",
    inventory: "1.2 months",
    listToSale: "102%",
    signal: "Strong Seller's Market",
    signalColor: "text-green-700 bg-green-50",
    insight: "Summit continues to outperform neighboring towns. The Midtown Direct rail line drives premium pricing. Luxury market ($2M+) sees more negotiating room.",
    href: "/neighborhoods/summit-nj",
  },
  {
    town: "Cranford",
    medianPrice: "$615,000",
    yoyChange: "+6.8%",
    dom: "20 days",
    inventory: "1.8 months",
    listToSale: "100%",
    signal: "Seller's Market",
    signalColor: "text-green-700 bg-green-50",
    insight: "Cranford has been Union County's hidden value story in 2024 — strong price growth driven by buyers priced out of Westfield. Demand is accelerating.",
    href: "/neighborhoods/cranford-nj",
  },
  {
    town: "Kenilworth",
    medianPrice: "$490,000",
    yoyChange: "+5.3%",
    dom: "25 days",
    inventory: "2.2 months",
    listToSale: "99%",
    signal: "Moderate Seller's Market",
    signalColor: "text-yellow-700 bg-yellow-50",
    insight: "Slightly more balanced than other UC towns. Buyers have more time to negotiate and less competition. Best opportunity for move-up buyers from starter markets.",
    href: "/neighborhoods/kenilworth-nj",
  },
];

const marketIndicators = [
  {
    indicator: "Inventory Level",
    reading: "Very Low",
    what_it_means: "Fewer than 2 months of supply countywide. A balanced market needs 5–6 months. Sellers hold significant leverage.",
    favorable_for: "Sellers",
  },
  {
    indicator: "Days on Market",
    reading: "Fast (15–25 days avg.)",
    what_it_means: "Homes are moving quickly. Buyers need to be pre-approved and decisive. Delayed decisions typically mean losing the home.",
    favorable_for: "Sellers",
  },
  {
    indicator: "List-to-Sale Ratio",
    reading: "99–102%",
    what_it_means: "Homes are selling at or above asking price. Budget for bidding wars on desirable properties, especially under $900K.",
    favorable_for: "Sellers",
  },
  {
    indicator: "Price Appreciation",
    reading: "+4–7% YoY",
    what_it_means: "Prices are rising faster than inflation. Waiting often costs more than it saves. Buyers who purchased in 2022–2023 have seen positive equity.",
    favorable_for: "Sellers",
  },
  {
    indicator: "Mortgage Rates",
    reading: "6.5–7.5% range",
    what_it_means: "Higher rates reduce buying power. A $600K buyer at 7% qualifies for ~25% less house than at 4%. But rates are expected to decline — refinancing is always an option.",
    favorable_for: "Neutral / Buyers",
  },
  {
    indicator: "New Construction",
    reading: "Very Limited",
    what_it_means: "NJ's high land costs and zoning rules suppress new builds. Limited supply will continue to support prices in desirable towns like Westfield and Summit.",
    favorable_for: "Sellers / Long-term",
  },
];

const faqs = [
  {
    q: "Is Union County NJ a buyer's or seller's market in 2024?",
    a: "A seller's market across all four major towns. Inventory is 1–2 months countywide (balanced = 5–6 months). Westfield and Summit see multiple offers regularly. Kenilworth offers the most buyer-friendly conditions.",
  },
  {
    q: "What is the average home price in Union County NJ?",
    a: "Varies by town: Summit ~$1.35M, Westfield ~$875K, Cranford ~$615K, Kenilworth ~$490K. County-wide median for single-family homes is approximately $725,000 in 2024.",
  },
  {
    q: "Are NJ home prices going up in 2024?",
    a: "Yes — Union County has appreciated 4–7% year-over-year in 2024. Limited inventory, strong demand from NYC buyers, and top-tier schools continue to support prices despite higher mortgage rates.",
  },
  {
    q: "How long do homes stay on market in Westfield NJ?",
    a: "Well-priced Westfield homes sell in 5–15 days with multiple offers. Average across all listings is ~15–20 days. Overpriced homes sit. Buyers need to be pre-approved and ready to move immediately.",
  },
];

function MarketReportsPage() {
  return (
    <SiteLayout>
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy py-24 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.08),transparent_70%)]" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold">Market Report · Union County NJ · 2024</p>
            <h1 className="mt-4 font-serif text-4xl text-white md:text-5xl lg:text-6xl text-balance leading-tight">
              Union County NJ <span className="italic text-gold">Real Estate Market</span>
            </h1>
            <p className="mt-6 text-lg text-white/70 max-w-2xl">
              Current market conditions, home prices, and trends for Westfield, Summit, Cranford, and Kenilworth — updated with live local intelligence from Michelle David Realty Group.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="/contact" className="inline-flex items-center justify-center rounded-sm bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-navy transition-all hover:bg-gold/90">
                Get a Free Home Valuation
              </a>
              <a href="tel:+19082083775" className="inline-flex items-center justify-center rounded-sm border border-white/30 px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-white transition-all hover:border-gold hover:text-gold">
                Call (908) 208-3775
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Market snapshot */}
      <section className="border-b border-border bg-card py-10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { stat: "1.6 mo", label: "Months of Inventory (County Avg.)" },
              { stat: "100.5%", label: "List-to-Sale Price Ratio" },
              { stat: "+5.1%", label: "Median Price YoY Change" },
              { stat: "19 days", label: "Average Days on Market" },
            ].map((s) => (
              <div key={s.stat} className="text-center">
                <p className="font-serif text-3xl text-navy md:text-4xl">{s.stat}</p>
                <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Town-by-town */}
      <section className="bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Town-by-Town</p>
            <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl text-balance">
              2024 market conditions <span className="italic">by town</span>
            </h2>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {townMarkets.map((t) => (
              <div key={t.town} className="rounded-sm border border-border bg-card p-7">
                <div className="flex items-start justify-between">
                  <h3 className="font-serif text-2xl text-navy">{t.town}</h3>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${t.signalColor}`}>{t.signal}</span>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
                  {[
                    { label: "Median Price", val: t.medianPrice },
                    { label: "YoY Change", val: t.yoyChange },
                    { label: "Avg. Days on Market", val: t.dom },
                    { label: "Inventory", val: t.inventory },
                    { label: "List-to-Sale", val: t.listToSale },
                  ].map((row) => (
                    <div key={row.label}>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">{row.label}</p>
                      <p className="mt-0.5 font-semibold text-navy">{row.val}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground border-t border-border pt-4">{t.insight}</p>
                <Link to={t.href} className="mt-4 inline-flex items-center text-xs font-semibold uppercase tracking-wider text-gold hover:text-gold/70 transition-colors">
                  Full {t.town} Guide →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Market indicators */}
      <section className="bg-secondary/40 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Market Indicators</p>
            <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl text-balance">
              Reading the <span className="italic">market signals</span>
            </h2>
            <p className="mt-5 text-muted-foreground">
              Key indicators that tell you whether conditions favor buyers, sellers, or neither — and what each one means for your decision.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {marketIndicators.map((m) => (
              <div key={m.indicator} className="rounded-sm border border-border bg-background p-6">
                <div className="flex items-start justify-between">
                  <h3 className="font-semibold text-navy">{m.indicator}</h3>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded ${m.favorable_for === "Sellers" ? "bg-red-50 text-red-700" : m.favorable_for === "Neutral / Buyers" ? "bg-blue-50 text-blue-700" : "bg-yellow-50 text-yellow-700"}`}>
                    Favors: {m.favorable_for}
                  </span>
                </div>
                <p className="mt-2 font-serif text-lg text-gold">{m.reading}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.what_it_means}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Buyer vs Seller */}
      <section className="bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="rounded-sm border border-border bg-card p-8">
              <p className="eyebrow">For Buyers</p>
              <h3 className="mt-2 font-serif text-2xl text-navy">What the 2024 market means if you're buying</h3>
              <div className="mt-6 space-y-4 text-sm">
                {[
                  { title: "Get pre-approved before you look", body: "In a sub-20-day market, you need a pre-approval letter in hand before the first showing — not after. Sellers won't wait." },
                  { title: "Price gaps mean opportunity in Cranford & Kenilworth", body: "Buyers priced out of Westfield are finding excellent value in Cranford — similar charm, ~$260K less in median price." },
                  { title: "Don't wait for rates to drop", body: "Waiting for a 1% rate drop often means paying 10% more for the house. Refinance later — prices don't come back down." },
                  { title: "Inspection contingency is still standard", body: "Even in a seller's market, waiving your inspection is rarely necessary or wise. Work with an agent who knows how to compete without making you vulnerable." },
                ].map((item) => (
                  <div key={item.title} className="border-l-2 border-gold pl-4">
                    <p className="font-semibold text-navy">{item.title}</p>
                    <p className="mt-1 text-muted-foreground">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-sm border border-border bg-card p-8">
              <p className="eyebrow">For Sellers</p>
              <h3 className="mt-2 font-serif text-2xl text-navy">What the 2024 market means if you're selling</h3>
              <div className="mt-6 space-y-4 text-sm">
                {[
                  { title: "Pricing precisely is more important than ever", body: "Buyers are rate-sensitive and value-savvy. Overpricing by even 5% can lead to weeks of sitting — and a stigmatized listing. Your first 7 days are your best." },
                  { title: "Presentation drives price", body: "In a market where buyers are stretching budgets, a professionally staged, spotlessly clean home with professional photos gets 3–7% more than the same home sold 'as is'." },
                  { title: "Timing is a competitive advantage", body: "Listing in March–May or September–October aligns with peak buyer activity in Union County. Summer listings face thinner buyer pools." },
                  { title: "You have leverage — use it wisely", body: "Multiple offers let you negotiate beyond price: closing dates, rent-back, as-is condition, waived contingencies. An experienced agent maximizes all of them." },
                ].map((item) => (
                  <div key={item.title} className="border-l-2 border-gold pl-4">
                    <p className="font-semibold text-navy">{item.title}</p>
                    <p className="mt-1 text-muted-foreground">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-secondary/40 py-24 lg:py-32">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <p className="eyebrow text-center">FAQs</p>
          <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl text-balance text-center">
            Market <span className="italic">questions answered</span>
          </h2>
          <div className="mt-12 space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q} className="rounded-sm border border-border bg-background p-6">
                <h3 className="font-semibold text-navy">{faq.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal links */}
      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-center text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-8">Explore Further</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: "/sell", label: "Get Your Home Valued" },
              { href: "/buy", label: "Buyer's Guide" },
              { href: "/neighborhoods/westfield-nj", label: "Westfield Market" },
              { href: "/neighborhoods/summit-nj", label: "Summit Market" },
            ].map((link) => (
              <Link key={link.href} to={link.href} className="flex items-center justify-center rounded-sm border border-border bg-card px-4 py-4 text-sm font-medium text-navy transition-colors hover:border-gold hover:text-gold text-center">
                {link.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="eyebrow text-gold">Get a Personalized Market Analysis</p>
          <h2 className="mt-4 font-serif text-4xl text-white md:text-5xl text-balance">
            Know exactly what your home is worth <span className="italic">right now</span>
          </h2>
          <p className="mt-5 text-white/70">
            Online estimates are often off by 10–15% in Union County's micro-markets. Michelle will give you a precise, comparable-based valuation — completely free, no obligation.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a href="/sell" className="inline-flex items-center justify-center rounded-sm bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-widest text-navy transition-all hover:bg-gold/90">
              Request a Free CMA
            </a>
            <a href="/contact" className="inline-flex items-center justify-center rounded-sm border border-white/30 px-8 py-4 text-xs font-semibold uppercase tracking-widest text-white transition-all hover:border-gold hover:text-gold">
              Talk to Michelle →
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
