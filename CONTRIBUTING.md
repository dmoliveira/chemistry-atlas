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
| Lesson | `src/content/<chapter>.ts`, `schema.ts` and `glossary.ts` | Earlier refresher, worked arithmetic, pause before the final step, two independent questions with strategy hints, recall card and linked model |
| Full session | `src/content/sessions/<chapter>.ts`, `src/content/sessions/types.ts` and `tests/sessions.test.ts` | A unique goal, an explanation, a comparison, a lab prediction, two linked tasks and a question with a worked response |
| Explanation and problem | `src/content/tutorials/<chapter>.ts`, `src/content/tutorials/types.ts` and `tests/tutorials.test.ts` | A concrete observation, a derivation or method and a three-part problem with a hint and individual worked solutions |
| Further study | `src/content/further/<chapter>.ts`, `src/content/further/types.ts` and `tests/further.test.ts` | An application with a worked example, a changed condition, a hint, an independently checked answer and feedback |
| Semester problem | `src/content/semesters.ts` and `tests/projects.test.ts` | Connect both chapters with one calculation or decision. Use the first chapter ID as the key. |
| Reading | `src/content/chapters.ts` and [source notes](docs/sources.md) | Stable public URL, edition, section and original wording |
| Model | `src/labs/` and `src/content/labs.ts` | Pure equations, units, a known case, limits, keyboard access and small screens |
| Project | `src/content/projects.ts` and `scripts/notebooks.ts` | Synthetic dataset, four tasks, independent numerical check and extension |
| Media | `src/content/films.ts`, `public/films/` and `scripts/films.mjs` | Use original media with English captions. Check transcript timing and audio-only playback. |
| Practice | `src/study/calculations.ts`, `src/study/drills.ts` | Independent reference cases, unique prompts, printable answers and versioned shared links |
| Narration | `src/content/inWords.ts`, `src/study/speech.ts` | Correct spoken units, powers and charges, a readable fallback and no private data |
| Workshop | `src/workshops/` and `src/content/workshops.ts` | Test every setting, check that the prediction has one answer and the goal is reachable, then ask for an application in another context. |
| Checkpoint | `src/checkpoints/tasks.ts` and `src/content/checkpoints.ts` | Keep a stable skill ID, write two versions, match the refresher to the error and verify the keys separately. |
| Maths topic | `src/maths/` and `src/content/maths.ts` | Check units, keyboard controls, diagram limits and the three practice answers. Map each relevant lesson in `links.ts`. |
| Study records | `src/study/records.ts` | Preserve old identifiers and existing notes. Test valid and invalid backups. |

Use one small branch per learning objective. Explain the assumptions in the text and cite a primary reference or a reliable textbook. Make diagrams readable without colour alone. Keep learning activities virtual, and leave real laboratory protocols out of the course. Please do not add tracking code or send student input to a remote service.

### Build a session around one idea

Start with the lesson ID. Add the session to the matching chapter in `src/content/sessions/` and link it from the lesson. Keep the two quick checks focused on the core idea.

- Link a tutorial from the matching file in `src/content/tutorials/`. Use its concept section to connect the observation to the model. In the method section, show how a student would get from the rule to the result, including units and any approximation.
- Use the comparison to change one assumption or input. Show the arithmetic in the table or work one row through in the conclusion.
- Open the linked lab. Check the exact settings, the displayed quantities and what the model leaves out. Describe the observation a student can make before reading the prediction check.
- Give the first case task a numerical result. Use that result in a decision, a second calculation or a choice. Include a strategy hint and an explanation for each task. Derive every numerical key separately in `tests/sessions.test.ts`.
- Ask for a written explanation, a test or a design decision. Include a worked response that shows the reasoning. Try the case at phone width, resume halfway through and check the printed questions and spoken units.
- For the longer problem, put all the necessary data in the setup. Start with a calculation or representation, change one condition, then ask a student to defend a conclusion. Include a hint that gives a starting point and a worked solution for each part.
- Check the new problem title in search and visit `#/lesson/<id>?problem=1` directly. Try the printed sheet and listen to Method and Problem. The handout and narration give students the questions before they see a worked answer.

### Extend a lesson

Give the learner a reason to reuse an earlier idea. For example, the rate lesson starts with two samples that agree at ten seconds. The further study asks when another measurement can distinguish two models. State what you hold fixed and show how each step changes the prediction.

- Use the lesson ID as the key in the chapter’s further studies. Check the title in search, open `#/lesson/<id>?further=1` and listen to **Further study**. Check the pronunciation of new symbols in `src/study/speech.ts`.
- If you add a comparison graph, sample the curves at the same positions. Check the initial marker, the axis units and the values read by the arrow keys. Test the smallest screen with the question open.
- Check the answer from the inputs in `tests/further.test.ts`. Try a wrong answer, read the hint and retry. Verify the saved study and the link to the next one. Print the question and check that the feedback stays on screen.

### Design a practice question

1. Decide what a student should be able to explain without the worked example. Use an unfamiliar set of numbers or a different engineering situation.
2. Make each distractor reveal a specific misunderstanding. A hint should point to an operation, unit or assumption while leaving the calculation to the learner.
3. Write an explanation that another student can check on paper. Specify any model limits, rounding and acceptable tolerance. Derive the expected value independently in the tests.
4. Check the path back from a mistake. Try a hint, solve the problem, return later and try again without assistance. Verify that follow-up practice targets the intended skill.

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
