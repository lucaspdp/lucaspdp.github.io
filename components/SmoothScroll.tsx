'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { setLenis } from '@/lib/scroll'

gsap.registerPlugin(ScrollTrigger)

export default function SmoothScroll() {
  // o menu some descendo e volta subindo (o CSS lê data-scroll) e ganha
  // fundo depois que sai do topo (data-scrolled)
  useEffect(() => {
    const root = document.documentElement
    let last = window.scrollY

    const onScroll = () => {
      const y = window.scrollY
      root.toggleAttribute('data-scrolled', y > 80)
      if (Math.abs(y - last) < 6) return
      root.dataset.scroll = y > last && y > 120 ? 'down' : 'up'
      last = y
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({ lerp: 0.11, anchors: true })
    lenis.on('scroll', ScrollTrigger.update)
    setLenis(lenis)

    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      setLenis(null)
      lenis.destroy()
    }
  }, [])

  return null
}
