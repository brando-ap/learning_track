import type { Skill } from '../domain/types'

export const variables: Skill = {
  id: 'variables',
  title: 'The Naming of Things',
  epithet: 'What is named can be summoned again.',
  concept: 'Storing values in variables with const and let.',
  prerequisites: ['first-steps'],
  position: [-14, 2],
  lesson: [
    {
      kind: 'prose',
      body: 'A variable is a labeled box that holds one value. You create the box, give it a name, and put something inside with `=`. From then on, writing the name summons whatever the box holds. There are two ways to declare one: `const` for a box whose contents will never be swapped, and `let` for one that will.',
    },
    {
      kind: 'viz',
      viz: {
        type: 'variable-boxes',
        steps: [
          { line: '// nothing declared yet', boxes: [] },
          { line: 'const gold = 100;', boxes: [{ name: 'gold', value: '100', fresh: true }] },
          {
            line: 'let health = 50;',
            boxes: [
              { name: 'gold', value: '100' },
              { name: 'health', value: '50', fresh: true },
            ],
          },
          {
            line: 'health = health - 20;',
            boxes: [
              { name: 'gold', value: '100' },
              { name: 'health', value: '30', fresh: true },
            ],
          },
        ],
      },
    },
    {
      kind: 'prose',
      body: 'Look closely at that last step: `health = health - 20;`. Reassignment has no keyword — the box already exists. The right side is computed first, using the OLD value (50 - 20), and the result lands back in the box. Trying the same trick on a `const` box throws a TypeError: "Assignment to constant variable." That is not JavaScript being difficult — it is protecting a promise you made.',
    },
    {
      kind: 'code',
      caption: 'Printing a variable prints its contents — no quotes around the name:',
      code: 'const name = "Rowan";\nconsole.log(name);\nconsole.log("name");',
      output: ['Rowan', 'name'],
    },
    {
      kind: 'prose',
      body: 'Habit worth forging now: declare everything with `const` by default, and switch to `let` only when you discover the value truly must change. (Old scrolls also use `var` — it works, but it has confusing rules and modern code avoids it.)',
    },
    {
      kind: 'tryit',
      caption: 'Predict what this prints before you run it:',
      code: 'let torches = 3;\ntorches = torches + 1;\nconsole.log(torches);\n',
    },
  ],
  exercises: [
    {
      format: 'code',
      id: 'var-1',
      title: 'Name Your Hero',
      prompt: 'Create a constant named `heroName` and give it any name you like — as long as it is a string.',
      starterCode: '// const heroName = ...\n',
      checks: [
        { kind: 'expr', label: 'heroName is a string', expr: 'typeof heroName', expected: 'string' },
        { kind: 'expr', label: 'heroName is not empty', expr: 'heroName.length > 0', expected: true },
      ],
      hints: [
        'Declare a constant with the const keyword: const heroName = ...',
        'The name itself must be in quotes: const heroName = "Rowan";',
      ],
      solution: 'const heroName = "Rowan";',
      xp: 20,
    },
    {
      format: 'mcq',
      id: 'var-2',
      title: 'Sworn Oaths',
      prompt: 'You need a variable whose value will never change. Which keyword declares it?',
      options: ['const', 'let', 'var', 'static'],
      correctIndex: 0,
      explanation:
        '`const` declares a constant — a binding that cannot be reassigned. Use it by default; reach for `let` only when you know the value must change.',
      xp: 10,
    },
    {
      format: 'code',
      id: 'var-3',
      title: 'Counting Gold',
      prompt: 'Declare a constant `gold` worth exactly `100`, then print it.',
      starterCode: '// Declare, then print\n',
      checks: [
        { kind: 'expr', label: 'gold is 100', expr: 'gold', expected: 100 },
        { kind: 'logs', label: 'prints the gold count', expected: ['100'] },
      ],
      hints: [
        'Numbers are written without quotes: const gold = 100;',
        'Print the variable, not text: console.log(gold) — no quotes around gold.',
      ],
      solution: 'const gold = 100;\nconsole.log(gold);',
      xp: 20,
    },
    {
      format: 'code',
      id: 'var-4',
      title: 'Taking a Hit',
      prompt: 'A goblin strikes for 20 damage! Update `health` by reassigning it — subtract 20 from its current value.',
      starterCode: 'let health = 50;\n\n// Ouch. Reassign health below\n',
      checks: [{ kind: 'expr', label: 'health is 30 after the hit', expr: 'health', expected: 30 }],
      hints: [
        'Reassignment uses no keyword: health = ...',
        'Use the old value to compute the new one: health = health - 20;',
      ],
      solution: 'let health = 50;\n\nhealth = health - 20;',
      xp: 20,
    },
    {
      format: 'mcq',
      id: 'var-5',
      title: 'Breaking an Oath',
      prompt: 'What happens when this code runs?',
      code: 'const gold = 5;\ngold = 6;',
      options: [
        'It throws a TypeError — constants cannot be reassigned',
        'gold becomes 6',
        'gold stays 5 and the second line is skipped',
        'It prints a warning but continues',
      ],
      correctIndex: 0,
      explanation:
        'Reassigning a `const` is a hard error: "Assignment to constant variable." If a value must change, declare it with `let`.',
      xp: 10,
    },
    {
      format: 'code',
      id: 'var-6',
      title: 'The Quest Ledger',
      prompt: 'Open your ledger. Create a constant `questName` (any string) and a changeable variable `questProgress` starting at `0`.',
      starterCode: '// One const, one let\n',
      checks: [
        { kind: 'expr', label: 'questName is a string', expr: 'typeof questName', expected: 'string' },
        { kind: 'expr', label: 'questProgress starts at 0', expr: 'questProgress', expected: 0 },
      ],
      hints: ['Two declarations, two lines.', 'questProgress will change later, so declare it with let.'],
      solution: 'const questName = "The Sunken Crypt";\nlet questProgress = 0;',
      xp: 20,
    },
  ],
}
