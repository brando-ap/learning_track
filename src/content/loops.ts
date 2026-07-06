import type { Skill } from '../domain/types'

export const loops: Skill = {
  id: 'loops',
  title: 'The Endless Stair',
  epithet: 'Round and round, until the work is done.',
  concept: 'Repeating work with for, for...of, and while.',
  prerequisites: ['arrays'],
  position: [20, 5],
  lesson: [
    {
      kind: 'prose',
      body: 'A loop repeats work so you do not copy lines. The classic `for` loop has three clauses inside its parentheses, separated by semicolons: where to start (`let i = 1`), when to keep going (`i <= 5` — checked BEFORE every run), and how to step (`i++`, which adds one). The body between braces runs once per lap.',
    },
    {
      kind: 'viz',
      viz: { type: 'loop-stepper', from: 1, to: 5, line: (i) => `step ${i}` },
    },
    {
      kind: 'prose',
      body: 'The mightiest loop pattern is the accumulator: start a total at zero, add to it every lap, and the answer is waiting when the loop ends. You will use this shape for the rest of your coding life.',
    },
    {
      kind: 'code',
      code: 'let total = 0;\nfor (let i = 1; i <= 4; i++) {\n  total += i;\n}\nconsole.log(total);',
      output: ['10'],
    },
    {
      kind: 'prose',
      body: 'For walking an array, there is a kinder shape: `for...of` visits each item in turn, no counting required. And a warning carved deep into the Endless Stair: a `while (true)` loop with no exit runs forever. In this realm the sandbox cuts it off after 2 seconds — in an unprotected browser tab, it would freeze the page.',
    },
    {
      kind: 'code',
      code: 'const party = ["Ada", "Cole"];\nfor (const name of party) {\n  console.log(name);\n}',
      output: ['Ada', 'Cole'],
    },
    {
      kind: 'tryit',
      caption: 'Loops can also count DOWN — the step clause just subtracts:',
      code: 'for (let i = 5; i >= 1; i--) {\n  console.log(i);\n}\n',
    },
  ],
  exercises: [
    {
      format: 'code',
      id: 'loop-1',
      title: 'Climb Five Steps',
      prompt: 'Print the numbers 1 through 5, one per line, using a `for` loop — not five console.logs.',
      starterCode: '// for (let i = 1; ...; ...) { ... }\n',
      checks: [{ kind: 'logs', label: 'prints 1 through 5', expected: ['1', '2', '3', '4', '5'] }],
      hints: [
        'The classic shape: for (let i = 1; i <= 5; i++) { ... }',
        'Print i inside the loop body: console.log(i)',
      ],
      solution: 'for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}',
      xp: 20,
    },
    {
      format: 'mcq',
      id: 'loop-2',
      title: 'Counting the Turns',
      prompt: 'How many times does this loop body run?',
      code: 'for (let i = 0; i < 3; i++) {\n  console.log("step");\n}',
      options: ['3', '2', '4', 'Forever'],
      correctIndex: 0,
      explanation:
        'i takes the values 0, 1, 2 — three runs. When i reaches 3, the condition i < 3 fails and the loop ends.',
      xp: 10,
    },
    {
      format: 'code',
      id: 'loop-3',
      title: "The Dragon's Hoard",
      prompt: 'Sum the numbers 1 through 10 into `total` using a loop and an accumulator — no formulas, no typing 55.',
      starterCode: 'let total = 0;\n\n// loop from 1 to 10, adding to total\n',
      checks: [{ kind: 'expr', label: 'total is 55', expr: 'total', expected: 55 }],
      hints: ['Add each number to the running total: total += i;', 'Loop from 1 up to and including 10.'],
      solution: 'let total = 0;\n\nfor (let i = 1; i <= 10; i++) {\n  total += i;\n}',
      xp: 20,
    },
    {
      format: 'code',
      id: 'loop-4',
      title: 'The War Chant',
      prompt: 'Chant every name in the party with `for...of`: print each name followed by `!` — like `Ada!`',
      starterCode: 'const party = ["Ada", "Brynn", "Cole"];\n\n// for (const name of party) { ... }\n',
      checks: [{ kind: 'logs', label: 'chants every name', expected: ['Ada!', 'Brynn!', 'Cole!'] }],
      hints: [
        'for...of visits each element: for (const name of party)',
        'Build each line with a template literal: `${name}!`',
      ],
      solution:
        'const party = ["Ada", "Brynn", "Cole"];\n\nfor (const name of party) {\n  console.log(`${name}!`);\n}',
      xp: 20,
    },
    {
      format: 'code',
      id: 'loop-5',
      title: 'The Countdown Spell',
      prompt: 'Write `countdown(n)` — it returns an ARRAY counting down from n to 1. So `countdown(3)` gives `[3, 2, 1]`.',
      starterCode: '// function countdown(n) {\n//   const result = [];\n//   ...\n//   return result;\n// }\n',
      checks: [
        { kind: 'expr', label: 'countdown(3) is [3, 2, 1]', expr: 'countdown(3)', expected: [3, 2, 1] },
        { kind: 'expr', label: 'countdown(1) is [1]', expr: 'countdown(1)', expected: [1] },
      ],
      hints: ['Start with an empty array and push into it as you loop.', 'Loop downward: for (let i = n; i >= 1; i--)'],
      solution:
        'function countdown(n) {\n  const result = [];\n  for (let i = n; i >= 1; i--) {\n    result.push(i);\n  }\n  return result;\n}',
      xp: 20,
    },
    {
      format: 'mcq',
      id: 'loop-6',
      title: 'The Endless Stair Itself',
      prompt: 'One of these loops never ends. Which?',
      options: [
        'while (true) { console.log("climbing"); }',
        'for (let i = 0; i < 3; i++) { }',
        'while (false) { }',
        'for (const x of [1, 2]) { }',
      ],
      correctIndex: 0,
      explanation:
        'while (true) has no way out — its condition never becomes false. In this app such a loop gets stopped after 2 seconds; in a plain browser tab it would freeze the page.',
      xp: 10,
    },
  ],
}
