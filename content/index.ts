import type { Locale } from '@/lib/site'
import pt from './pt'
import en from './en'
import es from './es'

export type Content = typeof pt

const all: Record<Locale, Content> = { pt, en, es }

export const getContent = (locale: Locale) => all[locale]
