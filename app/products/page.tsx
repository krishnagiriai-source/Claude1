import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { productCategories } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Premium Gourmet Food Products | Olive Oil, Truffles, Sauces & More | MRK Foods',
  description:
    'Browse MRK Foods\' complete range of premium imported gourmet ingredients — olive oil, truffle products, Asian sauces, Japanese condiments, premium chocolate and Italian ingredients for professional kitchens.',
  alternates: { canonical: 'https://www.mrkfoods.com/products' },
}

export default function ProductsPage() {
  return (
    <>
      {/* Page hero */}
      <section className="pt-40 pb-16 bg-white relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-charcoal-400 text-xs mb-8">
            <Link href="/" className="hover:text-gold-600">Home</Link>
            <span>/</span>
            <span className="text-charcoal-700">Products</span>
          </nav>
          <p className="section-label mb-4">Product Categories</p>
          <h1 className="font-display text-6xl lg:text-7xl font-light leading-none mb-6">
            Premium Imported<br />
            <span className="gold-text italic">Gourmet Ingredients</span>
          </h1>
          <p className="text-charcoal-500 text-base max-w-xl leading-relaxed">
            Eight meticulously curated product categories representing the pinnacle of global culinary craft — sourced directly from the world&apos;s finest producers and delivered across India.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {productCategories.map((cat, i) => (
              <Link
                key={cat.id}
                href={`/products/${cat.id}`}
                className={`group brand-card rounded-3xl overflow-hidden border border-gray-100 bg-white ${
                  i === 0 ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className={`img-zoom-container relative ${i === 0 ? 'aspect-[16/9]' : 'aspect-[3/2]'}`}>
                  <Image
                    src={cat.image}
                    alt={`${cat.name} - premium imported gourmet ingredients India`}
                    fill
                    className="object-cover"
                    sizes={i === 0 ? '(max-width: 1024px) 100vw, 50vw' : '(max-width: 768px) 100vw, 25vw'}
                    priority={i < 2}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4">
                    <div className="w-10 h-10 rounded-xl bg-white/90 backdrop-blur flex items-center justify-center text-xl">
                      {cat.icon}
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h2 className={`font-display text-white font-medium leading-tight ${i === 0 ? 'text-3xl' : 'text-xl'}`}>
                      {cat.name}
                    </h2>
                    {i === 0 && (
                      <p className="text-white/60 text-sm mt-2 line-clamp-2">{cat.description}</p>
                    )}
                  </div>
                </div>
                <div className="p-5">
                  {i !== 0 && (
                    <p className="text-charcoal-400 text-xs leading-relaxed mb-3 line-clamp-2">{cat.description}</p>
                  )}
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1.5">
                      {cat.brands.map((b) => (
                        <span key={b} className="text-[0.6rem] bg-gold-50 text-gold-700 px-2.5 py-1 rounded-full font-medium">
                          {b}
                        </span>
                      ))}
                    </div>
                    <ArrowRight className="w-4 h-4 text-gold-500 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Search suggestion */}
          <div className="mt-12 rounded-2xl bg-obsidian p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl text-white font-light">
                Can&apos;t find what you&apos;re looking for?
              </h3>
              <p className="text-white/45 text-sm mt-1">
                Use our smart product search or contact our sales team directly.
              </p>
            </div>
            <div className="flex gap-3">
              <Link href="/search" className="btn-outline-gold text-sm px-6 py-3 rounded-full whitespace-nowrap">
                Search Products
              </Link>
              <Link href="/contact" className="btn-gold text-white text-sm px-6 py-3 rounded-full whitespace-nowrap">
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
