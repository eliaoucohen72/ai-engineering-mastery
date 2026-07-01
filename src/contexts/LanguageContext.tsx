import { useState, type ReactNode } from 'react'
import { LanguageContext, LANG_KEY, type Lang } from './language'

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
