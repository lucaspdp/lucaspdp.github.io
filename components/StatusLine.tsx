'use client'

import { useEffect, useState } from 'react'
import { history, subscribe, type LineEvent } from '@/lib/line'
import type { Content } from '@/content'
import s from './StatusLine.module.css'

type Labels = Content['hero']['status']
type Props = { title: string; labels: Labels; tapHere: string; clickHere: string }

// O mesmo barramento do log, dito para quem não lê log: no telefone o hero
// mostra só o último evento, em uma linha.
function describe(e: LineEvent, labels: Labels, waves: number) {
  if (e.name === 'toque') return waves > 1 ? `${labels.wave} ×${waves}` : labels.wave
  if (e.name === 'copiar') return labels.copy
  if (e.name === 'secao') {
    const place = labels.places[e.data as keyof Labels['places']]
    return place ? `${labels.at}: ${place}` : labels.connect
  }
  return labels.connect
}

export default function StatusLine({ title, labels, tapHere, clickHere }: Props) {
  const [last, setLast] = useState<LineEvent | null>(null)
  const [waves, setWaves] = useState(0)

  useEffect(() => {
    const past = history()
    setLast(past.at(-1) ?? null)
    setWaves(past.filter((e) => e.name === 'toque').length)

    return subscribe((e) => {
      setLast(e)
      if (e.name === 'toque') setWaves((n) => n + 1)
    })
  }, [])

  return (
    <>
      <p className={s.status}>
        <span className={s.dot} aria-hidden />
        <span className={s.title}>{title}</span>
        {last && (
          <span key={last.id} className={s.event} data-out={last.dir === 'out' || undefined}>
            {describe(last, labels, waves)}
          </span>
        )}
      </p>

      {/* some depois da primeira onda; o CSS escolhe o texto pelo ponteiro */}
      {waves === 0 && (
        <p className={s.hint} aria-hidden>
          <span className={s.ring} />
          <span className={s.fine}>{clickHere}</span>
          <span className={s.coarse}>{tapHere}</span>
        </p>
      )}
    </>
  )
}
