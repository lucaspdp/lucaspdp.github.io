// A "linha" é o barramento de eventos da página. Tudo que o visitante faz
// (toque, troca de seção, cópia) passa por aqui e aparece no log do hero.

export type Direction = 'out' | 'in'

export type LineEvent = {
  id: number
  dir: Direction
  name: string
  data?: string
  at: Date
}

type Listener = (event: LineEvent) => void

const listeners = new Set<Listener>()
const backlog: LineEvent[] = []
let seq = 0

function push(dir: Direction, name: string, data?: string) {
  const event: LineEvent = { id: ++seq, dir, name, data, at: new Date() }
  backlog.push(event)
  if (backlog.length > 20) backlog.shift()
  listeners.forEach((fn) => fn(event))
}

// visitante -> página
export const emit = (name: string, data?: string) => push('out', name, data)

// página -> visitante
export const receive = (name: string, data?: string) => push('in', name, data)

export function subscribe(fn: Listener) {
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}

export const history = () => backlog.slice()
