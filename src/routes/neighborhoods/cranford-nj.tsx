import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { FadeUp } from "@/components/site/FadeUp";
import { JsonLd } from "@/components/site/JsonLd";
import hoodCranford from "@/assets/hood-cranford.jpg";
import { School, Train, Home, MapPin, ArrowRight } from "lucide-react";

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Place",
      "@id": "https://www.michelledavidrealtygroup.com/neighborhoods/cranford-nj#place",
      "name": "Cranford, New Jersey",
      "description": "Cranford, NJ is a charming, family-friendly township in Union County known for its walkable downtown, beautiful Victorian homes, Rahway River parks, and excellent NYC commute.",
      "geo": { "@type": "GeoCoordinates", "latitude": 40.6579, "longitude": -74.2996 },
      "containedInPlace": { "@type": "AdministrativeArea", "name": "Union County, New Jersey" },
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the average home price in Cranford, NJ?",
          "acceptedAnswer": { "@type": "Answer", "text": "Home prices in Cranford, NJ typically range from $400,000 to $900,000, with the median around $575,000–$650,000. Cranford offers significantly more value than neighboring Westfield or Summit while sharing many of the same lifestyle benefits. Call Michelle David Realty Group at (908) 208-3775 for a current market report." },
        },
        {
          "@type": "Question",
          "name": "Is Cranford, NJ a good place to live?",
          "acceptedAnswer": { "@type": "Answer", "text": "Cranford is one of Union County's most beloved towns — a genuine small-town feel with excellent schools, a vibrant walkable downtown, kayaking on the Rahway River, and a friendly community. It consistently attracts buyers who want Westfield's lifestyle at a more accessible price point." },
        },
        {
          "@type": "Question",
          "name": "How far is Cranford, NJ from New York City?",
          "acceptedAnswer": { "@type": "Answer", "text": "Cranford is approximately 20 miles from Midtown Manhattan. NJ Transit's Raritan Valley Line connects Cranford's train station to New York Penn Station in approximately 45–50 minutes." },
        },
        {
          "@type": "Question",
          "name": "What makes Cranford, NJ unique?",
          "acceptedAnswer": { "@type": "Answer", "text": "Cranford is often called the 'Venice of New Jersey' for its beautiful parks, canoe clubs, and recreational trails along the Rahway River. Combined with a charming walkable downtown, annual community events like the Summer Arts and Music Festival, and strong community pride, Cranford has a character few NJ towns can match." },
        },
        {
          "@type": "Question",
          "name": "How do I buy a home in Cranford, NJ?",
          "acceptedAnswer": { "@type": "Answer", "text": "Start by getting pre-approved for a mortgage, then work with a local agent who knows Cranford's neighborhoods intimately. Michelle David Realty Group serves Cranford buyers and sellers and can provide a personalized market analysis. Call (908) 208-3775 to get started." },
        },
      ],
    },
  ],
};

const stats = [
  { label: "Median Home Price", value: "$615K", sub: "Single-family homes" },
  { label: "NYC Train Commute", value: "~47 min", sub: "NJ Transit Raritan Valley Line" },
  { label: "School Rating", value: "8/10", sub: "Cranford Public Schools" },
  { label: "Population", value: "~24K", sub: "Township of Cranford" },
];

const highlights = [
  {
    icon: School,
    title: "Strong Public Schools",
    body: "Cranford Public Schools earn 8/10 ratings and offer a strong academic curriculum, arts programs, and competitive athletics. Cranford High School graduates are consistently accepted to competitive colleges, and the district maintains small class sizes and strong parent involvement.",
  },
  {
    icon: Train,
    title: "Quick NYC Commute",
    body: "NJ Transit's Raritan Valley Line stops in downtown Cranford, providing service to New York Penn Station in approximately 47 minutes. With a train station right in the heart of town, commuters can walk to the platform from local restaurants and shops.",
  },
  {
    icon: Home,
    title: "Outstanding Value",
    body: "Cranford offers some of Union County's best value for buyers priced out of Westfield or Summit. Beautiful Victorian, Colonial, and Cape Cod homes are available at significantly lower price points — often on larger lots — making Cranford ideal for first-time buyers and growing families.",
  },
  {
    icon: MapPin,
    title: "The Venice of New Jersey",
    body: "Cranford's Rahway River parks, canoe clubs, and extensive trail system have earned it the nickname 'Venice of New Jersey.' Combined with a charming walkable downtown featuring independent restaurants, local shops, and regular community events, Cranford has a character all its own.",
  },
];

const faqs = [
  {
    q: "What is the average home price in Cranford, NJ?",
    a: "Cranford's median home price is approximately $615,000 for single-family homes, with prices ranging from $400K for a starter home to $900K+ for a larger colonial or Victorian. It offers considerably more value per square foot than Westfield or Summit.",
  },
  {
    q: "Is Cranford, NJ a good place for families?",
    a: "Absolutely. Cranford is one of Union County's most family-friendly towns. Strong schools, safe streets, the Rahway River parks and trails, a community pool, and an annual summer festival make it a great place to raise children.",
  },
  {
    q: "What is the commute like from Cranford to NYC?",
    a: "Excellent. The NJ Transit Raritan Valley Line runs through downtown Cranford with service to Penn Station in ~47 minutes. The train station is walkable from the town center, making it a true transit-oriented community.",
  },
  {
    q: "How competitive is the Cranford, NJ real estate market?",
    a: "Cranford has become increasingly competitive as buyers seek Westfield-adjacent lifestyle at lower price points. Well-priced homes under $700K often attract multiple offers. Working with a local agent gives you a real edge in this market.",
  },
  {
    q: "What types of homes are available in Cranford, NJ?",
    a: "Cranford's housing stock is diverse — Victorian-era homes, Colonials, Cape Cods, split-levels, and ranches. The town also has condos and newer townhome developments near downtown for buyers seeking low-maintenance living.",
  },
];

export const Route = createFileRoute("/neighborhoods/cranford-nj")({
  head: () => ({
    meta: [
      { title: "Cranford NJ Real Estate | Homes for Sale in Cranford, NJ | Michelle David Realty Group" },
      { name: "description", content: "Explore homes for sale in Cranford, NJ with Michelle David Realty Group. Charming downtown, Rahway River parks, 47-min NYC commute. Median home price ~$615K. Call (908) 208-3775." },
      { property: "og:title", content: "Cranford NJ Real Estate | Homes for Sale in Cranford, NJ" },
      { property: "og:description", content: "Your guide to real estate in Cranford, NJ — family-friendly, walkable downtown, and outstanding value in Union County." },
      { property: "og:url", content: "https://www.michelledavidrealtygroup.com/neighborhoods/cranford-nj" },
      { property: "og:image", content: "https://www.michelledavidrealtygroup.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.michelledavidrealtygroup.com/neighborhoods/cranford-nj" }],
  }),
  component: CranfordPage,
});

function CranfordPage() {
  return (
    <SiteLayout>
      <JsonLd data={schema} />
      <PageHero
        eyebrow="Cranford, NJ · Union County"
        title={<>Live in <span className="italic text-gold">Cranford, NJ</span></>}
        subtitle="Union County's hidden gem — a walkable downtown, Rahway River parks, strong schools, and a 47-minute train to NYC, all at a price that makes sense. Your complete guide to Cranford real estate."
        image={hoodCranford}
        imageAlt="Cranford, NJ charming neighborhood with Victorian homes"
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
              <p className="eyebrow">Why Cranford</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight text-navy md:text-5xl">
                The <span className="italic text-gold">Venice of New Jersey</span>
              </h2>
              <p className="mt-6 text-base leading-relaxed text-foreground/75">
                Cranford, New Jersey offers something increasingly rare in today's market: a town with genuine character, strong schools, and a real community feel — at a price point that still makes financial sense for buyers. It's consistently one of the most searched towns in Union County among buyers who discover that Westfield or Summit is just out of reach.
              </p>
              <p className="mt-4 text-base leading-relaxed text-foreground/75">
                But Cranford isn't a consolation prize. It's a destination in its own right. The Rahway River runs through town, lined with parks, canoe clubs, and walking trails that rival anything you'll find in more expensive neighboring communities. Downtown Cranford has its own café culture, local restaurants, and an energy that bigger-budget towns often lack.
              </p>
              <p className="mt-4 text-base leading-relaxed text-foreground/75">
                For buyers, Cranford represents one of Union County's smartest long-term bets: a town with strong fundamentals, a NJ Transit station in the heart of downtown, and increasing demand as buyers discover its quality of life.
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
              Cranford real estate <span className="italic text-gold">by the numbers</span>
            </h2>
          </FadeUp>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Price Range", body: "Single-family homes in Cranford typically range from $400,000 for a starter home to $900,000 for a larger updated colonial. The most active price range is $500K–$750K — still very accessible compared to neighboring towns." },
              { title: "Days on Market", body: "Well-priced Cranford homes typically sell in 14–30 days. Entry-level and move-in-ready homes under $700K can attract multiple offers, especially in spring and early fall." },
              { title: "Lot Sizes", body: "Cranford lots range from 0.1 acres in denser neighborhoods near downtown to 0.4+ acres in quieter residential areas. Many buyers find they can get more land for their dollar compared to Westfield or Summit." },
              { title: "Property Types", body: "Cranford's housing stock includes Victorians, Colonials, Cape Cods, split-levels, and ranches. The town also has condominiums and newer townhome communities for buyers seeking low-maintenance options." },
              { title: "Investment Appeal", body: "Cranford is increasingly popular with investors and first-time buyers recognizing its long-term value. As Westfield and Summit prices rise, Cranford appreciation has accelerated. Rental demand is also strong due to the train station." },
              { title: "School District", body: "Cranford Public Schools earn strong ratings and maintain an engaged community. Cranford High School has a solid college prep curriculum, and the district's small size allows for more personalized attention." },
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
              Cranford, NJ <span className="italic text-gold">FAQ</span>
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
              Let's find your home in <span className="italic text-gold">Cranford</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/70">
              Michelle David Realty Group knows Cranford inside and out — from the best blocks near the train to the hidden gems along the Rahway River. Let us help you make your move.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                to="/search"
                className="inline-flex items-center gap-2 rounded-sm bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-widest text-gold-foreground transition hover:bg-gold/90"
              >
                Search Cranford Homes <ArrowRight className="h-4 w-4" />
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
