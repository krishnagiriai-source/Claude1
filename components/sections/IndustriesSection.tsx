import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { industries } from '@/lib/data'

export default function IndustriesSection() {
  return (
    <section className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="section-label mb-4">Who We Serve</p>
          <h2 className="font-display text-5xl lg:text-6xl font-light leading-tight">
            Powering India&apos;s<br />
            <span className="gold-text italic">Finest Kitchens</span>
          </h2>
          <p className="text-charcoal-500 max-w-xl mx-auto mt-6 text-sm leading-relaxed">
            From 5-star hotel restaurants to cloud kitchens, cruise ships to airline catering — MRK Foods is trusted by India&apos;s most demanding culinary operations.
          </p>
        </div>

        {/* Industry grid — asymmetric layout */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {industries.map((industry, i) => (
            <Link
              key={industry.id}
              href={`/industries/${industry.id}`}
              className={`group relative rounded-2xl overflow-hidden ${
                i === 0 ? 'col-span-2 row-span-2 md:col-span-2' : ''
              }`}
            >
              <div className={`relative ${i === 0 ? 'aspect-square md:h-full min-h-[320px]' : 'aspect-[4/3]'}`}>
                <Image
                  src={industry.image}
                  alt={industry.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="text-2xl mb-2">{industry.icon}</div>
                  <h3 className={`font-display text-white font-medium leading-tight ${i === 0 ? 'text-2xl lg:text-3xl' : 'text-xl'}`}>
                    {industry.name}
                  </h3>
                  {i === 0 && (
                    <p className="text-white/60 text-xs mt-2 leading-relaxed line-clamp-2">
                      {industry.description}
                    </p>
                  )}
                  <div className="flex items-center gap-2 mt-3">
                    <span className="text-gold-400 text-xs font-medium">Learn more</span>
                    <ArrowRight className="w-3 h-3 text-gold-400 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Trust logos */}
        <div className="mt-20 pt-12 border-t border-gray-100">
          <p className="text-center section-label mb-8">Trusted by India&apos;s Finest</p>
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16">
            {['Taj Hotels', 'Marriott', 'Hilton', 'Oberoi', 'ITC Hotels', 'Leela Hotels'].map((brand) => (
              <span
                key={brand}
                className="font-display text-xl font-light text-charcoal-300 hover:text-charcoal-500 transition-colors cursor-default"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
