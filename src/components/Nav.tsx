'use client'

import { useState, useEffect } from 'react'

const BOOKING_URL = '#contact'

const NAV_LINKS = ['About', 'Services', 'Gallery', 'Contact'] as const

function smoothScrollTo(href: string, onDone?: () => void) {
  const target = document.querySelector(href)
  if (!target) return
  const top =
    target.getBoundingClientRect().top + window.scrollY - 80
  window.scrollTo({ top, behavior: 'smooth' })
  onDone?.()
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 55)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith('#')) {
      e.preventDefault()
      smoothScrollTo(href, () => setMenuOpen(false))
    }
  }

  return (
    <header
      className={[
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled
          ? 'bg-linen/92 backdrop-blur-md shadow-[0_1px_0_rgba(212,206,196,0.5)]'
          : 'bg-transparent',
      ].join(' ')}
    >
      <div className="max-w-site mx-auto px-8 md:px-12 flex items-center justify-between h-[72px]">
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => handleLink(e, '#')}
          className={[
            'font-serif text-lg tracking-[0.18em] uppercase transition-colors duration-300',
            scrolled ? 'text-charcoal' : 'text-linen',
          ].join(' ')}
        >
          AMG Millwork
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-9" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={(e) => handleLink(e, `#${item.toLowerCase()}`)}
              className={[
                'nav-link text-[11px] tracking-[0.18em] uppercase font-sans transition-colors duration-300',
                scrolled
                  ? 'text-charcoal/60 hover:text-charcoal'
                  : 'text-linen/60 hover:text-linen',
              ].join(' ')}
            >
              {item}
            </a>
          ))}

          <a
            href={BOOKING_URL}
            onClick={(e) => handleLink(e, BOOKING_URL)}
            className={[
              'text-[11px] tracking-[0.18em] uppercase font-sans border px-5 py-[9px] transition-all duration-300',
              scrolled
                ? 'border-charcoal/25 text-charcoal hover:border-charcoal hover:bg-warm-dark hover:text-linen'
                : 'border-linen/35 text-linen hover:border-linen hover:bg-linen/10',
            ].join(' ')}
          >
            Begin a Project
          </a>
        </nav>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col justify-center gap-[5px] w-8 h-8"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span
            className={[
              'block h-px w-6 bg-current origin-center transition-all duration-300',
              scrolled ? 'text-charcoal' : 'text-linen',
              menuOpen ? 'rotate-45 translate-y-[7px]' : '',
            ].join(' ')}
          />
          <span
            className={[
              'block h-px w-6 bg-current transition-all duration-300',
              scrolled ? 'text-charcoal' : 'text-linen',
              menuOpen ? 'opacity-0 scale-x-0' : '',
            ].join(' ')}
          />
          <span
            className={[
              'block h-px w-6 bg-current origin-center transition-all duration-300',
              scrolled ? 'text-charcoal' : 'text-linen',
              menuOpen ? '-rotate-45 -translate-y-[7px]' : '',
            ].join(' ')}
          />
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={[
          'md:hidden overflow-hidden transition-all duration-500 ease-silk',
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0',
        ].join(' ')}
      >
        <nav
          className="bg-warm-dark/96 backdrop-blur-md px-8 py-8 flex flex-col gap-6"
          aria-label="Mobile"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={(e) => handleLink(e, `#${item.toLowerCase()}`)}
              className="text-[11px] tracking-[0.18em] uppercase font-sans text-linen/60 hover:text-linen transition-colors duration-200"
            >
              {item}
            </a>
          ))}
          <a
            href={BOOKING_URL}
            onClick={(e) => handleLink(e, BOOKING_URL)}
            className="text-[11px] tracking-[0.18em] uppercase font-sans text-brass border border-brass/40 px-5 py-3 text-center hover:border-brass w-fit transition-colors duration-200"
          >
            Begin a Project
          </a>
        </nav>
      </div>
    </header>
  )
}
