import type { Content } from '@/content'
import s from './About.module.css'

export default function About({ t }: { t: Content['about'] }) {
  return (
    <section id="sobre" className={s.about}>
      <h2 className={`display ${s.statement}`}>{t.statement}</h2>

      <div className={s.columns}>
        <div className={s.body}>
          {t.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <dl className={s.facts}>
          {t.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.text}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={s.stack}>
        {t.stack.map((group) => (
          <div key={group.label}>
            <h3>{group.label}</h3>
            <ul className="display">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
