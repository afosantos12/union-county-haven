import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { FadeUp } from "@/components/site/FadeUp";
import { JsonLd } from "@/components/site/JsonLd";
import hoodSummit from "@/assets/hood-summit.jpg";
import { School, Train, Home, MapPin, ArrowRight } from "lucide-react";

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Place",
      "@id": "https://www.michelledavidrealtygroup.com/neighborhoods/summit-nj#place",
      "name": "Summit, New Jersey",
      "description": "Summit, NJ is one of Union County's most prestigious and affluent towns, renowned for luxury homes, top-rated schools, and Midtown Direct NYC train service.",
      "geo": { "@type": "GeoCoordinates", "latitude": 40.7157, "longitude": -74.3571 },
      "containedInPlace": { "@type": "AdministrativeArea", "name": "Union County, New Jersey" },
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the average home price in Summit, NJ?",
          "acceptedAnswer": { "@type": "Answer", "text": "Home prices in Summit, NJ typically range from $700,000 to over $3 million, with the median around $1.2 million–$1.5 million. Summit is one of New Jersey's most expensive real estate markets. Contact Michelle David Realty Group at (908) 208-3775 for current Summit market data." },
        },
        {
          "@type": "Question",
          "name": "Is Summit, NJ a good place to live?",
          "acceptedAnswer": { "@type": "Answer", "text": "Summit consistently ranks as one of New Jersey's best places to live. It offers top-rated public schools, a vibrant downtown, Midtown Direct NYC train service (~50 minutes), and beautiful historic homes — making it one of the most desirable addresses in the region." },
        },
        {
          "@type": "Question",
          "name": "How far is Summit, NJ from New York City?",
          "acceptedAnswer": { "@type": "Answer", "text": "Summit, NJ is approximately 23 miles from Midtown Manhattan. NJ Transit's Midtown Direct service connects Summit's train station directly to New York Penn Station in approximately 50 minutes, with no transfers required." },
        },
        {
          "@type": "Question",
          "name": "What are the best streets to live on in Summit, NJ?",
          "acceptedAnswer": { "@type": "Answer", "text": "Summit's most prestigious addresses include Hobart Avenue, Kent Place Boulevard, and streets surrounding Springfield Avenue's downtown corridor. The Lincoln-Huguenot area and Northside neighborhoods are also highly sought after. Our team at Michelle David Realty Group knows every block." },
        },
        {
          "@type": "Question",
          "name": "How do I buy a luxury home in Summit, NJ?",
          "acceptedAnswer": { "@type": "Answer", "text": "Luxury real estate in Summit requires a local expert who understands value beyond the listing price. Michelle David Realty Group works extensively in Summit and can show you both listed and off-market opportunities. Call (908) 208-3775 to connect with our team." },
        },
      ],
    },
  ],
};

const stats = [
  { label: "Median Home Price", value: "$1.35M", sub: "Single-family homes" },
  { label: "NYC Train Commute", value: "~50 min", sub: "NJ Transit Midtown Direct" },
  { label: "School Rating", value: "10/10", sub: "Summit Public Schools" },
  { label: "Population", value: "~22K", sub: "City of Summit" },
];

const highlights = [
  {
    icon: School,
    title: "Exceptional Schools",
    body: "Summit Public Schools earn perfect 10/10 ratings and are consistently ranked among New Jersey's best. Summit High School offers an extensive AP curriculum, strong arts programs, and competitive athletics. Private school options including Kent Place School are also available.",
  },
  {
    icon: Train,
    title: "Midtown Direct Service",
    body: "Summit's NJ Transit Midtown Direct trains reach New York Penn Station in approximately 50 minutes — no transfers required. This direct connection to Midtown Manhattan makes Summit one of the most prized commuter towns in New Jersey.",
  },
  {
    icon: Home,
    title: "Luxury Housing Market",
    body: "Summit offers stately Colonials, Victorian estates, sprawling Tudors, and modern new construction. Properties here command premium prices, and the market moves quickly. Well-positioned homes frequently see multiple offers above asking price.",
  },
  {
    icon: MapPin,
    title: "Vibrant Downtown",
    body: "Springfield Avenue's downtown corridor is a destination in itself — acclaimed restaurants, boutique retail, a performing arts center, and the Reeves-Reed Arboretum. Summit's downtown has been recognized as one of New Jersey's best small-city commercial districts.",
  },
];

const faqs = [
  {
    q: "What is the average home price in Summit, NJ?",
    a: "Median home prices in Summit, NJ range from $1.2M to $1.5M, with luxury properties reaching $3M+. Even entry-level homes rarely fall below $700K. The market reflects Summit's exceptional schools, NYC access, and overall quality of life.",
  },
  {
    q: "Is Summit, NJ worth the price?",
    a: "For buyers who prioritize top schools, Midtown Direct train access, and a walkable downtown, Summit delivers significant value. Home values here hold exceptionally well over time and the town's desirability is consistently strong.",
  },
  {
    q: "How competitive is the Summit, NJ real estate market?",
    a: "Highly competitive. Summit's limited inventory and consistent buyer demand mean well-priced homes routinely attract multiple offers. An experienced local agent and mortgage pre-approval are essential before you start touring.",
  },
  {
    q: "What train lines serve Summit, NJ?",
    a: "Summit is served by NJ Transit's Morris & Essex Lines with Midtown Direct service to New York Penn Station (~50 min). Multiple trains run during peak commuting hours making it one of the best-connected towns in Union County.",
  },
  {
    q: "Are there luxury condos or townhomes in Summit, NJ?",
    a: "Yes. Summit offers a range of luxury condominiums and townhomes, particularly near downtown. These are popular with downsizers and buyers seeking low-maintenance living without leaving Summit's sought-after ZIP code.",
  },
];

export const Route = createFileRoute("/neighborhoods/summit-nj")({
  head: () => ({
    meta: [
      { title: "Summit NJ Real Estate | Homes for Sale in Summit, NJ | Michelle David Realty Group" },
      { name: "description", content: "Explore homes for sale in Summit, NJ with Michelle David Realty Group. Perfect 10/10 schools, Midtown Direct NYC train, luxury homes from $700K–$3M+. Call (908) 208-3775." },
      { property: "og:title", content: "Summit NJ Real Estate | Homes for Sale in Summit, NJ" },
      { property: "og:description", content: "Your guide to luxury real estate in Summit, NJ — top schools, Midtown Direct NYC access, and stunning homes." },
      { property: "og:url", content: "https://www.michelledavidrealtygroup.com/neighborhoods/summit-nj" },
      { property: "og:image", content: "https://www.michelledavidrealtygroup.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.michelledavidrealtygroup.com/neighborhoods/summit-nj" }],
  }),
  component: SummitPage,
});

function SummitPage() {
  return (
    <SiteLayout>
      <JsonLd data={schema} />
      <PageHero
        eyebrow="Summit, NJ · Union County"
        title={<>Live in <span className="italic text-gold">Summit, NJ</span></>}
        subtitle="One of New Jersey's most prestigious addresses — perfect schools, Midtown Direct NYC access, and some of the finest homes in the region. Your guide to buying and selling in Summit."
        image={hoodSummit}
        imageAlt="Summit, NJ neighborhood with luxury homes"
      />

      {/* Stats */}
      <section className="bg-navy py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-2 gap-px bg-white/10 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-navy px-8 py-10 text-center">
                <p className="font-serif text-4xl font-medium text-gold">{s.value}</p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-white">{s.label}</p>
                <p className="mt-1 text-xs text-white/50">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
            <FadeUp direction="left">
              <p className="eyebrow">Why Summit</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight text-navy md:text-5xl">
                New Jersey's <span className="italic text-gold">crown jewel</span>
              </h2>
              <p className="mt-6 text-base leading-relaxed text-foreground/75">
                Summit, New Jersey is widely regarded as one of the finest places to live in the entire state. The City of Summit — yes, it's technically a city — combines the walkability and energy of a real downtown with the safety, schools, and green space of a classic suburb. It is, in many ways, the best of both worlds.
              </p>
              <p className="mt-4 text-base leading-relaxed text-foreground/75">
                Real estate in Summit reflects its status. With median home prices north of $1.3 million and luxury estates reaching $3 million and beyond, this is one of New Jersey's most expensive markets. But buyers consistently find that Summit's combination of school quality, commute access, and long-term appreciation makes it worth every dollar.
              </p>
              <p className="mt-4 text-base leading-relaxed text-foreground/75">
                For sellers, Summit delivers: low days on market, strong buyer competition, and historically resilient values even during market downturns. If you own here, you're holding one of New Jersey's most prized real estate assets.
              </p>
            </FadeUp>
            <FadeUp direction="right" delay={100}>
              <div className="space-y-6">
                {highlights.map((h) => (
                  <div key={h.title} className="flex gap-5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-gold/10">
                      <h.icon className="h-5 w-5 text-gold" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-navy">{h.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-foreground/70">{h.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Market snapshot */}
      <section className="bg-navy/5 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <FadeUp>
            <p className="eyebrow">Market Snapshot</p>
            <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl">
              Summit real estate <span className="italic text-gold">by the numbers</span>
            </h2>
          </FadeUp>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Price Range", body: "Single-family homes in Summit range from approximately $700,000 for a smaller cape or colonial to $3M+ for a larger estate. The core market for most buyers is $1M–$2M." },
              { title: "Days on Market", body: "Desirable homes in Summit average 10–21 days on market. Properly priced properties with recent updates and in-demand locations often see offers within the first two weeks." },
              { title: "Lot Sizes", body: "Summit lots typically range from 0.15 to 0.75 acres, with larger parcels available in the Lincoln-Huguenot area and on the outskirts. Many premium homes sit on half-acre lots within walking distance of downtown." },
              { title: "Property Types", body: "Summit is dominated by Colonials, Tudors, and Victorian-era estates, alongside significant newer construction. Luxury condominiums and townhomes near downtown cater to buyers seeking low-maintenance living." },
              { title: "Buyer Competition", body: "Inventory in Summit is tight year-round. Buyer demand consistently exceeds supply, particularly for well-maintained homes under $1.5M. Pre-approval and a local agent's inside knowledge are critical advantages." },
              { title: "School District", body: "Summit Public Schools earn perfect scores and are among the best in New Jersey. Kent Place School and other private options add to the town's educational depth — a major reason buyers choose Summit over comparable towns." },
            ].map((item) => (
              <FadeUp key={item.title}>
                <div className="rounded-sm border border-border bg-background p-7">
                  <div className="h-px w-8 bg-gold" />
                  <h3 className="mt-4 font-semibold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/70">{item.body}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <FadeUp>
            <p className="eyebrow">Common Questions</p>
            <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl">
              Summit, NJ <span className="italic text-gold">FAQ</span>
            </h2>
          </FadeUp>
          <div className="mt-12 space-y-6">
            {faqs.map((faq) => (
              <FadeUp key={faq.q}>
                <div className="border-b border-border pb-6">
                  <h3 className="font-semibold text-navy">{faq.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/70">{faq.a}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
          <FadeUp>
            <div className="mx-auto mb-6 h-px w-12 bg-gold" />
            <p className="eyebrow text-gold/70">Ready to Make a Move?</p>
            <h2 className="mt-4 font-serif text-4xl text-white md:text-5xl">
              Let's find your home in <span className="italic text-gold">Summit</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/70">
              Michelle David Realty Group has extensive experience representing buyers and sellers in Summit's luxury market. Let us show you what's possible.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                to="/search"
                className="inline-flex items-center gap-2 rounded-sm bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-widest text-gold-foreground transition hover:bg-gold/90"
              >
                Search Summit Homes <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-sm border border-white/30 px-8 py-4 text-xs font-semibold uppercase tracking-widest text-white transition hover:border-gold hover:text-gold"
              >
                Talk to Our Team
              </Link>
            </div>
            <p className="mt-8 text-sm text-white/50">
              Or call us directly: <a href="tel:+19082083775" className="text-gold hover:underline">(908) 208-3775</a>
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Other neighborhoods */}
      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <FadeUp>
            <p className="eyebrow">Explore More</p>
            <h3 className="mt-3 font-serif text-2xl text-navy">Other Union County neighborhoods</h3>
          </FadeUp>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { name: "Westfield, NJ", href: "/neighborhoods/westfield-nj", desc: "Award-winning schools & walkable downtown" },
              { name: "Cranford, NJ", href: "/neighborhoods/cranford-nj", desc: "Charming, walkable, and family-friendly" },
              { name: "Kenilworth, NJ", href: "/neighborhoods/kenilworth-nj", desc: "Exceptional value in Union County" },
            ].map((n) => (
              <Link
                key={n.name}
                to={n.href}
                className="group flex items-center justify-between rounded-sm border border-border p-5 transition hover:border-gold"
              >
                <div>
                  <p className="font-semibold text-navy group-hover:text-gold transition-colors">{n.name}</p>
                  <p className="mt-0.5 text-xs text-foreground/60">{n.desc}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-foreground/30 transition group-hover:text-gold" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
