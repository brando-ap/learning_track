import type { Skill } from '../domain/types'

export const destructuring: Skill = {
  id: 'destructuring',
  title: 'The Unbinding Circle',
  epithet: 'Open the chest; let the treasures name themselves.',
  concept: 'Destructuring objects and arrays, and the spread of many into one.',
  prerequisites: ['closures'],
  position: [30, 25],
  lesson: [
    {
      kind: 'prose',
      body: 'Pulling values out of objects one line at a time grows tiresome. Destructuring unbinds them all at once: braces on the LEFT of `=` pull out properties by name, and brackets on the left pull array items out by position.',
    },
    {
      kind: 'code',
      caption: 'One line, two treasures — the names must match the keys:',
      code: 'const hero = { name: "Ada", health: 100 };\nconst { name, health } = hero;\n\nconsole.log(name);\nconsole.log(health);',
      output: ['Ada', '100'],
    },
    {
      kind: 'code',
      caption: 'Arrays unbind by position, not name:',
      code: 'const pair = ["sun", "moon"];\nconst [day, night] = pair;\n\nconsole.log(day);\nconsole.log(night);',
      output: ['sun', 'moon'],
    },
    {
      kind: 'prose',
      body: 'The reverse rite is the spread: `...` pours a whole array or object out into a new one. It is the honest way to copy — and to extend a copy — without ever touching the original.',
    },
    {
      kind: 'code',
      code: 'const base = ["sword", "rope"];\nconst packed = [...base, "bread"];\n\nconsole.log(packed);\nconsole.log(base);',
      output: ['["sword","rope","bread"]', '["sword","rope"]'],
    },
    {
      kind: 'code',
      caption: 'Spread an object, then override — the later key wins:',
      code: 'const hero = { name: "Ada", health: 70 };\nconst healed = { ...hero, health: 100 };\n\nconsole.log(healed.health);\nconsole.log(hero.health);',
      output: ['100', '70'],
    },
    {
      kind: 'tryit',
      code: 'const quest = { title: "The Sunken Crypt", reward: 300 };\nconst { title, reward } = quest;\nconsole.log(`${title} pays ${reward} gold`);\n\nconst more = { ...quest, reward: 500 };\nconsole.log(more.reward);\n',
    },
  ],
  exercises: [
    {
      format: 'code',
      id: 'des-1',
      title: 'Open the Chest',
      prompt: 'Unbind `name` and `level` from the `champion` object in a single destructuring line.',
      starterCode: 'const champion = { name: "Vex", level: 9, guild: "Dawn" };\n\n// const { ... } = champion;\n',
      checks: [
        { kind: 'expr', label: 'name is unbound', expr: 'name', expected: 'Vex' },
        { kind: 'expr', label: 'level is unbound', expr: 'level', expected: 9 },
      ],
      hints: ['Braces on the left of =, names matching the keys.', 'const { name, level } = champion;'],
      solution: 'const champion = { name: "Vex", level: 9, guild: "Dawn" };\n\nconst { name, level } = champion;',
      xp: 25,
    },
    {
      format: 'mcq',
      id: 'des-2',
      title: 'By Position, Not By Name',
      prompt: 'What is `second`?',
      code: 'const runes = ["ansuz", "berkano", "dagaz"];\nconst [first, second] = runes;',
      options: ['"berkano"', '"ansuz"', '"dagaz"', 'undefined'],
      correctIndex: 0,
      explanation:
        'Array destructuring matches by position: first takes index 0, second takes index 1. The third rune simply is not taken.',
      xp: 10,
    },
    {
      format: 'code',
      id: 'des-3',
      title: 'Copy, Never Wound',
      prompt:
        'Write `packWith(bag, item)` — return a NEW array of the bag plus the item at the end, using spread. The original bag must be untouched; the trial checks.',
      starterCode: '// function packWith(bag, item) { ... }\n',
      checks: [
        {
          kind: 'expr',
          label: 'adds bread to the pack',
          expr: 'packWith(["rope"], "bread")',
          expected: ['rope', 'bread'],
        },
        {
          kind: 'expr',
          label: 'the original bag is unharmed',
          expr: '(function () { const bag = ["rope"]; packWith(bag, "bread"); return bag.length; })()',
          expected: 1,
        },
        {
          kind: 'expr',
          label: 'truly uses the spread',
          expr: 'packWith.toString().includes("...")',
          expected: true,
        },
      ],
      hints: ['Pour the old bag into a new one: [...bag, item]'],
      solution: 'function packWith(bag, item) {\n  return [...bag, item];\n}',
      xp: 25,
    },
    {
      format: 'code',
      id: 'des-4',
      title: 'The Bloodless Healing',
      prompt:
        'Write `healed(hero)` — return a NEW hero object identical to the old one but with `health` set to 100. The patient must not be operated on directly.',
      starterCode: '// function healed(hero) { ... }\n',
      checks: [
        {
          kind: 'expr',
          label: 'the copy is at full health',
          expr: 'healed({ name: "Ada", health: 40 }).health',
          expected: 100,
        },
        {
          kind: 'expr',
          label: 'the copy keeps the name',
          expr: 'healed({ name: "Ada", health: 40 }).name',
          expected: 'Ada',
        },
        {
          kind: 'expr',
          label: 'the original is untouched',
          expr: '(function () { const h = { name: "Ada", health: 40 }; healed(h); return h.health; })()',
          expected: 40,
        },
      ],
      hints: ['Spread the hero into a new object, then override: { ...hero, health: 100 }'],
      solution: 'function healed(hero) {\n  return { ...hero, health: 100 };\n}',
      xp: 25,
    },
    {
      format: 'mcq',
      id: 'des-5',
      title: 'Gather or Scatter',
      prompt: 'In a function header like `function heal(...targets)`, what do the three dots do?',
      options: [
        'Gather all the arguments into one array called targets',
        'Spread the targets array into separate arguments',
        'Mark the parameter as optional',
        'Copy the array so it cannot be mutated',
      ],
      correctIndex: 0,
      explanation:
        'Same dots, opposite directions: in a call or literal, ... scatters a collection outward; in a parameter list, it gathers loose arguments inward. This gathering form is called a rest parameter.',
      xp: 10,
    },
    {
      format: 'code',
      id: 'des-6',
      title: 'The Great Reforging',
      prompt:
        'Write `reforge(base, upgrades)` — merge two objects into a NEW one. Where both name the same key, the upgrade wins.',
      starterCode: '// function reforge(base, upgrades) { ... }\n',
      checks: [
        {
          kind: 'expr',
          label: 'upgrades override the base',
          expr: 'reforge({ blade: "iron", hilt: "oak" }, { blade: "starsteel" }).blade',
          expected: 'starsteel',
        },
        {
          kind: 'expr',
          label: 'unnamed keys survive',
          expr: 'reforge({ blade: "iron", hilt: "oak" }, { blade: "starsteel" }).hilt',
          expected: 'oak',
        },
        {
          kind: 'expr',
          label: 'the base is never melted down',
          expr: '(function () { const b = { blade: "iron" }; reforge(b, { blade: "starsteel" }); return b.blade; })()',
          expected: 'iron',
        },
      ],
      hints: ['Spread both into one object — order decides who wins ties.', '{ ...base, ...upgrades }'],
      solution: 'function reforge(base, upgrades) {\n  return { ...base, ...upgrades };\n}',
      xp: 25,
    },
  ],
}
