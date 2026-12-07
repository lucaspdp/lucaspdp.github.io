import type { Content } from '@/content'
import s from './Work.module.css'

export default function Work({ t }: { t: Content['work'] }) {
  return (
    <section id="trabalho" className={s.work}>
      <header className={s.head}>
        <h2 className={`display ${s.title}`}>{t.title}</h2>
        <p className={s.intro}>{t.intro}</p>
      </header>

      <ul className={s.list}>
        {t.cases.map((item) => (
          <li key={item.name} className={s.item}>
            <h3 className={`display ${s.name}`}>{item.name}</h3>
            <p className={s.what}>{item.what}</p>
            <ul className={s.stack} aria-label={t.stackLabel}>
              {item.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}
