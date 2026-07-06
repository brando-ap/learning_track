import type { Skill } from '../domain/types'
import { FORD_TRAVELERS } from './ford-data'

export const conditionals: Skill = {
  id: 'conditionals',
  title: 'The Crossroads',
  epithet: 'Every path taken is a path refused.',
  concept: 'Making decisions with if, else, and comparisons.',
  prerequisites: ['numbers', 'strings'],
  position: [0, 1],
  lesson: [
    {
      kind: 'prose',
      body: 'Until now, every line of your code has run, in order, always. An `if` statement changes that: it runs a block only when its condition holds. Add `else` for the other road, and `else if` for a ladder of roads. Conditions are built from comparisons: `>`, `>=`, `<`, `<=`, and the equality pair `===` (the same?) and `!==` (different?).',
    },
    { kind: 'viz', viz: { type: 'branch-gate' } },
    {
      kind: 'prose',
      body: 'A trap at this crossroads: `=` puts a value into a variable, `===` asks a question. Always compare with the triple `===` — it demands the values match without any sly type conversion. (There is a looser `==` that bends types to force a match; experienced travelers avoid it.)',
    },
    {
      kind: 'code',
      code: 'console.log(5 === 5);\nconsole.log(5 === "5");',
      output: ['true', 'false'],
    },
    {
      kind: 'prose',
      body: 'Conditions can be combined: `&&` means both must hold, `||` means either will do, `!` flips. And when a condition is not a true/false at all, JavaScript judges it by the old law of truthiness: `false`, `0`, `""` (empty string), `null`, `undefined`, and `NaN` count as false — essentially everything else counts as true, including the string `"0"` and an empty array.',
    },
    {
      kind: 'code',
      caption: 'Zero gold is falsy, so the else road is taken:',
      code: 'const gold = 0;\nif (gold) {\n  console.log("rich");\n} else {\n  console.log("broke");\n}',
      output: ['broke'],
    },
    {
      kind: 'tryit',
      caption: 'A ladder reads top to bottom and takes the FIRST road that fits. Change health and watch the answer move:',
      code: 'const health = 42;\nif (health > 66) {\n  console.log("Strong");\n} else if (health > 33) {\n  console.log("Wounded");\n} else {\n  console.log("Critical");\n}\n',
    },
  ],
  exercises: [
    {
      format: 'mcq',
      id: 'cond-1',
      title: 'Signs of Equality',
      prompt: 'One symbol assigns, another compares. What is the difference between `=` and `===`?',
      options: [
        '= assigns a value; === compares two values',
        'They are interchangeable',
        '=== assigns; = compares',
        '=== only works on numbers',
      ],
      correctIndex: 0,
      explanation:
        '`=` stores a value in a variable. `===` asks "are these the same?" and evaluates to true or false. Mixing them up inside an if is a classic bug.',
      xp: 10,
    },
    {
      format: 'code',
      id: 'cond-2',
      title: 'The Toll Gate',
      prompt: 'The gatekeeper demands 50 gold. If `gold` is at least 50, set `message` to `You may pass.` — otherwise set it to `Come back richer.`',
      starterCode: 'const gold = 75;\nlet message;\n\n// if / else\n',
      checks: [{ kind: 'expr', label: 'message allows passage', expr: 'message', expected: 'You may pass.' }],
      hints: [
        'The pattern: if (condition) { ... } else { ... }',
        '"At least 50" is gold >= 50.',
        'Inside the branches, assign to message without let — it is already declared.',
      ],
      solution:
        'const gold = 75;\nlet message;\n\nif (gold >= 50) {\n  message = "You may pass.";\n} else {\n  message = "Come back richer.";\n}',
      xp: 20,
    },
    {
      format: 'code',
      id: 'cond-3',
      title: 'Reading the Wounds',
      prompt: 'Set `status` from `health`: above 66 is `Strong`, above 33 is `Wounded`, anything else is `Critical`.',
      starterCode: 'const health = 15;\nlet status;\n\n// if / else if / else\n',
      checks: [{ kind: 'expr', label: 'status reads the wounds correctly', expr: 'status', expected: 'Critical' }],
      hints: ['Chain conditions: if ... else if ... else', 'Order matters — check the highest range first.'],
      solution:
        'const health = 15;\nlet status;\n\nif (health > 66) {\n  status = "Strong";\n} else if (health > 33) {\n  status = "Wounded";\n} else {\n  status = "Critical";\n}',
      xp: 20,
    },
    {
      format: 'mcq',
      id: 'cond-4',
      title: 'False Idols',
      prompt: 'In a condition, some values count as false. Which of these is falsy?',
      options: ['0', '"0"', '"false"', '[]'],
      correctIndex: 0,
      explanation:
        'The number 0 is falsy. But the *strings* "0" and "false" are non-empty text — truthy! — and so is an empty array. The full falsy list is short: false, 0, "", null, undefined, NaN.',
      xp: 10,
    },
    {
      format: 'code',
      id: 'cond-5',
      title: 'Laws of Spellcasting',
      prompt: 'Two laws: `canCast` is true only if you have a staff AND at least 10 mana. `canFlee` is true if you have a staff OR any mana at all.',
      starterCode: 'const hasStaff = true;\nconst mana = 7;\n\n// const canCast = ...\n// const canFlee = ...\n',
      checks: [
        { kind: 'expr', label: 'canCast is false (not enough mana)', expr: 'canCast', expected: false },
        { kind: 'expr', label: 'canFlee is true', expr: 'canFlee', expected: true },
      ],
      hints: ['AND is &&, OR is ||.', '"At least 10" is mana >= 10; "any at all" is mana > 0.'],
      solution:
        'const hasStaff = true;\nconst mana = 7;\n\nconst canCast = hasStaff && mana >= 10;\nconst canFlee = hasStaff || mana > 0;',
      xp: 20,
    },
    {
      format: 'mcq',
      id: 'cond-6',
      title: 'The Short Path',
      prompt: 'The ternary operator is an if/else folded into one line. What does `fee` become?',
      code: 'const age = 20;\nconst fee = age < 18 ? 0 : 10;',
      options: ['10', '0', 'true', '18'],
      correctIndex: 0,
      explanation:
        'Read `a ? b : c` as "if a, then b, otherwise c." Here age < 18 is false, so fee takes the value after the colon: 10.',
      xp: 10,
    },
    {
      format: 'setpiece',
      id: 'cond-7',
      title: 'The Ford of Three Ways',
      prompt:
        'FINALE. Five travelers reach the river, and your code is the law of the crossing. The old bridge holds anyone of weight 80 or less — and it is free. The ferry takes anyone, but the fare is 5 gold. Write `choosePath(traveler)` — every traveler has `weight` and `gold` — returning `bridge` if the bridge will hold them, otherwise `ferry` if they can pay, otherwise `wait`. Run it, and watch your law route them live on the stage above.',
      starterCode:
        '// Every traveler is { weight, gold }\n// Return "bridge", "ferry", or "wait"\nfunction choosePath(traveler) {\n\n}\n',
      checks: FORD_TRAVELERS.map((t) => ({
        kind: 'expr' as const,
        label: `${t.name} (${t.weight} stone, ${t.gold} gold) → "${t.expected}"`,
        expr: `choosePath({ weight: ${t.weight}, gold: ${t.gold} })`,
        expected: t.expected,
      })),
      hints: [
        'Three outcomes need a ladder: light enough → "bridge"; heavy but can pay → "ferry"; otherwise → "wait".',
        '"Weight 80 or less" is traveler.weight <= 80 — Granite weighs exactly 80, and the bridge holds.',
        'The shape: if (...) { return "bridge"; } else if (traveler.gold >= 5) { return "ferry"; } else { return "wait"; }',
      ],
      solution:
        'function choosePath(traveler) {\n  if (traveler.weight <= 80) {\n    return "bridge";\n  } else if (traveler.gold >= 5) {\n    return "ferry";\n  } else {\n    return "wait";\n  }\n}',
      xp: 40,
      scene: 'ford-of-three-ways',
    },
  ],
}
