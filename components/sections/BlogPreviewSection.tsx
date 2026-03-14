import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Clock } from 'lucide-react'
import { blogPosts } from '@/lib/data'

export default function BlogPreviewSection() {
  const featured = blogPosts.filter((p) => p.featured).slice(0, 3)

  return (
    <section className="py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-6">
          <div>
            <p className="section-label mb-4">Gourmet Insights</p>
            <h2 className="font-display text-5xl lg:text-6xl font-light leading-tight">
              Chef Guides &<br />
              <span className="gold-text italic">Industry Insights</span>
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-gold-600 text-sm font-medium hover:gap-3 transition-all self-start lg:self-auto"
          >
            Read all articles <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {featured.map((post, i) => (
            <Link
              key={post.id}
              href={`/blog/${post.id}`}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-luxury transition-all duration-300"
            >
              {/* Image */}
              <div className="img-zoom-container relative aspect-[16/10]">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  priority={i === 0}
                />
                {/* Category */}
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur text-xs font-medium text-gold-700 px-3 py-1.5 rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-3 text-charcoal-400 text-xs mb-3">
                  <Clock className="w-3 h-3" />
                  {post.readTime}
                  <span>·</span>
                  <span>{new Date(post.date).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</span>
                </div>

                <h3 className="font-display text-xl font-medium text-charcoal-900 group-hover:text-gold-600 transition-colors leading-snug mb-2">
                  {post.title}
                </h3>

                <p className="text-charcoal-500 text-xs leading-relaxed line-clamp-2">
                  {post.excerpt}
                </p>

                <div className="flex items-center gap-2 mt-4 text-gold-500 text-xs font-medium">
                  Read article
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
