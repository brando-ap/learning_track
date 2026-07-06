import type { Skill } from '../domain/types'

export const functions: Skill = {
  id: 'functions',
  title: 'The Summoning Circle',
  epithet: 'Inscribe the spell once; cast it forever.',
  concept: 'Defining and calling functions that take inputs and return outputs.',
  prerequisites: ['conditionals'],
  position: [8, 6],
  lesson: [
    {
      kind: 'prose',
      body: 'A function is a spell inscribed once and cast as often as you like. It takes inputs (its parameters), does its work, and hands a result back with `return`. Define it with the `function` keyword; cast it by writing its name with parentheses.',
    },
    {
      kind: 'code',
      caption: 'Inscribed once, cast twice:',
      code: 'function double(n) {\n  return n * 2;\n}\n\nconsole.log(double(4));\nconsole.log(double(21));',
      output: ['8', '42'],
    },
    {
      kind: 'viz',
      viz: {
        type: 'function-machine',
        name: 'double',
        param: 'n',
        fn: (n) => n * 2,
        inputs: [-3, 0, 4, 21],
      },
    },
    {
      kind: 'prose',
      body: 'The crucial rune is `return`. It does two things at once: hands the value back to whoever called, and ends the function immediately — nothing after it runs. And returning is not printing: `console.log` shows a value to you, but `return` gives it to your code, where it can be stored, compared, and passed onward. A function that never returns still produces something: `undefined`.',
    },
    {
      kind: 'code',
      code: 'function silent() {\n  const secret = 5;\n}\n\nconsole.log(silent());',
      output: ['undefined'],
    },
    {
      kind: 'tryit',
      caption: 'Change the greeting, add an exclamation, summon yourself:',
      code: 'function greet(name) {\n  return `Hello, ${name}!`;\n}\n\nconsole.log(greet("Ada"));\n',
    },
  ],
  exercises: [
    {
      format: 'code',
      id: 'fn-1',
      title: 'First Summoning',
      prompt: 'Inscribe your first circle: a function `greet(name)` that RETURNS the string `Hello, <name>!` — so `greet("Ada")` gives `Hello, Ada!`',
      starterCode: '// function greet(name) { ... }\n',
      checks: [
        { kind: 'expr', label: 'greet("Ada") returns "Hello, Ada!"', expr: 'greet("Ada")', expected: 'Hello, Ada!' },
        { kind: 'expr', label: 'greet("Brynn") returns "Hello, Brynn!"', expr: 'greet("Brynn")', expected: 'Hello, Brynn!' },
      ],
      hints: [
        'The shape: function greet(name) { return ...; }',
        'Build the string with a template literal: `Hello, ${name}!`',
      ],
      solution: 'function greet(name) {\n  return `Hello, ${name}!`;\n}',
      xp: 20,
    },
    {
      format: 'mcq',
      id: 'fn-2',
      title: 'Return vs. Speak',
      prompt: 'Inside a function, what is the difference between `return x` and `console.log(x)`?',
      options: [
        'return hands x back to the code that called the function; console.log only prints it',
        'They do the same thing',
        'console.log hands back the value; return prints it',
        'return can only be used with numbers',
      ],
      correctIndex: 0,
      explanation:
        'A returned value can be stored, compared, and passed onward — printed text cannot. Printing is for humans; returning is for code.',
      xp: 10,
    },
    {
      format: 'code',
      id: 'fn-3',
      title: 'The Doubler',
      prompt: 'Summon `double(n)`: it returns its input multiplied by two.',
      starterCode: '// function double(n) { ... }\n',
      checks: [
        { kind: 'expr', label: 'double(4) is 8', expr: 'double(4)', expected: 8 },
        { kind: 'expr', label: 'double(-3) is -6', expr: 'double(-3)', expected: -6 },
        { kind: 'expr', label: 'double(0) is 0', expr: 'double(0)', expected: 0 },
      ],
      hints: ['One line inside: return n * 2;'],
      solution: 'function double(n) {\n  return n * 2;\n}',
      xp: 20,
    },
    {
      format: 'code',
      id: 'fn-4',
      title: "The Merchant's Formula",
      prompt: 'Write `price(potions, costEach)` — it returns the total cost of buying that many potions.',
      starterCode: '// function price(potions, costEach) { ... }\n',
      checks: [
        { kind: 'expr', label: 'price(3, 25) is 75', expr: 'price(3, 25)', expected: 75 },
        { kind: 'expr', label: 'price(0, 10) is 0', expr: 'price(0, 10)', expected: 0 },
      ],
      hints: ['Functions can take two parameters, separated by a comma.', 'Total cost is a multiplication.'],
      solution: 'function price(potions, costEach) {\n  return potions * costEach;\n}',
      xp: 20,
    },
    {
      format: 'code',
      id: 'fn-5',
      title: 'Even Omens',
      prompt: 'The seers trust only even numbers. Write `isEven(n)` returning `true` for even numbers, `false` for odd ones.',
      starterCode: '// function isEven(n) { ... }\n',
      checks: [
        { kind: 'expr', label: 'isEven(4) is true', expr: 'isEven(4)', expected: true },
        { kind: 'expr', label: 'isEven(7) is false', expr: 'isEven(7)', expected: false },
        { kind: 'expr', label: 'isEven(0) is true', expr: 'isEven(0)', expected: true },
      ],
      hints: [
        'A number is even when dividing by 2 leaves no remainder.',
        'n % 2 === 0 is already true or false — return it directly.',
      ],
      solution: 'function isEven(n) {\n  return n % 2 === 0;\n}',
      xp: 20,
    },
    {
      format: 'mcq',
      id: 'fn-6',
      title: 'The Silent Circle',
      prompt: 'A function with no `return` statement still gives something back when called. What?',
      options: ['undefined', 'null', '0', 'An empty string'],
      correctIndex: 0,
      explanation:
        'No return means the call evaluates to undefined. If you expected a value and got undefined, the first thing to check is a missing return.',
      xp: 10,
    },
  ],
}
