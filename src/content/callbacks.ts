import type { Skill } from '../domain/types'

export const callbacks: Skill = {
  id: 'callbacks',
  title: 'The Beacon Row',
  epithet: 'Leave word for the watchmen; they will call when it is time.',
  concept: 'Callbacks: handing over functions to be called later, and the timer queue.',
  prerequisites: ['higher-order'],
  position: [10, 17],
  lesson: [
    {
      kind: 'prose',
      body: 'A callback is a function you hand to someone else to call at the right moment — the beacon you leave with the watchmen. You have already written them: every arrow you passed in the Order of Second Sigils was a callback. The pattern deserves its own name because it is how JavaScript handles time, events, and everything that happens later.',
    },
    {
      kind: 'code',
      caption: 'The caller decides WHEN; your callback decides WHAT:',
      code: 'function repeat(times, action) {\n  for (let i = 1; i <= times; i++) {\n    action(i);\n  }\n}\n\nrepeat(3, (i) => console.log(`beacon ${i} lit`));',
      output: ['beacon 1 lit', 'beacon 2 lit', 'beacon 3 lit'],
    },
    {
      kind: 'prose',
      body: 'The realm also has true timers: `setTimeout(fn, ms)` asks for your callback to run after a delay. And here is the law every JavaScript traveler must learn: the current code always runs to the END first. A timed callback — even at zero delay — waits its turn in the queue.',
    },
    {
      kind: 'code',
      caption: 'Read the order of the output carefully — this is the famous lesson:',
      code: 'console.log("first");\n\nsetTimeout(() => console.log("third"), 0);\n\nconsole.log("second");',
      output: ['first', 'second', 'third'],
    },
    {
      kind: 'prose',
      body: 'Zero milliseconds did not mean "now" — it meant "as soon as the current work is finished." This single fact explains most of the confusion beginners meet with asynchronous code, and it is the doorway to the Oathbound Court ahead.',
    },
    {
      kind: 'tryit',
      caption: 'Keep delays at 0 here — the sandbox snapshots the console right after the queue flushes, so long timers finish after the curtain falls:',
      code: 'setTimeout(() => console.log("the beacon answers"), 0);\nconsole.log("the message is sent");\n',
    },
  ],
  exercises: [
    {
      format: 'code',
      id: 'cb-1',
      title: 'Sound the Horn Twice',
      prompt: 'Write `callTwice(fn)` — it simply calls the given function two times.',
      starterCode: '// const callTwice = (fn) => ...\n',
      checks: [
        {
          kind: 'expr',
          label: 'the horn sounds exactly twice',
          expr: '(function () { let n = 0; callTwice(function () { n += 1; }); return n; })()',
          expected: 2,
        },
      ],
      hints: ['Call it, then call it again: fn(); fn();', 'Braces after the arrow: (fn) => { fn(); fn(); }'],
      solution: 'const callTwice = (fn) => {\n  fn();\n  fn();\n};',
      xp: 25,
    },
    {
      format: 'code',
      id: 'cb-2',
      title: 'The Drillmaster',
      prompt: 'Write `repeat(times, action)` — call the action once per round, passing the round number, counting from 1.',
      starterCode: '// function repeat(times, action) { ... }\n',
      checks: [
        {
          kind: 'expr',
          label: 'three rounds, in order',
          expr: '(function () { const seen = []; repeat(3, function (i) { seen.push(i); }); return seen; })()',
          expected: [1, 2, 3],
        },
        {
          kind: 'expr',
          label: 'zero rounds does nothing',
          expr: '(function () { const seen = []; repeat(0, function (i) { seen.push(i); }); return seen; })()',
          expected: [],
        },
      ],
      hints: ['A for loop from 1 up to and including times.', 'Inside the loop, call the callback with the counter: action(i);'],
      solution: 'function repeat(times, action) {\n  for (let i = 1; i <= times; i++) {\n    action(i);\n  }\n}',
      xp: 25,
    },
    {
      format: 'mcq',
      id: 'cb-3',
      title: 'The Order of Flames',
      prompt: 'In what order does this print?',
      code: 'console.log("A");\nsetTimeout(() => console.log("B"), 0);\nconsole.log("C");',
      options: ['A, C, B', 'A, B, C', 'B, A, C', 'C, A, B'],
      correctIndex: 0,
      explanation:
        'The current code runs to completion first — A, then C. Only then does the queue get its turn, and B finally prints. Zero delay means "next available moment," never "immediately."',
      xp: 10,
    },
    {
      format: 'code',
      id: 'cb-4',
      title: 'Walk the Row',
      prompt: 'Write `onEach(arr, fn)` — call the function once for every item, passing the item. (You are re-forging the vault rite from first principles.)',
      starterCode: '// function onEach(arr, fn) { ... }\n',
      checks: [
        {
          kind: 'expr',
          label: 'visits every beacon in order',
          expr: '(function () { const lit = []; onEach(["north", "south"], function (b) { lit.push(b); }); return lit; })()',
          expected: ['north', 'south'],
        },
        {
          kind: 'expr',
          label: 'an empty row is a quiet night',
          expr: '(function () { let n = 0; onEach([], function () { n += 1; }); return n; })()',
          expected: 0,
        },
      ],
      hints: ['for...of walks the array; call fn(item) inside.'],
      solution: 'function onEach(arr, fn) {\n  for (const item of arr) {\n    fn(item);\n  }\n}',
      xp: 25,
    },
    {
      format: 'code',
      id: 'cb-5',
      title: 'The Patient Watchword',
      prompt:
        'Write `after(n, fn)` — it returns a new function. The first n - 1 times the returned function is called, nothing happens; from the nth call ONWARD, every call invokes fn. (A closure counts the calls.)',
      starterCode: '// function after(n, fn) {\n//   ... a sealed call-count ...\n// }\n',
      checks: [
        {
          kind: 'expr',
          label: 'fires on the 2nd and 3rd of three calls',
          expr: '(function () { let fired = 0; const f = after(2, function () { fired += 1; }); f(); f(); f(); return fired; })()',
          expected: 2,
        },
        {
          kind: 'expr',
          label: 'after(1, fn) fires every time',
          expr: '(function () { let fired = 0; const f = after(1, function () { fired += 1; }); f(); f(); return fired; })()',
          expected: 2,
        },
      ],
      hints: [
        'Seal a counter in a closure: let calls = 0;',
        'The returned function increments calls, then checks if (calls >= n) fn();',
      ],
      solution:
        'function after(n, fn) {\n  let calls = 0;\n  return function () {\n    calls += 1;\n    if (calls >= n) {\n      fn();\n    }\n  };\n}',
      xp: 25,
    },
    {
      format: 'mcq',
      id: 'cb-6',
      title: 'Zero Is Not Now',
      prompt: 'What does `setTimeout(fn, 0)` actually promise?',
      options: [
        'fn runs after the current code finishes, at the queue’s next turn',
        'fn runs immediately, before the next line',
        'fn runs exactly 0 milliseconds later, interrupting whatever is running',
        'fn never runs',
      ],
      correctIndex: 0,
      explanation:
        'JavaScript never interrupts running code. The callback is queued, and the queue is served only when the current run completes.',
      xp: 10,
    },
  ],
}
