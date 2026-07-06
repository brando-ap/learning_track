import type { Skill } from '../domain/types'

export const capstone: Skill = {
  id: 'capstone',
  title: 'The Final Gate',
  epithet: 'Everything you have learned, all at once.',
  concept: 'Combining variables, conditionals, functions, arrays, loops, and objects.',
  prerequisites: ['objects'],
  position: [32, 3],
  lesson: [
    {
      kind: 'prose',
      body: 'No new magic waits behind this gate. Its trials test composition — several small things you already know, braided together. Three patterns carry you through nearly everything here.',
    },
    {
      kind: 'prose',
      body: 'First, the accumulator: start with zero (or an empty string, or an empty array), loop, and add to it each lap. Second, best-so-far: keep the current champion in a variable, challenge it each lap, replace it when beaten. Third, the ladder: when there are several outcomes, order your `if / else if / else` so the most specific test comes first.',
    },
    {
      kind: 'code',
      caption: 'The accumulator, one more time — this shape is half the gate:',
      code: 'const prices = [5, 7, 3];\nlet total = 0;\nfor (const p of prices) {\n  total += p;\n}\nconsole.log(total);',
      output: ['15'],
    },
    {
      kind: 'prose',
      body: 'Practical counsel for the trials: read the checks before writing — they are the true contract. Write the smallest thing that could work and run it early; the seals will tell you exactly what is wrong. And the hints cost nothing. Go well.',
    },
    {
      kind: 'tryit',
      caption: 'Best-of-two, the seed of the best-so-far pattern — grow it to three fighters if you dare:',
      code: 'const a = { name: "Knight", power: 10 };\nconst b = { name: "Wyrm", power: 14 };\nif (a.power > b.power) {\n  console.log(a.name);\n} else {\n  console.log(b.name);\n}\n',
    },
  ],
  exercises: [
    {
      format: 'code',
      id: 'cap-1',
      title: 'The Chanting Gate',
      prompt:
        'The gate chants numbers but replaces some. Write `chant(n)`: return `Boom` if n is divisible by 3, `Blast` if divisible by 5, `BoomBlast` if divisible by both — otherwise the number itself, as a string.',
      starterCode: '// function chant(n) { ... }\n',
      checks: [
        { kind: 'expr', label: 'chant(3) is "Boom"', expr: 'chant(3)', expected: 'Boom' },
        { kind: 'expr', label: 'chant(10) is "Blast"', expr: 'chant(10)', expected: 'Blast' },
        { kind: 'expr', label: 'chant(15) is "BoomBlast"', expr: 'chant(15)', expected: 'BoomBlast' },
        { kind: 'expr', label: 'chant(7) is "7"', expr: 'chant(7)', expected: '7' },
      ],
      hints: [
        'Check "divisible by both" FIRST, or that branch will never be reached.',
        'Divisible means remainder zero: n % 3 === 0',
        'Turn a number into a string with String(n).',
      ],
      solution:
        'function chant(n) {\n  if (n % 3 === 0 && n % 5 === 0) {\n    return "BoomBlast";\n  } else if (n % 3 === 0) {\n    return "Boom";\n  } else if (n % 5 === 0) {\n    return "Blast";\n  } else {\n    return String(n);\n  }\n}',
      xp: 30,
    },
    {
      format: 'code',
      id: 'cap-2',
      title: "The Merchant's Ledger",
      prompt: 'Write `totalCost(items)` — each item is an object with a `price`. Return the sum of all the prices.',
      starterCode: '// function totalCost(items) { ... }\n',
      checks: [
        {
          kind: 'expr',
          label: 'adds up the ledger',
          expr: 'totalCost([{ price: 5 }, { price: 7 }])',
          expected: 12,
        },
        { kind: 'expr', label: 'an empty ledger costs 0', expr: 'totalCost([])', expected: 0 },
      ],
      hints: ['An accumulator and a for...of loop.', 'Add item.price each time around.'],
      solution:
        'function totalCost(items) {\n  let total = 0;\n  for (const item of items) {\n    total += item.price;\n  }\n  return total;\n}',
      xp: 30,
    },
    {
      format: 'code',
      id: 'cap-3',
      title: 'Champion of the Realm',
      prompt: 'Write `strongest(party)` — given heroes with `name` and `power`, return the NAME of the one with the highest power.',
      starterCode: '// function strongest(party) { ... }\n',
      checks: [
        {
          kind: 'expr',
          label: 'crowns the mightiest of three',
          expr: 'strongest([{ name: "Ada", power: 9 }, { name: "Brynn", power: 12 }, { name: "Cole", power: 7 }])',
          expected: 'Brynn',
        },
        {
          kind: 'expr',
          label: 'a lone hero wins by default',
          expr: 'strongest([{ name: "Solo", power: 1 }])',
          expected: 'Solo',
        },
      ],
      hints: [
        'Track the best candidate seen so far as you loop.',
        "Compare each hero's power to the best power so far; if higher, they become the new champion.",
        "Return the champion's name, not the whole object.",
      ],
      solution:
        'function strongest(party) {\n  let champion = party[0];\n  for (const hero of party) {\n    if (hero.power > champion.power) {\n      champion = hero;\n    }\n  }\n  return champion.name;\n}',
      xp: 30,
    },
    {
      format: 'code',
      id: 'cap-4',
      title: 'The Mirror Rune',
      prompt: 'Write `reverse(word)` — return the word spelled backwards, built with a loop (no .reverse() tricks).',
      starterCode: '// function reverse(word) { ... }\n',
      checks: [
        { kind: 'expr', label: 'reverse("sword") is "drows"', expr: 'reverse("sword")', expected: 'drows' },
        { kind: 'expr', label: 'reverse("a") is "a"', expr: 'reverse("a")', expected: 'a' },
        { kind: 'expr', label: 'an empty word stays empty', expr: 'reverse("")', expected: '' },
      ],
      hints: [
        'Start with an empty string and add characters to it.',
        'Loop over the word backwards: from word.length - 1 down to 0.',
        'word[i] gives you one character.',
      ],
      solution:
        'function reverse(word) {\n  let result = "";\n  for (let i = word.length - 1; i >= 0; i--) {\n    result += word[i];\n  }\n  return result;\n}',
      xp: 30,
    },
    {
      format: 'code',
      id: 'cap-5',
      title: 'The Final Battle',
      prompt: "Write `battle(a, b)` — two fighters, each with `name` and `power`. Return the winner's name, or `Draw` if their power is equal.",
      starterCode: '// function battle(a, b) { ... }\n',
      checks: [
        {
          kind: 'expr',
          label: 'the wyrm overpowers the knight',
          expr: 'battle({ name: "Knight", power: 10 }, { name: "Wyrm", power: 14 })',
          expected: 'Wyrm',
        },
        {
          kind: 'expr',
          label: 'the knight crushes the golem',
          expr: 'battle({ name: "Knight", power: 10 }, { name: "Golem", power: 3 })',
          expected: 'Knight',
        },
        {
          kind: 'expr',
          label: 'equal power is a draw',
          expr: 'battle({ name: "Twin", power: 5 }, { name: "Twin", power: 5 })',
          expected: 'Draw',
        },
      ],
      hints: ['Three outcomes need three branches.', 'Compare a.power and b.power.'],
      solution:
        'function battle(a, b) {\n  if (a.power > b.power) {\n    return a.name;\n  } else if (b.power > a.power) {\n    return b.name;\n  } else {\n    return "Draw";\n  }\n}',
      xp: 30,
    },
  ],
}
