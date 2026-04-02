'use client'

// ─── Swap these when ready ───────────────────────────────────────────────────
const BOOKING_URL = '#contact'
const PHONE_HREF  = 'tel:+15617858733'
// ────────────────────────────────────────────────────────────────────────────

import { useState } from 'react'
import ScrollReveal from './ScrollReveal'

const PROJECT_TYPES = [
  'Kitchen Cabinetry',
  'Bathroom Vanities',
  'Built-In Storage',
  'Commercial Interiors',
  'Architectural Millwork',
  'Custom Furniture',
  'Other',
] as const

const FIELD_BASE =
  'w-full bg-transparent border-0 border-b border-[rgba(212,206,196,0.25)] text-linen font-sans font-light text-sm placeholder:text-linen/25 py-3 focus:outline-none focus:border-brass transition-colors duration-300'

const LABEL_BASE =
  'text-[9px] tracking-[0.2em] uppercase font-sans text-brass/70 mb-2 block'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section
      id="contact"
      className="bg-warm-dark py-28 md:py-40 relative overflow-hidden"
      aria-labelledby="contact-heading"
    >
      {/* Subtle radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 30% 50%, rgba(184,148,63,0.06) 0%, transparent 65%)',
        }}
      />

      <div className="relative max-w-site mx-auto px-8 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28">

          {/* ── Left: info ── */}
          <div>
            <ScrollReveal>
              <p className="text-[10px] tracking-[0.28em] uppercase font-sans text-brass mb-7">
                Begin a Conversation
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2
                id="contact-heading"
                className="font-serif font-light text-linen text-[clamp(2rem,4vw,3.5rem)] leading-[1.08] tracking-[-0.02em] mb-8"
              >
                Your vision,
                <br />
                built to last
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="text-linen/50 font-sans font-light text-[15px] leading-[1.85] mb-14">
                A commission with AMG Millwork begins with a conversation, not a
                quote. Tell us about your space and what you are hoping to
                create. We will tell you what is possible.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <ul className="space-y-7">
                <li>
                  <p className="text-[9px] tracking-[0.2em] uppercase font-sans text-linen/30 mb-1.5">
                    Workshop
                  </p>
                  <p className="text-[14px] text-linen/65 font-sans">
                    7150 Devons Road
                    <br />
                    West Palm Beach, FL 33404
                  </p>
                </li>
                <li>
                  <p className="text-[9px] tracking-[0.2em] uppercase font-sans text-linen/30 mb-1.5">
                    Telephone
                  </p>
                  <a
                    href={PHONE_HREF}
                    className="text-[14px] text-linen/65 font-sans hover:text-linen transition-colors duration-200"
                  >
                    (561) 785-8733
                  </a>
                </li>
                <li>
                  <p className="text-[9px] tracking-[0.2em] uppercase font-sans text-linen/30 mb-1.5">
                    Email
                  </p>
                  <a
                    href="mailto:edgar@amgmillwork.net"
                    className="text-[14px] text-linen/65 font-sans hover:text-linen transition-colors duration-200"
                  >
                    edgar@amgmillwork.net
                  </a>
                </li>
                <li>
                  <p className="text-[9px] tracking-[0.2em] uppercase font-sans text-linen/30 mb-1.5">
                    Service Area
                  </p>
                  <p className="text-[14px] text-linen/65 font-sans">
                    Palm Beach County · Broward · Miami-Dade
                  </p>
                </li>
              </ul>
            </ScrollReveal>
          </div>

          {/* ── Right: form ── */}
          <ScrollReveal delay={0.2}>
            {submitted ? (
              <div className="flex flex-col items-start justify-center h-full min-h-[400px]">
                <div className="w-8 h-px bg-sage mb-8" />
                <p className="font-serif font-light text-linen text-2xl mb-4">
                  Message received.
                </p>
                <p className="text-linen/50 font-sans font-light text-sm leading-relaxed">
                  Thank you for reaching out. We will be in touch shortly to
                  begin the conversation.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-8"
                noValidate
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label htmlFor="name" className={LABEL_BASE}>
                      Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      className={FIELD_BASE}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className={LABEL_BASE}>
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      className={FIELD_BASE}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label htmlFor="phone" className={LABEL_BASE}>
                      Phone{' '}
                      <span className="text-linen/20 normal-case tracking-normal">
                        (optional)
                      </span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="(561) 000-0000"
                      className={FIELD_BASE}
                    />
                  </div>
                  <div>
                    <label htmlFor="project-type" className={LABEL_BASE}>
                      Project Type
                    </label>
                    <select
                      id="project-type"
                      name="projectType"
                      className={`${FIELD_BASE} appearance-none cursor-pointer`}
                      defaultValue=""
                    >
                      <option value="" disabled className="bg-warm-dark">
                        Select a type
                      </option>
                      {PROJECT_TYPES.map((t) => (
                        <option key={t} value={t} className="bg-warm-dark text-linen">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className={LABEL_BASE}>
                    Tell us about your project
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Describe your space, vision, and any relevant details…"
                    className={`${FIELD_BASE} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  className="group text-[11px] tracking-[0.2em] uppercase font-sans bg-brass text-warm-dark px-10 py-4 hover:bg-brass-light hover:translate-x-1 transition-all duration-300 flex items-center gap-3"
                >
                  Send Message
                  <span className="opacity-60 group-hover:opacity-100 transition-opacity duration-200">
                    →
                  </span>
                </button>
              </form>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
