# Chemistry Atlas v1.1.0 · From particles to simulations

**26 December 2026** · [Open the course](https://dmoliveira.github.io/chemistry-atlas/) · [See the changes](https://github.com/dmoliveira/chemistry-atlas/compare/2f44e44...a210b0d)

New to chemistry? [Follow a drop of water](https://dmoliveira.github.io/chemistry-atlas/#/lesson/particles), count its atoms and predict what happens as it evaporates. Already comfortable with the basics? [Choose a checkpoint](https://dmoliveira.github.io/chemistry-atlas/#/checkpoints) or [debug an oscillator simulation](https://dmoliveira.github.io/chemistry-atlas/#/project/simulation?debug=1). Every chapter stays open.

## What changed for students

- **Learn in steps.** All 96 lessons now pause before the last worked step. Each of the 192 exercises has a strategy hint. Missed and assisted questions return for an independent retry.
- **Find a starting point.** Five optional checkpoints cover 20 skills. A second version of each problem lets you check your understanding after revisiting a lesson.
- **Make a prediction and test it.** [16 workshops](https://dmoliveira.github.io/chemistry-atlas/#/workshops) offer 64 cases. Change one variable, inspect the diagram and apply the idea to a new problem.
- **Practise the maths in context.** Open a diagram beside the rule in 78 lessons. The [maths collection](https://dmoliveira.github.io/chemistry-atlas/#/maths) includes 16 topics and 48 problems, from fractions to derivatives and eigenvectors.
- **Debug a formula.** Each of the [16 projects](https://dmoliveira.github.io/chemistry-atlas/#/projects) includes a faulty calculation. Edit it in the browser and run three examples. Two more inputs test whether your fix generalises. The 80 cases include unit errors, wrong signs, hidden offsets and misleading averages.
- **Keep working offline.** [My progress](https://dmoliveira.github.io/chemistry-atlas/#/progress) checks the downloaded course and can restore missing files. Updates reuse unchanged files.

## Updating and known limits

No account or manual migration is needed. Older study records and backups still load. Before clearing browser data or changing devices, export a JSON backup. Formula exercises record which sets passed. Copy an expression into your notes if you want to keep it.

For offline use, wait for **Ready offline**. The films and audio are a separate optional download. If a connection drops before a needed lesson or search file is cached, the page can go blank. Reconnect and reload, then check **My progress → Offline course**. Unsubmitted answers can be lost on reload. Two exploratory checks for automatic recovery from missing scripts failed. Recovery without reloading remains unfinished.

## Review the changes by topic

| Change | Try it |
| --- | --- |
| [Lessons and retries](https://github.com/dmoliveira/chemistry-atlas/compare/2f44e44...642fc06) | Use a hint, then solve the question again without help. |
| [Workshops](https://github.com/dmoliveira/chemistry-atlas/compare/642fc06...13967a5) | Change the number of water molecules using the keyboard. |
| [Checkpoints](https://github.com/dmoliveira/chemistry-atlas/compare/13967a5...414fd25) | Revisit one skill and try its alternate problem. |
| [Focused practice and offline updates](https://github.com/dmoliveira/chemistry-atlas/compare/414fd25...d906212) | Retry one lesson and move to a fresh calculation. |
| [Maths help](https://github.com/dmoliveira/chemistry-atlas/compare/d906212...9042b85) | Change the step size in the derivative diagram. |
| [Offline access, printing and teaching](https://github.com/dmoliveira/chemistry-atlas/compare/9042b85...1e9c1db) | Print a clean lesson sheet and check offline readiness. |
| [Navigation and upgrade checks](https://github.com/dmoliveira/chemistry-atlas/compare/1e9c1db...db4a85c) | Follow a link during a reload. |
| [Formula exercises](https://github.com/dmoliveira/chemistry-atlas/compare/db4a85c...28c7f7b) | See why assuming the density of aluminium fails on another material. |
| [Search and reference pages](https://github.com/dmoliveira/chemistry-atlas/compare/28c7f7b...a210b0d) | Search for “nested trial spaces” and open the basis lesson. |

## Measurement and checks

The comparison uses fresh Chromium profiles on macOS 26.4.1, Node.js 26.15.1 and Playwright 1.66.1. The table sums the gzip sizes of JavaScript files loaded from a production preview with service workers blocked. It excludes images, styles, fonts and background downloads. Actual loading times depend on the connection and browser.

| Destination | First edition | v1.1.0 |
| --- | ---: | ---: |
| Home | 161,431 B | 106,920 B |
| First lesson | 176,564 B | 136,511 B |
| Search from home | 161,431 B | 135,896 B |
| Formula reference | 163,603 B | 118,983 B |

The home script is 33.8% smaller. The offline course grew from 3,391,458 to 3,705,613 uncompressed bytes as new activities were added. Of the 150 current files, 91 match the prior edition byte for byte. The optional media pack remains 13,798,673 bytes.

Run `npm run check` for the course tests and production build. Run `node scripts/measure-edition.mjs` for the entry and offline sizes. With an older build available, append its directory and `--verify-upgrade` to exercise the upgrade in a temporary browser profile.

All 75 course checks passed locally. The navigation fix passed 18 repeated checks and the subsequent three-engine suite passed 165 runs before the formula editors were added. The final search and formula checks passed 12 runs across Chromium, Firefox and WebKit. See the [hosted checks](https://github.com/dmoliveira/chemistry-atlas/actions/workflows/pages.yml) and [reproduction instructions](https://github.com/dmoliveira/chemistry-atlas/blob/main/docs/validation.md). Phone checks used simulated viewports. The material has not had independent scientific peer review.
