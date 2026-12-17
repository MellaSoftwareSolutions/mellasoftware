import type { MetadataRoute } from 'next'
import { PAGES, SITE_URL } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.entries(PAGES).map(([path, page]) => ({
    url: path === '/' ? SITE_URL : `${SITE_URL}${path}`,
    lastModified: page.lastModified,
    changeFrequency: 'monthly' as const,
    priority:
      path === '/' ? 1.0 : path.startsWith('/industries') || path.startsWith('/services') ? 0.9 : 0.8,
  }))
}
