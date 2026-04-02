import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'AMG Millwork — Bespoke Cabinetry & Custom Millwork · West Palm Beach',
  description:
    'AMG Millwork crafts bespoke cabinetry and custom millwork for discerning homes and spaces in West Palm Beach, Florida. Every piece is made to exacting specification.',
  openGraph: {
    title: 'AMG Millwork — Bespoke Cabinetry & Custom Millwork',
    description:
      'Custom cabinetry and woodworking for homes and commercial spaces throughout South Florida.',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable}`}
    >
      <body className="bg-linen text-charcoal antialiased">
        {children}
      </body>
    </html>
  )
}
