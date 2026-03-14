import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { industries, brands } from '@/lib/data'

interface Props { params: { industry: string } }

export async function generateStaticParams() {
  return industries.map((i) => ({ industry: i.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const ind = industries.find((i) => i.id === params.industry)
  if (!ind) return { title: 'Not Found' }
  return {
    title: ind.seoTitle,
    description: ind.seoKeywords.join(', '),
    alternates: { canonical: `https://www.mrkfoods.com/industries/${ind.id}` },
  }
}

export default function IndustryPage({ params }: Props) {
  const ind = industries.find((i) => i.id === params.industry)
  if (!ind) notFound()

  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-end overflow-hidden">
        <Image src={ind.image} alt={ind.name} fill className="object-cover" priority sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-16 w-full">
          <nav className="flex items-center gap-2 text-white/40 text-xs mb-6">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/industries" className="hover:text-white">Industries</Link>
            <span>/</span>
            <span className="text-white">{ind.name}</span>
          </nav>
          <span className="text-4xl mb-3 block">{ind.icon}</span>
          <h1 className="font-display text-6xl lg:text-7xl font-light text-white leading-none">{ind.name}</h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="font-display text-4xl font-light mb-6">
                Premium Supply for<br />
                <span className="gold-text italic">{ind.name}</span>
              </h2>
              <p className="text-charcoal-600 text-base leading-relaxed mb-8">{ind.description}</p>
              <div className="space-y-3">
                {ind.clients.map((c) => (
                  <div key={c} className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-gold-500 flex-shrink-0" />
                    <span className="text-charcoal-700 text-sm">{c}</span>
                  </div>
                ))}
              </div>
              <Link href="/contact" className="btn-gold text-white text-sm font-medium tracking-wider uppercase px-8 py-4 rounded-full inline-flex items-center gap-2 mt-8">
                Get in Touch <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Relevant brands */}
            <div>
              <h3 className="font-display text-2xl font-light mb-6">Popular Brands for {ind.name}</h3>
              <div className="space-y-4">
                {brands.slice(0, 4).map((brand) => (
                  <Link key={brand.id} href={`/brands/${brand.id}`}
                    className="brand-card group flex items-center gap-4 bg-cream rounded-xl p-4 border border-gray-100">
                    <div className="relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
                      <Image src={brand.image} alt={brand.name} fill className="object-cover" sizes="56px" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-charcoal-900 group-hover:text-gold-600 transition-colors">{brand.name}</h4>
                      <p className="text-charcoal-400 text-xs">{brand.tagline}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gold-400 flex-shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
