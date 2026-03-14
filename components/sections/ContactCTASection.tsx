import Link from 'next/link'
import { ArrowRight, Phone, Mail } from 'lucide-react'

export default function ContactCTASection() {
  return (
    <section className="py-28 bg-white relative overflow-hidden">
      {/* Decorative element */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full bg-gold-50/40 rounded-l-[60px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <p className="section-label mb-5">Become a Partner</p>
            <h2 className="font-display text-5xl lg:text-6xl font-light leading-tight mb-6">
              Ready to Elevate<br />
              Your <span className="gold-text italic">Culinary Program?</span>
            </h2>
            <p className="text-charcoal-500 text-base leading-relaxed max-w-md mb-8">
              Whether you&apos;re a hotel purchasing manager, restaurant chef or retail buyer — MRK Foods offers premium imported ingredients, reliable supply and dedicated account support.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="btn-gold text-white font-medium tracking-wider text-sm uppercase px-8 py-4 rounded-full flex items-center gap-2"
              >
                Start a Conversation <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/brands"
                className="btn-outline-gold font-medium tracking-wider text-sm uppercase px-8 py-4 rounded-full"
              >
                Browse Brands
              </Link>
            </div>
          </div>

          {/* Right — contact cards */}
          <div className="space-y-4">
            <div className="glass-card rounded-2xl p-6 flex items-center gap-5">
              <div className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-charcoal-400 tracking-wider uppercase mb-1">Call Our Sales Team</p>
                <a href="tel:+912266479999" className="font-display text-2xl text-charcoal-900 hover:text-gold-600 transition-colors">
                  022 6647 9999
                </a>
                <p className="text-xs text-charcoal-400 mt-1">1800 889 3701 (Toll Free) · Mon–Sat, 10am–6pm IST</p>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 flex items-center gap-5">
              <div className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-charcoal-400 tracking-wider uppercase mb-1">Email Our Team</p>
                <a href="mailto:customer.care@mrkfoods.in" className="font-display text-2xl text-charcoal-900 hover:text-gold-600 transition-colors">
                  customer.care@mrkfoods.in
                </a>
                <p className="text-xs text-charcoal-400 mt-1">We respond within 24 hours</p>
              </div>
            </div>

            {/* Cities served strip */}
            <div className="rounded-2xl bg-obsidian p-6">
              <p className="text-xs text-gold-400 tracking-[0.2em] uppercase mb-3">Nationwide Distribution</p>
              <p className="text-white/50 text-sm leading-relaxed">
                Mumbai · Delhi · Bangalore · Hyderabad · Chennai · Pune · Kolkata · Goa · Jaipur · Ahmedabad
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
