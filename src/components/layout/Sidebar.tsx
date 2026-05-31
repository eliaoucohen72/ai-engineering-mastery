import { Link } from 'react-router-dom'
import { clsx } from 'clsx'
import { useProgress } from '../../contexts/ProgressContext'
import { useLanguage } from '../../contexts/LanguageContext'
import { levels } from '../../content/levels'

const KEY_INSIGHT_ITEM = { id: 9, label: { en: 'Key Insight', fr: 'Key Insight' } }

const SIDEBAR_ITEMS = [
  ...levels.map((l) => ({ id: l.id, label: l.title })),
  KEY_INSIGHT_ITEM,
]

export default function Sidebar() {
  const { levelState } = useProgress()
  const { lang } = useLanguage()

  return (
    <nav className="hidden md:flex flex-col w-64 min-h-0 bg-slate-800 border-r border-slate-700 p-4 gap-1 overflow-y-auto shrink-0">
      {SIDEBAR_ITEMS.map(({ id, label }) => {
        const state = levelState(id)
        const isLocked = state.status === 'locked'
        const isCompleted = state.status === 'completed'
        const isCurrent = state.status === 'in_progress'
        const to = id === 9 ? '/key-insight' : `/level/${id}`

        const inner = (
          <>
            <span className="text-xs w-4 shrink-0 text-center">
              {isCompleted ? '✓' : isLocked ? '🔒' : '→'}
            </span>
            <span className="truncate text-xs">{label[lang]}</span>
          </>
        )

        const itemClass = clsx(
          'flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors',
          {
            'text-gray-500 opacity-50 cursor-not-allowed': isLocked,
            'bg-teal-600/10 text-teal-400 border border-teal-600/30 font-medium': isCurrent,
            'text-gray-300 hover:text-white hover:bg-slate-700': isCompleted,
          }
        )

        if (isLocked) {
          return <div key={id} className={itemClass}>{inner}</div>
        }

        return (
          <Link key={id} to={to} className={clsx('block no-underline', itemClass)}>
            {inner}
          </Link>
        )
      })}
    </nav>
  )
}
