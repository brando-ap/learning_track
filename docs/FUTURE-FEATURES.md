# Future Features

A living backlog for The JavaScript Quest. Vocabulary follows [CONTEXT.md](../CONTEXT.md).
Items are grouped by area and tagged with a rough size — **S** (an evening), **M** (a few sessions),
**L** (a real milestone) — and, where it matters, what should be true before starting.

## Learner experience (highest value per effort)

- **Draft code persistence (S)** — code typed into a Trial is lost if the tome closes before a pass.
  Persist per-Exercise drafts in localStorage. *The most likely first papercut of real play.*
- **Continue where I left off (S)** — a "resume" button on the map (or on load) that reopens the
  first unpassed Exercise of the most recent Skill.
- **Practice mode (M)** — replay Passed exercises with fresh starter code, framed as "sparring."
  Replays already keep the Streak alive; this gives them a front door.
- **Keyboard path through the map (M)** — the 3D map is mouse-only today. Tab/arrow navigation over
  Skill sites (or a plain-list fallback panel) for accessibility.
- **Sound (S–M)** — pass chimes, seal stamps, ambient night audio on the map. Off by default,
  honoring `prefers-reduced-motion` kin settings.

## Content

- **More Set-pieces (M each)** — one finale per region milestone. Candidates:
  - *The Endless Stair* (loops): code drives a climber up a tower; off-by-one errors overshoot.
  - *The Assembly* (array-methods): map/filter/reduce visibly transforms a marching column.
  - *The Founders' Bastion* (classes): instantiate defenders onto the walls.
- **Deferred exercise Formats (M)** — fill-in-the-blank and reorder-the-lines (Parsons). Each is a
  new component + validation, per the v1 scoping decision.
- **A third region (L)** — DOM & events, fetch & JSON, modules, closures-in-the-wild. Note: fetch
  and DOM need runner strategy changes (the Worker has no DOM; network is a new can of worms).
- **Review quests / spaced repetition (M)** — a daily "patrol" that resurfaces 3–5 old exercises
  chosen by age and past struggle (hints used, reveals). Pairs beautifully with the Streak.

## Progression Layer

- **Badges (S–M)** — deferred from v1 by design. Event-driven, purely decorative: first Trial,
  7-day Streak, a region completed, a Set-piece mastered, "no hints" clears.
- **Streak insurance (S)** — a rare earned token that repairs one missed day. (Duolingo sells these;
  here it should be earned, never bought.)
- **Level-up moments (S)** — levels currently tick silently. A brief map-wide celebration (aurora,
  bell) when a threshold crosses.
- **Stats page (S)** — XP history, exercises by Skill, hints used, best Streak. All data already in
  the store.

## The world (map & fiction)

- **Camera fly-to (S)** — selecting a Skill glides the camera to it instead of relying on orbit.
- **World transformation on completion (M)** — completed regions visibly bloom: lit windows,
  banners, cleared fog. The torches exist; go further.
- **Region gates (S)** — a visual landmark (bridge, mountain pass) between the fundamentals region
  and the far realm, opening when the Capstone falls.
- **Named realm (S)** — the game still runs under the working title. Naming it is the Learner's
  privilege.

## Stuck support

- **AI tutor (M–L)** — deferred from v1. An LLM reads the failing Trial (prompt, code, seal
  results) and coaches without spoiling. Needs an API key, cost ceiling, and careful prompting to
  hint rather than solve. Reconsider once Phase 2 exists (the key belongs server-side).
- **Better error translation (S)** — map common beginner errors ("unexpected token", "x is not a
  function") to plain-language explanations in the seal detail.

## Platform & engineering

- **Phase 2: the backend (L)** — accounts, a Node API, a database; progress sync across devices.
  **Reserved as Brandon's hands-on build, with Claude coaching** — that is the standing agreement.
  Best started after the fundamentals region is genuinely finished as a player.
- **Git + remote (S)** — the project is not under version control yet. Do this first.
- **Deploy (S)** — static hosting (GitHub Pages / Netlify) so the Quest runs on any device.
  localStorage progress stays per-device until Phase 2.
- **Export / import progress (S)** — a JSON download/restore as pre-backend insurance.
- **Code-splitting (S)** — the bundle is ~1.7 MB (three.js + CodeMirror in one chunk). Lazy-load
  the editor and map separately if load time ever matters.
- **PWA / offline (M)** — the app is fully client-side; a service worker would make it installable.

## Ruled out (on purpose — see CONTEXT.md and the ADRs)

- **Hearts / lives** — friction, not pedagogy. Permanent no.
- **XP for replays or reveals** — XP stays an honest "did it myself" measure.
- **Leaderboards / social** — pointless with one Learner; revisit only if the game ever has users.
- **Running Learner code outside the sandboxed Worker** — ADR 0001 stands.

## Suggested order

1. Draft code persistence + git init (the two cheapest regrets-avoiders)
2. Play through the fundamentals region; fix what real use surfaces
3. Badges + level-up moments (make progress feel celebrated)
4. Second Set-piece (loops) + practice mode
5. Phase 2 backend — Brandon builds, Claude coaches
