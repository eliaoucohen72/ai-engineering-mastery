import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useProgress } from '../contexts/ProgressContext'
import { useLanguage } from '../contexts/LanguageContext'
import { keyInsight } from '../content/keyInsight'
import QuizBlock from '../components/level/QuizBlock'

const KEY_INSIGHT_ID = 9

export default function KeyInsightPage() {
  const { levelState, completeQuiz, completeLevel } = useProgress()
  const { lang } = useLanguage()
  const navigate = useNavigate()
  const state = levelState(KEY_INSIGHT_ID)

  const [reflectionDone, setReflectionDone] = useState(state.exerciseCompleted)
  const isAlreadyCompleted = state.status === 'completed'
  const quizDone = state.quizAnswered
  const canComplete = quizDone && reflectionDone

  return (
    <div className="max-w-3xl mx-auto">
      <Link to="/" className="text-teal-600 hover:text-teal-400 text-sm mb-6 inline-block">
        ← {lang === 'fr' ? 'Retour au dashboard' : 'Back to dashboard'}
      </Link>

      {/* En-tête */}
      <header className="mb-8">
        <span className="text-xs font-semibold text-teal-600 uppercase tracking-wider">
          Key Insight
        </span>
        <h2 className="text-2xl font-bold text-white mt-1">{keyInsight.title[lang]}</h2>
        <p className="text-gray-400 text-sm mt-1">{keyInsight.subtitle[lang]}</p>
      </header>

      {/* Intro */}
      <section className="mb-8">
        <p className="text-gray-200 leading-relaxed">{keyInsight.intro[lang]}</p>
      </section>

      {/* Contenu — scénario L7/L2 */}
      <section className="mb-8 bg-slate-800 border border-slate-700 rounded-xl p-6">
        <div className="text-gray-300 text-sm leading-relaxed whitespace-pre-line">
          {keyInsight.content[lang]}
        </div>
      </section>

      {/* Quiz */}
      <div className="border-t border-slate-700 pt-8 mb-8">
        <QuizBlock
          questions={keyInsight.quiz}
          lang={lang}
          onAllCorrect={() => completeQuiz(KEY_INSIGHT_ID)}
        />
      </div>

      {/* Prompt de réflexion */}
      <section className="border border-teal-600/30 bg-teal-600/5 rounded-xl p-5 mb-8">
        <h3 className="text-sm font-semibold text-teal-600 uppercase tracking-wider mb-3">
          {lang === 'fr' ? 'Réflexion personnelle' : 'Personal Reflection'}
        </h3>
        <p className="text-gray-300 text-sm leading-relaxed italic">
          {keyInsight.reflectionPrompt[lang]}
        </p>
      </section>

      {/* Bouton validation réflexion */}
      <div className="border-t border-slate-700 pt-8 space-y-3">
        {!reflectionDone && (
          <button
            onClick={() => setReflectionDone(true)}
            className="w-full py-3 rounded-xl text-sm font-medium bg-slate-700 hover:bg-slate-600 text-gray-300 transition-colors"
          >
            {lang === 'fr' ? "J'ai réfléchi →" : "I've reflected →"}
          </button>
        )}

        <button
          onClick={() => {
            completeLevel(KEY_INSIGHT_ID)
            navigate('/')
          }}
          disabled={!canComplete || isAlreadyCompleted}
          className={
            isAlreadyCompleted
              ? 'w-full py-4 rounded-xl text-sm font-semibold bg-green-600/20 border border-green-600/40 text-green-400 cursor-default'
              : canComplete
              ? 'w-full py-4 rounded-xl text-sm font-semibold bg-teal-600 hover:bg-teal-500 text-white transition-colors'
              : 'w-full py-4 rounded-xl text-sm font-semibold bg-slate-700 text-gray-500 cursor-not-allowed'
          }
        >
          {isAlreadyCompleted
            ? lang === 'fr' ? '✓ Parcours complété — 100% !' : '✓ Path completed — 100%!'
            : lang === 'fr' ? 'Terminer le parcours →' : 'Complete the journey →'}
        </button>
      </div>
    </div>
  )
}
