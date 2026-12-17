import { pageJsonLd, type Faq } from '@/lib/seo'

/** Renders a JSON-LD script tag. `<` is escaped so the payload cannot close the script element. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}

/** Breadcrumb, Service, SoftwareApplication and FAQPage markup for one page, from lib/seo. */
export function PageJsonLd({ path, faqs }: { path: string; faqs?: Faq[] }) {
  return <JsonLd data={pageJsonLd(path, faqs)} />
}
