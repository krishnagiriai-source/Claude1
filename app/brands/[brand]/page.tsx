import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Star, MapPin, Calendar, Package } from 'lucide-react'
import { brands } from '@/lib/data'

interface Props {
  params: { brand: string }
}

export async function generateStaticParams() {
  return brands.map((b) => ({ brand: b.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const brand = brands.find((b) => b.id === params.brand)
  if (!brand) return { title: 'Brand Not Found' }
  return {
    title: brand.seoTitle,
    description: brand.seoDescription,
    keywords: brand.keywords,
    alternates: { canonical: `https://www.mrkfoods.com/brands/${brand.id}` },
    openGraph: {
      title: brand.seoTitle,
      description: brand.seoDescription,
      url: `https://www.mrkfoods.com/brands/${brand.id}`,
      images: [{ url: brand.image, width: 1200, height: 630, alt: brand.name }],
    },
  }
}

export default function BrandPage({ params }: Props) {
  const brand = brands.find((b) => b.id === params.brand)
  if (!brand) notFound()

  const otherBrands = brands.filter((b) => b.id !== brand.id).slice(0, 3)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Brand',
    name: brand.name,
    description: brand.description,
    url: `https://www.mrkfoods.com/brands/${brand.id}`,
    foundingDate: brand.founded,
    areaServed: 'India',
    brand: { '@type': 'Brand', name: brand.name },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] flex items-end overflow-hidden">
        <Image
          src={brand.image}
          alt={`${brand.name} premium products`}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-16 w-full">
          <nav className="flex items-center gap-2 text-white/40 text-xs mb-8">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/brands" className="hover:text-white">Brands</Link>
            <span>/</span>
            <span className="text-white">{brand.name}</span>
          </nav>

          <span className="section-label block mb-4">{brand.category} · {brand.origin}</span>
          <h1 className="font-display text-6xl lg:text-8xl font-light text-white leading-none mb-4">
            {brand.name}
          </h1>
          <p className="text-white/65 text-lg max-w-xl leading-relaxed">{brand.tagline}</p>
        </div>
      </section>

      {/* Brand detail content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-16">
            {/* Left — main content */}
            <div className="lg:col-span-2 space-y-12">
              {/* About brand */}
              <div>
                <h2 className="font-display text-4xl font-light mb-6">
                  About <span className="gold-text">{brand.name}</span>
                </h2>
                <p className="text-charcoal-600 leading-relaxed text-base">
                  {brand.description}
                </p>
              </div>

              {/* Chef note */}
              <div className="glass-card rounded-2xl p-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-gold-gradient rounded-r-full" />
                <div className="font-display text-4xl text-gold-400/20 leading-none mb-3">&ldquo;</div>
                <p className="text-charcoal-700 text-base italic font-display leading-relaxed mb-4">
                  {brand.chefNote}
                </p>
                <p className="text-gold-600 text-xs tracking-wider uppercase">— Chef recommendation from MRK Foods kitchen</p>
              </div>

              {/* Products */}
              <div>
                <h2 className="font-display text-3xl font-light mb-6">Product Range</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {brand.products.map((product, i) => (
                    <div key={product}
                      className="flex items-center gap-3 p-4 rounded-xl border border-gray-100 hover:border-gold-200/60 transition-colors"
                    >
                      <div className="w-7 h-7 rounded-full bg-gold-50 flex items-center justify-center flex-shrink-0">
                        <Package className="w-3.5 h-3.5 text-gold-600" />
                      </div>
                      <span className="text-charcoal-700 text-sm">{product}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Used by */}
              <div>
                <h2 className="font-display text-3xl font-light mb-6">Used by Finest Establishments</h2>
                <div className="flex flex-wrap gap-3">
                  {brand.usedBy.map((client) => (
                    <span key={client}
                      className="font-display text-lg text-charcoal-400 border border-gray-100 px-5 py-2 rounded-full hover:text-gold-600 hover:border-gold-200 transition-colors"
                    >
                      {client}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right sidebar */}
            <div className="space-y-6">
              {/* Quick facts */}
              <div className="bg-obsidian rounded-2xl p-6 text-white">
                <h3 className="font-display text-xl mb-5 text-gold-400">Brand Facts</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-gold-500 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-white/40 uppercase tracking-wide">Origin</p>
                      <p className="text-white text-sm">{brand.origin}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-gold-500 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-white/40 uppercase tracking-wide">Founded</p>
                      <p className="text-white text-sm">{brand.founded}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Star className="w-4 h-4 text-gold-500 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-white/40 uppercase tracking-wide">Category</p>
                      <p className="text-white text-sm">{brand.category}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Package className="w-4 h-4 text-gold-500 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-white/40 uppercase tracking-wide">Products Available</p>
                      <p className="text-white text-sm">{brand.products.length} SKUs</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA card */}
              <div className="rounded-2xl border border-gold-200/40 p-6">
                <h3 className="font-display text-2xl font-light mb-3">
                  Source {brand.name}<br />
                  <span className="gold-text">for Your Business</span>
                </h3>
                <p className="text-charcoal-500 text-xs leading-relaxed mb-5">
                  Contact our sales team for pricing, minimum quantities, and to set up a trade account.
                </p>
                <Link
                  href={`/contact?brand=${brand.id}`}
                  className="btn-gold text-white text-sm font-medium tracking-wider uppercase px-6 py-3 rounded-full flex items-center justify-center gap-2 w-full"
                >
                  Request Pricing <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="mt-3 text-center block text-gold-600 text-xs hover:underline"
                >
                  or call 022 6647 9999
                </Link>
              </div>

              {/* Keywords for SEO (visually styled) */}
              <div className="rounded-xl bg-gray-50 p-5">
                <p className="text-xs text-charcoal-400 uppercase tracking-wider mb-3">Related Searches</p>
                <div className="flex flex-wrap gap-1.5">
                  {brand.keywords.map((kw) => (
                    <span key={kw} className="text-[0.6rem] bg-white border border-gray-200 text-charcoal-500 px-2.5 py-1 rounded-full">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other brands */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-3xl font-light">Explore More Brands</h2>
            <Link href="/brands" className="text-gold-600 text-sm flex items-center gap-1 hover:gap-2 transition-all">
              All brands <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {otherBrands.map((b) => (
              <Link
                key={b.id}
                href={`/brands/${b.id}`}
                className="brand-card group bg-white rounded-2xl overflow-hidden border border-gray-100 flex items-center gap-4 p-4"
              >
                <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                  <Image src={b.image} alt={b.name} fill className="object-cover" sizes="64px" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-lg font-medium text-charcoal-900 group-hover:text-gold-600 transition-colors">
                    {b.name}
                  </h3>
                  <p className="text-charcoal-400 text-xs">{b.origin} · {b.category}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-gold-400 flex-shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
