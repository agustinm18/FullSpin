# Fullspin

A daily speedrun puzzle game: six rounds on one clock, raced around a planet.
A perfect score is one full spin. Built with React and Vite.

## Run it

Needs Node 20.19+ or 22.12+.

```
npm install
npm run dev
```

Then open the address it prints.

| Command | What it makes |
| --- | --- |
| `npm run build` | A normal site in `dist/`, ready to host |
| `npm run schedule` | A check of the puzzle data, and the upcoming calendar |
| `npm run check` | The same, plus checks of the matching sets and crosswords |
| `npm run build:single` | One self-contained HTML file in `dist-single/` |

## Where things are

| File | What it holds |
| --- | --- |
| `src/data/questions.js` | The question queue, accepted answers and aliases |
| `src/data/batches/` | Later question batches, used by `questions.js` |
| `src/data/drafts/` | Question batches waiting for approval, never used by the game |
| `src/lib/answers.js` | How a typed answer is matched |
| `src/data/groups.js` | The matching sets: live ones, then drafts |
| `src/data/crosswords.js` | The crosswords: live ones, then drafts |
| `src/lib/crossword.js` | Crossword directions and numbering |
| `src/lib/daily.js` | Which puzzles belong to which day, and when the day changes |
| `src/lib/makeDots.js` | Each day's dots, made from the date |
| `src/lib/scoring.js` | Points, penalties and time formatting |
| `src/lib/game.js` | Game state and what happens after each round |
| `src/App.jsx` | Round order, Start, Skip and page layout |
| `src/rounds/` | One component per mini-game |
| `src/components/Logo.jsx` | The title, with the turning Earth as its S |
| `src/components/` | Start page, clock, answer box and results |
| `src/scene/shader.js` | The sky, planet, clouds and aurora (WebGL) |
| `src/scene/sprites.js` | Pixel art: runner, ship, trees, rocks |
| `src/scene/astronaut.js` | The 18 jetpack stages, their flames, and the close-up version of the runner |
| `src/scene/upgradeFx.js` | The jetpack upgrade animation |
| `src/scene/engine.js` | Camera moves, planet turning, the drop and the results lap |
| `src/scene/timing.js` | How long the drop, turns, upgrades, launch and lap take |
| `src/data/colors.js` | Colours of the three score types |
| `src/styles.css` | All page styling |

## Put it online

On Vercel, import this repository and press Deploy. The defaults are right: Vite preset, `npm run build`, output in `dist`.
There are no environment variables. Every push to `main` updates the site.

## Daily puzzles

A new set starts at midnight New York time, for everyone. Each day takes the next three
questions from the queue, the next matching set and the next crossword, and makes its own dots
from the date.
Give a question `on: "2026-12-24"` to save it for that day. When the queue runs out it starts again.

`npm run schedule` checks the answer lists and prints the next 14 days. `npm run schedule 60`
prints 60. `npm run check` also checks every matching set and crossword.

To change a puzzle, edit the files in `src/data/`. To rebalance the score, edit `src/lib/scoring.js`.
A few numbers are also written out in on-screen text in `Intro.jsx`, `App.jsx` and `Results.jsx`.

Each question has four tiers: common, rare, very rare and universal, with exactly one universal answer. An answer adds
1, 2, 3 or 6 stages to the jetpack, up to 18. The stage sets how high the final jump flies. It doesn't change the score.

The speed score loses 5 points a second. Skipping adds more seconds for the longer rounds, so it
never beats solving them.

The clock stops for the drop, the jetpack upgrades and the turns between rounds.
People who ask their device for reduced motion get the same views without the movement.
