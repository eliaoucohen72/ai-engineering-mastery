import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useProgress } from '../contexts/progress'
import { useLanguage } from '../contexts/language'
import { useSettings, DEFAULT_GROQ_MODEL } from '../contexts/settings'
import { testConnection, coachErrorMessage } from '../services/coach'
import Modal from '../components/shared/Modal'

type TestState = { status: 'idle' | 'testing' | 'ok' | 'error'; message: string }

export default function SettingsPage() {
  const { resetProgress } = useProgress()
  const { lang } = useLanguage()
  const { groqKey, setGroqKey, groqModel, setGroqModel } = useSettings()
  const navigate = useNavigate()
  const [showResetModal, setShowResetModal] = useState(false)
  const [keyDraft, setKeyDraft] = useState(groqKey)
  const [modelDraft, setModelDraft] = useState(groqModel)
  const [test, setTest] = useState<TestState>({ status: 'idle', message: '' })

  function handleSaveCoach() {
    setGroqKey(keyDraft.trim())
    setGroqModel(modelDraft.trim() || DEFAULT_GROQ_MODEL)
    setTest({ status: 'idle', message: '' })
  }

  async function handleTest() {
    const key = keyDraft.trim()
    const model = modelDraft.trim() || DEFAULT_GROQ_MODEL
    setTest({ status: 'testing', message: '' })
    try {
      await testConnection(key, model)
      setGroqKey(key)
      setGroqModel(model)
      setTest({ status: 'ok', message: lang === 'fr' ? 'Connexion réussie — coach prêt.' : 'Connection OK — coach ready.' })
    } catch (err) {
      setTest({ status: 'error', message: coachErrorMessage(err, lang) })
    }
  }

  function handleReset() {
    resetProgress()
    setShowResetModal(false)
    navigate('/')
  }

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <Link to="/" className="text-teal-600 hover:text-teal-400 text-sm inline-block">
        ← {lang === 'fr' ? 'Retour au dashboard' : 'Back to dashboard'}
      </Link>

      <h2 className="text-xl font-bold text-white">
        {lang === 'fr' ? 'Paramètres' : 'Settings'}
      </h2>

      {/* Coach IA (Groq) */}
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 space-y-3">
        <div>
          <p className="text-white text-sm font-medium">
            {lang === 'fr' ? 'Coach IA (Groq)' : 'AI Coach (Groq)'}
          </p>
          <p className="text-gray-500 text-xs mt-0.5">
            {lang === 'fr'
              ? 'Votre clé Groq est requise pour que le coach évalue vos exercices. Elle reste dans votre navigateur (localStorage) et n’est jamais envoyée ailleurs qu’à Groq.'
              : 'Your Groq key is required for the coach to evaluate your exercises. It stays in your browser (localStorage) and is only ever sent to Groq.'}
          </p>
        </div>

        <label className="block">
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
            {lang === 'fr' ? 'Clé API Groq' : 'Groq API key'}
          </span>
          <input
            type="password"
            value={keyDraft}
            onChange={(e) => setKeyDraft(e.target.value)}
            placeholder="gsk_..."
            autoComplete="off"
            className="w-full mt-1 bg-slate-900 border border-slate-600 rounded-lg p-2.5 text-sm text-gray-200 placeholder-gray-600 focus:border-teal-600 focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
            {lang === 'fr' ? 'Modèle' : 'Model'}
          </span>
          <input
            type="text"
            value={modelDraft}
            onChange={(e) => setModelDraft(e.target.value)}
            placeholder={DEFAULT_GROQ_MODEL}
            className="w-full mt-1 bg-slate-900 border border-slate-600 rounded-lg p-2.5 text-sm text-gray-200 placeholder-gray-600 focus:border-teal-600 focus:outline-none"
          />
        </label>

        <div className="flex gap-2">
          <button
            onClick={handleSaveCoach}
            className="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-sm transition-colors"
          >
            {lang === 'fr' ? 'Enregistrer' : 'Save'}
          </button>
          <button
            onClick={handleTest}
            disabled={test.status === 'testing' || !keyDraft.trim()}
            className="px-4 py-2 rounded-lg border border-slate-600 text-gray-300 text-sm hover:bg-slate-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {test.status === 'testing'
              ? lang === 'fr' ? 'Test…' : 'Testing…'
              : lang === 'fr' ? 'Tester la connexion' : 'Test connection'}
          </button>
        </div>

        {test.status === 'ok' && <p className="text-green-400 text-xs">{test.message}</p>}
        {test.status === 'error' && <p className="text-red-400 text-xs">{test.message}</p>}
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-xl divide-y divide-slate-700">
        {/* Retake assessment */}
        <div className="p-4 flex items-center justify-between">
          <div>
            <p className="text-white text-sm font-medium">
              {lang === 'fr' ? "Refaire l'auto-évaluation" : 'Retake self-assessment'}
            </p>
            <p className="text-gray-500 text-xs mt-0.5">
              {lang === 'fr' ? 'Obtenez une nouvelle suggestion de niveau de départ.' : 'Get a new suggested starting level.'}
            </p>
          </div>
          <Link
            to="/assessment"
            className="px-4 py-2 rounded-lg border border-slate-600 text-gray-300 text-sm hover:bg-slate-700 transition-colors shrink-0 ml-4"
          >
            {lang === 'fr' ? 'Refaire' : 'Retake'}
          </Link>
        </div>

        {/* Reset progress */}
        <div className="p-4 flex items-center justify-between">
          <div>
            <p className="text-white text-sm font-medium">
              {lang === 'fr' ? 'Réinitialiser la progression' : 'Reset progress'}
            </p>
            <p className="text-gray-500 text-xs mt-0.5">
              {lang === 'fr' ? 'Efface toute votre progression. Irréversible.' : 'Erases all your progress. Irreversible.'}
            </p>
          </div>
          <button
            onClick={() => setShowResetModal(true)}
            className="px-4 py-2 rounded-lg border border-red-600/50 text-red-400 text-sm hover:bg-red-600/10 transition-colors shrink-0 ml-4"
          >
            {lang === 'fr' ? 'Réinitialiser' : 'Reset'}
          </button>
        </div>
      </div>

      {showResetModal && (
        <Modal
          title={lang === 'fr' ? 'Réinitialiser la progression ?' : 'Reset progress?'}
          message={lang === 'fr'
            ? 'Cette action effacera toute votre progression. Elle est irréversible.'
            : 'This will erase all your progress. This action cannot be undone.'}
          confirmLabel={lang === 'fr' ? 'Oui, réinitialiser' : 'Yes, reset'}
          cancelLabel={lang === 'fr' ? 'Annuler' : 'Cancel'}
          onConfirm={handleReset}
          onCancel={() => setShowResetModal(false)}
        />
      )}
    </div>
  )
}
