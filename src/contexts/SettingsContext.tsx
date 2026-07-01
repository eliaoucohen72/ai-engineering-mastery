import { useState, type ReactNode } from 'react'
import { SettingsContext, DEFAULT_GROQ_MODEL, KEY_GROQ, KEY_MODEL } from './settings'

function load(key: string, fallback: string): string {
  try {
    return localStorage.getItem(key) ?? fallback
  } catch {
    return fallback
  }
}

function save(key: string, value: string): void {
  try {
    localStorage.setItem(key, value)
  } catch {
    // dégradation silencieuse
  }
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [groqKey, setGroqKeyState] = useState<string>(() => load(KEY_GROQ, ''))
  const [groqModel, setGroqModelState] = useState<string>(() => load(KEY_MODEL, DEFAULT_GROQ_MODEL))

  function setGroqKey(key: string) {
    setGroqKeyState(key)
    save(KEY_GROQ, key)
  }

  function setGroqModel(model: string) {
    const next = model.trim() || DEFAULT_GROQ_MODEL
    setGroqModelState(next)
    save(KEY_MODEL, next)
  }

  return (
    <SettingsContext.Provider
      value={{ groqKey, setGroqKey, groqModel, setGroqModel, coachReady: groqKey.trim().length > 0 }}
    >
      {children}
    </SettingsContext.Provider>
  )
}
