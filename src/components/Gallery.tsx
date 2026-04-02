// ─── Swap BOOKING_URL when ready ────────────────────────────────────────────
const BOOKING_URL = '#contact'
// ────────────────────────────────────────────────────────────────────────────

import Image from 'next/image'
import ScrollReveal from './ScrollReveal'

// Row 1: col-span 6 / 3 / 3  →  h-[400px]
// Row 2: col-span 4 / 4 / 4  →  h-[300px]
const GALLERY = [
  {
    src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000&q=82',
    alt: 'Open-plan kitchen with floor-to-ceiling custom cabinetry',
    col: 'col-span-12 md:col-span-6',
    height: 'h-[260px] md:h-[400px]',
  },
  {
    src: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=600&q=82',
    alt: 'Kitchen island with marble countertop',
    col: 'col-span-6 md:col-span-3',
    height: 'h-[200px] md:h-[400px]',
  },
  {
    src: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600&q=82',
    alt: 'Warm-toned kitchen interior',
    col: 'col-span-6 md:col-span-3',
    height: 'h-[200px] md:h-[400px]',
  },
  {
    src: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=700&q=82',
    alt: 'Living room with integrated built-in shelving',
    col: 'col-span-12 md:col-span-4',
    height: 'h-[220px] md:h-[300px]',
  },
  {
    src: 'https://images.unsplash.com/photo-1615529162924-f8605388461d?w=700&q=82',
    alt: 'Contemporary kitchen with handleless cabinetry',
    col: 'col-span-6 md:col-span-4',
    height: 'h-[180px] md:h-[300px]',
  },
  {
    src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=82',
    alt: 'Close-up detail of custom cabinet joinery',
    col: 'col-span-6 md:col-span-4',
    height: 'h-[180px] md:h-[300px]',
  },
] as const

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="bg-linen py-28 md:py-40"
      aria-labelledby="gallery-heading"
    >
      <div className="max-w-site mx-auto px-8 md:px-12">
        {/* Header row */}
        <div className="flex items-end justify-between mb-8 md:mb-12">
          <div>
            <ScrollReveal>
              <div className="flex items-center gap-4 mb-5">
                <div className="h-px w-8 bg-border" />
                <p className="text-[10px] tracking-[0.28em] uppercase font-sans text-warm-gray/70">
                  Selected Work
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2
                id="gallery-heading"
                className="font-serif font-light text-warm-dark text-[clamp(2.2rem,3.8vw,4rem)] leading-[1.08] tracking-[-0.02em]"
              >
                The work,
                <br />
                as built
              </h2>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.2} className="hidden md:block shrink-0 pb-1">
            <a
              href={BOOKING_URL}
              className="text-[10px] tracking-[0.18em] uppercase font-sans text-brass border-b border-brass/60 pb-0.5 hover:opacity-55 transition-opacity duration-300"
            >
              View All Projects
            </a>
          </ScrollReveal>
        </div>

        {/* Mosaic grid */}
        <div className="grid grid-cols-12 gap-2 md:gap-3">
          {GALLERY.map((item, i) => (
            <ScrollReveal key={i} delay={i * 0.06} className={item.col}>
              <div
                className={`group relative overflow-hidden cursor-pointer ${item.height}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-[1200ms] ease-silk group-hover:scale-[1.04]"
                  loading="lazy"
                />
                {/* Hover veil */}
                <div className="absolute inset-0 bg-warm-dark/0 group-hover:bg-warm-dark/15 transition-colors duration-700" />
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="md:hidden text-center mt-10">
          <a
            href={BOOKING_URL}
            className="text-[10px] tracking-[0.18em] uppercase font-sans text-brass border-b border-brass/60 pb-0.5"
          >
            View All Projects
          </a>
        </div>
      </div>
    </section>
  )
}
