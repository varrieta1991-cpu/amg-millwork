import Image from 'next/image'
import ScrollReveal from './ScrollReveal'

// Image: move src/images/hf_*?.png → public/images/hero.jpg
// About image: place your workshop/portfolio photo at public/images/about.jpg
// (Original used: https://images.unsplash.com/photo-1588854337236-6889d631faa8)

const ABOUT_IMAGE =
  'https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=900&q=85'

export default function About() {
  return (
    <section
      id="about"
      className="bg-linen py-28 md:py-40"
      aria-labelledby="about-heading"
    >
      <div className="max-w-site mx-auto px-8 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* ── Image column ── */}
          <ScrollReveal className="relative">
            <div className="relative overflow-hidden">
              {/* Decorative brass corner */}
              <div className="absolute top-0 left-0 w-12 h-12 border-t border-l border-brass/40 z-10 pointer-events-none" />
              <div className="relative aspect-[4/5]">
                <Image
                  src={ABOUT_IMAGE}
                  alt="AMG Millwork workshop — custom cabinetry in progress"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Offset caption card */}
            <div className="hidden md:block absolute -bottom-6 -right-6 bg-cream border border-border p-6 max-w-[200px] z-10">
              <p className="text-[9px] tracking-[0.18em] uppercase font-sans text-charcoal mb-2">
                Our Workshop
              </p>
              <p className="text-[11px] font-sans text-warm-gray leading-relaxed">
                Every joint cut by hand. Every surface given its due care.
              </p>
            </div>
          </ScrollReveal>

          {/* ── Content column ── */}
          <div className="lg:pt-8">
            <ScrollReveal>
              <p className="text-[10px] tracking-[0.28em] uppercase font-sans text-brass mb-7">
                Our Story
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h2
                id="about-heading"
                className="font-serif font-light text-charcoal leading-[1.08] tracking-[-0.02em] text-[clamp(1.9rem,3.5vw,3.2rem)] mb-8"
              >
                Craft that speaks
                <br />
                before it is touched
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-warm-gray font-sans font-light text-[15px] leading-[1.8] mb-5">
                AMG Millwork is a custom cabinetry and woodworking business
                specializing in designing and crafting unique, durable woodwork
                for residential and commercial spaces. Our skilled craftsmen use
                only the finest eco-friendly materials to create premium quality
                cabinets and custom millwork that meet the specific needs and
                preferences of each client.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <p className="text-warm-gray font-sans font-light text-[15px] leading-[1.8] mb-12">
                Based in West Palm Beach, we serve homeowners, architects, and
                developers throughout South Florida and beyond. Each commission
                begins with listening. To the space, to the client, to the
                material itself. Only then do we make the first cut.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-border">
                <div>
                  <p className="font-serif text-[2rem] font-light text-charcoal leading-none mb-1">
                    Custom
                  </p>
                  <p className="text-[9px] tracking-[0.2em] uppercase font-sans text-brass mb-3">
                    Every Project
                  </p>
                  <p className="text-[11px] text-warm-gray font-sans leading-relaxed">
                    No two spaces are the same. Every piece is built specifically
                    for you.
                  </p>
                </div>
                <div>
                  <p className="font-serif text-[2rem] font-light text-charcoal leading-none mb-1">
                    Full
                  </p>
                  <p className="text-[9px] tracking-[0.2em] uppercase font-sans text-brass mb-3">
                    Service
                  </p>
                  <p className="text-[11px] text-warm-gray font-sans leading-relaxed">
                    From design and fabrication to delivery and installation, we
                    handle it all.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
