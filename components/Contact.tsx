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
  const [copied, setCopied] = useState(false)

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
      setCopied(true)
      emit('copiar', GREETING)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // sem permissão de clipboard o visitante ainda pode digitar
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
          <button type="button" className={s.copy} onClick={copy}>
            {copied ? t.copied : t.copy}
          </button>
          <a href={links.linkedin}>LinkedIn</a>
          <a href={links.github}>GitHub</a>
        </p>
      </div>

      <footer className={s.footer}>
        <span>{t.place}</span>
        <span>{t.built}</span>
      </footer>
    </section>
  )
}
