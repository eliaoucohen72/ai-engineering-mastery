import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { clsx } from 'clsx'
import { useProgress } from '../../contexts/ProgressContext'
import { useLanguage } from '../../contexts/LanguageContext'
import { assessmentQuestions, computeStartLevel } from '../../content/assessment'

type Phase = 'questions' | 'result'

export default function AssessmentFlow() {
  const { completeLevel, resetProgress, markAssessmentDone } = useProgress()
  const { lang } = useLanguage()
  const navigate = useNavigate()

  const [currentQ, setCurrentQ] = useState(0)
  // selectedIndex[i] = index of selected option for question i, or null
  const [selectedIndices, setSelectedIndices] = useState<(number | null)[]>(
    assessmentQuestions.map(() => null)
  )
  const [phase, setPhase] = useState<Phase>('questions')
  const [suggestedLevel, setSuggestedLevel] = useState(1)

  const currentSelected = selectedIndices[currentQ]
  const isLast = currentQ === assessmentQuestions.length - 1

  function handleSelect(optIndex: number) {
    setSelectedIndices((prev) => prev.map((v, i) => (i === currentQ ? optIndex : v)))
  }

  function handleNext() {
    if (currentSelected === null) return
    if (isLast) {
      // Compute result from all selected levelIndicators
      const indicators = selectedIndices.map((idx, qi) =>
        idx !== null ? assessmentQuestions[qi].options[idx].levelIndicator : 1
      )
      const level = computeStartLevel(indicators)
      setSuggestedLevel(level)
      setPhase('result')
    } else {
      setCurrentQ((q) => q + 1)
    }
  }

  function handlePrev() {
    if (currentQ > 0) setCurrentQ((q) => q - 1)
  }

  function handleAccept() {
    resetProgress()
    for (let i = 1; i < suggestedLevel; i++) {
      completeLevel(i)
    }
    markAssessmentDone()
    navigate('/')
  }

  function handleIgnore() {
    markAssessmentDone()
    navigate('/')
  }

  const q = assessmentQuestions[currentQ]
  const progress = (currentQ / assessmentQuestions.length) * 100

  if (phase === 'result') {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-8 text-center space-y-6">
          <div className="text-4xl font-bold text-teal-600">{suggestedLevel}</div>
          <div>
            <h2 className="text-xl font-bold text-white mb-2">
              {lang === 'fr' ? 'Niveau suggéré' : 'Suggested Starting Level'}
            </h2>
            <p className="text-gray-400 text-sm">
              {lang === 'fr'
                ? `Basé sur vos réponses, commencer au niveau ${suggestedLevel} semble approprié.`
                : `Based on your answers, starting at Level ${suggestedLevel} seems right for you.`}
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <button
              onClick={handleAccept}
              className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-medium text-sm transition-colors"
            >
              {lang === 'fr' ? `Commencer au niveau ${suggestedLevel}` : `Start at Level ${suggestedLevel}`}
            </button>
            <button
              onClick={handleIgnore}
              className="w-full py-3 rounded-xl bg-slate-700 hover:bg-slate-600 text-gray-300 text-sm transition-colors"
            >
              {lang === 'fr' ? 'Choisir moi-même' : 'Choose for myself'}
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Progress bar */}
      <div>
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>{lang === 'fr' ? 'Auto-évaluation' : 'Self-Assessment'}</span>
          <span>{currentQ + 1} / {assessmentQuestions.length}</span>
        </div>
        <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-teal-600 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question card */}
      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 space-y-4">
        <p className="text-white font-medium">{q.question[lang]}</p>
        <div className="space-y-2">
          {q.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              className={clsx(
                'w-full text-left px-4 py-3 rounded-xl text-sm border transition-colors',
                currentSelected === i
                  ? 'border-teal-600 bg-teal-600/10 text-white'
                  : 'border-slate-600 bg-slate-900 text-gray-300 hover:border-teal-600 hover:text-white hover:bg-teal-600/5'
              )}
            >
              {opt.label[lang]}
            </button>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={handlePrev}
          disabled={currentQ === 0}
          className="text-sm text-gray-500 hover:text-gray-300 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          ← {lang === 'fr' ? 'Précédent' : 'Previous'}
        </button>

        <button
          onClick={handleNext}
          disabled={currentSelected === null}
          className={clsx(
            'px-6 py-2 rounded-xl text-sm font-medium transition-colors',
            currentSelected !== null
              ? 'bg-teal-600 hover:bg-teal-500 text-white'
              : 'bg-slate-700 text-gray-500 cursor-not-allowed'
          )}
        >
          {isLast
            ? (lang === 'fr' ? 'Voir le résultat →' : 'See result →')
            : (lang === 'fr' ? 'Suivant →' : 'Next →')}
        </button>
      </div>

      <button
        onClick={handleIgnore}
        className="text-gray-500 text-xs hover:text-gray-400 transition-colors block mx-auto"
      >
        {lang === 'fr' ? "Passer l'évaluation" : 'Skip assessment'}
      </button>
    </div>
  )
}
