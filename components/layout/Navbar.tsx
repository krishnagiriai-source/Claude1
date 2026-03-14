'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Search, ChevronDown } from 'lucide-react'

const navLinks = [
  { label: 'About', href: '/about' },
  {
    label: 'Brands',
    href: '/brands',
    children: [
      { label: 'Lee Kum Kee', href: '/brands/lee-kum-kee' },
      { label: 'Figaro', href: '/brands/figaro' },
      { label: 'Urbani Truffles', href: '/brands/urbani' },
      { label: 'Felchlin', href: '/brands/felchlin' },
      { label: 'Kewpie', href: '/brands/kewpie' },
      { label: 'Forno Bonomi', href: '/brands/forno-bonomi' },
      { label: 'Morinaga', href: '/brands/morinaga' },
      { label: 'La Valle', href: '/brands/la-valle' },
    ],
  },
  {
    label: 'Products',
    href: '/products',
    children: [
      { label: 'Olive Oil', href: '/products/olive-oil' },
      { label: 'Truffles', href: '/products/truffles' },
      { label: 'Asian Sauces', href: '/products/asian-sauces' },
      { label: 'Japanese Condiments', href: '/products/japanese-condiments' },
      { label: 'Premium Chocolate', href: '/products/premium-chocolate' },
      { label: 'Italian Ingredients', href: '/products/italian-ingredients' },
    ],
  },
  { label: 'Industries', href: '/industries' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setActiveDropdown(null)
  }, [pathname])

  const isHome = pathname === '/'

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || !isHome
          ? 'bg-white/95 backdrop-blur-md border-b border-gold-200/30 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <div className="flex flex-col">
              <span
                className="font-display text-2xl font-semibold tracking-wide leading-none"
                style={{
                  color: scrolled || !isHome ? '#0d0d0d' : 'white',
                  fontFamily: 'var(--font-cormorant)',
                }}
              >
                MRK Foods
              </span>
              <span
                className="text-[0.55rem] tracking-[0.25em] uppercase font-sans font-medium"
                style={{ color: '#c9a84c' }}
              >
                Premium Gourmet
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={link.href}
                  className={`flex items-center gap-1 px-4 py-2 text-[0.8rem] font-sans font-medium tracking-wide transition-colors ${
                    scrolled || !isHome
                      ? 'text-charcoal-700 hover:text-gold-500'
                      : 'text-white/90 hover:text-gold-300'
                  } ${pathname === link.href ? 'text-gold-500' : ''}`}
                >
                  {link.label}
                  {link.children && (
                    <ChevronDown className="w-3 h-3 opacity-60" />
                  )}
                </Link>

                {/* Dropdown */}
                {link.children && activeDropdown === link.label && (
                  <div className="absolute top-full left-0 pt-2 w-52">
                    <div className="glass-card rounded-xl py-2 shadow-luxury">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-5 py-2.5 text-sm text-charcoal-700 hover:text-gold-600 hover:bg-gold-50/60 transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA + Search */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/search"
              className={`p-2 rounded-full transition-colors ${
                scrolled || !isHome
                  ? 'text-charcoal-600 hover:text-gold-500'
                  : 'text-white/80 hover:text-gold-300'
              }`}
              aria-label="Search products"
            >
              <Search className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="btn-gold text-white text-[0.75rem] font-medium tracking-wider uppercase px-6 py-2.5 rounded-full"
            >
              Partner With Us
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className={`lg:hidden p-2 transition-colors ${
              scrolled || !isHome ? 'text-obsidian' : 'text-white'
            }`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gold-100">
          <div className="max-w-7xl mx-auto px-6 py-6 space-y-1">
            {navLinks.map((link) => (
              <div key={link.label}>
                <Link
                  href={link.href}
                  className="block py-3 text-charcoal-800 font-medium border-b border-gray-50"
                >
                  {link.label}
                </Link>
                {link.children && (
                  <div className="pl-4 py-1">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block py-2 text-sm text-charcoal-600 hover:text-gold-500"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4">
              <Link
                href="/contact"
                className="btn-gold block text-center text-white text-sm font-medium tracking-wider uppercase px-6 py-3 rounded-full"
              >
                Partner With Us
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
