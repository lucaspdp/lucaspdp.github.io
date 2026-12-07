import type { Content } from '@/content'
import s from './Footer.module.css'

export default function Footer({ t }: { t: Content['contact'] }) {
  return (
    <footer className={s.footer}>
      <span>{t.place}</span>
      <span>{t.built}</span>
    </footer>
  )
}
