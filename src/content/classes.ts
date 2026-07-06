import type { Skill } from '../domain/types'

export const classes: Skill = {
  id: 'classes',
  title: "The Founders' Bastion",
  epithet: 'One mold, a thousand heroes.',
  concept: 'Classes: constructors, this, methods, and new.',
  prerequisites: ['async-await', 'error-handling', 'recursion'],
  position: [-15, 23],
  lesson: [
    {
      kind: 'prose',
      body: 'You have built many objects by hand. A class is the mold: it declares what every such object gets at birth (the `constructor`, which sets properties on `this`) and what every such object can do (methods). The `new` keyword casts the mold — each casting is a separate object, called an instance.',
    },
    {
      kind: 'code',
      code: 'class Hero {\n  constructor(name) {\n    this.name = name;\n    this.health = 100;\n  }\n\n  battleCry() {\n    return `${this.name} charges!`;\n  }\n}\n\nconst ada = new Hero("Ada");\nconsole.log(ada.battleCry());\nconsole.log(ada.health);',
      output: ['Ada charges!', '100'],
    },
    {
      kind: 'prose',
      body: '`this` is the instance the method was called on — call `ada.battleCry()` and `this` is ada; call it on another hero and it is that hero. Methods may read AND change the instance, which makes classes the natural home for state that evolves by its own rules.',
    },
    {
      kind: 'code',
      code: 'class Hero {\n  constructor(name) {\n    this.name = name;\n    this.health = 100;\n  }\n\n  takeDamage(n) {\n    this.health -= n;\n    return this.health;\n  }\n}\n\nconst ada = new Hero("Ada");\nada.takeDamage(30);\nconsole.log(ada.health);',
      output: ['70'],
    },
    {
      kind: 'prose',
      body: 'Everything you have learned converges here: methods are functions, instances are objects, a class can guard its constructor with a throw, hold arrays of fellow instances, and even offer async methods. (Classes can also `extends` one another to inherit — a corridor of the Bastion for another day.)',
    },
    {
      kind: 'tryit',
      code: 'class Potion {\n  constructor(name, power) {\n    this.name = name;\n    this.power = power;\n  }\n\n  sip() {\n    return `${this.name} restores ${this.power}`;\n  }\n}\n\nconst brew = new Potion("elixir", 9);\nconsole.log(brew.sip());\n',
    },
  ],
  exercises: [
    {
      format: 'code',
      id: 'cls-1',
      title: 'Cast the First Mold',
      prompt: 'Declare a class `Potion` whose constructor takes `name` and `power` and stores both on the instance.',
      starterCode: '// class Potion { ... }\n',
      checks: [
        { kind: 'expr', label: 'power is stored', expr: 'new Potion("elixir", 9).power', expected: 9 },
        { kind: 'expr', label: 'name is stored', expr: 'new Potion("elixir", 9).name', expected: 'elixir' },
      ],
      hints: ['constructor(name, power) { this.name = name; this.power = power; }'],
      solution: 'class Potion {\n  constructor(name, power) {\n    this.name = name;\n    this.power = power;\n  }\n}',
      xp: 30,
    },
    {
      format: 'mcq',
      id: 'cls-2',
      title: 'The Casting Word',
      prompt: 'What does `new Hero("Ada")` do?',
      options: [
        'Creates a fresh object, runs the constructor with this bound to it, and hands the object back',
        'Calls Hero like a normal function',
        'Copies the most recently created Hero',
        'Declares a new class named Ada',
      ],
      correctIndex: 0,
      explanation:
        'new is the mold-caster: fresh object, constructor runs with this pointing at it, instance returned. Without new, this would not be your new object at all.',
      xp: 10,
    },
    {
      format: 'code',
      id: 'cls-3',
      title: 'The Bastion Counter',
      prompt: 'Declare a class `Counter` with a count starting at 0, an `increment()` method that adds 1, and a `value()` method returning the count.',
      starterCode: '// class Counter { ... }\n',
      checks: [
        {
          kind: 'expr',
          label: 'two increments read back as 2',
          expr: '(function () { const c = new Counter(); c.increment(); c.increment(); return c.value(); })()',
          expected: 2,
        },
        {
          kind: 'expr',
          label: 'each counter stands alone',
          expr: '(function () { const a = new Counter(); a.increment(); return new Counter().value(); })()',
          expected: 0,
        },
      ],
      hints: [
        'The constructor takes no arguments: constructor() { this.count = 0; }',
        'Methods reach the instance through this: this.count += 1;',
      ],
      solution:
        'class Counter {\n  constructor() {\n    this.count = 0;\n  }\n\n  increment() {\n    this.count += 1;\n  }\n\n  value() {\n    return this.count;\n  }\n}',
      xp: 30,
    },
    {
      format: 'code',
      id: 'cls-4',
      title: 'The Merciful Healer',
      prompt: 'Declare a class `Hero` — constructor takes `name`, health starts at 100 — with a `heal(n)` method that raises health by n but NEVER above 100.',
      starterCode: '// class Hero { ... }\n',
      checks: [
        {
          kind: 'expr',
          label: 'healing is capped at 100',
          expr: '(function () { const h = new Hero("Ada"); h.health = 40; h.heal(90); return h.health; })()',
          expected: 100,
        },
        {
          kind: 'expr',
          label: 'modest healing lands in full',
          expr: '(function () { const h = new Hero("Ada"); h.health = 40; h.heal(20); return h.health; })()',
          expected: 60,
        },
      ],
      hints: ['Math.min caps a value: this.health = Math.min(100, this.health + n);'],
      solution:
        'class Hero {\n  constructor(name) {\n    this.name = name;\n    this.health = 100;\n  }\n\n  heal(n) {\n    this.health = Math.min(100, this.health + n);\n  }\n}',
      xp: 30,
    },
    {
      format: 'mcq',
      id: 'cls-5',
      title: 'One Sword, Many Hands',
      prompt: 'A class declares a method `battleCry()`. A thousand instances are cast. How many copies of that method exist?',
      options: [
        'One, shared by all instances',
        'A thousand — one per instance',
        'Two — one master and one backup',
        'None until the method is first called',
      ],
      correctIndex: 0,
      explanation:
        'Methods live once, on the mold itself (its prototype); every instance borrows the same one, with this deciding whose data it touches. That is why classes stay cheap no matter how many you cast.',
      xp: 10,
    },
    {
      format: 'code',
      id: 'cls-6',
      title: 'The Bastion Stands',
      prompt:
        'GRAND FINALE. Declare a class `Guild`: members start empty; `recruit(hero)` throws an Error `a hero needs a name` if the hero has no name, else adds them; `strongest()` returns the name of the member with the highest power; async `muster()` returns a promise of all member names joined by `, `.',
      starterCode:
        '// class Guild {\n//   constructor() { this.members = []; }\n//   recruit(hero) { ... }\n//   strongest() { ... }\n//   async muster() { ... }\n// }\n',
      checks: [
        {
          kind: 'expr',
          label: 'recruits join the rolls',
          expr: '(function () { const g = new Guild(); g.recruit({ name: "Ada", power: 9 }); return g.members.length; })()',
          expected: 1,
        },
        {
          kind: 'expr',
          label: 'the nameless are refused, with the right words',
          expr: '(function () { const g = new Guild(); try { g.recruit({ power: 5 }); return "no throw"; } catch (err) { return err.message; } })()',
          expected: 'a hero needs a name',
        },
        {
          kind: 'expr',
          label: 'the mightiest is named',
          expr: '(function () { const g = new Guild(); g.recruit({ name: "Ada", power: 9 }); g.recruit({ name: "Brynn", power: 12 }); return g.strongest(); })()',
          expected: 'Brynn',
        },
        {
          kind: 'expr',
          label: 'the muster call answers as a promise',
          expr: '(function () { const g = new Guild(); g.recruit({ name: "Ada", power: 9 }); g.recruit({ name: "Cole", power: 7 }); return g.muster(); })()',
          expected: 'Ada, Cole',
        },
      ],
      hints: [
        'recruit guards first (throw), then this.members.push(hero).',
        'strongest is best-so-far over this.members — or a reduce, if the Assembly taught you well.',
        'muster: an async method may simply return this.members.map((m) => m.name).join(", ") — async wraps it in a promise for you.',
      ],
      solution:
        'class Guild {\n  constructor() {\n    this.members = [];\n  }\n\n  recruit(hero) {\n    if (hero.name === undefined) {\n      throw new Error("a hero needs a name");\n    }\n    this.members.push(hero);\n  }\n\n  strongest() {\n    let champion = this.members[0];\n    for (const member of this.members) {\n      if (member.power > champion.power) {\n        champion = member;\n      }\n    }\n    return champion.name;\n  }\n\n  async muster() {\n    return this.members.map((m) => m.name).join(", ");\n  }\n}',
      xp: 40,
    },
  ],
}
