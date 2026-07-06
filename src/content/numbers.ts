import type { Skill } from '../domain/types'

export const numbers: Skill = {
  id: 'numbers',
  title: 'The Arithmetic Forge',
  epithet: 'Where raw numbers are hammered into answers.',
  concept: 'Doing math with numbers and operators.',
  prerequisites: ['variables'],
  position: [-6, 9],
  lesson: [
    {
      kind: 'prose',
      body: 'JavaScript has one kind of number — `7`, `3.5`, and `-2` are all the same type. The everyday operators are `+`, `-`, `*` (multiply), `/` (divide), and one you may not have met: `%`, the remainder. Division does not round: it gives you the true answer, decimals and all.',
    },
    {
      kind: 'code',
      code: 'console.log(7 / 2);',
      output: ['3.5'],
    },
    {
      kind: 'prose',
      body: 'When you *want* whole numbers, `Math.floor(...)` rounds down. And `%` answers "what is left over after dividing?" — `10 % 3` is 1, because 3 fits into 10 three times with 1 remaining. The remainder is secretly one of the most useful tools in coding: `n % 2` is 0 exactly when n is even.',
    },
    {
      kind: 'code',
      code: 'console.log(Math.floor(3.9));\nconsole.log(10 % 3);',
      output: ['3', '1'],
    },
    {
      kind: 'viz',
      viz: { type: 'number-forge' },
    },
    {
      kind: 'prose',
      body: 'Two more laws. Precedence: `*`, `/`, and `%` bind before `+` and `-`, so `2 + 3 * 4` is 14 — use parentheses to override. And shorthand: `score += 5` means `score = score + 5` (there is also `-=`, `*=`, and friends).',
    },
    {
      kind: 'tryit',
      code: 'let score = 0;\nscore += 5;\nscore += 5;\nconsole.log(score * 2);\n',
    },
  ],
  exercises: [
    {
      format: 'code',
      id: 'num-1',
      title: 'Forge the Blade',
      prompt: 'The smith multiplies base damage `7` by a masterwork factor of `8`. Store the result of `7 * 8` in a constant `damage` — write the math, not the answer.',
      starterCode: '// const damage = ...\n',
      checks: [{ kind: 'expr', label: 'damage is 56', expr: 'damage', expected: 56 }],
      hints: ['Multiply with the * operator: 7 * 8'],
      solution: 'const damage = 7 * 8;',
      xp: 20,
    },
    {
      format: 'mcq',
      id: 'num-2',
      title: 'The Remainder Rune',
      prompt: 'The `%` operator gives the remainder after division. What is `10 % 3`?',
      options: ['1', '3', '3.33', '0'],
      correctIndex: 0,
      explanation:
        '10 divided by 3 is 3 with 1 left over — `%` gives you that leftover 1. It is perfect for questions like "is this number even?"',
      xp: 10,
    },
    {
      format: 'code',
      id: 'num-3',
      title: 'Attack Power',
      prompt: 'Combine your stats: create `attackPower` by adding `strength` and `weaponBonus` together. Use the variables, not the raw numbers.',
      starterCode: 'const strength = 12;\nconst weaponBonus = 5;\n\n// const attackPower = ...\n',
      checks: [{ kind: 'expr', label: 'attackPower is 17', expr: 'attackPower', expected: 17 }],
      hints: ['Add variables just like numbers: strength + weaponBonus'],
      solution: 'const strength = 12;\nconst weaponBonus = 5;\n\nconst attackPower = strength + weaponBonus;',
      xp: 20,
    },
    {
      format: 'code',
      id: 'num-4',
      title: 'Sharing the Potions',
      prompt: 'The party found 17 potions to split among 4 heroes. Compute `each` — whole potions per hero, using `Math.floor` — and `leftover`, using `%`.',
      starterCode: 'const potions = 17;\nconst heroes = 4;\n\n// const each = ...\n// const leftover = ...\n',
      checks: [
        { kind: 'expr', label: 'each hero gets 4', expr: 'each', expected: 4 },
        { kind: 'expr', label: '1 potion is left over', expr: 'leftover', expected: 1 },
      ],
      hints: [
        'Math.floor(x) rounds down: Math.floor(17 / 4) is 4.',
        'The remainder operator answers "what is left": potions % heroes',
      ],
      solution:
        'const potions = 17;\nconst heroes = 4;\n\nconst each = Math.floor(potions / heroes);\nconst leftover = potions % heroes;',
      xp: 20,
    },
    {
      format: 'mcq',
      id: 'num-5',
      title: 'Order of Operations',
      prompt: 'The forge follows the old laws of arithmetic. What is `2 + 3 * 4`?',
      options: ['14', '20', '24', '9'],
      correctIndex: 0,
      explanation:
        'Multiplication binds tighter than addition: 3 * 4 happens first, then 2 + 12. Parentheses override the law: (2 + 3) * 4 is 20.',
      xp: 10,
    },
    {
      format: 'code',
      id: 'num-6',
      title: 'Tally of Victories',
      prompt: 'Start `victories` at `0`, then record three wins — one at a time — using the `+=` operator three times.',
      starterCode: 'let victories = 0;\n\n// Three victories, three += lines\n',
      checks: [{ kind: 'expr', label: 'victories is 3', expr: 'victories', expected: 3 }],
      hints: ['+= adds to the current value: victories += 1;', 'Write that line three times.'],
      solution: 'let victories = 0;\n\nvictories += 1;\nvictories += 1;\nvictories += 1;',
      xp: 20,
    },
  ],
}
