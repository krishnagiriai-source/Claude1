import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { productCategories } from '@/lib/data'

export default function ProductCategoriesSection() {
  return (
    <section className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-6">
          <div>
            <p className="section-label mb-4">What We Distribute</p>
            <h2 className="font-display text-5xl lg:text-6xl font-light leading-tight">
              Premium Ingredient<br />
              <span className="gold-text italic">Categories</span>
            </h2>
          </div>
          <p className="text-charcoal-400 text-sm max-w-sm leading-relaxed">
            Eight curated product categories sourced from the world&apos;s finest culinary origins — each representing the pinnacle of its category.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {productCategories.map((cat) => (
            <Link
              key={cat.id}
              href={`/products/${cat.id}`}
              className="group flex flex-col rounded-2xl overflow-hidden border border-gray-100 hover:border-gold-200/60 hover:shadow-luxury transition-all duration-300"
            >
              {/* Image */}
              <div className="relative aspect-[3/2] overflow-hidden bg-gray-50">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                {/* Emoji icon */}
                <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur flex items-center justify-center text-lg shadow-sm">
                  {cat.icon}
                </div>
              </div>

              {/* Info */}
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-display text-lg font-medium text-charcoal-900 group-hover:text-gold-600 transition-colors mb-1">
                  {cat.name}
                </h3>
                <p className="text-charcoal-400 text-xs leading-relaxed line-clamp-2 flex-1">
                  {cat.description}
                </p>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50">
                  <div className="flex flex-wrap gap-1">
                    {cat.brands.slice(0, 2).map((b) => (
                      <span key={b} className="text-[0.6rem] bg-gold-50 text-gold-700 px-2 py-0.5 rounded-full">
                        {b}
                      </span>
                    ))}
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-gold-500 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
