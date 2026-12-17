import { Analytics } from '@vercel/analytics/next'
import { Sora } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import { ORGANIZATION_LD, PAGES, SITE_URL, pageMetadata } from '@/lib/seo'
import { JsonLd } from '@/components/JsonLd'

const sora = Sora({ subsets: ['latin'], variable: '--font-sora' })

export const metadata: Metadata = {
  ...pageMetadata('/'),
  metadataBase: new URL(SITE_URL),
  title: {
    default: PAGES['/'].title,
    template: '%s | Mella Software',
  },
  applicationName: 'Mella Software',
  authors: [{ name: 'Mella Software Solutions PLC', url: SITE_URL }],
  generator: 'Next.js',
  keywords: [
    'Mella Software',
    'Mella Software Solutions',
    'Mella Software Solutions PLC',
    'Software Engineering Company Addis Ababa',
    'Custom Software Development Ethiopia',
    'Web Application Developers Ethiopia',
    'Mobile App Development Ethiopia',
    'Business Management Systems',
    'Clinic Management Software',
    'School Management System ERP',
    'Restaurant POS Software',
    'AdVouch',
    'Dedicated Engineering Team Ethiopia',
  ],
  creator: 'Mella Software Solutions PLC',
  publisher: 'Mella Software Solutions PLC',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-dark-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: '#F5F7FB',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="light" className={`${sora.variable} bg-background`} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />
        <link rel="manifest" href="/manifest.webmanifest" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('mella-theme')||'light';document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`,
          }}
        />
        <JsonLd data={ORGANIZATION_LD} />
      </head>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
