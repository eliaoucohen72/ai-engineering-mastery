import { useProgress } from '../contexts/progress'
import { useLanguage } from '../contexts/language'
import { levels } from '../content/levels'
import LevelCard from '../components/level/LevelCard'

const KEY_INSIGHT_ITEM = {
  id: 9,
  badge: 'KI',
  label: { en: 'Key Insight — The Multiplayer Effect', fr: 'Key Insight — Le Multiplayer Effect' },
}

const LEVEL_ITEMS = [
  ...levels.map((l) => ({ id: l.id, badge: String(l.id), label: l.title })),
  KEY_INSIGHT_ITEM,
]

export default function HomePage() {
  const { levelState } = useProgress()
  const { lang } = useLanguage()

  const completedCount = levels.filter((l) => levelState(l.id).status === 'completed').length
  const allDone = completedCount === levels.length

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-white mb-2">
        {lang === 'fr' ? "Parcours d'apprentissage" : 'Learning Path'}
      </h2>
      <p className="text-gray-400 text-sm mb-6">
        {lang === 'fr'
          ? "Progressez à travers les 8 niveaux de l'ingénierie agentique."
          : 'Progress through the 8 levels of agentic engineering.'}
      </p>

      {allDone ? (
        <div className="mb-8 border border-green-600/40 bg-green-600/10 rounded-xl p-5">
          <h3 className="text-green-400 font-semibold mb-1">
            {lang === 'fr' ? '🎉 Vous avez parcouru les 8 niveaux !' : '🎉 You completed all 8 levels!'}
          </h3>
          <p className="text-gray-300 text-sm">
            {lang === 'fr'
              ? "Relisez vos réflexions et livrables dans chaque niveau : ce sont les traces concrètes de ce que vous avez appris. La vraie maîtrise vient maintenant de la pratique quotidienne."
              : 'Revisit your reflections and deliverables in each level — they are the concrete record of what you learned. Real mastery now comes from daily practice.'}
          </p>
        </div>
      ) : (
        <div className="mb-8">
          <div className="flex justify-between text-xs text-gray-400 mb-1">
            <span>{lang === 'fr' ? 'Progression' : 'Progress'}</span>
            <span>
              {completedCount} / {levels.length}
            </span>
          </div>
          <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-teal-600 transition-all"
              style={{ width: `${(completedCount / levels.length) * 100}%` }}
            />
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {LEVEL_ITEMS.map(({ id, badge, label }) => (
          <LevelCard
            key={id}
            id={id}
            badge={badge}
            label={label[lang]}
            status={levelState(id).status}
          />
        ))}
      </div>
    </div>
  )
}
