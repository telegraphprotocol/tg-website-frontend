import { MetadataRoute } from 'next'
import { ALTERNATIVES } from '@/content/alternatives/pages'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://telegraphprotocol.com'

  return [
    {
      url: baseUrl,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/earn`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/why`,
      lastModified: new Date('2026-10-07'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/careers`,
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/careers/developer-relations-lead`,
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/media`,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy`,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms`,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    ...['/whitepaper', '/specialist-advantage', ...ALTERNATIVES.map((a) => `/alternatives/${a.slug}`)].map(
      (path) => ({
        url: `${baseUrl}${path}`,
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      }),
    ),
  ]
}
