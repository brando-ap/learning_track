import type { Skill } from '../domain/types'

export const asyncAwait: Skill = {
  id: 'async-await',
  title: 'The Patient Tower',
  epithet: 'Wait well, and the future reads like the past.',
  concept: 'async functions and await: promise code that reads top to bottom.',
  prerequisites: ['promises'],
  position: [-6, 17],
  lesson: [
    {
      kind: 'prose',
      body: 'Chains of `.then` work, but they read sideways. The Patient Tower teaches a straighter script: mark a function `async`, and inside it the `await` keyword pauses at any promise, then hands you its fulfilled value. The waiting still happens — but your code reads top to bottom, like ordinary prose.',
    },
    {
      kind: 'code',
      caption: 'Two laws in one example: await unwraps, and async work still queues behind current code:',
      code: 'function delayed(value) {\n  return new Promise((resolve) => setTimeout(() => resolve(value), 0));\n}\n\nasync function vigil() {\n  const word = await delayed("dawn comes");\n  console.log(word);\n}\n\nvigil();\nconsole.log("the watch begins");',
      output: ['the watch begins', 'dawn comes'],
    },
    {
      kind: 'prose',
      body: 'An `async` function ALWAYS returns a promise — whatever you `return` becomes the fulfilled value. And `await` may only appear inside an async function. Sequential awaits run one after another, each waiting for the last: patient, and easy to read.',
    },
    {
      kind: 'code',
      code: 'function delayed(value) {\n  return new Promise((resolve) => setTimeout(() => resolve(value), 0));\n}\n\nasync function quest() {\n  const sword = await delayed("sword");\n  const shield = await delayed("shield");\n  console.log(sword + " and " + shield);\n}\n\nquest();',
      output: ['sword and shield'],
    },
    {
      kind: 'prose',
      body: 'When an awaited oath breaks, the error surfaces right at the await — taming such breaks is the art of the Hall of Wards, on the southern road. For now, know the happy path deeply: async to declare, await to unwrap, return to fulfill.',
    },
    {
      kind: 'tryit',
      code: 'async function brew() {\n  const potion = await Promise.resolve("elixir");\n  return potion.toUpperCase();\n}\n\nbrew().then((p) => console.log(p));\n',
    },
  ],
  exercises: [
    {
      format: 'code',
      id: 'aw-1',
      title: 'The First Vigil',
      prompt: 'Write an async function `oath()` that returns the string `kept`. (Remember what async does to the return value.)',
      starterCode: '// async function oath() { ... }\n',
      checks: [
        { kind: 'expr', label: 'the oath fulfills with "kept"', expr: 'oath()', expected: 'kept' },
        { kind: 'expr', label: 'calling it yields a promise', expr: 'typeof oath().then', expected: 'function' },
      ],
      hints: ['Just return the string — the async wrapper turns it into a promise for you.'],
      solution: 'async function oath() {\n  return "kept";\n}',
      xp: 25,
    },
    {
      format: 'mcq',
      id: 'aw-2',
      title: 'The Tower’s Toll',
      prompt: 'What does an async function ALWAYS return?',
      options: ['A promise', 'undefined', 'Whatever the return statement says, unwrapped', 'A callback'],
      correctIndex: 0,
      explanation:
        'Always a promise — even `return 5` inside async becomes a promise fulfilling with 5. The unwrapping is the caller’s business, via await or .then.',
      xp: 10,
    },
    {
      format: 'code',
      id: 'aw-3',
      title: 'Sum of Slow Numbers',
      prompt: 'The starter gives you `delayed`. Write async `sumLater(a, b)` — await two delayed values and return their sum. The trial checks you truly awaited.',
      starterCode:
        'function delayed(value) {\n  return new Promise((resolve) => setTimeout(() => resolve(value), 0));\n}\n\n// async function sumLater(a, b) { ... }\n',
      checks: [
        { kind: 'expr', label: 'sumLater(7, 5) fulfills with 12', expr: 'sumLater(7, 5)', expected: 12 },
        { kind: 'expr', label: 'truly uses await', expr: 'sumLater.toString().includes("await")', expected: true },
      ],
      hints: ['Await each delivery: const x = await delayed(a);', 'Then return x + y.'],
      solution:
        'function delayed(value) {\n  return new Promise((resolve) => setTimeout(() => resolve(value), 0));\n}\n\nasync function sumLater(a, b) {\n  const x = await delayed(a);\n  const y = await delayed(b);\n  return x + y;\n}',
      xp: 25,
    },
    {
      format: 'code',
      id: 'aw-4',
      title: 'The Relay of Ravens',
      prompt: 'With the given `delayed`, write async `relay()` returning the string `north then south` — the first word awaited from `delayed("north")`, the second from `delayed("south")`.',
      starterCode:
        'function delayed(value) {\n  return new Promise((resolve) => setTimeout(() => resolve(value), 0));\n}\n\n// async function relay() { ... }\n',
      checks: [{ kind: 'expr', label: 'both ravens arrive in order', expr: 'relay()', expected: 'north then south' }],
      hints: ['Await twice, then weave: `${first} then ${second}`.'],
      solution:
        'function delayed(value) {\n  return new Promise((resolve) => setTimeout(() => resolve(value), 0));\n}\n\nasync function relay() {\n  const first = await delayed("north");\n  const second = await delayed("south");\n  return `${first} then ${second}`;\n}',
      xp: 25,
    },
    {
      format: 'mcq',
      id: 'aw-5',
      title: 'Where Await May Stand',
      prompt: 'Where is the `await` keyword allowed?',
      options: [
        'Inside functions marked async',
        'Anywhere at all',
        'Only inside .then callbacks',
        'Only at the top of a file',
      ],
      correctIndex: 0,
      explanation:
        'await belongs to async functions — the marking warns everyone the function pauses. (Modern modules also allow top-level await, but the async function is the rule to build on.)',
      xp: 10,
    },
    {
      format: 'code',
      id: 'aw-6',
      title: 'The Tower Tally',
      prompt: 'Write async `tally(oaths)` — given an ARRAY of promises of numbers, await each in a loop and return the total.',
      starterCode: '// async function tally(oaths) {\n//   let total = 0;\n//   ...\n// }\n',
      checks: [
        {
          kind: 'expr',
          label: 'tallies two sworn numbers',
          expr: 'tally([Promise.resolve(2), Promise.resolve(3)])',
          expected: 5,
        },
        { kind: 'expr', label: 'no oaths, zero total', expr: 'tally([])', expected: 0 },
      ],
      hints: [
        'for...of over the array of promises.',
        'Inside the loop: total += await oath;',
      ],
      solution:
        'async function tally(oaths) {\n  let total = 0;\n  for (const oath of oaths) {\n    total += await oath;\n  }\n  return total;\n}',
      xp: 25,
    },
  ],
}
