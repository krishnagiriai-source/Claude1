import { Award, Globe, Users, Truck } from 'lucide-react'

const pillars = [
  {
    icon: Globe,
    title: 'Global Sourcing',
    desc: 'Direct partnerships with brand principals across Asia, Europe and beyond.',
  },
  {
    icon: Award,
    title: 'Quality Assurance',
    desc: 'Every product is FSSAI approved, authentically imported and cold-chain compliant.',
  },
  {
    icon: Users,
    title: 'Trusted by Legends',
    desc: 'Preferred supplier to Taj, Marriott, Hilton, Oberoi and 500+ culinary businesses.',
  },
  {
    icon: Truck,
    title: 'Pan-India Delivery',
    desc: 'Reliable, temperature-controlled distribution across all major Indian cities.',
  },
]

export default function CompanyIntroSection() {
  return (
    <section className="py-28 bg-white relative overflow-hidden">
      {/* Thin gold accent line left */}
      <div className="absolute left-0 top-1/4 w-1 h-48 bg-gold-gradient rounded-r-full opacity-60" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left — text */}
          <div>
            <p className="section-label mb-5">Est. 1997 · Mumbai, India</p>
            <h2 className="font-display text-5xl lg:text-6xl font-light leading-[1.08] mb-8">
              India&apos;s Most Trusted<br />
              <span className="gold-text italic">Gourmet Food Importer</span>
            </h2>
            <p className="text-charcoal-500 text-base leading-relaxed mb-5 speakable">
              For over 27 years, MRK Foods Private Limited has been the bridge between the world&apos;s finest gourmet food brands and India&apos;s most discerning hospitality businesses.
            </p>
            <p className="text-charcoal-400 text-sm leading-relaxed">
              Founded in 1997 in Mumbai, we have grown into one of India&apos;s most respected importers and distributors of premium international food ingredients — supplying iconic brands to luxury hotels, Michelin-inspired restaurants, cloud kitchens, cruise lines and leading retailers nationwide.
            </p>

            {/* Ornamental divider */}
            <div className="ornament-divider my-8 max-w-xs">
              <span className="text-gold-400 text-lg">✦</span>
            </div>

            {/* Brands marquee */}
            <div className="overflow-hidden">
              <div className="flex gap-6 flex-wrap">
                {['Lee Kum Kee', 'Figaro', 'Urbani', 'Felchlin', 'Kewpie', 'La Valle', 'Forno Bonomi', 'Morinaga'].map((b) => (
                  <span key={b} className="font-display text-xl text-charcoal-300 font-light">
                    {b}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right — pillars grid */}
          <div className="grid grid-cols-2 gap-4">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="glass-card rounded-2xl p-6 group hover:shadow-gold transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-gold-50 flex items-center justify-center mb-4 group-hover:bg-gold-gradient transition-all duration-300">
                  <p.icon className="w-5 h-5 text-gold-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-display text-lg font-medium text-charcoal-900 mb-2">
                  {p.title}
                </h3>
                <p className="text-charcoal-400 text-xs leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
