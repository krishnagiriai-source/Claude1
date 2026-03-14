import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { brands } from '@/lib/data'

export default function BrandsShowcase() {
  return (
    <section className="py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-6">
          <div>
            <p className="section-label mb-4">Our Portfolio</p>
            <h2 className="font-display text-5xl lg:text-6xl font-light leading-tight">
              World-Class Brands<br />
              <span className="gold-text italic">Curated for India</span>
            </h2>
          </div>
          <div className="max-w-sm">
            <p className="text-charcoal-500 text-sm leading-relaxed">
              We represent the world&apos;s finest gourmet food brands, selected for their exceptional quality, heritage and culinary credentials.
            </p>
            <Link
              href="/brands"
              className="inline-flex items-center gap-2 mt-4 text-gold-600 text-sm font-medium hover:gap-3 transition-all"
            >
              View all brands <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Brands grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {brands.map((brand, index) => (
            <Link
              key={brand.id}
              href={`/brands/${brand.id}`}
              className="brand-card group relative bg-white rounded-2xl overflow-hidden border border-gray-100"
            >
              {/* Image */}
              <div className="img-zoom-container aspect-[4/3] relative">
                <Image
                  src={brand.image}
                  alt={`${brand.name} - ${brand.category}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                  priority={index < 4}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                {/* Category badge */}
                <div className="absolute top-3 left-3">
                  <span className="bg-black/40 backdrop-blur-sm text-white/80 text-[0.6rem] tracking-widest uppercase px-2.5 py-1 rounded-full">
                    {brand.category}
                  </span>
                </div>

                {/* Brand name overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-display text-xl font-medium text-white leading-tight">
                    {brand.name}
                  </h3>
                  <p className="text-white/60 text-xs mt-1">{brand.origin} · Since {brand.founded}</p>
                </div>
              </div>

              {/* Bottom info */}
              <div className="p-4">
                <p className="text-charcoal-500 text-xs leading-relaxed line-clamp-2">
                  {brand.tagline}
                </p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-[0.65rem] text-charcoal-400">
                    {brand.products.length} products
                  </span>
                  <span className="text-gold-500 group-hover:text-gold-600 transition-colors">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
