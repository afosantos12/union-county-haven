import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { FadeUp } from "@/components/site/FadeUp";
import { JsonLd } from "@/components/site/JsonLd";
import hoodKenilworth from "@/assets/hood-kenilworth.jpg";
import { School, Car, Home, MapPin, ArrowRight } from "lucide-react";

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Place",
      "@id": "https://www.michelledavidrealtygroup.com/neighborhoods/kenilworth-nj#place",
      "name": "Kenilworth, New Jersey",
      "description": "Kenilworth, NJ is a tight-knit Union County borough offering excellent value, strong community spirit, convenient highway access, and a proud small-town character.",
      "geo": { "@type": "GeoCoordinates", "latitude": 40.6776, "longitude": -74.2946 },
      "containedInPlace": { "@type": "AdministrativeArea", "name": "Union County, New Jersey" },
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the average home price in Kenilworth, NJ?",
          "acceptedAnswer": { "@type": "Answer", "text": "Home prices in Kenilworth, NJ typically range from $300,000 to $700,000, with the median around $450,000–$525,000. Kenilworth offers some of the best value in Union County, making it ideal for first-time buyers and those looking to maximize their dollar in a desirable location. Contact Michelle David Realty Group at (908) 208-3775 for current Kenilworth market data." },
        },
        {
          "@type": "Question",
          "name": "Is Kenilworth, NJ a good place to live?",
          "acceptedAnswer": { "@type": "Answer", "text": "Kenilworth is a tight-knit, safe, and welcoming community with strong local pride. It offers convenient access to the Garden State Parkway and Route 22, good schools, and some of the best home values in Union County. Michelle David Realty Group is headquartered in Kenilworth and knows every street." },
        },
        {
          "@type": "Question",
          "name": "How far is Kenilworth, NJ from New York City?",
          "acceptedAnswer": { "@type": "Answer", "text": "Kenilworth is approximately 20 miles from Midtown Manhattan. It offers convenient highway access via the Garden State Parkway (Exit 138) and Route 22. NJ Transit bus service and access to nearby train stations in neighboring Cranford and Westfield provide additional commuting options." },
        },
        {
          "@type": "Question",
          "name": "Why should I buy a home in Kenilworth, NJ?",
          "acceptedAnswer": { "@type": "Answer", "text": "Kenilworth offers exceptional value in one of New Jersey's most desirable counties. You get more home for your money, a safe and community-oriented environment, great highway access, and proximity to Cranford, Westfield, and Summit. For buyers who want Union County living without the Union County premium price, Kenilworth is the answer." },
        },
        {
          "@type": "Question",
          "name": "What are the schools like in Kenilworth, NJ?",
          "acceptedAnswer": { "@type": "Answer", "text": "Kenilworth has its own school district with a strong focus on community and academics. David Brearley High School offers a well-rounded curriculum. The smaller district size allows for more individualized attention and a tight-knit school community feel." },
        },
      ],
    },
  ],
};

const stats = [
  { label: "Median Home Price", value: "$490K", sub: "Single-family homes" },
  { label: "NYC Drive", value: "~35 min", sub: "Via Garden State Parkway" },
  { label: "Borough Size", value: "2.1 sq mi", sub: "Compact & walkable" },
  { label: "Population", value: "~8K", sub: "Borough of Kenilworth" },
];

const highlights = [
  {
    icon: School,
    title: "Community-Focused Schools",
    body: "Kenilworth's own school district fosters a close-knit academic community. David Brearley High School provides a well-rounded education with a strong sense of student belonging. Smaller class sizes mean teachers and students know each other — a meaningful difference from larger districts.",
  },
  {
    icon: Car,
    title: "Unbeatable Convenience",
    body: "Kenilworth sits at the intersection of Union County's best highway access: the Garden State Parkway (Exit 138), Route 22, and Route 82 all pass through or near the borough. NYC is roughly 35 minutes by car, and nearby Cranford and Westfield train stations are just minutes away.",
  },
  {
    icon: Home,
    title: "Best Value in Union County",
    body: "Kenilworth is the value story of Union County. Buyers consistently find that they can purchase a well-maintained, move-in-ready home with a garage, yard, and updated kitchen for significantly less than neighboring Cranford or Westfield — without sacrificing the Union County lifestyle.",
  },
  {
    icon: MapPin,
    title: "Small-Town Character",
    body: "With just over 8,000 residents, Kenilworth has the kind of community character that larger towns lose. Local events, block parties, and a close-knit borough government keep neighbors connected. Michelle David Realty Group is proud to call Kenilworth home.",
  },
];

const faqs = [
  {
    q: "What is the average home price in Kenilworth, NJ?",
    a: "The median home price in Kenilworth is approximately $490,000, with homes ranging from $300K for a starter property to $700K+ for a larger updated home. It's consistently one of Union County's most affordable markets while maintaining quality and desirability.",
  },
  {
    q: "Is Kenilworth, NJ good for first-time home buyers?",
    a: "Kenilworth is one of the best towns in Union County for first-time buyers. Lower price points, manageable property taxes relative to the area, and a welcoming community make it an ideal entry into New Jersey real estate.",
  },
  {
    q: "What is the commute like from Kenilworth, NJ?",
    a: "Kenilworth offers flexible commuting options. NYC is ~35 minutes by car via the Garden State Parkway. NJ Transit train access is available via nearby Cranford and Westfield stations, and bus connections are also available.",
  },
  {
    q: "How competitive is the Kenilworth, NJ real estate market?",
    a: "Kenilworth's market has grown more competitive as buyers recognize its value. Well-priced move-in-ready homes regularly attract multiple offers. Working with a local expert — like Michelle David Realty Group, which is based right here in Kenilworth — gives you a genuine edge.",
  },
  {
    q: "What types of homes are available in Kenilworth, NJ?",
    a: "Kenilworth offers a mix of cape cods, colonials, ranches, split-levels, and smaller bungalows. Most homes sit on modest lots with garages. The borough also has some newer construction and renovation projects as the market continues to evolve.",
  },
];

export const Route = createFileRoute("/neighborhoods/kenilworth-nj")({
  head: () => ({
    meta: [
      { title: "Kenilworth NJ Realtor | Local Office at 632 Boulevard | Michelle David" },
      { name: "description", content: "Looking for a realtor in Kenilworth, NJ? Michelle David Realty Group's office is at 632 Boulevard. We help Kenilworth buyers, sellers and downsizing seniors. Call (908) 208-3775." },
      { property: "og:title", content: "Kenilworth NJ Realtor | Local Office at 632 Boulevard | Michelle David" },
      { property: "og:description", content: "Looking for a realtor in Kenilworth, NJ? Michelle David Realty Group's office is at 632 Boulevard. We help Kenilworth buyers, sellers and downsizing seniors. Call (908) 208-3775." },
      { name: "twitter:title", content: "Kenilworth NJ Realtor | Local Office at 632 Boulevard | Michelle David" },
      { name: "twitter:description", content: "Looking for a realtor in Kenilworth, NJ? Michelle David Realty Group's office is at 632 Boulevard. We help Kenilworth buyers, sellers and downsizing seniors. Call (908) 208-3775." },
      { property: "og:url", content: "https://www.michelledavidrealtygroup.com/neighborhoods/kenilworth-nj" },
      { property: "og:image", content: "https://www.michelledavidrealtygroup.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.michelledavidrealtygroup.com/neighborhoods/kenilworth-nj" }],
  }),
  component: KenilworthPage,
});

function KenilworthPage() {
  return (
    <SiteLayout>
      <JsonLd data={schema} />
      <PageHero
        eyebrow="Kenilworth, NJ · Union County"
        title={<>Your <span className="italic text-gold">Kenilworth, NJ</span> Realtor, Right Here on the Boulevard</>}
        subtitle="Looking for a realtor in Kenilworth? Our office is at 632 Boulevard, right in town. Michelle David Realty Group helps Kenilworth buyers, sellers and long-time homeowners ready to downsize, with the same local knowledge we bring to all of Union County."
        image={hoodKenilworth}
        imageAlt="Kenilworth, NJ residential neighborhood"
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
              <p className="eyebrow">Why Kenilworth</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight text-navy md:text-5xl">
                Union County's <span className="italic text-gold">best-kept secret</span>
              </h2>
              <p className="mt-6 text-base leading-relaxed text-foreground/75">
                Kenilworth isn't just where Michelle David Realty Group is headquartered — it's a town we're genuinely proud to call home. This small Union County borough packs a lot into its 2.1 square miles: safe streets, a true community feel, convenient highway access, and home prices that make Union County living accessible to a much wider range of buyers.
              </p>
              <p className="mt-4 text-base leading-relaxed text-foreground/75">
                Buyers who come to Kenilworth typically do so after realizing that comparable homes in Cranford, Westfield, or Summit are out of their budget. What they discover is that Kenilworth doesn't require a compromise. Yes, the prices are lower. But the neighborhood pride, community events, and quality of life are as strong as anywhere in the county.
              </p>
              <p className="mt-4 text-base leading-relaxed text-foreground/75">
                For investors, Kenilworth's trajectory is particularly compelling. As Union County prices continue rising across all markets, the gap between Kenilworth's prices and its neighbors' is gradually closing — making now an excellent time to enter.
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
              Kenilworth real estate <span className="italic text-gold">by the numbers</span>
            </h2>
          </FadeUp>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Price Range", body: "Single-family homes in Kenilworth range from approximately $300,000 for a smaller property to $700,000 for a larger updated home. First-time buyers will find excellent options in the $350K–$550K range." },
              { title: "Days on Market", body: "Kenilworth homes typically sell in 14–35 days. Well-maintained, move-in-ready homes in the $400K–$600K range generate strong interest and can go quickly in a competitive market." },
              { title: "Property Taxes", body: "While New Jersey property taxes are generally high, Kenilworth's lower home values mean tax bills are more manageable than in Summit or Westfield. Always factor total housing costs — not just purchase price — when comparing towns." },
              { title: "Lot Sizes", body: "Most Kenilworth properties sit on lots of 0.1 to 0.3 acres. The borough's compact footprint means you're never far from parks, shops, or highway access. Many homes include garages and private driveways." },
              { title: "Investment Upside", body: "Kenilworth has steadily appreciated over the past decade as buyers seek affordability within Union County. Its proximity to Cranford and Westfield, combined with its own desirability, positions it well for continued value growth." },
              { title: "Local Amenities", body: "Kenilworth has its own parks, sports leagues, and a community-first culture. Route 22 provides access to major retailers and dining. Garden State Plaza and Short Hills Mall are both within easy driving distance." },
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
              Kenilworth, NJ <span className="italic text-gold">FAQ</span>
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
              Let's find your home in <span className="italic text-gold">Kenilworth</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/70">
              Kenilworth is our home. We know every street, every block, and every opportunity in this market. Whether you're buying your first home or selling after decades in the community, we're here to guide you.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                to="/search"
                className="inline-flex items-center gap-2 rounded-sm bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-widest text-gold-foreground transition hover:bg-gold/90"
              >
                Search Kenilworth Homes <ArrowRight className="h-4 w-4" />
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
              { name: "Summit, NJ", href: "/neighborhoods/summit-nj", desc: "Luxury living with Midtown Direct access" },
              { name: "Cranford, NJ", href: "/neighborhoods/cranford-nj", desc: "Charming, walkable, and family-friendly" },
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
