# Adding a New Subject

How to teach something new in The JavaScript Quest — a second region of JavaScript, SQL, Python,
Java, anything. This is the playbook a future session (human or Claude) follows so nothing
load-bearing gets skipped. Vocabulary is from [CONTEXT.md](../CONTEXT.md).

**The one architectural fact that decides everything:** this app runs Learner code entirely
client-side, in a sandboxed Web Worker (ADR 0001). JavaScript gets that for free. Any other
language must answer *"how does it run?"* before a single exercise is written.

---

## Phase 0 — The runtime decision (do this first, it gates everything)

Pick the row that matches, and be honest about it:

| Subject | How it runs | Verdict |
| --- | --- | --- |
| More JavaScript (new regions, DOM-free topics) | Existing worker, as-is | **Cheap.** Skip to Phase 2. |
| TypeScript | Transpile in-worker (the TS compiler runs in JS) | Feasible, M-sized runner work |
| SQL | sql.js / DuckDB-WASM in the worker (~1–3 MB) | Feasible, well-trodden |
| Python | Pyodide in the worker (~10 MB download) | Feasible, heavy first-load |
| **Java** | No good in-browser story: CheerpJ is proprietary/licensed, TeaVM compiles ahead-of-time (can't interpret Learner source), DoppioJVM is abandoned | **Needs a server-side runner.** Blocked on Phase 2 (the backend). Do not fake it client-side. |
| C / C++ / Rust / Go | WASM toolchains exist but compiling *Learner* source in-browser is research-grade | Server-side runner; same verdict as Java |

Two hard rules fall out of ADR 0001:

1. If the subject can run in the worker, it MUST run in the worker (kill-timeout preserved).
2. If it cannot, the subject waits for a server-side execution sandbox — which is a Phase 2+
   project with its own security design (containers, resource limits, no shared state). Write
   that ADR before writing that code.

**Deliverable of Phase 0: a new ADR** (`docs/adr/`) recording the runtime choice for this subject
and the rejected alternatives. Hard to reverse + surprising later + real trade-off = exactly what
ADRs are for.

## Phase 1 — Domain model changes (first subject beyond JavaScript only)

Today the domain assumes one subject. The first non-JS subject introduces **Subject** as a term:

- Add `Subject` to `CONTEXT.md` (glossary entry, `_Avoid_: course, track, language-pack`).
- `src/domain/types.ts`: give `Skill` a `subject` field; give the new subject its own check
  semantics if `expr`-style checks don't translate (see Phase 3).
- Progress store: passed/XP/streak are subject-agnostic already (keyed by Exercise id) — keep it
  that way. Namespace exercise ids per subject: `java-var-1`, not `var-1`.
- Decide the map story: a new **continent** on the existing map (one world, one streak, one XP
  pool — recommended) vs. separate worlds. One world preserves the single Progression Layer;
  separate worlds fragment motivation. Recommended: new landmass, new terrain palette, a harbor
  or portal as the region gate.

## Phase 2 — The runner contract

Whatever executes the code must honor the existing contract, because every UI surface and every
test is built on it (`src/runner/evaluate.ts`):

```
run(code, checks) → { ok, runError?, logs[], results: [{ label, pass, detail?, got? }] }
```

- **logs** — whatever the subject's "print" is (`System.out.println`, `print()`, SELECT output),
  captured line-by-line, so `logs`-kind Checks keep working.
- **expr checks** — evaluate an expression *in the context of the Learner's code* and compare.
  For Java this becomes "call this method with these arguments"; define a `call`-style Check kind
  (`{ kind: 'call', target: 'ClassName.method', args: [...], expected: ... }`) rather than
  torturing `expr` strings.
- **Timeout** — the 2-second doom is a product promise, not an implementation detail. Worker
  runtimes keep `worker.terminate()`; a server runner needs its own hard kill.
- **The validator must run headless.** `npm test` proves every solution passes its own checks.
  If the subject's runtime can't run under vitest/Node (Java again), CI needs the real runtime
  (a JDK container) and a test adapter — the invariant is non-negotiable, the mechanism is free.

## Phase 3 — Content rules (identical for every subject)

The course format is proven; follow it exactly:

1. **Skills of 5–7 Exercises** (enforced by test), each with a Scroll lesson, prerequisites,
   map position, epithet, and concept line.
2. **Near-linear graph**: a spine with at most 1–2 parallel splits. Exercises in parallel
   branches must not assume knowledge from each other.
3. **Every Skill's Scroll** has ≥3 sections and ≥1 interactive (try-it or viz). Code examples
   carry `output` claims **which the tests execute and verify** — this is the project's
   "researched and correct" guarantee, and it applies to Java the same as JS.
4. **Exercise mix** per Skill: ~4 code (or setpiece) + ~2 MCQ, ordered recall → application →
   stretch finale. Hints: 1–3 per code exercise, nudge-before-spoiler. Every code exercise ships
   a reference solution; starters must NOT already pass (enforced).
5. **Concept gating**: extend `CONCEPT_TOKENS` in `tests/content.test.ts` with the new subject's
   tokens (for Java: `interface`, `extends`, generics `<...>`, `stream()`, `try`, lambdas `->`…)
   mapped to the Skill that teaches each. The scan is per-subject — tokens from one subject never
   constrain another.
6. **XP tiers**: 10 MCQ / 20–25 code / 30 late-region code / 40 finales. First-pass-only XP,
   reveal-forfeits-XP, hints free — these are laws of the realm, not per-subject choices.
7. **Fiction**: new subject = new land with its own flavor (Java might be a foundry-empire of
   molds and contracts), but canonical glossary terms (Skill, Exercise, Passed, XP, Scroll,
   Set-piece) never change. The fiction is presentation; CONTEXT.md is truth.

## Phase 4 — UI touchpoints (small, but easy to forget)

- **Editor**: CodeMirror language package per subject (`@codemirror/lang-java`, `-python`,
  `-sql`); pick by the exercise's subject in `CodeExerciseView`/`TryIt`.
- **Map**: new continent terrain, positions, region gate visual; camera framing must cover the
  grown world (check the smoke test's label-visibility step — it has caught this before).
- **Set-piece**: each subject deserves one finale where its code visibly drives the scene; reuse
  the `got`-values pattern from the Ford (`src/ui/setpiece/`).
- **Prompt renderer**: backtick spans are language-neutral; nothing to do unless the subject
  needs block code in prompts (then extend `renderPrompt`, don't inline HTML).

## Phase 5 — Verification gate (definition of done)

A subject is done when ALL of these hold — same bar the JavaScript course passed:

- [ ] ADR for the runtime decision exists
- [ ] `npm test` green: solutions pass, starters don't, lesson outputs verified, concept gating
      covers the new tokens, graph acyclic, 5–7 exercises per Skill
- [ ] Smoke test extended: open the new region, read a Scroll, pass one code exercise through
      the real runner, trip the timeout guard in the new language
- [ ] CONTEXT.md updated (Subject entry; any new terms), README counts updated
- [ ] The builder can play the first Skill end-to-end without touching the console

## Worked example: "add Java" in one paragraph

Java cannot run honestly in the browser, so: it waits for Phase 2, then lands as a server-side
runner (containerized `javac` + JVM, hard timeout, no network) behind the same
`run(code, checks) → RunResult` contract, with a `call`-style Check kind for method assertions
and `System.out` captured as `logs`. Content-wise it is a new continent (~10 Skills:
values/types → methods → control flow → classes-first-class → collections → exceptions →
interfaces → streams), authored under every rule in Phase 3, gated by Java concept tokens, with
solutions verified in CI under a real JDK. Until Phase 2 exists, the honest answer to "add Java"
is: **build the backend first** — and that project already has an owner.
