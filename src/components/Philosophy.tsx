import ScrollReveal from './ScrollReveal'

export default function Philosophy() {
  return (
    <section
      className="bg-cream py-28 md:py-40"
      aria-label="Philosophy"
    >
      <div className="max-w-site mx-auto px-8 md:px-12">
        <div className="max-w-3xl mx-auto text-center">
          <ScrollReveal>
            <div className="flex items-center justify-center gap-6 mb-12">
              <div className="h-px flex-1 max-w-[80px] bg-border" />
              <div className="w-1.5 h-1.5 rounded-full bg-brass/50" />
              <div className="h-px flex-1 max-w-[80px] bg-border" />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <blockquote className="font-serif font-light text-charcoal text-[clamp(1.45rem,2.8vw,2.35rem)] leading-[1.5] tracking-[-0.01em]">
              &ldquo;A well-made cabinet does not announce itself. It simply
              makes the room feel{' '}
              <em className="not-italic text-brass">inevitable</em>, as though
              it could not have been any other way.&rdquo;
            </blockquote>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div className="flex items-center justify-center gap-6 mt-12">
              <div className="h-px flex-1 max-w-[80px] bg-border" />
              <p className="text-[9px] tracking-[0.22em] uppercase font-sans text-warm-gray">
                The AMG Millwork Philosophy
              </p>
              <div className="h-px flex-1 max-w-[80px] bg-border" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
