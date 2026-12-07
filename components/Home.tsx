import { getContent } from '@/content'
import { getGithubData } from '@/lib/github'
import type { Locale } from '@/lib/site'
import About from './About'
import Contact from './Contact'
import Footer from './Footer'
import Hero from './Hero'
import Nav from './Nav'
import SmoothScroll from './SmoothScroll'
import Work from './Work'
import Zoeirometro from './Zoeirometro'

export default async function Home({ locale }: { locale: Locale }) {
  const t = getContent(locale)
  const github = await getGithubData()

  return (
    <>
      <SmoothScroll />
      <Nav locale={locale} t={t.nav} />
      <main id="conteudo" tabIndex={-1}>
        <Hero t={t.hero} />
        <About t={t.about} />
        <Work t={t.work} />
        <Zoeirometro t={t.zoeirometro} github={github} />
        <Contact t={t.contact} />
      </main>
      <Footer t={t.contact} />
    </>
  )
}
