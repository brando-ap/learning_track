# Learning Game (working title)

A gamified tool for learning to code: real JavaScript exercises wrapped in an RPG-flavored progression game. Built and dogfooded by its own first Learner.

## Language

### Roles

**Learner**:
The person using the tool to learn coding. For v1 the Learner is the builder himself.
_Avoid_: user, player, student

### Content

**Exercise**:
The atomic unit of learning; the thing a Learner attempts and passes. Every Exercise has exactly one Format.
_Avoid_: challenge, problem, task

**Format**:
The interaction type of an Exercise. v1 has exactly two: Code and Multiple Choice. (Deferred: fill-in-the-blank, Parsons.)

**Code (Format)**:
An Exercise where the Learner writes JavaScript in an editor to make the Exercise's visible tests pass.

**Multiple Choice (Format)**:
An Exercise where the Learner picks the correct option among several; teaches code *reading*.
_Avoid_: quiz

**Set-piece**:
A Code Exercise whose check results also drive a hand-crafted live scene — the Learner's code makes something happen on screen. The first, the Ford of Three Ways, is the finale of The Crossroads.
_Avoid_: mini-game, boss fight

**Lesson**:
The Scroll of a Skill: teaching content read before its Exercises — prose, code examples whose printed outputs are machine-verified, runnable playgrounds, and interactive visualizations. Reading is tracked but never pays XP.
_Avoid_: tutorial, tip

### Structure

**Skill**:
A node on the Skill Map covering one concept (e.g. "Loops"), containing an ordered list of Exercises. It is Locked until all Prerequisites are Complete, then Unlocked; Complete once all its Exercises are Passed.
_Avoid_: lesson, unit, chapter, and especially "level" (reserved for XP)

**Prerequisite**:
A directed edge between Skills. The unlock rule is exactly "all Prerequisites Complete" — nothing else ever gates a Skill.

**Skill Map**:
The graph of all Skills and Prerequisite edges; the Learner's home screen, rendered as a 3D fantasy world. The model is a full graph; v1 content is deliberately near-linear, because Exercises in parallel branches must not assume knowledge from each other.
_Avoid_: course, curriculum, world

### Game layer

**Progression Layer**:
The meta-game wrapped around Exercises: XP, Levels, and the Daily Streak. (Deferred: badges. Ruled out permanently: hearts/lives.)

**Passed**:
The irreversible per-Learner state of an Exercise that has succeeded at least once (all tests green for Code; correct option for Multiple Choice). Passed is what feeds Skill completion.
_Avoid_: done, solved, completed

**XP**:
The honest "did it myself" measure. Awarded exactly once per Exercise at first Pass; replays pay nothing; revealing the Solution before passing forfeits the Exercise's XP forever (it still becomes Passed).
_Avoid_: points, score

**Level**:
A cosmetic threshold over lifetime XP. Levels gate nothing; only Prerequisites gate Skills. Never used to mean a map position.
_Avoid_: rank

**Daily Streak**:
Consecutive calendar days with at least one green Exercise run — first pass or replay, so practicing keeps a streak alive even though it pays no XP.

### Stuck support

**Hint**:
One of 1–3 authored nudges an Exercise ships with, revealed one at a time on request. Free — no XP cost.

**Solution**:
The authored reference implementation every Code Exercise ships with. Revealing it is the escape hatch; see XP for the cost. (Deferred: AI tutor.)

### Tooling

**Admin Mode**:
A builder's preview: every Skill becomes browsable and playable, and nothing records — no XP, Pass, Streak, or Solution forfeit. Off at the start of every session; the UI badges it so it is never mistaken for earned progress.
_Avoid_: cheat mode, god mode
