import { useState } from 'react'
import { clsx } from 'clsx'
import type { Exercise } from '../../content/types'
import { useProgress } from '../../contexts/progress'
import { useSettings } from '../../contexts/settings'
import { evaluateExercise, coachErrorMessage } from '../../services/coach'

/** Longueur minimale pour autoriser l'envoi de la réflexion au Coach. */
const MIN_REFLECTION_LENGTH = 40

const DIFFICULTY_LABEL: Record<Exercise['difficulty'], { en: string; fr: string; cls: string }> = {
  guided: { en: 'Warm-up', fr: 'Échauffement', cls: 'text-sky-400 border-sky-400/40 bg-sky-400/10' },
  core: { en: 'Core', fr: 'Essentiel', cls: 'text-teal-400 border-teal-400/40 bg-teal-400/10' },
  stretch: { en: 'Stretch', fr: 'Pour aller plus loin', cls: 'text-amber-400 border-amber-400/40 bg-amber-400/10' },
}

type Props = {
  levelId: number
  levelTitle: string
  exercise: Exercise
  lang: 'en' | 'fr'
}

export default function ExerciseBlock({ levelId, levelTitle, exercise, lang }: Props) {
  const { exerciseProgress, toggleStep, setReflection, setDeliverable, applyCoachVerdict } = useProgress()
  const { groqKey, groqModel, coachReady } = useSettings()

  const progress = exerciseProgress(levelId, exercise.id)
  const steps = exercise.steps[lang]
  const hints = exercise.stepHints?.[lang]

  const [evaluating, setEvaluating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const isPassed = progress.passed
  // Parcours guidé : l'étape n est révélée quand toutes les précédentes sont cochées.
  const firstUnchecked = steps.findIndex((_, i) => !progress.checkedSteps.includes(i))
  const revealedUpTo = firstUnchecked === -1 ? steps.length : firstUnchecked
  const allStepsDone = revealedUpTo === steps.length
  const reflectionReady = progress.reflection.trim().length >= MIN_REFLECTION_LENGTH
  const canSubmit = allStepsDone && reflectionReady && coachReady && !evaluating

  const diff = DIFFICULTY_LABEL[exercise.difficulty]

  async function handleSubmit() {
    setError(null)
    setEvaluating(true)
    try {
      const verdict = await evaluateExercise({
        apiKey: groqKey,
        model: groqModel,
        lang,
        levelTitle,
        exercise,
        reflection: progress.reflection,
        deliverable: progress.deliverable,
      })
      applyCoachVerdict(levelId, exercise.id, verdict)
      if (verdict.verdict !== 'pass') {
        setError(null)
      }
    } catch (err) {
      setError(coachErrorMessage(err, lang))
    } finally {
      setEvaluating(false)
    }
  }

  return (
    <section
      className={clsx(
        'rounded-xl border p-5 space-y-5',
        isPassed ? 'border-green-600/40 bg-green-600/5' : 'border-slate-700 bg-slate-800/40'
      )}
    >
      <header className="flex items-start justify-between gap-3">
        <div>
          <span className={clsx('inline-block text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border', diff.cls)}>
            {diff[lang]}
          </span>
          <h4 className="text-white font-semibold mt-2">{exercise.title[lang]}</h4>
        </div>
        {isPassed && (
          <span className="shrink-0 text-green-400 text-sm font-medium">
            {lang === 'fr' ? '✓ Validé' : '✓ Passed'}
          </span>
        )}
      </header>

      <p className="text-gray-300 text-sm leading-relaxed">{exercise.context[lang]}</p>

      {/* Parcours guidé : une étape à la fois */}
      <ol className="space-y-2">
        {steps.map((step, i) => {
          const checked = progress.checkedSteps.includes(i)
          const revealed = i <= revealedUpTo
          if (!revealed) return null
          const isCurrent = i === revealedUpTo && !checked && !isPassed
          return (
            <li key={i}>
              <button
                onClick={() => !isPassed && toggleStep(levelId, exercise.id, i)}
                disabled={isPassed}
                className={clsx(
                  'w-full flex gap-3 text-left text-sm rounded-lg p-2 transition-colors',
                  isPassed ? 'cursor-default' : 'hover:bg-slate-700/50',
                  isCurrent && 'ring-1 ring-teal-600/40 bg-slate-700/30'
                )}
              >
                <span
                  className={clsx(
                    'shrink-0 w-5 h-5 rounded border flex items-center justify-center mt-0.5 text-xs',
                    checked ? 'bg-teal-600 border-teal-600 text-white' : 'border-slate-500 text-transparent'
                  )}
                >
                  ✓
                </span>
                <span className="flex-1">
                  <span className={clsx(checked ? 'text-gray-400 line-through' : 'text-gray-200')}>
                    {i + 1}. {step}
                  </span>
                  {isCurrent && hints?.[i] && (
                    <span className="block text-xs text-teal-300/80 mt-1">💡 {hints[i]}</span>
                  )}
                </span>
              </button>
            </li>
          )
        })}
      </ol>

      {!allStepsDone && !isPassed && (
        <p className="text-gray-500 text-xs">
          {lang === 'fr'
            ? 'Cochez chaque étape une fois faite — la suivante apparaîtra.'
            : 'Check each step once done — the next one will appear.'}
        </p>
      )}

      <div className="border-t border-slate-700 pt-3">
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
          {lang === 'fr' ? 'Résultat attendu' : 'Expected Outcome'}
        </span>
        <p className="text-gray-400 text-sm mt-1 italic">{exercise.expectedOutcome[lang]}</p>
      </div>

      {/* Réflexion (débloquée une fois toutes les étapes faites) */}
      {allStepsDone && (
        <div className="space-y-3">
          <label className="block">
            <span className="text-xs font-semibold text-teal-600 uppercase tracking-wider">
              {lang === 'fr' ? 'Votre réflexion' : 'Your Reflection'}
            </span>
            <p className="text-gray-300 text-sm mt-1 mb-2">{exercise.reflectionPrompt[lang]}</p>
            <textarea
              value={progress.reflection}
              onChange={(e) => setReflection(levelId, exercise.id, e.target.value)}
              disabled={isPassed}
              rows={4}
              placeholder={lang === 'fr' ? 'Écrivez ce que vous avez fait et appris…' : 'Write what you did and learned…'}
              className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-sm text-gray-200 placeholder-gray-600 focus:border-teal-600 focus:outline-none resize-y disabled:opacity-70"
            />
          </label>

          {exercise.deliverable && (
            <label className="block">
              <span className="text-xs font-semibold text-teal-600 uppercase tracking-wider">
                {lang === 'fr' ? 'Votre livrable' : 'Your Deliverable'}
              </span>
              <p className="text-gray-300 text-sm mt-1 mb-2">{exercise.deliverable.label[lang]}</p>
              <textarea
                value={progress.deliverable}
                onChange={(e) => setDeliverable(levelId, exercise.id, e.target.value)}
                disabled={isPassed}
                rows={5}
                placeholder={exercise.deliverable.placeholder[lang]}
                className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 text-sm text-gray-200 font-mono placeholder-gray-600 focus:border-teal-600 focus:outline-none resize-y disabled:opacity-70"
              />
            </label>
          )}
        </div>
      )}

      {/* Feedback du Coach */}
      {!isPassed && progress.lastFeedback && (
        <div className="rounded-lg border border-amber-600/30 bg-amber-600/5 p-3 space-y-2">
          <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">
            {lang === 'fr' ? 'Retour du coach' : 'Coach feedback'}
          </span>
          <p className="text-gray-200 text-sm">{progress.lastFeedback}</p>
          {progress.lastSuggestions.length > 0 && (
            <ul className="space-y-1">
              {progress.lastSuggestions.map((s, i) => (
                <li key={i} className="flex gap-2 text-gray-300 text-sm">
                  <span className="text-amber-400 shrink-0">→</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {isPassed && progress.lastFeedback && (
        <div className="rounded-lg border border-green-600/30 bg-green-600/5 p-3">
          <span className="text-xs font-semibold text-green-400 uppercase tracking-wider">
            {lang === 'fr' ? 'Validé par le coach' : 'Validated by coach'}
          </span>
          <p className="text-gray-200 text-sm mt-1">{progress.lastFeedback}</p>
        </div>
      )}

      {error && <p className="text-red-400 text-sm">{error}</p>}

      {!isPassed && (
        <>
          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className={clsx('w-full py-3 rounded-xl text-sm font-medium transition-colors', {
              'bg-teal-600 hover:bg-teal-500 text-white': canSubmit,
              'bg-slate-700 text-gray-500 cursor-not-allowed': !canSubmit,
            })}
          >
            {evaluating
              ? lang === 'fr'
                ? 'Évaluation par le coach…'
                : 'Coach is evaluating…'
              : lang === 'fr'
              ? 'Soumettre au coach'
              : 'Submit to coach'}
          </button>
          {!coachReady && (
            <p className="text-amber-400 text-xs text-center">
              {lang === 'fr'
                ? 'Le coach IA nécessite une clé Groq — ajoutez-la dans les Paramètres pour valider.'
                : 'The AI coach needs a Groq key — add it in Settings to validate.'}
            </p>
          )}
          {coachReady && !allStepsDone && (
            <p className="text-gray-500 text-xs text-center">
              {lang === 'fr' ? "Terminez toutes les étapes d'abord." : 'Finish every step first.'}
            </p>
          )}
          {coachReady && allStepsDone && !reflectionReady && (
            <p className="text-gray-500 text-xs text-center">
              {lang === 'fr'
                ? `Encore ${Math.max(0, MIN_REFLECTION_LENGTH - progress.reflection.trim().length)} caractères de réflexion.`
                : `${Math.max(0, MIN_REFLECTION_LENGTH - progress.reflection.trim().length)} more reflection characters.`}
            </p>
          )}
        </>
      )}
    </section>
  )
}
