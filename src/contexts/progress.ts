import { createContext, useContext } from 'react'
import type { AppState, CoachVerdict, ExerciseProgress, LevelState } from '../content/types'

export type ProgressContextType = {
  appState: AppState
  levelState: (id: number) => LevelState
  exerciseProgress: (levelId: number, exerciseId: number) => ExerciseProgress
  completeLevel: (id: number) => void
  completeQuiz: (id: number) => void
  toggleStep: (levelId: number, exerciseId: number, stepIndex: number) => void
  setReflection: (levelId: number, exerciseId: number, text: string) => void
  setDeliverable: (levelId: number, exerciseId: number, text: string) => void
  applyCoachVerdict: (levelId: number, exerciseId: number, verdict: CoachVerdict) => void
  resetProgress: () => void
  markAssessmentDone: () => void
}

export const ProgressContext = createContext<ProgressContextType | null>(null)

export function useProgress(): ProgressContextType {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider')
  return ctx
}
