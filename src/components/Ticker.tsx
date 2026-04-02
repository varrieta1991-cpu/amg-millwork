const ITEMS = [
  'Custom Cabinetry',
  'Bespoke Millwork',
  'Kitchen & Bath',
  'Built-In Storage',
  'Commercial Interiors',
  'Handcrafted to Specification',
  'West Palm Beach, Florida',
  'Designed to Endure',
]

// Duplicate for seamless infinite loop
const ALL_ITEMS = [...ITEMS, ...ITEMS]

export default function Ticker() {
  return (
    <div
      className="overflow-hidden border-y border-border bg-cream py-[18px]"
      aria-hidden="true"
    >
      <div className="flex w-max animate-ticker">
        {ALL_ITEMS.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-0 whitespace-nowrap"
          >
            <span className="text-[10px] tracking-[0.22em] uppercase font-sans text-warm-gray px-7">
              {item}
            </span>
            <span className="text-brass text-xs select-none">·</span>
          </span>
        ))}
      </div>
    </div>
  )
}
