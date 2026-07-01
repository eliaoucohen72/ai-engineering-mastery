import { createContext, useContext } from 'react'

export type Lang = 'en' | 'fr'

export type LanguageContextType = {
  lang: Lang
  setLang: (lang: Lang) => void
}

export const LanguageContext = createContext<LanguageContextType | null>(null)

export const LANG_KEY = 'aem_lang'

export function useLanguage(): LanguageContextType {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
