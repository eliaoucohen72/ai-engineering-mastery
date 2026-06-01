// ─── État de progression ───────────────────────────────────────────────────

export type LevelStatus = 'locked' | 'in_progress' | 'completed'

export type LevelState = {
  status: LevelStatus
  quizAnswered: boolean
  exerciseCompleted: boolean
}

export type AppState = {
  version: number
  language: 'en' | 'fr'
  assessmentCompleted: boolean
  assessmentStartLevel: number | null
  /** Clés 1-8 pour les niveaux, 9 pour le Key Insight */
  levels: Record<number, LevelState>
}

// ─── Bilingualisme ─────────────────────────────────────────────────────────

export type BilingualString = {
  en: string
  fr: string
}

export type BilingualStringArray = {
  en: string[]
  fr: string[]
}

// ─── Contenu pédagogique ───────────────────────────────────────────────────

export type QuizQuestion = {
  question: BilingualString
  /** Toujours exactement 4 options */
  options: BilingualStringArray
  correctIndex: number
  explanation: BilingualString
}

export type Exercise = {
  context: BilingualString
  steps: BilingualStringArray
  expectedOutcome: BilingualString
}

export type LevelExample = {
  setup: BilingualString
  outcome: BilingualString
}

export type Level = {
  id: number
  title: BilingualString
  subtitle: BilingualString
  /** Ex: "FONDATION", "PRATIQUE FONDAMENTALE", "AVANCÉ", "FRONTIÈRE" */
  groupLabel: BilingualString
  intro: BilingualString
  whatItLooksLike: BilingualStringArray
  /** Absent pour le niveau 8 */
  ceiling?: BilingualString
  example: LevelExample
  /** Liste de noms d'outils (non bilingue — noms propres) */
  tools: string[]
  /** Pourquoi ce niveau change concrètement le quotidien */
  whyItMatters?: BilingualString
  /** Erreurs typiques des débutants à ce niveau */
  commonMistakes?: BilingualStringArray
  /** Conseils actionnables et patterns recommandés */
  practicalTips?: BilingualStringArray
  /** Ce qu'il faut vraiment maîtriser pour passer au niveau suivant */
  goingDeeper?: BilingualString
  quiz: QuizQuestion[]
  /** null pour le niveau 8 (sensibilisation uniquement) */
  exercise: Exercise | null
}

// ─── Auto-évaluation ───────────────────────────────────────────────────────

export type AssessmentOption = {
  label: BilingualString
  /** Niveau suggéré si cette option est choisie (1-7) */
  levelIndicator: number
}

export type AssessmentQuestion = {
  question: BilingualString
  options: AssessmentOption[]
}

// ─── Module Key Insight ────────────────────────────────────────────────────

export type KeyInsight = {
  title: BilingualString
  subtitle: BilingualString
  intro: BilingualString
  /** Texte narratif du scénario L7/L2 */
  content: BilingualString
  reflectionPrompt: BilingualString
  quiz: QuizQuestion[]
}
