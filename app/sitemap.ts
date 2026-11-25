import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://mellasoftware.org'
  const lastModified = new Date()

  const routes = [
    '',
    '/services',
    '/services/business-management-systems',
    '/services/custom-software-development',
    '/services/system-integration-automation',
    '/industries',
    '/industries/manufacturing',
    '/industries/healthcare',
    '/industries/retail-distribution',
    '/industries/logistics',
    '/industries/hospitality',
    '/industries/education',
    '/industries/professional-services',
    '/projects',
    '/projects/steel-operations-management-system',
    '/projects/clinic-management-system',
    '/projects/egre-menged',
    '/projects/advouch',
    '/projects/mizan-net',
    '/projects/school-management-system',
    '/projects/restaurant-management-system',
    '/projects/pharma-distribution-system',
    '/projects/food-beverage-manufacturing-system',
    '/projects/warehouse-logistics-system',
    '/projects/building-materials-trading-system',
    '/projects/property-rental-management-system',
  ]

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : route.startsWith('/industries') || route.startsWith('/services') ? 0.95 : 0.9,
  }))
}
