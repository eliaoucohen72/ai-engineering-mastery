import { Link, useLocation } from 'react-router-dom'
import ProgressBar from './ProgressBar'
import { useLanguage } from '../../contexts/LanguageContext'

export default function Header() {
  const { lang, setLang } = useLanguage()
  const { pathname } = useLocation()
  const isAssessment = pathname === '/assessment'

  return (
    <header className="bg-slate-900 border-b border-slate-700 px-4 py-3 flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <Link to="/" className="text-teal-600 font-bold text-lg tracking-tight hover:text-teal-500 transition-colors">
          AI Engineering Mastery
        </Link>
        <div className="flex items-center gap-2">
          {!isAssessment && (
            <Link
              to="/settings"
              className="text-gray-500 hover:text-gray-300 text-sm px-2 py-1 transition-colors"
              aria-label="Settings"
            >
              ⚙
            </Link>
          )}
          <button
            onClick={() => setLang(lang === 'en' ? 'fr' : 'en')}
            className="text-sm font-medium text-gray-300 hover:text-white border border-slate-600 hover:border-teal-600 px-3 py-1 rounded transition-colors"
          >
            {lang === 'en' ? 'FR' : 'EN'}
          </button>
        </div>
      </div>
      <ProgressBar />
    </header>
  )
}
