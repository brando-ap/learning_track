import type { Skill } from '../domain/types'

export const higherOrder: Skill = {
  id: 'higher-order',
  title: 'The Order of Second Sigils',
  epithet: 'Spells that take spells, and spells that forge them.',
  concept: 'Functions as values, arrow syntax, and higher-order functions.',
  prerequisites: ['closures'],
  position: [26, 17],
  lesson: [
    {
      kind: 'prose',
      body: 'In JavaScript a function IS a value — it can sit in a variable, ride inside an array, or be handed to another function like any number or string. A function that takes or returns other functions is called higher-order, and it is the signature move of the language.',
    },
    {
      kind: 'code',
      caption: 'A function handed to a function:',
      code: 'function shout(word) {\n  return word.toUpperCase() + "!";\n}\n\nfunction applyTwice(fn, value) {\n  return fn(fn(value));\n}\n\nconsole.log(applyTwice(shout, "ha"));',
      output: ['HA!!'],
    },
    {
      kind: 'prose',
      body: 'Passing functions around begs for a shorter way to write them, and the arrow is it: `(params) => expression`. With no braces, the expression is returned automatically. With braces you get a normal body — and then you must write `return` yourself.',
    },
    {
      kind: 'code',
      caption: 'The arrow, the second sigil:',
      code: 'const double = (n) => n * 2;\nconst greet = (name) => `Well met, ${name}`;\n\nconsole.log(double(21));\nconsole.log(greet("Ada"));',
      output: ['42', 'Well met, Ada'],
    },
    {
      kind: 'prose',
      body: 'Arrows compose beautifully with the closures of the Sealed Grove. An arrow returning an arrow makes a maker — each call seals its own values:',
    },
    {
      kind: 'code',
      code: 'const makeAdder = (a) => (b) => a + b;\n\nconst plusTen = makeAdder(10);\nconsole.log(plusTen(5));\nconsole.log(makeAdder(1)(2));',
      output: ['15', '3'],
    },
    {
      kind: 'tryit',
      code: 'const twice = (fn, x) => fn(fn(x));\n\nconsole.log(twice((n) => n + 3, 10));\nconsole.log(twice((s) => s + "!", "go"));\n',
    },
  ],
  exercises: [
    {
      format: 'code',
      id: 'hof-1',
      title: 'Sigil of Arrows',
      prompt:
        'Inscribe `double` and `triple` as ARROW functions — the trial checks that you truly used the `=>` sigil, not the old `function` rune.',
      starterCode: '// const double = ...\n// const triple = ...\n',
      checks: [
        { kind: 'expr', label: 'double(4) is 8', expr: 'double(4)', expected: 8 },
        { kind: 'expr', label: 'triple(4) is 12', expr: 'triple(4)', expected: 12 },
        {
          kind: 'expr',
          label: 'both are true arrows',
          expr: 'double.toString().includes("=>") && triple.toString().includes("=>")',
          expected: true,
        },
      ],
      hints: [
        'The shape: const double = (n) => n * 2;',
        'No braces means the value after => is returned automatically.',
      ],
      solution: 'const double = (n) => n * 2;\nconst triple = (n) => n * 3;',
      xp: 25,
    },
    {
      format: 'mcq',
      id: 'hof-2',
      title: 'The Second Sigil Defined',
      prompt: 'What makes a function "higher-order"?',
      options: [
        'It takes a function as an argument, or returns one',
        'It is declared with the arrow syntax',
        'It calls itself',
        'It is defined inside another function',
      ],
      correctIndex: 0,
      explanation:
        'Higher-order describes what a function does with OTHER functions — taking them in or handing them back. Arrow syntax is just handwriting.',
      xp: 10,
    },
    {
      format: 'code',
      id: 'hof-3',
      title: 'Apply It Twice',
      prompt: 'Write `applyTwice(fn, value)` — it applies the given function to the value, then applies it again to the result.',
      starterCode: '// const applyTwice = (fn, value) => ...\n',
      checks: [
        { kind: 'expr', label: 'adding 3 twice to 4 gives 10', expr: 'applyTwice((n) => n + 3, 4)', expected: 10 },
        { kind: 'expr', label: 'two exclamations', expr: 'applyTwice((s) => s + "!", "go")', expected: 'go!!' },
      ],
      hints: ['Call fn on the value, then call fn on THAT: fn(fn(value))'],
      solution: 'const applyTwice = (fn, value) => fn(fn(value));',
      xp: 25,
    },
    {
      format: 'code',
      id: 'hof-4',
      title: 'The Maker of Multipliers',
      prompt: 'Write `makeMultiplier(m)` — it returns a NEW function that multiplies its input by m.',
      starterCode: '// const makeMultiplier = (m) => ...\n',
      checks: [
        { kind: 'expr', label: 'makeMultiplier(3)(5) is 15', expr: 'makeMultiplier(3)(5)', expected: 15 },
        { kind: 'expr', label: 'makeMultiplier(0)(9) is 0', expr: 'makeMultiplier(0)(9)', expected: 0 },
      ],
      hints: [
        'A function returning a function — the closure seals m.',
        'Arrow into arrow: (m) => (n) => m * n',
      ],
      solution: 'const makeMultiplier = (m) => (n) => m * n;',
      xp: 25,
    },
    {
      format: 'mcq',
      id: 'hof-5',
      title: 'The Braced Trap',
      prompt: 'What does this print?',
      code: 'const f = (n) => {\n  n * 2;\n};\nconsole.log(f(4));',
      options: ['undefined', '8', '4', 'It throws an error'],
      correctIndex: 0,
      explanation:
        'Braces make a normal body, and normal bodies return nothing without the return keyword. Either write (n) => n * 2, or (n) => { return n * 2; }.',
      xp: 10,
    },
    {
      format: 'code',
      id: 'hof-6',
      title: 'The Rite of Composition',
      prompt:
        'Write `compose(f, g)` — it returns a new function that feeds its input to g FIRST, then feeds the result to f. The classic rite: compose(f, g)(x) is f(g(x)).',
      starterCode: '// const compose = (f, g) => ...\n',
      checks: [
        {
          kind: 'expr',
          label: 'double-then-add-one on 5 gives 11',
          expr: 'compose((n) => n + 1, (n) => n * 2)(5)',
          expected: 11,
        },
        {
          kind: 'expr',
          label: 'shout-then-echo composes strings',
          expr: 'compose((s) => s + " " + s, (s) => s.toUpperCase())("ho")',
          expected: 'HO HO',
        },
      ],
      hints: [
        'compose returns a function of x.',
        'Inside it: g runs first, f second — f(g(x)).',
        '(f, g) => (x) => f(g(x))',
      ],
      solution: 'const compose = (f, g) => (x) => f(g(x));',
      xp: 25,
    },
  ],
}
