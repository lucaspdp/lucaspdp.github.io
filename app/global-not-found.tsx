import type { Metadata } from 'next'
import { home, locales } from '@/lib/site'
import { fontVars } from './fonts'
import { viewport } from './metadata'
import './globals.css'
import s from './not-found.module.css'

export { viewport }

export const metadata: Metadata = {
  title: '404 · Lucas Pereira',
  robots: { index: false },
}

const back = { pt: 'Voltar ao início', en: 'Back to the start', es: 'Volver al inicio' }

// Uma página só para os três idiomas: no export estático o 404 não sabe de
// que rota o visitante veio.
export default function GlobalNotFound() {
  return (
    <html lang="pt-BR" className={fontVars}>
      <body>
        <main className={s.page}>
          <h1 className={`display ${s.code}`}>404</h1>
          <p className={s.text}>
            Essa página não existe.{' '}
            <span lang="en">This page does not exist.</span>{' '}
            <span lang="es">Esta página no existe.</span>
          </p>
          <ul className={s.links}>
            {locales.map((l) => (
              <li key={l}>
                <a href={home(l)} lang={l}>
                  {back[l]}
                </a>
              </li>
            ))}
          </ul>
        </main>
      </body>
    </html>
  )
}
