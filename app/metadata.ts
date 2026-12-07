import type { Metadata, Viewport } from 'next'
import { getContent } from '@/content'
import { home, locales, type Locale } from '@/lib/site'

// viewport-fit=cover deixa o site ir até a borda em telas com recorte; o
// CSS devolve a margem com env(safe-area-inset-*)
export const viewport: Viewport = {
  themeColor: '#0a0d38',
  viewportFit: 'cover',
}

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
