'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronDown } from 'lucide-react'

const SLIDES = [
  {
    bg: 'https://images.unsplash.com/photo-1571167530149-c1105da4f2d4?w=1920&q=85',
    tag: 'Premium Olive Oils',
    label: 'From the Groves of Spain',
  },
  {
    bg: 'https://images.unsplash.com/photo-1637944029347-e501013c0c50?w=1920&q=85',
    tag: 'Authentic Truffles',
    label: 'From Umbria, Italy',
  },
  {
    bg: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=1920&q=85',
    tag: 'Asian Sauces',
    label: 'Crafted Since 1888',
  },
]

export default function HeroSection() {
  const [slide, setSlide] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setSlide((prev) => (prev + 1) % SLIDES.length)
        setVisible(true)
      }, 600)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const current = SLIDES[slide]

  return (
    <section className="relative h-screen min-h-[600px] flex items-end overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          backgroundImage: `url(${current.bg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: visible ? 1 : 0,
        }}
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />

      {/* Noise overlay */}
      <div className="absolute inset-0 noise-overlay pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-24 w-full">
        {/* Slide tag */}
        <div
          className="flex items-center gap-3 mb-6 transition-all duration-500"
          style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(10px)' }}
        >
          <div className="w-8 h-px bg-gold-400" />
          <span className="section-label">{current.tag}</span>
          <span className="text-white/40 text-xs tracking-wider">· {current.label}</span>
        </div>

        {/* Main headline */}
        <h1
          className="font-display font-light text-white leading-none mb-6 transition-all duration-700"
          style={{
            fontSize: 'clamp(2.5rem, 7vw, 6rem)',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
          }}
        >
          Global Gourmet Food<br />
          <em className="not-italic" style={{ color: '#c9a84c' }}>Brands Distributed</em>
          <br />
          Across India
        </h1>

        {/* Sub-headline */}
        <p
          className="text-white/65 font-sans font-light text-lg lg:text-xl max-w-xl mb-10 leading-relaxed transition-all duration-700 delay-100"
          style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)' }}
        >
          Supplying premium imported ingredients to hotels, restaurants and retailers since 1997.
        </p>

        {/* CTAs */}
        <div
          className="flex flex-wrap gap-4 transition-all duration-700 delay-200"
          style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(20px)' }}
        >
          <Link
            href="/brands"
            className="btn-gold text-white font-medium tracking-wider text-sm uppercase px-8 py-4 rounded-full flex items-center gap-2"
          >
            Explore Brands
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/contact"
            className="btn-outline-gold text-white font-medium tracking-wider text-sm uppercase px-8 py-4 rounded-full"
          >
            Partner With Us
          </Link>
        </div>

        {/* Stats strip */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg">
          {[
            { num: '27+', label: 'Years of Excellence' },
            { num: '8+', label: 'Global Brands' },
            { num: '500+', label: 'Clients Nationwide' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-3xl font-light text-white">
                {stat.num}
              </div>
              <div className="text-white/45 text-xs tracking-wide mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 right-8 flex gap-2 z-10">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setSlide(i)}
            className="transition-all duration-300"
            aria-label={`Slide ${i + 1}`}
          >
            <div
              className="h-0.5 rounded-full transition-all duration-300"
              style={{
                width: i === slide ? '24px' : '8px',
                background: i === slide ? '#c9a84c' : 'rgba(255,255,255,0.3)',
              }}
            />
          </button>
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-bounce">
        <ChevronDown className="w-5 h-5 text-white/40" />
      </div>
    </section>
  )
}
