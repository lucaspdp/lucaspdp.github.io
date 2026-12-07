import Home from '@/components/Home'
import type { Locale } from '@/lib/site'

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  return <Home locale={locale as Locale} />
}
