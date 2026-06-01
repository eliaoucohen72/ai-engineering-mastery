import { useState } from 'react'
import { clsx } from 'clsx'
import type { QuizQuestion } from '../../content/types'

type QuestionState = {
  selectedIndex: number | null
  isCorrect: boolean | null
  showFeedback: boolean
}

type Props = {
  questions: QuizQuestion[]
  lang: 'en' | 'fr'
  onAllCorrect: () => void
}

export default function QuizBlock({ questions, lang, onAllCorrect }: Props) {
  const [states, setStates] = useState<QuestionState[]>(
    questions.map(() => ({ selectedIndex: null, isCorrect: null, showFeedback: false }))
  )

  function handleAnswer(qIndex: number, optIndex: number) {
    const isCorrect = optIndex === questions[qIndex].correctIndex
    const next = states.map((s, i) =>
      i === qIndex ? { selectedIndex: optIndex, isCorrect, showFeedback: true } : s
    )
    setStates(next)

    if (next.every((s) => s.isCorrect === true)) {
      onAllCorrect()
    }
  }

  function handleRetry(qIndex: number) {
    setStates((prev) =>
      prev.map((s, i) =>
        i === qIndex ? { selectedIndex: null, isCorrect: null, showFeedback: false } : s
      )
    )
  }

  const allCorrect = states.every((s) => s.isCorrect === true)

  return (
    <section className="space-y-6">
      <h3 className="text-sm font-semibold text-teal-600 uppercase tracking-wider">Quiz</h3>

      {allCorrect && (
        <div className="bg-green-600/10 border border-green-600/30 rounded-xl p-4 text-green-400 text-sm font-medium">
          {lang === 'fr' ? '✓ Toutes les réponses sont correctes !' : '✓ All answers correct!'}
        </div>
      )}

      {questions.map((q, qIndex) => {
        const state = states[qIndex]
        const answered = state.showFeedback && state.isCorrect === true

        return (
          <div key={qIndex} className="space-y-3">
            <p className="text-white font-medium text-sm">
              {qIndex + 1}. {q.question[lang]}
            </p>

            <div className="space-y-2">
              {q.options[lang].map((opt, optIndex) => {
                const isSelected = state.selectedIndex === optIndex
                const isCorrectOpt = optIndex === q.correctIndex

                return (
                  <button
                    key={optIndex}
                    onClick={() => !answered && handleAnswer(qIndex, optIndex)}
                    disabled={answered}
                    className={clsx(
                      'w-full text-left px-4 py-3 rounded-lg text-sm border transition-colors',
                      {
                        'border-slate-600 bg-slate-800 text-gray-300 hover:border-teal-600 hover:text-white':
                          !state.showFeedback,
                        'border-green-600 bg-green-600/10 text-green-300':
                          state.showFeedback && isSelected && state.isCorrect,
                        'border-red-500 bg-red-500/10 text-red-300':
                          state.showFeedback && isSelected && !state.isCorrect,
                        'border-green-600/40 bg-green-600/5 text-green-400':
                          state.showFeedback && !state.isCorrect && isCorrectOpt && !isSelected,
                        'border-slate-700 bg-slate-800/50 text-gray-500 opacity-60':
                          state.showFeedback && !isSelected && !isCorrectOpt,
                      }
                    )}
                  >
                    {opt}
                  </button>
                )
              })}
            </div>

            {state.showFeedback && (
              <div
                className={clsx('rounded-lg p-3 text-sm border-l-2', {
                  'bg-blue-950/60 border-l-blue-500 text-blue-100': state.isCorrect,
                  'bg-red-500/10 border border-red-500/30 border-l-red-500 text-red-300': !state.isCorrect,
                })}
              >
                <span className={clsx('text-xs font-semibold uppercase tracking-wider block mb-1', {
                  'text-blue-400': state.isCorrect,
                  'text-red-400': !state.isCorrect,
                })}>
                  {lang === 'fr' ? 'Explication' : 'Explanation'}
                </span>
                <p>{q.explanation[lang]}</p>
                {!state.isCorrect && (
                  <button
                    onClick={() => handleRetry(qIndex)}
                    className="mt-2 text-xs font-medium text-white underline hover:no-underline"
                  >
                    {lang === 'fr' ? 'Réessayer' : 'Try again'}
                  </button>
                )}
              </div>
            )}
          </div>
        )
      })}
    </section>
  )
}
