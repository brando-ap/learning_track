import type { Skill } from '../domain/types'

export const closures: Skill = {
  id: 'closures',
  title: 'The Sealed Grove',
  epithet: 'What a function once saw, it never forgets.',
  concept: 'Scope: where names live — and closures, functions that remember.',
  prerequisites: ['capstone'],
  position: [34, 13],
  lesson: [
    {
      kind: 'prose',
      body: 'Scope is the law of where a name can be seen. Every pair of braces makes a block, and a `let` or `const` declared inside a block lives only there. An inner declaration may even shadow an outer one of the same name — nearer the use wins, and the outer survives untouched.',
    },
    {
      kind: 'code',
      caption: 'Two torches, two scopes:',
      code: 'let torch = "lit";\nif (true) {\n  let torch = "doused";\n  console.log(torch);\n}\nconsole.log(torch);',
      output: ['doused', 'lit'],
    },
    {
      kind: 'prose',
      body: 'Functions see outward: a function can read the variables of the scope where it was DEFINED. And here is the deep magic of the grove — it keeps seeing them even after the outer function has returned. A function that carries its birth-scope with it is called a closure.',
    },
    {
      kind: 'code',
      caption: 'The count is sealed inside — nothing else can touch it, yet the inner function keeps it alive:',
      code: 'function makeCounter() {\n  let count = 0;\n  return function () {\n    count += 1;\n    return count;\n  };\n}\n\nconst tally = makeCounter();\nconsole.log(tally());\nconsole.log(tally());',
      output: ['1', '2'],
    },
    {
      kind: 'prose',
      body: 'Each call to `makeCounter()` seals a FRESH `count` — two counters never share. This is how JavaScript keeps private state without any special keyword: the variable is simply unreachable from outside, but the returned function holds the only key.',
    },
    {
      kind: 'tryit',
      caption: 'Prove the counters are strangers to each other:',
      code: 'function makeCounter() {\n  let count = 0;\n  return function () {\n    count += 1;\n    return count;\n  };\n}\n\nconst a = makeCounter();\nconst b = makeCounter();\na();\na();\nconsole.log(a());\nconsole.log(b());\n',
    },
  ],
  exercises: [
    {
      format: 'mcq',
      id: 'clo-1',
      title: 'The Shadowed Torch',
      prompt: 'What does this print?',
      code: 'let gold = 10;\nif (true) {\n  let gold = 99;\n}\nconsole.log(gold);',
      options: ['10', '99', 'undefined', 'It throws an error'],
      correctIndex: 0,
      explanation:
        'The inner `let gold` is a different variable that lives only inside the braces. When the block ends, it vanishes — the outer gold was never touched.',
      xp: 10,
    },
    {
      format: 'code',
      id: 'clo-2',
      title: 'The Hidden Hoard',
      prompt:
        'Write `makeVault()` — it returns a function that takes an amount, adds it to a sealed running total, and returns the new total. Each vault keeps its own hoard.',
      starterCode: '// function makeVault() {\n//   ... a sealed total ...\n//   return function (amount) { ... };\n// }\n',
      checks: [
        {
          kind: 'expr',
          label: 'deposits accumulate: 10 then 5 totals 15',
          expr: '(function () { const add = makeVault(); add(10); return add(5); })()',
          expected: 15,
        },
        {
          kind: 'expr',
          label: 'two vaults never share a hoard',
          expr: '(function () { const a = makeVault(); const b = makeVault(); a(100); return b(1); })()',
          expected: 1,
        },
      ],
      hints: [
        'Declare the total INSIDE makeVault, before the returned function: let total = 0;',
        'The returned function adds to total and returns it — total += amount; return total;',
        'Because total is declared inside makeVault, every call to makeVault seals a new one.',
      ],
      solution:
        'function makeVault() {\n  let total = 0;\n  return function (amount) {\n    total += amount;\n    return total;\n  };\n}',
      xp: 25,
    },
    {
      format: 'code',
      id: 'clo-3',
      title: 'The Password Ward',
      prompt:
        'Write `makeWard(secret)` — it returns a function that takes a guess and returns `true` if the guess matches the sealed secret, `false` otherwise.',
      starterCode: '// function makeWard(secret) { ... }\n',
      checks: [
        {
          kind: 'expr',
          label: 'the right word opens the ward',
          expr: '(function () { const ward = makeWard("mellon"); return ward("mellon"); })()',
          expected: true,
        },
        {
          kind: 'expr',
          label: 'the wrong word does not',
          expr: '(function () { const ward = makeWard("mellon"); return ward("friend"); })()',
          expected: false,
        },
      ],
      hints: [
        'Parameters are sealed by closures too — the inner function can keep reading secret.',
        'return function (guess) { return guess === secret; };',
      ],
      solution: 'function makeWard(secret) {\n  return function (guess) {\n    return guess === secret;\n  };\n}',
      xp: 25,
    },
    {
      format: 'mcq',
      id: 'clo-4',
      title: 'The Long Memory',
      prompt: 'After `makeCounter()` returns, what happens to its inner `count` variable?',
      options: [
        'The returned function keeps it alive and can still change it',
        'It is erased the moment makeCounter returns',
        'It becomes a global variable',
        'Reading it throws an error',
      ],
      correctIndex: 0,
      explanation:
        'That is the closure: the returned function still references count, so JavaScript keeps it alive — private, but very much living.',
      xp: 10,
    },
    {
      format: 'code',
      id: 'clo-5',
      title: "The Gatekeeper's Memory",
      prompt:
        'Write `makeGreeter(name)` — it returns a function of no arguments that returns `Back again, <name>?` Every gatekeeper remembers exactly one traveler.',
      starterCode: '// function makeGreeter(name) { ... }\n',
      checks: [
        {
          kind: 'expr',
          label: 'the gatekeeper remembers Ada',
          expr: '(function () { const greet = makeGreeter("Ada"); return greet(); })()',
          expected: 'Back again, Ada?',
        },
        {
          kind: 'expr',
          label: 'another gatekeeper remembers Cole',
          expr: '(function () { const g1 = makeGreeter("Ada"); const g2 = makeGreeter("Cole"); g1(); return g2(); })()',
          expected: 'Back again, Cole?',
        },
      ],
      hints: [
        'The inner function takes no parameters — it reads name from its birth-scope.',
        'return function () { return `Back again, ${name}?`; };',
      ],
      solution:
        'function makeGreeter(name) {\n  return function () {\n    return `Back again, ${name}?`;\n  };\n}',
      xp: 25,
    },
    {
      format: 'code',
      id: 'clo-6',
      title: 'The Sealed Ledger',
      prompt:
        'Write `makeLedger()` — it returns an OBJECT with two functions sharing one sealed total: `add(n)` adds to it, and `total()` returns it.',
      starterCode:
        '// function makeLedger() {\n//   ... one sealed total ...\n//   return { add: ..., total: ... };\n// }\n',
      checks: [
        {
          kind: 'expr',
          label: 'add(5), add(7), total() is 12',
          expr: '(function () { const ledger = makeLedger(); ledger.add(5); ledger.add(7); return ledger.total(); })()',
          expected: 12,
        },
        {
          kind: 'expr',
          label: 'a fresh ledger starts at 0',
          expr: '(function () { const a = makeLedger(); a.add(9); return makeLedger().total(); })()',
          expected: 0,
        },
      ],
      hints: [
        'Declare let total = 0 inside makeLedger — both returned functions close over the SAME variable.',
        'Return an object whose values are functions: { add: function (n) { total += n; }, total: function () { return total; } }',
      ],
      solution:
        'function makeLedger() {\n  let total = 0;\n  return {\n    add: function (n) {\n      total += n;\n    },\n    total: function () {\n      return total;\n    },\n  };\n}',
      xp: 25,
    },
  ],
}
