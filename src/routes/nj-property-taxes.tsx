import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { JsonLd } from "@/components/site/JsonLd";

export const Route = createFileRoute("/nj-property-taxes")({
  head: () => ({
    meta: [
      { title: "NJ Property Tax Guide 2024 | Union County Rates by Town | Michelle David Realty Group" },
      { name: "description", content: "Complete guide to New Jersey property taxes. Union County tax rates by town, how NJ property taxes work, how to appeal, and what to budget. Call (908) 208-3775." },
      { property: "og:title", content: "NJ Property Tax Guide | Union County Rates | Michelle David Realty Group" },
      { property: "og:description", content: "New Jersey property taxes explained. Average rates in Westfield, Summit, Cranford & Kenilworth, how assessments work, and how to lower your tax bill." },
      { property: "og:url", content: "https://www.michelledavidrealtygroup.com/nj-property-taxes" },
      { property: "og:image", content: "https://www.michelledavidrealtygroup.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.michelledavidrealtygroup.com/nj-property-taxes" }],
  }),
  component: PropertyTaxPage,
});

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How do property taxes work in New Jersey?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In New Jersey, property taxes are calculated by multiplying your home's assessed value by the municipal tax rate (expressed per $100 of assessed value). The assessed value is set by the local tax assessor, and the tax rate is determined annually based on the municipality's budget needs. NJ has the highest average effective property tax rate in the nation at approximately 2.2%, compared to the national average of 1.1%.",
      },
    },
    {
      "@type": "Question",
      name: "What are property taxes in Westfield NJ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In Westfield, NJ, the effective property tax rate is approximately 1.8–2.2% of market value. For a $875,000 median home, expect annual property taxes of roughly $15,000–$19,000 per year. Westfield's tax rate is considered moderate for Union County given the high school quality and services provided.",
      },
    },
    {
      "@type": "Question",
      name: "How can I lower my property taxes in NJ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "New Jersey homeowners can lower their property taxes by filing a tax appeal if their home is over-assessed. You have until April 1st of each year to file an appeal with your county tax board. You'll need comparable sales data showing your home's market value is lower than the assessed value. NJ also offers several tax relief programs including the Homestead Benefit, Senior Freeze (Property Tax Reimbursement), and Veterans' Property Tax Deduction.",
      },
    },
    {
      "@type": "Question",
      name: "What is the NJ Homestead Benefit Program?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The NJ Homestead Benefit Program provides a property tax credit to eligible homeowners. To qualify, you must have owned and occupied your home as your primary residence as of October 1st of the base year, had 2019 property taxes under the income limits, and earned under $150,000 (or under $75,000 for some older programs). The benefit is applied as a credit against your property tax bill, not a check. Apply at njhomesteadbenefit.com.",
      },
    },
    {
      "@type": "Question",
      name: "Are NJ property taxes deductible?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, but only up to $10,000 total for state and local taxes (SALT) combined under the 2017 Tax Cuts and Jobs Act for federal taxes. New Jersey does allow a full deduction for property taxes on your NJ state income tax return. For high-value Union County homes where taxes can exceed $20,000/year, the $10,000 federal SALT cap significantly impacts the net after-tax cost.",
      },
    },
  ],
};

const townTaxes = [
  {
    town: "Summit",
    median: "$1,350,000",
    estAnnual: "$23,000–$28,000",
    rate: "~1.9%",
    note: "Highest home values; strong school system justifies premium",
  },
  {
    town: "Westfield",
    median: "$875,000",
    estAnnual: "$15,000–$19,000",
    rate: "~1.9%",
    note: "Moderate rate for top-tier schools and services",
  },
  {
    town: "Cranford",
    median: "$615,000",
    estAnnual: "$10,500–$13,500",
    rate: "~1.9%",
    note: "Good value — strong schools, lower absolute tax bill",
  },
  {
    town: "Kenilworth",
    median: "$490,000",
    estAnnual: "$8,500–$11,000",
    rate: "~2.0%",
    note: "Lowest absolute taxes in the group due to lower home values",
  },
];

const reliefPrograms = [
  {
    name: "Homestead Benefit Program",
    who: "Homeowners earning under $150,000",
    benefit: "Property tax credit applied to your bill",
    how: "Apply at njhomesteadbenefit.com",
  },
  {
    name: "Senior Freeze (Property Tax Reimbursement)",
    who: "Seniors 65+ or disabled, income under $150,000",
    benefit: "Reimburses increase over your 'base year' taxes",
    how: "File Form PTR-1 or PTR-2 with NJ Division of Taxation",
  },
  {
    name: "Veterans' Property Tax Deduction",
    who: "Honorably discharged veterans (active wartime service)",
    benefit: "$250/year deduction per eligible veteran",
    how: "File Form DD-214 with your local tax assessor",
  },
  {
    name: "Disabled Veterans' Exemption",
    who: "100% disabled veterans",
    benefit: "Full property tax exemption",
    how: "Apply through NJ Division of Taxation with VA rating proof",
  },
];

const faqs = [
  {
    q: "How do NJ property taxes work?",
    a: "Your assessed value × municipal tax rate = your annual property tax. The rate is set yearly based on local budget needs. NJ averages 2.2% effective rate — the highest in the US. In Union County, most towns run 1.8–2.1%.",
  },
  {
    q: "What are property taxes in Westfield NJ?",
    a: "Roughly $15,000–$19,000/year on the ~$875K median home (rate ~1.9%). Summit runs higher ($23K–$28K/year). Cranford and Kenilworth run $8,500–$13,500/year on lower median values.",
  },
  {
    q: "Can I appeal my NJ property tax?",
    a: "Yes. File a tax appeal with your County Tax Board by April 1st. If successful, you'll receive a reduction retroactive to January 1st. You'll need recent sales comps showing your home is over-assessed. Many homeowners win meaningful reductions.",
  },
  {
    q: "What NJ property tax relief programs exist?",
    a: "Key programs: Homestead Benefit (credit for owners under $150K income), Senior Freeze (reimburses tax increases for seniors 65+), Veterans' Deduction ($250/year), and Disabled Veterans' Exemption (full exemption for 100% disabled vets).",
  },
  {
    q: "Are NJ property taxes deductible?",
    a: "Federally, yes — but only up to $10,000 SALT combined with state income taxes. On your NJ state return, the full deduction is allowed. For a $20K/year tax bill, you lose significant federal deductibility under the SALT cap.",
  },
];

function PropertyTaxPage() {
  return (
    <SiteLayout>
      <JsonLd data={faqSchema} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy py-24 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(212,175,55,0.12),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold">Property Tax Guide · New Jersey</p>
            <h1 className="mt-4 font-serif text-4xl text-white md:text-5xl lg:text-6xl text-balance leading-tight">
              NJ Property Taxes: <span className="italic text-gold">What Every Buyer Must Know</span>
            </h1>
            <p className="mt-6 text-lg text-white/70 max-w-2xl">
              New Jersey has the highest property taxes in the nation. Here's how they work, what to budget in Union County, and how to lower your bill — explained in plain English.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="/contact" className="inline-flex items-center justify-center rounded-sm bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-navy transition-all hover:bg-gold/90">
                Talk to a Local Expert
              </a>
              <a href="tel:+19082083775" className="inline-flex items-center justify-center rounded-sm border border-white/30 px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-white transition-all hover:border-gold hover:text-gold">
                Call (908) 208-3775
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Key numbers */}
      <section className="border-b border-border bg-card py-10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { stat: "#1", label: "NJ: Highest Property Taxes in the US" },
              { stat: "~2.2%", label: "NJ Average Effective Property Tax Rate" },
              { stat: "1.8–2.1%", label: "Typical Union County Effective Rate" },
              { stat: "April 1", label: "Annual Deadline to File a Tax Appeal" },
            ].map((s) => (
              <div key={s.stat} className="text-center">
                <p className="font-serif text-3xl text-navy md:text-4xl">{s.stat}</p>
                <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="eyebrow">How NJ Property Taxes Work</p>
              <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl text-balance">
                The formula, <span className="italic">explained simply</span>
              </h2>
              <div className="mt-8 rounded-sm border border-gold/30 bg-gold/5 p-6">
                <p className="text-center text-sm font-semibold text-navy uppercase tracking-wider mb-3">The Property Tax Formula</p>
                <p className="text-center font-serif text-xl text-navy">Assessed Value × Tax Rate ÷ 100 = Annual Taxes</p>
                <p className="mt-4 text-center text-sm text-muted-foreground">Example: $500,000 assessed value × 1.90 rate ÷ 100 = <strong>$9,500/year</strong></p>
              </div>
              <div className="mt-8 space-y-5">
                {[
                  {
                    title: "Assessed Value",
                    body: "Set by your local tax assessor. In NJ, homes are assessed at 100% of market value by law — but in practice, assessments often lag behind actual market prices. A mismatch means you may be paying too much or too little.",
                  },
                  {
                    title: "Tax Rate",
                    body: "Determined annually by dividing your municipality's budget by total assessed property values. It's expressed per $100 of assessed value. Most Union County towns run 1.7–2.2 (i.e., $1.70–$2.20 per $100).",
                  },
                  {
                    title: "Tax Bills",
                    body: "NJ property taxes are paid quarterly — February, May, August, and November. Many homeowners pay via escrow (included in mortgage payment). Failing to pay triggers interest charges and potential tax sale.",
                  },
                  {
                    title: "Tax Liens",
                    body: "Unpaid property taxes become tax liens that can be sold to third parties. These liens carry 18% interest and can eventually result in a forced property sale. Always pay on time — or ensure your lender's escrow account is funded.",
                  },
                ].map((item) => (
                  <div key={item.title} className="border-l-2 border-gold pl-5">
                    <h3 className="font-semibold text-navy">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="eyebrow">By Town</p>
              <h2 className="mt-4 font-serif text-3xl text-navy text-balance">Estimated property taxes <span className="italic">in Union County</span></h2>
              <p className="mt-3 text-sm text-muted-foreground">Based on median home values and typical effective rates. Actual bills vary by specific property and assessed value.</p>
              <div className="mt-6 space-y-4">
                {townTaxes.map((t) => (
                  <div key={t.town} className="rounded-sm border border-border bg-card p-5">
                    <div className="flex items-start justify-between">
                      <h3 className="font-semibold text-navy text-lg">{t.town}</h3>
                      <span className="text-xs font-medium bg-navy/5 text-navy px-2 py-1 rounded">Rate: {t.rate}</span>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-xs text-muted-foreground">Median Home Value</p>
                        <p className="font-semibold text-navy">{t.median}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Est. Annual Taxes</p>
                        <p className="font-semibold text-gold">{t.estAnnual}</p>
                      </div>
                    </div>
                    <p className="mt-3 text-xs italic text-muted-foreground">{t.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to appeal */}
      <section className="bg-secondary/40 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Save Money</p>
            <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl text-balance">
              How to appeal your <span className="italic">NJ property tax assessment</span>
            </h2>
            <p className="mt-5 text-muted-foreground">
              If your home is over-assessed relative to its market value, you can formally appeal — and thousands of NJ homeowners win reductions every year.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { step: "01", title: "Get Your Assessment Card", body: "Request your property's assessment card from the local tax assessor's office. It shows the assessed value and how your home is classified." },
              { step: "02", title: "Compare to Market Value", body: "Gather 3–5 recent comparable sales (within 6 months, similar size/location). If comps suggest your home is worth less than assessed, you have a case." },
              { step: "03", title: "File by April 1st", body: "File Form A-1 (residential) with your County Board of Taxation by April 1st. The filing fee is small and easily recouped with a successful appeal." },
              { step: "04", title: "Attend Your Hearing", body: "Present your comparables at a county hearing. A successful appeal reduces your assessed value — and your tax bill — retroactive to January 1st of that year." },
            ].map((s) => (
              <div key={s.step} className="rounded-sm border border-border bg-background p-6">
                <span className="font-serif text-4xl text-gold/40">{s.step}</span>
                <h3 className="mt-2 font-semibold text-navy">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Relief programs */}
      <section className="bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Tax Relief</p>
            <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl text-balance">
              NJ property tax <span className="italic">relief programs</span>
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {reliefPrograms.map((p) => (
              <div key={p.name} className="rounded-sm border border-border bg-card p-6">
                <h3 className="font-serif text-xl text-navy">{p.name}</h3>
                <div className="mt-4 space-y-2 text-sm">
                  <div className="flex gap-2"><span className="font-semibold text-navy w-20 flex-shrink-0">Who:</span><span className="text-muted-foreground">{p.who}</span></div>
                  <div className="flex gap-2"><span className="font-semibold text-navy w-20 flex-shrink-0">Benefit:</span><span className="text-muted-foreground">{p.benefit}</span></div>
                  <div className="flex gap-2"><span className="font-semibold text-navy w-20 flex-shrink-0">Apply:</span><span className="text-muted-foreground">{p.how}</span></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-secondary/40 py-24 lg:py-32">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <p className="eyebrow text-center">FAQs</p>
          <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl text-balance text-center">
            Property tax <span className="italic">questions answered</span>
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
          <p className="text-center text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-8">Related Guides</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: "/neighborhoods/westfield-nj", label: "Westfield Property Taxes" },
              { href: "/neighborhoods/summit-nj", label: "Summit Property Taxes" },
              { href: "/first-time-buyers", label: "First-Time Buyer Guide" },
              { href: "/moving-to-union-county", label: "Relocation Guide" },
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
          <p className="eyebrow text-gold">Questions?</p>
          <h2 className="mt-4 font-serif text-4xl text-white md:text-5xl text-balance">
            We'll help you understand <span className="italic">the full cost of ownership</span>
          </h2>
          <p className="mt-5 text-white/70">
            Before you make an offer, we'll run a full cost analysis including property taxes, insurance, HOA (if any), and monthly payments so there are no surprises.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a href="/contact" className="inline-flex items-center justify-center rounded-sm bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-widest text-navy transition-all hover:bg-gold/90">
              Get a Cost Analysis
            </a>
            <a href="/buy" className="inline-flex items-center justify-center rounded-sm border border-white/30 px-8 py-4 text-xs font-semibold uppercase tracking-widest text-white transition-all hover:border-gold hover:text-gold">
              Buyer's Overview →
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
