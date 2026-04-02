import ScrollReveal from './ScrollReveal'

const SERVICES = [
  {
    num: '01',
    title: 'Kitchen Cabinetry',
    desc: 'The kitchen is the most used and most seen room in any home. We design and build cabinetry that balances function with beauty, with storage that feels intentional in every way.',
  },
  {
    num: '02',
    title: 'Bathroom Vanities',
    desc: 'A bespoke vanity transforms a bathroom into a sanctuary. Proportioned precisely to the room, finished to your specification, built to last well beyond the decade.',
  },
  {
    num: '03',
    title: 'Built-In Storage',
    desc: 'Bookcases, wardrobes, media walls, and custom closets that become part of the architecture rather than additions to it. Every millimeter measured. Every dimension intentional.',
  },
  {
    num: '04',
    title: 'Commercial Interiors',
    desc: 'Restaurants, offices, and hospitality spaces that carry the quality of bespoke residential work. Built for high use, designed for enduring first impressions.',
  },
  {
    num: '05',
    title: 'Architectural Millwork',
    desc: 'Crown moulding, wainscoting, coffered ceilings, and custom trim that give a home its true character. Details that speak quietly but carry everything.',
  },
  {
    num: '06',
    title: 'Custom Furniture',
    desc: 'Islands, dining tables, credenzas, and statement pieces made to specification. One-of-a-kind objects that belong completely to the spaces they inhabit.',
  },
] as const

export default function Services() {
  return (
    <section
      id="services"
      className="bg-cream py-28 md:py-40"
      aria-labelledby="services-heading"
    >
      <div className="max-w-site mx-auto px-8 md:px-12">
        {/* Header */}
        <div className="max-w-2xl mb-16 md:mb-24">
          <ScrollReveal>
            <p className="text-[10px] tracking-[0.28em] uppercase font-sans text-brass mb-6">
              What We Build
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2
              id="services-heading"
              className="font-serif font-light text-charcoal leading-[1.05] tracking-[-0.02em] text-[clamp(2.4rem,5vw,4.5rem)] mb-8"
            >
              Every space,
              <br />
              considered
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-warm-gray font-sans font-light text-[15px] leading-[1.8]">
              We create custom cabinetry for residential and commercial spaces.
              Our team of experts designs and crafts every project with the
              highest quality materials and uncompromising attention to detail,
              from kitchens and bathrooms to offices and commercial interiors.
            </p>
          </ScrollReveal>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((svc, i) => (
            <ScrollReveal key={svc.num} delay={i * 0.07}>
              <article className="group border-t border-border p-8 md:p-10 hover:bg-[rgba(184,148,63,0.035)] transition-colors duration-500 h-full flex flex-col cursor-default">
                <p className="text-[9px] tracking-[0.22em] uppercase font-sans text-brass/50 mb-5">
                  {svc.num}
                </p>
                <h3 className="font-serif font-light text-charcoal text-2xl mb-4 leading-snug">
                  {svc.title}
                </h3>
                <p className="text-[13px] text-warm-gray font-sans font-light leading-[1.85] flex-1">
                  {svc.desc}
                </p>
                <p className="mt-7 text-[10px] tracking-[0.16em] uppercase font-sans text-brass group-hover:translate-x-1.5 transition-transform duration-300">
                  Explore →
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
