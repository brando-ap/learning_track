import type { Skill } from '../domain/types'

export const recursion: Skill = {
  id: 'recursion',
  title: 'The Mirror Stair',
  epithet: 'To descend the stair, first descend the smaller stair within it.',
  concept: 'Recursion: functions that call themselves, base cases, and trusting the smaller call.',
  prerequisites: ['array-methods'],
  position: [10, 26],
  lesson: [
    {
      kind: 'prose',
      body: 'A recursive function calls ITSELF — each call working on a smaller piece of the problem, until the piece is so small the answer is obvious. Two laws keep the stair from descending forever: there must be a base case (the step where you stop and answer directly), and every recursive call must move toward it.',
    },
    {
      kind: 'code',
      caption: 'The base case answers; the recursive case delegates:',
      code: 'function chant(n) {\n  if (n === 0) {\n    console.log("done");\n    return;\n  }\n  console.log(n);\n  chant(n - 1);\n}\n\nchant(3);',
      output: ['3', '2', '1', 'done'],
    },
    {
      kind: 'prose',
      body: 'The mental trick that unlocks recursion: do NOT trace every call. Simply trust that the smaller call works, and ask what one step you must add. Factorial of n? It is n times the factorial of n - 1 — and factorial of 1 is just 1. Say that, and you are done.',
    },
    {
      kind: 'code',
      code: 'function factorial(n) {\n  if (n <= 1) {\n    return 1;\n  }\n  return n * factorial(n - 1);\n}\n\nconsole.log(factorial(5));',
      output: ['120'],
    },
    {
      kind: 'prose',
      body: 'Anything a loop can do, recursion can do — and some things far more gracefully, like walking nested structures whose depth you cannot know in advance. Forget the base case, though, and the calls pile up until the stack gives way (in these halls, the 2-second doom collects you first).',
    },
    {
      kind: 'tryit',
      caption: 'The stair climbs back UP after reaching the bottom — study the order:',
      code: 'function echo(n) {\n  if (n === 0) {\n    return;\n  }\n  console.log(`descending ${n}`);\n  echo(n - 1);\n  console.log(`climbing ${n}`);\n}\n\necho(2);\n',
    },
  ],
  exercises: [
    {
      format: 'mcq',
      id: 'rec-1',
      title: 'The First Law of the Stair',
      prompt: 'What must EVERY recursive function have?',
      options: [
        'A base case where it stops calling itself',
        'A loop inside it',
        'Exactly one parameter',
        'A return value of the same type as its input',
      ],
      correctIndex: 0,
      explanation:
        'No base case, no bottom — the calls descend forever. The base case is the step where the function finally answers without asking itself again.',
      xp: 10,
    },
    {
      format: 'code',
      id: 'rec-2',
      title: 'The Summing Descent',
      prompt: 'Write `sumTo(n)` — the sum of 1 through n — RECURSIVELY. No `for`, no `while`; the trial checks.',
      starterCode: '// function sumTo(n) {\n//   base case, then n + sumTo(...)\n// }\n',
      checks: [
        { kind: 'expr', label: 'sumTo(5) is 15', expr: 'sumTo(5)', expected: 15 },
        { kind: 'expr', label: 'sumTo(1) is 1', expr: 'sumTo(1)', expected: 1 },
        { kind: 'expr', label: 'sumTo(0) is 0', expr: 'sumTo(0)', expected: 0 },
        {
          kind: 'expr',
          label: 'no loops on the Mirror Stair',
          expr: '!sumTo.toString().includes("for") && !sumTo.toString().includes("while")',
          expected: true,
        },
      ],
      hints: [
        'Base case first: if (n <= 0) return 0;',
        'Then trust the smaller call: return n + sumTo(n - 1);',
      ],
      solution: 'function sumTo(n) {\n  if (n <= 0) {\n    return 0;\n  }\n  return n + sumTo(n - 1);\n}',
      xp: 25,
    },
    {
      format: 'code',
      id: 'rec-3',
      title: 'The Power Within',
      prompt: 'Write `power(base, exp)` recursively — base multiplied by itself exp times, with `power(anything, 0)` equal to 1. No loops.',
      starterCode: '// function power(base, exp) { ... }\n',
      checks: [
        { kind: 'expr', label: 'power(2, 5) is 32', expr: 'power(2, 5)', expected: 32 },
        { kind: 'expr', label: 'power(7, 0) is 1', expr: 'power(7, 0)', expected: 1 },
        {
          kind: 'expr',
          label: 'no loops on the Mirror Stair',
          expr: '!power.toString().includes("for") && !power.toString().includes("while")',
          expected: true,
        },
      ],
      hints: ['Base case: exp of 0 is 1.', 'Step: base * power(base, exp - 1)'],
      solution: 'function power(base, exp) {\n  if (exp === 0) {\n    return 1;\n  }\n  return base * power(base, exp - 1);\n}',
      xp: 25,
    },
    {
      format: 'code',
      id: 'rec-4',
      title: 'The Rune Repeater',
      prompt: 'Write `repeatRune(rune, n)` — return the rune repeated n times as one string (empty string when n is 0), recursively. No loops.',
      starterCode: '// function repeatRune(rune, n) { ... }\n',
      checks: [
        { kind: 'expr', label: 'three fire runes', expr: 'repeatRune("ᚠ", 3)', expected: 'ᚠᚠᚠ' },
        { kind: 'expr', label: 'zero runes is silence', expr: 'repeatRune("ᚠ", 0)', expected: '' },
        {
          kind: 'expr',
          label: 'no loops on the Mirror Stair',
          expr: '!repeatRune.toString().includes("for") && !repeatRune.toString().includes("while")',
          expected: true,
        },
      ],
      hints: ['Base case: n of 0 returns "".', 'Step: rune + repeatRune(rune, n - 1)'],
      solution: 'function repeatRune(rune, n) {\n  if (n === 0) {\n    return "";\n  }\n  return rune + repeatRune(rune, n - 1);\n}',
      xp: 25,
    },
    {
      format: 'mcq',
      id: 'rec-5',
      title: 'The Bottomless Descent',
      prompt: 'What happens if a recursive function has no reachable base case?',
      options: [
        'Calls pile up until the stack overflows (here, the 2-second doom strikes first)',
        'It returns undefined after a while',
        'JavaScript detects the loop and stops it cleanly',
        'It runs exactly once more and stops',
      ],
      correctIndex: 0,
      explanation:
        'Each unanswered call waits on the next, consuming stack forever. Real browsers throw "Maximum call stack size exceeded" — the recursive twin of the infinite loop.',
      xp: 10,
    },
    {
      format: 'code',
      id: 'rec-6',
      title: 'The Deep Count',
      prompt:
        'Write `countLeaves(chest)` — a chest is an array whose items are either treasures or smaller chests (nested arrays, any depth). Return how many TREASURES it holds in total. `Array.isArray(x)` tells chests from treasures.',
      starterCode: '// function countLeaves(chest) {\n//   ... for each item: chest? recurse. treasure? count. ...\n// }\n',
      checks: [
        {
          kind: 'expr',
          label: 'counts through two levels of nesting',
          expr: 'countLeaves([1, [2, [3, 4]], 5])',
          expected: 5,
        },
        { kind: 'expr', label: 'an empty chest holds nothing', expr: 'countLeaves([])', expected: 0 },
        {
          kind: 'expr',
          label: 'a chest of chests of one',
          expr: 'countLeaves([[[["pearl"]]]])',
          expected: 1,
        },
      ],
      hints: [
        'Walk the array; for each item ask Array.isArray(item).',
        'A nested chest contributes countLeaves(item); a treasure contributes 1.',
        'A loop at ONE level is fine here — the recursion handles the depth.',
      ],
      solution:
        'function countLeaves(chest) {\n  let count = 0;\n  for (const item of chest) {\n    if (Array.isArray(item)) {\n      count += countLeaves(item);\n    } else {\n      count += 1;\n    }\n  }\n  return count;\n}',
      xp: 25,
    },
  ],
}
