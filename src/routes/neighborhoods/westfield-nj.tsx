import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { FadeUp } from "@/components/site/FadeUp";
import { JsonLd } from "@/components/site/JsonLd";
import hoodWestfield from "@/assets/hood-westfield.jpg";
import { School, Train, Home, MapPin, ArrowRight, Star } from "lucide-react";

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Place",
      "@id": "https://www.michelledavidrealtygroup.com/neighborhoods/westfield-nj#place",
      "name": "Westfield, New Jersey",
      "description": "Westfield, NJ is one of Union County's most prestigious towns, known for its award-winning schools, walkable downtown, Victorian architecture, and easy NYC commute.",
      "geo": { "@type": "GeoCoordinates", "latitude": 40.6551, "longitude": -74.3471 },
      "containedInPlace": { "@type": "AdministrativeArea", "name": "Union County, New Jersey" },
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the average home price in Westfield, NJ?",
          "acceptedAnswer": { "@type": "Answer", "text": "Home prices in Westfield, NJ typically range from $500,000 to over $1.5 million, with the median around $800,000–$950,000. Prices vary by size, condition, and proximity to downtown and the train station. Contact Michelle David Realty Group at (908) 208-3775 for a current market analysis." },
        },
        {
          "@type": "Question",
          "name": "Is Westfield, NJ a good place to live?",
          "acceptedAnswer": { "@type": "Answer", "text": "Westfield consistently ranks among New Jersey's top towns to live in. It offers top-rated public schools, a charming walkable downtown, beautiful parks, low crime, and a 55-minute NJ Transit commute to Midtown Manhattan — making it ideal for families and commuters alike." },
        },
        {
          "@type": "Question",
          "name": "How far is Westfield, NJ from New York City?",
          "acceptedAnswer": { "@type": "Answer", "text": "Westfield, NJ is approximately 25 miles from Midtown Manhattan. The NJ Transit Raritan Valley Line provides direct train service to New York Penn Station in roughly 55 minutes. It is also accessible via the Garden State Parkway and Route 22." },
        },
        {
          "@type": "Question",
          "name": "What are the best neighborhoods in Westfield, NJ?",
          "acceptedAnswer": { "@type": "Answer", "text": "Westfield's most sought-after areas include the downtown walkable district near the train station, North Westfield (larger lots, newer construction), and the historic districts featuring Victorian and Colonial architecture. Our team at Michelle David Realty Group knows every block and can match you to the right neighborhood." },
        },
        {
          "@type": "Question",
          "name": "How do I buy a home in Westfield, NJ?",
          "acceptedAnswer": { "@type": "Answer", "text": "Start with a mortgage pre-approval, then connect with a local buyer's agent. Michelle David Realty Group specializes in Westfield real estate and can show you every active listing, including off-market opportunities. Call (908) 208-3775 to get started." },
        },
      ],
    },
  ],
};

const stats = [
  { label: "Median Home Price", value: "$875K", sub: "Single-family homes" },
  { label: "NYC Train Commute", value: "~55 min", sub: "NJ Transit Raritan Valley Line" },
  { label: "School Rating", value: "9/10", sub: "Westfield Public Schools" },
  { label: "Walkscore", value: "74", sub: "Very Walkable Downtown" },
];

const highlights = [
  {
    icon: School,
    title: "Top-Rated Schools",
    body: "Westfield Public Schools consistently rank among New Jersey's best. Westfield High School is a Blue Ribbon school, with strong AP programs, arts, and athletics. Elementary schools including Jefferson, Franklin, and McKinley are all highly regarded.",
  },
  {
    icon: Train,
    title: "Easy NYC Commute",
    body: "NJ Transit's Raritan Valley Line runs directly through Westfield's downtown station with service to New York Penn Station in approximately 55 minutes. Express service options and midtown direct routes make Westfield a top choice for NYC commuters.",
  },
  {
    icon: Home,
    title: "Diverse Housing Stock",
    body: "Westfield offers everything from Victorian and Colonial-era homes on tree-lined streets to newer luxury construction. The housing market moves fast — well-priced homes frequently receive multiple offers within days of listing.",
  },
  {
    icon: MapPin,
    title: "Walkable Downtown",
    body: "Westfield's vibrant downtown on Elm Street features boutique shops, acclaimed restaurants, coffee houses, and regular community events. It's one of the few New Jersey downtowns that truly rivals a small city's energy and walkability.",
  },
];

const faqs = [
  {
    q: "What is the average home price in Westfield, NJ?",
    a: "Home prices in Westfield, NJ typically range from $500,000 to over $1.5 million, with the median around $875,000. Prices depend on size, condition, location, and updates. Contact us for a current Westfield market report.",
  },
  {
    q: "Is Westfield, NJ a good place to live?",
    a: "Westfield consistently ranks among New Jersey's top towns. Top-rated schools, a walkable downtown, beautiful parks, low crime, and a direct NYC train make it a perennial favorite for families and professionals.",
  },
  {
    q: "How far is Westfield, NJ from New York City?",
    a: "About 25 miles. NJ Transit's Raritan Valley Line gets you to Penn Station in roughly 55 minutes. Express options and midtown direct service are also available.",
  },
  {
    q: "How competitive is the Westfield, NJ real estate market?",
    a: "Very. Well-priced homes in Westfield often receive multiple offers within the first weekend. Working with a local expert like Michelle David Realty Group gives you early access and experienced negotiation on your side.",
  },
  {
    q: "What types of homes are available in Westfield, NJ?",
    a: "Westfield offers Victorians, Colonials, Cape Cods, ranches, and newer luxury construction. Most single-family homes sit on lots between 0.1 and 0.5 acres. Condos and townhomes are also available near downtown.",
  },
];

export const Route = createFileRoute("/neighborhoods/westfield-nj")({
  head: () => ({
    meta: [
      { title: "Westfield NJ Real Estate | Homes for Sale in Westfield, NJ | Michelle David Realty Group" },
      { name: "description", content: "Explore homes for sale in Westfield, NJ with Michelle David Realty Group. Top-rated schools, walkable downtown, 55-min NYC commute. Median home price ~$875K. Call (908) 208-3775." },
      { property: "og:title", content: "Westfield NJ Real Estate | Homes for Sale in Westfield, NJ" },
      { property: "og:description", content: "Your guide to buying and selling real estate in Westfield, NJ — top schools, walkable downtown, and easy NYC access." },
      { property: "og:url", content: "https://www.michelledavidrealtygroup.com/neighborhoods/westfield-nj" },
      { property: "og:image", content: "https://www.michelledavidrealtygroup.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.michelledavidrealtygroup.com/neighborhoods/westfield-nj" }],
  }),
  component: WestfieldPage,
});

function WestfieldPage() {
  return (
    <SiteLayout>
      <JsonLd data={schema} />
      <PageHero
        eyebrow="Westfield, NJ · Union County"
        title={<>Live in <span className="italic text-gold">Westfield, NJ</span></>}
        subtitle="One of New Jersey's most celebrated towns — award-winning schools, a walkable downtown, and a direct train to NYC. Here's everything you need to know about buying or selling in Westfield."
        image={hoodWestfield}
        imageAlt="Westfield, NJ neighborhood street lined with homes"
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
              <p className="eyebrow">Why Westfield</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight text-navy md:text-5xl">
                The gold standard of <span className="italic text-gold">Union County living</span>
              </h2>
              <p className="mt-6 text-base leading-relaxed text-foreground/75">
                Westfield, New Jersey has long been the benchmark for suburban excellence in Union County. With a population of roughly 30,000, the town strikes an enviable balance between small-town charm and big-city accessibility — a walkable downtown, nationally recognized public schools, and one of the most active real estate markets in the state.
              </p>
              <p className="mt-4 text-base leading-relaxed text-foreground/75">
                Buyers come to Westfield for the schools. They stay for the lifestyle. Tree-lined streets, a genuinely vibrant downtown, and a community that takes pride in everything from its historic architecture to its local restaurants make Westfield one of the most desirable addresses in New Jersey.
              </p>
              <p className="mt-4 text-base leading-relaxed text-foreground/75">
                The market reflects that demand. Inventory moves quickly — often within days — and multiple-offer situations are common. Working with a local expert who knows which properties are coming before they hit Zillow is not optional here; it's a competitive advantage.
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
              Westfield real estate <span className="italic text-gold">by the numbers</span>
            </h2>
          </FadeUp>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Price Range", body: "Single-family homes in Westfield typically range from $475,000 for a smaller cape cod to $2M+ for a larger colonial near downtown. The sweet spot for most buyers is $700K–$1.1M." },
              { title: "Days on Market", body: "Well-priced homes in Westfield average 7–14 days on market. Competitively priced properties with recent updates often go to highest-and-best offers within the first weekend." },
              { title: "Lot Sizes", body: "Most single-family lots range from 0.1 to 0.5 acres. Homes near downtown tend to be on smaller lots with walkability to the train and shops offsetting the trade-off." },
              { title: "Property Types", body: "Victorian and Colonial-style homes dominate, with Cape Cods, ranches, and newer construction rounding out the market. Condos and townhomes are available downtown for buyers seeking low-maintenance living." },
              { title: "Buyer Competition", body: "Westfield is a seller's market. Inventory is consistently low and buyer demand is high. Getting pre-approved and working with a well-connected local agent is essential before you start touring homes." },
              { title: "School District", body: "Westfield Public Schools include 6 elementary schools, 2 middle schools, and Westfield High School. The district consistently earns 9–10/10 ratings and is a primary driver of home values." },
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
              Westfield, NJ <span className="italic text-gold">FAQ</span>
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
              Let's find your home in <span className="italic text-gold">Westfield</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/70">
              Michelle David Realty Group has deep roots in Westfield's real estate market. Whether you're buying your first home here or selling after years in the community, we'll guide you every step of the way.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                to="/search"
                className="inline-flex items-center gap-2 rounded-sm bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-widest text-gold-foreground transition hover:bg-gold/90"
              >
                Search Westfield Homes <ArrowRight className="h-4 w-4" />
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
              { name: "Summit, NJ", href: "/neighborhoods/summit-nj", desc: "Luxury living with Midtown Direct access" },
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
