import type { Exercise } from '../../content/types'

type Props = {
  exercise: Exercise
  lang: 'en' | 'fr'
  isCompleted: boolean
  onComplete: () => void
}

export default function ExerciseBlock({ exercise, lang, isCompleted, onComplete }: Props) {
  return (
    <section className="space-y-4">
      <h3 className="text-sm font-semibold text-teal-600 uppercase tracking-wider">
        {lang === 'fr' ? 'Exercice pratique' : 'Practical Exercise'}
      </h3>

      <div className="bg-slate-800 rounded-xl p-5 space-y-4 border border-slate-700">
        <p className="text-gray-300 text-sm leading-relaxed">{exercise.context[lang]}</p>

        <ol className="space-y-2">
          {exercise.steps[lang].map((step, i) => (
            <li key={i} className="flex gap-3 text-gray-300 text-sm">
              <span className="text-teal-600 font-bold shrink-0 w-5">{i + 1}.</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <div className="border-t border-slate-700 pt-3">
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            {lang === 'fr' ? 'Résultat attendu' : 'Expected Outcome'}
          </span>
          <p className="text-gray-400 text-sm mt-1 italic">{exercise.expectedOutcome[lang]}</p>
        </div>
      </div>

      <button
        onClick={onComplete}
        disabled={isCompleted}
        className={
          isCompleted
            ? 'w-full py-3 rounded-xl text-sm font-medium bg-green-600/20 border border-green-600/40 text-green-400 cursor-default'
            : 'w-full py-3 rounded-xl text-sm font-medium bg-teal-600 hover:bg-teal-500 text-white transition-colors'
        }
      >
        {isCompleted
          ? lang === 'fr' ? '✓ Exercice complété' : '✓ Exercise completed'
          : lang === 'fr' ? "J'ai complété l'exercice" : "I've completed the exercise"
        }
      </button>
    </section>
  )
}
