export const locales = ['pt', 'en', 'es'] as const
export type Locale = (typeof locales)[number]

export const links = {
  github: 'https://github.com/lucaspdp',
  linkedin: 'https://www.linkedin.com/in/lucas-de-paula-dias-pereira-791b79158/',
  zoeirometro: 'https://lucaspdp.github.io/zoeirometro/',
  zoeirometroRepo: 'https://github.com/lucaspdp/zoeirometro',
  laudo: 'https://lucaspdp.github.io/zoeirometro/?u=lucaspdp',
  carteirinha:
    'https://raw.githubusercontent.com/lucaspdp/lucaspdp/main/zoeirometro/zoeirometro-carteirinha.svg',
}

const base = process.env.NEXT_PUBLIC_BASE_PATH || ''

// <img> e <a> comuns não recebem o basePath do Next sozinhos
export const asset = (path: string) => `${base}${path}`

export const home = (locale: Locale) => (locale === 'pt' ? `${base}/` : `${base}/${locale}/`)
