import type { Skill } from '../domain/types'

export const objects: Skill = {
  id: 'objects',
  title: 'The Hall of Records',
  epithet: 'Everything known about a thing, kept under one seal.',
  concept: 'Grouping related data into objects with named properties.',
  prerequisites: ['loops'],
  position: [26, -3],
  lesson: [
    {
      kind: 'prose',
      body: 'An array keeps many values in order; an object keeps many values by NAME. It is a record card: curly braces around `key: value` pairs. Where an array asks "which position?", an object asks "which label?"',
    },
    {
      kind: 'viz',
      viz: {
        type: 'object-card',
        name: 'hero',
        entries: [
          { key: 'name', value: '"Ada"' },
          { key: 'health', value: '100' },
          { key: 'level', value: '3' },
        ],
      },
    },
    {
      kind: 'prose',
      body: 'Dot notation reads and writes properties: `hero.health` reads it, `hero.health = 70` overwrites it, and `hero.health -= 30` shortens the arithmetic. (Brackets with quotes, `hero["health"]`, do the same — useful when the key lives in a variable.) Like arrays, a `const` object\'s properties can still change; only the binding is sworn.',
    },
    {
      kind: 'code',
      code: 'const hero = { name: "Ada", health: 100 };\nhero.health -= 30;\nconsole.log(hero.health);',
      output: ['70'],
    },
    {
      kind: 'prose',
      body: 'Reading a property that was never written gives `undefined` — quietly, with no error. The real power move of this hall: objects inside arrays. A party is an array of hero-records, and a `for...of` loop can visit each record and read its properties. That combination is most of practical programming.',
    },
    {
      kind: 'code',
      code: 'const hero = { name: "Ada" };\nconsole.log(hero.age);',
      output: ['undefined'],
    },
    {
      kind: 'tryit',
      code: 'const monster = { name: "Wyrm", hp: 900 };\nconsole.log(`${monster.name} has ${monster.hp} HP`);\n',
    },
  ],
  exercises: [
    {
      format: 'code',
      id: 'obj-1',
      title: 'Forge a Hero',
      prompt: 'Create a constant `hero` — an object with a `name` (any string) and `health` equal to `100`.',
      starterCode: '// const hero = { ... }\n',
      checks: [
        { kind: 'expr', label: 'hero.name is a string', expr: 'typeof hero.name', expected: 'string' },
        { kind: 'expr', label: 'hero.health is 100', expr: 'hero.health', expected: 100 },
      ],
      hints: ['Objects use curly braces with key: value pairs.', '{ name: "Rowan", health: 100 }'],
      solution: 'const hero = { name: "Rowan", health: 100 };',
      xp: 20,
    },
    {
      format: 'mcq',
      id: 'obj-2',
      title: 'Reading the Records',
      prompt: 'The hero has a `level` property. Which expression reads it?',
      code: 'const hero = { name: "Ada", level: 3 };',
      options: ['hero.level', 'hero[level]', 'hero->level', 'level.hero'],
      correctIndex: 0,
      explanation:
        'Dot notation reads a property by name. hero["level"] (with quotes) also works — but hero[level] without quotes would look for a variable called level.',
      xp: 10,
    },
    {
      format: 'code',
      id: 'obj-3',
      title: 'Take the Blow',
      prompt: 'The hero takes 30 damage. Update the `health` property — subtract 30 from its current value.',
      starterCode: 'const hero = { name: "Ada", health: 100 };\n\n// hero.health = ...\n',
      checks: [{ kind: 'expr', label: 'hero.health is 70', expr: 'hero.health', expected: 70 }],
      hints: ['Properties can be reassigned: hero.health = hero.health - 30; (or -= 30)'],
      solution: 'const hero = { name: "Ada", health: 100 };\n\nhero.health = hero.health - 30;',
      xp: 20,
    },
    {
      format: 'code',
      id: 'obj-4',
      title: 'The Chronicler',
      prompt: "Write `describe(monster)` — it returns a report like `Goblin has 30 HP`, built from the monster's `name` and `health`.",
      starterCode: '// function describe(monster) { ... }\n',
      checks: [
        {
          kind: 'expr',
          label: 'describes a goblin',
          expr: 'describe({ name: "Goblin", health: 30 })',
          expected: 'Goblin has 30 HP',
        },
        {
          kind: 'expr',
          label: 'describes a wyrm',
          expr: 'describe({ name: "Wyrm", health: 900 })',
          expected: 'Wyrm has 900 HP',
        },
      ],
      hints: [
        'Reach into the object with dots: monster.name',
        'Template literal: `${monster.name} has ${monster.health} HP`',
      ],
      solution: 'function describe(monster) {\n  return `${monster.name} has ${monster.health} HP`;\n}',
      xp: 20,
    },
    {
      format: 'code',
      id: 'obj-5',
      title: 'Party Strength',
      prompt: 'Write `totalHealth(party)` — given an array of heroes, return the sum of all their `health` values. Use a loop.',
      starterCode: '// function totalHealth(party) {\n//   let total = 0;\n//   ...\n// }\n',
      checks: [
        {
          kind: 'expr',
          label: 'sums two heroes',
          expr: 'totalHealth([{ health: 10 }, { health: 20 }])',
          expected: 30,
        },
        { kind: 'expr', label: 'an empty party has 0', expr: 'totalHealth([])', expected: 0 },
      ],
      hints: ['Combine what you know: for...of over the array, += into a total.', 'Each element is an object: member.health'],
      solution:
        'function totalHealth(party) {\n  let total = 0;\n  for (const member of party) {\n    total += member.health;\n  }\n  return total;\n}',
      xp: 20,
    },
    {
      format: 'mcq',
      id: 'obj-6',
      title: 'The Missing Page',
      prompt: 'What is `hero.age`?',
      code: 'const hero = { name: "Ada" };',
      options: ['undefined', 'null', '0', 'It throws an error'],
      correctIndex: 0,
      explanation:
        'Reading a property that does not exist quietly gives undefined — no error. (Reading a property OF undefined, like hero.age.years, is what throws.)',
      xp: 10,
    },
  ],
}
