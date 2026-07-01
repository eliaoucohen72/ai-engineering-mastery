// ─── État de progression ───────────────────────────────────────────────────

export type LevelStatus = 'locked' | 'in_progress' | 'completed'

/** Suivi de progression d'UN exercice donné. */
export type ExerciseProgress = {
  /** Indices des sous-étapes cochées (parcours guidé) */
  checkedSteps: number[]
  /** Réflexion écrite par l'utilisateur */
  reflection: string
  /** Livrable concret (CLAUDE.md, config MCP, etc.) — optionnel */
  deliverable: string
  /** Validé par le Coach IA */
  passed: boolean
  /** Dernier feedback rendu par le Coach (affiché tant que non validé) */
  lastFeedback: string
  /** Suggestions d'amélioration du dernier passage Coach */
  lastSuggestions: string[]
}

export type LevelState = {
  status: LevelStatus
  quizAnswered: boolean
  /** Suivi par exercice, clé = Exercise.id */
  exercises: Record<number, ExerciseProgress>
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

/** Difficulté d'un exercice au sein d'un niveau. */
export type ExerciseDifficulty = 'guided' | 'core' | 'stretch'

export type Exercise = {
  /** Identifiant stable au sein du niveau (utilisé comme clé de progression) */
  id: number
  /** Titre court de l'exercice */
  title: BilingualString
  difficulty: ExerciseDifficulty
  context: BilingualString
  steps: BilingualStringArray
  /** Aide contextuelle affichée pour chaque étape (même longueur que steps) — optionnel */
  stepHints?: BilingualStringArray
  expectedOutcome: BilingualString
  /** Question de réflexion à laquelle l'utilisateur doit répondre par écrit pour valider l'exercice */
  reflectionPrompt: BilingualString
  /**
   * Si présent, l'exercice produit un artefact concret que l'utilisateur peut consigner
   * (ex: son CLAUDE.md, sa config MCP). `label` décrit l'artefact, `placeholder` guide la saisie.
   */
  deliverable?: {
    label: BilingualString
    placeholder: BilingualString
  }
}

// ─── Coach IA ──────────────────────────────────────────────────────────────

/** Verdict structuré renvoyé par le Coach IA après évaluation d'un exercice. */
export type CoachVerdict = {
  verdict: 'pass' | 'needs_work'
  feedback: string
  suggestions: string[]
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
  /** Synthèse "À retenir" — 2 à 4 points clés que l'utilisateur doit absolument intégrer */
  recap?: BilingualStringArray
  quiz: QuizQuestion[]
  /** Exercices du niveau, du plus simple (guided) au plus avancé (stretch). Vide pour le niveau 8 (sensibilisation). */
  exercises: Exercise[]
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
