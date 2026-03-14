import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Clock, Tag } from 'lucide-react'
import { blogPosts } from '@/lib/data'
import BlogFilters from '@/components/ui/BlogFilters'

export const metadata: Metadata = {
  title: 'Gourmet Insights Blog | Chef Guides, Ingredient Education & Industry Trends | MRK Foods',
  description:
    'Expert guides on imported gourmet ingredients — olive oil selection, truffle education, Asian sauce guides, Italian ingredients and restaurant industry insights from MRK Foods.',
  alternates: { canonical: 'https://www.mrkfoods.com/blog' },
}

export default function BlogPage() {
  const featured = blogPosts[0]
  const rest = blogPosts.slice(1)

  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="section-label mb-4">Gourmet Insights</p>
          <h1 className="font-display text-6xl lg:text-7xl font-light leading-none mb-6">
            Chef Guides &<br />
            <span className="gold-text italic">Industry Knowledge</span>
          </h1>
          <p className="text-charcoal-500 text-base max-w-xl leading-relaxed">
            In-depth guides on premium imported ingredients, culinary trends and sourcing insights — written for professional chefs, F&amp;B managers and hospitality buyers.
          </p>
        </div>
      </section>

      {/* Category filters — client component */}
      <section className="pb-8 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <BlogFilters />
        </div>
      </section>

      {/* Featured post */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Link
            href={`/blog/${featured.id}`}
            className="group grid lg:grid-cols-2 gap-10 items-center bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-luxury transition-all duration-500"
          >
            <div className="img-zoom-container relative aspect-[16/10] lg:aspect-auto lg:h-full min-h-[300px]">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              <div className="absolute top-5 left-5">
                <span className="bg-gold-gradient text-white text-xs font-medium px-4 py-1.5 rounded-full">
                  Featured
                </span>
              </div>
            </div>
            <div className="p-8 lg:p-10">
              <div className="flex items-center gap-3 text-charcoal-400 text-xs mb-4">
                <span className="bg-gold-50 text-gold-700 px-3 py-1 rounded-full">{featured.category}</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{featured.readTime}</span>
              </div>
              <h2 className="font-display text-4xl font-medium text-charcoal-900 group-hover:text-gold-600 transition-colors leading-tight mb-4">
                {featured.title}
              </h2>
              <p className="text-charcoal-500 text-sm leading-relaxed mb-6">{featured.excerpt}</p>
              <div className="flex items-center gap-2 text-gold-500 text-sm font-medium">
                Read article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* All posts */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.id}`}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-luxury transition-all duration-300"
              >
                <div className="img-zoom-container relative aspect-[16/10]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur text-xs font-medium text-gold-700 px-3 py-1.5 rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 text-charcoal-400 text-xs mb-3">
                    <Clock className="w-3 h-3" />{post.readTime}
                    <span>·</span>
                    <span>{new Date(post.date).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</span>
                  </div>
                  <h3 className="font-display text-xl font-medium text-charcoal-900 group-hover:text-gold-600 transition-colors leading-snug mb-2">
                    {post.title}
                  </h3>
                  <p className="text-charcoal-500 text-xs leading-relaxed line-clamp-2 mb-4">{post.excerpt}</p>
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-gray-50">
                    {post.tags.map((tag) => (
                      <span key={tag} className="flex items-center gap-1 text-[0.6rem] text-charcoal-400 bg-gray-50 px-2.5 py-1 rounded-full">
                        <Tag className="w-2.5 h-2.5" />{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="py-20 bg-obsidian relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-grain opacity-40" />
        <div className="max-w-2xl mx-auto px-6 text-center relative z-10">
          <h2 className="font-display text-4xl text-white font-light mb-4">
            Get Gourmet Insights<br />
            <span className="text-gold-400 italic">in Your Inbox</span>
          </h2>
          <p className="text-white/50 text-sm mb-8">
            Chef guides, new brand announcements and ingredient education — delivered monthly.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Professional email"
              className="flex-1 bg-white/5 border border-white/10 rounded-full px-5 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-gold-500/40"
            />
            <button className="btn-gold text-white text-sm font-medium tracking-wider uppercase px-7 py-3 rounded-full whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </>
  )
}
