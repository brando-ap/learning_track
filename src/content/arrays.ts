import type { Skill } from '../domain/types'

export const arrays: Skill = {
  id: 'arrays',
  title: 'The Vault of Many',
  epithet: 'One name, a thousand treasures.',
  concept: 'Storing many values in order and working with them.',
  prerequisites: ['functions'],
  position: [14, -2],
  lesson: [
    {
      kind: 'prose',
      body: 'An array is many values kept in order under one name — square brackets, commas between. Each item sits in a numbered slot, and the vault counts from 0, not 1. `.length` tells you how many items are inside; the last slot is therefore `length - 1`.',
    },
    {
      kind: 'viz',
      viz: {
        type: 'indexed-cells',
        label: 'The vault shelves',
        expr: 'loot',
        items: ['gem', 'key', 'map'],
      },
    },
    {
      kind: 'prose',
      body: '`.push(...)` adds to the end and the array grows. Note something that puzzles many apprentices: this works on a `const` array. The `const` oath protects the BINDING — the name pointing at that array — not the contents. You cannot swap the whole chest, but you may rearrange its treasure.',
    },
    {
      kind: 'code',
      code: 'const loot = ["gem"];\nloot.push("key");\nconsole.log(loot.length);\nconsole.log(loot[1]);',
      output: ['2', 'key'],
    },
    {
      kind: 'prose',
      body: 'Arrays share some magic with strings: `.includes(...)` answers whether something is inside, and indexing with `[...]` works the same. Reading a slot that does not exist gives `undefined` — no error, just silence.',
    },
    {
      kind: 'tryit',
      code: 'const pack = ["rope", "torch"];\npack.push("bread");\nconsole.log(pack[pack.length - 1]);\nconsole.log(pack.includes("torch"));\n',
    },
  ],
  exercises: [
    {
      format: 'code',
      id: 'arr-1',
      title: 'Pack Your Bag',
      prompt: 'Create a constant `inventory` — an array holding exactly three strings of your choosing.',
      starterCode: '// const inventory = [ ... ]\n',
      checks: [
        { kind: 'expr', label: 'inventory is an array', expr: 'Array.isArray(inventory)', expected: true },
        { kind: 'expr', label: 'it holds exactly 3 items', expr: 'inventory.length', expected: 3 },
        { kind: 'expr', label: 'the items are strings', expr: 'typeof inventory[0]', expected: 'string' },
      ],
      hints: [
        'Arrays use square brackets, items separated by commas.',
        'Each item is a quoted string: ["sword", "rope", "bread"]',
      ],
      solution: 'const inventory = ["sword", "rope", "bread"];',
      xp: 20,
    },
    {
      format: 'mcq',
      id: 'arr-2',
      title: 'The Second Shelf',
      prompt: 'What is `loot[1]`?',
      code: 'const loot = ["gem", "key", "map"];',
      options: ['"key"', '"gem"', '"map"', '1'],
      correctIndex: 0,
      explanation:
        'Indexes start at 0, so loot[0] is "gem" and loot[1] is "key". Off-by-one confusion here causes half of all beginner array bugs.',
      xp: 10,
    },
    {
      format: 'code',
      id: 'arr-3',
      title: 'Pick Up the Potion',
      prompt: 'You found a potion! Add the string `potion` to the END of `inventory` using `.push(...)`.',
      starterCode: 'const inventory = ["sword", "shield", "rope"];\n\n// push!\n',
      checks: [
        { kind: 'expr', label: 'inventory now holds 4 items', expr: 'inventory.length', expected: 4 },
        { kind: 'expr', label: 'the potion is last', expr: 'inventory[inventory.length - 1]', expected: 'potion' },
      ],
      hints: ['.push adds to the end: inventory.push(...)'],
      solution: 'const inventory = ["sword", "shield", "rope"];\n\ninventory.push("potion");',
      xp: 20,
    },
    {
      format: 'code',
      id: 'arr-4',
      title: 'First and Last',
      prompt: 'Write two functions: `firstItem(arr)` returns the first element, and `lastItem(arr)` returns the last — for an array of ANY length.',
      starterCode: '// function firstItem(arr) { ... }\n// function lastItem(arr) { ... }\n',
      checks: [
        { kind: 'expr', label: 'firstItem([5, 6]) is 5', expr: 'firstItem([5, 6])', expected: 5 },
        { kind: 'expr', label: 'lastItem(["a", "b", "c"]) is "c"', expr: 'lastItem(["a", "b", "c"])', expected: 'c' },
        { kind: 'expr', label: 'lastItem([9]) is 9', expr: 'lastItem([9])', expected: 9 },
      ],
      hints: ['The first element is arr[0].', 'The last index is one less than the length: arr[arr.length - 1]'],
      solution:
        'function firstItem(arr) {\n  return arr[0];\n}\n\nfunction lastItem(arr) {\n  return arr[arr.length - 1];\n}',
      xp: 20,
    },
    {
      format: 'mcq',
      id: 'arr-5',
      title: 'A Fuller Bag',
      prompt: 'After this code runs, what is `loot.length`?',
      code: 'const loot = ["gem"];\nloot.push("key");\nloot.push("map");',
      options: ['3', '2', '1', 'It throws — loot is a const'],
      correctIndex: 0,
      explanation:
        'push grows the array to 3. And yes, this is legal with const: the binding cannot be reassigned, but the array itself can still change.',
      xp: 10,
    },
    {
      format: 'code',
      id: 'arr-6',
      title: 'Scout the Vault',
      prompt: 'Write `hasItem(arr, item)` — returns `true` if the array contains the item, `false` otherwise.',
      starterCode: '// function hasItem(arr, item) { ... }\n',
      checks: [
        { kind: 'expr', label: 'finds rope', expr: 'hasItem(["torch", "rope"], "rope")', expected: true },
        { kind: 'expr', label: 'reports a missing gem', expr: 'hasItem(["torch"], "gem")', expected: false },
      ],
      hints: ['Arrays have .includes, just like strings.'],
      solution: 'function hasItem(arr, item) {\n  return arr.includes(item);\n}',
      xp: 20,
    },
  ],
}
