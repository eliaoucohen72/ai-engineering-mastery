import { createContext, useContext } from 'react'

/** Modèle Groq par défaut pour le Coach IA. */
export const DEFAULT_GROQ_MODEL = 'llama-3.3-70b-versatile'

export const KEY_GROQ = 'aem_groq_key'
export const KEY_MODEL = 'aem_groq_model'

export type SettingsContextType = {
  groqKey: string
  setGroqKey: (key: string) => void
  groqModel: string
  setGroqModel: (model: string) => void
  /** Le Coach IA est utilisable si une clé est renseignée. */
  coachReady: boolean
}

export const SettingsContext = createContext<SettingsContextType | null>(null)

export function useSettings(): SettingsContextType {
  const ctx = useContext(SettingsContext)
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider')
  return ctx
}
