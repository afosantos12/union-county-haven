import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { JsonLd } from "@/components/site/JsonLd";

export const Route = createFileRoute("/school-districts")({
  head: () => ({
    meta: [
      { title: "Best School Districts in Union County NJ 2024 | Westfield, Summit, Cranford | Michelle David Realty Group" },
      { name: "description", content: "Comprehensive guide to Union County NJ school districts. Ratings, rankings, and honest comparison of Westfield, Summit, Cranford & Kenilworth public schools. Call (908) 208-3775." },
      { property: "og:title", content: "Best Schools in Union County NJ | School District Guide | MDRG" },
      { property: "og:description", content: "School district rankings and comparisons for Union County NJ — Westfield, Summit, Cranford, Kenilworth. Find the best schools for your family." },
      { property: "og:url", content: "https://www.michelledavidrealtygroup.com/school-districts" },
      { property: "og:image", content: "https://www.michelledavidrealtygroup.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.michelledavidrealtygroup.com/school-districts" }],
  }),
  component: SchoolDistrictsPage,
});

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What are the best school districts in Union County NJ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Summit and Westfield are consistently ranked as the top two school districts in Union County NJ. Summit Public Schools is rated 10/10 by GreatSchools and ranks in the top 5 statewide. Westfield Public Schools rates 9/10 with Westfield High School consistently in the top 10% in NJ. Both districts offer strong AP programs, extracurriculars, and high college acceptance rates.",
      },
    },
    {
      "@type": "Question",
      name: "Is Westfield NJ a good school district?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes — Westfield is one of the top school districts in New Jersey. Westfield High School consistently ranks in the top 100 high schools in NJ out of over 400. The district receives a 9/10 GreatSchools rating and has been recognized nationally for its math, science, and arts programs. Westfield Memorial Middle School and Edison Intermediate School are similarly high-rated.",
      },
    },
    {
      "@type": "Question",
      name: "How do Summit NJ schools compare to Westfield NJ schools?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Both are outstanding, but Summit typically edges out Westfield in standardized test scores and GreatSchools ratings (10/10 vs 9/10). Summit has a slightly higher per-pupil spending and smaller class sizes. Westfield is larger with more extracurricular variety and a stronger sports program. Both produce excellent college outcomes — the choice often comes down to budget, as Summit's median home price ($1.35M) is significantly higher than Westfield's ($875K).",
      },
    },
    {
      "@type": "Question",
      name: "What is the student-to-teacher ratio in Union County schools?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Union County public schools generally maintain student-to-teacher ratios of 10:1 to 14:1, which is better than many suburban districts nationwide. Summit averages approximately 10:1, Westfield 12:1, Cranford 13:1, and Kenilworth 14:1. New Jersey state law requires districts to maintain certified teacher ratios to ensure quality instruction.",
      },
    },
    {
      "@type": "Question",
      name: "Do Union County NJ schools have magnet or special programs?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Several Union County districts offer specialized programs. Westfield has an award-winning music and performing arts program. Summit has STEM-focused initiatives and an IB (International Baccalaureate) program at Summit High School. Union County also offers the Academy for Information Technology (AIT) and the Academy for Allied Health & Biomedical Sciences — competitive magnet programs open to county students.",
      },
    },
  ],
};

const districts = [
  {
    town: "Summit",
    rating: "10/10",
    highlight: "Top-ranked",
    students: "~3,200",
    studentTeacher: "10:1",
    perPupil: "~$24,000",
    highSchool: "Summit High School",
    hsRank: "Top 5 in NJ",
    graduation: "98%",
    colleges: "Highly selective",
    programs: ["IB Diploma Program", "35+ AP Courses", "STEM Pathways", "Award-winning arts"],
    note: "NJ's most consistently top-ranked district. Comes with the Summit price premium.",
    href: "/neighborhoods/summit-nj",
  },
  {
    town: "Westfield",
    rating: "9/10",
    highlight: "Outstanding",
    students: "~5,800",
    studentTeacher: "12:1",
    perPupil: "~$20,000",
    highSchool: "Westfield High School",
    hsRank: "Top 10% in NJ",
    graduation: "98%",
    colleges: "Strong college placement",
    programs: ["30+ AP Courses", "Award-winning music/theater", "Strong athletics", "STEM/robotics"],
    note: "Exceptional schools at $475K less than Summit. Best value for top-tier education.",
    href: "/neighborhoods/westfield-nj",
  },
  {
    town: "Cranford",
    rating: "8/10",
    highlight: "Excellent",
    students: "~3,800",
    studentTeacher: "13:1",
    perPupil: "~$17,500",
    highSchool: "Cranford High School",
    hsRank: "Top 25% in NJ",
    graduation: "97%",
    colleges: "Good college outcomes",
    programs: ["20+ AP Courses", "Strong community arts", "Competitive sports", "Honors tracks"],
    note: "Strong academics with a warm community feel. Great option at lower price points.",
    href: "/neighborhoods/cranford-nj",
  },
  {
    town: "Kenilworth",
    rating: "7/10",
    highlight: "Good",
    students: "~1,900",
    studentTeacher: "14:1",
    perPupil: "~$16,000",
    highSchool: "David Brearley HS",
    hsRank: "Above average in NJ",
    graduation: "97%",
    colleges: "Solid outcomes",
    programs: ["Core AP offerings", "Vocational pathways", "Athletics", "Community arts"],
    note: "Above-average schools at Union County's most affordable price point.",
    href: "/neighborhoods/kenilworth-nj",
  },
];

const countyPrograms = [
  {
    name: "Academy for Information Technology (AIT)",
    location: "Union County Vocational-Technical Schools",
    about: "Competitive magnet program offering IT, cybersecurity, programming, and digital media. Open to all Union County students by application.",
  },
  {
    name: "Academy for Allied Health & Biomedical Sciences",
    location: "Union County Vocational-Technical Schools",
    about: "Prepares students for careers in healthcare and biomedical research. One of the most competitive programs in the county.",
  },
  {
    name: "IB (International Baccalaureate) Diploma",
    location: "Summit High School",
    about: "Globally recognized rigorous diploma program. Summit is one of the few NJ public high schools offering the full IB Diploma.",
  },
  {
    name: "Union County Performing Arts Center Programs",
    location: "Rahway (serves county students)",
    about: "Youth performance and arts education programs partnered with district schools for students county-wide.",
  },
];

const faqs = [
  {
    q: "What are the best school districts in Union County NJ?",
    a: "Summit (10/10 GreatSchools, top 5 statewide) and Westfield (9/10, top 10% in NJ) are the top two. Cranford (8/10) and Kenilworth (7/10) are also strong — all above NJ average, which is already #1 nationally.",
  },
  {
    q: "Is Westfield NJ a good school district?",
    a: "Yes — consistently 9/10 and in the top 10% of NJ schools. Westfield High is nationally recognized for academics, arts, and athletics. It's one of the best school districts in Union County at a significantly lower price point than Summit.",
  },
  {
    q: "How do Summit and Westfield schools compare?",
    a: "Summit edges Westfield slightly in test scores and GreatSchools rating (10 vs. 9). But Westfield is larger with more extracurricular breadth. The bigger difference is home prices — $1.35M median in Summit vs. $875K in Westfield. Both produce excellent college outcomes.",
  },
  {
    q: "Are there magnet programs in Union County?",
    a: "Yes. The Academy for Information Technology (AIT) and the Academy for Allied Health & Biomedical Sciences are competitive county-wide magnet programs open by application. Summit High School offers an IB Diploma. Check UCVTS.org for current admissions info.",
  },
  {
    q: "Does NJ have good schools overall?",
    a: "NJ is consistently ranked #1 or #2 in the nation for K-12 education by Education Week. Any town in Union County gives your children access to a world-class public education — a major driver of why families relocate here from NYC.",
  },
];

function SchoolDistrictsPage() {
  return (
    <SiteLayout>
      <JsonLd data={faqSchema} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-navy py-24 lg:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.12),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold">School Districts · Union County NJ</p>
            <h1 className="mt-4 font-serif text-4xl text-white md:text-5xl lg:text-6xl text-balance leading-tight">
              Best School Districts in <span className="italic text-gold">Union County, NJ</span>
            </h1>
            <p className="mt-6 text-lg text-white/70 max-w-2xl">
              An honest, detailed comparison of Westfield, Summit, Cranford, and Kenilworth public schools — ratings, programs, class sizes, and what matters most for your children's education.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="/contact" className="inline-flex items-center justify-center rounded-sm bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-navy transition-all hover:bg-gold/90">
                Find a Home by School District
              </a>
              <a href="tel:+19082083775" className="inline-flex items-center justify-center rounded-sm border border-white/30 px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-white transition-all hover:border-gold hover:text-gold">
                Call (908) 208-3775
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* NJ context */}
      <section className="border-b border-border bg-card py-10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              { stat: "#1–2", label: "NJ Ranked Nationally for K-12 Education" },
              { stat: "10/10", label: "Summit Public Schools GreatSchools Rating" },
              { stat: "9/10", label: "Westfield Public Schools GreatSchools Rating" },
              { stat: "97–98%", label: "Graduation Rate Across Union County Districts" },
            ].map((s) => (
              <div key={s.stat} className="text-center">
                <p className="font-serif text-3xl text-navy md:text-4xl">{s.stat}</p>
                <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why NJ schools */}
      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="eyebrow">The Big Picture</p>
              <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl text-balance">
                Why NJ schools are <span className="italic">in a class of their own</span>
              </h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                New Jersey's public school system is ranked #1 or #2 nationally by Education Week virtually every year. The state funds education generously, mandates small class sizes, requires rigorous teacher certification, and holds districts accountable through robust state assessments.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Within NJ, Union County sits in the top tier. Even Kenilworth — the most affordable town on this list — has schools performing above the national average. When families move from NYC, "the schools" is almost always the top reason.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "NJ K-12 National Ranking", val: "#1 (Education Week 2024)" },
                { label: "NJ Average SAT Score", val: "Above national average" },
                { label: "NJ 4-Year Graduation Rate", val: "91.1% (vs. 86% nationally)" },
                { label: "NJ Teacher Certification", val: "Among strictest in the US" },
                { label: "AP Course Offerings", val: "Top 5 states for AP access" },
                { label: "NAEP Math (4th Grade)", val: "Top 5 states nationally" },
              ].map((item) => (
                <div key={item.label} className="rounded-sm border border-border bg-card p-4">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">{item.label}</p>
                  <p className="mt-1 font-semibold text-navy text-sm">{item.val}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* District comparison */}
      <section className="bg-secondary/40 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">District Profiles</p>
            <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl text-balance">
              Union County school districts, <span className="italic">compared</span>
            </h2>
          </div>
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {districts.map((d) => (
              <div key={d.town} className="rounded-sm border border-border bg-background p-7">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-serif text-2xl text-navy">{d.town} Public Schools</h3>
                    <p className="text-sm text-muted-foreground">{d.highSchool}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block rounded-full bg-gold/10 px-3 py-1 text-sm font-bold text-gold">{d.rating}</span>
                    <p className="mt-1 text-xs text-muted-foreground">{d.highlight}</p>
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
                  {[
                    { label: "Total Students", val: d.students },
                    { label: "Student:Teacher", val: d.studentTeacher },
                    { label: "Per-Pupil Spending", val: d.perPupil },
                    { label: "HS State Rank", val: d.hsRank },
                    { label: "Graduation Rate", val: d.graduation },
                    { label: "College Outcomes", val: d.colleges },
                  ].map((row) => (
                    <div key={row.label}>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">{row.label}</p>
                      <p className="mt-0.5 font-medium text-navy">{row.val}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-5 border-t border-border pt-4">
                  <p className="text-xs font-semibold text-navy uppercase tracking-wider mb-2">Notable Programs</p>
                  <div className="flex flex-wrap gap-2">
                    {d.programs.map((p) => (
                      <span key={p} className="rounded-full border border-border bg-card px-3 py-1 text-xs text-foreground/70">{p}</span>
                    ))}
                  </div>
                </div>
                <p className="mt-4 text-xs italic text-muted-foreground">{d.note}</p>
                <Link to={d.href} className="mt-4 inline-flex items-center text-xs font-semibold uppercase tracking-wider text-gold hover:text-gold/70 transition-colors">
                  Full {d.town} Guide →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* County programs */}
      <section className="bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Special Programs</p>
            <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl text-balance">
              County-wide magnet & <span className="italic">specialized programs</span>
            </h2>
            <p className="mt-5 text-muted-foreground">Beyond individual district offerings, Union County runs competitive magnet programs open to all county residents.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {countyPrograms.map((p) => (
              <div key={p.name} className="rounded-sm border border-border bg-card p-6">
                <h3 className="font-serif text-xl text-navy">{p.name}</h3>
                <p className="mt-1 text-xs font-medium text-gold uppercase tracking-wider">{p.location}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.about}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to choose */}
      <section className="bg-secondary/40 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="eyebrow">Buying by School District</p>
              <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl text-balance">
                How to find a home in your <span className="italic">target school zone</span>
              </h2>
              <div className="mt-8 space-y-5">
                {[
                  {
                    title: "School zones follow municipal boundaries",
                    body: "In New Jersey, your public school district is determined by your municipality, not a separate attendance zone within it. If you buy in Westfield, your children attend Westfield schools — full stop.",
                  },
                  {
                    title: "Verify with the district before closing",
                    body: "For streets near town borders, always verify the school district directly with the municipality or district before making an offer. Your agent can help confirm.",
                  },
                  {
                    title: "Grade-level school assignments matter",
                    body: "Within a district, specific elementary schools serve different areas. Westfield, for instance, has five elementary schools — parents have preferences. Your agent knows which zones feed which schools.",
                  },
                  {
                    title: "Ranking sites are a starting point",
                    body: "GreatSchools.org and Niche.com give useful overviews, but visit schools, talk to current parents, and read state report cards at state.nj.us/education for the full picture.",
                  },
                ].map((item) => (
                  <div key={item.title} className="border-l-2 border-gold pl-5">
                    <h3 className="font-semibold text-navy">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-sm border border-border bg-background p-8 lg:p-10">
              <h3 className="font-serif text-2xl text-navy">School vs. Price: The Trade-Off</h3>
              <p className="mt-2 text-sm text-muted-foreground">What buying in each district costs you on the median home</p>
              <div className="mt-6 space-y-4">
                {[
                  { town: "Summit", rating: "10/10", median: "$1,350,000", premium: "Highest" },
                  { town: "Westfield", rating: "9/10", median: "$875,000", premium: "High" },
                  { town: "Cranford", rating: "8/10", median: "$615,000", premium: "Moderate" },
                  { town: "Kenilworth", rating: "7/10", median: "$490,000", premium: "Lowest" },
                ].map((row) => (
                  <div key={row.town} className="flex items-center justify-between border-b border-border pb-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gold/10 text-xs font-bold text-gold">{row.rating}</span>
                      <span className="font-semibold text-navy">{row.town}</span>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-navy">{row.median}</p>
                      <p className="text-xs text-muted-foreground">Price premium: {row.premium}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-muted-foreground">Medians are approximate. A 1-point school rating difference can translate to $200K+ in home value in Union County.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <p className="eyebrow text-center">FAQs</p>
          <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl text-balance text-center">
            School district <span className="italic">questions answered</span>
          </h2>
          <div className="mt-12 space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q} className="rounded-sm border border-border bg-card p-6">
                <h3 className="font-semibold text-navy">{faq.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal links */}
      <section className="bg-secondary/40 py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-center text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-8">Explore by Town</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: "/neighborhoods/westfield-nj", label: "Westfield NJ" },
              { href: "/neighborhoods/summit-nj", label: "Summit NJ" },
              { href: "/neighborhoods/cranford-nj", label: "Cranford NJ" },
              { href: "/neighborhoods/kenilworth-nj", label: "Kenilworth NJ" },
            ].map((link) => (
              <Link key={link.href} to={link.href} className="flex items-center justify-center rounded-sm border border-border bg-background px-4 py-4 text-sm font-medium text-navy transition-colors hover:border-gold hover:text-gold text-center">
                {link.label} Guide →
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-20 lg:py-28">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="eyebrow text-gold">School District Search</p>
          <h2 className="mt-4 font-serif text-4xl text-white md:text-5xl text-balance">
            Find the right home in the <span className="italic">right school zone</span>
          </h2>
          <p className="mt-5 text-white/70">
            Tell us your must-have district and budget — we'll find homes that fit both. Michelle knows every elementary school zone in Westfield, Summit, Cranford, and Kenilworth.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a href="/contact" className="inline-flex items-center justify-center rounded-sm bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-widest text-navy transition-all hover:bg-gold/90">
              Search by School District
            </a>
            <a href="/search" className="inline-flex items-center justify-center rounded-sm border border-white/30 px-8 py-4 text-xs font-semibold uppercase tracking-widest text-white transition-all hover:border-gold hover:text-gold">
              Browse All Listings →
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
