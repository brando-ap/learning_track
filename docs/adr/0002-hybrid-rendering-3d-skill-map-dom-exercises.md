# Hybrid rendering: three.js Skill Map, DOM exercise screens

The product's visual identity is an RPG/fantasy world driven by three.js (via react-three-fiber): the Skill Map is a low-poly 3D world where Skills are locations and completing them visibly transforms the world. But everything text-heavy — the code editor, test results, hints, multiple-choice options — stays plain React DOM, opened as 2D screens framed by the fiction. Text rendered inside a WebGL scene is blurry, unselectable, and inaccessible; 3D goes where it shines, DOM goes where text lives.

## Considered Options

- **Fully in-world app** (editor panels floating in the 3D scene) — maximum immersion, rejected for readability, accessibility, and build cost.
- **DOM-only with 3D celebration moments** — cheapest, rejected because 3D is meant to be the main visual driver, not garnish.
