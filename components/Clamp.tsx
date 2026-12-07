'use client'

import { useId, useState } from 'react'
import s from './Clamp.module.css'

type Props = { text: string; more: string; less: string; className?: string }

// No telefone o texto aparece cortado em três linhas, com um botão para
// abrir. Do tablet para cima o CSS mostra tudo e esconde o botão.
export default function Clamp({ text, more, less, className }: Props) {
  const id = useId()
  const [open, setOpen] = useState(false)

  return (
    <div className={className}>
      <p id={id} className={s.text} data-open={open || undefined}>
        {text}
      </p>
      <button
        type="button"
        className={s.toggle}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        {open ? less : more}
        <span aria-hidden>{open ? '−' : '+'}</span>
      </button>
    </div>
  )
}
