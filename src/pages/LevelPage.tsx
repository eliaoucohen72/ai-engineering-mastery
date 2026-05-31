import { useState } from 'react'
import { useParams, Navigate, Link, useNavigate } from 'react-router-dom'
import { useProgress } from '../contexts/ProgressContext'
import { useLanguage } from '../contexts/LanguageContext'
import { levels } from '../content/levels'
import LessonView from '../components/level/LessonView'
import QuizBlock from '../components/level/QuizBlock'
import ExerciseBlock from '../components/level/ExerciseBlock'

export default function LevelPage() {
  const { id } = useParams<{ id: string }>()
  const levelId = Number(id)
  const { levelState, completeQuiz, completeExercise, completeLevel } = useProgress()
  const { lang } = useLanguage()
  const navigate = useNavigate()
  const state = levelState(levelId)
  const level = levels.find((l) => l.id === levelId)

  const [exerciseCompleted, setExerciseCompleted] = useState(state.exerciseCompleted)

  if (state.status === 'locked' || !level) return <Navigate to="/" replace />

  const quizDone = state.quizAnswered
  const isAlreadyCompleted = state.status === 'completed'
  const canComplete = quizDone && (level.exercise === null || exerciseCompleted)

  return (
    <div className="max-w-3xl mx-auto">
      <Link to="/" className="text-teal-600 hover:text-teal-400 text-sm mb-6 inline-block">
        ← {lang === 'fr' ? 'Retour au dashboard' : 'Back to dashboard'}
      </Link>

      <LessonView level={level} lang={lang} />

      <div className="mt-10 border-t border-slate-700 pt-8">
        <QuizBlock
          questions={level.quiz}
          lang={lang}
          onAllCorrect={() => completeQuiz(levelId)}
        />
      </div>

      {level.exercise && (
        <div className="mt-8 border-t border-slate-700 pt-8">
          <ExerciseBlock
            exercise={level.exercise}
            lang={lang}
            isCompleted={exerciseCompleted}
            onComplete={() => {
              completeExercise(levelId)
              setExerciseCompleted(true)
            }}
          />
        </div>
      )}

      <div className="mt-8 border-t border-slate-700 pt-8 space-y-2">
        <button
          onClick={() => {
            completeLevel(levelId)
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
            ? lang === 'fr' ? '✓ Niveau complété' : '✓ Level completed'
            : lang === 'fr' ? 'Terminer ce niveau →' : 'Complete this level →'}
        </button>
        {!canComplete && !isAlreadyCompleted && (
          <p className="text-gray-500 text-xs text-center">
            {lang === 'fr'
              ? "Complétez le quiz et l'exercice pour continuer."
              : 'Complete the quiz and exercise to continue.'}
          </p>
        )}
      </div>
    </div>
  )
}
