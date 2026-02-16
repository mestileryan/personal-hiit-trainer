# HIIT Trainer

## Overview
Application personnelle de planification et exécution de séances HIIT.
Next.js 16 (App Router), TypeScript, Tailwind CSS 4, React 19, shadcn/ui.

## Structure
```
src/
  types.ts                   - WorkoutConfig, WorkoutState, WorkoutPhase
  utils.ts                   - calculateTotalTime, formatTime, saveConfig, loadConfig, playBeep
  data/exercises.ts          - 6 exercices, 3 variantes chacun
  app/
    page.tsx                 - Config + bibliothèque d'exercices (/)
    execution/page.tsx       - Timer workout (redirige vers / si pas de config)
  lib/utils.ts               - Utilitaire cn() (shadcn)
  components/
    ui/                      - Composants shadcn (Button, Input, Card, Label)
    ConfigScreen.tsx         - Formulaire 4 inputs, temps total, bouton démarrer
    ExerciseLibrary.tsx      - Slider difficulté, cartes exercices, navigation variantes
    WorkoutScreen.tsx        - Timer avec phases (préparation/exercice/repos/terminé)
e2e/
  fixtures/
    audio-mock.ts            - Mock AudioContext
    workout-config.ts        - Helpers config + presets (DEFAULT, MINIMAL, SHORT)
  navigation.spec.ts         - Tests navigation entre routes
  config-form.spec.ts        - Tests formulaire configuration
  workout-execution.spec.ts  - Tests timer et transitions de phases
  workout-redirect.spec.ts   - Tests redirection guard /execution
```

## Routes
| Route | Description |
|-------|-------------|
| `/` | ConfigScreen + toggle ExerciseLibrary |
| `/execution` | WorkoutScreen (redirige vers `/` si pas de config localStorage) |

## Comportements clés
- Config persistée en localStorage sous la clé `workoutConfig`
- Valeurs par défaut : exerciseTime=30, restTime=10, sets=3, movementsPerSet=4
- Formule temps total : `10 + exerciseTime*sets*movementsPerSet + restTime*(sets*movementsPerSet - 1)`
- Phases workout : préparation(10s) → exercice → repos → ... → terminé
- Beeps audio via Web Audio API (AudioContext + OscillatorNode)

## Commandes
```bash
npm run dev              # Serveur dev
npm run build            # Build production
npm run lint             # ESLint
npm run test:e2e         # Tests Playwright
npm run test:e2e:ui      # Playwright mode interactif
npm run test:e2e:debug   # Playwright mode debug
```

## Tests
- **Framework** : Playwright (Chromium)
- **Port** : 3124 (auto-start via webServer dans playwright.config.ts)
- **Clock mocking** : `page.clock.install()` avant `page.goto()` pour les tests timer
- **Audio mock** : `page.addInitScript()` remplace AudioContext
- **localStorage** : `page.evaluate()` pour read/write/clear
- **Configs courtes** : MINIMAL_CONFIG (3s exercice, 1 set, 1 mouvement) pour tests rapides

## Conventions
- UI en français
- Composants en PascalCase
- Client components marqués `'use client'`
- Dev server sur port 3124
- Composants UI via shadcn/ui (`npx shadcn@latest add <component>`)
- `data-testid` sur les éléments ciblés par les tests (ex: `stop-button`)
