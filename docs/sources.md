# Sources and credits

Chemistry Atlas contains original explanations, exercises, schematic drawings and software models developed with AI assistance. It is an educational resource. Numerical examples and the project datasets are synthetic or idealised unless a data source is identified. Numerical tests establish consistency for tested cases. The whole course has not been independently peer reviewed.

## Reading map

| Area | Main references and uses |
| --- | --- |
| Foundations and core | [OpenStax Chemistry 2e](https://openstax.org/details/books/chemistry-2e), particularly chapters 1–9 and 12–17. The [shape and polarity section](https://openstax.org/books/chemistry-2e/pages/7-6-molecular-structure-and-polarity) supports the geometry exercises. |
| Materials, polymers and crystallography | [MIT 3.091SC](https://ocw.mit.edu/courses/3-091sc-introduction-to-solid-state-chemistry-fall-2010/), [OpenStax crystal structures](https://openstax.org/books/chemistry-2e/pages/10-6-lattice-structures-in-crystalline-solids) and [semiconductors](https://openstax.org/books/university-physics-volume-3/pages/9-6-semiconductors-and-doping). The energy comparison uses rounded [room-temperature device data](https://my.ece.ucsb.edu/Mishra/classfiles/data1.pdf). |
| Spectra and measurements | [NIST Chemistry WebBook](https://webbook.nist.gov/chemistry/), [LibreTexts on absorption](https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Supplemental_Modules_%28Physical_and_Theoretical_Chemistry%29/Spectroscopy/Electronic_Spectroscopy/Electronic_Spectroscopy_Basics/The_Beer-Lambert_Law). |
| Quantum chemistry and atomistic modelling | [MIT 5.61](https://ocw.mit.edu/courses/5-61-physical-chemistry-fall-2017/), [GROMACS on interactions](https://manual.gromacs.org/current/reference-manual/functions/nonbonded-interactions.html) and [integration algorithms](https://manual.gromacs.org/current/reference-manual/algorithms/molecular-dynamics.html). |
| Transport and interfaces | [MIT solid state chemistry](https://ocw.mit.edu/courses/3-091sc-introduction-to-solid-state-chemistry-fall-2010/) and the [Langmuir isotherm](https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Surface_Science_%28Nix%29/03%3A_The_Langmuir_Isotherm). |
| Data and prediction | [scikit-learn on evaluation pitfalls and leakage](https://scikit-learn.org/stable/common_pitfalls.html). The regressions are short original implementations, for teaching. |

The [chapter map](../src/content/chapters.ts) links each topic to reading suggestions. Linked textbooks, websites and datasets retain their own terms. No chapter reproduces a textbook page.

### Reading for the lesson methods and problems

| Topic | Follow the reasoning |
| --- | --- |
| Count by mass | Trace a measurement through its units, convert a mass to an amount and reconstruct a formula from composition. [Measurement calculations](https://openstax.org/books/chemistry-2e/pages/1-6-mathematical-treatment-of-measurement-results) · [The mole](https://openstax.org/books/chemistry-2e/pages/3-1-formula-mass-and-the-mole-concept) · [Empirical formulas](https://openstax.org/books/chemistry-2e/pages/3-2-determining-empirical-and-molecular-formulas) |
| Describe an atom | The chlorine lesson uses rounded isotope masses and an illustrative mixture. The electron-removal problem rounds successive ionisation energies to whole electronvolts. [CIAAW chlorine](https://ciaaw.org/chlorine.htm) · [NIST sodium](https://physics.nist.gov/PhysRefData/Handbook/Tables/sodiumtable1.htm) · [NIST magnesium](https://physics.nist.gov/PhysRefData/Handbook/Tables/magnesiumtable1.htm) |
| Draw a molecule | Track the valence electrons through a Lewis structure. Use formal charge and resonance to compare drawings. [Lewis structures](https://openstax.org/books/chemistry-2e/pages/7-3-lewis-symbols-and-structures) · [Formal charge and resonance](https://openstax.org/books/chemistry-2e/pages/7-4-formal-charges-and-resonance) |
| Check an energy balance | The methane example uses rounded formation enthalpies in kJ/mol near 298 K. Compare the two water phases at the same temperature. [NIST methane](https://webbook.nist.gov/cgi/cbook.cgi?ID=C74828&Mask=1) · [Carbon dioxide](https://webbook.nist.gov/cgi/cbook.cgi?ID=C124389&Mask=1) · [Water vapour](https://webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Mask=1) · [Liquid water](https://webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Mask=2) |
| Connect changes in composition to a reading | Relate the free energy change to the reaction quotient. Track the acid and base amounts before taking the logarithm of their ratio. [Free energy](https://openstax.org/books/chemistry-2e/pages/16-4-free-energy) · [Buffers](https://openstax.org/books/chemistry-2e/pages/14-6-buffers) |
| Connect structure to a property | Compare stereochemistry, chain mobility and the spacings of planes in a crystal. [Tetrahedral carbon](https://openstax.org/books/organic-chemistry/pages/5-1-enantiomers-and-the-tetrahedral-carbon) · [Polymer structure](https://openstax.org/books/organic-chemistry/pages/31-7-polymer-structure-and-physical-properties) · [MIT diffraction lecture](https://ocw.mit.edu/courses/3-091sc-introduction-to-solid-state-chemistry-fall-2010/pages/crystalline-materials/18-x-ray-diffraction-techniques/) |
| Test a numerical approximation | Normalise a wave, vary a trial state and compare the error as grid spacing changes. [Wave functions](https://openstax.org/books/university-physics-volume-3/pages/7-1-wave-functions) · [MIT physical chemistry lecture 24](https://ocw.mit.edu/courses/5-61-physical-chemistry-fall-2017/ef9da1132ff6233d732a1d6115099467_MIT5_61F17_lec24.pdf) · [MIT finite differences](https://math.mit.edu/classes/18.086/2006/am54.pdf) |
| Evaluate a chemical dataset | Connect a molecular representation to the features used by a fitted model. Choose a test split that matches the intended prediction. [RDKit molecular representations](https://www.rdkit.org/docs/GettingStartedInPython.html) · [Linear models](https://scikit-learn.org/stable/modules/linear_model.html) · [Grouped cross-validation](https://scikit-learn.org/stable/modules/cross_validation.html) |

### Reading for the case studies

| Follow the calculation | Reference |
| --- | --- |
| Distinguish repeatability from an offset, then test a correction against a second standard. | [OpenStax on measurement](https://openstax.org/books/chemistry-2e/pages/1-5-measurement-uncertainty-accuracy-and-precision) · [NIST on calibration](https://www.itl.nist.gov/div898/handbook/mpc/section3/mpc3.htm) |
| Balance inventories, compare initial rates and connect voltage to a free energy change. | [Stoichiometry](https://openstax.org/books/chemistry-2e/pages/4-3-reaction-stoichiometry) · [Rate laws](https://openstax.org/books/chemistry-2e/pages/12-3-rate-laws) · [Cell potential and equilibrium](https://openstax.org/books/chemistry-2e/pages/17-4-potential-free-energy-and-equilibrium) |
| Check a titration endpoint and calculate the ion product after mixing. | [Titrations](https://openstax.org/books/chemistry-2e/pages/14-7-acid-base-titrations) · [Precipitation and dissolution](https://openstax.org/books/chemistry-2e/pages/15-1-precipitation-and-dissolution) |
| Count vacancies and follow the effect of isotope mass on a vibrating bond. The carbon monoxide problem uses rounded masses and an illustrative starting band. | [MIT on defects](https://ocw.mit.edu/courses/3-091sc-introduction-to-solid-state-chemistry-fall-2010/pages/crystalline-materials/19-point-and-line-defects/) · [LibreTexts on infrared absorption](https://chem.libretexts.org/Bookshelves/Analytical_Chemistry/Instrumental_Analysis_%28LibreTexts%29/16%253A_An_Introduction_to_Infrared_Spectrometry/16.01%253A_Theory_of_Infrared_Absorption_Spectrometry) |
| Compare an analytic mode with a discrete grid. Track a displacement across a periodic boundary and estimate diffusion. | [OpenStax on the particle in a box](https://openstax.org/books/university-physics-volume-3/pages/7-4-the-quantum-particle-in-a-box) · [GROMACS on periodic boundaries](https://manual.gromacs.org/current/reference-manual/algorithms/periodic-boundary-conditions.html) · [Mean square displacement](https://manual.gromacs.org/current/reference-manual/analysis/mean-square-displacement.html) |
| Group related observations before splitting the data. Compare the fitted model with a baseline on unseen cases. | [Cross-validation](https://scikit-learn.org/stable/modules/cross_validation.html) · [Evaluation metrics](https://scikit-learn.org/stable/modules/model_evaluation.html) |

## How the teaching activities are organised

- The [Institute of Education Sciences practice guide on organising instruction and study](https://ies.ed.gov/ncee/wwc/PracticeGuide/1) discusses spacing, retrieval, and connecting diagrams with explanations. Students can answer first, revisit missed checks and schedule recall after completing a lesson. The actual intervals are a course design choice.
- [MIT Teaching + Learning Lab on worked examples](https://tll.mit.edu/teaching-resources/how-people-learn/worked-examples/) informed the pause before the final step, the shift from guidance to independent problems and the use of a second context. Learners can also reveal the complete example.
- The [American Chemical Society’s guidance on teaching and assessment](https://www.acs.org/education/policies/middle-and-high-school-chemistry/teaching-and-assessment.html) connects observations, particle models and symbols. The first meeting in the [teaching guide](teaching.md) applies that idea to a disappearing droplet, a particle count and the formula for water.

These sources motivate instructional choices. They do not validate the atlas, its checkpoint questions or any particular learning outcome.

## Numerical data

- **Atomic weights** use [CIAAW’s 2024 abridged table](https://ciaaw.org/abridged-atomic-weights.htm). The dash means no standard atomic weight has been assigned. The formula tool uses central values in g/mol at teaching precision and omits propagation of uncertainty. It rejects a formula whose mass would require isotope-specific input.
- **Electronic data** use selected fields of the [PubChem Periodic Table](https://pubchem.ncbi.nlm.nih.gov/periodic-table/), including [Pauling electronegativities](https://pubchem.ncbi.nlm.nih.gov/periodic-table/electronegativity) and [first ionisation energies in eV](https://pubchem.ncbi.nlm.nih.gov/periodic-table/ionization-energy). The [NIST elemental entry for lawrencium](https://physics.nist.gov/cgi-bin/Elements/elInfo.pl?context=noframes&element=103) gives a 7p ground-state assignment and 4.96 eV. These replace the older 6d assignment and missing energy in the CSV. Configurations above Z = 103 are presented as estimates. The colour families are a teaching convention.
- **Constants** follow [NIST CODATA](https://physics.nist.gov/cuu/Constants/). The electron-in-a-box example uses the 2022 electron mass. Specific heats and film densities are rounded classroom values. See [OpenStax on energy](https://openstax.org/books/chemistry-atoms-first-2e/pages/9-1-energy-basics) and the Royal Society of Chemistry entries for [aluminium](https://periodic-table.rsc.org/element/13/Aluminium), [silicon](https://periodic-table.rsc.org/element/14/Silicon) and [copper](https://periodic-table.rsc.org/element/29/copper).
- **Geometry** uses hand-constructed idealised Cartesian coordinates with representative lengths. The viewer is a teaching aid for symmetry, angles and coordination. Use a source such as the [NIST CCCBDB](https://cccbdb.nist.gov/) for molecule-specific experimental geometries and methods. The lattice uses coordinates in fractions of the cubic edge.

To refresh the atomic data from locally saved copies of the [CIAAW page](https://ciaaw.org/abridged-atomic-weights.htm) and [PubChem CSV](https://pubchem.ncbi.nlm.nih.gov/rest/pug/periodictable/CSV), run the following commands. Inspect changes, including the edition and element order, before accepting them.

```sh
python3 scripts/weights.py abridged-atomic-weights.htm
python3 scripts/trends.py periodic.csv
npm run check
```

## Art, media and software

- [Illustrations and design prompts](artwork.md) document the original GPT Image plates, site banner and model previews.
- The four one-minute films use original scripts and synthetic English narration made with OpenAI Sound. JavaScript draws the diagrams in Canvas. The [renderer](../scripts/films.mjs) uses the included MP3 tracks, Playwright and FFmpeg. Rebuild one with `node --import tsx scripts/films.mjs silicon`. Check the actual audio, diagram sequence and WebVTT against the transcript.
- **Newsreader**, **DM Sans** and **IBM Plex Mono** are self-hosted via Fontsource under the SIL Open Font License. **Lucide** supplies interface icons. The app uses **React** and **React DOM**. Their [licence notices](../public/licenses/) travel with the deployed files. Vite, TypeScript, Playwright and axe-core support development and testing.
