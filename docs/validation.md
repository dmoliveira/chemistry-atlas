# Checking Chemistry Atlas

The course runs as a static site. Use the production preview for release checks. The development server deliberately leaves offline storage disabled.

## Further study

[Review the changes to the 96 lessons](https://github.com/dmoliveira/chemistry-atlas/compare/a3f536a...1a25ffd) · [Classroom activities](teaching.md) · [Sources and data](sources.md)

All 96 lessons now include a second application. Each one works through an example, changes a condition and asks the student to make a prediction or a decision. The chapter page lists its six studies. A correct answer is saved in **My progress** and reveals a link to the next study or the chapter project.

The further studies add **20,101 words of reading** and **7,632 words of questions, hints and feedback**. Counting the main reading as described below and adding `further.paragraphs` gives 88,420 words across the course. The mean rises from about 712 to 921 words per lesson, with a range of 833 to 1,131. The counts use whitespace-separated words and exclude titles.

### Check the reasoning

The [study checks](../tests/further.test.ts) calculate the answers to 82 numerical questions independently, verify the three options for each of the 14 choices and check that all 16 chapters have a graph. Compare the worked feedback with a calculation on paper.

| Application | Check |
| --- | --- |
| [Condensation](https://dmoliveira.github.io/chemistry-atlas/#/lesson/particles?further=1) | Use the water curve to bracket 1.40 kPa between 11.5 and 12 °C. At 10 °C the saturation pressure is about 1.23 kPa. A second room at 1.20 kPa gives a different prediction for the same glass temperature. |
| [Rate laws](https://dmoliveira.github.io/chemistry-atlas/#/lesson/halflife?further=1) | Both models give 0.5 at ten seconds. At twenty seconds the probe shows 0.3333 and 0.25. At forty seconds the second-order model gives 0.20. |
| [Titration](https://dmoliveira.github.io/chemistry-atlas/#/lesson/titration) | The original worked example now includes the region after equivalence. When 30.0 mL of 0.100 M base has been added, 0.500 mmol of hydroxide remains in 55.0 mL. The ideal pH at 25 °C is about 11.96. |
| [Oxygen electrode](https://dmoliveira.github.io/chemistry-atlas/#/lesson/nernst?further=1) | At fixed oxygen activity, increasing pH from five to seven changes the equilibrium potential by −118.32 mV. Check the sign by comparing the two graph readings. |
| [Grid refinement](https://dmoliveira.github.io/chemistry-atlas/#/lesson/eigen?further=1) | Use 16 and 32 intervals. The extrapolation (4 × 9.8617 − 9.8379) / 3 gives about 9.8696, close to π². |
| [Prediction intervals](https://dmoliveira.github.io/chemistry-atlas/#/lesson/domain?further=1) | For nine calibration errors, the 80% and 90% targets select the eighth and ninth values. The intervals around 40 °C are 34–46 °C and 31–49 °C. |

### Browser and offline checks

On Apple silicon with macOS 26.4.1, Node.js 26.15.1, npm 11.21.3, Python 3.9.6 and Playwright 1.66.1, `npm run check` passed 86 checks, TypeScript and the production build. The following command passed all 12 targeted Chromium tests.

```sh
npm run test:browser -- e2e/further.spec.ts e2e/performance.spec.ts e2e/narration.spec.ts e2e/lesson-lab.spec.ts e2e/labs.spec.ts --workers=1 --trace off --timeout=120000 --retries=0
```

The [reader tests](../e2e/further.spec.ts) cover hints, retries, keyboard navigation, comparison values, saved progress and printing. A separate mobile pass opened every further study, checked the paragraphs, probed each graph, answered the question and compared its feedback and saved result with the lesson data. All 96 passed in Chromium at 320 pixels, Firefox at 390 and WebKit at 360. Each pass found no horizontal overflow.

Run `node scripts/measure-edition.mjs /path/to/previous/dist --verify-upgrade` with the build from `a3f536a` as the previous edition. The compressed entry script grew from 113,258 to 115,232 bytes. The new offline course contains 155 files. Chromium reused 102 files and requested exactly 53 changed or new files, totalling 1,935,796 bytes before compression. With the server blocked, the saved note and the maths, checkpoint, workshop, lesson and 3D model pages opened correctly.

## Full lessons and semester problems

[Review the changes to all 96 lessons](https://github.com/dmoliveira/chemistry-atlas/compare/058c165...70c32bb) · [Teaching guide](teaching.md) · [Reading and data](sources.md)

Every lesson now connects an observation to the underlying model, works through a method and ends its practice sequence with a problem. Each problem has three linked questions, a hint and solutions that open individually. The [four-year plan](https://dmoliveira.github.io/chemistry-atlas/#/paths/four-years) adds eight problems that span pairs of chapters.

The average main reading grew from 356 to 711 words per lesson. Count whitespace-separated words in the `idea`, `worked`, `connection` and `session.explanation` fields, plus `tutorial.concept.paragraphs` and `tutorial.method.paragraphs` in the new edition. The shortest main reading has 639 words and the longest has 878. The additional problems average 240 words including questions, hints and worked solutions. The comparison, lab, two quick checks and case study are separate.

### Check the reasoning

| Lesson | Independent check |
| --- | --- |
| [Water in a sealed chamber](https://dmoliveira.github.io/chemistry-atlas/#/lesson/particles?problem=1) | The 180 initial molecules end up as 90 on the tray, 55 in the air and 35 on the lid. Compare the two transfer histories that give those same totals. |
| [Buffer design](https://dmoliveira.github.io/chemistry-atlas/#/lesson/buffer?problem=1) | With 3 mmol added, the threshold is about 9.0286 mmol of each partner. Test 9.02 and 9.03 before rounding the pH. |
| [Detector response](https://dmoliveira.github.io/chemistry-atlas/#/lesson/bands?problem=1) | The two detectors collect 4,200 and 5,000 pairs. Change the fraction of 800 nm light to 5/7 and check that the expected counts agree. |
| [A finite grid](https://dmoliveira.github.io/chemistry-atlas/#/lesson/eigen?problem=1) | For N interior samples, calculate 4(N + 1)² sin²(π / (2(N + 1))). Subtract from π² to recover errors of about 0.4970, 0.1262 and 0.0317 at N = 3, 7 and 15. |
| [A reversible step](https://dmoliveira.github.io/chemistry-atlas/#/lesson/verlet?problem=1) | Use the exact position cos(0.5). The numerical position is low by about 0.00258 even though reversing the step recovers the initial state. |

The review included 60 independently recalculated values across the 16 chapters and 39 across the eight semester problems. For example, the fourth semester’s alarm crosses pH 4.50 at about 30.24 seconds. Solving the time-dependent ratio directly gives the same result as first finding how much acid the buffer can absorb.

### Browser and offline checks

On macOS 26.4.1 with Apple silicon, Node.js 26.15.1, npm 11.21.3 and Python 3.9.6, all 80 project checks passed. TypeScript and the production build passed. Regenerating the 16 notebooks produced identical files. Playwright 1.66.1 passed all 62 Chromium tests on the first run. The narration tests use a simulated voice.

The [lesson test](../e2e/sessions.spec.ts) visits all 96 lessons at 320 pixels, checks the method and problem headings, opens the third solution and completes both tasks in the case. It also checks keyboard access, saved notes and printing the problem without the answers. The [plan test](../e2e/plans.spec.ts) opens all eight semester problems and their 24 worked solutions.

```sh
npm run check
npm run test:browser -- --browser=all --workers=2 --trace off --timeout=120000 --retries=0
node scripts/measure-edition.mjs ../previous-build/dist --verify-upgrade
```

For the upgrade check, use a separate copy of the previous production build at commit `058c165`. Chromium reused 103 files from edition `bf94ef5a0b658e4f` and requested 50 files totalling 1,691,676 bytes. Edition `c4bbf6b3fd777ec8` contains 153 offline files totalling 4,469,037 bytes. With the server blocked, the browser recovered an existing note, opened the matrix lesson and displayed a maths diagram, a checkpoint, a workshop and the molecule lab.

## Expanded lessons

[Review the lesson changes since v1.1.0](https://github.com/dmoliveira/chemistry-atlas/compare/v1.1.0...f587bf0) · [Earlier release notes](learning-review.md)

Each lesson now includes an explanation, a worked comparison, a lab prediction and a case with two tasks and a written response. The [session checks](../tests/sessions.test.ts) independently calculate all 179 numerical answers. The other 13 tasks use multiple choice. Each of the 96 cases includes a worked response for students to compare with their own reasoning.

The average length of the explanation, original worked example and engineering application rose from 168 to 356 words. This counts whitespace-separated words in the lesson’s `idea`, `worked` and `connection` fields and the new `session.explanation`. Tables, lab instructions, exercises and feedback are additional.

| Try a lesson | What to look for |
| --- | --- |
| [Matter and measurement](https://dmoliveira.github.io/chemistry-atlas/#/lesson/particles) | Follow the same molecules through two different system boundaries. Answer the first case task, reload and resume it from My progress. |
| [Acid–base titration](https://dmoliveira.github.io/chemistry-atlas/#/lesson/titration) | Predict the equivalence volume, then inspect each side of the crossing. Use the case to estimate the error in a reported concentration. |
| [Infrared absorption](https://dmoliveira.github.io/chemistry-atlas/#/lesson/vibration) | Compare reduced masses and calculate a shift for carbon-13. Explain why both atoms move. |
| [Diffusion on a grid](https://dmoliveira.github.io/chemistry-atlas/#/lesson/diffusion-grid) | Set the diffusion number to 0.60 and take one step. The sum stays at one while the minimum drops to −0.20. |
| [Prediction coverage](https://dmoliveira.github.io/chemistry-atlas/#/lesson/domain) | Compare two policies. Calculate the average error when predictions are forced on all 200 requests. |

### Lesson checks and offline update

On macOS 26.4.1 with Apple silicon, Node.js 26.15.1, npm 11.21.3 and Python 3.9.6, `npm run check` passed 78 course checks, TypeScript and the production build. All 60 browser tests passed in each of Chromium, Firefox and WebKit with Playwright 1.66.1, for 180 runs with no retries. The [case test](../e2e/sessions.spec.ts) solves both tasks in every lesson at 320 pixels, checks the explanations and opens the worked response. It also checks resuming a case, writing a note and printing an unanswered case sheet.

```sh
npm run check
npm run test:browser -- --browser=all --workers=2 --trace off --timeout=120000 --retries=0
node scripts/measure-edition.mjs ../previous-build/dist --verify-upgrade
```

For the third command, use a separate copy of the built v1.1.0 site. The new edition `bf94ef5a0b658e4f` contains 151 offline files totalling 4,083,553 bytes. The compressed entry script is 111,644 bytes. The [loading test](../e2e/performance.spec.ts) checks that opening a lesson loads only its chapter and that searching for a case defers downloading the full lesson until the student opens it.

The Chromium upgrade reused 103 of the 151 files and fetched 1,307,762 bytes. With the server blocked, it recovered an earlier note and opened a maths diagram, checkpoint, workshop, quantum lesson and 3D lab. The eight optional media files account for another 13,798,673 bytes.

The first edition results below describe the earlier build.

## Review the first edition by topic

The table groups the 48 commits that built and verified the first edition by subject. Each link opens one diff. Run the latest main branch to see how the pieces work together. The [full history](https://github.com/dmoliveira/chemistry-atlas/commits/main/) also includes the review guide and later changes.

| Area | Commits | Try it |
| --- | --- | --- |
| Course design | [Setup and support](https://github.com/dmoliveira/chemistry-atlas/commit/782f0e6e9e5539d66e03fa8621b646ce09541713) · [Chapter plates and data](https://github.com/dmoliveira/chemistry-atlas/commit/a301e4e48335307de091f0e1b910989830bd8fce) · [Reader and search](https://github.com/dmoliveira/chemistry-atlas/commit/1949419b7e5674c6f133c6741482c0c0d2c78d7e) · [Covers and shortcuts](https://github.com/dmoliveira/chemistry-atlas/commit/0bb5d2c255822aee2dc952a78eebf84a1e114300) | Search for silicon, open a lesson and compare its chapter illustration with the cover. |
| Chemistry lessons | [First 24 lessons](https://github.com/dmoliveira/chemistry-atlas/commit/f458539e4591575e3f78bea195057fe2f65caa1f) · [Core](https://github.com/dmoliveira/chemistry-atlas/commit/4d4dd9d3da5f4b388855cbb9a0f521937e3b57aa) · [Applied](https://github.com/dmoliveira/chemistry-atlas/commit/aff0cad80dbf98853052d378676972f1c25f96b6) · [Advanced](https://github.com/dmoliveira/chemistry-atlas/commit/1b2ae4e0c6d5b1db111631a5c58fa0fc9970748d) · [Rules in words](https://github.com/dmoliveira/chemistry-atlas/commit/af7369fb77c8bfed75594f6cdeafb020bf53a8ae) | Calculate an answer on paper and compare the rule with the worked example. |
| Elements and reference | [Periodic table](https://github.com/dmoliveira/chemistry-atlas/commit/cb0769b58cdf321f8624e1b5815472cbbdfb53b5) · [Small screens](https://github.com/dmoliveira/chemistry-atlas/commit/71f33a7d6d05ad198de5c028f5188bf855965c53) · [Glossary and sources](https://github.com/dmoliveira/chemistry-atlas/commit/1def17b7893dd307bc0b2199c46aa26c78b80797) | Use arrow keys to reach the end of a period. Compare two elements and find the source of their atomic weights. |
| Study tools | [Study records](https://github.com/dmoliveira/chemistry-atlas/commit/d5ad6c4329804f4bbf8c635e66320680ea3560b6) · [Progress and recall](https://github.com/dmoliveira/chemistry-atlas/commit/9d5c879deff42f2071988e1d87121b8b072bdd75) · [Following a plan](https://github.com/dmoliveira/chemistry-atlas/commit/d0a908745423747119aa54a2eae20ddcd4e42ea9) · [Worksheets](https://github.com/dmoliveira/chemistry-atlas/commit/ee0eccf690e3ba91ed38090d485cbfdf5429397a) | Finish a lesson and continue in another browser using a backup. |
| Exercises and feedback | [Question wording](https://github.com/dmoliveira/chemistry-atlas/commit/459ca8dd1c80a79b34ddcd85a2bbc3bcd4b5c40d) · [Tolerance and imports](https://github.com/dmoliveira/chemistry-atlas/commit/9d81743f8e2be6cb24ae08498e18544f52bdd891) · [Measurement worksheet](https://github.com/dmoliveira/chemistry-atlas/commit/4d0db94b4526c7b37a4297e7ce5b0f869e85e9a3) | Check a microscopic quantity with a wrong exponent. Try a set of six measurement problems. |
| Models | [Numerical models](https://github.com/dmoliveira/chemistry-atlas/commit/b04d8e6bcc39c007cfbb478776004e62f46ed065) · [Diagrams](https://github.com/dmoliveira/chemistry-atlas/commit/a7569fd6930d24780f9f82e95aed5704fe476ba9) · [Equations](https://github.com/dmoliveira/chemistry-atlas/commit/fd0ee1b8baabf9a6b6cd97a392ad080b0b2c73b1) · [Motion](https://github.com/dmoliveira/chemistry-atlas/commit/6fa0434042c025212ead8f84a2e7ba19df47d36e) · [3D](https://github.com/dmoliveira/chemistry-atlas/commit/a9a9ff7da231216a3ea853f69d5733476d401e41) | Rotate a molecule, measure an angle, change a model parameter and record the results. |
| Lab catalogue | [Lab navigation and notes](https://github.com/dmoliveira/chemistry-atlas/commit/dd1e107690496aed5e2f1ff688af7792741843c6) · [Previews and touch controls](https://github.com/dmoliveira/chemistry-atlas/commit/f9fd89b8861dae3f22babc31f6d5a9cd0d5f9db8) | Use a lab preview to choose an experiment, then record a prediction before changing the settings. |
| Learning in a lab | [Embedded labs](https://github.com/dmoliveira/chemistry-atlas/commit/03bdbaf703b2563be984aab55c5ffabb90e051af) · [Shared settings](https://github.com/dmoliveira/chemistry-atlas/commit/7f1161e042ee89a6d804c9e3e74de4fe085d7034) · [Focus](https://github.com/dmoliveira/chemistry-atlas/commit/39073f8873d6645b95db150c012703d56d748f35) | Enter an answer, visit the experiment and return without losing the answer. |
| Projects and teaching | [Notebooks](https://github.com/dmoliveira/chemistry-atlas/commit/4800fcc6937162d118f594d5e5ab9ec8f761ce6b) · [Project tasks](https://github.com/dmoliveira/chemistry-atlas/commit/15ba501e6425cf93da6bb8e6b2c35e90bc6352c5) · [Plans](https://github.com/dmoliveira/chemistry-atlas/commit/20f34b25e29d4c0e0e8b01a3ab4126281d28a3fc) · [Teacher guide](https://github.com/dmoliveira/chemistry-atlas/commit/aed8a051b88a4d26bd78780ecd4a43835136b4c4) | Reproduce the sensor project from its CSV and notebook. |
| Audio and video | [Film renderer](https://github.com/dmoliveira/chemistry-atlas/commit/89152a2713cef9046b39a938d46b999adc2fdfba) · [Player](https://github.com/dmoliveira/chemistry-atlas/commit/a858e88566cef3c86e07551e2c049eccdab368ac) · [Offline media](https://github.com/dmoliveira/chemistry-atlas/commit/7efc1edd061340fa78c022b4da8c189e8c90c42c) · [Narration](https://github.com/dmoliveira/chemistry-atlas/commit/ca7d8bb5cba4677052832ddddb6c3c937af8f99f) | Check a caption against the animation and listen to the same part of the audio track. |
| Community and README | [Community and credits](https://github.com/dmoliveira/chemistry-atlas/commit/08dad37d1935cc9e63588b651fcc622549adbf51) · [Illustrated README](https://github.com/dmoliveira/chemistry-atlas/commit/715f015581fa2a5f6b5724a5092591a2bf77511b) | Follow the lab links from the README. Draft a question and check what would be shared before posting. |
| Offline study | [Interrupted media download](https://github.com/dmoliveira/chemistry-atlas/commit/024fffba8d6eef46b4817cff21ad080fb06069d8) · [Slow connections](https://github.com/dmoliveira/chemistry-atlas/commit/ee7286e785ec33349bc6e125370ba94c58b79a68) | Open a lab while the offline copy downloads, then save the films and disconnect. |
| Student workflows | [Study and backup checks](https://github.com/dmoliveira/chemistry-atlas/commit/4d4b515f007087f76d606a27bf7981065e808e51) · [Destination inventory](https://github.com/dmoliveira/chemistry-atlas/commit/08475082c4e11f6b091a09c91051ef143516497a) | Check the progress dashboard and merge a backup into another browser profile. |
| Release checks | [Accessibility](https://github.com/dmoliveira/chemistry-atlas/commit/ef0f22562960e0cfc4af3e7135374b41b106c2a6) · [Deployment](https://github.com/dmoliveira/chemistry-atlas/commit/c055fbccf0329991189eec20223aa270698b453d) · [Navigation](https://github.com/dmoliveira/chemistry-atlas/commit/2f4c0fcc9e07b08a324075185dcbab106a206904) · [Calculations](https://github.com/dmoliveira/chemistry-atlas/commit/b3c030b099675a610775d3717ca030293b312dfc) · [Public files](https://github.com/dmoliveira/chemistry-atlas/commit/17c0cb6f8ee86f1542d3978d848dd52989752863) | Run the production checks and confirm an incorrect answer is rejected. |

## Reproduce the checks

Use Node.js 26, npm, a maintained version of Python 3 and a recent browser. The notebooks use the Python standard library. From the repository root, run the following commands.

```sh
npm ci
npx playwright install chromium firefox webkit
npm run notebooks
git diff --exit-code -- public/notebooks
npm run check
npm run test:browser -- --browser=all --workers=1 --trace off --timeout=120000 --retries=1
```

Playwright starts and closes the preview on the loopback interface at port 4187. The interrupted-download and slow-installation tests each start a separate temporary preview. For a failure, rerun just that file with a trace and the affected browser, for example `npm run test:browser -- e2e/lesson-lab.spec.ts --browser=webkit --trace on`. Inspect the trace locally before sharing it. It can contain screenshots and typed text.

The hosted [workflow](../.github/workflows/pages.yml) installs locked dependencies, regenerates notebooks, runs the checks and exercises the production bundle in Chrome on Ubuntu 24.04 with two workers. It publishes the resulting `dist/` only after the checks pass on the main branch. The [run history](https://github.com/dmoliveira/chemistry-atlas/actions/workflows/pages.yml) records the outcome for each revision.

Once the deployment completes, use the same checkout and production build to [compare the published files](../scripts/verify-pages.mjs). The script checks the landing page and offline edition first. It then compares each local file with the response from its public URL, two requests at a time. A difference or failed download makes it exit with an error. If the build differs, check the revision, the Node.js version and whether the new deployment has reached the server.

The Playwright command below checks two embedded labs, two worksheet workflows and offline playback on the published course. It uses temporary browser profiles and does not publish anything to the community. Allow time for a fresh download. The public check gives the initial cache up to three minutes and the media pack up to four minutes, the same window as the player. The tests that delay or interrupt downloads run only on local previews. For a fork, set `ATLAS_URL` to its full Pages URL with a trailing slash.

```sh
export ATLAS_URL=https://dmoliveira.github.io/chemistry-atlas/
node scripts/verify-pages.mjs
npm run test:browser -- e2e/lesson-lab.spec.ts e2e/worksheets.spec.ts e2e/offline-media.spec.ts --workers=1 --trace off
unset ATLAS_URL
```

## First edition results

The [26 December 2026 release run](https://github.com/dmoliveira/chemistry-atlas/actions/runs/51897493660) built [the release with slow-connection support](https://github.com/dmoliveira/chemistry-atlas/commit/ee7286e785ec33349bc6e125370ba94c58b79a68). Measurements apply to this revision. The build prints a new offline edition identifier whenever the published files change.

| Environment | Observed result |
| --- | --- |
| Ubuntu 24.04, Node.js 26.13.1, npm 11.20.0, Chrome | All 51 course checks and 38 browser tests passed. The notebook regeneration step produced no diff. GitHub Pages deployed the checked build. |
| macOS 26.4.1 on Apple silicon, Node.js 26.15.1, npm 11.21.3, Python 3.9.6 | All 51 course checks passed, including the 16 Python notebooks and two offline update tests. TypeScript and the production build passed. Two separate checkouts produced identical files. |
| macOS, Playwright 1.66.1 | All 38 tests passed in each of Chromium, Firefox and WebKit (114 runs, no retries needed). The speech checks used a simulated voice. |
| GitHub Pages | The home page and all 122 public files matched the local build byte for byte, totalling 17,607,908 bytes. Edition `bee495c6b9a2ce64` preloads 111 files. The eight optional audio and video files account for 13,798,673 bytes. |
| Media inspection | Each of the four H.264 films is 1280 × 720 with AAC audio. FFprobe measured 60 seconds for each film and MP3. All 36 caption cues are ordered, non-overlapping and within the running time. |
| Print preview in Chromium | Four sample sets, including a set of longer prompts, fit on one question page each on A4 and US Letter. The requested answer key started on page two. |

All five browser checks in the public example above passed. In a separate fresh Chromium profile, the published site preserved a quiz answer during a lab visit and reproduced the questions from a shared worksheet. After saving the media pack and disconnecting the browser, the test switched from a captioned film to the MP3 at the selected point, opened a previously unvisited lesson, rotated a molecule and recovered the lab note. On that connection the media transfer took about 130 seconds. The public test now allows the full four minutes the player offers, while the local test keeps its 60-second limit.

## What the checks cover

| Area | Evidence |
| --- | --- |
| Lessons | Every lesson has an example, an explanation in words, two checks, a recall card and a lab destination. [Separate calculations](../tests/lesson-answers.test.ts) check all 120 numerical lesson answers against the grader. Choice questions are checked for distinct options and one accepted answer. |
| Practice | [Reference cases](../tests/drills.test.ts) cover all 48 calculation skills. The tests enumerate 12,960 parameter combinations. These produce 4,986 distinct question texts across the 48 skills. They check that a displayed answer is accepted, inputs remain finite and the same prompt never has two different solutions. |
| Projects | Regenerate all 16 notebooks and compare against Git. Run the code cells in an isolated Python process and compare the numerical result with the project check. Recalculate the examples in the [teaching guide](teaching.md). |
| Labs | Check representative equations, model limits, conservation, spatial distances, bond angles and rotation. Exercise controls, reset and recording for all 28 labs at 375 and 1280 pixels. Replay a shared experiment in a clean profile. |
| Study records | Retry questions, complete lessons, change plans, record observations, save notes and bookmarks, practise recall and restore a backup in a second profile. Reject malformed backups. Exercise blocked storage. |
| Navigation and layout | Follow 302 destinations at a width of 390 pixels. Check one main heading, horizontal overflow and internal link targets. Check 26 representative pages at 320, 390, 768, 1024 and 1440 pixels. |
| Access | Apply automated axe rules for WCAG 2.0 and 2.1 levels A and AA. Exercise keyboard navigation, focus restoration and reduced motion. Inspect printed content for private notes and separate the worksheet answer key. |
| Offline updates | [Delay chapter image downloads](../e2e/offline-start.spec.ts) while opening a 3D model. Advance the browser clock by 65 seconds, resume the downloads, fail one request and check that media saving becomes available without a page reload. [Simulate a persistent failure](../tests/worker.test.ts) and check that the previous edition and its recordings survive. |
| Media | Seek with transcript lines, switch between film and audio, inspect captions, replay after disconnecting, verify byte ranges against all eight files, remove the offline pack and recover from a failed request. Test speech controls with a simulated voice and a missing voice. |

## Review by a person

1. Open a chapter on a small screen. Increase text size and read a rule in words. Work one example independently, including its units and sign. Compare the result with the stated model assumptions and [sources](sources.md).
2. Use the keyboard to open a lab in a lesson. Change a parameter, record a result and return to the unfinished question. Try the same task with a screen reader.
3. Listen to the spoken lesson using an installed voice. Check exponents, charges, units and pauses. For a film, compare one spoken line with its caption and the diagram. Repeat with audio only.
4. Print the [measurement worksheet](https://dmoliveira.github.io/chemistry-atlas/#/practice?v=1&set=density.421,moles.731,uncertainty.272,moles.1044,density.944,uncertainty.851) on A4 and US Letter. Confirm the six questions fit and the key begins on a separate page when selected.
5. Save the media pack, disconnect and reopen a lesson, an experiment and a film. Export a backup before clearing site data.

Automated browser checks use simulated screen sizes. Real touch input, assistive technologies, speech quality and storage limits vary by device. These tests cannot establish accessibility conformance or independent scientific peer review. For a reproducible correction, [report the lesson, inputs, observed result and expected result](https://github.com/dmoliveira/chemistry-atlas/issues/new?template=correction.yml). Keep student work and backup files private.
