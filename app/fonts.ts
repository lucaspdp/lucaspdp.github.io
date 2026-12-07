import { Big_Shoulders, Instrument_Sans, Martian_Mono } from 'next/font/google'

export const display = Big_Shoulders({
  subsets: ['latin'],
  weight: ['700', '900'],
  variable: '--font-display',
})

export const text = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-text',
})

export const mono = Martian_Mono({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-mono',
})

export const fontVars = `${display.variable} ${text.variable} ${mono.variable}`
