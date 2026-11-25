import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Industries | Custom Software & Business Systems | Mella',
  description:
    'Tailored operational software built for manufacturing, healthcare, logistics, retail, hospitality, education, and professional services.',
  keywords: [
    'Industry software solutions',
    'Manufacturing ERP software',
    'Healthcare management systems',
    'Retail and distribution software',
    'Logistics and fleet management',
    'Hospitality POS software',
    'School management system',
    'Professional services software',
    'Custom business systems Ethiopia',
  ],
  alternates: {
    canonical: '/industries',
  },
  openGraph: {
    title: 'Industries | Custom Software & Business Systems | Mella',
    description:
      'Tailored operational software built for manufacturing, healthcare, logistics, retail, hospitality, education, and professional services.',
    url: 'https://mellasoftware.org/industries',
    siteName: 'Mella Software',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Industries | Custom Software & Business Systems | Mella',
    description:
      'Tailored operational software built for manufacturing, healthcare, logistics, retail, hospitality, education, and professional services.',
  },
}

export default function IndustriesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
