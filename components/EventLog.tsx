'use client'

import { useEffect, useState } from 'react'
import { history, receive, subscribe, type LineEvent } from '@/lib/line'
import s from './EventLog.module.css'

const VISIBLE = 5

const clock = (d: Date) => d.toLocaleTimeString(document.documentElement.lang || 'pt-BR', { hour12: false })

function elapsed(seconds: number) {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0')
  const sec = String(seconds % 60).padStart(2, '0')
  return `${m}:${sec}`
}

type Props = { title: string; hint: string; hintTouch: string }

export default function EventLog({ title, hint, hintTouch }: Props) {
  const [events, setEvents] = useState<LineEvent[]>([])
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    setEvents(history().slice(-VISIBLE))
    const off = subscribe((e) => setEvents((list) => [...list, e].slice(-VISIBLE)))
    if (!history().length) receive('connect', 'lucaspdp')

    const timer = setInterval(() => setSeconds((n) => n + 1), 1000)

    // avisa no log quando uma seção entra na tela
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) receive('secao', entry.target.id)
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    document.querySelectorAll('main > section[id]').forEach((el) => io.observe(el))

    return () => {
      off()
      clearInterval(timer)
      io.disconnect()
    }
  }, [])

  return (
    <aside className={s.log} aria-label={title}>
      <header className={s.head}>
        <span className={s.dot} />
        <span>{title}</span>
        <span className={s.elapsed}>{elapsed(seconds)}</span>
      </header>

      <ol className={s.list} aria-live="off">
        {events.map((e) => (
          <li key={e.id} className={e.dir === 'out' ? s.out : s.in}>
            <time className={s.time} dateTime={e.at.toISOString()}>
              {clock(e.at)}
            </time>
            <span className={s.arrow}>{e.dir === 'out' ? '→' : '←'}</span>
            <span className={s.name}>{e.name}</span>
            {e.data && <span className={s.data}>{e.data}</span>}
          </li>
        ))}
      </ol>

      {/* o CSS mostra uma das duas conforme o ponteiro */}
      <p className={s.hint}>
        <span className={s.fine}>{hint}</span>
        <span className={s.coarse}>{hintTouch}</span>
      </p>
    </aside>
  )
}
