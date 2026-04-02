import ScrollReveal from './ScrollReveal'

// Minimal geometric SVG icons drawn in brass
const ICONS = {
  precision: (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="34" height="34" stroke="#B8943F" strokeWidth="0.75" />
      <rect x="7" y="7" width="22" height="22" stroke="#B8943F" strokeWidth="0.75" />
      <rect x="13" y="13" width="10" height="10" stroke="#B8943F" strokeWidth="0.75" />
      <line x1="18" y1="1" x2="18" y2="13" stroke="#B8943F" strokeWidth="0.75" />
      <line x1="18" y1="23" x2="18" y2="35" stroke="#B8943F" strokeWidth="0.75" />
      <line x1="1" y1="18" x2="13" y2="18" stroke="#B8943F" strokeWidth="0.75" />
      <line x1="23" y1="18" x2="35" y2="18" stroke="#B8943F" strokeWidth="0.75" />
    </svg>
  ),
  endurance: (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <circle cx="18" cy="18" r="16.5" stroke="#B8943F" strokeWidth="0.75" />
      <circle cx="18" cy="18" r="9" stroke="#B8943F" strokeWidth="0.75" />
      <line x1="18" y1="1.5" x2="18" y2="7" stroke="#B8943F" strokeWidth="0.75" />
      <line x1="18" y1="29" x2="18" y2="34.5" stroke="#B8943F" strokeWidth="0.75" />
      <line x1="1.5" y1="18" x2="7" y2="18" stroke="#B8943F" strokeWidth="0.75" />
      <line x1="29" y1="18" x2="34.5" y2="18" stroke="#B8943F" strokeWidth="0.75" />
      <circle cx="18" cy="18" r="1.5" fill="#B8943F" />
    </svg>
  ),
  integrity: (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <polygon points="18,2 34,18 18,34 2,18" stroke="#B8943F" strokeWidth="0.75" />
      <polygon points="18,8 28,18 18,28 8,18" stroke="#B8943F" strokeWidth="0.75" />
      <polygon points="18,14 22,18 18,22 14,18" stroke="#B8943F" strokeWidth="0.75" />
    </svg>
  ),
  partnership: (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M4 28 Q18 6 32 28" stroke="#B8943F" strokeWidth="0.75" fill="none" />
      <path d="M4 34 Q18 12 32 34" stroke="#B8943F" strokeWidth="0.75" fill="none" />
      <line x1="18" y1="6" x2="18" y2="34" stroke="#B8943F" strokeWidth="0.75" />
    </svg>
  ),
  eco: (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <circle cx="18" cy="18" r="16.5" stroke="#B8943F" strokeWidth="0.75" />
      <circle cx="18" cy="18" r="11.5" stroke="#B8943F" strokeWidth="0.75" />
      <circle cx="18" cy="18" r="6.5" stroke="#B8943F" strokeWidth="0.75" />
      <circle cx="18" cy="18" r="1.5" fill="#B8943F" />
    </svg>
  ),
}

const VALUES = [
  {
    icon: ICONS.precision,
    title: 'Precision',
    desc: 'Every measurement verified. Every cut deliberate. Tolerances held to fractions of a millimeter.',
  },
  {
    icon: ICONS.endurance,
    title: 'Endurance',
    desc: 'Built for the long life of the home. Materials chosen for how they age, not how they photograph.',
  },
  {
    icon: ICONS.integrity,
    title: 'Integrity',
    desc: 'What we quote, we build. What we build, we stand behind. No surprises. No shortcuts.',
  },
  {
    icon: ICONS.partnership,
    title: 'Partnership',
    desc: 'We work alongside architects, designers, and homeowners as a trusted collaborator, not just a vendor.',
  },
  {
    icon: ICONS.eco,
    title: 'Eco-Friendly',
    desc: 'Only the finest sustainable materials, chosen for their character, their responsibility, and the way they grow more beautiful with time.',
  },
] as const

export default function Values() {
  return (
    <section
      className="bg-linen border-y border-border py-20 md:py-28"
      aria-label="Our values"
    >
      <div className="max-w-site mx-auto px-8 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-0">
          {VALUES.map((v, i) => (
            <ScrollReveal key={v.title} delay={i * 0.08}>
              <div className="flex flex-col gap-5 px-0 md:px-8 py-8 border-r border-border last:border-r-0 first:pl-0">
                <div className="opacity-80">{v.icon}</div>
                <h3 className="font-serif font-light text-charcoal text-lg leading-snug">
                  {v.title}
                </h3>
                <p className="text-[12px] text-warm-gray font-sans font-light leading-[1.8]">
                  {v.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
