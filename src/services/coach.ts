import type { CoachVerdict, Exercise } from '../content/types'

const GROQ_ENDPOINT = 'https://api.groq.com/openai/v1/chat/completions'

export class CoachError extends Error {}

type Lang = 'en' | 'fr'

type EvaluateParams = {
  apiKey: string
  model: string
  lang: Lang
  levelTitle: string
  exercise: Exercise
  reflection: string
  deliverable: string
}

function systemPrompt(lang: Lang): string {
  if (lang === 'fr') {
    return [
      "Tu es un coach exigeant mais bienveillant en ingénierie agentique (développement assisté par IA).",
      "Un apprenant vient de réaliser un exercice pratique. Tu dois évaluer SA RÉFLEXION et SON LIVRABLE éventuel,",
      "pas refaire l'exercice à sa place. Vérifie qu'il a réellement fait le travail et qu'il en a tiré la bonne leçon.",
      "Sois strict : une réflexion vague, générique ou copiée de l'énoncé NE PASSE PAS.",
      "Tu réponds UNIQUEMENT avec un objet JSON valide, sans texte autour, de la forme :",
      '{"verdict":"pass"|"needs_work","feedback":"<2-4 phrases, en français, tutoiement>","suggestions":["<piste concrète>","..."]}',
      "Mets 'pass' seulement si la réflexion montre une compréhension réelle et spécifique de ce qui a été fait/observé.",
      "Sinon 'needs_work' avec un feedback précis et 1 à 3 suggestions actionnables. Le feedback est toujours rempli.",
    ].join(' ')
  }
  return [
    "You are a demanding but supportive coach in agentic engineering (AI-assisted development).",
    "A learner just completed a hands-on exercise. You must evaluate THEIR REFLECTION and optional DELIVERABLE,",
    "not redo the exercise for them. Check that they actually did the work and drew the right lesson.",
    "Be strict: a vague, generic, or copied-from-the-prompt reflection does NOT pass.",
    "Respond ONLY with a valid JSON object, no surrounding text, shaped as:",
    '{"verdict":"pass"|"needs_work","feedback":"<2-4 sentences, in English>","suggestions":["<concrete next step>","..."]}',
    "Mark 'pass' only if the reflection shows real, specific understanding of what was done/observed.",
    "Otherwise 'needs_work' with precise feedback and 1 to 3 actionable suggestions. Feedback is always filled in.",
  ].join(' ')
}

function userPrompt(p: EvaluateParams): string {
  const L = p.lang
  const lines = [
    `${L === 'fr' ? 'Niveau' : 'Level'}: ${p.levelTitle}`,
    `${L === 'fr' ? 'Exercice' : 'Exercise'}: ${p.exercise.title[L]}`,
    `${L === 'fr' ? 'Énoncé' : 'Brief'}: ${p.exercise.context[L]}`,
    `${L === 'fr' ? 'Étapes attendues' : 'Expected steps'}:`,
    ...p.exercise.steps[L].map((s, i) => `  ${i + 1}. ${s}`),
    `${L === 'fr' ? 'Résultat attendu' : 'Expected outcome'}: ${p.exercise.expectedOutcome[L]}`,
    `${L === 'fr' ? 'Question de réflexion posée' : 'Reflection question asked'}: ${p.exercise.reflectionPrompt[L]}`,
    '',
    `=== ${L === 'fr' ? "RÉFLEXION DE L'APPRENANT" : "LEARNER'S REFLECTION"} ===`,
    p.reflection.trim() || (L === 'fr' ? '(vide)' : '(empty)'),
  ]
  if (p.deliverable.trim()) {
    lines.push('', `=== ${L === 'fr' ? 'LIVRABLE' : 'DELIVERABLE'} ===`, p.deliverable.trim())
  }
  return lines.join('\n')
}

/** Extrait un objet JSON d'une réponse texte, même si le modèle a ajouté du bavardage. */
function parseVerdict(raw: string): CoachVerdict {
  let text = raw.trim()
  // Retire d'éventuelles clôtures de code markdown.
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/)
  if (fenced) text = fenced[1].trim()
  // Sinon, isole le premier objet JSON.
  if (!text.startsWith('{')) {
    const start = text.indexOf('{')
    const end = text.lastIndexOf('}')
    if (start !== -1 && end !== -1) text = text.slice(start, end + 1)
  }
  let parsed: unknown
  try {
    parsed = JSON.parse(text)
  } catch {
    throw new CoachError('INVALID_JSON')
  }
  const obj = parsed as Record<string, unknown>
  const verdict = obj.verdict === 'pass' ? 'pass' : 'needs_work'
  const feedback = typeof obj.feedback === 'string' ? obj.feedback : ''
  const suggestions = Array.isArray(obj.suggestions)
    ? obj.suggestions.filter((s): s is string => typeof s === 'string')
    : []
  return { verdict, feedback, suggestions }
}

/** Évalue un exercice via l'API Groq. Lève CoachError en cas de problème. */
export async function evaluateExercise(p: EvaluateParams): Promise<CoachVerdict> {
  if (!p.apiKey.trim()) throw new CoachError('NO_KEY')

  let res: Response
  try {
    res = await fetch(GROQ_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${p.apiKey.trim()}`,
      },
      body: JSON.stringify({
        model: p.model,
        temperature: 0.2,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: systemPrompt(p.lang) },
          { role: 'user', content: userPrompt(p) },
        ],
      }),
    })
  } catch {
    throw new CoachError('NETWORK')
  }

  if (res.status === 401) throw new CoachError('UNAUTHORIZED')
  if (res.status === 429) throw new CoachError('RATE_LIMIT')
  if (!res.ok) throw new CoachError(`HTTP_${res.status}`)

  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[]
  }
  const content = data.choices?.[0]?.message?.content
  if (!content) throw new CoachError('EMPTY')
  return parseVerdict(content)
}

/** Vérifie qu'une clé Groq fonctionne avec un appel minimal. */
export async function testConnection(apiKey: string, model: string): Promise<void> {
  if (!apiKey.trim()) throw new CoachError('NO_KEY')
  let res: Response
  try {
    res = await fetch(GROQ_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey.trim()}`,
      },
      body: JSON.stringify({
        model,
        max_tokens: 1,
        messages: [{ role: 'user', content: 'ping' }],
      }),
    })
  } catch {
    throw new CoachError('NETWORK')
  }
  if (res.status === 401) throw new CoachError('UNAUTHORIZED')
  if (!res.ok) throw new CoachError(`HTTP_${res.status}`)
}

/** Traduit un code d'erreur CoachError en message lisible. */
export function coachErrorMessage(err: unknown, lang: Lang): string {
  const code = err instanceof CoachError ? err.message : 'UNKNOWN'
  const fr: Record<string, string> = {
    NO_KEY: 'Aucune clé Groq renseignée. Ajoutez-la dans les Paramètres.',
    UNAUTHORIZED: 'Clé Groq invalide ou expirée.',
    RATE_LIMIT: 'Quota Groq dépassé. Réessayez dans un moment.',
    NETWORK: 'Impossible de joindre Groq. Vérifiez votre connexion.',
    INVALID_JSON: "Le coach a renvoyé une réponse inattendue. Réessayez.",
    EMPTY: 'Le coach n’a renvoyé aucune réponse. Réessayez.',
    UNKNOWN: 'Erreur inattendue du coach. Réessayez.',
  }
  const en: Record<string, string> = {
    NO_KEY: 'No Groq key set. Add it in Settings.',
    UNAUTHORIZED: 'Invalid or expired Groq key.',
    RATE_LIMIT: 'Groq quota exceeded. Try again shortly.',
    NETWORK: 'Could not reach Groq. Check your connection.',
    INVALID_JSON: 'The coach returned an unexpected response. Try again.',
    EMPTY: 'The coach returned no response. Try again.',
    UNKNOWN: 'Unexpected coach error. Try again.',
  }
  const table = lang === 'fr' ? fr : en
  return table[code] ?? (code.startsWith('HTTP_') ? `${lang === 'fr' ? 'Erreur serveur' : 'Server error'} (${code})` : table.UNKNOWN)
}
