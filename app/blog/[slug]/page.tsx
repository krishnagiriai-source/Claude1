import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Clock, Calendar, Tag, ArrowLeft } from 'lucide-react'
import { blogPosts } from '@/lib/data'

interface Props { params: { slug: string } }

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = blogPosts.find((p) => p.id === params.slug)
  if (!post) return { title: 'Post Not Found' }
  return {
    title: post.seoTitle,
    description: post.seoDescription,
    keywords: post.keywords,
    alternates: { canonical: `https://www.mrkfoods.com/blog/${post.id}` },
    openGraph: {
      title: post.seoTitle,
      description: post.seoDescription,
      url: `https://www.mrkfoods.com/blog/${post.id}`,
      type: 'article',
      images: [{ url: post.image, width: 1200, height: 630, alt: post.title }],
      publishedTime: post.date,
    },
  }
}

// Generate rich blog content dynamically
function generateContent(post: (typeof blogPosts)[0]) {
  const contentMap: Record<string, string> = {
    'best-olive-oil-brands-restaurants-india': `
## Why Olive Oil Choice Matters in a Professional Kitchen

The olive oil you choose is not a minor pantry decision — it defines the flavor profile of your Mediterranean dishes, your salad dressings, your finishing touches. In India's growing fine-dining scene, chefs are increasingly discerning about imported olive oil quality.

Here is a breakdown of what makes a premium imported olive oil and which brands stand apart.

### 1. Extra Virgin Olive Oil — The Gold Standard

Extra virgin olive oil (EVOO) is the highest grade of olive oil, cold-pressed without heat or chemicals. In a professional kitchen, EVOO should be reserved for:
- Salad dressings and vinaigrettes
- Finishing a pasta dish or risotto
- Drizzling on fresh burrata or caprese
- Low-to-medium heat sautéing

**Figaro Extra Virgin** from Spain is among the most trusted EVOO options available in India — with a beautifully balanced peppery finish, golden color and consistent quality across batches.

### 2. Pure Olive Oil — The Workhorse

Pure olive oil (a blend of refined and virgin olive oil) has a higher smoke point and neutral flavor — ideal for frying, roasting and high-heat cooking. It is the most practical everyday oil for a professional kitchen that cooks volume.

### 3. Pomace Olive Oil — The Economical Choice

Pomace olive oil, extracted from the olive pulp after pressing, has the highest smoke point and most economical price point. It is widely used in large-scale restaurant operations for frying and grilling.

### Buying Olive Oil in Bulk for Restaurants

If you run a restaurant, cloud kitchen or hotel, buying olive oil in catering-size containers (typically 3L, 5L or 18L tins) dramatically reduces your cost per litre. MRK Foods supplies Figaro in various formats suited to professional kitchen volumes.

### Storage Tips for Restaurants

- Store olive oil away from heat and direct light
- Stainless steel tins preserve quality better than clear plastic or glass
- EVOO should ideally be used within 12 months of pressing date
- Never store olive oil near fryers — heat accelerates oxidation

Contact MRK Foods to discuss Figaro olive oil supply for your restaurant or hotel kitchen.
    `,
    'what-is-truffle-oil-guide': `
## What Are Truffles? A Brief Introduction

Truffles are rare, subterranean fungi that grow symbiotically with the roots of certain trees in specific European regions — most notably Périgord in France and Umbria in Italy. Prized for centuries by the finest European kitchens, they are considered one of the world's most luxurious food ingredients.

### The Two Main Types

**Black Truffle (Tuber melanosporum):** Also called Périgord truffle, the black truffle has an earthy, chocolatey, musky aroma. It is typically used cooked or gently warmed. Black truffle season peaks from December to March.

**White Truffle (Tuber magnatum):** The Tartufo Bianco from Alba, Italy is arguably the world's most expensive food ingredient. It has an intensely garlicky, earthy, sensory aroma. White truffles must only be used raw — shaved fresh over risotto, pasta or eggs. Season: October to December.

### What Is Truffle Oil?

Truffle oil is produced by infusing high-quality olive oil with truffle essence. It is the most accessible way for restaurants to incorporate truffle flavor year-round. Important note: most commercially available truffle oils are infused with a synthetic aromatic compound (2,4-dithiapentane) that mimics truffle aroma.

**Urbani Truffles** produces truffle oils infused with real truffle pieces — their products are among the most authentic available to professional chefs in India.

### Truffle Products Available in India (via MRK Foods)

- **Black Truffle Oil** — drizzle on pasta, risotto, pizza, eggs
- **White Truffle Oil** — best on scrambled eggs, fresh pasta, carpaccio
- **Truffle Paste** — stir into sauces, spread on bruschetta, finish pastas
- **Truffle Salt** — use as a finishing salt on steaks, fries, popcorn
- **Truffle Honey** — spectacular on cheese boards or drizzled on pizza
- **Whole Summer Truffle** — for professional kitchen shaving applications

### How Chefs Use Truffle Products

The golden rule: **use truffle as a finishing element, not a cooking ingredient.** The aromatic compounds in truffle oil and fresh truffle are highly volatile and destroyed by heat. Always add truffle oil after cooking, just before serving.

MRK Foods distributes the complete Urbani Truffles range across India.
    `,
  }

  return contentMap[post.id] || `
## ${post.title}

${post.excerpt}

### Introduction

This is a comprehensive guide to ${post.tags[0].toLowerCase()} for professional chefs and food industry buyers in India. MRK Foods has been supplying premium imported gourmet ingredients since 1997 and has deep expertise in this area.

### Key Considerations

When sourcing premium ${post.tags[0].toLowerCase()} for professional use, quality, authenticity and consistent supply are paramount. The global brands distributed by MRK Foods are chosen specifically for their exceptional quality credentials and global chef trust.

### Working with MRK Foods

MRK Foods supplies premium imported gourmet ingredients to hotels, restaurants, cloud kitchens, retail chains and catering companies across India. Our sales team can help you identify the right products for your specific culinary application.

Contact us at customer.care@mrkfoods.in or call 022 6647 9999 for product availability and pricing.
  `
}

export default function BlogPostPage({ params }: Props) {
  const post = blogPosts.find((p) => p.id === params.slug)
  if (!post) notFound()

  const related = blogPosts.filter((p) => p.id !== post.id && p.tags.some((t) => post.tags.includes(t))).slice(0, 3)
  const content = generateContent(post)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.seoDescription,
    image: post.image,
    datePublished: post.date,
    dateModified: post.date,
    author: { '@type': 'Organization', name: 'MRK Foods Editorial' },
    publisher: {
      '@type': 'Organization',
      name: 'MRK Foods Private Limited',
      logo: { '@type': 'ImageObject', url: 'https://www.mrkfoods.com/logo.png' },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `https://www.mrkfoods.com/blog/${post.id}` },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="relative pt-32 pb-0 overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 pb-8">
          <Link href="/blog" className="inline-flex items-center gap-2 text-charcoal-400 text-sm hover:text-gold-600 mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
          <div className="flex items-center gap-3 mb-5">
            <span className="bg-gold-50 text-gold-700 text-xs font-medium px-4 py-1.5 rounded-full">{post.category}</span>
            <div className="flex items-center gap-1 text-charcoal-400 text-xs"><Clock className="w-3 h-3" />{post.readTime}</div>
            <div className="flex items-center gap-1 text-charcoal-400 text-xs">
              <Calendar className="w-3 h-3" />
              {new Date(post.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
            </div>
          </div>
          <h1 className="font-display text-5xl lg:text-6xl font-medium leading-tight mb-6">
            {post.title}
          </h1>
          <p className="text-charcoal-500 text-lg leading-relaxed mb-8">{post.excerpt}</p>
          <div className="flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <span key={tag} className="flex items-center gap-1 text-xs text-charcoal-400 bg-gray-50 border border-gray-100 px-3 py-1.5 rounded-full">
                <Tag className="w-2.5 h-2.5" />{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Hero image */}
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <div className="relative aspect-[16/7] rounded-3xl overflow-hidden shadow-luxury">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1280px) 100vw, 80vw"
            />
          </div>
        </div>
      </section>

      {/* Content */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <div
            className="prose prose-lg max-w-none
              prose-headings:font-display prose-headings:font-light prose-headings:text-charcoal-900
              prose-h2:text-3xl prose-h2:mt-10 prose-h2:mb-4
              prose-h3:text-xl prose-h3:mt-6 prose-h3:mb-3
              prose-p:text-charcoal-600 prose-p:leading-relaxed prose-p:text-base
              prose-li:text-charcoal-600 prose-li:text-sm
              prose-strong:text-charcoal-900 prose-strong:font-medium
              prose-a:text-gold-600 prose-a:no-underline hover:prose-a:underline"
            dangerouslySetInnerHTML={{
              __html: content
                .trim()
                .replace(/^## (.+)$/gm, '<h2>$1</h2>')
                .replace(/^### (.+)$/gm, '<h3>$1</h3>')
                .replace(/^\*\*(.+)\*\*(.*)$/gm, '<strong>$1</strong>$2')
                .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                .replace(/^- (.+)$/gm, '<li>$1</li>')
                .replace(/(<li>.*<\/li>\n?)+/g, (match) => `<ul>${match}</ul>`)
                .replace(/\n\n/g, '</p><p>')
                .replace(/^(?!<[hul])/gm, '')
                .replace(/<p><\/p>/g, '')
                .split('\n').filter(Boolean)
                .map((line) => {
                  if (line.startsWith('<h') || line.startsWith('<ul') || line.startsWith('<li')) return line
                  if (!line.startsWith('<')) return `<p>${line}</p>`
                  return line
                }).join('\n')
            }}
          />
        </div>

        {/* CTA inside article */}
        <div className="max-w-3xl mx-auto px-6 lg:px-8 mt-12">
          <div className="bg-obsidian rounded-2xl p-8 text-center">
            <h3 className="font-display text-2xl text-white font-light mb-3">
              Source Premium Ingredients from MRK Foods
            </h3>
            <p className="text-white/50 text-sm mb-6">
              India&apos;s leading importer of gourmet food brands. Supply to hotels, restaurants and retailers since 1997.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/contact" className="btn-gold text-white text-sm font-medium px-7 py-3 rounded-full">
                Contact Sales
              </Link>
              <Link href="/brands" className="btn-outline-gold text-sm font-medium px-7 py-3 rounded-full">
                Browse Brands
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="py-16 bg-cream">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 className="font-display text-3xl font-light mb-8">Related Articles</h2>
            <div className="grid md:grid-cols-3 gap-5">
              {related.map((p) => (
                <Link key={p.id} href={`/blog/${p.id}`}
                  className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-luxury transition-all">
                  <div className="img-zoom-container relative aspect-[16/10]">
                    <Image src={p.image} alt={p.title} fill className="object-cover" sizes="33vw" />
                  </div>
                  <div className="p-5">
                    <span className="text-xs text-gold-600 font-medium">{p.category}</span>
                    <h3 className="font-display text-lg mt-1 group-hover:text-gold-600 transition-colors leading-snug">{p.title}</h3>
                    <div className="flex items-center gap-2 mt-3 text-gold-500 text-xs">
                      Read <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
