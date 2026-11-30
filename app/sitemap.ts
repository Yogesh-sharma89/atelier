import type { MetadataRoute } from 'next'
import { absoluteUrl } from '@/data/site-url'
import { properties } from '@/data/properties'

const coreRoutes = [
  { path: '/', priority: 1 },
  { path: '/properties', priority: 0.9 },
  { path: '/about', priority: 0.7 },
  { path: '/services', priority: 0.7 },
  { path: '/contact', priority: 0.6 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...coreRoutes.map(({ path, priority }) => ({
      url: absoluteUrl(path),
      changeFrequency: 'weekly' as const,
      priority,
    })),
    ...properties.map((property) => ({
      url: absoluteUrl(`/properties/${property.slug}`),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}
