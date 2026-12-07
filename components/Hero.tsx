import type { CSSProperties } from 'react'
import type { Content } from '@/content'
import SignalField from './SignalField'
import EventLog from './EventLog'
import StatusLine from './StatusLine'
import s from './Hero.module.css'

const NAME = ['Lucas', 'Pereira']

export default function Hero({ t }: { t: Content['hero'] }) {
  let index = 0

  return (
    <section id="topo" className={s.hero}>
      {/* No telefone o campo tem um palco só dele, em cima; do tablet para
          cima o palco some (display: contents) e o campo cobre o hero. */}
      <div className={s.stage}>
        <SignalField className={s.field} />
        <div className={s.live}>
          <StatusLine title={t.logTitle} labels={t.status} tapHere={t.tapHere} clickHere={t.clickHere} />
        </div>
      </div>

      <div className={s.inner}>
        <div className={s.title}>
          <p className={s.role}>
            {/* o telefone leva a versão que cabe em uma linha */}
            <span className={s.roleFull}>{t.role}</span>
            <span className={s.roleShort}>{t.roleShort}</span>
          </p>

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

        <div className={s.pitch}>
          <p className={s.lead}>{t.lead}</p>
          <p className={s.actions}>
            <a className={s.cta} href="#trabalho">
              {t.cta}
              <span aria-hidden>↓</span>
            </a>
            <a className={s.more} href="#contato">
              {t.contact}
            </a>
          </p>
        </div>
        <div className={s.log}>
          <EventLog title={t.logTitle} hint={t.hint} hintTouch={t.hintTouch} />
        </div>
      </div>

      <a className={s.sheet} href="#sobre">
        <span>{t.next}</span>
        <span aria-hidden>↓</span>
      </a>
    </section>
  )
}
