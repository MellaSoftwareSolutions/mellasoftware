import type { Metadata } from 'next'

export const SITE_URL = 'https://mellasoftware.org'
export const SITE_NAME = 'Mella Software'
export const ORG_ID = `${SITE_URL}/#org`
export const CLINIC_DEMO_URL = 'https://emr.mellasoftware.org'

export interface Faq {
  q: string
  a: string
}

interface PageSeo {
  /** Title without the " | Mella Software" suffix (the root template adds it). */
  title: string
  description: string
  /** Short name used in breadcrumbs. */
  crumb: string
  /** Date the page's content last changed meaningfully (YYYY-MM-DD). */
  lastModified: string
}

/** Single source of truth for per-page SEO: titles, descriptions, breadcrumbs and sitemap dates. */
export const PAGES: Record<string, PageSeo> = {
  '/': {
    title: 'Mella Software Solutions PLC: Software Company in Addis Ababa',
    description:
      'Mella Software Solutions PLC builds clinic, school, ERP and custom business software for Ethiopian companies. Based in Addis Ababa, working internationally.',
    crumb: 'Home',
    lastModified: '2026-12-18',
  },
  '/services': {
    title: 'Custom Software Development Services in Ethiopia',
    description:
      'Business management systems, web and mobile apps, and system integration, built around how your business runs. From Mella Software Solutions, Addis Ababa.',
    crumb: 'Services',
    lastModified: '2026-11-26',
  },
  '/services/business-management-systems': {
    title: 'ERP and Business Management Systems in Ethiopia',
    description:
      'Inventory, finance, sales and operations in one system, built for Ethiopian businesses. See Mella’s steel, pharma and trading systems.',
    crumb: 'Business Management Systems',
    lastModified: '2026-12-18',
  },
  '/services/custom-software-development': {
    title: 'Web and Mobile App Development in Addis Ababa',
    description:
      'Mella designs and builds web, iOS and Android apps for businesses and startups in Ethiopia and abroad, from first idea to launch and support.',
    crumb: 'Custom Software Development',
    lastModified: '2026-11-26',
  },
  '/services/system-integration-automation': {
    title: 'System Integration and Automation in Ethiopia',
    description:
      'Connect your existing tools, end double entry and automate handoffs. API, payment and data integration by Mella Software Solutions.',
    crumb: 'System Integration and Automation',
    lastModified: '2026-12-18',
  },
  '/industries': {
    title: 'Software by Industry: Manufacturing, Healthcare, Retail',
    description:
      'Operational software for manufacturing, healthcare, retail, logistics, hospitality, education and professional services in Ethiopia.',
    crumb: 'Industries',
    lastModified: '2026-12-18',
  },
  '/industries/healthcare': {
    title: 'Clinic and Hospital Software in Ethiopia',
    description:
      'Patient records, consultation queues, lab and radiology reports, pharmacy stock and billing for Ethiopian clinics. Try the live demo.',
    crumb: 'Healthcare',
    lastModified: '2026-12-18',
  },
  '/industries/manufacturing': {
    title: 'Manufacturing ERP Software in Ethiopia',
    description:
      'Raw material, production lines, weighbridge dispatch and cost per tonne in one system, built for Ethiopian factories.',
    crumb: 'Manufacturing',
    lastModified: '2026-12-18',
  },
  '/industries/education': {
    title: 'School Management System for Ethiopian Schools',
    description:
      'Student records, attendance, grades, report cards and fee collection for private schools in Ethiopia, in one system.',
    crumb: 'Education',
    lastModified: '2026-12-18',
  },
  '/industries/retail-distribution': {
    title: 'Inventory and POS Software for Retail in Ethiopia',
    description:
      'Multi-store stock, order routing and point of sale for Ethiopian retailers and distributors.',
    crumb: 'Retail and Distribution',
    lastModified: '2026-12-18',
  },
  '/industries/hospitality': {
    title: 'Restaurant POS and Hotel Software in Ethiopia',
    description:
      'Table orders, kitchen tickets, split bills and stock for restaurants and hotels in Addis Ababa and across Ethiopia.',
    crumb: 'Hospitality',
    lastModified: '2026-12-18',
  },
  '/industries/logistics': {
    title: 'Warehouse and Logistics Software in Ethiopia',
    description:
      'Warehouse bin mapping, freight waybills, driver trip reconciliation and 3PL client billing for logistics companies in Ethiopia.',
    crumb: 'Logistics',
    lastModified: '2026-12-18',
  },
  '/industries/professional-services': {
    title: 'Property and Lease Management Software in Ethiopia',
    description:
      'Lease contracts, automated rent invoicing, sub-meter utility billing and maintenance tickets for property managers and service firms in Ethiopia.',
    crumb: 'Professional Services',
    lastModified: '2026-12-18',
  },
  '/projects': {
    title: 'Case Studies: Software Built by Mella',
    description:
      'Real systems Mella built for clinics, factories, schools, restaurants and its own products AdVouch and Egre Menged.',
    crumb: 'Work',
    lastModified: '2026-11-26',
  },
  '/projects/clinic-management-system': {
    title: 'Clinic Management System for Ethiopia (Live Demo)',
    description:
      'Patient cards, queues, lab and radiology reports, pharmacy and billing for Ethiopian clinics. Cloud or offline on your own server. Try the demo.',
    crumb: 'Clinic Management System',
    lastModified: '2026-12-18',
  },
  '/projects/school-management-system': {
    title: 'School Management System: Case Study',
    description:
      'How Mella’s school system handles students, attendance, report cards and tuition fees for private schools in Ethiopia.',
    crumb: 'School Management System',
    lastModified: '2026-11-25',
  },
  '/projects/steel-operations-management-system': {
    title: 'Steel Plant ERP: Case Study',
    description:
      'An 8-module operations system for a steel plant: billets, melting lines, weighbridge dispatch and real-time cost per tonne.',
    crumb: 'Steel Operations Management System',
    lastModified: '2026-12-18',
  },
  '/projects/restaurant-management-system': {
    title: 'Restaurant Management System: Case Study',
    description:
      'Table orders, kitchen display, billing and inventory for busy restaurants, built by Mella Software Solutions.',
    crumb: 'Restaurant Management System',
    lastModified: '2026-12-18',
  },
  '/projects/advouch': {
    title: 'AdVouch: Escrow Advertising Marketplace by Mella',
    description:
      'AdVouch is Mella Software Solutions’ own advertising marketplace, with verified business identity, campaign escrow payments and automated payouts.',
    crumb: 'AdVouch',
    lastModified: '2026-11-26',
  },
  '/projects/egre-menged': {
    title: 'Egre Menged: Crowd-Powered Delivery in Addis Ababa',
    description:
      'Egre Menged, Mella’s own delivery platform piloting in Addis Ababa, matches Fayda-verified commuters with parcels going the same way.',
    crumb: 'Egre Menged',
    lastModified: '2026-12-18',
  },
  '/projects/mizan-net': {
    title: 'Mizan Net: Ethiopian Legal Research Platform',
    description:
      'Full-text Amharic search across Ethiopian proclamations, regulations and binding Supreme Court Cassation decisions, built by Mella Software Solutions.',
    crumb: 'Mizan Net',
    lastModified: '2026-11-25',
  },
  '/projects/pharma-distribution-system': {
    title: 'Pharmaceutical Distribution System: Case Study',
    description:
      'Batch and expiry tracking, FEFO picking, cold-chain monitoring and EFDA-ready records for pharmaceutical wholesalers in Ethiopia.',
    crumb: 'Pharma Distribution System',
    lastModified: '2026-11-25',
  },
  '/projects/food-beverage-manufacturing-system': {
    title: 'Food and Beverage Production System: Case Study',
    description:
      'Raw material intake, recipe formulation, HACCP checkpoints and expiry tracking for food and beverage manufacturers in Ethiopia.',
    crumb: 'Food and Beverage Production System',
    lastModified: '2026-11-25',
  },
  '/projects/warehouse-logistics-system': {
    title: 'Warehouse and Fleet Logistics System: Case Study',
    description:
      'Rack and bin mapping, barcode dispatch, cross-docking and 3PL client billing for warehouse and logistics operators in Ethiopia.',
    crumb: 'Warehouse and Logistics System',
    lastModified: '2026-11-25',
  },
  '/projects/building-materials-trading-system': {
    title: 'Building Materials Trading System: Case Study',
    description:
      'Contractor credit limits, multi-yard stock, weighbridge tickets and volume pricing for building materials wholesalers in Ethiopia.',
    crumb: 'Building Materials Trading System',
    lastModified: '2026-11-25',
  },
  '/projects/property-rental-management-system': {
    title: 'Property Rental Management System: Case Study',
    description:
      'Commercial and residential leases, rent invoicing, utility sub-meters and tenant portals for multi-building property owners in Ethiopia.',
    crumb: 'Property Rental Management System',
    lastModified: '2026-11-25',
  },
}

const OG_IMAGE = { url: '/og-image.png', width: 1200, height: 630, alt: 'Mella Software Solutions PLC' }

function getPage(path: string): PageSeo {
  const page = PAGES[path]
  if (!page) throw new Error(`No SEO entry for ${path}`)
  return page
}

/**
 * Page metadata with a self-referencing canonical. The title is set as absolute because a
 * layout's title template only reaches its direct children, so nested pages would lose the
 * suffix. The root template still covers pages not listed here (e.g. the 404).
 */
export function pageMetadata(path: string): Metadata {
  const { title, description } = getPage(path)
  const fullTitle = path === '/' ? title : `${title} | ${SITE_NAME}`
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: SITE_NAME,
      url: `${SITE_URL}${path === '/' ? '' : path}`,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  }
}

type JsonLdNode = Record<string, unknown>

export function breadcrumbLd(path: string): JsonLdNode {
  const segments = path.split('/').filter(Boolean)
  const paths = ['/', ...segments.map((_, i) => `/${segments.slice(0, i + 1).join('/')}`)]
  return {
    '@type': 'BreadcrumbList',
    itemListElement: paths.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: getPage(p).crumb,
      item: p === '/' ? SITE_URL : `${SITE_URL}${p}`,
    })),
  }
}

export function faqLd(faqs: Faq[]): JsonLdNode {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

const ETHIOPIA = { '@type': 'Country', name: 'Ethiopia' }

const SERVICES: Record<string, JsonLdNode> = {
  '/services/business-management-systems': {
    name: 'Business Management Systems (ERP)',
    serviceType: 'ERP software development',
  },
  '/services/custom-software-development': {
    name: 'Custom Web and Mobile App Development',
    serviceType: 'Custom software development',
  },
  '/services/system-integration-automation': {
    name: 'System Integration and Automation',
    serviceType: 'System integration',
  },
}

const APPLICATIONS: Record<string, JsonLdNode> = {
  '/projects/clinic-management-system': {
    name: 'Mella Clinic Management System',
    applicationCategory: 'HealthApplication',
    applicationSubCategory: 'Clinic management and electronic medical records',
    description:
      'Clinic management system for Ethiopian clinics: patient cards and records, consultation queues, lab and radiology reports, pharmacy stock and billing. Runs in the cloud or offline on a server inside the clinic.',
    featureList: [
      'Patient card and record tracking',
      'Consultation queues',
      'Digital lab and radiology reports',
      'Pharmacy stock',
      'Payments and billing',
      'Cloud or on-premise deployment',
    ],
    potentialAction: { '@type': 'UseAction', target: CLINIC_DEMO_URL },
  },
  '/projects/school-management-system': {
    name: 'Mella School Management System',
    applicationCategory: 'EducationalApplication',
    applicationSubCategory: 'School management and student information system',
    description:
      'School management system for private schools in Ethiopia: student records, attendance, grades, report cards and tuition fee collection.',
    featureList: [
      'Student records and admissions',
      'Daily attendance',
      'Gradebook and report cards',
      'Tuition and fee collection',
      'Parent communication',
    ],
  },
  '/projects/restaurant-management-system': {
    name: 'Mella Restaurant Management System',
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Restaurant point of sale and kitchen display',
    description:
      'Restaurant management system: table orders, kitchen tickets and display, split bills, billing and ingredient stock.',
    featureList: ['Table ordering', 'Kitchen display and tickets', 'Split bills', 'Billing', 'Inventory and recipe costing'],
  },
  '/projects/advouch': {
    name: 'AdVouch',
    url: 'https://advouch.com',
    applicationCategory: 'BusinessApplication',
    description:
      'Advertising marketplace connecting businesses and promoters, with verified business identity, campaign escrow payments and automated payouts.',
  },
}

/** All JSON-LD nodes for a page: breadcrumbs on subpages, plus Service, SoftwareApplication and FAQPage where they apply. */
export function pageJsonLd(path: string, faqs?: Faq[]): JsonLdNode {
  const nodes: JsonLdNode[] = []
  if (path !== '/') nodes.push(breadcrumbLd(path))
  if (SERVICES[path]) {
    nodes.push({
      '@type': 'Service',
      ...SERVICES[path],
      provider: { '@id': ORG_ID },
      areaServed: ETHIOPIA,
      url: `${SITE_URL}${path}`,
    })
  }
  if (APPLICATIONS[path]) {
    nodes.push({
      '@type': 'SoftwareApplication',
      operatingSystem: 'Web browser',
      url: `${SITE_URL}${path}`,
      ...APPLICATIONS[path],
      publisher: { '@id': ORG_ID },
      areaServed: ETHIOPIA,
    })
  }
  if (faqs?.length) nodes.push(faqLd(faqs))
  return { '@context': 'https://schema.org', '@graph': nodes }
}

export const ORGANIZATION_LD: JsonLdNode = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': ORG_ID,
      name: 'Mella Software Solutions PLC',
      alternateName: ['Mella Software', 'Mella', 'መላ ሶፍትዌር'],
      legalName: 'Mella Software Solutions PLC',
      url: SITE_URL,
      logo: `${SITE_URL}/icon-192x192.png`,
      image: `${SITE_URL}/og-image.png`,
      description:
        'Software engineering company in Addis Ababa, Ethiopia, building clinic, school, ERP and custom business software, and its own products AdVouch and Egre Menged.',
      email: 'contact_us@mellasoftware.org',
      telephone: '+251944741857',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Addis Ababa',
        addressCountry: 'ET',
      },
      areaServed: [ETHIOPIA, 'Worldwide'],
      openingHours: 'Mo-Fr 09:00-18:00',
      knowsAbout: [
        'Clinic management software',
        'Electronic medical records',
        'School management systems',
        'ERP',
        'Custom software development',
        'System integration',
      ],
      sameAs: [
        'https://www.linkedin.com/company/mella-software-sollutions/',
        'https://www.youtube.com/@MellaSoftwareSolutions',
        'https://www.tiktok.com/@mellasoftware',
        'https://www.instagram.com/mellasoftware/',
      ],
      subOrganization: [{ '@type': 'Organization', name: 'AdVouch', url: 'https://advouch.com' }],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Mella Software Solutions',
      publisher: { '@id': ORG_ID },
      inLanguage: 'en',
    },
  ],
}
