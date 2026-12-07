import type { ReactNode } from 'react'
import { fontVars } from '../fonts'
import { buildMetadata } from '../metadata'
import type { Locale } from '@/lib/site'
import '../globals.css'

type Props = { children: ReactNode; params: Promise<{ locale: string }> }

// o português mora na raiz, em app/(pt)
export const dynamicParams = false
export const generateStaticParams = () => [{ locale: 'en' }, { locale: 'es' }]

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  return buildMetadata(locale as Locale)
}

export default async function Layout({ children, params }: Props) {
  const { locale } = await params

  return (
    <html lang={locale} className={fontVars}>
      <body>{children}</body>
    </html>
  )
}
