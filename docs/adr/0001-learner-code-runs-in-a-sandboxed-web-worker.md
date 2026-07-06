# Learner code runs in-browser, in a sandboxed Web Worker

The taught language is JavaScript partly *because* it lets Learner code execute entirely client-side — no code-execution backend to build, secure, or pay for. Within the browser, Learner code runs in a Web Worker (not `eval` on the main thread) so that the guaranteed-to-happen infinite loop (`while (true) {}` in a loops lesson) can be killed by terminating the worker after a timeout instead of freezing the whole app and eating unsaved work.

## Considered Options

- **Server-side runner** — real sandboxing, supports any language, but stands up a whole backend and its security surface before the core loop exists. Rejected for v1; revisit only if a non-JS language is ever added.
- **`eval` / `new Function` on the main thread** — simplest possible, but one runaway loop freezes the tab. Rejected.
- **Sandboxed iframe** — isolation without a worker, but same-thread execution has the same freeze problem unless combined with a worker anyway.
