import type { MetadataRoute } from 'next'
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://empeñar.com'
  return [
    { url: base, changeFrequency: 'daily', priority: 1 },
    { url: `${base}/empenar/oro`, changeFrequency: 'weekly', priority: .9 },
    { url: `${base}/empenar/iphone`, changeFrequency: 'weekly', priority: .9 }
  ]
}
