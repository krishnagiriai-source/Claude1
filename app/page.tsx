import type { Metadata } from 'next'
import HeroSection from '@/components/sections/HeroSection'
import BrandsShowcase from '@/components/sections/BrandsShowcase'
import ProductCategoriesSection from '@/components/sections/ProductCategoriesSection'
import IndustriesSection from '@/components/sections/IndustriesSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import BlogPreviewSection from '@/components/sections/BlogPreviewSection'
import ContactCTASection from '@/components/sections/ContactCTASection'
import CompanyIntroSection from '@/components/sections/CompanyIntroSection'

export const metadata: Metadata = {
  title: 'MRK Foods | Premium Imported Gourmet Food Distributor India Since 1997',
  description:
    "India's leading importer and distributor of premium international gourmet food brands — Lee Kum Kee, Figaro, Urbani Truffles, Felchlin, Kewpie and more. Supplying hotels, restaurants and retailers since 1997.",
  alternates: { canonical: 'https://www.mrkfoods.com' },
}

const homeJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'MRK Foods - Premium Gourmet Food Distributor India',
  description: "India's leading importer of premium international gourmet food brands since 1997.",
  url: 'https://www.mrkfoods.com',
  speakable: {
    '@type': 'SpeakableSpecification',
    cssSelector: ['h1', '.speakable'],
  },
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.mrkfoods.com' }],
  },
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <HeroSection />
      <CompanyIntroSection />
      <BrandsShowcase />
      <ProductCategoriesSection />
      <IndustriesSection />
      <TestimonialsSection />
      <BlogPreviewSection />
      <ContactCTASection />
    </>
  )
}
