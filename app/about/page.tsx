import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About MRK Foods | India\'s Leading Gourmet Food Importer Since 1997',
  description:
    'Learn about MRK Foods Private Limited — founded in Mumbai in 1997, India\'s most trusted importer and distributor of premium international gourmet food brands for hotels, restaurants and retailers.',
  alternates: { canonical: 'https://www.mrkfoods.com/about' },
}

const timeline = [
  { year: '1997', event: 'MRK Foods founded in Mumbai, beginning with a single international gourmet brand.' },
  { year: '2002', event: 'Expanded portfolio to include Lee Kum Kee — becoming one of the first authorized distributors in India.' },
  { year: '2007', event: 'Secured distribution rights for Figaro olive oil, entering the rapidly growing olive oil category.' },
  { year: '2012', event: 'Added Urbani Truffles and Felchlin Swiss chocolate — entering luxury and fine dining segments.' },
  { year: '2017', event: 'Expanded into Japanese ingredients with Kewpie and Morinaga partnerships.' },
  { year: '2020', event: 'Extended Italian portfolio with La Valle San Marzano DOP tomatoes and Forno Bonomi.' },
  { year: '2024', event: 'Now serving 500+ clients across India including Taj, Marriott, Hilton and Oberoi Hotels.' },
]

const values = [
  {
    title: 'Authenticity',
    desc: 'We source only directly from authorized brand principals. Every product is genuine, certified and FSSAI approved.',
  },
  {
    title: 'Excellence',
    desc: 'We represent only brands that meet the highest global culinary standards — the same brands trusted by Michelin-starred kitchens worldwide.',
  },
  {
    title: 'Partnership',
    desc: 'We see ourselves as long-term partners of our clients, not transactional suppliers. We invest in your success.',
  },
  {
    title: 'Expertise',
    desc: 'Our team has deep knowledge of gourmet food categories, culinary applications and the Indian hospitality industry.',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-0 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-16">
          <p className="section-label mb-5">Est. 1997 · Mumbai, India</p>
          <h1 className="font-display text-6xl lg:text-8xl font-light leading-none mb-8">
            India&apos;s Bridge<br />to the World&apos;s<br />
            <em className="not-italic gold-text">Finest Flavors</em>
          </h1>
          <p className="text-charcoal-500 text-base max-w-2xl leading-relaxed">
            For over 27 years, MRK Foods Private Limited has been the trusted conduit between the world&apos;s most prestigious food brands and India&apos;s most discerning hospitality businesses. Our story is one of passion for quality, relentless curation and deep partnership with the culinary professionals who depend on us.
          </p>
        </div>

        {/* Full-width image */}
        <div className="relative h-[50vh] min-h-[350px]">
          <Image
            src="https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=1920&q=80"
            alt="MRK Foods — Premium Gourmet Food Distributor India"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
        </div>
      </section>

      {/* Story section */}
      <section id="story" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            <div>
              <p className="section-label mb-5">Our Story</p>
              <h2 className="font-display text-5xl font-light leading-tight mb-8">
                27 Years of<br />
                <span className="gold-text italic">Gourmet Excellence</span>
              </h2>
              <div className="space-y-5 text-charcoal-600 text-base leading-relaxed">
                <p>
                  MRK Foods was founded in 1997 in Mumbai with a singular vision: to bring the world&apos;s finest gourmet food brands to the Indian professional kitchen — with the authenticity, consistency and service that India&apos;s top hospitality businesses deserve.
                </p>
                <p>
                  What began as a small import operation with a single brand has evolved into one of India&apos;s most respected and comprehensive premium food import companies — representing iconic brands from China, Spain, Switzerland, Italy, Japan and beyond.
                </p>
                <p>
                  Today, MRK Foods supplies premium imported ingredients to over 500 clients nationwide — from legendary luxury hotel chains like Taj Hotels, Marriott and Oberoi to innovative cloud kitchen operators, premium retail stores and cruise lines operating in Indian waters.
                </p>
                <p>
                  Our philosophy remains unchanged: source only the best, deliver consistently, and be a genuine partner to the culinary professionals who trust us to supply their kitchens.
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div className="relative pl-6 border-l-2 border-gold-200/40">
              <div className="absolute top-0 left-0 w-px h-full bg-gradient-to-b from-gold-400 to-transparent" />
              {timeline.map((item) => (
                <div key={item.year} className="relative mb-8 pl-8">
                  <div className="absolute -left-8 top-0 w-4 h-4 rounded-full border-2 border-gold-400 bg-white" />
                  <div className="absolute -left-[4.5rem] top-0 text-xs font-medium text-gold-500 w-12 text-right">
                    {item.year}
                  </div>
                  <p className="text-charcoal-600 text-sm leading-relaxed">{item.event}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="section-label mb-4">What Drives Us</p>
            <h2 className="font-display text-5xl font-light">
              Our <span className="gold-text italic">Core Values</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div key={v.title} className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-luxury transition-all">
                <div className="font-display text-5xl text-gold-400/20 font-bold mb-4 leading-none">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3 className="font-display text-2xl font-medium text-charcoal-900 mb-3">{v.title}</h3>
                <p className="text-charcoal-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-obsidian relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-grain opacity-40" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { num: '1997', label: 'Year Founded' },
              { num: '8+', label: 'Global Brands' },
              { num: '500+', label: 'Clients Nationwide' },
              { num: '10+', label: 'Cities Served' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-6xl lg:text-7xl font-light gold-text mb-2">
                  {stat.num}
                </div>
                <p className="text-white/45 text-sm tracking-wide">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display text-5xl font-light mb-6">
            Partner with India&apos;s<br />
            <span className="gold-text italic">Most Trusted Gourmet Importer</span>
          </h2>
          <p className="text-charcoal-500 text-sm mb-8 max-w-xl mx-auto leading-relaxed">
            Whether you are sourcing for a luxury hotel, an expanding restaurant group or a retail chain — MRK Foods has the brands, the expertise and the distribution network to serve you.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/contact" className="btn-gold text-white font-medium tracking-wider text-sm uppercase px-10 py-4 rounded-full inline-flex items-center gap-2">
              Get in Touch <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/brands" className="btn-outline-gold font-medium tracking-wider text-sm uppercase px-10 py-4 rounded-full">
              Explore Brands
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
