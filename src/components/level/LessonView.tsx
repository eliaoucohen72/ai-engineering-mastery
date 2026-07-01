import type { Level } from '../../content/types'

type Props = {
  level: Level
  lang: 'en' | 'fr'
}

export default function LessonView({ level, lang }: Props) {
  return (
    <article className="space-y-8">
      {/* En-tête */}
      <header>
        <span className="text-xs font-semibold text-teal-600 uppercase tracking-wider">
          {level.groupLabel[lang]}
        </span>
        <h2 className="text-2xl font-bold text-white mt-1">{level.title[lang]}</h2>
        <p className="text-gray-400 text-sm mt-1">{level.subtitle[lang]}</p>
      </header>

      {/* Intro */}
      <section>
        <p className="text-gray-200 leading-relaxed">{level.intro[lang]}</p>
      </section>

      {/* Ce que ça ressemble */}
      <section>
        <h3 className="text-sm font-semibold text-teal-600 uppercase tracking-wider mb-3">
          {lang === 'fr' ? 'Ce que ça ressemble' : 'What It Looks Like'}
        </h3>
        <ul className="space-y-2">
          {level.whatItLooksLike[lang].map((item, i) => (
            <li key={i} className="flex gap-3 text-gray-300 text-sm">
              <span className="text-teal-600 shrink-0 mt-0.5">→</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Pourquoi ça change tout */}
      {level.whyItMatters && (
        <section>
          <h3 className="text-sm font-semibold text-teal-600 uppercase tracking-wider mb-3">
            {lang === 'fr' ? 'Pourquoi ça change tout' : 'Why It Matters'}
          </h3>
          <p className="text-gray-200 leading-relaxed whitespace-pre-line">{level.whyItMatters[lang]}</p>
        </section>
      )}

      {/* Le plafond (conditionnel) */}
      {level.ceiling && (
        <section className="border border-amber-600/30 bg-amber-600/5 rounded-xl p-4">
          <h3 className="text-sm font-semibold text-amber-500 uppercase tracking-wider mb-2">
            {lang === 'fr' ? 'Le plafond' : 'The Ceiling'}
          </h3>
          <p className="text-gray-300 text-sm leading-relaxed">{level.ceiling[lang]}</p>
        </section>
      )}

      {/* Exemple concret */}
      <section>
        <h3 className="text-sm font-semibold text-teal-600 uppercase tracking-wider mb-3">
          {lang === 'fr' ? 'Exemple concret' : 'Concrete Example'}
        </h3>
        <div className="space-y-3">
          <div className="bg-slate-800 rounded-xl p-4">
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
              {lang === 'fr' ? 'Situation' : 'Setup'}
            </span>
            <p className="text-gray-300 text-sm mt-1 leading-relaxed">{level.example.setup[lang]}</p>
          </div>
          <div className="bg-slate-800 rounded-xl p-4">
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
              {lang === 'fr' ? 'Résultat' : 'Outcome'}
            </span>
            <p className="text-gray-300 text-sm mt-1 leading-relaxed">{level.example.outcome[lang]}</p>
          </div>
        </div>
      </section>

      {/* Erreurs courantes */}
      {level.commonMistakes && (
        <section>
          <h3 className="text-sm font-semibold text-amber-500 uppercase tracking-wider mb-3">
            {lang === 'fr' ? 'Erreurs courantes' : 'Common Mistakes'}
          </h3>
          <ul className="space-y-2">
            {level.commonMistakes[lang].map((item, i) => (
              <li key={i} className="flex gap-3 text-gray-300 text-sm">
                <span className="text-amber-500 shrink-0 mt-0.5">✗</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Conseils pratiques */}
      {level.practicalTips && (
        <section>
          <h3 className="text-sm font-semibold text-teal-600 uppercase tracking-wider mb-3">
            {lang === 'fr' ? 'Conseils pratiques' : 'Practical Tips'}
          </h3>
          <ul className="space-y-2">
            {level.practicalTips[lang].map((item, i) => (
              <li key={i} className="flex gap-3 text-gray-300 text-sm">
                <span className="text-teal-600 shrink-0 mt-0.5">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Aller plus loin */}
      {level.goingDeeper && (
        <section className="border border-slate-600 bg-slate-800/50 rounded-xl p-4">
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">
            {lang === 'fr' ? 'Pour vraiment maîtriser ce niveau' : 'To Truly Master This Level'}
          </h3>
          <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-line">{level.goingDeeper[lang]}</p>
        </section>
      )}

      {/* À retenir */}
      {level.recap && (
        <section className="border border-teal-600/30 bg-teal-600/5 rounded-xl p-4">
          <h3 className="text-sm font-semibold text-teal-400 uppercase tracking-wider mb-3">
            {lang === 'fr' ? 'À retenir' : 'Key Takeaways'}
          </h3>
          <ul className="space-y-2">
            {level.recap[lang].map((item, i) => (
              <li key={i} className="flex gap-3 text-gray-200 text-sm">
                <span className="text-teal-400 shrink-0 mt-0.5">★</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Outils */}
      <section>
        <h3 className="text-sm font-semibold text-teal-600 uppercase tracking-wider mb-3">
          {lang === 'fr' ? 'Outils & concepts' : 'Tools & Concepts'}
        </h3>
        <div className="flex flex-wrap gap-2">
          {level.tools.map((tool) => (
            <span
              key={tool}
              className="px-3 py-1 bg-slate-700 text-gray-300 text-xs rounded-full border border-slate-600"
            >
              {tool}
            </span>
          ))}
        </div>
      </section>
    </article>
  )
}
