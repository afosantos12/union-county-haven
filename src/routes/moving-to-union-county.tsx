import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { JsonLd } from "@/components/site/JsonLd";

export const Route = createFileRoute("/moving-to-union-county")({
  head: () => ({
    meta: [
      { title: "Moving to Union County NJ 2024 | Relocation Guide | Michelle David Realty Group" },
      { name: "description", content: "Complete relocation guide to Union County NJ. Compare Westfield, Summit, Cranford & Kenilworth — commute times to NYC, schools, cost of living, best neighborhoods. Call (908) 208-3775." },
      { property: "og:title", content: "Moving to Union County NJ | Relocation Guide | Michelle David Realty Group" },
      { property: "og:description", content: "Relocating to Union County, NJ? Compare the best towns by commute, schools, home prices, and lifestyle. Expert relocation guidance from Michelle David Realty Group." },
      { property: "og:url", content: "https://www.michelledavidrealtygroup.com/moving-to-union-county" },
      { property: "og:image", content: "https://www.michelledavidrealtygroup.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.michelledavidrealtygroup.com/moving-to-union-county" }],
  }),
  component: MovingPage,
});

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the best town in Union County NJ to live in?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The 'best' town in Union County depends on your priorities. Westfield is top-rated for its walkable downtown, excellent schools (9/10 GreatSchools), and strong community — ideal for families. Summit offers the highest-ranked schools (10/10) and direct train to NYC Midtown in 50 minutes. Cranford is a charming riverside town with excellent value at $615K median. Kenilworth offers the most affordable entry points (under $500K) with an easy highway commute.",
      },
    },
    {
      "@type": "Question",
      name: "How far is Union County NJ from New York City?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Union County is 20–30 miles from Manhattan. By NJ Transit train, commute times range from 35–55 minutes depending on town. Summit and Cranford are on NJ Transit's Raritan Valley Line with direct trains to NYC Penn Station. Westfield is on the same line, about 45–50 minutes to NYC. By car, expect 45–75 minutes depending on traffic and your specific destination in the city.",
      },
    },
    {
      "@type": "Question",
      name: "What is the cost of living in Union County NJ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Union County has a higher cost of living than the national average, largely driven by housing and property taxes. Median home prices range from ~$490K in Kenilworth to $1.35M in Summit. Property taxes average $12,000–$18,000/year depending on town and home value. However, the combination of excellent schools, safe neighborhoods, and fast NYC access makes it exceptional value for suburban NJ.",
      },
    },
    {
      "@type": "Question",
      name: "Does Union County NJ have good schools?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — Union County has some of the top-rated public schools in New Jersey. Westfield High School consistently ranks in the top 10% statewide. Summit High School is top-ranked in the state (10/10 GreatSchools). Cranford and Kenilworth also have strong school systems. New Jersey's public school system is routinely ranked #1 or #2 nationally by Education Week.",
      },
    },
    {
      "@type": "Question",
      name: "Is Union County NJ safe?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Union County's suburban towns rank among the safest communities in New Jersey. Westfield, Summit, Cranford, and Kenilworth consistently have crime rates well below national averages. NJ State Police statistics show these towns with some of the lowest crime indices in Essex, Union, and Morris counties. As with any area, crime varies by neighborhood — your agent can give you block-level context.",
      },
    },
  ],
};

const towns = [
  {
    name: "Westfield",
    median: "$875K",
    commute: "~45 min (NJ Transit)",
    schools: "9/10",
    vibe: "Walkable downtown, family-friendly, strong community",
    best_for: "Families prioritizing walkability + schools",
    href: "/neighborhoods/westfield-nj",
  },
  {
    name: "Summit",
    median: "$1.35M",
    commute: "~50 min (Midtown Direct)",
    schools: "10/10",
    vibe: "Affluent, top-rated schools, NYC professional community",
    best_for: "Professionals wanting the best of everything",
    href: "/neighborhoods/summit-nj",
  },
  {
    name: "Cranford",
    median: "$615K",
    commute: "~47 min (NJ Transit)",
    schools: "8/10",
    vibe: "Charming downtown, riverside setting, great value",
    best_for: "Value-seekers who want Westfield's vibe at lower cost",
    href: "/neighborhoods/cranford-nj",
  },
  {
    name: "Kenilworth",
    median: "$490K",
    commute: "~35 min (highway)",
    schools: "7/10",
    vibe: "Tight-knit, quiet residential, easy highway access",
    best_for: "Buyers who drive to work and want max space for $",
    href: "/neighborhoods/kenilworth-nj",
  },
];

const reasons = [
  {
    title: "NYC Access Without NYC Prices",
    body: "Union County gives you a 35–55 minute door-to-door commute to Manhattan at a fraction of Hoboken or Jersey City prices. You get a house with a yard, not a shoebox apartment.",
  },
  {
    title: "Top-Ranked Public Schools",
    body: "New Jersey is ranked #1 or #2 nationally for K-12 education virtually every year. Union County's public schools — especially Westfield and Summit — consistently rank in the top 5% statewide.",
  },
  {
    title: "Safe, Walkable Downtowns",
    body: "Westfield and Summit have vibrant Main Street downtowns with restaurants, boutiques, farmers markets, and community events. You get suburban space without suburban isolation.",
  },
  {
    title: "Strong Property Value Appreciation",
    body: "Union County has averaged 6–8% annual home price appreciation over the past decade. It's not just a place to live — it's a strong long-term investment.",
  },
  {
    title: "Diverse Community & Culture",
    body: "Union County offers one of the most culturally diverse environments in NJ. From international cuisine to cultural events and houses of worship, you'll find your community here.",
  },
  {
    title: "Outdoor Recreation",
    body: "Watchung Reservation (2,000+ acres of trails), Cranford's Orange Park, Mindowaskin Park in Westfield, and 140+ parks countywide. Not just suburbs — genuine green space.",
  },
];

const faqs = [
  {
    q: "What is the best town in Union County NJ to live in?",
    a: "It depends on your priorities. Westfield for walkability + family life. Summit for top schools and NYC commute. Cranford for value with charm. Kenilworth for affordability and space. Book a call with us and we'll tell you exactly which town fits your lifestyle and budget.",
  },
  {
    q: "How far is Union County from New York City?",
    a: "20–30 miles from Manhattan. NJ Transit train: 35–55 minutes. By car: 45–75 minutes depending on traffic. Summit offers the fastest train (Midtown Direct, no transfer needed).",
  },
  {
    q: "What is the cost of living in Union County NJ?",
    a: "Higher than national average — driven by housing and property taxes. Median home prices: $490K–$1.35M depending on town. Property taxes: $12K–$18K/year. But you're buying top schools, safety, and a 45-minute NYC commute.",
  },
  {
    q: "Does Union County have good schools?",
    a: "Yes — some of the best in New Jersey. Summit HS is 10/10, Westfield HS 9/10. NJ's public schools are ranked #1–2 nationally. School quality is the #1 reason families relocate here from NYC.",
  },
  {
    q: "Is Union County safe?",
    a: "Westfield, Summit, Cranford, and Kenilworth all rank among the safest communities in NJ with crime rates well below national averages. Families consistently cite safety as a top reason they chose Union County.",
  },
];

function MovingPage() {
  return (
    <SiteLayout>
      <JsonLd data={faqSchema} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy py-24 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(212,175,55,0.15),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold">Relocation Guide · Union County NJ</p>
            <h1 className="mt-4 font-serif text-4xl text-white md:text-5xl lg:text-6xl text-balance leading-tight">
              Moving to <span className="italic text-gold">Union County, NJ</span>
            </h1>
            <p className="mt-6 text-lg text-white/70 max-w-2xl">
              The definitive guide for relocating families and NYC professionals. Compare towns, commutes, schools, and home prices — so you move to the right neighborhood the first time.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="/contact" className="inline-flex items-center justify-center rounded-sm bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-navy transition-all hover:bg-gold/90">
                Free Relocation Consultation
              </a>
              <a href="tel:+19082083775" className="inline-flex items-center justify-center rounded-sm border border-white/30 px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-white transition-all hover:border-gold hover:text-gold">
                Call (908) 208-3775
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Union County */}
      <section className="bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Why Union County?</p>
            <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl text-balance">
              6 reasons families choose <span className="italic">Union County NJ</span>
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r, i) => (
              <div key={r.title} className="rounded-sm border border-border bg-card p-6">
                <span className="font-serif text-3xl text-gold/30">0{i + 1}</span>
                <h3 className="mt-2 font-semibold text-navy text-lg">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Town comparison */}
      <section className="bg-secondary/40 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Town Comparison</p>
            <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl text-balance">
              Which Union County town is right <span className="italic">for you?</span>
            </h2>
            <p className="mt-5 text-muted-foreground">Every town in Union County has a distinct personality. Here's the honest breakdown.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {towns.map((t) => (
              <Link key={t.name} to={t.href} className="group block rounded-sm border border-border bg-background p-7 transition-all hover:border-gold hover:shadow-card-soft">
                <div className="flex items-start justify-between">
                  <h3 className="font-serif text-2xl text-navy group-hover:text-gold transition-colors">{t.name}, NJ</h3>
                  <span className="text-xs font-medium text-gold">Explore →</span>
                </div>
                <p className="mt-1 text-sm italic text-muted-foreground">{t.vibe}</p>
                <div className="mt-5 grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Median Price</p>
                    <p className="mt-1 font-semibold text-navy">{t.median}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">NYC Commute</p>
                    <p className="mt-1 font-semibold text-navy">{t.commute}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">Schools</p>
                    <p className="mt-1 font-semibold text-navy">{t.schools}</p>
                  </div>
                </div>
                <div className="mt-4 border-t border-border pt-4">
                  <p className="text-xs text-muted-foreground"><span className="font-semibold text-navy">Best for:</span> {t.best_for}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Commute guide */}
      <section className="bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="eyebrow">NYC Commute</p>
              <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl text-balance">
                The commute from <span className="italic">Union County to NYC</span>
              </h2>
              <p className="mt-5 text-muted-foreground">
                NJ Transit's Raritan Valley Line connects most Union County towns directly to Newark Penn (with connection to NYC Penn Station) or to Hoboken Terminal. Monthly passes typically run $200–$280 depending on your zone.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  { town: "Cranford", line: "Raritan Valley Line", time: "~47 min to Newark Penn + PATH", monthly: "~$220/mo" },
                  { town: "Westfield", line: "Raritan Valley Line", time: "~50 min to NYC Penn Station", monthly: "~$240/mo" },
                  { town: "Summit", line: "Raritan Valley Line (Midtown Direct)", time: "~50 min direct to NYC Penn", monthly: "~$250/mo" },
                  { town: "Kenilworth", line: "Best by car / NJ Transit bus", time: "~35 min drive to Newark", monthly: "Varies" },
                ].map((row) => (
                  <div key={row.town} className="flex flex-col gap-1 rounded-sm border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-semibold text-navy">{row.town}</p>
                      <p className="text-xs text-muted-foreground">{row.line}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-navy">{row.time}</p>
                      <p className="text-xs text-muted-foreground">{row.monthly}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="eyebrow">Relocation Checklist</p>
              <h2 className="mt-4 font-serif text-3xl text-navy text-balance">Your NJ relocation <span className="italic">to-do list</span></h2>
              <div className="mt-6 space-y-3">
                {[
                  "Get pre-approved for a mortgage (before you start touring)",
                  "Research NJ property tax rates by town (they vary significantly)",
                  "Explore NJHMFA first-time buyer programs if applicable",
                  "Visit your top 2–3 towns on a weekday morning (feel the commute)",
                  "Tour schools if you have children — open houses are in spring",
                  "Hire a local Union County buyer's agent (costs you nothing)",
                  "Budget for NJ attorney fees at closing (~$1,200–$1,500)",
                  "Update your NJ driver's license within 60 days of moving",
                  "Register to vote and update car registration in NJ",
                  "Connect with your new town's community Facebook groups",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm">
                    <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border-2 border-gold text-xs font-bold text-gold">{i + 1}</span>
                    <span className="text-muted-foreground">{item}</span>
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
            Relocation <span className="italic">questions answered</span>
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
              { href: "/neighborhoods/westfield-nj", label: "Westfield NJ Guide" },
              { href: "/neighborhoods/summit-nj", label: "Summit NJ Guide" },
              { href: "/school-districts", label: "School Districts" },
              { href: "/nj-property-taxes", label: "NJ Property Taxes" },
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
          <p className="eyebrow text-gold">We'll Be Your Guide</p>
          <h2 className="mt-4 font-serif text-4xl text-white md:text-5xl text-balance">
            Let's find the right town for <span className="italic">your family</span>
          </h2>
          <p className="mt-5 text-white/70">
            Michelle David was born and raised in Union County. She knows every block, every school, every neighborhood quirk. One conversation will save you weeks of research.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a href="/contact" className="inline-flex items-center justify-center rounded-sm bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-widest text-navy transition-all hover:bg-gold/90">
              Schedule a Relocation Call
            </a>
            <a href="/neighborhoods" className="inline-flex items-center justify-center rounded-sm border border-white/30 px-8 py-4 text-xs font-semibold uppercase tracking-widest text-white transition-all hover:border-gold hover:text-gold">
              Explore All Neighborhoods →
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
