import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHero } from "@/components/site/PageHero";
import { FadeUp } from "@/components/site/FadeUp";
import heroContact from "@/assets/hero-contact.jpg";
import { Phone, Mail, MapPin } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us | (908) 208-3775 | Michelle David Realty Group | Kenilworth, NJ" },
      { name: "description", content: "Contact Michelle David Realty Group in Kenilworth, NJ. Call (908) 208-3775, email us, or request a free home valuation. Serving Westfield, Summit, Cranford, and all of Union County, NJ." },
      { property: "og:title", content: "Contact Michelle David Realty Group | (908) 208-3775" },
      { property: "og:description", content: "Reach our Union County, NJ real estate team. Call (908) 208-3775 or visit us at 632 Boulevard, Kenilworth, NJ 07033." },
      { property: "og:url", content: "https://www.michelledavidrealtygroup.com/contact" },
      { property: "og:image", content: "https://www.michelledavidrealtygroup.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://www.michelledavidrealtygroup.com/contact" }],
  }),
  component: ContactPage,
});

function encode(data: Record<string, string>) {
  return new URLSearchParams(data).toString();
}

function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(false);
    try {
      const res = await fetch("/netlify-forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({ "form-name": "contact", name, phone, email, message }),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    }
  }

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Get in Touch"
        title={<>Let's start the <span className="italic text-gold">conversation</span></>}
        subtitle="Whether you're three weeks or three years from a move, we're happy to talk. Every inquiry is answered personally — usually within the same day."
        image={heroContact}
        imageAlt="Charming downtown Westfield New Jersey street at dusk"
      />

      <section className="bg-background py-20 lg:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-5 lg:px-10">

          <FadeUp direction="left" className="lg:col-span-2 space-y-8">
            <div>
              <p className="eyebrow">Office</p>
              <div className="mt-4 flex items-start gap-3 text-foreground">
                <MapPin className="mt-0.5 h-5 w-5 text-gold" />
                <div className="text-sm leading-relaxed">
                  632 Boulevard<br />Kenilworth, NJ 07033
                </div>
              </div>
            </div>
            <div>
              <p className="eyebrow">Phone</p>
              <a href="tel:+19082083775" className="mt-4 flex items-center gap-3 text-foreground hover:text-gold transition-colors">
                <Phone className="h-5 w-5 text-gold" />
                <span className="text-sm">(908) 208-3775</span>
              </a>
            </div>
            <div>
              <p className="eyebrow">Email</p>
              <a href="mailto:michelle@michelledavidgroup.com" className="mt-4 flex items-center gap-3 text-foreground hover:text-gold transition-colors">
                <Mail className="h-5 w-5 text-gold" />
                <span className="text-sm">michelle@michelledavidgroup.com</span>
              </a>
            </div>
          </FadeUp>

          <FadeUp direction="right" delay={100} className="lg:col-span-3">
            {submitted ? (
              <div className="rounded-sm border border-gold/30 bg-gold/5 p-10 text-center shadow-card-soft">
                <div className="mx-auto mb-4 h-px w-12 bg-gold" />
                <p className="font-serif text-2xl text-navy">Thank you!</p>
                <p className="mt-3 text-sm leading-relaxed text-foreground/70">
                  We received your message and will be in touch shortly — usually within the same day.
                </p>
                <div className="mx-auto mt-4 h-px w-12 bg-gold" />
              </div>
            ) : (
              <form
                name="contact"
                data-netlify="true"
                onSubmit={handleSubmit}
                className="rounded-sm border border-border bg-card p-8 lg:p-10 shadow-card-soft"
              >
                <input type="hidden" name="form-name" value="contact" />

                <div className="grid gap-5 md:grid-cols-2">
                  <label className="block text-sm">
                    <span className="eyebrow !text-[0.65rem]">Full Name *</span>
                    <input
                      name="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-2 w-full rounded-sm border border-input bg-background px-3 py-2.5 text-sm focus:border-gold focus:outline-none transition-colors"
                    />
                  </label>
                  <label className="block text-sm">
                    <span className="eyebrow !text-[0.65rem]">Phone</span>
                    <input
                      type="tel"
                      name="phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-2 w-full rounded-sm border border-input bg-background px-3 py-2.5 text-sm focus:border-gold focus:outline-none transition-colors"
                    />
                  </label>
                </div>
                <label className="mt-5 block text-sm">
                  <span className="eyebrow !text-[0.65rem]">Email *</span>
                  <input
                    type="email"
                    name="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-2 w-full rounded-sm border border-input bg-background px-3 py-2.5 text-sm focus:border-gold focus:outline-none transition-colors"
                  />
                </label>
                <label className="mt-5 block text-sm">
                  <span className="eyebrow !text-[0.65rem]">How can we help?</span>
                  <textarea
                    name="message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-2 w-full rounded-sm border border-input bg-background px-3 py-2.5 text-sm focus:border-gold focus:outline-none transition-colors"
                  />
                </label>

                {error && (
                  <p className="mt-4 text-sm text-destructive">
                    Something went wrong. Please try again or call us directly.
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-7 w-full rounded-sm bg-navy px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-navy-foreground transition-colors hover:bg-gold hover:text-gold-foreground"
                >
                  Send Message
                </button>
              </form>
            )}
          </FadeUp>

        </div>
      </section>
    </SiteLayout>
  );
}
