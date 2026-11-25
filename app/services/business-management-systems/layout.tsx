import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Business Management Systems | Mella Software',
  description:
    'Manage your business operations, inventory, sales, and processes with a business management system designed around the way your business works.',
  keywords: [
    'Business management system',
    'Custom business management software',
    'ERP development',
    'Inventory management software',
    'Operations management software',
    'Business software solutions',
    'Mella Software Business Management Systems',
  ],
  alternates: {
    canonical: '/services/business-management-systems',
  },
  openGraph: {
    title: 'Business Management Systems | Mella Software',
    description:
      'Manage your business operations, inventory, sales, and processes with a business management system designed around the way your business works.',
    url: 'https://mellasoftware.org/services/business-management-systems',
    siteName: 'Mella Software',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Business Management Systems | Mella Software',
    description:
      'Manage your business operations, inventory, sales, and processes with a business management system designed around the way your business works.',
  },
}

export default function BusinessManagementSystemsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
