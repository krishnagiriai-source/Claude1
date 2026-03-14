import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { brands } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Our Global Brand Portfolio | MRK Foods India',
  description:
    'Discover MRK Foods\' portfolio of premium international gourmet food brands — Lee Kum Kee, Figaro, Urbani Truffles, Felchlin, Kewpie, Forno Bonomi, Morinaga and La Valle. Authorized distributor in India.',
  keywords: ['gourmet food brands India', 'imported food brands India', 'Lee Kum Kee India', 'Figaro olive oil India', 'Urbani truffles India', 'Felchlin chocolate India'],
  alternates: { canonical: 'https://www.mrkfoods.com/brands' },
  openGraph: {
    title: 'Premium Gourmet Brand Portfolio | MRK Foods India',
    description: "India's authorized distributor of world-class gourmet food brands.",
    url: 'https://www.mrkfoods.com/brands',
  },
}

const brandsJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'MRK Foods Brand Portfolio',
  description: 'Premium international gourmet food brands distributed across India by MRK Foods.',
  url: 'https://www.mrkfoods.com/brands',
}

export default function BrandsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(brandsJsonLd) }} />

      {/* Hero */}
      <section className="pt-40 pb-20 bg-obsidian relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-grain opacity-60" />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <p className="section-label mb-5 text-gold-400">Our Portfolio</p>
          <h1 className="font-display text-6xl lg:text-8xl font-light text-white leading-none mb-6">
            Global Brands.<br />
            <em className="not-italic text-gold-400">Indian Reach.</em>
          </h1>
          <p className="text-white/55 text-base max-w-xl leading-relaxed">
            MRK Foods is the authorized importer and distributor of eight world-renowned gourmet food brands across India — each selected for exceptional heritage, culinary excellence and global chef trust.
          </p>
        </div>
      </section>

      {/* Brands Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {brands.map((brand) => (
              <Link
                key={brand.id}
                href={`/brands/${brand.id}`}
                className="brand-card group bg-white rounded-3xl overflow-hidden border border-gray-100"
              >
                {/* Image */}
                <div className="img-zoom-container relative aspect-[16/9]">
                  <Image
                    src={brand.image}
                    alt={`${brand.name} - ${brand.tagline}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="text-[0.6rem] tracking-widest uppercase bg-white/90 text-charcoal-600 px-3 py-1.5 rounded-full font-medium">
                      {brand.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h2 className="font-display text-2xl font-semibold text-charcoal-900 group-hover:text-gold-600 transition-colors">
                        {brand.name}
                      </h2>
                      <p className="text-charcoal-400 text-xs mt-0.5">{brand.origin} · Est. {brand.founded}</p>
                    </div>
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: brand.color + '15' }}
                    >
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" style={{ color: brand.color }} />
                    </div>
                  </div>

                  <p className="text-charcoal-500 text-sm leading-relaxed mb-4">{brand.tagline}</p>

                  {/* Key products */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-gray-50">
                    {brand.products.slice(0, 3).map((p) => (
                      <span key={p} className="text-[0.6rem] bg-gray-50 text-charcoal-500 px-2.5 py-1 rounded-full">
                        {p}
                      </span>
                    ))}
                    {brand.products.length > 3 && (
                      <span className="text-[0.6rem] text-gold-600 px-2.5 py-1">
                        +{brand.products.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Partner CTA */}
      <section className="py-20 bg-cream">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="section-label mb-4">Interested in Our Brands?</p>
          <h2 className="font-display text-4xl lg:text-5xl font-light mb-6">
            Become an Authorized<br />
            <span className="gold-text italic">Distribution Partner</span>
          </h2>
          <p className="text-charcoal-500 text-sm mb-8 max-w-lg mx-auto leading-relaxed">
            Contact our sales team to discuss product availability, minimum order quantities, pricing and how to establish a supply relationship with MRK Foods.
          </p>
          <Link
            href="/contact"
            className="btn-gold text-white font-medium tracking-wider text-sm uppercase px-10 py-4 rounded-full inline-flex items-center gap-2"
          >
            Contact Our Team <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
