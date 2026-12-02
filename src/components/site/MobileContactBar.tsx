export function MobileContactBar() {
  return (
    <nav
      aria-label="Call or text Michelle David Realty Group"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 bg-navy p-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] xl:hidden"
    >
      <a
        href="tel:+19082083775"
        className="flex min-h-12 items-center justify-center rounded-sm border border-gold bg-gold px-2 py-3 text-xs font-semibold text-gold-foreground transition-colors hover:bg-gold/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Call (908) 208-3775
      </a>
      <a
        href="sms:+19082083775"
        className="flex min-h-12 items-center justify-center rounded-sm border border-gold bg-navy px-2 py-3 text-xs font-semibold text-gold transition-colors hover:bg-gold hover:text-gold-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Text Us
      </a>
    </nav>
  );
}
