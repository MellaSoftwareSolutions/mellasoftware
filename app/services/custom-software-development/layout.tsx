import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Custom Software Development | Web & Mobile Applications | Mella',
  description:
    'Mella designs and develops custom web applications, mobile apps, and digital platforms built around your business needs and users.',
  keywords: [
    'Custom software development',
    'Web application development',
    'Mobile app development',
    'Digital product development',
    'Custom application development',
    'Mella Software custom development',
    'iOS and Android development Ethiopia',
    'Bespoke software solutions',
  ],
  alternates: {
    canonical: '/services/custom-software-development',
  },
  openGraph: {
    title: 'Custom Software Development | Web & Mobile Applications | Mella',
    description:
      'Mella designs and develops custom web applications, mobile apps, and digital platforms built around your business needs and users.',
    url: 'https://mellasoftware.org/services/custom-software-development',
    siteName: 'Mella Software',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Custom Software Development | Web & Mobile Applications | Mella',
    description:
      'Mella designs and develops custom web applications, mobile apps, and digital platforms built around your business needs and users.',
  },
}

export default function CustomSoftwareDevelopmentLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
