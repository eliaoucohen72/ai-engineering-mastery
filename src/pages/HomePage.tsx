import { useProgress } from '../contexts/ProgressContext'
import { useLanguage } from '../contexts/LanguageContext'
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

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-white mb-2">
        {lang === 'fr' ? "Parcours d'apprentissage" : 'Learning Path'}
      </h2>
      <p className="text-gray-400 text-sm mb-8">
        {lang === 'fr'
          ? "Progressez à travers les 8 niveaux de l'ingénierie agentique."
          : 'Progress through the 8 levels of agentic engineering.'}
      </p>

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
