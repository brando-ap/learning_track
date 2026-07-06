import type { Skill } from '../domain/types'

export const arrayMethods: Skill = {
  id: 'array-methods',
  title: 'The Assembly of Many Hands',
  epithet: 'Why walk the shelves yourself, when the vault has servants?',
  concept: 'map, filter, and reduce — transforming arrays with functions.',
  prerequisites: ['higher-order'],
  position: [18, 13],
  lesson: [
    {
      kind: 'prose',
      body: 'You can do anything to an array with a loop. But arrays carry three servant-rites that say WHAT you mean instead of HOW: `.map(fn)` transforms every item into a new array, and `.filter(fn)` keeps only the items the function approves. Both take a function — the arrows of the Second Sigils — and both leave the original untouched.',
    },
    {
      kind: 'code',
      code: 'const nums = [1, 2, 3, 4];\n\nconsole.log(nums.map((n) => n * 2));\nconsole.log(nums.filter((n) => n % 2 === 0));\nconsole.log(nums);',
      output: ['[2,4,6,8]', '[2,4]', '[1,2,3,4]'],
    },
    {
      kind: 'prose',
      body: 'The third servant is the strangest and strongest: `.reduce(fn, start)` boils the whole array down to ONE value. Its function takes two things — the running result so far, and the current item — and returns the new running result. The second argument to reduce is where the running result begins.',
    },
    {
      kind: 'code',
      caption: 'The accumulator pattern you learned on the Endless Stair, as a single rite:',
      code: 'const prices = [5, 7, 3];\nconst total = prices.reduce((sum, p) => sum + p, 0);\nconsole.log(total);',
      output: ['15'],
    },
    {
      kind: 'prose',
      body: 'Because map and filter each return a new array, the rites chain — read left to right, like a sentence:',
    },
    {
      kind: 'code',
      code: 'const party = [\n  { name: "Ada", power: 9 },\n  { name: "Brynn", power: 12 },\n  { name: "Cole", power: 7 },\n];\n\nconst strongNames = party.filter((h) => h.power > 8).map((h) => h.name);\nconsole.log(strongNames);',
      output: ['["Ada","Brynn"]'],
    },
    {
      kind: 'tryit',
      code: 'const loot = ["gem", "rope", "gem", "map"];\n\nconsole.log(loot.filter((item) => item === "gem").length);\nconsole.log(loot.map((item) => item.toUpperCase()));\n',
    },
  ],
  exercises: [
    {
      format: 'code',
      id: 'arm-1',
      title: 'Many Hands, Doubled',
      prompt: 'Write `doubleAll(arr)` — return a new array with every number doubled. Use `.map`, not a loop; the trial checks.',
      starterCode: '// const doubleAll = (arr) => ...\n',
      checks: [
        { kind: 'expr', label: 'doubles [1, 2, 3]', expr: 'doubleAll([1, 2, 3])', expected: [2, 4, 6] },
        { kind: 'expr', label: 'an empty vault stays empty', expr: 'doubleAll([])', expected: [] },
        { kind: 'expr', label: 'truly uses .map', expr: 'doubleAll.toString().includes(".map(")', expected: true },
      ],
      hints: ['arr.map takes an arrow saying what happens to EACH item.', 'arr.map((n) => n * 2)'],
      solution: 'const doubleAll = (arr) => arr.map((n) => n * 2);',
      xp: 25,
    },
    {
      format: 'code',
      id: 'arm-2',
      title: 'The Even-Handed Servant',
      prompt: 'Write `onlyEven(arr)` — return a new array keeping only the even numbers. Use `.filter`.',
      starterCode: '// const onlyEven = (arr) => ...\n',
      checks: [
        { kind: 'expr', label: 'keeps 2 and 4', expr: 'onlyEven([1, 2, 3, 4])', expected: [2, 4] },
        { kind: 'expr', label: 'may keep nothing', expr: 'onlyEven([1, 3, 5])', expected: [] },
        { kind: 'expr', label: 'truly uses .filter', expr: 'onlyEven.toString().includes(".filter(")', expected: true },
      ],
      hints: ['The filter function returns true to keep an item.', 'Even means n % 2 === 0.'],
      solution: 'const onlyEven = (arr) => arr.filter((n) => n % 2 === 0);',
      xp: 25,
    },
    {
      format: 'mcq',
      id: 'arm-3',
      title: 'Know Your Servants',
      prompt: 'Which rite ALWAYS returns a new array with exactly as many items as the original?',
      options: ['.map(fn)', '.filter(fn)', '.reduce(fn, start)', '.push(item)'],
      correctIndex: 0,
      explanation:
        'map transforms one-for-one. filter may drop items; reduce returns a single value; push mutates and returns the new length.',
      xp: 10,
    },
    {
      format: 'code',
      id: 'arm-4',
      title: 'One Purse to Rule Them',
      prompt: 'Write `totalGold(purses)` — the sum of an array of numbers, using `.reduce` with a start value of 0.',
      starterCode: '// const totalGold = (purses) => ...\n',
      checks: [
        { kind: 'expr', label: 'sums 5, 7, 3', expr: 'totalGold([5, 7, 3])', expected: 15 },
        { kind: 'expr', label: 'no purses, no gold', expr: 'totalGold([])', expected: 0 },
        { kind: 'expr', label: 'truly uses .reduce', expr: 'totalGold.toString().includes(".reduce(")', expected: true },
      ],
      hints: [
        'reduce takes (runningResult, item) and returns the new running result.',
        'purses.reduce((sum, p) => sum + p, 0) — the 0 is where sum begins, and it is what makes [] work.',
      ],
      solution: 'const totalGold = (purses) => purses.reduce((sum, p) => sum + p, 0);',
      xp: 25,
    },
    {
      format: 'code',
      id: 'arm-5',
      title: 'The Bargain Hunter',
      prompt:
        'Write `affordableNames(items, budget)` — given items with `name` and `price`, return the NAMES of those costing `budget` or less. Chain two rites.',
      starterCode: '// const affordableNames = (items, budget) => ...\n',
      checks: [
        {
          kind: 'expr',
          label: 'finds the rope within a budget of 10',
          expr: 'affordableNames([{ name: "rope", price: 3 }, { name: "gem", price: 50 }], 10)',
          expected: ['rope'],
        },
        {
          kind: 'expr',
          label: 'an impossible budget finds nothing',
          expr: 'affordableNames([{ name: "gem", price: 50 }], 1)',
          expected: [],
        },
      ],
      hints: ['filter first (keep the cheap ones), then map (take their names).', 'items.filter((i) => i.price <= budget).map((i) => i.name)'],
      solution: 'const affordableNames = (items, budget) =>\n  items.filter((i) => i.price <= budget).map((i) => i.name);',
      xp: 25,
    },
    {
      format: 'mcq',
      id: 'arm-6',
      title: 'The Untouched Original',
      prompt: 'After this code runs, what is `nums`?',
      code: 'const nums = [1, 2, 3];\nconst big = nums.map((n) => n * 100);',
      options: ['[1, 2, 3]', '[100, 200, 300]', '[]', 'undefined'],
      correctIndex: 0,
      explanation:
        'map builds a NEW array and leaves the original alone — same law as string methods in the Weaving Hall. Only rites like push mutate.',
      xp: 10,
    },
  ],
}
