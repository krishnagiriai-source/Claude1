import { MetadataRoute } from 'next'
import { brands, productCategories, industries, blogPosts } from '@/lib/data'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.mrkfoods.com'
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${base}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/brands`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/products`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/industries`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/careers`, lastModified: now, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${base}/search`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${base}/ai-assistant`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
  ]

  const brandRoutes: MetadataRoute.Sitemap = brands.map((b) => ({
    url: `${base}/brands/${b.id}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  const productRoutes: MetadataRoute.Sitemap = productCategories.map((c) => ({
    url: `${base}/products/${c.id}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  const industryRoutes: MetadataRoute.Sitemap = industries.map((i) => ({
    url: `${base}/industries/${i.id}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }))

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((p) => ({
    url: `${base}/blog/${p.id}`,
    lastModified: new Date(p.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [...staticRoutes, ...brandRoutes, ...productRoutes, ...industryRoutes, ...blogRoutes]
}
