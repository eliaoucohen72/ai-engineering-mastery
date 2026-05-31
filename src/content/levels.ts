import type { Level } from './types'

export const levels: Level[] = [
  // ─── NIVEAU 1 — Tab Complete & Agent IDE ───────────────────────────────────
  {
    id: 1,
    title: { en: 'Tab Complete & Agent IDE', fr: 'Complétion automatique & Agent IDE' },
    subtitle: { en: 'The Foundation', fr: 'Les Fondations' },
    groupLabel: { en: 'FOUNDATION', fr: 'FONDATION' },
    intro: {
      en: "The starting point for AI-assisted development. Level 1 is autocomplete — the AI fills in what comes next as you type. Level 2 is the leap into Agent IDE: a chat interface that can read your codebase, reason across multiple files, and make coordinated edits based on your instructions. These two levels are where most developers live today.",
      fr: "Le point de départ du développement assisté par IA. Le niveau 1, c'est l'autocomplète — l'IA anticipe ce que vous allez écrire et le propose en temps réel. Le niveau 2 est le saut vers l'Agent IDE : une interface de chat qui peut lire votre codebase, raisonner sur plusieurs fichiers à la fois, et effectuer des modifications coordonnées sur instruction. Ces deux niveaux sont là où vivent la plupart des développeurs aujourd'hui.",
    },
    whatItLooksLike: {
      en: [
        'Press Tab to accept line-by-line code suggestions as you type',
        'Open a chat panel in your IDE and describe what you want to change',
        'The AI reads context from your open files and proposes multi-file edits',
        'Use "plan mode" — the AI writes a step-by-step plan before executing any changes, so you can review intent before it acts',
      ],
      fr: [
        "Appuyer sur Tab pour accepter les suggestions de code ligne par ligne pendant la frappe",
        "Ouvrir un panneau de chat dans l'IDE et décrire ce que l'on veut modifier",
        "L'IA lit le contexte de vos fichiers ouverts et propose des modifications multi-fichiers",
        "Utiliser le \"plan mode\" — l'IA rédige un plan étape par étape avant d'exécuter les changements, pour que vous puissiez valider l'intention avant l'action",
      ],
    },
    ceiling: {
      en: "The model only helps with what it can see — and it often sees the wrong context, or too much of it at once. Cursor connects chat to your codebase, but if the relevant files aren't in context, the AI operates blind. This is why Levels 3+ exist: to engineer what the model sees.",
      fr: "Le modèle n'aide qu'avec ce qu'il peut voir — et souvent il voit le mauvais contexte, ou trop du bon contexte à la fois. Cursor connecte le chat à votre codebase, mais si les fichiers pertinents ne sont pas dans le contexte, l'IA travaille à l'aveugle. C'est pourquoi les niveaux 3+ existent : pour ingénier ce que le modèle voit.",
    },
    example: {
      setup: {
        en: "A developer asks Cursor to refactor an authentication module. Cursor sees the module file and proposes a clean refactor.",
        fr: "Un développeur demande à Cursor de refactoriser un module d'authentification. Cursor voit le fichier du module et propose un refactoring propre.",
      },
      outcome: {
        en: "The refactor compiles and looks correct. But Cursor missed three other files that import the auth module with now-broken signatures. The code merges, then breaks production at deploy. No warning, no error at write time — just a runtime failure.",
        fr: "Le code compile et semble correct. Mais Cursor a raté trois autres fichiers qui importent ce module avec des signatures désormais cassées. Le code est mergé, puis casse la production au déploiement. Pas d'avertissement, pas d'erreur à l'écriture — juste une panne en runtime.",
      },
    },
    tools: ['GitHub Copilot', 'Cursor', 'Windsurf', 'Claude Code (basic mode)', 'Plan mode'],
    quiz: [
      {
        question: {
          en: 'What does "plan mode" do in an Agent IDE like Cursor or Claude Code?',
          fr: 'Que fait le "plan mode" dans un Agent IDE comme Cursor ou Claude Code ?',
        },
        options: {
          en: [
            'It automatically tests your code before applying changes',
            'It generates a step-by-step plan for you to review before any edits are made',
            'It connects your IDE to a remote AI server for faster responses',
            'It limits the AI to editing only one file at a time',
          ],
          fr: [
            "Il teste automatiquement votre code avant d'appliquer des changements",
            "Il génère un plan étape par étape que vous pouvez valider avant toute modification",
            "Il connecte votre IDE à un serveur AI distant pour des réponses plus rapides",
            "Il limite l'IA à modifier un seul fichier à la fois",
          ],
        },
        correctIndex: 1,
        explanation: {
          en: "Plan mode separates intention from execution. The AI writes a plan describing what it will do — which files it will touch and why — so you can catch misunderstandings before any code is changed. It's especially valuable for multi-file operations.",
          fr: "Le plan mode sépare l'intention de l'exécution. L'IA rédige un plan décrivant ce qu'elle compte faire — quels fichiers elle va toucher et pourquoi — pour que vous puissiez détecter les malentendus avant que le code soit modifié. Particulièrement précieux pour les opérations multi-fichiers.",
        },
      },
      {
        question: {
          en: "A developer uses Cursor to refactor a module and the AI produces clean-looking code. What's the most likely hidden risk at Level 1-2?",
          fr: "Un développeur utilise Cursor pour refactoriser un module, et l'IA produit du code qui semble propre. Quel est le risque caché le plus probable aux niveaux 1-2 ?",
        },
        options: {
          en: [
            "The AI will refuse to edit files it didn't create",
            "The AI may miss files that reference the changed module, silently breaking their imports",
            "Cursor will automatically revert the changes after 24 hours",
            "The refactor will only work if the developer is using TypeScript",
          ],
          fr: [
            "L'IA refusera de modifier des fichiers qu'elle n'a pas créés",
            "L'IA peut rater les fichiers qui référencent le module modifié, cassant silencieusement leurs imports",
            "Cursor annulera automatiquement les changements après 24 heures",
            "Le refactoring ne fonctionnera que si le développeur utilise TypeScript",
          ],
        },
        correctIndex: 1,
        explanation: {
          en: "This is the core ceiling of Levels 1-2: the model only helps with what it can see. If relevant files aren't in its context window, the AI works blind — producing locally correct code that breaks dependencies it doesn't know about.",
          fr: "C'est le plafond fondamental des niveaux 1-2 : le modèle n'aide qu'avec ce qu'il peut voir. Si les fichiers pertinents ne sont pas dans sa fenêtre de contexte, l'IA travaille à l'aveugle — produisant du code localement correct qui casse des dépendances qu'elle ne connaît pas.",
        },
      },
      {
        question: {
          en: 'Which of the following is NOT a capability introduced at Level 1-2?',
          fr: "Laquelle de ces capacités N'EST PAS introduite aux niveaux 1-2 ?",
        },
        options: {
          en: [
            'Tab-based code autocomplete',
            'Multi-file coordinated edits via chat',
            'Persistent rules that survive across sessions',
            'Step-by-step planning before code execution',
          ],
          fr: [
            "Autocomplète de code à la tabulation",
            "Modifications coordonnées multi-fichiers via le chat",
            "Règles persistantes qui survivent entre les sessions",
            "Planification étape par étape avant l'exécution du code",
          ],
        },
        correctIndex: 2,
        explanation: {
          en: "Persistent rules — like those in CLAUDE.md — are a Level 3 (Context Engineering) concept. Levels 1-2 work within a single session's context without any mechanism to encode durable instructions for the AI.",
          fr: "Les règles persistantes — comme celles dans CLAUDE.md — sont un concept du niveau 3 (Context Engineering). Les niveaux 1-2 fonctionnent dans le contexte d'une seule session, sans mécanisme pour encoder des instructions durables pour l'IA.",
        },
      },
    ],
    exercise: {
      context: {
        en: "You'll install an Agent IDE and use it to make a real multi-file change with plan mode enabled.",
        fr: "Vous allez installer un Agent IDE et l'utiliser pour effectuer une vraie modification multi-fichiers avec le plan mode activé.",
      },
      steps: {
        en: [
          "Install Cursor or Claude Code if you haven't already.",
          "Open an existing project you know well — it doesn't need to be complex.",
          'Enable plan mode (in Cursor: toggle "plan" before submitting; in Claude Code: use `/plan`).',
          'Ask the AI to add a new small feature or refactor a module that has multiple consumers.',
          'Read the plan the AI produces before accepting. Note which files it intends to touch.',
          "Execute the plan. Then manually check files it didn't mention — are they still consistent?",
        ],
        fr: [
          "Installez Cursor ou Claude Code si ce n'est pas encore fait.",
          "Ouvrez un projet existant que vous connaissez bien — pas besoin qu'il soit complexe.",
          "Activez le plan mode (dans Cursor : activez \"plan\" avant de soumettre ; dans Claude Code : utilisez `/plan`).",
          "Demandez à l'IA d'ajouter une petite nouvelle fonctionnalité ou de refactoriser un module qui a plusieurs consommateurs.",
          "Lisez le plan produit par l'IA avant d'accepter. Notez quels fichiers il prévoit de toucher.",
          "Exécutez le plan. Vérifiez ensuite manuellement les fichiers qu'il n'a pas mentionnés — sont-ils toujours cohérents ?",
        ],
      },
      expectedOutcome: {
        en: "You directly observe what the AI sees (and doesn't see) in your codebase. This is the foundation for everything that follows.",
        fr: "Vous observez directement ce que l'IA voit (et ne voit pas) dans votre codebase. C'est la fondation de tout ce qui suit.",
      },
    },
  },

  // ─── NIVEAU 2 — Tab Complete & Agent IDE (Part 2) ──────────────────────────
  {
    id: 2,
    title: { en: 'Tab Complete & Agent IDE', fr: 'Complétion automatique & Agent IDE' },
    subtitle: { en: 'The Foundation — Part 2', fr: 'Les Fondations — Partie 2' },
    groupLabel: { en: 'FOUNDATION', fr: 'FONDATION' },
    intro: {
      en: "Levels 1 and 2 form the same foundational shift. Having worked through Level 1, you've experienced autocomplete and chat-in-IDE. Level 2 is your first practical milestone: you've used plan mode on a real project and observed what the AI sees — and what it misses. This is the foundation for everything that follows.",
      fr: "Les niveaux 1 et 2 forment le même changement fondamental. Après avoir travaillé le niveau 1, vous avez expérimenté l'autocomplète et le chat-in-IDE. Le niveau 2 est votre premier jalon pratique : vous avez utilisé le plan mode sur un vrai projet et observé ce que l'IA voit — et ce qu'elle rate. C'est la fondation de tout ce qui suit.",
    },
    whatItLooksLike: {
      en: [
        'Press Tab to accept line-by-line code suggestions as you type',
        'Open a chat panel in your IDE and describe what you want to change',
        'The AI reads context from your open files and proposes multi-file edits',
        'Use "plan mode" — the AI writes a step-by-step plan before executing any changes, so you can review intent before it acts',
      ],
      fr: [
        "Appuyer sur Tab pour accepter les suggestions de code ligne par ligne pendant la frappe",
        "Ouvrir un panneau de chat dans l'IDE et décrire ce que l'on veut modifier",
        "L'IA lit le contexte de vos fichiers ouverts et propose des modifications multi-fichiers",
        "Utiliser le \"plan mode\" — l'IA rédige un plan étape par étape avant d'exécuter les changements, pour que vous puissiez valider l'intention avant l'action",
      ],
    },
    ceiling: {
      en: "The model only helps with what it can see — and it often sees the wrong context, or too much of it at once. This is why Levels 3+ exist: to engineer what the model sees.",
      fr: "Le modèle n'aide qu'avec ce qu'il peut voir — et souvent il voit le mauvais contexte, ou trop du bon contexte à la fois. C'est pourquoi les niveaux 3+ existent : pour ingénier ce que le modèle voit.",
    },
    example: {
      setup: {
        en: "A developer asks Cursor to refactor an authentication module. Cursor sees the module file and proposes a clean refactor.",
        fr: "Un développeur demande à Cursor de refactoriser un module d'authentification. Cursor voit le fichier du module et propose un refactoring propre.",
      },
      outcome: {
        en: "The refactor compiles and looks correct. But Cursor missed three other files that import the auth module with now-broken signatures. The code merges, then breaks production at deploy.",
        fr: "Le code compile et semble correct. Mais Cursor a raté trois autres fichiers qui importent ce module avec des signatures désormais cassées. Le code est mergé, puis casse la production au déploiement.",
      },
    },
    tools: ['GitHub Copilot', 'Cursor', 'Windsurf', 'Claude Code (basic mode)', 'Plan mode'],
    quiz: [
      {
        question: {
          en: 'What does "plan mode" do in an Agent IDE like Cursor or Claude Code?',
          fr: 'Que fait le "plan mode" dans un Agent IDE comme Cursor ou Claude Code ?',
        },
        options: {
          en: [
            'It automatically tests your code before applying changes',
            'It generates a step-by-step plan for you to review before any edits are made',
            'It connects your IDE to a remote AI server for faster responses',
            'It limits the AI to editing only one file at a time',
          ],
          fr: [
            "Il teste automatiquement votre code avant d'appliquer des changements",
            "Il génère un plan étape par étape que vous pouvez valider avant toute modification",
            "Il connecte votre IDE à un serveur AI distant pour des réponses plus rapides",
            "Il limite l'IA à modifier un seul fichier à la fois",
          ],
        },
        correctIndex: 1,
        explanation: {
          en: "Plan mode separates intention from execution. The AI writes a plan describing what it will do — which files it will touch and why — so you can catch misunderstandings before any code is changed.",
          fr: "Le plan mode sépare l'intention de l'exécution. L'IA rédige un plan décrivant ce qu'elle compte faire pour que vous puissiez détecter les malentendus avant que le code soit modifié.",
        },
      },
      {
        question: {
          en: "A developer uses Cursor to refactor a module and the AI produces clean-looking code. What's the most likely hidden risk at Level 1-2?",
          fr: "Un développeur utilise Cursor pour refactoriser un module, et l'IA produit du code qui semble propre. Quel est le risque caché le plus probable aux niveaux 1-2 ?",
        },
        options: {
          en: [
            "The AI will refuse to edit files it didn't create",
            "The AI may miss files that reference the changed module, silently breaking their imports",
            "Cursor will automatically revert the changes after 24 hours",
            "The refactor will only work if the developer is using TypeScript",
          ],
          fr: [
            "L'IA refusera de modifier des fichiers qu'elle n'a pas créés",
            "L'IA peut rater les fichiers qui référencent le module modifié, cassant silencieusement leurs imports",
            "Cursor annulera automatiquement les changements après 24 heures",
            "Le refactoring ne fonctionnera que si le développeur utilise TypeScript",
          ],
        },
        correctIndex: 1,
        explanation: {
          en: "This is the core ceiling of Levels 1-2: the model only helps with what it can see. If relevant files aren't in its context window, the AI works blind.",
          fr: "C'est le plafond fondamental des niveaux 1-2 : le modèle n'aide qu'avec ce qu'il peut voir. Si les fichiers pertinents ne sont pas dans sa fenêtre de contexte, l'IA travaille à l'aveugle.",
        },
      },
    ],
    exercise: {
      context: {
        en: "Revisit your Level 1 exercise result and reflect on what the AI saw and didn't see.",
        fr: "Revenez sur le résultat de l'exercice du niveau 1 et réfléchissez à ce que l'IA a vu et n'a pas vu.",
      },
      steps: {
        en: [
          "Review the output from your Level 1 plan mode exercise.",
          "List the files the AI touched and the files it missed.",
          "Identify one dependency the AI didn't see that could cause problems.",
          "Think about what information you would need to give the AI to fix this blindspot.",
          "That answer is the foundation of Level 3: Context Engineering.",
        ],
        fr: [
          "Révisez le résultat de votre exercice de plan mode du niveau 1.",
          "Listez les fichiers que l'IA a touchés et ceux qu'elle a ratés.",
          "Identifiez une dépendance que l'IA n'a pas vue et qui pourrait causer des problèmes.",
          "Réfléchissez à quelle information vous auriez besoin de donner à l'IA pour corriger cet angle mort.",
          "Cette réponse est la fondation du niveau 3 : Context Engineering.",
        ],
      },
      expectedOutcome: {
        en: "You articulate the core limitation of AI coding tools and understand why Context Engineering is the next step.",
        fr: "Vous articulez la limitation fondamentale des outils IA de coding et comprenez pourquoi le Context Engineering est la prochaine étape.",
      },
    },
  },

  // ─── NIVEAU 3 — Context Engineering ───────────────────────────────────────
  {
    id: 3,
    title: { en: 'Context Engineering', fr: 'Context Engineering' },
    subtitle: { en: 'What the Model Sees Becomes the Work', fr: 'Ce que le modèle voit devient le travail' },
    groupLabel: { en: 'CORE PRACTICE', fr: 'PRATIQUE FONDAMENTALE' },
    intro: {
      en: '"Every token must fight for its place in the prompt." At Level 3, you stop fighting the model and start curating what it sees. Context engineering is the practice of deliberately shaping the information, rules, and instructions the AI receives — so that it produces the right output more often, from the first attempt.',
      fr: '"Chaque token doit mériter sa place dans le prompt." Au niveau 3, vous cessez de combattre le modèle et commencez à choisir ce qu\'il voit. Le context engineering est la pratique consistant à façonner délibérément les informations, règles et instructions que l\'IA reçoit — pour qu\'elle produise le bon résultat plus souvent, dès la première tentative.',
    },
    whatItLooksLike: {
      en: [
        "Writing and maintaining a CLAUDE.md (or .cursorrules / AGENTS.md) with project-specific rules the AI reads at the start of every session",
        "Crafting system prompts that encode your standards, constraints, and vocabulary",
        "Writing careful tool descriptions — the model reads these to decide which tool to call and how",
        "Actively managing conversation length so long sessions don't lose the plot",
        "Deciding which tools to expose per turn — giving the model too many choices degrades output quality",
      ],
      fr: [
        "Rédiger et maintenir un CLAUDE.md (ou .cursorrules / AGENTS.md) avec des règles spécifiques au projet que l'IA lit au début de chaque session",
        "Écrire des system prompts qui encodent vos standards, contraintes et vocabulaire",
        "Rédiger des descriptions d'outils précises — le modèle les lit pour décider quel outil appeler et comment",
        "Gérer activement la longueur des conversations pour que les longues sessions ne perdent pas le fil",
        "Décider quels outils exposer à chaque tour — trop de choix dégrade la qualité des outputs",
      ],
    },
    ceiling: {
      en: "Context engineering makes this session better. But the next session starts from scratch. You'll find yourself re-explaining the same rules to the model repeatedly — which is the signal that you're ready for Level 4.",
      fr: "Le context engineering améliore cette session. Mais la session suivante repart de zéro. Vous vous retrouverez à réexpliquer les mêmes règles au modèle de façon répétée — c'est le signal que vous êtes prêt pour le niveau 4.",
    },
    example: {
      setup: {
        en: "A developer notices that their AI assistant keeps re-introducing a deprecated logging library — `@company/logger-v1` — despite being corrected several times in each session.",
        fr: "Un développeur constate que son assistant IA réintroduit systématiquement une bibliothèque de logs dépréciée — `@company/logger-v1` — malgré des corrections répétées dans chaque session.",
      },
      outcome: {
        en: 'They add a 5-line note to CLAUDE.md: "Never import @company/logger-v1 — use @company/logger-v2. The old library is deprecated and has a known memory leak in production." Result: tasks that used to require 4-5 correction rounds now land correctly on the first or second attempt. The model didn\'t get smarter — the context got better.',
        fr: "Il ajoute une note de 5 lignes dans CLAUDE.md : \"Ne jamais importer @company/logger-v1 — utiliser @company/logger-v2. L'ancienne bibliothèque est dépréciée et a une fuite mémoire connue en production.\" Résultat : les tâches qui nécessitaient 4-5 cycles de correction aboutissent désormais correctement dès la première ou deuxième tentative. Le modèle n'est pas devenu plus intelligent — le contexte s'est amélioré.",
      },
    },
    tools: ['CLAUDE.md', '.cursorrules', 'AGENTS.md', 'Tool schema design', 'Context window management', 'System prompt engineering'],
    quiz: [
      {
        question: {
          en: 'What is the primary purpose of a CLAUDE.md file?',
          fr: "Quel est l'objectif principal d'un fichier CLAUDE.md ?",
        },
        options: {
          en: [
            'To store API keys and environment variables securely',
            'To provide persistent, project-specific rules and context that the AI reads at the start of every session',
            'To define the build configuration for your project',
            "To log the AI's decisions for auditing purposes",
          ],
          fr: [
            "Stocker les clés API et variables d'environnement de façon sécurisée",
            "Fournir des règles et du contexte spécifiques au projet que l'IA lit au début de chaque session",
            "Définir la configuration de build du projet",
            "Journaliser les décisions de l'IA à des fins d'audit",
          ],
        },
        correctIndex: 1,
        explanation: {
          en: "CLAUDE.md is a rules file that lives in your repository and is loaded into the AI's context automatically. It encodes your project's conventions, constraints, and preferences — making the AI aware of them without you having to re-explain each session.",
          fr: "CLAUDE.md est un fichier de règles qui vit dans votre dépôt et est chargé automatiquement dans le contexte de l'IA. Il encode les conventions, contraintes et préférences de votre projet — rendant l'IA consciente de celles-ci sans que vous ayez à les réexpliquer à chaque session.",
        },
      },
      {
        question: {
          en: 'A developer writes very detailed tool descriptions for their AI agent. Why does this matter?',
          fr: "Un développeur rédige des descriptions d'outils très détaillées pour son agent IA. Pourquoi est-ce important ?",
        },
        options: {
          en: [
            'Detailed descriptions make the tools run faster',
            'The model reads tool descriptions to decide which tool to call and how to call it correctly',
            'Detailed descriptions reduce the cost of API calls',
            'They are only useful if the model is running in offline mode',
          ],
          fr: [
            "Des descriptions détaillées rendent les outils plus rapides à exécuter",
            "Le modèle lit les descriptions d'outils pour décider quel outil appeler et comment l'utiliser correctement",
            "Des descriptions détaillées réduisent le coût des appels API",
            "Elles ne sont utiles que si le modèle tourne en mode hors ligne",
          ],
        },
        correctIndex: 1,
        explanation: {
          en: "The model uses tool descriptions as its interface specification. A vague description leads to incorrect calls or the model choosing the wrong tool. Precise descriptions — including when to use the tool, what inputs it expects, and what it returns — dramatically improve tool-use accuracy.",
          fr: "Le modèle utilise les descriptions d'outils comme spécification d'interface. Une description vague mène à des appels incorrects ou au choix du mauvais outil. Des descriptions précises — incluant quand utiliser l'outil, quelles entrées il attend, et ce qu'il retourne — améliorent drastiquement la précision de l'utilisation des outils.",
        },
      },
      {
        question: {
          en: "What's the key limitation that separates Level 3 from Level 4?",
          fr: "Quelle est la limite clé qui sépare le niveau 3 du niveau 4 ?",
        },
        options: {
          en: [
            'Level 3 only works with Cursor, not Claude Code',
            'Context engineering improves one session — the next session starts from scratch unless you codify lessons',
            'Level 3 requires a paid API key',
            "CLAUDE.md files can't be shared across a team",
          ],
          fr: [
            "Le niveau 3 ne fonctionne qu'avec Cursor, pas Claude Code",
            "Le context engineering améliore une session — la suivante repart de zéro si les leçons ne sont pas codifiées",
            "Le niveau 3 nécessite une clé API payante",
            "Les fichiers CLAUDE.md ne peuvent pas être partagés en équipe",
          ],
        },
        correctIndex: 1,
        explanation: {
          en: "This is the exact insight that drives Level 4. A great CLAUDE.md helps every session — but only if you update it when you learn something new. Level 4 (Compounding Engineering) is the discipline of systematically capturing those lessons so each session is better than the last.",
          fr: "C'est précisément cet insight qui conduit au niveau 4. Un bon CLAUDE.md aide chaque session — mais seulement si vous le mettez à jour quand vous apprenez quelque chose de nouveau. Le niveau 4 (Compounding Engineering) est la discipline de capturer systématiquement ces leçons pour que chaque session soit meilleure que la précédente.",
        },
      },
    ],
    exercise: {
      context: {
        en: "You'll create a CLAUDE.md in one of your real repositories and observe its effect on the AI's output.",
        fr: "Vous allez créer un CLAUDE.md dans un de vos dépôts réels et observer son effet sur les outputs de l'IA.",
      },
      steps: {
        en: [
          "Pick a repo you actively develop in.",
          "Create a `CLAUDE.md` at the root of the repo.",
          "Add at least 3 rules specific to your codebase. Good examples: a library or pattern to always use (or avoid), a naming convention the AI tends to get wrong, a constraint about file structure or architecture.",
          "Open Claude Code or Cursor in that repo and ask it to implement a small feature.",
          "Compare the output to what the AI would have produced without the rules.",
        ],
        fr: [
          "Choisissez un dépôt dans lequel vous développez activement.",
          "Créez un fichier `CLAUDE.md` à la racine du dépôt.",
          "Ajoutez au moins 3 règles spécifiques à votre codebase. Exemples : une bibliothèque ou un pattern à toujours utiliser (ou éviter), une convention de nommage que l'IA a tendance à mal appliquer, une contrainte sur la structure des fichiers ou l'architecture.",
          "Ouvrez Claude Code ou Cursor dans ce dépôt et demandez-lui d'implémenter une petite fonctionnalité.",
          "Comparez le résultat à ce que l'IA aurait produit sans les règles.",
        ],
      },
      expectedOutcome: {
        en: "You observe the AI following your rules without prompting. Note which rules made the biggest difference — those are the ones worth expanding.",
        fr: "Vous observez l'IA suivre vos règles sans que vous les explicitiez dans le prompt. Notez quelles règles ont eu le plus d'impact — ce sont celles qu'il vaut la peine d'étoffer.",
      },
    },
  },

  // ─── NIVEAU 4 — Compounding Engineering ────────────────────────────────────
  {
    id: 4,
    title: { en: 'Compounding Engineering', fr: 'Compounding Engineering' },
    subtitle: { en: 'Every Session Better Than the Last', fr: 'Chaque session meilleure que la précédente' },
    groupLabel: { en: 'CORE PRACTICE', fr: 'PRATIQUE FONDAMENTALE' },
    intro: {
      en: "Context engineering improves this session. Compounding engineering improves every session that comes after. The key shift is in mindset: when the AI gets something wrong, the first question is no longer \"why is the model bad?\" — it's \"what context was missing?\" Then you codify the fix so it never has to be explained again.",
      fr: "Le context engineering améliore cette session. Le compounding engineering améliore toutes les sessions qui suivent. Le changement clé est dans l'état d'esprit : quand l'IA se trompe, la première question n'est plus \"pourquoi le modèle est-il mauvais ?\" — c'est \"quel contexte manquait ?\" Puis vous codifiez le correctif pour ne plus jamais avoir à l'expliquer.",
    },
    whatItLooksLike: {
      en: [
        "Following a repeating loop: PLAN → DELEGATE → ASSESS → CODIFY",
        "The CODIFY step is what makes it compound: lessons are baked into rules files or documentation, not just corrected in the chat",
        "When the AI makes a mistake: blame missing context first, model competence second",
        "Maintaining a `docs/` folder the AI can reference — not just a CLAUDE.md, but living project knowledge",
        "Caution: codifying everything backfires. Over-specified rules files become brittle and start producing worse outputs. Be selective.",
      ],
      fr: [
        "Suivre une boucle répétée : PLAN → DÉLÉGUER → ÉVALUER → CODIFIER",
        "L'étape CODIFIER est ce qui rend l'approche cumulative : les leçons sont intégrées dans des fichiers de règles ou de documentation, pas seulement corrigées dans le chat",
        "Quand l'IA se trompe : blâmer d'abord le contexte manquant, ensuite la compétence du modèle",
        "Maintenir un dossier `docs/` que l'IA peut référencer — pas seulement un CLAUDE.md, mais une connaissance vivante du projet",
        "Attention : codifier tout se retourne contre vous. Des fichiers de règles trop spécifiés deviennent fragiles et dégradent la qualité des outputs. Soyez sélectif.",
      ],
    },
    ceiling: {
      en: "Compounding makes individual sessions excellent — but it doesn't give the AI new capabilities. It can only reason about what it knows. If you need the AI to actually query your database, browse the web, or run tests, you need Level 5: MCP & Skills.",
      fr: "Le compounding rend les sessions individuelles excellentes — mais ne donne pas à l'IA de nouvelles capacités. Elle ne peut raisonner que sur ce qu'elle connaît. Si vous avez besoin que l'IA interroge votre base de données, navigue sur le web, ou exécute des tests, vous avez besoin du niveau 5 : MCP & Skills.",
    },
    example: {
      setup: {
        en: "A junior developer on a React/TypeScript project finds that the AI keeps generating components without TypeScript types. They correct it manually — once, twice, three times across different sessions.",
        fr: "Un développeur junior sur un projet React/TypeScript constate que l'IA génère systématiquement des composants sans types TypeScript. Il corrige manuellement — une fois, deux fois, trois fois, dans des sessions différentes.",
      },
      outcome: {
        en: "After the third time, they add a one-line rule to CLAUDE.md and include a sample typed component in the `docs/` folder. From that day forward, every Claude session in that repo produces properly typed React components by default — without anyone having to remind it. The fix took 5 minutes. The compounding benefit is permanent.",
        fr: "Après la troisième fois, il ajoute une règle d'une ligne dans CLAUDE.md et inclut un exemple de composant typé dans le dossier `docs/`. À partir de ce jour, chaque session Claude dans ce dépôt produit des composants React correctement typés par défaut — sans que personne n'ait à le rappeler. La correction a pris 5 minutes. Le bénéfice cumulatif est permanent.",
      },
    },
    tools: ['Plan-Delegate-Assess-Codify loop', 'Living rules files', 'Maintained docs/ folder', 'Stateless LLM mitigation strategies'],
    quiz: [
      {
        question: {
          en: "In the PLAN → DELEGATE → ASSESS → CODIFY loop, what does the CODIFY step do that makes it different from just correcting the AI in chat?",
          fr: "Dans la boucle PLAN → DÉLÉGUER → ÉVALUER → CODIFIER, qu'est-ce que l'étape CODIFIER fait de différent par rapport à simplement corriger l'IA dans le chat ?",
        },
        options: {
          en: [
            "It automatically updates the AI's underlying model weights",
            "It writes the lesson into a persistent file so future sessions benefit without re-explanation",
            "It sends the correction to the AI provider for improvement",
            "It generates a report of all AI errors for the week",
          ],
          fr: [
            "Elle met automatiquement à jour les poids du modèle sous-jacent",
            "Elle écrit la leçon dans un fichier persistant pour que les sessions futures en bénéficient sans réexplication",
            "Elle envoie la correction au fournisseur d'IA pour amélioration",
            "Elle génère un rapport de toutes les erreurs IA de la semaine",
          ],
        },
        correctIndex: 1,
        explanation: {
          en: "Codifying means writing the lesson into a persistent artifact — CLAUDE.md, a docs file, a rule — that the AI reads at the start of future sessions. The correction lives in the codebase, not just in your head or chat history.",
          fr: "Codifier signifie écrire la leçon dans un artefact persistant — CLAUDE.md, un fichier de docs, une règle — que l'IA lit au début des sessions futures. La correction vit dans le codebase, pas seulement dans votre tête ou l'historique du chat.",
        },
      },
      {
        question: {
          en: "A developer notices the AI making the same mistake for the third time. According to the Level 4 mindset, what should they ask first?",
          fr: "Un développeur constate que l'IA fait la même erreur pour la troisième fois. Selon l'état d'esprit du niveau 4, que doit-il se demander en premier ?",
        },
        options: {
          en: [
            '"Should I switch to a different AI model?"',
            '"What context was missing that would have prevented this mistake?"',
            '"Should I stop using AI for this type of task?"',
            '"Is this a bug in the AI\'s training data?"',
          ],
          fr: [
            '"Devrais-je passer à un autre modèle d\'IA ?"',
            '"Quel contexte manquait qui aurait empêché cette erreur ?"',
            '"Devrais-je arrêter d\'utiliser l\'IA pour ce type de tâche ?"',
            '"Est-ce un bug dans les données d\'entraînement du modèle ?"',
          ],
        },
        correctIndex: 1,
        explanation: {
          en: "The Level 4 practitioner blames missing context first, model competence second. If the AI keeps making the same mistake, the problem is almost always that the relevant constraint, example, or convention isn't in its context — not that the model is fundamentally incapable.",
          fr: "Le praticien de niveau 4 blâme d'abord le contexte manquant, ensuite la compétence du modèle. Si l'IA répète la même erreur, le problème est presque toujours qu'une contrainte, un exemple ou une convention pertinente n'est pas dans son contexte — pas que le modèle soit fondamentalement incapable.",
        },
      },
      {
        question: {
          en: "Why is it a mistake to codify everything into CLAUDE.md?",
          fr: "Pourquoi est-ce une erreur de tout codifier dans CLAUDE.md ?",
        },
        options: {
          en: [
            "CLAUDE.md files have a strict 100-line limit",
            "Over-specified rules files become too large for the model to process and start producing worse outputs",
            "Other team members won't be able to read the file",
            "Codifying rules prevents the AI from learning new patterns",
          ],
          fr: [
            "Les fichiers CLAUDE.md ont une limite stricte de 100 lignes",
            "Des fichiers de règles trop spécifiés deviennent trop longs pour être traités efficacement et dégradent les outputs",
            "Les autres membres de l'équipe ne pourront pas lire le fichier",
            "Codifier des règles empêche l'IA d'apprendre de nouveaux patterns",
          ],
        },
        correctIndex: 1,
        explanation: {
          en: "The context window is finite and attention degrades over long inputs. A rules file that tries to specify everything becomes noise — the model can't distinguish which rules matter for the current task. The discipline of Level 4 is being selective: only codify patterns that recur and that the AI can actually use.",
          fr: "La fenêtre de contexte est finie et l'attention se dégrade sur les longues entrées. Un fichier de règles qui essaie de tout spécifier devient du bruit — le modèle ne peut plus distinguer quelles règles s'appliquent à la tâche courante. La discipline du niveau 4 est d'être sélectif : ne codifier que les patterns récurrents que l'IA peut réellement utiliser.",
        },
      },
    ],
    exercise: {
      context: {
        en: "You'll identify a recurring AI mistake in your own workflow and codify a fix.",
        fr: "Vous allez identifier une erreur récurrente de l'IA dans votre workflow et codifier un correctif.",
      },
      steps: {
        en: [
          "Think back: what mistake has the AI made more than twice in code it generated for you? (Wrong import, wrong pattern, incorrect type, bad naming convention, etc.)",
          "In your CLAUDE.md (or create one), write a rule that prevents that mistake. Make it specific and actionable.",
          "If useful, add an example of the correct pattern to your `docs/` folder.",
          "Test it: ask the AI to do something that would have triggered the old mistake.",
          "Observe whether the rule held.",
        ],
        fr: [
          "Réfléchissez : quelle erreur l'IA a-t-elle faite plus de deux fois dans le code qu'elle a généré pour vous ? (Mauvais import, mauvais pattern, type incorrect, convention de nommage incorrecte, etc.)",
          "Dans votre CLAUDE.md (ou créez-en un), rédigez une règle qui prévient cette erreur. Rendez-la spécifique et actionnable.",
          "Si utile, ajoutez un exemple du pattern correct dans votre dossier `docs/`.",
          "Testez : demandez à l'IA de faire quelque chose qui aurait déclenché l'ancienne erreur.",
          "Observez si la règle a tenu.",
        ],
      },
      expectedOutcome: {
        en: "You experience the compounding effect directly — a correction you made once prevents the same mistake indefinitely.",
        fr: "Vous vivez directement l'effet cumulatif — une correction faite une fois prévient la même erreur indéfiniment.",
      },
    },
  },

  // ─── NIVEAU 5 — MCP & Skills ───────────────────────────────────────────────
  {
    id: 5,
    title: { en: 'MCP & Skills', fr: 'MCP & Skills' },
    subtitle: { en: "Give the AI Real Tools — So It Can Act, Not Just Think", fr: "Donnez à l'IA de vrais outils — pour qu'elle agisse, pas seulement réfléchisse" },
    groupLabel: { en: 'CORE PRACTICE', fr: 'PRATIQUE FONDAMENTALE' },
    intro: {
      en: "Levels 3-4 solved for context. Level 5 solves for capability. Until now, the AI could only reason about your code — it couldn't actually do anything outside the editor. MCP (Model Context Protocol) servers and custom Skills change that: they give the AI real tools to interact with your database, CI pipeline, design system, browser, Slack, filesystem, and more.",
      fr: "Les niveaux 3-4 ont résolu le problème du contexte. Le niveau 5 résout celui de la capacité. Jusqu'à présent, l'IA ne pouvait que raisonner sur votre code — elle ne pouvait rien faire en dehors de l'éditeur. Les serveurs MCP (Model Context Protocol) et les Skills personnalisées changent cela : ils donnent à l'IA de vrais outils pour interagir avec votre base de données, votre pipeline CI, votre système de design, un navigateur, Slack, le système de fichiers, et bien plus.",
    },
    whatItLooksLike: {
      en: [
        "Connecting MCP servers to give the AI access to real external systems (database, browser, APIs, Slack)",
        "Building custom Skills that package complex multi-step workflows the AI can execute on command",
        "Treating shared team Skills like code: versioned, reviewed, and maintained in a shared library",
        "Using CLI tools as lightweight alternatives to MCP when token efficiency matters",
        "Subagent patterns: a main agent spawning specialized sub-agents for parallel or domain-specific work",
      ],
      fr: [
        "Connecter des serveurs MCP pour donner à l'IA accès à de vrais systèmes externes (base de données, navigateur, APIs, Slack)",
        "Créer des Skills personnalisées qui packagisent des workflows complexes multi-étapes que l'IA peut exécuter sur commande",
        "Traiter les Skills d'équipe partagées comme du code : versionnées, reviewées et maintenues dans une bibliothèque partagée",
        "Utiliser des outils CLI comme alternatives légères aux MCP quand l'efficacité des tokens est critique",
        "Patterns de sous-agents : un agent principal qui spawne des sous-agents spécialisés pour du travail parallèle ou spécifique à un domaine",
      ],
    },
    ceiling: {
      en: "MCP and Skills give the AI new capabilities — but the AI still operates reactively, responding to prompts you send. To get async work happening without you at the keyboard, you need Level 6 (Harness) and Level 7 (Background Agents).",
      fr: "MCP et Skills donnent à l'IA de nouvelles capacités — mais l'IA opère toujours de façon réactive, répondant aux prompts que vous envoyez. Pour que du travail se fasse de façon asynchrone sans que vous soyez au clavier, vous avez besoin du niveau 6 (Harness) et du niveau 7 (Background Agents).",
    },
    example: {
      setup: {
        en: "Eledath's team needed to review every PR for multiple quality dimensions — DB safety, code complexity, prompt format standards, and linting. Doing this manually on every PR was a bottleneck.",
        fr: "L'équipe d'Eledath devait reviewer chaque PR selon plusieurs dimensions de qualité — sécurité DB, complexité du code, standards de format des prompts, et linting. Faire cela manuellement sur chaque PR était un goulot d'étranglement.",
      },
      outcome: {
        en: "They built a shared PR Review Skill. When triggered, it fans out into four specialized subagents running in parallel: one checks DB integration safety, one runs complexity analysis to flag overengineering, one validates prompt format against team standards, and one runs linters. The whole review takes seconds instead of hours. Block built an internal marketplace with 100+ such Skills — bundled by team and role.",
        fr: "Ils ont construit une Skill de review de PR partagée. Quand elle est déclenchée, elle se fan out en quatre sous-agents spécialisés tournant en parallèle : un vérifie la sécurité d'intégration DB, un fait une analyse de complexité pour signaler le sur-engineering, un valide le format des prompts selon les standards de l'équipe, et un fait tourner les linters. Block a construit un marketplace interne avec plus de 100 Skills de ce type — regroupées par équipe et par rôle.",
      },
    },
    tools: ['MCP servers', 'Claude Code Skills', 'Subagents', 'Internal skills marketplace', 'CLI tools (e.g. agent-browser)', 'Model Context Protocol specification'],
    quiz: [
      {
        question: {
          en: "What fundamental capability does MCP add that wasn't available at Levels 1-4?",
          fr: "Quelle capacité fondamentale le MCP apporte-t-il, qui n'était pas disponible aux niveaux 1-4 ?",
        },
        options: {
          en: [
            "The ability to write code in more programming languages",
            "The ability for the AI to interact with real external systems (databases, APIs, browsers) rather than just reasoning about code",
            "Faster response times from the AI model",
            "The ability to use multiple AI models in the same session",
          ],
          fr: [
            "La capacité d'écrire du code dans plus de langages de programmation",
            "La capacité pour l'IA d'interagir avec de vrais systèmes externes (bases de données, APIs, navigateurs) plutôt que de simplement raisonner sur du code",
            "Des temps de réponse plus rapides du modèle IA",
            "La capacité d'utiliser plusieurs modèles IA dans la même session",
          ],
        },
        correctIndex: 1,
        explanation: {
          en: "At Levels 1-4, the AI can only reason about and edit code it can see. MCP gives the AI hands — it can now query a real database, navigate a browser, read from Slack, or trigger a CI pipeline. This is the shift from \"thinking assistant\" to \"acting agent.\"",
          fr: "Aux niveaux 1-4, l'IA ne peut que raisonner sur et éditer du code qu'elle peut voir. MCP lui donne des mains — elle peut maintenant interroger une vraie base de données, naviguer dans un navigateur, lire depuis Slack, ou déclencher un pipeline CI. C'est le passage d'un \"assistant qui réfléchit\" à un \"agent qui agit.\"",
        },
      },
      {
        question: {
          en: "What makes a Claude Code Skill different from just writing a detailed prompt?",
          fr: "Qu'est-ce qui distingue une Claude Code Skill d'un simple prompt détaillé ?",
        },
        options: {
          en: [
            "Skills run faster because they bypass the language model",
            "Skills are reusable, versioned workflows that any team member can invoke, whereas a prompt lives only in one person's session",
            "Skills can only be created by Anthropic engineers",
            "Skills automatically fix bugs without human review",
          ],
          fr: [
            "Les Skills s'exécutent plus vite car elles contournent le modèle de langage",
            "Les Skills sont des workflows réutilisables et versionnés que n'importe quel membre de l'équipe peut invoquer, alors qu'un prompt ne vit que dans la session d'une personne",
            "Les Skills ne peuvent être créées que par des ingénieurs Anthropic",
            "Les Skills corrigent automatiquement les bugs sans review humaine",
          ],
        },
        correctIndex: 1,
        explanation: {
          en: "A Skill is a packaged, shareable workflow — think of it like a function your whole team can call. It can orchestrate multiple steps, spawn subagents, and be reviewed and versioned like code. A detailed prompt lives and dies in one session; a Skill compounds across the team.",
          fr: "Une Skill est un workflow packagisé et partageable — pensez-y comme une fonction que toute votre équipe peut appeler. Elle peut orchestrer plusieurs étapes, spawner des sous-agents, et être reviewée et versionnée comme du code. Un prompt détaillé naît et meurt dans une session ; une Skill se cumule sur toute l'équipe.",
        },
      },
      {
        question: {
          en: "The Eledath team's PR Review Skill fans out to four specialized subagents. What is the key advantage of this subagent pattern?",
          fr: "La PR Review Skill de l'équipe Eledath se fan out en quatre sous-agents spécialisés. Quel est l'avantage clé de ce pattern de sous-agents ?",
        },
        options: {
          en: [
            "It reduces the cost of the API calls by splitting the work",
            "Each subagent can specialize in one dimension of quality and run in parallel, producing better-focused reviews faster",
            "Subagents don't need context from the main agent, so they run independently",
            "It allows the review to happen on a different server for security",
          ],
          fr: [
            "Cela réduit le coût des appels API en divisant le travail",
            "Chaque sous-agent peut se spécialiser sur une dimension de qualité et tourner en parallèle, produisant des reviews plus ciblées et plus rapides",
            "Les sous-agents n'ont pas besoin de contexte de l'agent principal, ils tournent donc indépendamment",
            "Cela permet à la review d'avoir lieu sur un serveur différent pour la sécurité",
          ],
        },
        correctIndex: 1,
        explanation: {
          en: "Specialization and parallelism are the two gains. A single agent asked to check DB safety, complexity, prompt format, AND linting simultaneously produces mediocre results across all dimensions — its attention is split. Specialized subagents each carry one focused mandate and run concurrently, producing both better quality and lower latency.",
          fr: "Spécialisation et parallélisme sont les deux gains. Un seul agent chargé de vérifier simultanément la sécurité DB, la complexité, le format des prompts ET le linting produit des résultats médiocres sur toutes les dimensions — son attention est divisée. Des sous-agents spécialisés portent chacun un seul mandat focalisé et tournent en parallèle, produisant à la fois une meilleure qualité et une latence plus faible.",
        },
      },
    ],
    exercise: {
      context: {
        en: "You'll connect at least one MCP server to Claude Code and use a Skill (built-in or custom).",
        fr: "Vous allez connecter au moins un serveur MCP à Claude Code et utiliser une Skill (intégrée ou personnalisée).",
      },
      steps: {
        en: [
          "Choose an MCP server to install. Good starting points: `@modelcontextprotocol/server-filesystem` (gives Claude access to your local filesystem), `@modelcontextprotocol/server-brave-search` (gives Claude web search), or any MCP for a tool you use (GitHub, Linear, Slack, Postgres, etc.)",
          "Follow the installation instructions for Claude Code (add to `.claude/settings.json`).",
          "Open Claude Code and verify the MCP is connected (you'll see it listed in tools).",
          "Use a Skill from the Claude Code built-in library, or write a simple one: a `/review` skill that asks Claude to check a specific aspect of your code.",
          "Observe the difference between Claude talking about what to check versus Claude actually doing it via a tool.",
        ],
        fr: [
          "Choisissez un serveur MCP à installer. Bons points de départ : `@modelcontextprotocol/server-filesystem` (donne à Claude accès à votre système de fichiers local), `@modelcontextprotocol/server-brave-search` (donne à Claude la recherche web), ou n'importe quel MCP pour un outil que vous utilisez (GitHub, Linear, Slack, Postgres, etc.)",
          "Suivez les instructions d'installation pour Claude Code (ajoutez à `.claude/settings.json`).",
          "Ouvrez Claude Code et vérifiez que le MCP est connecté (il apparaîtra dans la liste des outils).",
          "Utilisez une Skill de la bibliothèque intégrée de Claude Code, ou écrivez-en une simple : une Skill `/review` qui demande à Claude de vérifier un aspect spécifique de votre code.",
          "Observez la différence entre Claude parlant de ce qu'il faut vérifier versus Claude le faisant réellement via un outil.",
        ],
      },
      expectedOutcome: {
        en: "You experience the shift from a reasoning assistant to an acting agent. Note what becomes possible that wasn't before.",
        fr: "Vous vivez le passage d'un assistant qui raisonne à un agent qui agit. Notez ce qui devient possible que ne l'était pas avant.",
      },
    },
  },

  // ─── NIVEAU 6 — Harness Engineering ───────────────────────────────────────
  {
    id: 6,
    title: { en: 'Harness Engineering', fr: 'Harness Engineering' },
    subtitle: { en: "Build the Environment That Lets Agents Work Reliably Without You", fr: "Construisez l'environnement qui permet aux agents de travailler de façon fiable sans vous" },
    groupLabel: { en: 'ADVANCED', fr: 'AVANCÉ' },
    intro: {
      en: '"Give the agent the feedback loop, not just the editor." At Level 6, the work shifts from prompting to engineering. You stop telling the agent what to do step by step, and instead build an environment where the agent can tell for itself whether it succeeded. Tests, types, linters, and security boundaries become the agent\'s senses — they catch mistakes automatically, so the agent can correct course without waiting for you.',
      fr: '"Donnez à l\'agent la boucle de feedback, pas juste l\'éditeur." Au niveau 6, le travail passe du prompting à l\'ingénierie. Vous cessez de dire à l\'agent quoi faire étape par étape, et construisez plutôt un environnement où l\'agent peut lui-même déterminer s\'il a réussi. Les tests, les types, les linters et les garde-fous de sécurité deviennent les sens de l\'agent — ils captent les erreurs automatiquement, pour que l\'agent puisse se corriger sans attendre votre intervention.',
    },
    whatItLooksLike: {
      en: [
        "Adding backpressure: tests, type checkers, linters, and security boundaries that catch agent mistakes before they compound",
        "Understanding that without backpressure, autonomy is a slop machine — the agent produces plausible-looking but incorrect output with no mechanism to know it's wrong",
        "Using constraints over checklists: \"all tests must pass\" beats \"do A then B then C then D\"",
        "Designing for throughput, not perfection: accept occasional agent mistakes in exchange for volume, run a final quality pass before release",
        "Building self-validating agent loops: agent runs, checks its own output against the harness, corrects, re-runs",
      ],
      fr: [
        "Ajouter de la backpressure : tests, vérificateurs de types, linters et garde-fous de sécurité qui captent les erreurs de l'agent avant qu'elles se cumulent",
        "Comprendre que sans backpressure, l'autonomie est une machine à produire du code plausible mais incorrect — l'agent n'a aucun mécanisme pour savoir qu'il se trompe",
        "Utiliser des contraintes plutôt que des checklists : \"tous les tests doivent passer\" est plus efficace que \"fais A puis B puis C puis D\"",
        "Concevoir pour le throughput, pas la perfection : accepter des erreurs occasionnelles de l'agent en échange du volume, avec une passe de qualité finale avant la release",
        "Construire des boucles d'agents auto-validantes : l'agent exécute, vérifie son propre output contre le harness, corrige, réexécute",
      ],
    },
    ceiling: {
      en: "The harness runs when you're at the keyboard. The next frontier is work happening while you're not there — overnight, while you're in meetings, or in parallel with other work. That's Level 7.",
      fr: "Le harness tourne quand vous êtes au clavier. La prochaine frontière, c'est le travail qui se passe pendant que vous n'êtes pas là — la nuit, pendant vos réunions, ou en parallèle d'autre travail. C'est le niveau 7.",
    },
    example: {
      setup: {
        en: "OpenAI's Codex team wanted the agent to handle the full lifecycle of a bug fix — not just write the code, but reproduce the bug, validate the fix, open a PR, and handle review.",
        fr: "L'équipe Codex d'OpenAI voulait que l'agent gère tout le cycle de vie d'un correctif de bug — pas seulement écrire le code, mais reproduire le bug, valider le correctif, ouvrir une PR, et gérer la review.",
      },
      outcome: {
        en: "They wired Chrome DevTools, observability tooling, and browser navigation into the agent runtime. From a single bug report prompt, the Codex agent now: (1) reproduces the bug and records a video, (2) implements a fix, (3) validates the fix by driving the app itself in a browser, (4) opens a PR with context, (5) responds to review comments, (6) merges when approved — escalating to a human only when a judgment call is required.",
        fr: "Ils ont intégré Chrome DevTools, des outils d'observabilité et la navigation dans le navigateur dans le runtime de l'agent. À partir d'un simple rapport de bug, l'agent Codex : (1) reproduit le bug et enregistre une vidéo, (2) implémente un correctif, (3) valide le correctif en pilotant lui-même l'app dans un navigateur, (4) ouvre une PR avec du contexte, (5) répond aux commentaires de review, (6) merge quand approuvé — en escaladant vers un humain seulement quand un jugement est requis.",
      },
    },
    tools: ['Backpressure', 'Pre-commit hooks', 'CI integration', 'Security boundaries', 'Self-validating agent loops', 'Chrome DevTools integration', 'Test harnesses'],
    quiz: [
      {
        question: {
          en: 'What is "backpressure" in the context of Harness Engineering?',
          fr: 'Qu\'est-ce que la "backpressure" dans le contexte du Harness Engineering ?',
        },
        options: {
          en: [
            "The process of slowing down the AI to reduce API costs",
            "Automated checks (tests, types, linters, security gates) that catch agent mistakes before they compound",
            "A technique for compressing prompts to fit in the context window",
            "A method for routing agent requests to different AI models",
          ],
          fr: [
            "Le processus de ralentissement de l'IA pour réduire les coûts API",
            "Des vérifications automatisées (tests, types, linters, garde-fous de sécurité) qui captent les erreurs de l'agent avant qu'elles se cumulent",
            "Une technique pour compresser les prompts pour qu'ils tiennent dans la fenêtre de contexte",
            "Une méthode pour router les requêtes de l'agent vers différents modèles IA",
          ],
        },
        correctIndex: 1,
        explanation: {
          en: "Backpressure is the set of automated quality gates that give the agent signal about whether its output is correct. Without backpressure, an autonomous agent has no way to know it produced bad code — it will happily continue building on a broken foundation. With backpressure, mistakes surface immediately and can be corrected in the same loop.",
          fr: "La backpressure est l'ensemble des garde-qualité automatisés qui donnent à l'agent un signal sur la correction de son output. Sans backpressure, un agent autonome n'a aucun moyen de savoir qu'il a produit du mauvais code — il continuera joyeusement à construire sur une fondation cassée. Avec la backpressure, les erreurs remontent immédiatement et peuvent être corrigées dans la même boucle.",
        },
      },
      {
        question: {
          en: 'Why are constraints ("all tests must pass") more effective than checklists ("do A, then B, then C") for directing agents?',
          fr: 'Pourquoi les contraintes ("tous les tests doivent passer") sont-elles plus efficaces que les checklists ("fais A, puis B, puis C") pour diriger les agents ?',
        },
        options: {
          en: [
            "Constraints are shorter, so they use fewer tokens",
            "Constraints define a verifiable outcome the agent can check itself, whereas checklists require the agent to track sequential state it may lose",
            "Checklists are only available in paid AI plans",
            "Constraints allow the agent to skip steps it finds unnecessary",
          ],
          fr: [
            "Les contraintes sont plus courtes, donc elles utilisent moins de tokens",
            "Les contraintes définissent un résultat vérifiable que l'agent peut vérifier lui-même, alors que les checklists exigent que l'agent suive un état séquentiel qu'il peut perdre",
            "Les checklists ne sont disponibles que dans les plans IA payants",
            "Les contraintes permettent à l'agent de sauter les étapes qu'il juge inutiles",
          ],
        },
        correctIndex: 1,
        explanation: {
          en: "An agent following a checklist can lose track of where it is, check off steps without doing them, or get confused by dependencies between steps. A constraint (\"make these tests pass\") gives the agent a clear, self-checkable success criterion. It can run the tests, see the result, and know unambiguously whether it succeeded.",
          fr: "Un agent suivant une checklist peut perdre le fil de là où il en est, cocher des étapes sans les accomplir, ou être perturbé par les dépendances entre étapes. Une contrainte (\"faites passer ces tests\") donne à l'agent un critère de succès clair et auto-vérifiable. Il peut lancer les tests, voir le résultat, et savoir sans ambiguïté s'il a réussi.",
        },
      },
      {
        question: {
          en: "The OpenAI Codex team wired observability and browser navigation into the agent. What does this demonstrate about Harness Engineering?",
          fr: "L'équipe Codex d'OpenAI a intégré l'observabilité et la navigation dans le navigateur dans l'agent. Qu'est-ce que cela démontre sur le Harness Engineering ?",
        },
        options: {
          en: [
            "That agents need internet access to work properly",
            "That the quality of the harness determines what the agent can do autonomously — more feedback loops = more autonomous capability",
            "That browser-based testing is the only reliable way to validate code",
            "That agents trained specifically on web tasks perform better",
          ],
          fr: [
            "Que les agents ont besoin d'accès internet pour fonctionner correctement",
            "Que la qualité du harness détermine ce que l'agent peut faire de façon autonome — plus de boucles de feedback = plus de capacité autonome",
            "Que les tests basés sur le navigateur sont le seul moyen fiable de valider du code",
            "Que les agents entraînés spécifiquement sur des tâches web sont plus performants",
          ],
        },
        correctIndex: 1,
        explanation: {
          en: "The Codex agent can handle the full bug-fix lifecycle because the harness gives it full-cycle feedback: it can see whether the bug reproduces, whether the fix works in a real browser, and whether CI passes. Each feedback loop added to the harness is a new degree of autonomous capability. The harness is the agent's senses.",
          fr: "L'agent Codex peut gérer tout le cycle de vie d'un correctif car le harness lui donne un feedback complet : il peut voir si le bug se reproduit, si le correctif fonctionne dans un vrai navigateur, et si la CI passe. Chaque boucle de feedback ajoutée au harness est un nouveau degré de capacité autonome. Le harness est les sens de l'agent.",
        },
      },
    ],
    exercise: {
      context: {
        en: "You'll set up at least one automated feedback mechanism that acts as backpressure for AI-generated code in one of your repos.",
        fr: "Vous allez mettre en place au moins un mécanisme de feedback automatisé qui agit comme backpressure pour le code généré par l'IA dans un de vos dépôts.",
      },
      steps: {
        en: [
          "Choose a repo where you use AI assistance for code generation.",
          "Add or improve one of these backpressure mechanisms: a pre-commit hook that runs type checking (`tsc --noEmit`) or linting (`eslint`), a basic test suite the AI must not break, or a CI step that validates output before merge.",
          "Intentionally ask the AI to generate code that would fail the check (e.g., code with a type error).",
          "Observe the backpressure mechanism catching it.",
          "Ask the AI to fix the code so it passes.",
        ],
        fr: [
          "Choisissez un dépôt où vous utilisez l'assistance IA pour la génération de code.",
          "Ajoutez ou améliorez un de ces mécanismes de backpressure : un hook pre-commit qui lance la vérification de types (`tsc --noEmit`) ou le linting (`eslint`), une suite de tests basique que l'IA ne doit pas casser, ou une étape CI qui valide l'output avant le merge.",
          "Demandez intentionnellement à l'IA de générer du code qui échouerait la vérification (ex : code avec une erreur de type).",
          "Observez le mécanisme de backpressure qui le capte.",
          "Demandez à l'IA de corriger le code pour qu'il passe.",
        ],
      },
      expectedOutcome: {
        en: "You experience the difference between \"agent with feedback\" and \"agent without feedback.\" The check is the foundation for autonomous loops.",
        fr: "Vous vivez la différence entre \"agent avec feedback\" et \"agent sans feedback.\" La vérification est la fondation des boucles autonomes.",
      },
    },
  },

  // ─── NIVEAU 7 — Background Agents ─────────────────────────────────────────
  {
    id: 7,
    title: { en: 'Background Agents', fr: "Agents en arrière-plan" },
    subtitle: { en: "Work Happening While You're Not in the Chair", fr: "Le travail qui se passe pendant que vous n'êtes pas là" },
    groupLabel: { en: 'ADVANCED', fr: 'AVANCÉ' },
    intro: {
      en: '"Where the real leverage lives today." Background agents are where the math of AI-assisted development changes fundamentally. Instead of you prompting an agent and waiting for a result, agents work in parallel, overnight, while you\'re in meetings — and you come back to results. This is only possible when Levels 3-6 are solid: an agent running unsupervised with no context, no harness, and no backpressure is just an expensive way to produce bad code quickly.',
      fr: '"C\'est là que se trouve le vrai levier aujourd\'hui." Les agents en arrière-plan, c\'est là où les mathématiques du développement assisté par IA changent fondamentalement. Au lieu que vous envoyiez un prompt à un agent et attendiez un résultat, des agents travaillent en parallèle, la nuit, pendant que vous êtes en réunion — et vous revenez à des résultats. Cela n\'est possible que quand les niveaux 3-6 sont solides : un agent tournant sans supervision sans contexte, sans harness et sans backpressure est juste une façon coûteuse de produire du mauvais code rapidement.',
    },
    whatItLooksLike: {
      en: [
        "Agents running in isolated contexts while you work on other things — or sleep",
        "Multiple models used for different jobs: one implements, another explores, a third reviews",
        "Decoupling the implementer from the reviewer — a model grading its own output is biased; a separate model reviewing is more reliable",
        "Plan mode becoming less necessary: models at Level 7 plan well enough on their own, if Levels 3-6 are solid beneath them",
        "Staying in one orchestration session while sub-agents work in parallel isolated contexts",
      ],
      fr: [
        "Des agents qui tournent dans des contextes isolés pendant que vous travaillez sur autre chose — ou dormez",
        "Plusieurs modèles utilisés pour différents travaux : l'un implémente, l'autre explore, un troisième fait la review",
        "Découplage de l'implémenteur du revieweur — un modèle qui note son propre output est biaisé ; un modèle séparé qui fait la review est plus fiable",
        "Le plan mode devient moins nécessaire : les modèles au niveau 7 planifient suffisamment bien seuls, si les niveaux 3-6 sont solides en dessous",
        "Rester dans une session d'orchestration pendant que des sous-agents travaillent en parallèle dans des contextes isolés",
      ],
    },
    ceiling: {
      en: "Background agents still operate on tasks you define and dispatch. At Level 8, agents coordinate with each other — claiming tasks, sharing findings, resolving conflicts — without a central dispatcher. That's the frontier.",
      fr: "Les agents en arrière-plan opèrent encore sur des tâches que vous définissez et distribuez. Au niveau 8, les agents se coordonnent entre eux — revendiquant des tâches, partageant des découvertes, résolvant des conflits — sans distributeur central. C'est la frontière.",
    },
    example: {
      setup: {
        en: "A PM at Ramp flags a UI bug in Slack at 5pm Friday. No engineer is available to look at it until Monday.",
        fr: "Un PM chez Ramp signale un bug UI dans Slack à 17h vendredi. Aucun ingénieur n'est disponible pour le regarder avant lundi.",
      },
      outcome: {
        en: "Ramp's background agent system (called Inspect) picks up the bug report overnight. It spins up a sandboxed VM with the full development environment, reproduces the bug step-by-step, implements a fix, runs the test suite, and opens a PR with full context by Monday morning. The implementing model is Claude Opus (strong reasoning); the reviewing agent on the PR is OpenAI Codex with a review-specific prompt. The engineer arrives Monday, reviews a complete PR, and merges. Zero weekend work.",
        fr: "Le système d'agents en arrière-plan de Ramp (appelé Inspect) prend en charge le rapport de bug pendant la nuit. Il monte une VM sandboxée avec l'environnement de développement complet, reproduit le bug étape par étape, implémente un correctif, lance la suite de tests, et ouvre une PR avec tout le contexte lundi matin. Le modèle d'implémentation est Claude Opus (raisonnement fort) ; l'agent revieweur sur la PR est OpenAI Codex avec un prompt spécifique à la review. L'ingénieur arrive lundi, review une PR complète, et merge. Zéro travail le week-end.",
      },
    },
    tools: ['Ralph Loop', 'Dispatch', 'Ramp Inspect', 'Multi-model orchestration', 'Implementer/reviewer separation', 'Isolated agent contexts', 'Async task queues'],
    quiz: [
      {
        question: {
          en: "Why is it important to decouple the implementing agent from the reviewing agent at Level 7?",
          fr: "Pourquoi est-il important de découpler l'agent implémenteur de l'agent revieweur au niveau 7 ?",
        },
        options: {
          en: [
            "Because two different API keys are required for parallel agents",
            "Because a model reviewing its own output is biased toward approving it — a separate reviewing agent provides more reliable signal",
            "Because the implementing model doesn't have enough tokens left to do a review",
            "Because reviewing requires human judgment that AI cannot provide",
          ],
          fr: [
            "Parce que deux clés API différentes sont nécessaires pour les agents parallèles",
            "Parce qu'un modèle qui review son propre output est biaisé vers son approbation — un agent revieweur séparé fournit un signal plus fiable",
            "Parce que le modèle d'implémentation n'a plus assez de tokens pour faire une review",
            "Parce que la review nécessite un jugement humain que l'IA ne peut pas fournir",
          ],
        },
        correctIndex: 1,
        explanation: {
          en: "A model that writes code and then reviews it is essentially asking \"did I do this right?\" — and the answer is almost always \"yes.\" The model is biased toward its own output. A separate reviewing agent, given only the PR diff and a review-specific mandate, evaluates the work without that bias.",
          fr: "Un modèle qui écrit du code puis le review demande essentiellement \"est-ce que j'ai bien fait ça ?\" — et la réponse est presque toujours \"oui.\" Le modèle est biaisé vers son propre output. Un agent revieweur séparé, ne recevant que le diff de la PR et un mandat spécifique à la review, évalue le travail sans ce biais.",
        },
      },
      {
        question: {
          en: 'The framework says "plan mode is dying" at Level 7. What does this mean?',
          fr: 'Le framework dit que "le plan mode est en train de mourir" au niveau 7. Qu\'est-ce que cela signifie ?',
        },
        options: {
          en: [
            "The plan mode feature is being removed from AI tools",
            "Models at Level 7 plan well enough on their own — the explicit plan step is no longer needed if context and harness are solid",
            "Planning is replaced by having the human specify every step manually",
            "Background agents skip planning entirely and go straight to execution",
          ],
          fr: [
            "La fonctionnalité de plan mode est en cours de suppression des outils IA",
            "Les modèles au niveau 7 planifient suffisamment bien seuls — l'étape de planification explicite n'est plus nécessaire si le contexte et le harness sont solides",
            "La planification est remplacée par la spécification manuelle de chaque étape par l'humain",
            "Les agents en arrière-plan sautent entièrement la planification et passent directement à l'exécution",
          ],
        },
        correctIndex: 1,
        explanation: {
          en: "Plan mode was valuable because earlier models needed the explicit \"plan first, then execute\" structure to avoid costly mistakes. Modern models, when operating in a well-engineered context (solid CLAUDE.md, good harness, clear constraints), can plan implicitly as part of their reasoning.",
          fr: "Le plan mode était précieux car les modèles précédents avaient besoin de la structure explicite \"planifier d'abord, puis exécuter\" pour éviter des erreurs coûteuses. Les modèles modernes, opérant dans un contexte bien ingénié (CLAUDE.md solide, bon harness, contraintes claires), peuvent planifier implicitement dans le cadre de leur raisonnement.",
        },
      },
      {
        question: {
          en: "What is the prerequisite condition for background agents to produce reliable output?",
          fr: "Quelle est la condition préalable pour que les agents en arrière-plan produisent un output fiable ?",
        },
        options: {
          en: [
            "The agent must be connected to the internet",
            "Levels 3-6 must be solid — good context, codified lessons, real tools, and backpressure",
            "The agent must run on a dedicated server",
            "A human must monitor the agent at all times",
          ],
          fr: [
            "L'agent doit être connecté à internet",
            "Les niveaux 3-6 doivent être solides — bon contexte, leçons codifiées, vrais outils et backpressure",
            "L'agent doit tourner sur un serveur dédié",
            "Un humain doit surveiller l'agent en permanence",
          ],
        },
        correctIndex: 1,
        explanation: {
          en: "An unsupervised agent with no context engineering, no codified rules, no tools, and no backpressure is just a faster way to produce bad output. The compounding investment in Levels 3-6 is what makes Level 7 agents trustworthy enough to run overnight.",
          fr: "Un agent sans supervision sans context engineering, sans règles codifiées, sans outils et sans backpressure est juste une façon plus rapide de produire du mauvais output. L'investissement cumulatif dans les niveaux 3-6 est ce qui rend les agents de niveau 7 assez fiables pour tourner la nuit.",
        },
      },
    ],
    exercise: {
      context: {
        en: "You'll configure a background agent task and use a second model as reviewer.",
        fr: "Vous allez configurer une tâche d'agent en arrière-plan et utiliser un second modèle comme revieweur.",
      },
      steps: {
        en: [
          "Identify a self-contained task in one of your repos: a feature, a refactor, a test suite addition — something with a clear definition of done.",
          "Configure it as a background task in Claude Code (or use the `dispatch` pattern if available in your setup).",
          "Set up the task to run against your harness (tests must pass before the task is \"done\").",
          "Let the agent run. Don't supervise it — do something else.",
          "When the agent completes: review the output using a different prompt or model than the one that implemented (ask Claude to review as if it didn't write the code).",
          "Observe the difference in feedback quality between self-review and independent review.",
        ],
        fr: [
          "Identifiez une tâche autonome dans un de vos dépôts : une fonctionnalité, un refactoring, une addition de suite de tests — quelque chose avec une définition claire du \"done\".",
          "Configurez-la comme tâche en arrière-plan dans Claude Code (ou utilisez le pattern `dispatch` si disponible dans votre setup).",
          "Configurez la tâche pour tourner contre votre harness (les tests doivent passer avant que la tâche soit \"done\").",
          "Laissez l'agent tourner. Ne le supervisez pas — faites autre chose.",
          "Quand l'agent termine : reviewez l'output en utilisant un prompt ou modèle différent de celui qui a implémenté (demandez à Claude de reviewer comme s'il n'avait pas écrit le code).",
          "Observez la différence de qualité de feedback entre auto-review et review indépendante.",
        ],
      },
      expectedOutcome: {
        en: "You experience async leverage — work completed without your direct involvement. You also observe why implementer/reviewer separation matters.",
        fr: "Vous vivez le levier asynchrone — du travail accompli sans votre implication directe. Vous observez aussi pourquoi la séparation implémenteur/revieweur est importante.",
      },
    },
  },

  // ─── NIVEAU 8 — Autonomous Agent Teams ────────────────────────────────────
  {
    id: 8,
    title: { en: 'Autonomous Agent Teams', fr: "Équipes d'agents autonomes" },
    subtitle: { en: 'The Frontier — Awareness, Not Practice', fr: 'La Frontière — Sensibilisation, Pas Pratique' },
    groupLabel: { en: 'FRONTIER', fr: 'FRONTIÈRE' },
    intro: {
      en: "Level 8 is the frontier. Agents coordinate peer-to-peer — claiming tasks, sharing findings, resolving conflicts — without a central dispatcher telling them what to do. No hub-and-spoke. No orchestrator. Just agents talking directly to each other. Nobody has mastered this yet, including the labs building it. This level is covered for awareness, not for daily practice.",
      fr: "Le niveau 8 est la frontière. Les agents se coordonnent en pair-à-pair — revendiquant des tâches, partageant des découvertes, résolvant des conflits — sans un distributeur central qui leur dit quoi faire. Pas de hub-and-spoke. Pas d'orchestrateur. Juste des agents qui se parlent directement. Personne n'a encore maîtrisé cela, y compris les labs qui le construisent. Ce niveau est couvert pour la sensibilisation, pas pour la pratique quotidienne.",
    },
    whatItLooksLike: {
      en: [
        "No central orchestrator — agents communicate directly, claim tasks from a shared queue, and hand off work to each other",
        "Agents specialize: some explore, some implement, some validate, some integrate",
        "Conflict resolution without human arbitration — agents must detect and resolve contradictory work",
        "Claude Code's experimental Agent Teams is one early implementation",
        "Reality check: models are still too slow and token-hungry for daily work at this level; the seams show",
      ],
      fr: [
        "Pas d'orchestrateur central — les agents communiquent directement, revendiquent des tâches depuis une file partagée, et se transmettent le travail",
        "Les agents se spécialisent : certains explorent, certains implémentent, certains valident, certains intègrent",
        "Résolution de conflits sans arbitrage humain — les agents doivent détecter et résoudre des travaux contradictoires",
        "Claude Code Agent Teams (expérimental) est une implémentation précoce",
        "Réalité : les modèles sont encore trop lents et gourmands en tokens pour un travail quotidien à ce niveau ; les coutures apparaissent",
      ],
    },
    ceiling: {
      en: "The challenges are real. Without hierarchy, agents become risk-averse and churn — producing safe, small changes rather than bold, coordinated ones. Agents working in parallel can contradict each other's changes. Without a CI pipeline acting as the arbiter, the codebase degrades. The tooling and coordination protocols for Level 8 are still being invented.",
      fr: "Les défis sont réels. Sans hiérarchie, les agents deviennent prudents et tournent en rond — produisant des changements sûrs et petits plutôt que des changements audacieux et coordonnés. Des agents travaillant en parallèle peuvent se contredire mutuellement. Sans un pipeline CI agissant comme arbitre, le codebase se dégrade. Les outils et protocoles de coordination pour le niveau 8 sont encore en cours d'invention.",
    },
    example: {
      setup: {
        en: "Anthropic used 16 parallel agents to build a C compiler from scratch. Separately, Cursor migrated their own production codebase from Solid.js to React using hundreds of concurrent agents.",
        fr: "Anthropic a utilisé 16 agents parallèles pour construire un compilateur C from scratch. Séparément, Cursor a migré leur propre codebase de production de Solid.js vers React en utilisant des centaines d'agents concurrents.",
      },
      outcome: {
        en: "Anthropic's compiler can now compile Linux — but without hierarchy, agents kept breaking existing functionality. Adding a CI pipeline as a shared constraint reduced the breakage significantly. Cursor's migration succeeded, but the scale of coordination required — tracking which agents touched which files, preventing conflicts, maintaining coherent intermediate state — was immense. The tooling built doesn't yet generalize easily to other teams.",
        fr: "Le compilateur d'Anthropic peut maintenant compiler Linux — mais sans hiérarchie, les agents continuaient à casser les fonctionnalités existantes. Ajouter un pipeline CI comme contrainte partagée a réduit significativement les casses. La migration de Cursor a réussi, mais l'échelle de coordination requise — suivre quels agents avaient touché quels fichiers, prévenir les conflits, maintenir un état intermédiaire cohérent — était immense. Les outils construits ne se généralisent pas encore facilement à d'autres équipes.",
      },
    },
    tools: ['Claude Code Agent Teams (experimental)', 'Peer-to-peer agent coordination protocols', 'Shared task queues', 'CI as arbiter', 'Multi-agent conflict resolution'],
    quiz: [
      {
        question: {
          en: "What is the defining characteristic of Level 8 that makes it different from Level 7?",
          fr: "Quelle est la caractéristique définissante du niveau 8 qui le différencie du niveau 7 ?",
        },
        options: {
          en: [
            "Level 8 agents use more powerful AI models",
            "Agents coordinate peer-to-peer without a central orchestrator — they claim tasks and resolve conflicts directly with each other",
            "Level 8 requires a dedicated server infrastructure",
            "Level 8 agents operate faster than Level 7 agents",
          ],
          fr: [
            "Les agents du niveau 8 utilisent des modèles IA plus puissants",
            "Les agents se coordonnent en pair-à-pair sans orchestrateur central — ils revendiquent des tâches et résolvent des conflits directement entre eux",
            "Le niveau 8 nécessite une infrastructure serveur dédiée",
            "Les agents du niveau 8 opèrent plus rapidement que ceux du niveau 7",
          ],
        },
        correctIndex: 1,
        explanation: {
          en: "The structural difference is the removal of a central coordinator. At Level 7, you are the orchestrator — you define tasks and dispatch agents. At Level 8, agents do that coordination themselves: they read a shared task queue, claim work, share findings, and hand off without human dispatching.",
          fr: "La différence structurelle est la suppression d'un coordinateur central. Au niveau 7, vous êtes l'orchestrateur — vous définissez les tâches et distribuez les agents. Au niveau 8, les agents font cette coordination eux-mêmes : ils lisent une file de tâches partagée, revendiquent du travail, partagent des découvertes, et se transmettent le travail sans dispatch humain.",
        },
      },
      {
        question: {
          en: "Anthropic's 16-agent C compiler project kept breaking existing functionality until they added a CI pipeline. What does this tell us about Level 8?",
          fr: "Le projet de compilateur C en 16 agents d'Anthropic continuait à casser les fonctionnalités existantes jusqu'à ce qu'ils ajoutent un pipeline CI. Qu'est-ce que cela nous dit sur le niveau 8 ?",
        },
        options: {
          en: [
            "Anthropic's models were not good enough for this task",
            "Even at the frontier, Level 6 principles (backpressure, CI as arbiter) are necessary to make autonomous agent teams work",
            "CI pipelines slow down agent work too much to be practical",
            "The C programming language is too complex for AI agents",
          ],
          fr: [
            "Les modèles d'Anthropic n'étaient pas assez bons pour cette tâche",
            "Même à la frontière, les principes du niveau 6 (backpressure, CI comme arbitre) sont nécessaires pour que les équipes d'agents autonomes fonctionnent",
            "Les pipelines CI ralentissent trop le travail des agents pour être pratiques",
            "Le langage C est trop complexe pour les agents IA",
          ],
        },
        correctIndex: 1,
        explanation: {
          en: "The levels are additive, not sequential. Level 8 doesn't replace Level 6 — it builds on it. Without a CI pipeline acting as a shared arbiter of correctness, 16 parallel agents can't coordinate effectively: each agent's changes can silently break another's work.",
          fr: "Les niveaux sont additifs, pas séquentiels. Le niveau 8 ne remplace pas le niveau 6 — il s'appuie dessus. Sans un pipeline CI agissant comme arbitre partagé de la correction, 16 agents parallèles ne peuvent pas se coordonner efficacement : les changements de chaque agent peuvent silencieusement casser le travail d'un autre.",
        },
      },
    ],
    exercise: null,
  },
]
