import type { Metadata } from 'next'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import ContactForm from '@/components/ui/ContactForm'

export const metadata: Metadata = {
  title: 'Contact MRK Foods | Gourmet Ingredient Supply Enquiries India',
  description:
    'Contact MRK Foods for gourmet food supply enquiries, distribution partnerships, bulk pricing and trade account setup. Serving hotels, restaurants and retailers across India since 1997.',
  alternates: { canonical: 'https://www.mrkfoods.com/contact' },
}

const contactInfo = [
  {
    icon: Phone,
    label: 'Sales & Orders',
    value: '022 6647 9999',
    href: 'tel:+912266479999',
    detail: '1800 889 3701 (Toll Free)',
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: 'customer.care@mrkfoods.in',
    href: 'mailto:customer.care@mrkfoods.in',
    detail: 'We respond within 24 hours',
  },
  {
    icon: MapPin,
    label: 'Headquarters',
    value: 'Mumbai, Maharashtra',
    href: '#',
    detail: 'India — Pan-India Distribution',
  },
  {
    icon: Clock,
    label: 'Business Hours',
    value: 'Mon–Sat, 10am–6pm',
    href: '#',
    detail: 'IST (Indian Standard Time)',
  },
]

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-20 bg-obsidian relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-grain opacity-40" />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <p className="section-label mb-5 text-gold-400">Get in Touch</p>
          <h1 className="font-display text-6xl lg:text-8xl font-light text-white leading-none">
            Let&apos;s Build<br />
            <em className="not-italic text-gold-400">Something Great</em>
          </h1>
          <p className="text-white/50 mt-6 text-base max-w-lg leading-relaxed">
            Whether you are enquiring about products, setting up a trade account or exploring a
            distribution partnership — our team is ready to assist.
          </p>
        </div>
      </section>

      {/* Contact cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
            {contactInfo.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="glass-card rounded-2xl p-6 group hover:shadow-gold transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-gold-50 flex items-center justify-center mb-4 group-hover:bg-gold-gradient transition-all">
                  <item.icon className="w-5 h-5 text-gold-600 group-hover:text-white transition-colors" />
                </div>
                <p className="text-xs text-charcoal-400 uppercase tracking-wider mb-1">{item.label}</p>
                <p className="font-display text-xl text-charcoal-900 group-hover:text-gold-600 transition-colors mb-1">
                  {item.value}
                </p>
                <p className="text-charcoal-400 text-xs">{item.detail}</p>
              </a>
            ))}
          </div>

          {/* Form + Info grid */}
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form — extracted into client component to avoid SSG timeout */}
            <div className="lg:col-span-3">
              <h2 className="font-display text-4xl font-light mb-8">
                Send Us a<br />
                <span className="gold-text italic">Message</span>
              </h2>
              <ContactForm />
            </div>

            {/* Right sidebar — stays server-rendered */}
            <div className="lg:col-span-2 space-y-6">
              <div className="rounded-2xl bg-cream p-7">
                <h3 className="font-display text-2xl font-light mb-5">
                  Why Partner<br />
                  <span className="gold-text">with MRK Foods?</span>
                </h3>
                <ul className="space-y-3.5">
                  {[
                    '27+ years of importing expertise',
                    'Authorized distributor for 8 global brands',
                    'FSSAI approved, authentic products',
                    'Pan-India cold-chain distribution',
                    'Dedicated account manager',
                    'Competitive trade pricing',
                    'Trusted by Taj, Marriott, Hilton & Oberoi',
                    'Sample service for qualifying buyers',
                  ].map((point) => (
                    <li key={point} className="flex items-center gap-3 text-sm text-charcoal-600">
                      <div className="w-4 h-4 rounded-full bg-gold-gradient flex-shrink-0 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-white rounded-full" />
                      </div>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-obsidian p-6">
                <p className="text-gold-400 text-xs tracking-[0.2em] uppercase mb-3">We Deliver To</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad',
                    'Chennai', 'Pune', 'Kolkata', 'Goa',
                    'Jaipur', 'Ahmedabad',
                  ].map((city) => (
                    <span
                      key={city}
                      className="text-white/50 text-xs border border-white/10 px-3 py-1.5 rounded-full"
                    >
                      {city}
                    </span>
                  ))}
                </div>
              </div>

              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                  __html: JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': 'LocalBusiness',
                    name: 'MRK Foods Private Limited',
                    telephone: '+91-22-1234-5678',
                    email: 'customer.care@mrkfoods.in',
                    address: {
                      '@type': 'PostalAddress',
                      addressLocality: 'Mumbai',
                      addressRegion: 'Maharashtra',
                      addressCountry: 'IN',
                    },
                    openingHours: 'Mo-Sa 09:00-18:00',
                    url: 'https://www.mrkfoods.com/contact',
                  }),
                }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
