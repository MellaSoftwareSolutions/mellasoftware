import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Services | Custom Software & Business Solutions | Mella',
  description:
    'From business management systems to custom software and integrations, Mella builds solutions around your business needs and workflows.',
  keywords: [
    'Custom software development',
    'Business management systems',
    'Business software solutions',
    'System integration',
    'Business automation',
  ],
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Services | Custom Software & Business Solutions | Mella',
    description:
      'From business management systems to custom software and integrations, Mella builds solutions around your business needs and workflows.',
    url: 'https://mellasoftware.org/services',
    siteName: 'Mella Software',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Services | Custom Software & Business Solutions | Mella',
    description:
      'From business management systems to custom software and integrations, Mella builds solutions around your business needs and workflows.',
  },
}

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
