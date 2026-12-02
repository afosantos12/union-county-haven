import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { FadeUp } from "@/components/site/FadeUp";
import { ImageReveal } from "@/components/site/ImageReveal";
import { JsonLd } from "@/components/site/JsonLd";
import heroTeam from "@/assets/hero-team.jpg";

const teamSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://www.michelledavidrealtygroup.com/team#michelle-david",
  "name": "Michelle David",
  "jobTitle": "Broker-Owner",
  "worksFor": { "@id": "https://www.michelledavidrealtygroup.com/#organization" },
  "url": "https://www.michelledavidrealtygroup.com/team",
  "telephone": "+19082083775",
  "email": "michelle@michelledavidgroup.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "632 Boulevard",
    "addressLocality": "Kenilworth",
    "addressRegion": "NJ",
    "postalCode": "07033",
    "addressCountry": "US",
  },
  "image": "https://www.michelledavidrealtygroup.com/og-image.png",
  "knowsAbout": ["Real Estate", "Union County NJ", "Westfield NJ", "Summit NJ", "Cranford NJ", "Kenilworth NJ", "Home Buying", "Home Selling"],
};
import michellePhoto from "@/assets/team-michelle-new.png";
import afonsoPhoto from "@/assets/team-afonso-new.jpg";
import dessirePhoto from "@/assets/team-dessire-new.jpg";
import joePhoto from "@/assets/team-joe.png";
import susyPhoto from "@/assets/team-susy.jpg";
import reginaPhoto from "@/assets/team-regina.jpg";
import ivyPhoto from "@/assets/team-ivy.jpg";
import sydneyPhoto from "@/assets/team-sydney.jpg";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Meet Our Team | REALTORS® in Union County, NJ | Michelle David Realty Group" },
      {
        name: "description",
        content:
          "Meet Michelle David (Broker-Owner) and our team of experienced REALTORS® serving buyers and sellers across Union County, NJ — Westfield, Summit, Cranford, Kenilworth, and beyond. Call (908) 208-3775.",
      },
      { property: "og:title", content: "Meet Our Team | Michelle David Realty Group | Union County NJ" },
      {
        property: "og:description",
        content:
          "Broker-Owner Michelle David and her team of dedicated REALTORS® serving Union County, NJ — Westfield, Summit, Cranford, Kenilworth, and beyond.",
      },
      { property: "og:url", content: "https://www.michelledavidrealtygroup.com/team" },
      { property: "og:image", content: "https://www.michelledavidrealtygroup.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.michelledavidrealtygroup.com/team" }],
  }),
  component: TeamPage,
});

type TeamMember = {
  name: string;
  title: string;
  image: string;
  bio: string[];
  imagePosition?: string;
};

const team: TeamMember[] = [
  // Row 1 — longest bios paired together
  {
    name: "Joseph Ricci",
    title: "Licensed Broker Associate",
    image: joePhoto,
    bio: [
      "An Essex County native, Joseph was born and raised in Millburn and has lived in Union since 2016. Joe has over 24 years of Real Estate experience and can offer solid advice about local neighborhoods, schools, transportation, commuting routes, shops, and services in the area.",
      "Before joining Michelle David Realty Group, Joseph was a Financial Analyst with Lucent Technologies and AT&T. This business background served as a strong foundation for his real estate career, allowing him to hone his communication, troubleshooting and organizational skills. His supportive attitude and professional working style contribute greatly to the sales team.",
      "Joseph gives back to the community as a volunteer on several youth sports leagues, including basketball, softball and soccer. He is a member of St. James Church in Springfield. As a Licensed Broker, his determination and ability to listen carefully to his clients make Joseph an enthusiastic Realtor who is willing to go the extra mile for buyers and sellers. He is eager to make your real estate experience a pleasant one. This attitude has attributed to gaining the Circle of Excellence Award.",
      "When you need real answers to your real estate questions, call Joe. Everything you need to know about buying or selling a home can be found on his website (www.livinginmillburn.com). As the preeminent real estate professional in his community, Joseph is dedicated to providing the finest service available while breaking new ground. Because the real estate industry is becoming more sophisticated and challenging every day, you need a professional that understands the industry and is positioned to stay ahead of the game. Joseph goes the extra mile to help you achieve your goals. That's why he constantly researches the market and property values so your home is priced effectively from day one. He also makes sure the public knows your home is for sale by using innovative advertising and marketing techniques to attract potential buyers.",
    ],
  },
  {
    name: "Susy Vieira",
    title: "REALTOR®",
    image: susyPhoto,
    bio: [
      "As a former Human Resources professional with a strong foundation in the finance industry, Susy brings a unique blend of expertise to her role as a realtor. Her journey into real estate was fueled by her passion for helping people achieve their goals, whether it's finding the perfect home or making a smart investment. Throughout her corporate career, she developed a keen ability to build strong relationships and foster trust — essential qualities in the real estate industry. She prides herself on her ability to listen deeply and advocate fiercely for her clients, ensuring they feel supported throughout the buying or selling process.",
      "Susy holds an MBA in Leadership and Finance, complemented by a Bachelor's Degree in Economics and Studio Art. This diverse educational background equips her with both the analytical skills necessary to navigate the complexities of the real estate market and the creative insight to visualize potential in every property.",
      "Real estate is more than just transactions; it's about people and building lasting relationships, possibilities, and making informed decisions. Whether you're a first-time homebuyer, an experienced investor, or looking to sell your property, Susy is here to provide guidance, expertise, and a personal touch.",
    ],
  },
  // Row 2
  {
    name: "Regina Burchala",
    title: "REALTOR® | Certified Residential Appraiser",
    image: reginaPhoto,
    bio: [
      "Regina grew up in New Jersey and attended Kean University, where she received a BS in Psychology and a BA in Business Management. She worked for Verizon for 20 years in the Advertising Department and Customer Support before venturing into real estate. She has been in real estate for 22 years and has been a Certified Residential Appraiser for 21 years.",
      "Regina has a tenacious work ethic and possesses both the emotional intelligence and the professional poise that is critical to success in this field. She is in constant communication with her clients throughout the process and continually goes above and beyond the realtor call of duty. She is empathic to clients as they navigate the current real estate climate and fully embraces the rising prevalence of technology in the industry, recognizing how it helps clients assess the market in real time.",
      "Her tech-savviness, attentiveness to client needs, extensive market knowledge, and passion for marketing give her an edge and guarantee optimal results. She has developed a flourishing career and a remarkable reputation among her clients and fellow Realtors.",
    ],
  },
  {
    name: "Dessire Vega",
    title: "REALTOR®",
    image: dessirePhoto,
    bio: [
      "Dessire Vega is a bilingual REALTOR® with Michelle David Realty Group, proudly serving New Jersey. She is committed to making real estate accessible and transparent for every client. Whether you are buying, selling, investing, renting, or simply curious about the market, Dessire guides you with honesty, dedication, and a personal touch every step of the way.",
      "She will answer your questions throughout the process, and if she doesn't have the answer right away, she will find it for you.",
      "Professional, dedicated, and trusted. Hablo Español.",
    ],
  },
  // Row 3
  {
    name: "Ivelisse Gonzalez",
    title: "REALTOR®",
    image: ivyPhoto,
    bio: [
      "I don't sell houses. I help people find the place where their next chapter begins.",
      "For 23 years, I've guided New Jersey families through life's biggest transitions: first homes, dream homes, growing families, fresh starts, and everything in between. As a Christian, a mom of three, and a bilingual Realtor fluent in English and Spanish, I believe every move deserves more than a transaction. It deserves a trusted guide.",
      "When I'm not helping clients navigate the market, you'll find me surrounded by plants, spending time with my family, or being outnumbered by my beloved Goldendoodles.",
      "Real estate is what I do. Relationships are what I build. Welcome — I'm glad you're here.",
    ],
  },
  {
    name: "Sydney David",
    title: "REALTOR®",
    image: sydneyPhoto,
    bio: [
      "As a licensed real estate salesperson in New Jersey and Pennsylvania, I combine my passion for real estate with more than five years of property management experience. Throughout my career, I've managed large residential communities, building strong relationships while developing expertise in customer service, negotiations, and helping people navigate important housing decisions.",
      "Whether you're buying, selling, or investing, I'm committed to providing honest communication, personalized guidance, and a seamless experience from start to finish.",
      "When I'm not working, you can usually find me on the golf course or spending time with my dogs.",
    ],
  },
  // Row 4 — solo
  {
    name: "Afonso Santos",
    imagePosition: "object-[center_30%]",
    title: "REALTOR®",
    image: afonsoPhoto,
    bio: [
      "Afonso Santos is a REALTOR® with Michelle David Realty Group, committed to helping buyers, sellers, renters, and investors achieve their real estate goals. Growing up in a family involved in real estate investing, he developed a passion for the industry from an early age and brings a strong analytical foundation to every transaction — including a B.S. in Quantitative Finance and an M.S. in Financial Engineering from Stevens Institute of Technology.",
      "As a New Jersey native fluent in both English and Portuguese, Afonso prides himself on providing personalized service, honest communication, and a smooth real estate experience for every client.",
    ],
  },
];

function TeamMemberFlipCard({ member, revealDelay = 0 }: { member: TeamMember; revealDelay?: number }) {
  const [flipped, setFlipped] = useState(false);

  function handlePointerEnter(e: React.PointerEvent) {
    if (e.pointerType === "mouse") setFlipped(true);
  }
  function handlePointerLeave(e: React.PointerEvent) {
    if (e.pointerType === "mouse") setFlipped(false);
  }
  function handleClick() {
    // Touch devices don't support hover — toggle on tap instead
    if (window.matchMedia("(hover: none)").matches) {
      setFlipped((v) => !v);
    }
  }

  return (
    <div
      className="h-[480px] cursor-pointer select-none sm:h-[560px] lg:h-[620px]"
      style={{ perspective: "1200px" }}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
    >
      <div
        className="relative h-full w-full transition-transform duration-700 ease-in-out"
        style={{
          transformStyle: "preserve-3d",
          WebkitTransformStyle: "preserve-3d",
          willChange: "transform",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front face — no overflow-hidden here; it breaks backface-visibility in Chrome/Safari */}
        <div
          className="absolute inset-0 rounded-sm border border-border shadow-card-soft"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(0deg)",
          }}
        >
          {/* Inner wrapper carries overflow-hidden so it doesn't interfere with 3D */}
          <div className="absolute inset-0 overflow-hidden rounded-sm">
            <ImageReveal
              src={member.image}
              alt={`${member.name}, ${member.title} at Michelle David Realty Group`}
              className={`h-full w-full object-cover ${member.imagePosition ?? "object-top"}`}
              wrapperClassName="h-full"
              delay={revealDelay}
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/95 via-navy/60 to-transparent px-6 pb-6 pt-40">
              <h3 className="font-serif text-2xl text-white">{member.name}</h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold">{member.title}</p>
              <p className="mt-3 text-[10px] uppercase tracking-widest text-white/40">
                <span className="md:hidden">Tap</span>
                <span className="hidden md:inline">Hover</span>
                {" "}to read bio
              </p>
            </div>
            <div
              className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent transition-opacity duration-500"
              style={{ opacity: flipped ? 1 : 0 }}
            />
          </div>
        </div>

        {/* Back face */}
        <div
          className="absolute inset-0 rounded-sm border border-gold/30 bg-navy shadow-luxury"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div className="flex h-full flex-col px-7 py-7">
            <h3 className="font-serif text-2xl text-white">{member.name}</h3>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold">{member.title}</p>
            <div className="my-4 h-px w-12 bg-gold/40" />
            <div className="flex-1 space-y-3 overflow-y-auto pr-1 text-sm leading-relaxed text-white/80">
              {member.bio.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            {/* Tap anywhere to flip back (mobile hint) */}
            <p className="mt-4 text-[10px] uppercase tracking-widest text-white/30 md:hidden">
              Tap to go back
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TeamPage() {
  return (
    <SiteLayout>
      <JsonLd data={teamSchema} />
      <PageHero
        eyebrow="Our Team"
        title={
          <>
            Meet Our <span className="italic text-gold">Team</span>
          </>
        }
        subtitle="Dedicated real estate professionals committed to helping buyers, sellers, renters, and investors achieve their goals throughout New Jersey."
        image={heroTeam}
        imageAlt="Elegant luxury real estate office interior"
      />

      {/* Featured: Michelle */}
      <section className="bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <FadeUp direction="left" className="lg:col-span-5">
              <div className="relative">
                <div className="absolute -inset-4 -z-10 rounded-sm bg-gradient-to-br from-gold/30 to-navy/10 blur-xl" />
                <div className="rounded-sm border border-gold/40 shadow-luxury overflow-hidden">
                  <ImageReveal
                    src={michellePhoto}
                    alt="Michelle David, Broker and Owner of Michelle David Realty Group"
                    className="aspect-[4/5] w-full object-cover"
                    curtain="var(--gold)"
                    delay={200}
                  />
                </div>
              </div>
            </FadeUp>

            <FadeUp direction="right" delay={100} className="lg:col-span-7">
              <p className="eyebrow">Broker · Owner · Founder</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight text-navy md:text-5xl lg:text-6xl">
                Michelle <span className="italic text-gold">David</span>
              </h2>
              <p className="mt-3 text-sm font-medium uppercase tracking-[0.22em] text-foreground/60">
                Broker / Owner
              </p>
              <div className="hairline my-7 w-20" />
              <div className="space-y-5 text-base leading-relaxed text-foreground/80">
                <p>
                  Michelle David is the Broker/Owner of Michelle David Realty Group and has been
                  helping buyers, sellers, investors, landlords, and commercial real estate clients
                  achieve their real estate goals for more than 22 years. Known for her dedication,
                  market expertise, and personalized service, Michelle is committed to making every
                  transaction—whether residential or commercial—as smooth and successful as
                  possible.
                </p>
                <p>
                  Having lived in Kenilworth and New Jersey for more than 30 years, she combines
                  in-depth local knowledge with innovative marketing strategies and strong
                  negotiation skills to help her clients achieve the best possible results. Michelle
                  works with both residential and commercial real estate, assisting clients with
                  everything from buying and selling homes to commercial properties and investment
                  opportunities. Her goal is simple: to provide exceptional service while building
                  lasting relationships based on trust and integrity.
                </p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Team grid */}
      <section className="bg-secondary py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <FadeUp className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">The Group</p>
            <h2 className="mt-4 font-serif text-4xl text-navy md:text-5xl">
              Our REALTORS<span className="text-gold">®</span>
            </h2>
            <p className="mt-5 text-base text-foreground/70">
              A bilingual, deeply local team — ready to guide you across every corner of the
              Garden State.
            </p>
          </FadeUp>

          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:gap-10">
            <FadeUp delay={0}><TeamMemberFlipCard member={team[0]} revealDelay={0} /></FadeUp>
            <FadeUp delay={200}><TeamMemberFlipCard member={team[1]} revealDelay={200} /></FadeUp>
            <FadeUp delay={100}><TeamMemberFlipCard member={team[2]} revealDelay={100} /></FadeUp>
            <FadeUp delay={300}><TeamMemberFlipCard member={team[3]} revealDelay={300} /></FadeUp>
            <FadeUp delay={100}><TeamMemberFlipCard member={team[4]} revealDelay={100} /></FadeUp>
            <FadeUp delay={300}><TeamMemberFlipCard member={team[5]} revealDelay={300} /></FadeUp>
            <FadeUp delay={150} className="md:col-span-2 md:mx-auto md:w-[calc(50%-1.25rem)]">
              <TeamMemberFlipCard member={team[6]} revealDelay={150} />
            </FadeUp>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-navy text-white">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center lg:px-10 lg:py-24">
          <FadeUp>
            <p className="eyebrow" style={{ color: "var(--gold)" }}>Let's Talk</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl lg:text-6xl">
              Ready to Work With <span className="italic text-gold">Our Team?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base text-white/80 sm:text-lg">
              Whether you're buying, selling, renting, or investing, we're here to help.
            </p>
          </FadeUp>
          <FadeUp delay={150} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/contact"
              className="rounded-sm bg-gold px-8 py-3.5 text-xs font-semibold uppercase tracking-widest text-gold-foreground transition-all hover:bg-transparent hover:text-gold hover:ring-1 hover:ring-gold"
            >
              Contact Us
            </Link>
            <Link
              to="/buy"
              className="rounded-sm border border-white/40 px-8 py-3.5 text-xs font-semibold uppercase tracking-widest text-white transition-all hover:border-gold hover:text-gold"
            >
              View Listings
            </Link>
          </FadeUp>
        </div>
      </section>
    </SiteLayout>
  );
}
