'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Content } from '@/content'
import { emit } from '@/lib/line'
import { links } from '@/lib/site'
import s from './Contact.module.css'

gsap.registerPlugin(ScrollTrigger)

const GREETING = 'OI MEU CHAPA!'

export default function Contact({ t }: { t: Content['contact'] }) {
  const section = useRef<HTMLElement>(null)
  const band = useRef<HTMLParagraphElement>(null)
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // a faixa anda com o scroll, não sozinha
    const ctx = gsap.context(() => {
      gsap.fromTo(
        band.current,
        { xPercent: 0 },
        {
          xPercent: -45,
          ease: 'none',
          scrollTrigger: { trigger: section.current, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        },
      )
    })
    return () => ctx.revert()
  }, [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(GREETING)
      setStatus('copied')
      emit('copiar', GREETING)
      setTimeout(() => setStatus('idle'), 2500)
    } catch {
      // sem permissão de clipboard o visitante ainda pode digitar
      setStatus('failed')
    }
  }

  return (
    <section id="contato" ref={section} className={s.contact}>
      <p ref={band} className={`display ${s.band}`} aria-hidden>
        {Array(4).fill(GREETING).join(' ')}
      </p>

      <div className={s.inner}>
        <h2 className={s.title}>{t.title}</h2>
        <p className={s.body}>{t.body}</p>

        <p className={s.actions}>
          {/* os dois textos ocupam a mesma célula, então o botão não muda
              de tamanho quando troca */}
          <button type="button" className={s.copy} onClick={copy}>
            <span aria-hidden={status === 'copied'} data-off={status === 'copied' || undefined}>
              {t.copy}
            </span>
            <span aria-hidden={status !== 'copied'} data-off={status !== 'copied' || undefined}>
              {t.copied}
            </span>
          </button>
          <a className={s.link} href={links.linkedin}>
            LinkedIn
          </a>
          <a className={s.link} href={links.github}>
            GitHub
          </a>
        </p>

        <p role="status" className={status === 'failed' ? s.failed : 'sr-only'}>
          {status === 'copied' ? t.copied : status === 'failed' ? t.copyFailed : ''}
        </p>
      </div>
    </section>
  )
}
