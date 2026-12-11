import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import './globals.css'

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
})

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })

const DESCRIPTION =
  'Executive protection, tour security and event security from New York, led by Peter Storm — 30 years protecting artists, executives and heads of state. Associates in Miami, Texas, Costa Rica and Nepal.'

export const metadata: Metadata = {
  title: 'Storm Security 300 — Executive Protection, New York & Worldwide',
  description: DESCRIPTION,
  openGraph: {
    title: 'Storm Security 300 — Executive Protection',
    description: DESCRIPTION,
    type: 'website',
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', title: 'Storm Security 300', description: DESCRIPTION },
}

export const viewport: Viewport = {
  themeColor: '#f7f5f0',
  colorScheme: 'light',
}

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Storm Security 300 LLC',
  description: DESCRIPTION,
  founder: { '@type': 'Person', name: 'Peter Storm', jobTitle: 'Executive Protection Specialist' },
  address: { '@type': 'PostalAddress', addressLocality: 'New York', addressRegion: 'NY', addressCountry: 'US' },
  areaServed: ['New York', 'Miami', 'Texas', 'Costa Rica', 'Nepal', 'Worldwide'],
  knowsLanguage: ['en', 'es'],
  serviceType: ['Executive protection', 'Tour security', 'Event security', 'Property security', 'Dignitary protection'],
}

/* Runs before paint: enables reveal-on-scroll styles only when JS is present,
   so content is never stuck invisible. */
const RV_BOOT = `document.documentElement.classList.add('rv-ready')`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: RV_BOOT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
