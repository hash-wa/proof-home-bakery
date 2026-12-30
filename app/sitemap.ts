import type { MetadataRoute } from 'next'

const siteOrigin =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteOrigin.replace(/\/$/, ''),
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ]
}
