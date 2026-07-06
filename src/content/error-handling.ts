import type { Skill } from '../domain/types'

export const errorHandling: Skill = {
  id: 'error-handling',
  title: 'The Hall of Wards',
  epithet: 'Every spell can fail. The wise decide what happens next.',
  concept: 'Throwing errors, taming them with try/catch, and finally.',
  prerequisites: ['destructuring'],
  position: [20, 26],
  lesson: [
    {
      kind: 'prose',
      body: 'When code cannot honestly continue, it throws: `throw new Error("message")` stops everything on the spot and hurls the error up through every caller. Untamed, a thrown error ends the whole run. The ward against it is `try/catch`: the try block runs, and if anything inside throws, execution leaps to catch — carrying the error, whose `.message` holds the words you wrote.',
    },
    {
      kind: 'code',
      code: 'function openChest(locked) {\n  if (locked) {\n    throw new Error("the chest is warded");\n  }\n  return "gold";\n}\n\ntry {\n  console.log(openChest(true));\n} catch (err) {\n  console.log("caught: " + err.message);\n}',
      output: ['caught: the chest is warded'],
    },
    {
      kind: 'prose',
      body: 'Note what did NOT print: no `gold`, and no crash. The throw abandoned openChest mid-flight, the catch received it, and life went on. A third block, `finally`, runs no matter which path was taken — the torch gets snuffed whether or not the trap sprang.',
    },
    {
      kind: 'code',
      code: 'try {\n  console.log("venturing in");\n  throw new Error("a trap!");\n} catch (err) {\n  console.log(err.message);\n} finally {\n  console.log("the torch is snuffed");\n}',
      output: ['venturing in', 'a trap!', 'the torch is snuffed'],
    },
    {
      kind: 'prose',
      body: 'The deeper craft is knowing WHO should care. Throw early inside your functions when inputs are unacceptable — that is guarding. Catch at the place that can actually do something about it — retry, substitute, apologize. Code between the two just lets the error fly past.',
    },
    {
      kind: 'tryit',
      caption: 'Unlock the chest, then lock it again; watch both roads:',
      code: 'function openChest(locked) {\n  if (locked) {\n    throw new Error("the chest is warded");\n  }\n  return "gold";\n}\n\ntry {\n  console.log(openChest(false));\n} catch (err) {\n  console.log("caught: " + err.message);\n}\n',
    },
  ],
  exercises: [
    {
      format: 'code',
      id: 'err-1',
      title: 'The Zero Ward',
      prompt: 'Write `guardedDivide(a, b)` — return a / b, but if b is 0, throw an Error with exactly the message `cannot divide by zero`.',
      starterCode: '// function guardedDivide(a, b) { ... }\n',
      checks: [
        { kind: 'expr', label: 'honest division still works', expr: 'guardedDivide(10, 2)', expected: 5 },
        {
          kind: 'expr',
          label: 'dividing by zero throws the right words',
          expr: '(function () { try { guardedDivide(1, 0); return "no throw"; } catch (err) { return err.message; } })()',
          expected: 'cannot divide by zero',
        },
      ],
      hints: [
        'Guard first: if (b === 0) { throw new Error("cannot divide by zero"); }',
        'The message must match exactly — the ward is precise.',
      ],
      solution:
        'function guardedDivide(a, b) {\n  if (b === 0) {\n    throw new Error("cannot divide by zero");\n  }\n  return a / b;\n}',
      xp: 25,
    },
    {
      format: 'mcq',
      id: 'err-2',
      title: 'The Untamed Spell',
      prompt: 'What happens when a thrown error is never caught?',
      options: [
        'It stops the program — nothing after it runs',
        'It prints a warning and execution continues',
        'It returns undefined from the function',
        'Nothing, unless you are in strict mode',
      ],
      correctIndex: 0,
      explanation:
        'A throw climbs through every caller looking for a catch. Finding none, it ends the run — which is exactly why the Hall of Wards exists.',
      xp: 10,
    },
    {
      format: 'code',
      id: 'err-3',
      title: 'The Cautious Cast',
      prompt: 'Write `attempt(fn)` — call the function and return its result; if it throws, return the string `failed` instead.',
      starterCode: '// function attempt(fn) { ... }\n',
      checks: [
        {
          kind: 'expr',
          label: 'a working spell returns its result',
          expr: 'attempt(function () { return "gold"; })',
          expected: 'gold',
        },
        {
          kind: 'expr',
          label: 'a bursting spell returns "failed"',
          expr: 'attempt(function () { throw new Error("boom"); })',
          expected: 'failed',
        },
      ],
      hints: ['try { return fn(); } catch (err) { return "failed"; }'],
      solution: 'function attempt(fn) {\n  try {\n    return fn();\n  } catch (err) {\n    return "failed";\n  }\n}',
      xp: 25,
    },
    {
      format: 'code',
      id: 'err-4',
      title: 'The Ward Inspector',
      prompt: 'Write `validateHero(hero)` — if the hero has no `name` property (it is undefined), throw an Error saying `a hero needs a name`; otherwise return the string `worthy`.',
      starterCode: '// function validateHero(hero) { ... }\n',
      checks: [
        { kind: 'expr', label: 'a named hero is worthy', expr: 'validateHero({ name: "Ada" })', expected: 'worthy' },
        {
          kind: 'expr',
          label: 'a nameless hero is refused',
          expr: '(function () { try { return validateHero({}); } catch (err) { return err.message; } })()',
          expected: 'a hero needs a name',
        },
      ],
      hints: ['A missing property reads as undefined: if (hero.name === undefined) ...'],
      solution:
        'function validateHero(hero) {\n  if (hero.name === undefined) {\n    throw new Error("a hero needs a name");\n  }\n  return "worthy";\n}',
      xp: 25,
    },
    {
      format: 'mcq',
      id: 'err-5',
      title: 'The Faithful Torchbearer',
      prompt: 'When does a `finally` block run?',
      options: [
        'Always — whether the try succeeded, threw, or the catch handled it',
        'Only when no error was thrown',
        'Only after a catch has run',
        'Only if you call it',
      ],
      correctIndex: 0,
      explanation:
        'finally is the cleanup oath: close the door, snuff the torch, release the file — success and disaster alike pass through it.',
      xp: 10,
    },
    {
      format: 'code',
      id: 'err-6',
      title: 'Chain of Custody',
      prompt: 'Write `withFallback(fn, fallback)` — return fn’s result, or the fallback VALUE if fn throws.',
      starterCode: '// function withFallback(fn, fallback) { ... }\n',
      checks: [
        {
          kind: 'expr',
          label: 'success ignores the fallback',
          expr: 'withFallback(function () { return 7; }, 0)',
          expected: 7,
        },
        {
          kind: 'expr',
          label: 'failure yields the fallback',
          expr: 'withFallback(function () { throw new Error("lost"); }, "backup plan")',
          expected: 'backup plan',
        },
      ],
      hints: ['The same ward as The Cautious Cast — but return the fallback parameter instead of a fixed string.'],
      solution:
        'function withFallback(fn, fallback) {\n  try {\n    return fn();\n  } catch (err) {\n    return fallback;\n  }\n}',
      xp: 25,
    },
  ],
}
