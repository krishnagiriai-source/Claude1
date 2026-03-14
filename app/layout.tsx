import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Jost } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import AIAssistant from '@/components/ui/AIAssistant'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const jost = Jost({
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600'],
  variable: '--font-geist',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.mrkfoods.com'),
  title: {
    default: 'MRK Foods | Premium Imported Gourmet Food Distributor India',
    template: '%s | MRK Foods India',
  },
  description:
    'MRK Foods Private Limited is India\'s leading importer and distributor of premium international gourmet food brands including Lee Kum Kee, Figaro, Urbani Truffles, Felchlin, Kewpie and more. Supplying hotels, restaurants, cloud kitchens and retailers since 1997.',
  keywords: [
    'gourmet food importer India',
    'premium food ingredient importer India',
    'imported gourmet ingredients supplier India',
    'olive oil supplier India',
    'truffle supplier India',
    'Lee Kum Kee distributor India',
    'Figaro olive oil India',
    'Urbani truffles India',
    'Felchlin chocolate India',
    'restaurant ingredient supplier India',
    'hotel food supplier India',
    'HORECA food distributor India',
    'international gourmet food distributor India',
    'luxury food ingredient distributor India',
    'imported sauces distributor India',
    'Japanese sauces distributor India',
    'Asian sauces supplier India',
    'premium chocolate supplier India',
    'Italian ingredient supplier India',
    'foodservice distributor India',
    'restaurant ingredient supplier Mumbai',
    'five star hotel ingredient supplier India',
    'cloud kitchen ingredient supplier India',
  ],
  authors: [{ name: 'MRK Foods Private Limited' }],
  creator: 'MRK Foods Private Limited',
  publisher: 'MRK Foods Private Limited',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://www.mrkfoods.com',
    siteName: 'MRK Foods India',
    title: 'MRK Foods | Premium Imported Gourmet Food Distributor India',
    description:
      'India\'s leading importer of premium international gourmet food brands. Supplying hotels, restaurants and retailers since 1997.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'MRK Foods - Premium Gourmet Food Distributor India' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MRK Foods | Premium Imported Gourmet Food Distributor India',
    description: 'India\'s leading importer of premium gourmet food brands since 1997.',
    images: ['/og-image.jpg'],
  },
  verification: {
    google: 'your-google-verification-code',
  },
  alternates: {
    canonical: 'https://www.mrkfoods.com',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#c9a84c',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'MRK Foods Private Limited',
  url: 'https://www.mrkfoods.com',
  logo: 'https://www.mrkfoods.com/logo.png',
  foundingDate: '1997',
  description:
    "India's leading importer and distributor of premium international gourmet food brands.",
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Mumbai',
    addressRegion: 'Maharashtra',
    addressCountry: 'IN',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    areaServed: 'IN',
    availableLanguage: 'English',
  },
  sameAs: [
    'https://www.linkedin.com/company/mrk-foods',
    'https://www.instagram.com/mrkfoods',
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="bg-white text-obsidian antialiased" style={{ fontFamily: 'var(--font-sans)' }}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <AIAssistant />
      </body>
    </html>
  )
}
