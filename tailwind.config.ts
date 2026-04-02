import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        linen: '#F7F3EE',
        cream: '#EDE8DC',
        surface: '#F0EBE3',
        'warm-dark': '#1C1A17',
        charcoal: '#2C2A25',
        brass: '#B8943F',
        'brass-light': '#D4AA58',
        sage: '#7A9178',
        terracotta: '#C4724A',
        'warm-gray': '#8C867E',
        border: '#D4CEC4',
        'border-dark': '#3A342C',
        footer: '#111009',
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        site: '1220px',
      },
      letterSpacing: {
        widest2: '0.2em',
        widest3: '0.25em',
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        breathe: {
          '0%, 100%': { transform: 'scaleY(1)', opacity: '0.3' },
          '50%': { transform: 'scaleY(1.5)', opacity: '0.7' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        ticker: 'ticker 32s linear infinite',
        breathe: 'breathe 2.2s ease-in-out infinite',
        'fade-up': 'fadeUp 1s cubic-bezier(0.25,0.1,0.25,1) forwards',
      },
      transitionTimingFunction: {
        silk: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
      },
    },
  },
  plugins: [],
}

export default config
