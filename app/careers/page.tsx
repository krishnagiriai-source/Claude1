import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, MapPin, Clock, Briefcase } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Careers at MRK Foods | Join India\'s Premium Gourmet Food Distributor',
  description:
    'Explore career opportunities at MRK Foods Private Limited — India\'s leading premium gourmet food importer. Join our growing team in sales, marketing, logistics and operations.',
  alternates: { canonical: 'https://www.mrkfoods.com/careers' },
}

const openings = [
  {
    title: 'Senior Sales Executive — HoReCa',
    location: 'Mumbai / Delhi',
    type: 'Full-time',
    department: 'Sales',
    desc: 'Drive B2B sales of premium gourmet food brands to hotels, restaurants and cloud kitchens across Maharashtra or Delhi NCR. Minimum 3 years HoReCa sales experience required.',
  },
  {
    title: 'Brand Manager — International Brands',
    location: 'Mumbai',
    type: 'Full-time',
    department: 'Marketing',
    desc: 'Manage brand development, trade marketing and digital campaigns for our portfolio of international gourmet food brands in India.',
  },
  {
    title: 'Key Account Manager — Modern Trade',
    location: 'Mumbai',
    type: 'Full-time',
    department: 'Sales',
    desc: 'Manage relationships with premium retail chains, specialty food stores and e-commerce partners. Experience with modern trade retail preferred.',
  },
  {
    title: 'Supply Chain & Logistics Coordinator',
    location: 'Mumbai',
    type: 'Full-time',
    department: 'Operations',
    desc: 'Coordinate import logistics, cold-chain compliance, customs clearance and pan-India distribution for premium food products.',
  },
]

export default function CareersPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-20 bg-obsidian relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-grain opacity-40" />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-cream to-transparent" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <p className="section-label mb-5 text-gold-400">Join Our Team</p>
          <h1 className="font-display text-6xl lg:text-8xl font-light text-white leading-none">
            Build a Career<br />
            <em className="not-italic text-gold-400">in Gourmet Food</em>
          </h1>
          <p className="text-white/55 mt-6 text-base max-w-xl leading-relaxed">
            Join India&apos;s most respected gourmet food import company and work with the world&apos;s finest culinary brands. We offer a dynamic, passionate environment for ambitious professionals.
          </p>
        </div>
      </section>

      {/* Why work with us */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: '🌍', title: 'Global Brands', desc: 'Work with iconic international food brands trusted by the world\'s finest kitchens.' },
              { icon: '📈', title: 'Growth Opportunity', desc: 'A growing company in a premium market segment — with real scope for advancement.' },
              { icon: '🍽️', title: 'Passionate Culture', desc: 'A team that genuinely loves food, quality and the hospitality industry.' },
            ].map((perk) => (
              <div key={perk.title} className="bg-white rounded-2xl p-8 border border-gray-100">
                <div className="text-4xl mb-4">{perk.icon}</div>
                <h3 className="font-display text-2xl font-medium mb-3">{perk.title}</h3>
                <p className="text-charcoal-500 text-sm leading-relaxed">{perk.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open roles */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="font-display text-4xl font-light mb-10">
            Open <span className="gold-text italic">Positions</span>
          </h2>

          <div className="space-y-4">
            {openings.map((role) => (
              <div key={role.title}
                className="rounded-2xl border border-gray-100 p-6 hover:border-gold-200/60 hover:shadow-luxury transition-all group">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap gap-2 mb-2">
                      <span className="text-[0.6rem] bg-gold-50 text-gold-700 px-3 py-1 rounded-full font-medium uppercase tracking-wider">
                        {role.department}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-medium group-hover:text-gold-600 transition-colors mb-2">
                      {role.title}
                    </h3>
                    <div className="flex flex-wrap gap-4 text-charcoal-400 text-xs">
                      <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{role.location}</span>
                      <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{role.type}</span>
                      <span className="flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5" />{role.department}</span>
                    </div>
                  </div>
                  <Link
                    href={`/contact?subject=${encodeURIComponent(role.title)}`}
                    className="flex-shrink-0 btn-outline-gold text-sm px-6 py-3 rounded-full flex items-center gap-2 whitespace-nowrap"
                  >
                    Apply Now <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <p className="text-charcoal-500 text-sm leading-relaxed mt-4 pt-4 border-t border-gray-50">
                  {role.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Speculative applications */}
          <div className="mt-10 rounded-2xl bg-obsidian p-8 text-center">
            <h3 className="font-display text-2xl text-white font-light mb-3">
              Don&apos;t see your role? Send us your resume.
            </h3>
            <p className="text-white/45 text-sm mb-6">
              We are always looking for talented people with a passion for gourmet food and the hospitality industry.
            </p>
            <a
              href="mailto:careers@mrkfoods.in"
              className="btn-gold text-white text-sm font-medium px-8 py-3.5 rounded-full inline-flex items-center gap-2"
            >
              Email careers@mrkfoods.in <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
