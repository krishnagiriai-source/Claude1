import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { productCategories, brands } from '@/lib/data'

interface Props { params: { category: string } }

export async function generateStaticParams() {
  return productCategories.map((c) => ({ category: c.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cat = productCategories.find((c) => c.id === params.category)
  if (!cat) return { title: 'Not Found' }
  return {
    title: cat.seoTitle,
    description: cat.keywords.join(', '),
    alternates: { canonical: `https://www.mrkfoods.com/products/${cat.id}` },
  }
}

export default function ProductCategoryPage({ params }: Props) {
  const cat = productCategories.find((c) => c.id === params.category)
  if (!cat) notFound()

  const relatedBrands = brands.filter((b) => cat.brands.includes(b.name))

  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-20 overflow-hidden bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-charcoal-400 text-xs mb-8">
            <Link href="/" className="hover:text-gold-600">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-gold-600">Products</Link>
            <span>/</span>
            <span className="text-charcoal-700">{cat.name}</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="text-4xl mb-4">{cat.icon}</div>
              <p className="section-label mb-4">{cat.brands.join(' · ')}</p>
              <h1 className="font-display text-6xl lg:text-7xl font-light leading-none mb-6">
                {cat.name}
              </h1>
              <p className="text-charcoal-500 text-base leading-relaxed mb-8">{cat.description}</p>
              <Link
                href="/contact"
                className="btn-gold text-white font-medium tracking-wider text-sm uppercase px-8 py-4 rounded-full inline-flex items-center gap-2"
              >
                Request Pricing <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="relative aspect-square rounded-3xl overflow-hidden shadow-luxury">
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Related brands */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-display text-4xl font-light mb-10">
            Brands in This Category
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {relatedBrands.map((brand) => (
              <Link
                key={brand.id}
                href={`/brands/${brand.id}`}
                className="brand-card group bg-white border border-gray-100 rounded-2xl overflow-hidden flex"
              >
                <div className="relative w-40 flex-shrink-0">
                  <Image src={brand.image} alt={brand.name} fill className="object-cover" sizes="160px" />
                </div>
                <div className="p-6 flex-1">
                  <h3 className="font-display text-2xl font-medium group-hover:text-gold-600 transition-colors mb-1">
                    {brand.name}
                  </h3>
                  <p className="text-charcoal-400 text-xs mb-3">{brand.origin} · Est. {brand.founded}</p>
                  <p className="text-charcoal-500 text-sm leading-relaxed line-clamp-2">{brand.tagline}</p>
                  <div className="flex items-center gap-2 mt-4 text-gold-500 text-xs">
                    View brand <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SEO content section */}
      <section className="py-16 bg-cream">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <h2 className="font-display text-3xl font-light mb-6">
            Sourcing {cat.name} in India
          </h2>
          <div className="prose prose-charcoal text-sm leading-relaxed text-charcoal-600 space-y-4">
            <p>
              MRK Foods is India&apos;s trusted source for premium imported {cat.name.toLowerCase()}, 
              supplying professional kitchens, luxury hotels and retail chains across the country. 
              Our {cat.name.toLowerCase()} range is sourced directly from world-renowned brands, 
              ensuring authenticity, quality and consistent supply.
            </p>
            <p>
              Whether you are a purchasing manager at a 5-star hotel, an executive chef at a fine 
              dining restaurant or a buyer for a specialty food retailer — MRK Foods provides the 
              premium {cat.name.toLowerCase()} your business demands, backed by 27 years of 
              importing expertise and dedicated account support.
            </p>
            <p>
              Contact our sales team to discuss pricing, minimum order quantities, lead times and 
              how to establish a reliable supply of {cat.name.toLowerCase()} for your operation.
            </p>
          </div>
          <div className="mt-8 flex gap-4">
            <Link href="/contact" className="btn-gold text-white text-sm px-6 py-3 rounded-full">
              Get a Quote
            </Link>
            <Link href="/brands" className="btn-outline-gold text-sm px-6 py-3 rounded-full">
              Browse All Brands
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
