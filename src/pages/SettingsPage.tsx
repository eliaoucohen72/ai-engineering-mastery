import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useProgress } from '../contexts/ProgressContext'
import { useLanguage } from '../contexts/LanguageContext'
import Modal from '../components/shared/Modal'

export default function SettingsPage() {
  const { resetProgress } = useProgress()
  const { lang } = useLanguage()
  const navigate = useNavigate()
  const [showResetModal, setShowResetModal] = useState(false)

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
