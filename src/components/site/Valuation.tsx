import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { FadeUp } from "@/components/site/FadeUp";

function encode(data: Record<string, string>) {
  return new URLSearchParams(data).toString();
}

export function Valuation() {
  const [address, setAddress] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(false);
    try {
      const res = await fetch("/netlify-forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({ "form-name": "valuation", address, name, phone, email }),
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
    <section id="valuation" className="relative isolate overflow-hidden gradient-navy py-24 text-white lg:py-32">
      <div className="absolute inset-0 -z-10 opacity-20"
           style={{
             backgroundImage:
               "radial-gradient(circle at 20% 30%, var(--gold) 0%, transparent 40%), radial-gradient(circle at 80% 70%, var(--gold) 0%, transparent 40%)",
           }}
      />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-2 lg:px-10">
        <FadeUp>
          <p className="eyebrow">Complimentary Home Valuation</p>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl text-balance">
            Curious what your home is worth in today's market?
          </h2>
          <p className="mt-5 max-w-md text-white/75">
            Receive a detailed, no-obligation valuation prepared by Michelle and informed
            by live Union County market data.
          </p>
          <div className="mt-8 hairline max-w-xs" />
          <p className="mt-6 text-sm text-white/60">
            Typical response within 24 hours.
          </p>
        </FadeUp>

        <FadeUp delay={150}>
          {submitted ? (
            <div className="rounded-sm bg-white/5 p-10 text-center ring-1 ring-gold/40 backdrop-blur-md">
              <div className="mx-auto mb-4 h-px w-12 bg-gold" />
              <p className="font-serif text-2xl text-white">Thank you!</p>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                We received your request and will send over your home valuation — usually within 24 hours.
              </p>
              <div className="mx-auto mt-4 h-px w-12 bg-gold" />
            </div>
          ) : (
            <form
              name="valuation"
              data-netlify="true"
              onSubmit={handleSubmit}
              className="rounded-sm bg-white/5 p-8 backdrop-blur-md ring-1 ring-white/10"
            >
              <input type="hidden" name="form-name" value="valuation" />
              <div className="grid gap-4">
                <input
                  type="text"
                  name="address"
                  required
                  placeholder="Property address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full rounded-sm border-0 bg-white/10 px-4 py-3.5 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-1 focus:ring-gold"
                />
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-sm border-0 bg-white/10 px-4 py-3.5 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-1 focus:ring-gold"
                  />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-sm border-0 bg-white/10 px-4 py-3.5 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-1 focus:ring-gold"
                  />
                </div>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-sm border-0 bg-white/10 px-4 py-3.5 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-1 focus:ring-gold"
                />
                {error && (
                  <p className="text-sm text-red-300">
                    Something went wrong — please call us directly at (908) 208-3775.
                  </p>
                )}
                <button
                  type="submit"
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-sm bg-gold px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-gold-foreground transition-colors hover:bg-white hover:text-navy"
                >
                  Request Valuation
                  <ArrowRight className="h-4 w-4" />
                </button>
                <p className="text-center text-xs text-white/50">
                  We respect your privacy. Your information stays with our team.
                </p>
              </div>
            </form>
          )}
        </FadeUp>
      </div>
    </section>
  );
}
