import { home, locales, type Locale } from '@/lib/site'
import type { Content } from '@/content'
import s from './Nav.module.css'

export default function Nav({ locale, t }: { locale: Locale; t: Content['nav'] }) {
  return (
    <header className={s.nav}>
      <a href="#topo" className={s.brand}>
        lucaspdp
      </a>

      <nav aria-label={t.label}>
        <ul className={s.links}>
          <li>
            <a href="#sobre">{t.about}</a>
          </li>
          <li>
            <a href="#trabalho">{t.work}</a>
          </li>
          <li>
            <a href="#zoeirometro">Zoeirômetro</a>
          </li>
          <li>
            <a href="#contato">{t.contact}</a>
          </li>
        </ul>
      </nav>

      <ul className={s.langs} aria-label={t.language}>
        {locales.map((l) => (
          <li key={l}>
            <a href={home(l)} hrefLang={l} aria-current={l === locale ? 'page' : undefined}>
              {l}
            </a>
          </li>
        ))}
      </ul>
    </header>
  )
}
