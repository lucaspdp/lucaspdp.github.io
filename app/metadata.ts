import type { Metadata } from 'next'
import { getContent } from '@/content'
import { home, locales, type Locale } from '@/lib/site'

export function buildMetadata(locale: Locale): Metadata {
  const { meta } = getContent(locale)

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: home(locale),
      languages: Object.fromEntries(locales.map((l) => [l, home(l)])),
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: 'website',
      locale,
    },
  }
}
