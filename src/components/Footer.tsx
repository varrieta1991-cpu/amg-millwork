// ─── Swap these when ready ───────────────────────────────────────────────────
const BOOKING_URL = '#contact'
const PHONE_HREF  = 'tel:+15617858733'
// ────────────────────────────────────────────────────────────────────────────

const NAV_LINKS = ['About', 'Services', 'Gallery', 'Contact'] as const

export default function Footer() {
  return (
    <footer className="bg-footer border-t border-[rgba(255,255,255,0.04)]">
      <div className="max-w-site mx-auto px-8 md:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4">
        {/* Logo */}
        <a
          href="#"
          className="font-serif text-base tracking-[0.18em] uppercase text-linen/50 hover:text-linen/80 transition-colors duration-300"
        >
          AMG Millwork
        </a>

        {/* Copyright + contact shortcut */}
        <div className="flex flex-col items-center gap-2 order-last md:order-none">
          <p className="text-[11px] text-linen/25 font-sans text-center">
            © 2024 AMG Millwork, Inc. · West Palm Beach, Florida
          </p>
          <a
            href={PHONE_HREF}
            className="text-[10px] text-linen/20 font-sans hover:text-linen/40 transition-colors duration-200"
          >
            (561) 785-8733
          </a>
        </div>

        {/* Nav */}
        <nav
          className="flex items-center gap-7"
          aria-label="Footer navigation"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[10px] tracking-[0.16em] uppercase font-sans text-linen/30 hover:text-linen/60 transition-colors duration-200"
            >
              {item}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
