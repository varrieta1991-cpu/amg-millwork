import ScrollReveal from './ScrollReveal'

const STEPS = [
  {
    num: '01',
    title: 'Conceive',
    desc: 'Every project begins with a conversation about the space, its use, its light, and the people who will live in it. We listen before we design. We ask before we answer.',
  },
  {
    num: '02',
    title: 'Design',
    desc: 'Drawings made with care. Dimensions verified against the real room. Materials selected for how they age, not merely how they look on day one.',
  },
  {
    num: '03',
    title: 'Craft',
    desc: 'Built in our West Palm Beach workshop by skilled craftspeople who take personal ownership of every piece. No shortcuts. No compromises.',
  },
  {
    num: '04',
    title: 'Install',
    desc: 'Delivered and installed by our own team. We do not consider a project complete until everything is level, aligned, and exactly as designed.',
  },
] as const

export default function Process() {
  return (
    <section
      className="bg-warm-dark py-28 md:py-40 relative overflow-hidden"
      aria-label="Our process"
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(184,148,63,0.055) 0%, transparent 68%)',
        }}
      />

      <div className="relative max-w-site mx-auto px-8 md:px-12">
        {/* Header */}
        <div className="mb-16 md:mb-24">
          <ScrollReveal>
            <div className="flex items-center gap-5 mb-8">
              <div className="h-px w-12 bg-border-dark" />
              <p className="text-[10px] tracking-[0.28em] uppercase font-sans text-linen/35">
                How We Work
              </p>
              <div className="h-px w-12 bg-border-dark" />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-serif font-light text-linen text-[clamp(1.7rem,3vw,2.8rem)] leading-[1.25] max-w-xl">
              A considered journey, from first conversation to final
              installation
            </h2>
          </ScrollReveal>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <ScrollReveal key={step.num} delay={i * 0.1}>
              <div className="border-t border-border-dark pt-8 pb-8 pr-8">
                {/* Large watermark number */}
                <p className="font-serif text-[5rem] leading-none text-linen/[0.06] mb-3 select-none">
                  {step.num}
                </p>
                <h3 className="font-serif font-light text-linen text-xl mb-4">
                  {step.title}
                </h3>
                <p className="text-[13px] text-linen/45 font-sans font-light leading-[1.85]">
                  {step.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
