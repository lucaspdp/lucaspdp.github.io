import type { ReactNode } from 'react'
import { fontVars } from '../fonts'
import { buildMetadata } from '../metadata'
import '../globals.css'

export const metadata = buildMetadata('pt')

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={fontVars}>
      <body>{children}</body>
    </html>
  )
}
