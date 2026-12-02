import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { JsonLd } from "@/components/site/JsonLd";

export const Route = createFileRoute("/first-time-buyers")({
  head: () => ({
    meta: [
      { title: "First-Time Homebuyer Guide NJ 2024 | Union County | Michelle David Realty Group" },
      { name: "description", content: "Complete first-time homebuyer guide for New Jersey. Learn NJ mortgage programs, down payment assistance, step-by-step buying process, and what to expect in Union County. Call (908) 208-3775." },
      { property: "og:title", content: "First-Time Homebuyer Guide NJ | Michelle David Realty Group" },
      { property: "og:description", content: "Step-by-step guide to buying your first home in New Jersey — NJ mortgage programs, NJHMFA down payment assistance, and Union County home buying tips." },
      { property: "og:url", content: "https://www.michelledavidrealtygroup.com/first-time-buyers" },
      { property: "og:image", content: "https://www.michelledavidrealtygroup.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.michelledavidrealtygroup.com/first-time-buyers" }],
  }),
  component: FirstTimeBuyersPage,
});

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much do I need for a down payment on my first home in NJ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In New Jersey, first-time buyers can put as little as 3% down with a conventional loan, or 3.5% with an FHA loan. The NJHMFA First-Time Homebuyer Mortgage Program offers down payment and closing cost assistance up to $10,000 for qualified buyers, and the Down Payment Assistance program can provide an additional $10,000 forgivable loan if you stay in the home for 5 years.",
      },
    },
    {
      "@type": "Question",
      name: "What credit score do I need to buy a home in New Jersey?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For a conventional mortgage in NJ, most lenders require a minimum credit score of 620. FHA loans allow scores as low as 580 (with 3.5% down) or even 500 (with 10% down). NJHMFA programs typically require a minimum score of 640. A higher score (700+) will get you better interest rates and save thousands over the life of the loan.",
      },
    },
    {
      "@type": "Question",
      name: "What is the NJHMFA First-Time Homebuyer Program?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The New Jersey Housing and Mortgage Finance Agency (NJHMFA) offers below-market 30-year fixed-rate mortgages plus up to $10,000 in down payment and closing cost assistance (DPA). The DPA is a 0% interest, 5-year forgivable loan — if you stay in the home 5 years, you owe nothing. Income and purchase price limits apply based on county.",
      },
    },
    {
      "@type": "Question",
      name: "How long does it take to buy a home in Union County NJ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In Union County, the typical buying timeline is 60–90 days from starting your home search to closing. Pre-approval takes 1–3 days, finding a home averages 4–8 weeks in the current market, and closing after an accepted offer takes 30–45 days. Working with an experienced local agent like Michelle David shortens the timeline by helping you make strong offers quickly.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need a real estate agent as a first-time buyer in NJ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "While not legally required, first-time buyers in NJ strongly benefit from buyer's agent representation. In most NJ transactions, the seller pays the buyer's agent commission, so you get expert guidance at no direct cost to you. Your agent negotiates on your behalf, navigates attorney review, inspections, and title — protecting you from costly mistakes.",
      },
    },
    {
      "@type": "Question",
      name: "What are closing costs for buyers in New Jersey?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Buyers in NJ typically pay 2–5% of the purchase price in closing costs. These include lender fees (origination, appraisal, credit report), title insurance and search fees, attorney fees ($1,000–$1,500), homeowner's insurance prepayment, property tax escrow, and recording fees. On a $500,000 home, expect $10,000–$25,000 in closing costs.",
      },
    },
  ],
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to Buy Your First Home in New Jersey",
  description: "Step-by-step guide to purchasing your first home in New Jersey, from getting pre-approved to closing.",
  step: [
    { "@type": "HowToStep", name: "Check Your Finances", text: "Review your credit score, calculate your debt-to-income ratio, and determine how much you can afford. Most lenders want a DTI below 43%." },
    { "@type": "HowToStep", name: "Get Pre-Approved", text: "Contact 2–3 lenders to compare rates. A pre-approval letter shows sellers you're serious and clarifies your maximum budget." },
    { "@type": "HowToStep", name: "Choose a Buyer's Agent", text: "Select a local REALTOR who knows the Union County market. The seller typically pays your agent's commission." },
    { "@type": "HowToStep", name: "Search for Homes", text: "Work with your agent to tour homes within your budget. In Union County's competitive market, be ready to act quickly." },
    { "@type": "HowToStep", name: "Make an Offer", text: "Your agent will craft a competitive offer with contingencies including financing, inspection, and attorney review." },
    { "@type": "HowToStep", name: "Attorney Review", text: "New Jersey requires a 3-business-day attorney review period after signing. Your attorney can modify or void the contract during this time." },
    { "@type": "HowToStep", name: "Home Inspection", text: "Hire a licensed NJ home inspector to evaluate the property. You can negotiate repairs or a price reduction based on findings." },
    { "@type": "HowToStep", name: "Mortgage Commitment", text: "Your lender completes the full underwriting process and issues a mortgage commitment letter, usually within 30 days." },
    { "@type": "HowToStep", name: "Final Walkthrough & Closing", text: "Do a final walkthrough 24 hours before closing. At closing, you'll sign documents, pay closing costs, and receive the keys." },
  ],
};

const steps = [
  { num: "01", title: "Check Your Finances", body: "Review your credit score (aim for 680+), calculate your debt-to-income ratio, and save 3–5% for a down payment plus 2–5% for closing costs. Get a free credit report at AnnualCreditReport.com." },
  { num: "02", title: "Get Pre-Approved", body: "Contact 2–3 NJ lenders to compare rates and terms. A pre-approval letter (not just pre-qualification) tells sellers you're serious. Explore NJHMFA programs for down payment assistance up to $10,000." },
  { num: "03", title: "Choose Your Buyer's Agent", body: "A local Union County agent costs you nothing — the seller pays the commission. Choose someone who knows your target towns inside out and can spot good value quickly." },
  { num: "04", title: "Define Your Must-Haves", body: "List non-negotiables (bedrooms, school district, commute) vs. nice-to-haves. In Union County, being flexible on style or condition often wins you a better value than fixating on a perfect listing." },
  { num: "05", title: "Tour Homes & Make an Offer", body: "In competitive markets like Westfield and Summit, homes move in days. Review comps, trust your agent's pricing intel, and make strong offers with clean terms when you find the right home." },
  { num: "06", title: "NJ Attorney Review (3 Days)", body: "After signing a contract, New Jersey law gives both parties 3 business days to have attorneys review and modify the terms. This protects you — your attorney can negotiate repairs, price, or contract language." },
  { num: "07", title: "Inspection & Negotiation", body: "Hire a licensed NJ home inspector. Use findings to negotiate repairs or credits. A good agent knows what to push for and what's standard wear-and-tear in Union County homes." },
  { num: "08", title: "Mortgage Underwriting", body: "Your lender fully underwrites your loan — verifying income, assets, and the property appraisal. Respond quickly to document requests. Avoid opening new credit lines or making large purchases during this period." },
  { num: "09", title: "Clear to Close & Closing Day", body: "Once you receive 'Clear to Close,' schedule your final walkthrough 24 hours before closing. Bring a cashier's check or wire for closing costs and down payment. Sign the papers, get the keys." },
];

const programs = [
  {
    name: "NJHMFA First-Time Homebuyer Mortgage",
    desc: "Below-market 30-year fixed rate + up to $10,000 DPA as a 5-year forgivable loan. Requires 640+ credit score. Purchase price limits apply by county.",
    tag: "Most Popular",
  },
  {
    name: "FHA Loan",
    desc: "3.5% down payment, 580+ credit score. More flexible qualification standards than conventional loans. Good for buyers with limited credit history.",
    tag: "Low Down Payment",
  },
  {
    name: "Conventional 97 (Fannie/Freddie)",
    desc: "3% down for first-time buyers. Better than FHA if your credit score is 680+ because you can cancel PMI once you reach 20% equity.",
    tag: "Best Rate w/ Good Credit",
  },
  {
    name: "USDA Loan",
    desc: "0% down for rural/suburban areas. Parts of Union County may qualify. Income limits apply. Very low mortgage insurance rates.",
    tag: "0% Down",
  },
];

const faqs = [
  {
    q: "How much do I need for a down payment on my first home in NJ?",
    a: "As little as 3% down with a conventional loan, or 3.5% with FHA. NJHMFA's Down Payment Assistance program can provide up to $10,000 as a 5-year forgivable loan. On a $500K Union County home, that's $15,000–$25,000 out of pocket before closing costs.",
  },
  {
    q: "What credit score do I need to buy a home in NJ?",
    a: "Most lenders want 620+ for conventional, 580+ for FHA. NJHMFA programs require 640+. A score of 700+ unlocks better rates — even a 0.5% rate difference on a $500K loan saves $52,000+ over 30 years.",
  },
  {
    q: "How long does it take to buy a home in Union County NJ?",
    a: "Typically 60–90 days from first offer to close. Pre-approval: 1–3 days. Finding the right home: 4–8 weeks. Under contract to close: 30–45 days. We'll help you move fast in a competitive market.",
  },
  {
    q: "What are closing costs for buyers in NJ?",
    a: "Budget 2–5% of purchase price. Includes lender fees, title insurance, attorney fees ($1,000–$1,500), homeowner's insurance prepayment, property tax escrow, and recording fees. On $500K, expect $10,000–$25,000.",
  },
  {
    q: "Do I need a real estate attorney in NJ?",
    a: "Yes — New Jersey is an attorney-review state. Both buyer and seller hire separate attorneys, typically costing $1,000–$1,500. Your attorney negotiates contract modifications during the 3-day review period and protects your interests at closing.",
  },
  {
    q: "What is the NJ attorney review period?",
    a: "After you and the seller sign a purchase contract, New Jersey gives both attorneys 3 business days to review, modify, or disapprove the contract. This powerful consumer protection is unique to NJ and gives first-time buyers an important safety net.",
  },
];

function FirstTimeBuyersPage() {
  return (
    <SiteLayout>
      <JsonLd data={faqSchema} />
      <JsonLd data={howToSchema} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy py-24 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.12),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold">First-Time Buyer Guide · New Jersey</p>
            <h1 className="mt-4 font-serif text-4xl text-white md:text-5xl lg:text-6xl text-balance leading-tight">
              Your Complete Guide to Buying a Home in <span className="italic text-gold">New Jersey</span>
            </h1>
            <p className="mt-6 text-lg text-white/70 max-w-2xl">
              Everything first-time buyers need to know — NJ mortgage programs, down payment assistance, the attorney review process, and how to compete in Union County's market.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="/contact" className="inline-flex items-center justify-center rounded-sm bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-navy transition-all hover:bg-gold/90">
                Schedule a Free Buyer Consult
              </a>
              <a href="tel:+19082083775" className="inline-flex items-center justify-center rounded-sm border border-white/30 px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-white transition-all hover:border-gold hover:text-gold">
                Call (908) 208-3775
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick stats */}
      <section className="border-b border-border bg-card py-10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { stat: "3%", label: "Minimum Down Payment (Conventional)" },
              { stat: "$10K", label: "Max NJHMFA Down Payment Assistance" },
              { stat: "60–90", label: "Typical Days from Offer to Close" },
              { stat: "3 Days", label: "NJ Attorney Review Window" },
            ].map((s) => (
              <div key={s.stat} className="text-center">
                <p className="font-serif text-3xl text-navy md:text-4xl">{s.stat}</p>
                <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Step by step */}
      <section className="bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">The Process</p>
            <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl text-balance">
              9 steps to buying your first home in <span className="italic">New Jersey</span>
            </h2>
            <p className="mt-5 text-muted-foreground">
              New Jersey has some unique rules that make the process different from other states — especially the attorney review period. Here's exactly what to expect.
            </p>
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {steps.map((s) => (
              <div key={s.num} className="rounded-sm border border-border bg-card p-6">
                <span className="font-serif text-4xl text-gold/40">{s.num}</span>
                <h3 className="mt-2 font-semibold text-navy text-lg">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NJ Programs */}
      <section className="bg-secondary/40 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Financial Assistance</p>
            <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl text-balance">
              NJ first-time buyer <span className="italic">programs & loans</span>
            </h2>
            <p className="mt-5 text-muted-foreground">
              New Jersey offers some of the most generous first-time buyer assistance programs in the Northeast. Here's what's available to you.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {programs.map((p) => (
              <div key={p.name} className="relative rounded-sm border border-border bg-background p-7">
                <span className="inline-block rounded-full bg-gold/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold">{p.tag}</span>
                <h3 className="mt-3 font-serif text-xl text-navy">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-xs text-muted-foreground">Program terms and income limits change frequently. Contact us for current eligibility requirements.</p>
        </div>
      </section>

      {/* Union County specific */}
      <section className="bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="eyebrow">Local Market Intel</p>
              <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl text-balance">
                What first-time buyers need to know about <span className="italic">Union County</span>
              </h2>
              <div className="mt-8 space-y-5">
                {[
                  {
                    title: "The market moves fast",
                    body: "In Westfield and Summit, well-priced homes sell in 5–10 days with multiple offers. Pre-approval and a decisive mindset are essential. Cranford and Kenilworth offer more breathing room and often better value.",
                  },
                  {
                    title: "Budget for NJ's property taxes",
                    body: "New Jersey has among the highest property taxes in the nation. A $500K home in Westfield carries roughly $12,000–$15,000/year in taxes. Factor this into your total monthly payment, not just your mortgage.",
                  },
                  {
                    title: "Attorney review is your friend",
                    body: "Unlike most states, NJ gives you 3 business days to back out of a signed contract. Use this time wisely — your attorney can negotiate price reductions, repair credits, or contract modifications.",
                  },
                  {
                    title: "School districts drive value",
                    body: "In Union County, a home's school district is often the single biggest driver of price. Westfield and Summit command premiums for their top-10 state rankings. Cranford and Kenilworth offer excellent schools at lower price points.",
                  },
                ].map((item) => (
                  <div key={item.title} className="border-l-2 border-gold pl-5">
                    <h3 className="font-semibold text-navy">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-sm border border-border bg-card p-8 lg:p-10">
              <h3 className="font-serif text-2xl text-navy">Typical First-Time Buyer Budget in Union County</h3>
              <p className="mt-2 text-sm text-muted-foreground">Based on a $475,000 purchase price (entry-level Cranford / Kenilworth)</p>
              <div className="mt-6 space-y-3 divide-y divide-border">
                {[
                  { label: "Purchase Price", val: "$475,000" },
                  { label: "Down Payment (5%)", val: "$23,750" },
                  { label: "Closing Costs (~3%)", val: "$14,250" },
                  { label: "Monthly P&I (6.75%, 30yr)", val: "~$2,931" },
                  { label: "Monthly Property Tax", val: "~$900" },
                  { label: "Monthly Homeowners Insurance", val: "~$120" },
                  { label: "Monthly PMI (until 20% equity)", val: "~$175" },
                  { label: "Total Monthly Payment", val: "~$4,126" },
                ].map((row) => (
                  <div key={row.label} className="flex justify-between py-3 text-sm">
                    <span className="text-muted-foreground">{row.label}</span>
                    <span className="font-semibold text-navy">{row.val}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-muted-foreground">Estimates only. Actual payments vary by lender, credit score, and property taxes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-secondary/40 py-24 lg:py-32">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <p className="eyebrow text-center">Frequently Asked Questions</p>
          <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl text-balance text-center">
            First-time buyer <span className="italic">FAQs</span>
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
          <p className="text-center text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-8">More Resources</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: "/neighborhoods/westfield-nj", label: "Westfield NJ Guide" },
              { href: "/neighborhoods/cranford-nj", label: "Cranford NJ Guide" },
              { href: "/nj-property-taxes", label: "NJ Property Tax Guide" },
              { href: "/school-districts", label: "School Districts Guide" },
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
          <p className="eyebrow text-gold">Ready to Get Started?</p>
          <h2 className="mt-4 font-serif text-4xl text-white md:text-5xl text-balance">
            Your first home is closer than you think
          </h2>
          <p className="mt-5 text-white/70">
            Michelle David has helped hundreds of first-time buyers navigate New Jersey's unique market. Schedule a free, no-pressure consultation and let's map out your path to homeownership.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a href="/contact" className="inline-flex items-center justify-center rounded-sm bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-widest text-navy transition-all hover:bg-gold/90">
              Book a Free Consultation
            </a>
            <a href="/buy" className="inline-flex items-center justify-center rounded-sm border border-white/30 px-8 py-4 text-xs font-semibold uppercase tracking-widest text-white transition-all hover:border-gold hover:text-gold">
              Buyer's Guide →
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
