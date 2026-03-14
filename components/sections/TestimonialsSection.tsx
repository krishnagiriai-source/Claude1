import Image from 'next/image'
import { Star } from 'lucide-react'
import { testimonials } from '@/lib/data'

export default function TestimonialsSection() {
  return (
    <section className="py-28 bg-obsidian relative overflow-hidden">
      {/* BG decoration */}
      <div className="absolute inset-0 bg-hero-grain opacity-50" />
      <div className="absolute top-0 left-1/4 w-80 h-80 rounded-full bg-gold-500/5 blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-gold-500/3 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <p className="section-label mb-4">Chef Voices</p>
          <h2 className="font-display text-5xl lg:text-6xl font-light text-white leading-tight">
            Trusted by India&apos;s<br />
            <em className="not-italic text-gold-400">Finest Culinary Minds</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((t) => (
            <div key={t.id} className="glass-card-dark rounded-2xl p-6 relative">
              {/* Gold quote mark */}
              <div className="font-display text-6xl font-light text-gold-500/20 leading-none mb-3 -mt-2">
                &ldquo;
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-gold-400 text-gold-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-white/70 text-sm leading-relaxed mb-6">
                {t.text}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={t.image}
                    alt={t.name}
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{t.name}</p>
                  <p className="text-white/40 text-xs">{t.title}, {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
