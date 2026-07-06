import type { Skill } from '../domain/types'

export const strings: Skill = {
  id: 'strings',
  title: 'The Weaving Hall',
  epithet: 'Words, threaded into spells.',
  concept: 'Working with text: template literals and string methods.',
  prerequisites: ['variables'],
  position: [-8, -6],
  lesson: [
    {
      kind: 'prose',
      body: 'Strings are text: characters strung together between matching quotes. You can join them with `+`, but the finer craft is the template literal — a string wrapped in backticks (`) instead of quotes, where `${...}` stitches any value straight into the weave.',
    },
    {
      kind: 'code',
      caption: 'The template literal, the loom of this hall:',
      code: 'const hero = "Ada";\nconsole.log(`Rise, ${hero}!`);\nconsole.log("Rise, " + hero + "!");',
      output: ['Rise, Ada!', 'Rise, Ada!'],
    },
    {
      kind: 'prose',
      body: 'Every string knows things about itself. `.length` is a property — no parentheses — counting its characters. Methods like `.toUpperCase()` and `.includes("...")` are called with parentheses. And each character sits at a numbered position, counted from 0:',
    },
    {
      kind: 'viz',
      viz: {
        type: 'indexed-cells',
        label: 'The runes of a string',
        expr: '"sword"',
        items: ['s', 'w', 'o', 'r', 'd'],
      },
    },
    {
      kind: 'prose',
      body: 'One law of the hall that surprises many apprentices: strings never change. A method like `.toUpperCase()` weaves a NEW string and hands it back — the original is untouched. If you want the new one, catch it in a variable.',
    },
    {
      kind: 'code',
      code: 'const cry = "for the realm";\nconst loud = cry.toUpperCase();\nconsole.log(loud);\nconsole.log(cry);',
      output: ['FOR THE REALM', 'for the realm'],
    },
    {
      kind: 'tryit',
      code: 'const scroll = "ancient magic";\nconsole.log(scroll.length);\nconsole.log(scroll.includes("magic"));\nconsole.log(scroll[0]);\n',
    },
  ],
  exercises: [
    {
      format: 'code',
      id: 'str-1',
      title: 'The Royal Greeting',
      prompt: 'The herald must greet by name. Using a template literal (backticks and `${...}`), build `greeting` so it reads `Welcome, Rowan!`',
      starterCode: 'const name = "Rowan";\n\n// const greeting = ...\n',
      checks: [{ kind: 'expr', label: 'greeting reads "Welcome, Rowan!"', expr: 'greeting', expected: 'Welcome, Rowan!' }],
      hints: [
        'Template literals use backticks (`), not quotes.',
        'Insert a variable with ${name} inside the backticks.',
      ],
      solution: 'const name = "Rowan";\n\nconst greeting = `Welcome, ${name}!`;',
      xp: 20,
    },
    {
      format: 'mcq',
      id: 'str-2',
      title: 'Measuring Thread',
      prompt: 'Every string knows its own length. What is `"dragon".length`?',
      options: ['6', '5', '7', '"six"'],
      correctIndex: 0,
      explanation:
        '.length counts characters: d-r-a-g-o-n is 6. Note there are no parentheses — length is a property, not a method.',
      xp: 10,
    },
    {
      format: 'code',
      id: 'str-3',
      title: 'The Battle Cry',
      prompt: 'Whispers win no wars. Use `.toUpperCase()` to turn `cry` into `shout`.',
      starterCode: 'const cry = "for the realm!";\n\n// const shout = ...\n',
      checks: [{ kind: 'expr', label: 'shout is the cry, uppercased', expr: 'shout', expected: 'FOR THE REALM!' }],
      hints: ['Methods are called with a dot and parentheses: cry.toUpperCase()'],
      solution: 'const cry = "for the realm!";\n\nconst shout = cry.toUpperCase();',
      xp: 20,
    },
    {
      format: 'code',
      id: 'str-4',
      title: 'Earning a Title',
      prompt: 'Join `firstName` and `title` into `fullTitle`, with a single space between them: `Ada the Bold`.',
      starterCode: 'const firstName = "Ada";\nconst title = "the Bold";\n\n// const fullTitle = ...\n',
      checks: [{ kind: 'expr', label: 'fullTitle reads "Ada the Bold"', expr: 'fullTitle', expected: 'Ada the Bold' }],
      hints: [
        'Join strings with + — and remember the space: firstName + " " + title',
        'A template literal works too: `${firstName} ${title}`',
      ],
      solution: 'const firstName = "Ada";\nconst title = "the Bold";\n\nconst fullTitle = firstName + " " + title;',
      xp: 20,
    },
    {
      format: 'mcq',
      id: 'str-5',
      title: 'The First Rune',
      prompt: 'Strings can be indexed like a row of runes, starting at 0. What is `"sword"[0]`?',
      options: ['"s"', '"w"', '"d"', '0'],
      correctIndex: 0,
      explanation:
        'Index 0 is the first character. "sword"[1] would be "w" — counting starts at zero everywhere in JavaScript.',
      xp: 10,
    },
    {
      format: 'code',
      id: 'str-6',
      title: 'Detect Magic',
      prompt: 'Some scrolls hide power. Set `hasMagic` to whether `scroll` contains the word `magic`, using `.includes(...)`.',
      starterCode: 'const scroll = "ancient magic words";\n\n// const hasMagic = ...\n',
      checks: [{ kind: 'expr', label: 'hasMagic is true for this scroll', expr: 'hasMagic', expected: true }],
      hints: ['.includes returns true or false: scroll.includes("magic")'],
      solution: 'const scroll = "ancient magic words";\n\nconst hasMagic = scroll.includes("magic");',
      xp: 20,
    },
  ],
}
