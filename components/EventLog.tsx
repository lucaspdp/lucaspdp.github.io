'use client'

import { useEffect, useState } from 'react'
import { history, receive, subscribe, type LineEvent } from '@/lib/line'
import s from './EventLog.module.css'

const VISIBLE = 5

const clock = (d: Date) => d.toLocaleTimeString('pt-BR', { hour12: false })

function elapsed(seconds: number) {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0')
  const sec = String(seconds % 60).padStart(2, '0')
  return `${m}:${sec}`
}

export default function EventLog({ title, hint }: { title: string; hint: string }) {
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
        <time className={s.elapsed}>{elapsed(seconds)}</time>
      </header>

      <ol className={s.list} aria-live="off">
        {events.map((e) => (
          <li key={e.id} className={e.dir === 'out' ? s.out : s.in}>
            <span className={s.time}>{clock(e.at)}</span>
            <span className={s.arrow}>{e.dir === 'out' ? '→' : '←'}</span>
            <span className={s.name}>{e.name}</span>
            {e.data && <span className={s.data}>{e.data}</span>}
          </li>
        ))}
      </ol>

      <p className={s.hint}>{hint}</p>
    </aside>
  )
}
