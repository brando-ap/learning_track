import type { Skill } from '../domain/types'

export const promises: Skill = {
  id: 'promises',
  title: 'The Oathbound Court',
  epithet: 'A value not yet arrived is still a value — if sworn.',
  concept: 'Promises: values that arrive later, .then chains, and rejection.',
  prerequisites: ['callbacks'],
  position: [2, 13],
  lesson: [
    {
      kind: 'prose',
      body: 'A Promise is a sworn oath about a future value: it is pending until it either fulfills (the value arrives) or rejects (the oath breaks, with an error). You do not wait around for it — you register a callback with `.then(fn)`, and the court calls you when the value is ready. `Promise.resolve(v)` forges an oath that is already kept.',
    },
    {
      kind: 'code',
      caption: 'Note the order: .then callbacks wait for the current code to finish, just like the Beacon Row taught:',
      code: 'const oath = Promise.resolve(42);\n\noath.then((value) => console.log(value));\n\nconsole.log("sworn");',
      output: ['sworn', '42'],
    },
    {
      kind: 'prose',
      body: 'The court\'s great gift is chaining: `.then` returns a NEW promise of whatever your callback returns, so transformations line up like beads on a cord.',
    },
    {
      kind: 'code',
      code: 'Promise.resolve(5)\n  .then((n) => n * 2)\n  .then((n) => console.log(n));',
      output: ['10'],
    },
    {
      kind: 'prose',
      body: 'You can forge your own oaths with `new Promise((resolve, reject) => ...)` — call resolve with the value when it is ready (a timer, in these halls). Broken oaths are caught with `.catch(fn)`, which receives the error.',
    },
    {
      kind: 'code',
      caption: 'Note the order below: the already-broken oath reports at the first pause, while the raven must wait for a full timer turn — settled promises answer sooner than timers:',
      code: 'const slow = new Promise((resolve) => {\n  setTimeout(() => resolve("the raven arrives"), 0);\n});\nslow.then((msg) => console.log(msg));\n\nconst doomed = Promise.reject(new Error("the seal broke"));\ndoomed.catch((err) => console.log(err.message));',
      output: ['the seal broke', 'the raven arrives'],
    },
    {
      kind: 'tryit',
      code: 'Promise.resolve("whisper")\n  .then((s) => s.toUpperCase())\n  .then((s) => console.log(`${s}!`));\n\nconsole.log("the court convenes");\n',
    },
  ],
  exercises: [
    {
      format: 'mcq',
      id: 'pr-1',
      title: 'The Three Estates',
      prompt: 'What are the three states a promise can be in?',
      options: [
        'Pending, fulfilled, rejected',
        'Started, paused, stopped',
        'True, false, undefined',
        'Sync, async, deferred',
      ],
      correctIndex: 0,
      explanation:
        'Every promise starts pending, then settles exactly once — either fulfilled with a value or rejected with a reason. It never changes its mind afterward.',
      xp: 10,
    },
    {
      format: 'code',
      id: 'pr-2',
      title: 'The Swift Oath',
      prompt: 'Write `swiftOath()` — it returns a promise already fulfilled with the string `sworn`.',
      starterCode: '// const swiftOath = () => ...\n',
      checks: [
        { kind: 'expr', label: 'the oath fulfills with "sworn"', expr: 'swiftOath()', expected: 'sworn' },
        { kind: 'expr', label: 'it is truly a promise', expr: 'typeof swiftOath().then', expected: 'function' },
      ],
      hints: ['Promise.resolve(value) forges an already-kept oath.'],
      solution: 'const swiftOath = () => Promise.resolve("sworn");',
      xp: 25,
    },
    {
      format: 'code',
      id: 'pr-3',
      title: 'Double, Later',
      prompt: 'Write `doubleLater(n)` — it returns a promise that fulfills with n doubled.',
      starterCode: '// const doubleLater = (n) => ...\n',
      checks: [
        { kind: 'expr', label: 'doubleLater(21) fulfills with 42', expr: 'doubleLater(21)', expected: 42 },
        { kind: 'expr', label: 'doubleLater(0) fulfills with 0', expr: 'doubleLater(0)', expected: 0 },
      ],
      hints: ['The simplest forge: Promise.resolve(n * 2).'],
      solution: 'const doubleLater = (n) => Promise.resolve(n * 2);',
      xp: 25,
    },
    {
      format: 'code',
      id: 'pr-4',
      title: 'The Herald’s Polish',
      prompt: 'Write `emblazon(oath)` — given a promise of a string, return a promise of that string uppercased. Chain, do not unwrap.',
      starterCode: '// const emblazon = (oath) => ...\n',
      checks: [
        {
          kind: 'expr',
          label: 'polishes a sworn word',
          expr: 'emblazon(Promise.resolve("victory"))',
          expected: 'VICTORY',
        },
      ],
      hints: ['.then transforms the future value and returns a new promise.', 'oath.then((s) => s.toUpperCase())'],
      solution: 'const emblazon = (oath) => oath.then((s) => s.toUpperCase());',
      xp: 25,
    },
    {
      format: 'mcq',
      id: 'pr-5',
      title: 'The Cord of Beads',
      prompt: 'What does `.then(fn)` return?',
      options: [
        'A new promise of whatever fn returns — which is why chains work',
        'The value fn returned, immediately',
        'The original promise, unchanged',
        'undefined',
      ],
      correctIndex: 0,
      explanation:
        'Each .then forges a fresh promise carrying its callback’s result. That is the whole secret of chaining — every bead is a new oath.',
      xp: 10,
    },
    {
      format: 'code',
      id: 'pr-6',
      title: 'The Trial by Delay',
      prompt:
        'Write `delayedGift(value)` — forge an oath with `new Promise` that fulfills with the value after a `setTimeout` of 0 milliseconds. The trial checks you truly used the forge.',
      starterCode: '// const delayedGift = (value) => new Promise(...)\n',
      checks: [
        { kind: 'expr', label: 'the gift arrives', expr: 'delayedGift("ring")', expected: 'ring' },
        {
          kind: 'expr',
          label: 'forged with new Promise',
          expr: 'delayedGift.toString().includes("new Promise")',
          expected: true,
        },
      ],
      hints: [
        'new Promise takes a function receiving resolve.',
        'Inside: setTimeout(() => resolve(value), 0);',
      ],
      solution:
        'const delayedGift = (value) =>\n  new Promise((resolve) => {\n    setTimeout(() => resolve(value), 0);\n  });',
      xp: 25,
    },
  ],
}
