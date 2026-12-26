# Contributing to Chemistry Atlas

Start with a [question](https://github.com/dmoliveira/chemistry-atlas/discussions/categories/q-a), [project](https://github.com/dmoliveira/chemistry-atlas/discussions/categories/show-and-tell), [idea](https://github.com/dmoliveira/chemistry-atlas/discussions/categories/ideas) or [specific correction](https://github.com/dmoliveira/chemistry-atlas/issues/new?template=correction.yml). Read the [community guidelines](CODE_OF_CONDUCT.md).

## Run the course locally

Use Node.js 24 or 26, npm and a maintained version of Python 3. Python runs the project notebook checks. Browser visitors need only JavaScript.

```sh
npm ci
npx playwright install chromium
npm run dev
```

## Where to make a change

| Change | Start here | What to check |
| --- | --- | --- |
| Lesson | `src/content/<chapter>.ts`, `schema.ts` and `glossary.ts` | Worked arithmetic, two independent questions, recall card, engineering connection and linked model |
| Reading | `src/content/chapters.ts` and [source notes](docs/sources.md) | Stable public URL, edition, section and original wording |
| Model | `src/labs/` and `src/content/labs.ts` | Pure equations, units, a known case, limits, keyboard access and small screens |
| Project | `src/content/projects.ts` and `scripts/notebooks.ts` | Synthetic dataset, four tasks, independent numerical check and extension |
| Media | `src/content/films.ts`, `public/films/` and `scripts/films.mjs` | Use original media with English captions. Check transcript timing and audio-only playback. |
| Practice | `src/study/calculations.ts`, `src/study/drills.ts` | Independent reference cases, unique prompts, printable answers and versioned shared links |
| Narration | `src/content/inWords.ts`, `src/study/speech.ts` | Correct spoken units, powers and charges, a readable fallback and no private data |
| Study records | `src/study/records.ts` | Preserve old identifiers and existing notes. Test valid and invalid backups. |

Use one small branch per learning objective. Explain the assumptions in the text and cite a primary reference or a reliable textbook. Make diagrams readable without colour alone. Keep learning activities virtual, and leave real laboratory protocols out of the course. Please do not add tracking code or send student input to a remote service.

## Verify a change

```sh
npm run notebooks
npm run check
npm run test:browser
```

The [validation guide](docs/validation.md) covers cross-browser checks, release verification and a short manual review.

The first command regenerates the checked-in teaching notebooks. It is needed when a project or notebook template changes. The second runs content, mathematics, progress and notebook tests, checks TypeScript and builds the static site. Playwright starts a local production preview for the last command. Keep generated build output out of Git.

For a visual model change, run a local preview and point `ATLAS_URL` at it before running `node --import tsx scripts/previews.mjs`. Review the changed thumbnails. For a mobile interface change, check a 375-pixel screen, keyboard-only use, text zoom and reduced motion.

Keep personal paths, API keys, study backups and private images out of commits. Send a focused pull request with the checks you ran. Contributions to original course material and code use the [MIT licence](LICENSE).
