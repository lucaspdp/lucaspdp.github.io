'use client'

import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { home, locales, type Locale } from '@/lib/site'
import { lockScroll } from '@/lib/scroll'
import type { Content } from '@/content'
import s from './Nav.module.css'

const PANEL_ID = 'menu'

export default function Nav({ locale, t }: { locale: Locale; t: Content['nav'] }) {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  const sections = [
    { href: '#sobre', label: t.about },
    { href: '#trabalho', label: t.work },
    { href: '#zoeirometro', label: 'Zoeirômetro' },
    { href: '#contato', label: t.contact },
  ]

  const show = () => {
    lockScroll(true)
    setOpen(true)
  }

  // Destrava na hora, e não num effect: o Lenis só rola até a âncora do link
  // clicado se já estiver solto quando o clique chegar nele.
  const hide = (returnFocus = true) => {
    lockScroll(false)
    setOpen(false)
    if (returnFocus) toggle.current?.focus()
  }

  useEffect(() => {
    if (open) closeButton.current?.focus()
  }, [open])

  // se a tela crescer com o painel aberto, o menu em linha assume
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 768px)')
    const onChange = () => {
      if (wide.matches) {
        lockScroll(false)
        setOpen(false)
      }
    }
    wide.addEventListener('change', onChange)
    return () => {
      wide.removeEventListener('change', onChange)
      lockScroll(false)
    }
  }, [])

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      hide()
      return
    }
    if (e.key !== 'Tab') return

    // o foco dá a volta dentro do painel
    const items = panel.current!.querySelectorAll<HTMLElement>('a, button')
    const first = items[0]
    const last = items[items.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  const langs = (className: string) => (
    <nav aria-label={t.language} className={className}>
      <ul>
        {locales.map((l) => (
          <li key={l}>
            <a
              href={home(l)}
              hrefLang={l}
              lang={l}
              aria-label={t.languages[l]}
              aria-current={l === locale ? 'page' : undefined}
            >
              {l}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )

  return (
    <>
      <a href="#conteudo" className="skip">
        {t.skip}
      </a>

      <header className={s.nav} data-open={open || undefined}>
        <a href="#topo" className={s.brand}>
          lucaspdp
        </a>

        <nav aria-label={t.label} className={s.inline}>
          <ul className={s.links}>
            {sections.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        {langs(`${s.langs} ${s.inline}`)}

        <button
          ref={toggle}
          type="button"
          className={s.toggle}
          aria-expanded={open}
          aria-controls={PANEL_ID}
          onClick={show}
        >
          <span className={s.bars} aria-hidden />
          {t.menu}
        </button>
      </header>

      <div
        ref={panel}
        id={PANEL_ID}
        className={s.panel}
        role="dialog"
        aria-modal="true"
        aria-label={t.menu}
        data-open={open || undefined}
        inert={!open}
        onKeyDown={onKeyDown}
      >
        <div className={s.panelHead}>
          <span className={s.brand}>lucaspdp</span>
          <button ref={closeButton} type="button" className={s.toggle} onClick={() => hide()}>
            <span className={`${s.bars} ${s.cross}`} aria-hidden />
            {t.close}
          </button>
        </div>

        <nav aria-label={t.label}>
          <ol className={`display ${s.panelLinks}`}>
            {sections.map((item, i) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => hide(false)}>
                  <span className={s.index}>{String(i + 1).padStart(2, '0')}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {langs(`${s.langs} ${s.panelLangs}`)}
      </div>
    </>
  )
}
