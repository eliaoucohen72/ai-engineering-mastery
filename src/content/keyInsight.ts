import type { KeyInsight } from './types'

export const keyInsight: KeyInsight = {
  title: { en: 'The Multiplayer Effect', fr: 'Le Multiplayer Effect' },
  subtitle: {
    en: 'Your output depends more than you think on the level of your teammates',
    fr: 'Votre output dépend plus que vous ne le pensez du niveau de vos coéquipiers',
  },
  intro: {
    en: "You've reached the top of the ladder. But here's the insight that often gets missed: your individual level caps out at the level of the people you work with. A Level 7 engineer paired with a Level 2 reviewer doesn't produce Level 7 output. They produce Level 2 throughput — because every PR waits at the bottleneck.",
    fr: "Vous avez atteint le sommet de l'échelle. Mais voici l'insight qui passe souvent inaperçu : votre niveau individuel est plafonné par le niveau des personnes avec qui vous travaillez. Un ingénieur de niveau 7 associé à un revieweur de niveau 2 ne produit pas un output de niveau 7. Il produit un throughput de niveau 2 — parce que chaque PR attend au goulot d'étranglement.",
  },
  content: {
    en: "A Level 7 engineer has background agents raising 8 PRs overnight while she sleeps. Her agents are pre-validated against tests and security boundaries. She arrives at 9am to a clean review queue — theoretically 8 PRs ready to merge.\n\nBut her reviewer is at Level 2. He reads each PR line-by-line manually. No automated review skill, no specialized subagents, no review harness. He can do 2 thorough PR reviews per day.\n\nTheoretical throughput: 8 PRs/day. Effective throughput for the pair: 2 PRs/day. The bottleneck isn't the engineer. It isn't the AI. It's the reviewer.\n\nLeveling up one star engineer doesn't move the needle if their reviewers, clients, or downstream teams are stuck at Level 2. The whole team has to move together. Individual leveling-up has hard ceilings.",
    fr: "Un ingénieur de niveau 7 a des agents en arrière-plan qui ouvrent 8 PRs pendant la nuit pendant qu'elle dort. Ses agents sont pré-validés contre les tests et les garde-fous de sécurité. Elle arrive à 9h avec une file de review propre — théoriquement 8 PRs prêtes à merger.\n\nMais son revieweur est au niveau 2. Il lit chaque PR ligne par ligne manuellement. Pas de Skill de review automatisée, pas de sous-agents spécialisés, pas de harness de review. Il peut faire 2 reviews de PR approfondies par jour.\n\nThroughput théorique : 8 PRs/jour. Throughput effectif pour la paire : 2 PRs/jour. Le goulot d'étranglement n'est pas l'ingénieure. Ce n'est pas l'IA. C'est le revieweur.\n\nFaire monter en niveau un ingénieur star ne change rien si ses revieweurs, clients ou équipes en aval sont bloqués au niveau 2. Toute l'équipe doit avancer ensemble. La montée en niveau individuelle a des plafonds durs.",
  },
  reflectionPrompt: {
    en: "Where is your team's bottleneck today? Is it in review? In deployment? In the client's ability to consume your output? In a downstream team's process?",
    fr: "Où se situe le goulot d'étranglement de votre équipe aujourd'hui ? Est-il dans la review ? Dans le déploiement ? Dans la capacité du client à consommer votre output ? Dans le processus d'une équipe en aval ?",
  },
  quiz: [
    {
      question: {
        en: "A Level 7 engineer's background agents produce 8 PRs overnight. Her reviewer is at Level 2 and can review 2 PRs per day. What is the effective throughput of the pair?",
        fr: "Les agents en arrière-plan d'un ingénieur de niveau 7 produisent 8 PRs pendant la nuit. Son revieweur est au niveau 2 et peut reviewer 2 PRs par jour. Quel est le throughput effectif de la paire ?",
      },
      options: {
        en: [
          "8 PRs/day — the engineer's output sets the pace",
          "5 PRs/day — they split the difference",
          "2 PRs/day — the reviewer is the bottleneck",
          "0 PRs/day — the mismatch causes a breakdown",
        ],
        fr: [
          "8 PRs/jour — l'output de l'ingénieure donne le rythme",
          "5 PRs/jour — ils font la moyenne",
          "2 PRs/jour — le revieweur est le goulot d'étranglement",
          "0 PRs/jour — le décalage cause un arrêt",
        ],
      },
      correctIndex: 2,
      explanation: {
        en: "The effective throughput of any system is determined by its bottleneck, not its fastest component. No matter how fast the engineer produces PRs, they can only be merged at the rate the reviewer can process them. The reviewer at Level 2 is the constraint — and investing further in the Level 7 engineer's setup yields zero additional throughput until the reviewer bottleneck is addressed.",
        fr: "Le throughput effectif de tout système est déterminé par son goulot d'étranglement, pas par son composant le plus rapide. Peu importe à quelle vitesse l'ingénieure produit des PRs, elles ne peuvent être mergées qu'au rythme auquel le revieweur peut les traiter. Le revieweur au niveau 2 est la contrainte — et investir davantage dans le setup de l'ingénieure de niveau 7 ne produit aucun throughput supplémentaire jusqu'à ce que le goulot d'étranglement du revieweur soit adressé.",
      },
    },
    {
      question: {
        en: "What is the primary implication of the Multiplayer Effect for a team trying to increase AI-assisted development throughput?",
        fr: "Quelle est la principale implication du Multiplayer Effect pour une équipe qui essaie d'augmenter son throughput de développement assisté par IA ?",
      },
      options: {
        en: [
          "Only the most senior engineers need to level up",
          "The whole team needs to move together — individual leveling-up has hard ceilings set by the lowest-level bottleneck in the workflow",
          "The solution is to replace human reviewers with AI reviewers entirely",
          "The problem can be solved by giving the Level 7 engineer more background agents",
        ],
        fr: [
          "Seuls les ingénieurs les plus seniors ont besoin de monter en niveau",
          "Toute l'équipe doit avancer ensemble — la montée en niveau individuelle a des plafonds durs fixés par le goulot d'étranglement de plus bas niveau dans le workflow",
          "La solution est de remplacer entièrement les revieweurs humains par des revieweurs IA",
          "Le problème peut être résolu en donnant à l'ingénieure de niveau 7 plus d'agents en arrière-plan",
        ],
      },
      correctIndex: 1,
      explanation: {
        en: "This is the core insight of the Multiplayer Effect. Investing only in your top performers creates a faster input with the same bottleneck — throughput doesn't improve. The leverage is in identifying the actual bottleneck (review, deployment, client consumption, downstream team) and leveling up that constraint specifically.",
        fr: "C'est l'insight central du Multiplayer Effect. Investir uniquement dans vos meilleurs performers crée une entrée plus rapide avec le même goulot d'étranglement — le throughput ne s'améliore pas. Le levier est dans l'identification du vrai goulot d'étranglement (review, déploiement, consommation par le client, équipe en aval) et la montée en niveau spécifique de cette contrainte.",
      },
    },
  ],
}
