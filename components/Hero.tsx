import type { CSSProperties } from 'react'
import type { Content } from '@/content'
import SignalField from './SignalField'
import EventLog from './EventLog'
import s from './Hero.module.css'

const NAME = ['Lucas', 'Pereira']

export default function Hero({ t }: { t: Content['hero'] }) {
  let index = 0

  return (
    <section id="topo" className={s.hero}>
      <SignalField className={s.field} />

      <div className={s.inner}>
        <div className={s.title}>
          <p className={s.role}>{t.role}</p>

          <h1 className={`display ${s.name}`} aria-label={NAME.join(' ')}>
            {NAME.map((word) => (
              <span key={word} className={s.word} aria-hidden>
                {[...word].map((letter) => (
                  <span key={index} style={{ '--i': index++ } as CSSProperties}>
                    {letter}
                  </span>
                ))}
              </span>
            ))}
          </h1>
        </div>

        <p className={s.lead}>{t.lead}</p>
        <div className={s.log}>
          <EventLog title={t.logTitle} hint={t.hint} hintTouch={t.hintTouch} />
        </div>
      </div>
    </section>
  )
}
