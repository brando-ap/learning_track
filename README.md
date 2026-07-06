# The JavaScript Quest

A gamified tool for learning JavaScript: a 3D fantasy quest map (three.js) where each location is a
Skill with a readable Lesson (the "Scroll") and real coding exercises. Code runs in the browser inside
a sandboxed, async-aware Web Worker; progress, XP, and your daily streak persist in localStorage.

The course spans 20 Skills and 120 exercises: a fundamentals region (console.log through a capstone)
and a far realm (closures, higher-order functions, map/filter/reduce, destructuring, callbacks,
promises, async/await, error handling, recursion, classes). The Crossroads ends in a Set-piece — the
Ford of Three Ways — where your conditional logic routes animated travelers across a live 3D scene.

## Run it

```
npm install
npm run dev      # → http://localhost:5173
```

- `npm test` — validates the whole course: every solution passes its own checks, every starter
  requires real work, the prerequisite graph is acyclic, every lesson code example runs and every
  claimed output is machine-verified, and a concept-gating scan proves no exercise or lesson uses a
  language feature before the Skill that teaches it. Plus unit tests for XP/streak/unlock rules.
- `npm run build` — typecheck + production build.
- `node scripts/smoke.mjs` — headless end-to-end test (needs the dev server running and Edge/Chrome):
  drives map → skill → MCQ pass → code pass → infinite-loop timeout → reload persistence.

## Where things live

| Path | What it is |
| --- | --- |
| `CONTEXT.md` | The glossary — canonical vocabulary (Skill, Exercise, Passed, XP…) |
| `docs/adr/` | Why learner code runs in a Web Worker; why the map is 3D but exercises are DOM |
| `docs/ADDING-A-SUBJECT.md` | The playbook for teaching a new language/subject (what "add Java" takes) |
| `docs/FUTURE-FEATURES.md` | Sized, sequenced feature backlog — including the deliberate no's |
| `src/domain/` | Types + the game rules (XP, levels, streaks, unlock logic) |
| `src/runner/` | Check evaluation and the sandboxed worker runner |
| `src/content/` | The course: 20 Skills, 120 exercises, lessons included, all typed TypeScript |
| `src/state/` | Progress store (zustand + localStorage) |
| `src/ui/` | HUD, skill panel, exercise "tome", and the three.js quest map |

## The rules of the game

- **XP pays once**, at the first pass of an exercise. Replays pay nothing but keep your streak alive.
- **Revealing a solution** still lets the exercise pass — but forfeits its XP forever.
- **Hints are free.** Ask the guide.
- A Skill unlocks when **all its prerequisites are complete**. Nothing else gates anything.
- **Admin view** (toggle, bottom-left) opens every Skill for browsing and playing — but nothing
  records while it is on: no XP, passes, streaks, or solution forfeits. It resets to off each session.

## Roadmap

The full feature backlog — sized, sequenced, and including the deliberate "ruled out" list — lives
in [docs/FUTURE-FEATURES.md](docs/FUTURE-FEATURES.md). Headlines: Phase 2 backend (the builder's
own full-stack milestone), more Set-pieces, badges, practice mode, deploy.
