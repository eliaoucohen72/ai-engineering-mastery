# AI Engineering Mastery

An interactive bilingual (EN/FR) web learning app that guides developers through the **8 Levels of Agentic Engineering** — a framework by Bassim Eledath (March 2026).

## What It Is

A structured learning path from AI beginner to autonomous agent orchestration. Each level includes:
- Theory and key concepts
- A concrete real-world example
- An interactive quiz with immediate feedback
- A practical exercise to complete in your IDE or terminal

## Levels Covered

| Level | Topic |
|-------|-------|
| 1–2 | Tab Complete & Agent IDE |
| 3 | Context Engineering |
| 4 | Compounding Engineering |
| 5 | MCP & Skills |
| 6 | Harness Engineering |
| 7 | Background Agents |
| 8 | Autonomous Agent Teams |
| KI | Key Insight — The Multiplayer Effect |

## Tech Stack

- **React 18** + **TypeScript** + **Vite**
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **React Router v7** (hash-based routing)
- **localStorage** for progress persistence — no backend, 100% offline

## Features

- Bilingual EN/FR — instant language toggle, no reload
- Sequential level unlock with visual progress tracking
- Self-assessment questionnaire to find your starting level
- Dark theme, mobile responsive
- Zero external dependencies at runtime

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Project Structure

```
src/
  content/       # Bilingual content (levels, keyInsight, assessment, types)
  contexts/      # ProgressContext + LanguageContext
  components/    # layout/, level/, assessment/, shared/
  pages/         # HomePage, LevelPage, KeyInsightPage, SettingsPage
```

## Credits

Framework content based on **Bassim Eledath's "8 Levels of Agentic Engineering"** (March 2026).
