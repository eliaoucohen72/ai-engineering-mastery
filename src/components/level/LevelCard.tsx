import { Link } from 'react-router-dom'
import { clsx } from 'clsx'
import type { LevelStatus } from '../../content/types'

type Props = {
  id: number
  badge: string
  label: string
  status: LevelStatus
}

export default function LevelCard({ id, badge, label, status }: Props) {
  const isLocked = status === 'locked'
  const isCompleted = status === 'completed'
  const isCurrent = status === 'in_progress'

  const content = (
    <div
      className={clsx(
        'flex flex-col gap-3 p-4 rounded-xl border transition-all',
        {
          'border-slate-700 opacity-50 cursor-not-allowed': isLocked,
          'border-teal-600 bg-teal-600/10 shadow-lg shadow-teal-900/20': isCurrent,
          'border-slate-600 hover:border-slate-500 hover:bg-slate-800/50 cursor-pointer': isCompleted,
        }
      )}
    >
      <span
        className={clsx(
          'w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold shrink-0',
          {
            'bg-slate-700 text-gray-500': isLocked,
            'bg-teal-600 text-white': isCurrent,
            'bg-slate-700 text-teal-400': isCompleted,
          }
        )}
      >
        {isCompleted ? '✓' : badge}
      </span>

      <span
        className={clsx('text-sm font-medium leading-snug', {
          'text-gray-500': isLocked,
          'text-white': isCurrent,
          'text-gray-300': isCompleted,
        })}
      >
        {label}
      </span>
    </div>
  )

  if (isLocked) return content

  return (
    <Link to={id === 9 ? '/key-insight' : `/level/${id}`} className="block no-underline">
      {content}
    </Link>
  )
}
