'use client'

// ─── Swap these when ready ───────────────────────────────────────────────────
const BOOKING_URL = '#contact'
const PHONE_HREF  = 'tel:+15617858733'
// ─────────────────────────────────────────────────────────────────────────────

import { useEffect, useRef } from 'react'

function smoothScrollTo(href: string) {
  const target = document.querySelector(href)
  if (!target) return
  window.scrollTo({
    top: target.getBoundingClientRect().top + window.scrollY - 80,
    behavior: 'smooth',
  })
}

export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.32}px)`
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      className="relative h-screen min-h-[640px] overflow-hidden"
      aria-label="Hero"
    >
      {/* Parallax background */}
      <div
        ref={bgRef}
        className="absolute inset-x-0 -top-[20%] -bottom-[20%] bg-cover bg-[center_40%]"
        style={{
          backgroundImage:
            "url('/images/hf_20260402_170737_5d894457-860f-405f-a166-bab38a040c30.png')",
        }}
        role="img"
        aria-label="Luxury kitchen with custom cabinetry"
      />

      {/* Layered overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-warm-dark/65 via-warm-dark/35 to-warm-dark/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-warm-dark/30 to-transparent" />

      {/* Content */}
      <div className="relative h-full flex flex-col justify-center max-w-site mx-auto px-8 md:px-12">
        <div className="max-w-[680px]">
          {/* Eyebrow */}
          <p className="hero-line-1 text-[10px] tracking-[0.28em] uppercase text-linen/50 font-sans mb-8 flex items-center gap-4">
            <span className="inline-block w-8 h-px bg-brass/70" />
            High End Cabinetry · Residential &amp; Commercial
          </p>

          {/* Headline */}
          <h1 className="font-serif font-light text-linen leading-[0.94] tracking-[-0.02em] mb-8">
            <span className="hero-line-2 block text-[clamp(3.6rem,8.5vw,7.5rem)]">
              Where wood
            </span>
            <span className="hero-line-3 block text-[clamp(3.6rem,8.5vw,7.5rem)]">
              becomes{' '}
              <em className="not-italic text-brass">legacy</em>
            </span>
          </h1>

          {/* Sub */}
          <p className="hero-line-4 text-linen/65 font-sans font-light text-base md:text-lg leading-relaxed max-w-[480px] mb-12">
            Handcrafted cabinetry and custom millwork, made to exacting
            specification for homes and spaces that endure.
          </p>

          {/* CTAs */}
          <div className="hero-line-5 flex flex-wrap items-center gap-6">
            <a
              href={BOOKING_URL}
              onClick={(e) => {
                e.preventDefault()
                smoothScrollTo(BOOKING_URL)
              }}
              className="text-[11px] tracking-[0.2em] uppercase font-sans border border-linen/45 text-linen px-8 py-4 hover:border-linen hover:bg-linen/10 transition-all duration-300"
            >
              Begin a Project
            </a>
            <a
              href={PHONE_HREF}
              className="text-[11px] tracking-[0.2em] uppercase font-sans text-linen/50 hover:text-linen transition-colors duration-300 flex items-center gap-4"
            >
              <span className="w-px h-4 bg-linen/25" />
              (561) 785-8733
            </a>
          </div>
        </div>

        {/* Footer stats — desktop only */}
        <div className="hidden md:grid grid-cols-3 gap-8 absolute bottom-16 left-12 right-12">
          {[
            { label: 'Based in', value: 'West Palm Beach, Florida' },
            { label: 'Specialty', value: 'Custom Cabinetry & Millwork' },
            { label: 'Service Area', value: 'South Florida & Beyond' },
          ].map(({ label, value }) => (
            <div key={label} className="hero-line-5">
              <p className="text-[9px] tracking-[0.22em] uppercase text-linen/35 font-sans mb-1.5">
                {label}
              </p>
              <p className="text-[13px] text-linen/60 font-sans">{value}</p>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="hidden md:flex flex-col items-center gap-1 absolute bottom-6 left-1/2 -translate-x-1/2">
          <div className="w-px h-10 bg-linen/25 animate-breathe origin-top" />
        </div>
      </div>
    </section>
  )
}
