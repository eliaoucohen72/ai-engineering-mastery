import { createContext, useContext, useState, type ReactNode } from 'react'
import type { AppState, LevelState } from '../content/types'

type ProgressContextType = {
  appState: AppState
  levelState: (id: number) => LevelState
  completeLevel: (id: number) => void
  completeQuiz: (id: number) => void
  completeExercise: (id: number) => void
  resetProgress: () => void
  markAssessmentDone: () => void
}

const ProgressContext = createContext<ProgressContextType | null>(null)

const STATE_KEY = 'aem_state'
const STATE_VERSION = 1
// Clés 1-8 niveaux + 9 Key Insight
const LEVEL_IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9]

function makeDefaultState(): AppState {
  const levels: AppState['levels'] = {}
  LEVEL_IDS.forEach((id) => {
    levels[id] = {
      status: id === 1 ? 'in_progress' : 'locked',
      quizAnswered: false,
      exerciseCompleted: false,
    }
  })
  return {
    version: STATE_VERSION,
    language: 'fr',
    assessmentCompleted: false,
    assessmentStartLevel: null,
    levels,
  }
}

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STATE_KEY)
    if (!raw) return makeDefaultState()
    const parsed = JSON.parse(raw) as AppState
    if (parsed.version !== STATE_VERSION) return makeDefaultState()
    return parsed
  } catch {
    return makeDefaultState()
  }
}

function saveState(state: AppState): void {
  try {
    localStorage.setItem(STATE_KEY, JSON.stringify(state))
  } catch {
    // dégradation silencieuse
  }
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [appState, setAppState] = useState<AppState>(loadState)

  function update(updater: (prev: AppState) => AppState) {
    setAppState((prev) => {
      const next = updater(prev)
      saveState(next)
      return next
    })
  }

  function levelState(id: number): LevelState {
    return (
      appState.levels[id] ?? {
        status: 'locked',
        quizAnswered: false,
        exerciseCompleted: false,
      }
    )
  }

  function completeLevel(id: number) {
    update((prev) => {
      const levels = { ...prev.levels }
      levels[id] = { ...levels[id], status: 'completed' }
      if (LEVEL_IDS.includes(id + 1)) {
        levels[id + 1] = { ...levels[id + 1], status: 'in_progress' }
      }
      return { ...prev, levels }
    })
  }

  function completeQuiz(id: number) {
    update((prev) => {
      const levels = { ...prev.levels }
      levels[id] = { ...levels[id], quizAnswered: true }
      return { ...prev, levels }
    })
  }

  function completeExercise(id: number) {
    update((prev) => {
      const levels = { ...prev.levels }
      levels[id] = { ...levels[id], exerciseCompleted: true }
      return { ...prev, levels }
    })
  }

  function resetProgress() {
    const fresh = makeDefaultState()
    saveState(fresh)
    setAppState(fresh)
  }

  function markAssessmentDone() {
    update((prev) => ({ ...prev, assessmentCompleted: true }))
  }

  return (
    <ProgressContext.Provider
      value={{ appState, levelState, completeLevel, completeQuiz, completeExercise, resetProgress, markAssessmentDone }}
    >
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress(): ProgressContextType {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider')
  return ctx
}
