'use client'
import { useState, useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Search, Filter, X, ArrowRight } from 'lucide-react'
import { brands, productCategories } from '@/lib/data'

const CUISINES = ['All Cuisines', 'Italian', 'Japanese', 'Chinese / Asian', 'Mediterranean', 'French', 'Pan-Asian']
const CATEGORIES = ['All Categories', ...productCategories.map((c) => c.name)]
const BRAND_NAMES = ['All Brands', ...brands.map((b) => b.name)]

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [selectedCuisine, setSelectedCuisine] = useState('All Cuisines')
  const [selectedCategory, setSelectedCategory] = useState('All Categories')
  const [selectedBrand, setSelectedBrand] = useState('All Brands')

  const allProducts = useMemo(() => {
    const products: Array<{
      id: string
      name: string
      brand: string
      brandId: string
      category: string
      image: string
      type: 'product'
    }> = []

    brands.forEach((brand) => {
      brand.products.forEach((product) => {
        products.push({
          id: `${brand.id}-${product.toLowerCase().replace(/\s+/g, '-')}`,
          name: product,
          brand: brand.name,
          brandId: brand.id,
          category: brand.category,
          image: brand.image,
          type: 'product',
        })
      })
    })

    return products
  }, [])

  const filtered = useMemo(() => {
    return allProducts.filter((p) => {
      const matchesQuery =
        !query ||
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.brand.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())

      const matchesBrand = selectedBrand === 'All Brands' || p.brand === selectedBrand
      const matchesCategory = selectedCategory === 'All Categories' || p.category === selectedCategory

      return matchesQuery && matchesBrand && matchesCategory
    })
  }, [query, selectedBrand, selectedCategory, allProducts])

  const clearFilters = () => {
    setQuery('')
    setSelectedCuisine('All Cuisines')
    setSelectedCategory('All Categories')
    setSelectedBrand('All Brands')
  }

  const hasFilters = query || selectedCuisine !== 'All Cuisines' || selectedCategory !== 'All Categories' || selectedBrand !== 'All Brands'

  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-12 bg-obsidian relative">
        <div className="absolute inset-0 bg-hero-grain opacity-40" />
        <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10">
          <p className="section-label mb-4 text-gold-400">Product Search</p>
          <h1 className="font-display text-5xl font-light text-white mb-8 leading-tight">
            Find Any Gourmet<br />
            <em className="not-italic text-gold-400">Ingredient</em>
          </h1>

          {/* Search box */}
          <div className="relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-charcoal-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by product, brand, or ingredient…"
              className="w-full bg-white rounded-2xl pl-14 pr-6 py-5 text-base text-charcoal-800 placeholder-charcoal-400 focus:outline-none shadow-luxury"
            />
            {query && (
              <button onClick={() => setQuery('')} className="absolute right-5 top-1/2 -translate-y-1/2 text-charcoal-400 hover:text-charcoal-700">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Filters + Results */}
      <section className="py-12 bg-cream min-h-screen">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Filters row */}
          <div className="flex flex-wrap gap-3 mb-8 items-center">
            <div className="flex items-center gap-2 text-charcoal-500 text-sm">
              <Filter className="w-4 h-4" />
              Filter:
            </div>

            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="text-sm border border-gray-200 rounded-full px-4 py-2 bg-white focus:outline-none focus:border-gold-400/60"
            >
              {BRAND_NAMES.map((b) => <option key={b}>{b}</option>)}
            </select>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="text-sm border border-gray-200 rounded-full px-4 py-2 bg-white focus:outline-none focus:border-gold-400/60"
            >
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>

            <select
              value={selectedCuisine}
              onChange={(e) => setSelectedCuisine(e.target.value)}
              className="text-sm border border-gray-200 rounded-full px-4 py-2 bg-white focus:outline-none focus:border-gold-400/60"
            >
              {CUISINES.map((c) => <option key={c}>{c}</option>)}
            </select>

            {hasFilters && (
              <button onClick={clearFilters} className="flex items-center gap-1.5 text-sm text-gold-600 hover:text-gold-700">
                <X className="w-3.5 h-3.5" /> Clear all
              </button>
            )}

            <span className="ml-auto text-charcoal-400 text-sm">{filtered.length} results</span>
          </div>

          {/* Results grid */}
          {filtered.length > 0 ? (
            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filtered.map((item) => (
                <Link
                  key={item.id}
                  href={`/brands/${item.brandId}`}
                  className="brand-card group bg-white rounded-2xl overflow-hidden border border-gray-100"
                >
                  <div className="relative aspect-[3/2] img-zoom-container">
                    <Image
                      src={item.image}
                      alt={`${item.name} from ${item.brand}`}
                      fill
                      className="object-cover"
                      sizes="25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <p className="text-white/60 text-[0.6rem] uppercase tracking-wider">{item.brand}</p>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-display text-lg font-medium text-charcoal-900 group-hover:text-gold-600 transition-colors leading-tight mb-1">
                      {item.name}
                    </h3>
                    <p className="text-charcoal-400 text-xs mb-3">{item.category}</p>
                    <div className="flex items-center gap-2 text-gold-500 text-xs">
                      View brand <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="font-display text-3xl font-light text-charcoal-700 mb-3">No results found</h3>
              <p className="text-charcoal-400 text-sm mb-8">Try a different search term or contact our sales team directly.</p>
              <div className="flex gap-3 justify-center">
                <button onClick={clearFilters} className="btn-outline-gold text-sm px-6 py-3 rounded-full">
                  Clear Filters
                </button>
                <Link href="/contact" className="btn-gold text-white text-sm px-6 py-3 rounded-full">
                  Contact Sales
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
