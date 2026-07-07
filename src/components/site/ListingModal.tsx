import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X, ChevronLeft, ChevronRight, Phone, Mail } from "lucide-react";

function encode(data: Record<string, string>) {
  return new URLSearchParams(data).toString();
}

export type ListingData = {
  photos: string[];
  address: string;
  city: string;
  price: string;
  detailUrl: string;
};

type Props = {
  listing: ListingData | null;
  onClose: () => void;
};

export function ListingModal({ listing, onClose }: Props) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const firstInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (listing) {
      const loc = [listing.address, listing.city].filter(Boolean).join(", ");
      setMessage(
        `I'm interested in ${loc || "this property"}. Please contact me with more information.`
      );
      setName("");
      setEmail("");
      setPhone("");
      setSubmitted(false);
      setSubmitError(false);
      setPhotoIndex(0);
      requestAnimationFrame(() => firstInputRef.current?.focus());
    }
  }, [listing]);

  useEffect(() => {
    if (!listing) return;
    document.body.style.overflow = "hidden";
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") setPhotoIndex((i) => Math.max(0, i - 1));
      if (e.key === "ArrowRight" && listing)
        setPhotoIndex((i) => Math.min(listing.photos.length - 1, i + 1));
    };
    document.addEventListener("keydown", handler);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handler);
    };
  }, [listing, onClose]);

  if (!listing) return null;

  const photos = listing.photos;
  const hasMultiple = photos.length > 1;

  function prev() {
    setPhotoIndex((i) => Math.max(0, i - 1));
  }
  function next() {
    setPhotoIndex((i) => Math.min(photos.length - 1, i + 1));
  }
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError(false);
    const property = [listing!.address, listing!.city].filter(Boolean).join(", ");
    try {
      const res = await fetch("/netlify-forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({
          "form-name": "listing-inquiry",
          name,
          phone,
          email,
          property,
          message,
        }),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        setSubmitError(true);
      }
    } catch {
      setSubmitError(true);
    }
  }

  const modal = (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 lg:p-8"
      style={{ background: "rgba(13,43,92,0.90)", backdropFilter: "blur(6px)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      role="dialog"
      aria-modal="true"
      aria-label={`Listing details for ${listing.address}`}
    >
      <div
        className="relative flex w-full max-w-5xl overflow-hidden rounded-sm shadow-luxury"
        style={{ maxHeight: "90svh" }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-navy text-white transition hover:bg-gold hover:border-gold hover:text-gold-foreground"
        >
          <X className="h-4 w-4" />
        </button>

        <div
          className="flex w-full flex-col overflow-y-auto md:flex-row md:overflow-hidden"
          style={{ maxHeight: "90svh" }}
        >
          {/* ── Left: Photo carousel ─────────────────────── */}
          <div className="relative shrink-0 bg-navy md:w-[45%]">

            {/* Photo */}
            {photos.length > 0 ? (
              <img
                key={photoIndex}
                src={photos[photoIndex]}
                alt={`${listing.address} — photo ${photoIndex + 1}`}
                className="h-64 w-full object-cover md:h-full"
                style={{ display: "block" }}
              />
            ) : (
              <div className="flex h-64 items-center justify-center md:h-full">
                <div className="h-12 w-12 border border-gold/30" />
              </div>
            )}

            {/* Arrow nav — only when multiple photos */}
            {hasMultiple && (
              <>
                <button
                  onClick={prev}
                  disabled={photoIndex === 0}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-navy/70 text-white backdrop-blur-sm transition hover:bg-navy disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={next}
                  disabled={photoIndex === photos.length - 1}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-navy/70 text-white backdrop-blur-sm transition hover:bg-navy disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>

                {/* Dot indicators */}
                <div className="absolute bottom-[100px] left-0 right-0 z-20 flex justify-center gap-1.5">
                  {photos.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPhotoIndex(i)}
                      aria-label={`Photo ${i + 1}`}
                      className={`h-1.5 rounded-full transition-all ${
                        i === photoIndex
                          ? "w-5 bg-gold"
                          : "w-1.5 bg-white/50 hover:bg-white/80"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}

            {/* Gradient + listing info */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy via-navy/70 to-transparent px-7 pb-7 pt-24">
              <p className="font-serif text-xl leading-snug text-white">{listing.address}</p>
              {listing.city && (
                <p className="mt-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-gold">
                  {listing.city}
                </p>
              )}
              {listing.price && (
                <p className="mt-2 text-lg font-semibold text-gold">{listing.price}</p>
              )}
              {hasMultiple && (
                <p className="mt-1.5 text-[0.65rem] uppercase tracking-widest text-white/50">
                  {photoIndex + 1} / {photos.length} photos
                </p>
              )}
            </div>
          </div>

          {/* ── Right: Contact form ──────────────────────── */}
          <div className="flex flex-col overflow-y-auto bg-white md:w-[55%]">
            <div className="p-7 lg:p-10">
              <p className="eyebrow">Schedule a Showing</p>
              <h2 className="mt-3 font-serif text-2xl leading-tight text-navy">
                Interested in <span className="italic text-gold">this property?</span>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Fill in the form below and a member of our team will be in touch — usually the same day.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-sm border border-gold/30 bg-gold/5 px-6 py-8 text-center">
                  <div className="mx-auto mb-3 h-px w-10 bg-gold" />
                  <p className="font-serif text-xl text-navy">Thank you!</p>
                  <p className="mt-2 text-sm text-foreground/70">
                    We'll reach out shortly about{" "}
                    <span className="font-medium">{listing.address}</span>.
                  </p>
                  <div className="mx-auto mt-3 h-px w-10 bg-gold" />
                </div>
              ) : (
                <form name="listing-inquiry" data-netlify="true" onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <input type="hidden" name="form-name" value="listing-inquiry" />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="eyebrow !text-[0.62rem]">Full Name *</span>
                      <input
                        ref={firstInputRef}
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Smith"
                        className="mt-2 w-full rounded-sm border border-input bg-background px-3 py-2.5 text-sm focus:border-gold focus:outline-none transition-colors"
                      />
                    </label>
                    <label className="block">
                      <span className="eyebrow !text-[0.62rem]">Phone</span>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(908) 555-0100"
                        className="mt-2 w-full rounded-sm border border-input bg-background px-3 py-2.5 text-sm focus:border-gold focus:outline-none transition-colors"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="eyebrow !text-[0.62rem]">Email *</span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jane@email.com"
                      className="mt-2 w-full rounded-sm border border-input bg-background px-3 py-2.5 text-sm focus:border-gold focus:outline-none transition-colors"
                    />
                  </label>

                  <label className="block">
                    <span className="eyebrow !text-[0.62rem]">Message</span>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="mt-2 w-full resize-none rounded-sm border border-input bg-background px-3 py-2.5 text-sm focus:border-gold focus:outline-none transition-colors"
                    />
                  </label>

                  {submitError && (
                    <p className="text-sm text-destructive">
                      Something went wrong — please call us directly at (908) 276-6299.
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full rounded-sm bg-navy px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-navy-foreground transition-colors hover:bg-gold hover:text-gold-foreground"
                  >
                    Request Information
                  </button>
                </form>
              )}

              <div className="mt-6 border-t border-border pt-6 space-y-3">
                <a
                  href="tel:+19082766299"
                  className="flex items-center gap-2.5 text-sm text-foreground transition-colors hover:text-gold"
                >
                  <Phone className="h-4 w-4 text-gold" />
                  (908) 276-6299
                </a>
                <a
                  href="mailto:michelle@michelledavidgroup.com"
                  className="flex items-center gap-2.5 text-sm text-foreground transition-colors hover:text-gold"
                >
                  <Mail className="h-4 w-4 text-gold" />
                  michelle@michelledavidgroup.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return typeof document !== "undefined" ? createPortal(modal, document.body) : null;
}
