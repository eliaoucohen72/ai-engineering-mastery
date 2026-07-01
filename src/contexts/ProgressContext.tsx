import { useState, type ReactNode } from 'react'
import type { AppState, CoachVerdict, ExerciseProgress, LevelState } from '../content/types'
import { ProgressContext } from './progress'

const STATE_KEY = 'aem_state'
const STATE_VERSION = 3
// Clés 1-8 niveaux + 9 Key Insight
const LEVEL_IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9]

function emptyExercise(): ExerciseProgress {
  return {
    checkedSteps: [],
    reflection: '',
    deliverable: '',
    passed: false,
    lastFeedback: '',
    lastSuggestions: [],
  }
}

function emptyLevel(status: LevelState['status']): LevelState {
  return { status, quizAnswered: false, exercises: {} }
}

function makeDefaultState(): AppState {
  const levels: AppState['levels'] = {}
  LEVEL_IDS.forEach((id) => {
    levels[id] = emptyLevel(id === 1 ? 'in_progress' : 'locked')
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
    return appState.levels[id] ?? emptyLevel('locked')
  }

  function exerciseProgress(levelId: number, exerciseId: number): ExerciseProgress {
    return appState.levels[levelId]?.exercises[exerciseId] ?? emptyExercise()
  }

  /** Met à jour la progression d'un exercice donné de façon immuable. */
  function updateExercise(
    levelId: number,
    exerciseId: number,
    patch: (prev: ExerciseProgress) => ExerciseProgress
  ) {
    update((prev) => {
      const levels = { ...prev.levels }
      const level = levels[levelId]
      const current = level.exercises[exerciseId] ?? emptyExercise()
      levels[levelId] = {
        ...level,
        exercises: { ...level.exercises, [exerciseId]: patch(current) },
      }
      return { ...prev, levels }
    })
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

  function toggleStep(levelId: number, exerciseId: number, stepIndex: number) {
    updateExercise(levelId, exerciseId, (ex) => {
      const checkedSteps = ex.checkedSteps.includes(stepIndex)
        ? ex.checkedSteps.filter((s) => s !== stepIndex)
        : [...ex.checkedSteps, stepIndex]
      return { ...ex, checkedSteps }
    })
  }

  function setReflection(levelId: number, exerciseId: number, text: string) {
    updateExercise(levelId, exerciseId, (ex) => ({ ...ex, reflection: text }))
  }

  function setDeliverable(levelId: number, exerciseId: number, text: string) {
    updateExercise(levelId, exerciseId, (ex) => ({ ...ex, deliverable: text }))
  }

  function applyCoachVerdict(levelId: number, exerciseId: number, verdict: CoachVerdict) {
    updateExercise(levelId, exerciseId, (ex) => ({
      ...ex,
      passed: verdict.verdict === 'pass',
      lastFeedback: verdict.feedback,
      lastSuggestions: verdict.suggestions,
    }))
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
      value={{
        appState,
        levelState,
        exerciseProgress,
        completeLevel,
        completeQuiz,
        toggleStep,
        setReflection,
        setDeliverable,
        applyCoachVerdict,
        resetProgress,
        markAssessmentDone,
      }}
    >
      {children}
    </ProgressContext.Provider>
  )
}
