import type { AssessmentQuestion } from './types'

export const assessmentQuestions: AssessmentQuestion[] = [
  {
    question: {
      en: 'How do you currently use AI coding tools?',
      fr: 'Comment utilisez-vous actuellement les outils IA de coding ?',
    },
    options: [
      { label: { en: "I don't use them, or I occasionally try them", fr: "Je ne les utilise pas, ou j'essaie occasionnellement" }, levelIndicator: 1 },
      { label: { en: 'I use autocomplete (Copilot / Cursor tab) regularly', fr: "J'utilise l'autocomplète (Copilot / onglet Cursor) régulièrement" }, levelIndicator: 2 },
      { label: { en: 'I use AI chat in my IDE to edit files and discuss my code', fr: "J'utilise le chat IA dans mon IDE pour éditer des fichiers et discuter de mon code" }, levelIndicator: 2 },
      { label: { en: 'I use AI for multi-file changes and complex refactors', fr: "J'utilise l'IA pour des modifications multi-fichiers et des refactorings complexes" }, levelIndicator: 3 },
    ],
  },
  {
    question: {
      en: 'Do you maintain any rules files for your AI assistant (CLAUDE.md, .cursorrules, AGENTS.md)?',
      fr: 'Maintenez-vous des fichiers de règles pour votre assistant IA (CLAUDE.md, .cursorrules, AGENTS.md) ?',
    },
    options: [
      { label: { en: "No — I don't know what those are", fr: "Non — je ne sais pas ce que c'est" }, levelIndicator: 1 },
      { label: { en: "I've heard of them but haven't set one up", fr: "J'en ai entendu parler mais je n'en ai pas encore configuré" }, levelIndicator: 2 },
      { label: { en: 'Yes, I have one and update it occasionally', fr: 'Oui, j\'en ai un que je mets à jour occasionnellement' }, levelIndicator: 3 },
      { label: { en: 'Yes, I update it systematically when the AI makes repeated mistakes', fr: "Oui, je le mets à jour systématiquement quand l'IA fait des erreurs répétées" }, levelIndicator: 4 },
    ],
  },
  {
    question: {
      en: 'Have you connected any MCP servers or custom Skills to your AI assistant?',
      fr: 'Avez-vous connecté des serveurs MCP ou des Skills personnalisées à votre assistant IA ?',
    },
    options: [
      { label: { en: "No — I don't know what MCP is", fr: "Non — je ne sais pas ce qu'est MCP" }, levelIndicator: 2 },
      { label: { en: "I know about MCP but haven't set any up", fr: "Je connais MCP mais je n'en ai pas encore configuré" }, levelIndicator: 3 },
      { label: { en: 'Yes, I have at least one MCP server connected', fr: "Oui, j'ai au moins un serveur MCP connecté" }, levelIndicator: 5 },
      { label: { en: "Yes, I've built custom Skills or use shared team Skills", fr: "Oui, j'ai construit des Skills personnalisées ou j'utilise des Skills d'équipe partagées" }, levelIndicator: 5 },
    ],
  },
  {
    question: {
      en: 'Does your AI coding workflow have automated checks (tests, CI, linters) that catch mistakes?',
      fr: 'Votre workflow de coding IA dispose-t-il de vérifications automatisées (tests, CI, linters) qui captent les erreurs ?',
    },
    options: [
      { label: { en: 'No — I review everything manually', fr: "Non — je review tout manuellement" }, levelIndicator: 2 },
      { label: { en: "I have some checks but they're not wired into my AI workflow", fr: "J'ai quelques vérifications mais elles ne sont pas intégrées à mon workflow IA" }, levelIndicator: 4 },
      { label: { en: 'Yes — tests and linters run automatically and catch AI errors', fr: "Oui — des tests et linters tournent automatiquement et captent les erreurs IA" }, levelIndicator: 6 },
      { label: { en: "Yes — I've built self-validating agent loops where the agent checks its own output", fr: "Oui — j'ai construit des boucles d'agents auto-validantes où l'agent vérifie son propre output" }, levelIndicator: 6 },
    ],
  },
  {
    question: {
      en: "Have you ever had an AI agent complete a meaningful task while you weren't actively supervising it?",
      fr: "Avez-vous déjà eu un agent IA qui complète une tâche significative pendant que vous ne le supervisiez pas activement ?",
    },
    options: [
      { label: { en: 'No — I always supervise the AI in real time', fr: "Non — je supervise toujours l'IA en temps réel" }, levelIndicator: 3 },
      { label: { en: "I've seen it done but haven't set it up myself", fr: "Je l'ai vu faire mais je ne l'ai pas encore configuré moi-même" }, levelIndicator: 5 },
      { label: { en: "Yes — I've dispatched background tasks and reviewed the results", fr: "Oui — j'ai dispatché des tâches en arrière-plan et reviewé les résultats" }, levelIndicator: 7 },
      { label: { en: 'Yes — I regularly rely on background agents for overnight or parallel work', fr: "Oui — je m'appuie régulièrement sur des agents en arrière-plan pour du travail nocturne ou parallèle" }, levelIndicator: 7 },
    ],
  },
]

export function computeStartLevel(answers: number[]): number {
  if (answers.length === 0) return 1
  const sum = answers.reduce((acc, val) => acc + val, 0)
  const avg = sum / answers.length
  return Math.max(1, Math.min(7, Math.round(avg)))
}
