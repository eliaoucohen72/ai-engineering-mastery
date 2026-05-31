import { createContext, useContext, useState, type ReactNode } from 'react'

type Lang = 'en' | 'fr'

type LanguageContextType = {
  lang: Lang
  setLang: (lang: Lang) => void
}

const LanguageContext = createContext<LanguageContextType | null>(null)

const LANG_KEY = 'aem_lang'

function loadLang(): Lang {
  try {
    const stored = localStorage.getItem(LANG_KEY)
    if (stored === 'en' || stored === 'fr') return stored
  } catch {
    // localStorage indisponible — dégradation silencieuse
  }
  return 'fr'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(loadLang)

  function setLang(newLang: Lang) {
    setLangState(newLang)
    try {
      localStorage.setItem(LANG_KEY, newLang)
    } catch {
      // dégradation silencieuse
    }
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage(): LanguageContextType {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
