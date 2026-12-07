import type { Content } from '@/content'
import Clamp from './Clamp'
import s from './Work.module.css'

export default function Work({ t }: { t: Content['work'] }) {
  return (
    <section id="trabalho" className={s.work}>
      <header className={s.head}>
        <h2 className={`display ${s.title}`}>{t.title}</h2>
        <p className={s.intro}>{t.intro}</p>
      </header>

      <ol className={s.list}>
        {t.cases.map((item, i) => (
          <li key={item.name} className={s.item}>
            <h3 className={`display ${s.name}`}>
              <span className={s.index} aria-hidden>
                {String(i + 1).padStart(2, '0')}
              </span>
              {item.name}
            </h3>
            <Clamp className={s.what} text={item.what} more={t.more} less={t.less} />
            <ul className={s.stack} aria-label={t.stackLabel}>
              {item.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  )
}
