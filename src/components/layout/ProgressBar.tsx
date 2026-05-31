import { useProgress } from '../../contexts/ProgressContext'

export default function ProgressBar() {
  const { appState } = useProgress()
  const completed = Object.values(appState.levels).filter(
    (l) => l.status === 'completed'
  ).length
  const pct = Math.round((completed / 9) * 100)

  return (
    <div className="w-full">
      <div className="flex justify-between text-xs text-gray-400 mb-1">
        <span>Progression</span>
        <span>{pct}%</span>
      </div>
      <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-teal-600 rounded-full transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
