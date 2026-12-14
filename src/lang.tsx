import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Lang, T } from './types'

type LangContextValue = {
  lang: Lang
  toggle: () => void
  t: (text: T) => string
}

const LangContext = createContext<LangContextValue | null>(null)

const STORAGE_KEY = 'portfolio-lang'

const readStoredLang = (): Lang => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored === 'en' ? 'en' : 'de'
  } catch {
    return 'de'
  }
}

export const LangProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>(readStoredLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Le stockage peut être bloqué : la langue reste simplement en mémoire
    }
  }, [lang])

  const toggle = () => setLang((current) => (current === 'de' ? 'en' : 'de'))
  const t = (text: T) => text[lang]

  return <LangContext.Provider value={{ lang, toggle, t }}>{children}</LangContext.Provider>
}

export const useLang = () => {
  const value = useContext(LangContext)
  if (!value) throw new Error('useLang must be used inside LangProvider')
  return value
}
