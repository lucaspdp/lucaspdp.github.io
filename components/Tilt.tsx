'use client'

import type { PointerEvent, ReactNode } from 'react'

const MAX = 7

// Inclina o filho na direção do ponteiro. O CSS lê --rx e --ry.
export default function Tilt({ className, children }: { className?: string; children: ReactNode }) {
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const box = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - box.left) / box.width - 0.5
    const y = (e.clientY - box.top) / box.height - 0.5
    e.currentTarget.style.setProperty('--ry', `${x * MAX}deg`)
    e.currentTarget.style.setProperty('--rx', `${-y * MAX}deg`)
  }

  const onLeave = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.removeProperty('--rx')
    e.currentTarget.style.removeProperty('--ry')
  }

  return (
    <div className={className} onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </div>
  )
}
