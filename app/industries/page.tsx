import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { industries } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Industries We Serve | Hotels, Restaurants, Cloud Kitchens & More | MRK Foods',
  description:
    'MRK Foods supplies premium imported gourmet ingredients to luxury hotels, fine dining restaurants, cloud kitchens, retail chains, cruise ships and airline catering across India.',
  alternates: { canonical: 'https://www.mrkfoods.com/industries' },
}

export default function IndustriesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-20 bg-obsidian relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-grain opacity-60" />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <p className="section-label mb-5 text-gold-400">Who We Serve</p>
          <h1 className="font-display text-6xl lg:text-8xl font-light text-white leading-none mb-6">
            Powering India&apos;s<br />
            <em className="not-italic text-gold-400">Finest Kitchens</em>
          </h1>
          <p className="text-white/55 text-base max-w-xl leading-relaxed">
            From 5-star ballrooms to cloud kitchen dark stores — MRK Foods is the preferred gourmet ingredient partner for India&apos;s most demanding culinary operations.
          </p>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-24">
          {industries.map((ind, i) => (
            <div
              key={ind.id}
              id={ind.id}
              className={`grid lg:grid-cols-2 gap-16 items-center ${
                i % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              {/* Image */}
              <div className={`relative aspect-[4/3] rounded-3xl overflow-hidden shadow-luxury ${
                i % 2 === 1 ? 'lg:col-start-2' : ''
              }`}>
                <Image
                  src={ind.image}
                  alt={`${ind.name} - MRK Foods gourmet ingredient supply India`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 to-transparent">
                  <span className="text-3xl">{ind.icon}</span>
                </div>
              </div>

              {/* Content */}
              <div className={i % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                <p className="section-label mb-4">{ind.seoKeywords[0]}</p>
                <h2 className="font-display text-5xl font-light leading-tight mb-6">
                  {ind.name}
                </h2>
                <p className="text-charcoal-600 text-base leading-relaxed mb-6">
                  {ind.description}
                </p>

                {/* Client list */}
                <div className="space-y-2 mb-8">
                  <p className="text-xs text-charcoal-400 uppercase tracking-wider mb-3">Trusted by</p>
                  {ind.clients.map((c) => (
                    <div key={c} className="flex items-center gap-3">
                      <CheckCircle2 className="w-4 h-4 text-gold-500 flex-shrink-0" />
                      <span className="text-charcoal-700 text-sm">{c}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href="/contact"
                  className="btn-gold text-white text-sm font-medium tracking-wider uppercase px-8 py-4 rounded-full inline-flex items-center gap-2"
                >
                  Enquire for {ind.name} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-cream">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display text-5xl font-light mb-6">
            Don&apos;t See Your Industry?<br />
            <span className="gold-text italic">Let&apos;s Talk</span>
          </h2>
          <p className="text-charcoal-500 text-sm mb-8">
            MRK Foods works with a wide variety of food businesses. If you need premium imported gourmet ingredients, we can supply you.
          </p>
          <Link
            href="/contact"
            className="btn-gold text-white font-medium tracking-wider text-sm uppercase px-10 py-4 rounded-full inline-flex items-center gap-2"
          >
            Get in Touch <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
