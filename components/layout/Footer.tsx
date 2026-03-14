import Link from 'next/link'
import { MapPin, Phone, Mail, Instagram, Linkedin, ArrowRight } from 'lucide-react'

const footerLinks = {
  'Brands': [
    { label: 'Lee Kum Kee', href: '/brands/lee-kum-kee' },
    { label: 'Figaro Olive Oil', href: '/brands/figaro' },
    { label: 'Urbani Truffles', href: '/brands/urbani' },
    { label: 'Felchlin Chocolate', href: '/brands/felchlin' },
    { label: 'Kewpie Japan', href: '/brands/kewpie' },
    { label: 'La Valle Italy', href: '/brands/la-valle' },
  ],
  'Products': [
    { label: 'Olive Oil', href: '/products/olive-oil' },
    { label: 'Truffle Products', href: '/products/truffles' },
    { label: 'Asian Sauces', href: '/products/asian-sauces' },
    { label: 'Japanese Condiments', href: '/products/japanese-condiments' },
    { label: 'Premium Chocolate', href: '/products/premium-chocolate' },
    { label: 'Italian Ingredients', href: '/products/italian-ingredients' },
  ],
  'Industries': [
    { label: 'Luxury Hotels', href: '/industries/hotels' },
    { label: 'Fine Dining', href: '/industries/restaurants' },
    { label: 'Cloud Kitchens', href: '/industries/cloud-kitchens' },
    { label: 'Retail Chains', href: '/industries/retail-chains' },
    { label: 'Airline Catering', href: '/industries/airline-catering' },
    { label: 'Cruise Ships', href: '/industries/cruise-ships' },
  ],
  'Company': [
    { label: 'About MRK Foods', href: '/about' },
    { label: 'Our Story', href: '/about#story' },
    { label: 'Blog & Insights', href: '/blog' },
    { label: 'Careers', href: '/careers' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'Partner With Us', href: '/contact#partner' },
  ],
}

const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata', 'Goa']

export default function Footer() {
  return (
    <footer className="bg-obsidian text-white relative overflow-hidden">
      {/* Gold accent line */}
      <div className="h-px bg-gold-gradient opacity-60" />

      {/* Newsletter / CTA banner */}
      <div className="border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="section-label mb-3">Stay Ahead of Flavor</p>
            <h3 className="font-display text-3xl lg:text-4xl font-light leading-tight">
              Gourmet Insights for<br />
              <span className="gold-text">Professional Kitchens</span>
            </h3>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Your professional email"
              className="flex-1 bg-white/5 border border-white/10 rounded-full px-5 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-gold-500/50"
            />
            <button className="btn-gold text-white text-sm font-medium tracking-wider uppercase px-7 py-3 rounded-full flex items-center gap-2 whitespace-nowrap">
              Subscribe <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <div className="mb-6">
              <span className="font-display text-2xl font-semibold text-white">MRK Foods</span>
              <p className="text-[0.6rem] tracking-[0.25em] uppercase text-gold-400 mt-0.5">
                Private Limited
              </p>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              India&apos;s leading importer and distributor of premium international gourmet food brands. Serving the finest hospitality businesses since 1997.
            </p>
            <div className="space-y-2.5">
              <a href="tel:+912266479999" className="flex items-center gap-3 text-white/50 hover:text-gold-400 transition-colors text-sm">
                <Phone className="w-3.5 h-3.5 text-gold-500 flex-shrink-0" />
                022 6647 9999
              </a>
              <a href="tel:18008893701" className="flex items-center gap-3 text-white/50 hover:text-gold-400 transition-colors text-sm">
                <Phone className="w-3.5 h-3.5 text-gold-500 flex-shrink-0" />
                1800 889 3701 (Toll Free)
              </a>
              <a href="mailto:customer.care@mrkfoods.in" className="flex items-center gap-3 text-white/50 hover:text-gold-400 transition-colors text-sm">
                <Mail className="w-3.5 h-3.5 text-gold-500 flex-shrink-0" />
                customer.care@mrkfoods.in
              </a>
              <div className="flex items-start gap-3 text-white/50 text-sm">
                <MapPin className="w-3.5 h-3.5 text-gold-500 flex-shrink-0 mt-0.5" />
                <span>Mumbai, Maharashtra, India</span>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <a href="https://instagram.com/mrkfoods" target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-gold-500/40 hover:text-gold-400 transition-all">
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a href="https://linkedin.com/company/mrk-foods" target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-gold-500/40 hover:text-gold-400 transition-all">
                <Linkedin className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="text-[0.65rem] font-medium tracking-[0.2em] uppercase text-gold-500 mb-5">
                {group}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white/45 hover:text-white text-sm transition-colors luxury-link"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Cities served */}
        <div className="mt-16 pt-8 border-t border-white/5">
          <p className="text-[0.6rem] tracking-[0.2em] uppercase text-gold-500/70 mb-4">
            Serving Across India
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {cities.map((city) => (
              <span key={city} className="text-white/30 text-xs">
                {city}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} MRK Foods Private Limited. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="text-white/30 hover:text-white/60 text-xs transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-white/30 hover:text-white/60 text-xs transition-colors">
              Terms of Service
            </Link>
            <Link href="/sitemap.xml" className="text-white/30 hover:text-white/60 text-xs transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-gold-500/3 blur-3xl pointer-events-none" />
    </footer>
  )
}
