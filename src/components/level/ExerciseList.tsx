import type { Level } from '../../content/types'
import { useProgress } from '../../contexts/progress'
import ExerciseBlock from './ExerciseBlock'

type Props = {
  level: Level
  lang: 'en' | 'fr'
}

/** Affiche tous les exercices d'un niveau, du plus simple au plus avancé, avec leur état. */
export default function ExerciseList({ level, lang }: Props) {
  const { exerciseProgress } = useProgress()

  if (level.exercises.length === 0) return null

  const coreCount = level.exercises.filter((e) => e.difficulty === 'core').length
  const corePassed = level.exercises.filter(
    (e) => e.difficulty === 'core' && exerciseProgress(level.id, e.id).passed
  ).length

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-teal-600 uppercase tracking-wider">
          {lang === 'fr' ? 'Exercices pratiques' : 'Practical Exercises'}
        </h3>
        <span className="text-xs text-gray-500">
          {lang === 'fr' ? 'Essentiels validés' : 'Core passed'}: {corePassed}/{coreCount}
        </span>
      </div>

      <p className="text-gray-400 text-xs">
        {lang === 'fr'
          ? 'Les exercices « Essentiel » doivent être validés par le coach pour terminer le niveau. Les autres sont optionnels.'
          : 'The “Core” exercises must be validated by the coach to complete the level. The others are optional.'}
      </p>

      <div className="space-y-5">
        {level.exercises.map((exercise) => (
          <ExerciseBlock
            key={exercise.id}
            levelId={level.id}
            levelTitle={level.title[lang]}
            exercise={exercise}
            lang={lang}
          />
        ))}
      </div>
    </section>
  )
}
