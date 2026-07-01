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
    recap: {
      en: [
        'Tab complete and chat-in-IDE are the foundation — but the AI only acts on what is in its context window.',
        'Use plan mode for any change touching more than one file; review intent before execution.',
        'Read AI output critically: the most dangerous bugs are the ones that look exactly right.',
      ],
      fr: [
        "L'autocomplète et le chat-in-IDE sont la fondation — mais l'IA n'agit que sur ce qui est dans sa fenêtre de contexte.",
        'Utilisez le plan mode pour tout changement touchant plus d\'un fichier ; validez l\'intention avant l\'exécution.',
        'Lisez l\'output de l\'IA de façon critique : les bugs les plus dangereux sont ceux qui semblent exactement corrects.',
      ],
    },
    whyItMatters: {
      en: `The shift from "writing code" to "directing code generation" fundamentally changes the cognitive load of programming. You're no longer a typist — you're a reviewer. The quality of your output is now determined not by how fast you type, but by how well you can verify what the AI produces.\n\nThe most impactful realization at this level: the bottleneck moves from creation to verification. Developers who adapt fastest are those who become excellent at reading and evaluating code they didn't write, rather than those who try to guide the AI line by line.\n\nA well-used Agent IDE reveals something critical: the AI is not intelligent about your codebase — it is informed by whatever is in its context window. This means the quality of your interactions scales directly with how well you curate that context. Level 1-2 is where you first encounter this truth.`,
      fr: `Le passage de "écrire du code" à "diriger la génération de code" change fondamentalement la charge cognitive de la programmation. Vous n'êtes plus un dactylographe — vous êtes un revieweur. La qualité de votre output est maintenant déterminée non pas par la vitesse à laquelle vous tapez, mais par votre capacité à vérifier ce que l'IA produit.\n\nLa réalisation la plus impactante à ce niveau : le goulot d'étranglement passe de la création à la vérification. Les développeurs qui s'adaptent le plus vite sont ceux qui deviennent excellents pour lire et évaluer du code qu'ils n'ont pas écrit.\n\nUn Agent IDE bien utilisé révèle quelque chose de critique : l'IA n'est pas intelligente par rapport à votre codebase — elle est informée par ce qui se trouve dans sa fenêtre de contexte. La qualité de vos interactions évolue donc directement avec la qualité du contexte que vous lui fournissez. C'est la vérité fondamentale que vous rencontrez pour la première fois aux niveaux 1-2.`,
    },
    commonMistakes: {
      en: [
        "Accepting Tab completions without reading them. The AI is often right but confidently wrong in subtle ways — a wrong variable name, an off-by-one, a missing null check. Autocomplete produces exactly the class of bugs that are hardest to spot in review.",
        "Asking vague questions ('fix this code') instead of precise ones ('this function should return the filtered array but returns undefined when input is empty'). Vague inputs produce vague outputs.",
        "Not using plan mode for multi-file changes. Any change touching more than two files should go through plan mode. Without it, you're accepting coordinated changes without understanding the full scope.",
        "Assuming the AI understands your architecture. It only sees what's in its context window — usually the open file and nothing else. Anything outside that window is invisible to it.",
        "Correcting AI mistakes manually without understanding them. If you fix it without understanding why it failed, you'll hit the same mistake on the next related task.",
        "Treating the AI like a search engine instead of a pair programmer. The AI implements, refactors, and reasons about code — not just answers questions.",
      ],
      fr: [
        "Accepter les complétions Tab sans les lire. L'IA se trompe de façon subtile et confiante — un mauvais nom de variable, un décalage de un, un null check manquant. L'autocomplète produit exactement la classe de bugs la plus difficile à détecter en review.",
        "Poser des questions vagues ('corrige ce code') au lieu de précises ('cette fonction doit retourner le tableau filtré mais retourne undefined quand l'entrée est vide'). Des entrées vagues produisent des sorties vagues.",
        "Ne pas utiliser le plan mode pour les modifications multi-fichiers. Tout changement touchant plus de deux fichiers devrait passer par le plan mode.",
        "Supposer que l'IA comprend votre architecture. Elle ne voit que ce qui est dans sa fenêtre de contexte — généralement le fichier ouvert et rien de plus.",
        "Corriger manuellement les erreurs de l'IA sans les comprendre. Si vous les corrigez sans comprendre pourquoi elles se sont produites, vous rencontrerez la même erreur à la prochaine tâche similaire.",
        "Traiter l'IA comme un moteur de recherche plutôt que comme un pair programmer. L'IA implémente, refactorise et raisonne sur le code — pas seulement répond à des questions.",
      ],
    },
    practicalTips: {
      en: [
        "Always provide context before asking for help: paste the relevant function, the error message, and what you expected. The AI cannot infer what isn't there.",
        "Read every Tab completion before accepting it, even one-liners. The risk is highest on completions that look exactly right but have a subtle semantic error.",
        "Use plan mode as your default for any task involving more than one file. Read the plan, note which files it will touch, then check the files it didn't mention after execution.",
        "Write the function signature and a doc comment describing expected behavior before asking the AI to implement. This forces precision on your end and gives the AI an unambiguous target.",
        "When the AI produces something wrong, ask it to explain what it was trying to do. This often reveals a misunderstanding you can fix by rephrasing.",
        "Build the habit of checking imports in every AI-generated file. The AI frequently imports things it didn't use, forgets to import things it did use, or uses packages not in your project.",
      ],
      fr: [
        "Toujours fournir du contexte avant de demander de l'aide : collez la fonction pertinente, le message d'erreur, et ce que vous attendiez. L'IA ne peut pas inférer ce qui n'est pas là.",
        "Lisez chaque complétion Tab avant de l'accepter, même les lignes simples. Le risque est le plus élevé sur les complétions qui semblent exactement correctes mais ont une erreur sémantique subtile.",
        "Utilisez le plan mode par défaut pour toute tâche impliquant plus d'un fichier. Lisez le plan, notez quels fichiers il va toucher, puis vérifiez les fichiers non mentionnés après exécution.",
        "Écrivez la signature de la fonction et un commentaire décrivant le comportement attendu avant de demander à l'IA d'implémenter. Cela force la précision de votre côté.",
        "Quand l'IA produit quelque chose de faux, demandez-lui d'expliquer ce qu'elle essayait de faire. Cela révèle souvent un malentendu que vous pouvez corriger en reformulant.",
        "Développez l'habitude de vérifier les imports dans chaque fichier généré par l'IA. L'IA importe fréquemment des choses qu'elle n'utilise pas ou oublie d'importer ce dont elle a besoin.",
      ],
    },
    goingDeeper: {
      en: `The real signal that you've moved past Level 1-2: you've caught an AI mistake before it caused a bug in production — not by reviewing every line, but because you understood the change well enough to spot the anomaly.\n\nThe question to carry forward: "Does the AI have all the context it needs to solve this correctly?" When the answer is "probably not," you're about to get a wrong answer. The solution isn't to correct wrong answers after the fact — it's to provide better context upfront. That realization is the entry point to Level 3.`,
      fr: `Le vrai signal que vous avez dépassé les niveaux 1-2 : vous avez intercepté une erreur de l'IA avant qu'elle ne cause un bug en production — non pas en reviewant chaque ligne, mais parce que vous compreniez suffisamment le changement pour repérer l'anomalie.\n\nLa question à porter vers l'avant : "Est-ce que l'IA a tout le contexte dont elle a besoin pour résoudre cela correctement ?" Quand la réponse est "probablement pas", vous allez obtenir une mauvaise réponse. La solution n'est pas de corriger les mauvaises réponses après coup — c'est de fournir un meilleur contexte en amont. Cette réalisation est le point d'entrée du niveau 3.`,
    },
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
    exercises: [
    {
      id: 1,
      title: { en: 'Make a multi-file change with plan mode', fr: 'Faire une modification multi-fichiers avec le plan mode' },
      difficulty: 'core',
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
      reflectionPrompt: {
        en: "Which files did the AI touch, and which related files did it miss? What did that reveal about the limits of its context?",
        fr: "Quels fichiers l'IA a-t-elle touchés, et quels fichiers liés a-t-elle ratés ? Qu'est-ce que cela révèle sur les limites de son contexte ?",
      },
    },
    {
      id: 2,
      title: { en: 'Catch a wrong Tab completion', fr: 'Intercepter une mauvaise complétion Tab' },
      difficulty: 'guided',
      context: {
        en: 'A short warm-up to build the habit of reading AI output critically instead of accepting it on reflex.',
        fr: "Un échauffement court pour prendre l'habitude de lire l'output de l'IA de façon critique plutôt que de l'accepter par réflexe.",
      },
      steps: {
        en: [
          'In any project, start writing a function and let autocomplete suggest the body.',
          'Before pressing Tab, read the suggestion line by line.',
          'Find at least one thing you would change (a name, an edge case, a missing check).',
          'Either fix it or reject the suggestion and write it yourself.',
        ],
        fr: [
          "Dans un projet, commencez à écrire une fonction et laissez l'autocomplète proposer le corps.",
          'Avant d\'appuyer sur Tab, lisez la suggestion ligne par ligne.',
          'Trouvez au moins une chose que vous changeriez (un nom, un cas limite, un check manquant).',
          'Corrigez-la, ou rejetez la suggestion et écrivez-la vous-même.',
        ],
      },
      expectedOutcome: {
        en: 'You stop treating completions as correct-by-default and start reviewing them as code you own.',
        fr: 'Vous cessez de considérer les complétions comme correctes par défaut et commencez à les reviewer comme du code dont vous êtes responsable.',
      },
      reflectionPrompt: {
        en: 'What exactly was wrong (or risky) in the completion you reviewed, and would you have caught it on reflex?',
        fr: "Qu'est-ce qui clochait (ou était risqué) précisément dans la complétion que vous avez reviewée, et l'auriez-vous attrapé par réflexe ?",
      },
    },
    {
      id: 3,
      title: { en: 'Predict the AI’s blindspot before running', fr: "Prédire l'angle mort de l'IA avant de lancer" },
      difficulty: 'stretch',
      context: {
        en: 'Push your context awareness: anticipate where the AI will fail before it does.',
        fr: 'Poussez votre conscience du contexte : anticipez où l\'IA va échouer avant qu\'elle ne le fasse.',
      },
      steps: {
        en: [
          'Pick a change that touches a widely-imported module.',
          'BEFORE asking the AI, write down which files you predict it will forget to update.',
          'Ask the AI in plan mode and compare its plan to your prediction.',
          'Run it, then verify the files you predicted — were you right?',
        ],
        fr: [
          'Choisissez un changement qui touche un module largement importé.',
          "AVANT de demander à l'IA, notez quels fichiers vous prédisez qu'elle oubliera de mettre à jour.",
          "Demandez à l'IA en plan mode et comparez son plan à votre prédiction.",
          'Lancez, puis vérifiez les fichiers prédits — aviez-vous raison ?',
        ],
      },
      expectedOutcome: {
        en: 'You can now predict context gaps in advance — the skill that drives everything in Level 3.',
        fr: 'Vous savez désormais prédire les manques de contexte à l\'avance — la compétence qui pilote tout le niveau 3.',
      },
      reflectionPrompt: {
        en: 'How accurate was your prediction, and what does the gap (or match) tell you about how the AI selects context?',
        fr: "À quel point votre prédiction était-elle juste, et que vous apprend l'écart (ou la concordance) sur la façon dont l'IA sélectionne son contexte ?",
      },
    },
    ],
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
    recap: {
      en: [
        'The AI is only as good as the context it can see — its blindspots are context gaps, not intelligence gaps.',
        'Your job shifts from typing to verifying; read every change you accept.',
        'The next limitation — re-explaining the same rules every session — is what Context Engineering solves.',
      ],
      fr: [
        "L'IA ne vaut que le contexte qu'elle peut voir — ses angles morts sont des manques de contexte, pas d'intelligence.",
        'Votre rôle passe de la frappe à la vérification ; lisez chaque changement que vous acceptez.',
        'La prochaine limite — réexpliquer les mêmes règles à chaque session — est ce que le Context Engineering résout.',
      ],
    },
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
    exercises: [
    {
      id: 1,
      title: { en: 'Diagnose the AI’s blindspot', fr: "Diagnostiquer l'angle mort de l'IA" },
      difficulty: 'core',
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
      reflectionPrompt: {
        en: "In your own words: what single piece of information, given upfront, would have prevented the AI's blindspot? That answer is your entry point to Level 3.",
        fr: "Dans vos mots : quelle information unique, donnée en amont, aurait évité l'angle mort de l'IA ? Cette réponse est votre porte d'entrée vers le niveau 3.",
      },
    },
    {
      id: 2,
      title: { en: 'Write the missing instruction', fr: "Rédiger l'instruction manquante" },
      difficulty: 'stretch',
      context: {
        en: 'Turn your diagnosis into a concrete instruction — the first taste of context engineering.',
        fr: 'Transformez votre diagnostic en instruction concrète — un premier avant-goût du context engineering.',
      },
      steps: {
        en: [
          'Take the blindspot you identified in the previous exercise.',
          'Write a single, specific instruction that would have prevented it.',
          'Re-run a similar task with that instruction pasted at the top of your prompt.',
          'Observe whether the AI now handles the dependency correctly.',
        ],
        fr: [
          "Reprenez l'angle mort identifié dans l'exercice précédent.",
          "Rédigez une instruction unique et spécifique qui l'aurait évité.",
          'Relancez une tâche similaire en collant cette instruction en tête de votre prompt.',
          "Observez si l'IA gère désormais la dépendance correctement.",
        ],
      },
      expectedOutcome: {
        en: 'You feel directly how a single well-placed instruction changes the output — the core of Level 3.',
        fr: 'Vous ressentez directement comment une seule instruction bien placée change l\'output — le cœur du niveau 3.',
      },
      reflectionPrompt: {
        en: 'What did you write, and did it work on the first try? If not, how would you make it more specific?',
        fr: 'Qu\'avez-vous écrit, et a-t-elle fonctionné du premier coup ? Sinon, comment la rendriez-vous plus spécifique ?',
      },
    },
    ],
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
    recap: {
      en: [
        'A precise, tested rule beats ten vague ones — and always explain the WHY behind a rule.',
        'When the AI is wrong, ask "what was missing from its context?" before blaming the model.',
        'Context engineering helps this session; codifying lessons so they persist is the leap to Level 4.',
      ],
      fr: [
        'Une règle précise et testée vaut mieux que dix vagues — et expliquez toujours le POURQUOI d\'une règle.',
        'Quand l\'IA se trompe, demandez "qu\'est-ce qui manquait dans son contexte ?" avant de blâmer le modèle.',
        'Le context engineering aide cette session ; codifier les leçons pour qu\'elles persistent est le saut vers le niveau 4.',
      ],
    },
    whyItMatters: {
      en: `CLAUDE.md is arguably the single highest-ROI investment in AI-assisted development. A well-crafted rules file can prevent hundreds of correction cycles across your entire team, indefinitely. Unlike code, which only benefits the feature it implements, a good rule compounds every time the AI touches your codebase.\n\nThe deeper insight: context engineering shifts the problem from "how do I correct this AI?" to "why didn't the AI have what it needed?" This mindset change is subtle but profound. When the AI makes a mistake, the first question stops being "what's wrong with the model?" and becomes "what was missing from its context?" Almost always, it's the latter — and the fix is permanent.\n\nA well-engineered context also reveals something important: the AI isn't unintelligent, it's uninformed. Give it the right context and it suddenly performs like it deeply understands your codebase. This isn't magic — it's information architecture.`,
      fr: `CLAUDE.md est sans doute l'investissement au ROI le plus élevé dans le développement assisté par IA. Un fichier de règles bien rédigé peut prévenir des centaines de cycles de correction sur toute votre équipe, indéfiniment. Contrairement au code, qui ne bénéficie qu'à la fonctionnalité qu'il implémente, une bonne règle se cumule à chaque fois que l'IA touche votre codebase.\n\nL'insight plus profond : le context engineering déplace le problème de "comment corriger cette IA ?" à "pourquoi l'IA n'avait pas ce dont elle avait besoin ?" Ce changement de mentalité est subtil mais profond. Quand l'IA se trompe, la première question cesse d'être "qu'est-ce qui ne va pas avec le modèle ?" pour devenir "qu'est-ce qui manquait dans son contexte ?" Presque toujours, c'est la seconde — et le correctif est permanent.\n\nUn contexte bien ingénié révèle également quelque chose d'important : l'IA n'est pas inintelligente, elle est désinformée. Donnez-lui le bon contexte et elle performe soudainement comme si elle comprenait profondément votre codebase. Ce n'est pas de la magie — c'est de l'architecture de l'information.`,
    },
    commonMistakes: {
      en: [
        "Writing rules that are too generic ('always write clean code', 'follow best practices'). The AI already knows general best practices. Rules that change behavior are specific and concrete: 'Use Zod for all input validation. Never use manual type checking or custom validators.'",
        "Forgetting to explain WHY. A rule without context is just a command. 'Never import lodash — we use native array methods for bundle size.' gives the AI enough to reason about edge cases. 'Never import lodash' doesn't.",
        "Not testing rules after writing them. Write the rule, then immediately ask the AI to do something that would have triggered the old mistake. If it still fails, the rule isn't specific enough.",
        "Over-filling CLAUDE.md past 80-100 lines. Beyond that, the model's attention starts to diffuse. Rules compete with each other for relevance. If you need more, use a docs/ folder for extended documentation and reference it from CLAUDE.md.",
        "Updating CLAUDE.md reactively only when things break, rather than proactively encoding what you know the AI needs before it fails.",
        "Mixing architectural decisions with coding conventions. Keep CLAUDE.md focused on behaviors — what to do and what to avoid. Architecture documentation belongs in docs/architecture.md.",
      ],
      fr: [
        "Écrire des règles trop génériques ('toujours écrire du code propre', 'suivre les bonnes pratiques'). L'IA connaît déjà les bonnes pratiques générales. Les règles qui changent le comportement sont spécifiques et concrètes : 'Utiliser Zod pour toute validation d'entrée. Ne jamais utiliser de vérification de types manuelle.'",
        "Oublier d'expliquer POURQUOI. Une règle sans contexte n'est qu'un ordre. 'Ne jamais importer lodash — nous utilisons des méthodes de tableau natives pour la taille du bundle.' donne à l'IA suffisamment pour raisonner sur les cas limites.",
        "Ne pas tester les règles après les avoir écrites. Rédigez la règle, puis demandez immédiatement à l'IA de faire quelque chose qui aurait déclenché l'ancienne erreur. Si elle échoue encore, la règle n'est pas assez spécifique.",
        "Remplir CLAUDE.md au-delà de 80-100 lignes. Au-delà, l'attention du modèle commence à se diffuser. Les règles entrent en compétition pour leur pertinence.",
        "Mettre à jour CLAUDE.md de façon réactive seulement quand les choses cassent, plutôt qu'encoder proactivement ce que vous savez que l'IA a besoin avant qu'elle échoue.",
        "Mélanger les décisions architecturales avec les conventions de code. Gardez CLAUDE.md focalisé sur les comportements. La documentation d'architecture appartient à docs/architecture.md.",
      ],
    },
    practicalTips: {
      en: [
        "Start with your most painful repeated correction — what do you re-explain to the AI every session? That's your first CLAUDE.md entry. One precise, tested rule is worth more than ten vague ones.",
        "Include a 'Stack' section at the top: exact framework versions, database, key libraries. The AI will infer from context but explicit beats implicit every time.",
        "Write rules in the second person, present tense: 'You are working in a Next.js 14 App Router project. Always use Server Components by default unless client-side state is required.' This reads naturally in the AI's context.",
        "Add code examples alongside rules. 'Use this pattern:' followed by a snippet is more reliable than a text description alone. The AI learns from examples better than from instructions.",
        "Test every new rule before committing it: ask the AI to implement something that would have triggered the old mistake. If it doesn't, refine the rule. If it does prevent the mistake, it earns its place.",
        "Schedule a monthly CLAUDE.md audit: remove rules for deprecated patterns, consolidate overlapping rules, and verify every rule is still relevant. Stale rules create noise.",
      ],
      fr: [
        "Commencez par votre correction répétée la plus douloureuse — qu'est-ce que vous réexpliquez à l'IA à chaque session ? C'est votre première entrée CLAUDE.md. Une règle précise et testée vaut mieux que dix règles vagues.",
        "Incluez une section 'Stack' en haut : versions exactes du framework, base de données, bibliothèques clés. L'IA inférera du contexte mais l'explicite bat l'implicite à chaque fois.",
        "Rédigez les règles à la deuxième personne, au présent : 'Vous travaillez dans un projet Next.js 14 App Router. Utilisez toujours les Server Components par défaut sauf si l'état côté client est nécessaire.'",
        "Ajoutez des exemples de code à côté des règles. 'Utilisez ce pattern :' suivi d'un snippet est plus fiable qu'une description textuelle seule. L'IA apprend mieux des exemples que des instructions.",
        "Testez chaque nouvelle règle avant de la valider : demandez à l'IA d'implémenter quelque chose qui aurait déclenché l'ancienne erreur. Si la règle la prévient, elle mérite sa place.",
        "Planifiez un audit mensuel de CLAUDE.md : supprimez les règles pour les patterns dépréciés, consolidez les règles qui se chevauchent, vérifiez que chaque règle est encore pertinente.",
      ],
    },
    goingDeeper: {
      en: `The test: start a fresh session in your repo with no additional context — just your CLAUDE.md. Ask the AI to implement a feature that would typically trigger your most common corrections. If it gets it right on the first attempt without any clarification from you, your context engineering is working.\n\nThe harder question: are you fixing the AI's output, or are you fixing your context? Both produce the same immediate result, but only one compounds. Every correction that doesn't become a rule is time you'll spend again next session.`,
      fr: `Le test : commencez une nouvelle session dans votre dépôt sans contexte supplémentaire — juste votre CLAUDE.md. Demandez à l'IA d'implémenter une fonctionnalité qui déclencherait normalement vos corrections les plus courantes. Si elle réussit du premier coup sans clarification de votre part, votre context engineering fonctionne.\n\nLa question plus difficile : est-ce que vous corrigez l'output de l'IA, ou est-ce que vous corrigez votre contexte ? Les deux produisent le même résultat immédiat, mais un seul se cumule. Chaque correction qui ne devient pas une règle est du temps que vous passerez à nouveau à la prochaine session.`,
    },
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
    exercises: [
    {
      id: 1,
      title: { en: 'Write your first CLAUDE.md', fr: 'Écrire votre premier CLAUDE.md' },
      difficulty: 'core',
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
      reflectionPrompt: {
        en: "Which of your rules changed the AI's behavior the most, and why? Which one had no visible effect — and was it too vague?",
        fr: "Laquelle de vos règles a le plus changé le comportement de l'IA, et pourquoi ? Laquelle n'a eu aucun effet visible — et était-elle trop vague ?",
      },
      deliverable: {
        label: {
          en: 'Paste the CLAUDE.md (or .cursorrules) you wrote. Keep it as your starting template for future projects.',
          fr: 'Collez le CLAUDE.md (ou .cursorrules) que vous avez écrit. Gardez-le comme modèle de départ pour vos futurs projets.',
        },
        placeholder: {
          en: '# Stack\n...\n\n# Rules\n- Use Zod for all input validation...',
          fr: '# Stack\n...\n\n# Règles\n- Utiliser Zod pour toute validation d\'entrée...',
        },
      },
    },
    {
      id: 2,
      title: { en: 'Test a rule until it holds', fr: 'Tester une règle jusqu\'à ce qu\'elle tienne' },
      difficulty: 'stretch',
      context: {
        en: 'A rule only counts if it actually changes behaviour. Prove it — and refine it if it doesn\'t.',
        fr: "Une règle ne compte que si elle change réellement le comportement. Prouvez-le — et affinez-la sinon.",
      },
      steps: {
        en: [
          'Take one rule from your CLAUDE.md that targets a recurring mistake.',
          'In a fresh session, ask the AI to do something that would trigger that mistake.',
          'If the AI still makes it, the rule is too vague — rewrite it with a concrete example.',
          'Repeat until the AI gets it right with no extra prompting.',
        ],
        fr: [
          'Prenez une règle de votre CLAUDE.md qui vise une erreur récurrente.',
          "Dans une nouvelle session, demandez à l'IA quelque chose qui déclencherait cette erreur.",
          "Si l'IA la commet encore, la règle est trop vague — réécrivez-la avec un exemple concret.",
          "Répétez jusqu'à ce que l'IA réussisse sans prompt supplémentaire.",
        ],
      },
      expectedOutcome: {
        en: 'You learn the difference between a rule that reads well and a rule that works.',
        fr: 'Vous apprenez la différence entre une règle qui se lit bien et une règle qui fonctionne.',
      },
      reflectionPrompt: {
        en: 'How many iterations did it take, and what made the final version of the rule actually stick?',
        fr: 'Combien d\'itérations a-t-il fallu, et qu\'est-ce qui a fait que la version finale de la règle a vraiment tenu ?',
      },
    },
    ],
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
    recap: {
      en: [
        'The loop is PLAN → DELEGATE → ASSESS → CODIFY — the CODIFY step is what makes learning compound.',
        'Every repeated correction is a signal: a gap in your documented knowledge, not a model failure.',
        'Don\'t codify everything — over-specified rules become brittle. Be selective.',
      ],
      fr: [
        'La boucle est PLAN → DÉLÉGUER → ÉVALUER → CODIFIER — l\'étape CODIFIER est ce qui rend l\'apprentissage cumulatif.',
        'Chaque correction répétée est un signal : un manque dans votre documentation, pas un échec du modèle.',
        'Ne codifiez pas tout — des règles trop spécifiées deviennent fragiles. Soyez sélectif.',
      ],
    },
    whyItMatters: {
      en: `Compounding engineering solves the most frustrating problem in AI-assisted development: the stateless session. Every time you start a new AI session, the model starts with zero memory of your previous work. Without an active compounding practice, you spend a significant portion of every session re-teaching the AI your project's conventions. With it, every session picks up where the last left off.\n\nThe mathematics apply literally. If a repeated correction takes 3 minutes and you encounter it twice a week, that's roughly 5 hours per year — per mistake. A rule that takes 5 minutes to codify eliminates that cost permanently, across every developer who works in that repo, for the lifetime of the project. The ROI compounds over time and scales with team size.\n\nMore subtly, the CODIFY discipline changes how you think about AI mistakes. They stop being frustrations and start being signals. Every repeated error is the system telling you: this is a gap in your documented knowledge. It's information, not failure.`,
      fr: `Le compounding engineering résout le problème le plus frustrant du développement assisté par IA : la session sans état. À chaque nouvelle session IA, le modèle repart de zéro sans mémoire de votre travail précédent. Sans une pratique active de compounding, vous passez une partie significative de chaque session à réenseigner à l'IA les conventions de votre projet. Avec elle, chaque session reprend là où la dernière s'est arrêtée.\n\nLes mathématiques s'appliquent littéralement. Si une correction répétée prend 3 minutes et que vous la rencontrez deux fois par semaine, c'est environ 5 heures par an — par erreur. Une règle qui prend 5 minutes à codifier élimine ce coût de façon permanente, pour tous les développeurs qui travaillent dans ce dépôt, pour la durée de vie du projet.\n\nPlus subtilement, la discipline CODIFIER change la façon dont vous percevez les erreurs de l'IA. Elles cessent d'être des frustrations pour devenir des signaux. Chaque erreur répétée est le système qui vous dit : voici un manque dans votre documentation. C'est de l'information, pas un échec.`,
    },
    commonMistakes: {
      en: [
        "Fixing AI output without completing the CODIFY step. This is the most common failure mode. The mistake gets fixed, the session continues, and the same mistake reappears next session. The correction has zero persistence.",
        "Writing rules that are too broad to be useful. 'Be more careful with TypeScript' doesn't change behavior. 'Every function parameter must have an explicit type annotation — never use implicit any' does.",
        "Codifying in the moment without verification. Write the rule, test it immediately. If it doesn't prevent the mistake, refine it before committing. A rule that doesn't work is worse than no rule.",
        "Letting CLAUDE.md become a graveyard of outdated rules. Rules about libraries you no longer use, patterns you've abandoned, decisions that have been reversed. Stale rules create confusion and degrade output quality.",
        "Codifying every mistake instead of only recurring ones. One-off mistakes don't warrant rules. The threshold: has this happened more than twice? Will it likely happen again?",
        "Skipping the ASSESS step before CODIFY. If you don't understand why the mistake happened, the rule you write will address the symptom rather than the cause.",
      ],
      fr: [
        "Corriger l'output de l'IA sans compléter l'étape CODIFIER. C'est le mode d'échec le plus courant. L'erreur est corrigée, la session continue, et la même erreur réapparaît à la prochaine session. La correction n'a aucune persistance.",
        "Écrire des règles trop larges pour être utiles. 'Soyez plus prudent avec TypeScript' ne change pas le comportement. 'Chaque paramètre de fonction doit avoir une annotation de type explicite — ne jamais utiliser implicit any' oui.",
        "Codifier dans le moment sans vérification. Rédigez la règle, testez-la immédiatement. Si elle ne prévient pas l'erreur, affinez-la avant de la valider. Une règle qui ne fonctionne pas est pire que pas de règle.",
        "Laisser CLAUDE.md devenir un cimetière de règles obsolètes. Règles pour des bibliothèques que vous n'utilisez plus, des patterns que vous avez abandonnés, des décisions qui ont été inversées. Les règles obsolètes créent de la confusion.",
        "Codifier chaque erreur au lieu des erreurs récurrentes seulement. Les erreurs ponctuelles ne justifient pas de règles. Le seuil : est-ce arrivé plus de deux fois ? Est-ce susceptible de se reproduire ?",
        "Sauter l'étape ÉVALUER avant CODIFIER. Si vous ne comprenez pas pourquoi l'erreur s'est produite, la règle que vous écrivez adressera le symptôme plutôt que la cause.",
      ],
    },
    practicalTips: {
      en: [
        "After every AI correction, ask: 'What single sentence would have prevented this?' Write it down even if you don't add it to CLAUDE.md yet. Review at the end of the week and add the ones that recurred.",
        "Keep a docs/patterns/ folder with canonical code examples. Reference these from CLAUDE.md: 'See docs/patterns/api-response.ts for the standard format.' The example is more reliable than any description.",
        "The CODIFY step should be fast. If capturing a rule takes more than 5 minutes, you're over-engineering it. A rough rule that gets refined is better than a perfect rule that never gets written.",
        "Schedule a monthly CLAUDE.md audit: remove rules for deprecated patterns, consolidate overlapping rules. A lean, current rules file performs better than a comprehensive, stale one.",
        "Track corrections in a running log. Patterns become obvious after a few weeks. You'll start to see which categories of mistakes recur most — those are your highest-value rules.",
        "When you add a rule, also add the date. This helps during audits: rules older than 6 months with no recent relevance are candidates for removal.",
      ],
      fr: [
        "Après chaque correction de l'IA, demandez-vous : 'Quelle phrase unique aurait empêché cela ?' Notez-la même si vous ne l'ajoutez pas encore à CLAUDE.md. Reviewez en fin de semaine et ajoutez celles qui ont recidivé.",
        "Maintenez un dossier docs/patterns/ avec des exemples de code canoniques. Référencez-les depuis CLAUDE.md : 'Voir docs/patterns/api-response.ts pour le format standard.' L'exemple est plus fiable que n'importe quelle description.",
        "L'étape CODIFIER doit être rapide. Si capturer une règle prend plus de 5 minutes, vous sur-ingénieriez. Une règle approximative qui sera affinée est meilleure qu'une règle parfaite qui n'est jamais écrite.",
        "Planifiez un audit mensuel de CLAUDE.md : supprimez les règles pour les patterns dépréciés, consolidez les règles qui se chevauchent. Un fichier lean et actuel performe mieux qu'un fichier exhaustif et périmé.",
        "Suivez les corrections dans un journal continu. Les patterns deviennent évidents après quelques semaines. Vous commencerez à voir quelles catégories d'erreurs récidivent le plus — ce sont vos règles à plus haute valeur.",
        "Quand vous ajoutez une règle, ajoutez aussi la date. Cela aide lors des audits : les règles de plus de 6 mois sans pertinence récente sont candidates à la suppression.",
      ],
    },
    goingDeeper: {
      en: `The signal that you've genuinely mastered Level 4: you stop being surprised by the same mistake twice. Not because you've memorized the AI's failure modes, but because your system captures them automatically.\n\nThe deeper test: could a new team member join your project and, using only your CLAUDE.md and docs/, produce output that matches your team's standards on their first AI session? If not, there are gaps in your documented knowledge worth filling. The goal is a self-documenting AI environment — one that onboards both humans and AI models alike.`,
      fr: `Le signal que vous avez vraiment maîtrisé le niveau 4 : vous cessez d'être surpris par la même erreur deux fois. Non pas parce que vous avez mémorisé les modes d'échec de l'IA, mais parce que votre système les capture automatiquement.\n\nLe test plus profond : un nouveau membre de l'équipe pourrait-il rejoindre votre projet et, en utilisant uniquement votre CLAUDE.md et docs/, produire un output qui correspond aux standards de votre équipe dès sa première session IA ? Si non, il y a des lacunes dans votre documentation qui méritent d'être comblées. L'objectif est un environnement IA qui s'auto-documente — qui intègre à la fois les humains et les modèles IA.`,
    },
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
    exercises: [
    {
      id: 1,
      title: { en: 'Codify a recurring mistake', fr: 'Codifier une erreur récurrente' },
      difficulty: 'core',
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
      reflectionPrompt: {
        en: "What recurring correction did you codify, and how exactly did you phrase it? Verify in a fresh session that the AI now gets it right without being told.",
        fr: "Quelle correction récurrente avez-vous codifiée, et comment l'avez-vous exactement formulée ? Vérifiez dans une nouvelle session que l'IA réussit désormais sans qu'on le lui dise.",
      },
    },
    {
      id: 2,
      title: { en: 'Run one full PLAN→CODIFY loop', fr: 'Dérouler une boucle PLAN→CODIFIER complète' },
      difficulty: 'stretch',
      context: {
        en: 'Practice the whole compounding loop on a single real task, ending with the CODIFY step that most people skip.',
        fr: "Pratiquez toute la boucle cumulative sur une vraie tâche, en finissant par l'étape CODIFIER que la plupart des gens sautent.",
      },
      steps: {
        en: [
          'PLAN: pick a small task and have the AI write a plan first.',
          'DELEGATE: let the AI execute the plan.',
          'ASSESS: review the result and note every correction you had to make.',
          'CODIFY: turn at least one correction into a durable rule or doc entry — do not skip this.',
        ],
        fr: [
          "PLAN : choisissez une petite tâche et faites d'abord écrire un plan par l'IA.",
          "DÉLÉGUER : laissez l'IA exécuter le plan.",
          'ÉVALUER : reviewez le résultat et notez chaque correction que vous avez dû faire.',
          'CODIFIER : transformez au moins une correction en règle ou entrée de doc durable — ne sautez pas cette étape.',
        ],
      },
      expectedOutcome: {
        en: 'You internalize the loop as a habit, with CODIFY as the step that makes the next session better.',
        fr: 'Vous intégrez la boucle comme une habitude, avec CODIFIER comme l\'étape qui rend la prochaine session meilleure.',
      },
      reflectionPrompt: {
        en: 'Which correction did you codify, and why that one rather than the others you noted?',
        fr: 'Quelle correction avez-vous codifiée, et pourquoi celle-là plutôt que les autres notées ?',
      },
    },
    ],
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
    recap: {
      en: [
        'MCP and Skills give the AI new capabilities — it stops only reasoning and starts acting on the world.',
        'A tool is only as usable as its description; the model reads it to decide when and how to call.',
        'Expose tools deliberately — too many choices per turn degrades the quality of tool selection.',
      ],
      fr: [
        'MCP et Skills donnent à l\'IA de nouvelles capacités — elle cesse de seulement raisonner et commence à agir sur le monde.',
        'Un outil ne vaut que sa description ; le modèle la lit pour décider quand et comment l\'appeler.',
        'Exposez les outils délibérément — trop de choix par tour dégrade la qualité de la sélection.',
      ],
    },
    whyItMatters: {
      en: `Before Level 5, the AI is a powerful thinking partner — it can reason, write, and review, but it can only work with information you provide it. MCP changes this fundamentally: the AI can now act in the real world. It can query your production database, navigate a browser, search your codebase, create tickets, trigger CI jobs, and read from external APIs — without you copying and pasting data between tools.\n\nThe practical impact is a collapse of the "context-switching tax." Previously, every interaction with an external system required you to gather the data, bring it to the AI, process the response, then take the AI's output back to the tool. With MCP, the AI traverses this loop itself. The cognitive burden on you drops significantly.\n\nSkills extend this further: they transform institutional knowledge from something that lives in people's heads into versioned, shareable infrastructure. A Skill that took one engineer a day to build can save every team member hours every week, indefinitely. The economics of knowledge codification apply at full force here.`,
      fr: `Avant le niveau 5, l'IA est un puissant partenaire de réflexion — elle peut raisonner, écrire et reviewer, mais elle ne peut travailler qu'avec les informations que vous lui fournissez. MCP change cela fondamentalement : l'IA peut maintenant agir dans le monde réel. Elle peut interroger votre base de données de production, naviguer dans un navigateur, créer des tickets, déclencher des jobs CI, et lire depuis des APIs externes — sans que vous copiez-colliez des données entre des outils.\n\nL'impact pratique est l'effondrement de la "taxe de changement de contexte". Auparavant, chaque interaction avec un système externe nécessitait que vous rassembliez les données, les apportiez à l'IA, traitiez la réponse, puis rapportiez l'output de l'IA à l'outil. Avec MCP, l'IA traverse cette boucle elle-même.\n\nLes Skills étendent cela encore plus loin : elles transforment la connaissance institutionnelle de quelque chose qui vit dans les têtes des gens en infrastructure versionnée et partageable. Une Skill qui a pris un jour à un ingénieur à construire peut faire gagner à chaque membre de l'équipe des heures chaque semaine, indéfiniment.`,
    },
    commonMistakes: {
      en: [
        "Installing MCPs with overly broad permissions. An MCP that can read and write your entire filesystem is a significant security surface. Restrict each MCP to the minimum scope it needs to function — read-only where possible, path-scoped where not.",
        "Giving the AI too many tools at once. Counter-intuitively, more tools can make the AI worse. When a model has 15+ tools available, it makes more tool selection errors than with 5. Expose only the tools relevant to the current task.",
        "Building monolithic Skills that try to do too much. A Skill that 'handles the full PR lifecycle' is brittle and hard to debug when it fails. Three smaller Skills (create PR, review PR, merge PR) compose better and fail more gracefully.",
        "Not versioning Skills. An unversioned Skill is technical debt. When it breaks or silently changes behavior, you have no history and no rollback. Treat Skills like code: PRs, reviews, version tags.",
        "Skipping edge-case testing before sharing a Skill with your team. A Skill that fails silently on 10% of inputs is worse than no Skill at all — it produces wrong results without any indication that something went wrong.",
        "Using MCP for simple lookups that direct file reads would handle. The overhead of an MCP call isn't worth it for operations that take milliseconds natively. Save MCP for operations that genuinely require crossing a system boundary.",
      ],
      fr: [
        "Installer des MCPs avec des permissions trop larges. Un MCP qui peut lire et écrire tout votre système de fichiers est une surface de sécurité significative. Restreignez chaque MCP à la portée minimale dont il a besoin — lecture seule quand possible, limité à un chemin sinon.",
        "Donner à l'IA trop d'outils à la fois. De façon contre-intuitive, plus d'outils peuvent rendre l'IA moins bonne. Quand un modèle a 15+ outils disponibles, il fait plus d'erreurs de sélection d'outils qu'avec 5.",
        "Construire des Skills monolithiques qui essaient de tout faire. Une Skill qui 'gère tout le cycle de vie des PRs' est fragile et difficile à déboguer. Trois Skills plus petites composent mieux et échouent plus gracieusement.",
        "Ne pas versionner les Skills. Une Skill non versionnée est de la dette technique. Quand elle casse ou change silencieusement de comportement, vous n'avez pas d'historique ni de rollback. Traitez les Skills comme du code.",
        "Sauter les tests de cas limites avant de partager une Skill avec votre équipe. Une Skill qui échoue silencieusement sur 10% des entrées est pire que pas de Skill — elle produit des résultats incorrects sans aucune indication.",
        "Utiliser MCP pour des recherches simples qu'une lecture de fichier directe suffirait à gérer. La surcharge d'un appel MCP n'en vaut pas la peine pour des opérations qui prennent des millisecondes nativement.",
      ],
    },
    practicalTips: {
      en: [
        "Start with two MCPs: filesystem access and a search tool (web or internal). These have immediate, universal ROI and are low-risk. Build familiarity with MCP patterns before adding more.",
        "When building a Skill, write the description first. If you can't describe it in one sentence without using 'and,' it's doing too much. Split it into two Skills with clear boundaries.",
        "Test each Skill against edge cases before sharing with your team: empty inputs, malformed data, missing files, API failures. A Skill is only trustworthy when its failure modes are understood.",
        "Document each Skill's preconditions, inputs, outputs, and failure modes as if it were an API endpoint. This documentation is what makes the Skill trustworthy enough to invoke unsupervised.",
        "For database MCPs: start in read-only mode. Verify that the read behavior is exactly what you expect before enabling write access. Writes through MCP bypass the application layer — there's no undo.",
        "Maintain a team Skills library with a clear naming convention and ownership model. A Skill nobody knows about is dead code. A Skill with no owner is a liability.",
      ],
      fr: [
        "Commencez par deux MCPs : l'accès au système de fichiers et un outil de recherche (web ou interne). Ces MCPs ont un ROI immédiat et universel, et sont à faible risque. Construisez une familiarité avec les patterns MCP avant d'en ajouter plus.",
        "Quand vous construisez une Skill, rédigez d'abord la description. Si vous ne pouvez pas la décrire en une phrase sans utiliser 'et', elle fait trop de choses. Divisez-la en deux Skills avec des limites claires.",
        "Testez chaque Skill contre les cas limites avant de la partager avec votre équipe : entrées vides, données malformées, fichiers manquants, échecs d'API. Une Skill n'est fiable que lorsque ses modes d'échec sont compris.",
        "Documentez les préconditions, entrées, sorties et modes d'échec de chaque Skill comme s'il s'agissait d'un endpoint API. Cette documentation est ce qui rend la Skill suffisamment fiable pour être invoquée sans supervision.",
        "Pour les MCPs de base de données : commencez en mode lecture seule. Vérifiez que le comportement de lecture correspond exactement à ce que vous attendez avant d'activer l'accès en écriture.",
        "Maintenez une bibliothèque de Skills d'équipe avec une convention de nommage claire et un modèle de propriété. Une Skill que personne ne connaît est du code mort. Une Skill sans propriétaire est une responsabilité.",
      ],
    },
    goingDeeper: {
      en: `The test for Level 5 mastery: can you dispatch a task to the AI and have it complete the full loop — gather context from external systems, reason about it, take action, and report back — without you manually bridging any gaps?\n\nThe deeper question to hold: what are the highest-friction, highest-repetition workflows in your team that still require human mediation between tools? Those are your best candidates for MCPs and Skills. The goal isn't to automate everything — it's to eliminate the mediation overhead on the tasks where that overhead costs the most. Start there.`,
      fr: `Le test pour la maîtrise du niveau 5 : pouvez-vous dispatcher une tâche à l'IA et la voir compléter la boucle complète — recueillir le contexte depuis des systèmes externes, raisonner dessus, agir et rapporter — sans que vous ayez à combler manuellement des lacunes ?\n\nLa question plus profonde à garder : quels sont les workflows les plus fastidieux et les plus répétitifs dans votre équipe qui nécessitent encore une médiation humaine entre les outils ? Ce sont vos meilleurs candidats pour les MCPs et les Skills. L'objectif n'est pas d'automatiser tout — c'est d'éliminer la surcharge de médiation sur les tâches où cette surcharge coûte le plus. Commencez là.`,
    },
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
    exercises: [
    {
      id: 1,
      title: { en: 'Connect an MCP server and use a Skill', fr: 'Connecter un serveur MCP et utiliser une Skill' },
      difficulty: 'core',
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
      reflectionPrompt: {
        en: "What could the agent do with the tool that it could only talk about before? Where did the tool description matter for getting the call right?",
        fr: "Qu'est-ce que l'agent a pu faire avec l'outil qu'il ne pouvait qu'évoquer avant ? Où la description de l'outil a-t-elle compté pour réussir l'appel ?",
      },
      deliverable: {
        label: {
          en: 'Paste the Skill or MCP config you wrote or used (e.g. the contents of your SKILL.md or the MCP server entry).',
          fr: 'Collez la Skill ou la config MCP que vous avez écrite ou utilisée (ex : le contenu de votre SKILL.md ou l\'entrée du serveur MCP).',
        },
        placeholder: {
          en: 'name: review\ndescription: Review code for...\n---\n...',
          fr: 'name: review\ndescription: Vérifier le code pour...\n---\n...',
        },
      },
    },
    {
      id: 2,
      title: { en: 'Write a custom Skill from scratch', fr: 'Écrire une Skill personnalisée de zéro' },
      difficulty: 'stretch',
      context: {
        en: 'Author your own Skill and feel how much the description drives whether the model uses it correctly.',
        fr: 'Créez votre propre Skill et ressentez à quel point la description détermine si le modèle l\'utilise correctement.',
      },
      steps: {
        en: [
          'Identify a repetitive task you do with the AI (e.g. "review this for security", "write a conventional commit").',
          'Write a Skill that encodes it, with a precise description of when to use it.',
          'Trigger it and watch whether the model picks it at the right moment.',
          'Make the description vaguer, then more precise — observe how selection accuracy changes.',
        ],
        fr: [
          'Identifiez une tâche répétitive que vous faites avec l\'IA (ex : "review sécurité", "écrire un commit conventionnel").',
          'Écrivez une Skill qui l\'encode, avec une description précise de quand l\'utiliser.',
          'Déclenchez-la et observez si le modèle la choisit au bon moment.',
          'Rendez la description plus vague, puis plus précise — observez comment la justesse de sélection change.',
        ],
      },
      expectedOutcome: {
        en: 'You feel firsthand that a tool is only as usable as its description.',
        fr: 'Vous constatez de première main qu\'un outil ne vaut que sa description.',
      },
      reflectionPrompt: {
        en: 'What did wording the description vaguely vs precisely change about when the model invoked your Skill?',
        fr: 'Qu\'est-ce que formuler la description de façon vague vs précise a changé sur le moment où le modèle a invoqué votre Skill ?',
      },
      deliverable: {
        label: {
          en: 'Paste your custom Skill (the SKILL.md or equivalent).',
          fr: 'Collez votre Skill personnalisée (le SKILL.md ou équivalent).',
        },
        placeholder: {
          en: 'name: ...\ndescription: ...\n---\n...',
          fr: 'name: ...\ndescription: ...\n---\n...',
        },
      },
    },
    ],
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
    recap: {
      en: [
        'A harness is the feedback environment the agent runs in — tests, hooks, and CI let it check its own work.',
        'Without a feedback signal, an agent can\'t know it failed; the check is the foundation of autonomy.',
        'Backpressure (something that blocks bad output) is what makes it safe to let an agent run further.',
      ],
      fr: [
        'Un harness est l\'environnement de feedback dans lequel l\'agent tourne — tests, hooks et CI lui permettent de vérifier son propre travail.',
        'Sans signal de feedback, un agent ne peut pas savoir qu\'il a échoué ; la vérification est la fondation de l\'autonomie.',
        'La backpressure (quelque chose qui bloque un mauvais output) est ce qui rend sûr de laisser un agent aller plus loin.',
      ],
    },
    whyItMatters: {
      en: `The harness is what separates AI assistance from AI autonomy. Without a harness, every AI-generated change requires human verification — you're still doing the cognitive work of reviewing every line, just faster. With a harness, the system verifies itself. You review the summary, not the implementation.\n\nThe deeper principle: constraints beat instructions. When you tell an agent "do A, then B, then C," you're relying on the agent's ability to track sequential state, which it does imperfectly. When you tell an agent "this test suite must pass and there must be no type errors," you've given it a verifiable success criterion it can check itself, repeatedly, without your involvement. The agent becomes self-correcting.\n\nThis is also the level that makes AI output trustworthy at scale. A harness that catches every type violation, failing test, and security boundary violation can be trusted. A review that relies on a human reading every line cannot scale beyond what one human can process per day.`,
      fr: `Le harness est ce qui sépare l'assistance IA de l'autonomie IA. Sans harness, chaque changement généré par l'IA nécessite une vérification humaine — vous faites toujours le travail cognitif de reviewer chaque ligne, juste plus vite. Avec un harness, le système se vérifie lui-même.\n\nLe principe plus profond : les contraintes battent les instructions. Quand vous dites à un agent "fais A, puis B, puis C", vous comptez sur sa capacité à suivre un état séquentiel, ce qu'il fait imparfaitement. Quand vous lui dites "cette suite de tests doit passer et il ne doit pas y avoir d'erreurs de types", vous lui avez donné un critère de succès vérifiable qu'il peut vérifier lui-même, à plusieurs reprises, sans votre intervention. L'agent devient auto-correctif.\n\nC'est aussi le niveau qui rend l'output IA fiable à l'échelle. Un harness qui capture chaque violation de type, test échoué et violation de limite de sécurité peut être approuvé. Une review qui repose sur un humain lisant chaque ligne ne peut pas dépasser ce qu'un humain peut traiter par jour.`,
    },
    commonMistakes: {
      en: [
        "Building tests reactively — only after the AI breaks something. Reactive backpressure catches yesterday's mistakes. Proactive backpressure — tests written before AI implementation — defines success criteria the agent can verify in real time.",
        "Using constraints the agent can't verify. 'Write maintainable code' is not a verifiable constraint. 'Cyclomatic complexity must be below 10 per function, enforced by eslint-plugin-complexity' is. Design constraints the agent can check mechanically.",
        "Running a subset of the test suite on AI-generated changes to save time. The whole point of the harness is that it's automatic and complete. A selective harness creates blind spots that precisely match your AI's failure modes.",
        "Confusing 'the AI believes it's correct' with 'the harness confirms it's correct.' The AI will tell you confidently that the code is correct. The harness tells you the truth. Always run the harness — it takes seconds and is never wrong.",
        "Not treating type checking as a first-class backpressure layer. `tsc --noEmit` is free, fast, and catches an enormous class of AI mistakes — the kind that look plausible but violate your data contracts.",
        "Designing error messages that are too verbose for the AI to parse. When the harness fires, the AI needs to understand what failed and why. A 400-line stack trace is harder to act on than 'Error: parameter userId expects string, received undefined.'",
      ],
      fr: [
        "Construire des tests de façon réactive — seulement après que l'IA a cassé quelque chose. La backpressure réactive capture les erreurs d'hier. La backpressure proactive — des tests écrits avant l'implémentation IA — définit des critères de succès que l'agent peut vérifier en temps réel.",
        "Utiliser des contraintes que l'agent ne peut pas vérifier. 'Écrire du code maintenable' n'est pas une contrainte vérifiable. 'La complexité cyclomatique doit être inférieure à 10 par fonction, enforced par eslint-plugin-complexity' en est une.",
        "Exécuter un sous-ensemble de la suite de tests sur les changements IA pour économiser du temps. L'intérêt du harness est qu'il est automatique et complet. Un harness sélectif crée exactement les angles morts qui correspondent aux modes d'échec de votre IA.",
        "Confondre 'l'IA pense que c'est correct' avec 'le harness confirme que c'est correct.' L'IA vous dira avec confiance que le code est correct. Le harness vous dit la vérité.",
        "Ne pas traiter la vérification de types comme une couche de backpressure de première classe. `tsc --noEmit` est gratuit, rapide, et capture une énorme classe d'erreurs IA — le genre qui semble plausible mais viole vos contrats de données.",
        "Concevoir des messages d'erreur trop verbeux pour que l'IA les analyse. Quand le harness se déclenche, l'IA doit comprendre ce qui a échoué et pourquoi. Un stack trace de 400 lignes est plus difficile à traiter que 'Error: paramètre userId attend string, reçu undefined.'",
      ],
    },
    practicalTips: {
      en: [
        "Write tests before asking the AI to implement. Describe the expected behavior in test form, then ask the AI to make the tests pass. This inverts the usual workflow and produces significantly better results — the AI has a mechanical success criterion.",
        "Start with the minimum viable harness: `tsc --noEmit` + ESLint in a pre-commit hook. This is 30 minutes of setup and eliminates the most common class of AI mistakes immediately.",
        "When an AI change breaks the harness, feed the error back to the AI directly: 'This change failed the harness with this error: [paste]. Fix it.' Don't fix it yourself — closing the loop teaches the AI what constraints exist.",
        "Monitor what your harness catches over time. If type errors dominate, add stricter TypeScript rules. If a particular lint rule fires constantly, that rule belongs in CLAUDE.md. Your harness data is a signal about your AI's failure modes.",
        "Design your harness to fail fast with clear, actionable error messages. The agent needs to understand what went wrong and why in under 5 seconds of reading. Terse, precise errors are worth investing in.",
        "Add security-specific backpressure for the attack classes your domain is most vulnerable to: dependency audits for supply chain risk, static analysis for injection vulnerabilities, secret detection for credential leaks.",
      ],
      fr: [
        "Rédigez les tests avant de demander à l'IA d'implémenter. Décrivez le comportement attendu sous forme de tests, puis demandez à l'IA de les faire passer. Cela inverse le workflow habituel et produit des résultats significativement meilleurs — l'IA a un critère de succès mécanique.",
        "Commencez par le harness minimum viable : `tsc --noEmit` + ESLint dans un hook pre-commit. C'est 30 minutes de configuration et élimine immédiatement la classe d'erreurs IA la plus courante.",
        "Quand un changement IA casse le harness, renvoyez l'erreur directement à l'IA : 'Ce changement a échoué le harness avec cette erreur : [coller]. Corrige-le.' Ne le corrigez pas vous-même — fermer la boucle enseigne à l'IA quelles contraintes existent.",
        "Surveillez ce que votre harness capture au fil du temps. Si les erreurs de types dominent, ajoutez des règles TypeScript plus strictes. Si une règle de lint se déclenche constamment, cette règle appartient à CLAUDE.md.",
        "Concevez votre harness pour échouer rapidement avec des messages d'erreur clairs et actionnables. L'agent doit comprendre ce qui s'est mal passé et pourquoi en moins de 5 secondes de lecture.",
        "Ajoutez une backpressure spécifique à la sécurité pour les classes d'attaques auxquelles votre domaine est le plus vulnérable : audits de dépendances, analyse statique pour les vulnérabilités d'injection, détection de secrets.",
      ],
    },
    goingDeeper: {
      en: `The signal: you can merge an AI-generated PR without reading every line of implementation code, because your harness would catch anything that matters. If you're not there yet, ask: what failure mode am I still manually checking for? That failure mode is the next thing to add to your harness.\n\nThe deeper insight: the harness is not just a quality tool — it's a communication protocol between you and the AI. Every constraint you add tells the AI what "correct" means for your codebase. An agent without a harness is working blind. An agent with a mature harness has a shared, mechanical definition of success that it can verify without your involvement on every iteration.`,
      fr: `Le signal : vous pouvez merger une PR générée par l'IA sans lire chaque ligne de code d'implémentation, parce que votre harness capturerait tout ce qui compte. Si vous n'y êtes pas encore, demandez-vous : quel mode d'échec est-ce que je vérifie encore manuellement ? Ce mode d'échec est la prochaine chose à ajouter à votre harness.\n\nL'insight plus profond : le harness n'est pas seulement un outil de qualité — c'est un protocole de communication entre vous et l'IA. Chaque contrainte que vous ajoutez dit à l'IA ce que "correct" signifie pour votre codebase. Un agent sans harness travaille à l'aveugle. Un agent avec un harness mature a une définition mécanique partagée du succès qu'il peut vérifier sans votre participation à chaque itération.`,
    },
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
    exercises: [
    {
      id: 1,
      title: { en: 'Add backpressure to a repo', fr: 'Ajouter de la backpressure à un dépôt' },
      difficulty: 'core',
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
      reflectionPrompt: {
        en: "What feedback signal (test, linter, type-check) did you wire into the agent's loop, and how did its behavior change once it could see the result of its own work?",
        fr: "Quel signal de feedback (test, linter, vérification de types) avez-vous branché dans la boucle de l'agent, et comment son comportement a-t-il changé une fois qu'il pouvait voir le résultat de son propre travail ?",
      },
    },
    {
      id: 2,
      title: { en: 'Let the agent self-correct in a loop', fr: 'Laisser l\'agent s\'auto-corriger en boucle' },
      difficulty: 'stretch',
      context: {
        en: 'Wire the feedback signal back to the agent so it fixes its own failures without you relaying them.',
        fr: 'Rebranchez le signal de feedback vers l\'agent pour qu\'il corrige ses propres échecs sans que vous les relayiez.',
      },
      steps: {
        en: [
          'Give the agent a task plus the command to run your check (tests / typecheck / lint).',
          'Instruct it to run the check, read the output, and fix until it passes.',
          'Watch it iterate on its own failures rather than reporting them to you.',
          'Note where it got stuck and needed a human — that boundary matters at Level 7.',
        ],
        fr: [
          "Donnez à l'agent une tâche plus la commande pour lancer votre vérification (tests / types / lint).",
          'Demandez-lui de lancer la vérification, lire la sortie, et corriger jusqu\'à ce que ça passe.',
          'Observez-le itérer sur ses propres échecs au lieu de vous les rapporter.',
          'Notez où il a bloqué et a eu besoin d\'un humain — cette frontière compte au niveau 7.',
        ],
      },
      expectedOutcome: {
        en: 'You see a self-validating loop in action — the prerequisite for trusting background agents.',
        fr: 'Vous voyez une boucle auto-validante en action — le prérequis pour faire confiance aux agents en arrière-plan.',
      },
      reflectionPrompt: {
        en: 'How far did the agent get unattended, and what kind of failure still required you to step in?',
        fr: 'Jusqu\'où l\'agent est-il allé sans surveillance, et quel type d\'échec a quand même nécessité votre intervention ?',
      },
    },
    ],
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
    recap: {
      en: [
        'Background agents turn your time into leverage — work happens while you do something else.',
        'Separate the implementer from the reviewer: an independent pass catches what the author cannot see.',
        'This only works on top of a solid harness — autonomy without feedback just fails faster.',
      ],
      fr: [
        'Les agents en arrière-plan transforment votre temps en levier — le travail avance pendant que vous faites autre chose.',
        'Séparez l\'implémenteur du revieweur : une passe indépendante détecte ce que l\'auteur ne peut pas voir.',
        'Cela ne fonctionne que sur un harness solide — l\'autonomie sans feedback échoue juste plus vite.',
      ],
    },
    whyItMatters: {
      en: `Background agents break the fundamental constraint of AI-assisted development: that output is bounded by your time at the keyboard. With background agents, work continues while you're in meetings, sleeping, or focused elsewhere. The potential throughput multiplier — multiple agents working in parallel overnight — is not a future promise. It's available today, for teams with solid Levels 3-6 foundations.\n\nThe subtler impact is on task granularity. When you can only do one thing at a time, you batch decisions and wait until you have 2 hours to implement a feature. Background agents allow you to dispatch small, precise tasks continuously — 'add tests for this edge case,' 'refactor this function to the new pattern,' 'update these three endpoint signatures to match the new type' — and have them completed by the time you return.\n\nThe honest caveat: background agents are a force multiplier on everything — including your mistakes. An agent running unsupervised with a vague spec and no backpressure produces bad output at scale. The same agent with a precise spec, solid CLAUDE.md, and a passing test suite produces reliable output autonomously. Level 7 is the payoff of Levels 3-6, not a shortcut past them.`,
      fr: `Les agents en arrière-plan brisent la contrainte fondamentale du développement assisté par IA : que l'output est limité par votre temps au clavier. Avec des agents en arrière-plan, le travail continue pendant que vous êtes en réunion, que vous dormez ou que vous êtes concentré ailleurs. Le multiplicateur de throughput potentiel — plusieurs agents travaillant en parallèle la nuit — n'est pas une promesse future. C'est disponible aujourd'hui, pour les équipes avec des fondations solides aux niveaux 3-6.\n\nL'impact plus subtil concerne la granularité des tâches. Quand vous ne pouvez faire qu'une chose à la fois, vous regroupez les décisions et attendez d'avoir 2 heures pour implémenter une fonctionnalité. Les agents en arrière-plan vous permettent de dispatcher des tâches petites et précises en continu.\n\nLa mise en garde honnête : les agents en arrière-plan sont un multiplicateur de force sur tout — y compris vos erreurs. Un agent tournant sans supervision avec une spec vague et sans backpressure produit du mauvais output à l'échelle. Le niveau 7 est la récompense des niveaux 3-6, pas un raccourci pour les éviter.`,
    },
    commonMistakes: {
      en: [
        "Running background agents without Levels 3-6 in place. An unsupervised agent with no context engineering, no codified rules, and no backpressure will produce plausible-looking but subtly broken code — and you won't catch it until it's in production.",
        "Writing vague task specifications. 'Improve the performance of the user service' is not a background-agent task. 'Add a Redis cache to the getUserById function with a 5-minute TTL, maintaining existing error handling behavior, all existing tests must pass' is.",
        "Using the same model to implement and review its own work. A model reviewing its own output is biased toward approving it. This isn't a moral failing — it's structural. The reviewer has the same assumptions and blind spots as the implementer.",
        "Not reviewing background agent output before merging. The point of background agents is to eliminate implementation time, not human review. Your review should focus on behavior and edge cases, not whether the code compiles.",
        "Dispatching too many parallel tasks before establishing baseline reliability. Run one background agent to completion, understand its failure modes, then scale.",
        "Assuming the agent will ask for clarification when it's confused. Background agents don't ask questions — they make choices. Ambiguity in the spec becomes ambiguous output. Every ambiguity in the spec must be resolved before dispatch.",
      ],
      fr: [
        "Faire tourner des agents en arrière-plan sans les niveaux 3-6 en place. Un agent sans supervision sans context engineering, sans règles codifiées et sans backpressure produira du code plausible mais subtilement cassé — et vous ne le remarquerez pas avant qu'il soit en production.",
        "Rédiger des spécifications de tâches vagues. 'Améliorer les performances du service utilisateur' n'est pas une tâche pour agent en arrière-plan. 'Ajouter un cache Redis à la fonction getUserById avec un TTL de 5 minutes, en maintenant le comportement de gestion des erreurs existant, tous les tests existants doivent passer' en est une.",
        "Utiliser le même modèle pour implémenter et reviewer son propre travail. Un modèle qui reviewe son propre output est biaisé vers son approbation. Ce n'est pas un défaut moral — c'est structurel.",
        "Ne pas reviewer l'output des agents en arrière-plan avant de merger. L'intérêt des agents en arrière-plan est d'éliminer le temps d'implémentation, pas la review humaine.",
        "Dispatcher trop de tâches parallèles avant d'établir une fiabilité de base. Faites tourner un agent en arrière-plan jusqu'à complétion, comprenez ses modes d'échec, puis passez à l'échelle.",
        "Supposer que l'agent demandera des clarifications quand il est confus. Les agents en arrière-plan ne posent pas de questions — ils font des choix. L'ambiguïté dans la spec devient de l'ambiguïté dans l'output.",
      ],
    },
    practicalTips: {
      en: [
        "Write background agent task specs as if briefing a capable but context-free engineer. Everything they need must be in the spec. Assume they know nothing about your project beyond what you write.",
        "Always specify the success criterion explicitly: 'All existing tests must pass. No new TypeScript errors. The function must handle the case where userId is undefined by returning null, not throwing.'",
        "Use your highest-capability model for implementation. Use a different model — or a different Claude instance with a review-specific prompt — for validation. The reviewer should have no access to the implementer's reasoning.",
        "Review the diff, not just the agent's description. Agents will confidently describe what they did. The diff tells you what they actually did. These are not always the same — verify both.",
        "Start with low-risk tasks: adding tests to existing functions, updating documentation, fixing lint errors. Build confidence in your background agent setup before dispatching architecture-level changes.",
        "Keep a dispatch log: a running record of what you sent to background agents and what came back. After a few weeks, patterns emerge — which task types complete reliably, which need more spec precision, which models perform best for which categories.",
      ],
      fr: [
        "Rédigez les specs de tâches pour agents en arrière-plan comme si vous brietiez un ingénieur compétent mais sans contexte. Tout ce dont ils ont besoin doit être dans la spec. Supposez qu'ils ne savent rien de votre projet au-delà de ce que vous écrivez.",
        "Spécifiez toujours le critère de succès explicitement : 'Tous les tests existants doivent passer. Pas de nouvelles erreurs TypeScript. La fonction doit gérer le cas où userId est undefined en retournant null, pas en levant une exception.'",
        "Utilisez votre modèle à plus haute capacité pour l'implémentation. Utilisez un modèle différent — ou une instance Claude différente avec un prompt spécifique à la review — pour la validation.",
        "Reviewez le diff, pas seulement la description de l'agent. Les agents décriront avec confiance ce qu'ils ont fait. Le diff vous dit ce qu'ils ont réellement fait. Ces deux choses ne sont pas toujours identiques.",
        "Commencez par des tâches à faible risque : ajouter des tests à des fonctions existantes, mettre à jour la documentation, corriger des erreurs de lint. Construisez la confiance dans votre configuration avant de dispatcher des changements au niveau de l'architecture.",
        "Maintenez un journal de dispatch : un enregistrement de ce que vous avez envoyé aux agents et de ce qui est revenu. Après quelques semaines, des patterns émergent — quels types de tâches se complètent de façon fiable, lesquels nécessitent plus de précision de spec.",
      ],
    },
    goingDeeper: {
      en: `The question to hold before dispatching any background task: "If this agent runs overnight and I look at the result tomorrow morning, will I know unambiguously whether it succeeded?" If not, the spec needs more work. The definition of done must be as mechanical as a test assertion.\n\nThe deeper practice: over time, your dispatch log becomes institutional knowledge about how to use your AI team effectively. Which task types are reliable? Which need more precision? Which failure modes are predictable? This knowledge is what separates teams that extract genuine leverage from background agents from teams that get occasional useful output with unpredictable reliability.`,
      fr: `La question à tenir avant de dispatcher toute tâche en arrière-plan : "Si cet agent tourne la nuit et que je regarde le résultat demain matin, saurai-je sans ambiguïté s'il a réussi ?" Si non, la spec nécessite plus de travail. La définition du "done" doit être aussi mécanique qu'une assertion de test.\n\nLa pratique plus profonde : avec le temps, votre journal de dispatch devient une connaissance institutionnelle sur comment utiliser efficacement votre équipe IA. Quels types de tâches sont fiables ? Lesquels nécessitent plus de précision ? Quels modes d'échec sont prévisibles ? Cette connaissance est ce qui sépare les équipes qui extraient un vrai levier des agents en arrière-plan de celles qui obtiennent un output utile occasionnel avec une fiabilité imprévisible.`,
    },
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
    exercises: [
    {
      id: 1,
      title: { en: 'Run a background agent with independent review', fr: 'Lancer un agent en arrière-plan avec review indépendante' },
      difficulty: 'core',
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
      reflectionPrompt: {
        en: "What did the background agent get right unsupervised, and what did the independent review catch that the implementer missed? What does that tell you about trusting autonomous work?",
        fr: "Qu'est-ce que l'agent en arrière-plan a réussi sans supervision, et qu'est-ce que la review indépendante a détecté que l'implémenteur avait raté ? Que vous apprend cela sur la confiance à accorder au travail autonome ?",
      },
    },
    {
      id: 2,
      title: { en: 'Run two agents in parallel', fr: 'Lancer deux agents en parallèle' },
      difficulty: 'stretch',
      context: {
        en: 'Taste real async leverage: two independent tasks progressing at once while you do something else.',
        fr: 'Goûtez au vrai levier asynchrone : deux tâches indépendantes qui avancent en même temps pendant que vous faites autre chose.',
      },
      steps: {
        en: [
          'Pick two independent tasks that do not touch the same files.',
          'Launch each as a separate background agent (or separate worktrees).',
          'Step away — do unrelated work while both run.',
          'Come back, review both with a fresh reviewer pass, and merge what passes.',
        ],
        fr: [
          'Choisissez deux tâches indépendantes qui ne touchent pas les mêmes fichiers.',
          'Lancez chacune comme un agent en arrière-plan distinct (ou des worktrees séparés).',
          'Éloignez-vous — faites un travail sans rapport pendant que les deux tournent.',
          'Revenez, reviewez les deux avec une passe de revieweur frais, et mergez ce qui passe.',
        ],
      },
      expectedOutcome: {
        en: 'You experience parallel leverage and the coordination cost that Level 8 is all about.',
        fr: 'Vous vivez le levier parallèle et le coût de coordination qui est au cœur du niveau 8.',
      },
      reflectionPrompt: {
        en: 'Did running two at once actually save time, or did coordination/merge overhead eat the gains? Why?',
        fr: 'Lancer deux en parallèle a-t-il vraiment gagné du temps, ou le coût de coordination/merge a-t-il mangé les gains ? Pourquoi ?',
      },
    },
    ],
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
    recap: {
      en: [
        'The frontier: teams of agents coordinating with each other, arbitrated by shared infrastructure like CI.',
        'Coordination is the hard problem — more agents without conflict resolution means more chaos, not more output.',
        'Everything below still applies: a team of agents is only as good as the harness and context they share.',
      ],
      fr: [
        'La frontière : des équipes d\'agents qui se coordonnent entre eux, arbitrés par une infrastructure partagée comme la CI.',
        'La coordination est le problème difficile — plus d\'agents sans résolution de conflits, c\'est plus de chaos, pas plus d\'output.',
        'Tout ce qui précède s\'applique encore : une équipe d\'agents ne vaut que le harness et le contexte qu\'ils partagent.',
      ],
    },
    whyItMatters: {
      en: `Level 8 represents a qualitative shift in how AI-assisted work is organized. Every level below it involves a human dispatcher — you define tasks, you route work, you orchestrate. At Level 8, agents coordinate among themselves: they read a shared task queue, claim work, share findings, resolve conflicts, and hand off to each other without a human in the loop.\n\nThe value proposition, when it works, is massive: a team of specialized agents working concurrently on different aspects of a problem, finishing work that would take weeks in days. The Anthropic C compiler project — 16 agents building a production-grade compiler from scratch — and the Cursor codebase migration — hundreds of agents running for weeks to migrate from Solid.js to React — are the clearest demonstrations of what this level can produce.\n\nThe honest assessment for 2026: the tooling is experimental, the failure modes are poorly understood, and the teams doing this work are building the protocols as they go. For most daily engineering work, the overhead and instability currently exceed the benefits. The value of Level 8 right now is awareness — understanding where the technology is headed, what the unsolved problems are, and how to recognize when it becomes practical for your team.`,
      fr: `Le niveau 8 représente un changement qualitatif dans la façon dont le travail assisté par IA est organisé. Chaque niveau en dessous implique un dispatcher humain — vous définissez les tâches, vous routez le travail, vous orchestrez. Au niveau 8, les agents se coordonnent entre eux : ils lisent une file de tâches partagée, revendiquent du travail, partagent des découvertes, résolvent des conflits et se transmettent le travail sans humain dans la boucle.\n\nLa proposition de valeur, quand elle fonctionne, est massive : une équipe d'agents spécialisés travaillant de façon concurrente sur différents aspects d'un problème, terminant en jours ce qui prendrait des semaines. Le projet de compilateur C d'Anthropic — 16 agents construisant un compilateur de production from scratch — et la migration de codebase de Cursor sont les démonstrations les plus claires de ce que ce niveau peut produire.\n\nL'évaluation honnête pour 2026 : les outils sont expérimentaux, les modes d'échec sont mal compris, et les équipes qui font ce travail construisent les protocoles au fur et à mesure. Pour la plupart des travaux d'ingénierie quotidiens, la surcharge et l'instabilité dépassent actuellement les bénéfices.`,
    },
    commonMistakes: {
      en: [
        "Attempting Level 8 without rock-solid Levels 3-7. Peer-to-peer coordination amplifies every weakness in your context engineering and harness. If agents produce inconsistent output at Level 7, they will actively conflict with each other at Level 8.",
        "Assuming peer-to-peer coordination solves the orchestration problem. It trades one set of problems (central orchestrator bottleneck) for another (conflict resolution, inconsistent world views between agents). Neither is strictly better — they're different architectures with different failure modes.",
        "Underestimating the coordination overhead. The Cursor migration required weeks of concurrent agents and produced custom tooling that doesn't yet generalize. Solving the coordination problem for one codebase doesn't automatically solve it for yours.",
        "Confusing concurrent agents (Level 7: you dispatch multiple agents from one orchestration session) with peer-to-peer agents (Level 8: agents dispatch and route work to each other). These are architecturally very different.",
      ],
      fr: [
        "Tenter le niveau 8 sans des niveaux 3-7 solides. La coordination pair-à-pair amplifie chaque faiblesse dans votre context engineering et votre harness. Si les agents produisent un output inconsistant au niveau 7, ils vont activement entrer en conflit au niveau 8.",
        "Supposer que la coordination pair-à-pair résout le problème d'orchestration. Elle échange un ensemble de problèmes (goulot d'étranglement de l'orchestrateur central) contre un autre (résolution de conflits, visions du monde inconsistantes entre agents).",
        "Sous-estimer la surcharge de coordination. La migration de Cursor a nécessité des semaines d'agents concurrents et a produit des outils personnalisés qui ne se généralisent pas encore. Résoudre le problème de coordination pour un codebase ne le résout pas automatiquement pour le vôtre.",
        "Confondre les agents concurrents (niveau 7 : vous dispatchez plusieurs agents depuis une session d'orchestration) avec les agents pair-à-pair (niveau 8 : les agents se dispatchent et se routent le travail entre eux). Ce sont des architectures très différentes.",
      ],
    },
    goingDeeper: {
      en: `Watch for Claude Code's Agent Teams feature as it matures. The key unsolved problems are: conflict resolution (what happens when two agents make contradictory changes to the same file), shared world model (how do agents maintain a consistent understanding of current codebase state across parallel contexts), and failure recovery (what happens when one agent in a pipeline produces incorrect output that subsequent agents build on).\n\nThe insight to carry: the teams doing Level 8 work today are not doing it because it's efficient for daily work. They're building the infrastructure, protocols, and intuitions that will make it efficient in 12-24 months. Following their public writing and open-source work is how you stay ahead of the curve — so that when Level 8 becomes practical, you're not learning from scratch.`,
      fr: `Suivez l'évolution de la fonctionnalité Agent Teams de Claude Code. Les problèmes non résolus clés sont : la résolution de conflits (que se passe-t-il quand deux agents font des modifications contradictoires sur le même fichier), le modèle mondial partagé (comment les agents maintiennent-ils une compréhension cohérente de l'état actuel du codebase à travers des contextes parallèles) et la récupération après échec.\n\nL'insight à porter : les équipes qui font du travail de niveau 8 aujourd'hui ne le font pas parce que c'est efficace pour le travail quotidien. Elles construisent l'infrastructure, les protocoles et les intuitions qui le rendront efficace dans 12-24 mois. Suivre leurs écrits publics et leur travail open-source est la façon de rester en avance — pour que quand le niveau 8 devient pratique, vous n'appreniez pas from scratch.`,
    },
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
    exercises: [],
  },
]
