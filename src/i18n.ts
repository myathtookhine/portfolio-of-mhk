import { createContext, useContext } from 'react'

export const LANGS = ['en', 'my', 'th'] as const
export type Lang = (typeof LANGS)[number]

/** Text with Myanmar and Thai translations. Plain strings stay the same in every language. */
export type Localized = Record<Lang, string>
export type Text = string | Localized

type LanguageContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  /** Picks the current language from a Localized value; plain strings pass through. */
  t: (text: Text) => string
}

export const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  t: (text) => (typeof text === 'string' ? text : text.en),
})

export const useLang = () => useContext(LanguageContext)
