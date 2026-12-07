import type Lenis from 'lenis'

// O Lenis mora no SmoothScroll; o menu do telefone precisa pará-lo enquanto
// está aberto, senão a página rola por baixo do painel.
let lenis: Lenis | null = null

export const setLenis = (instance: Lenis | null) => {
  lenis = instance
}

export function lockScroll(locked: boolean) {
  document.documentElement.classList.toggle('scroll-locked', locked)
  if (locked) lenis?.stop()
  else lenis?.start()
}
