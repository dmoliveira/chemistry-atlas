// Regenerate the student notebooks with npm run notebooks.
import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { projects } from '../src/content/projects'
const output = resolve('public/notebooks')
const site = 'https://dmoliveira.github.io/chemistry-atlas/#/'
mkdirSync(output, { recursive: true })
function markdown(...lines: string[]) {
  return { cell_type: 'markdown', metadata: {}, source: lines.join('\n\n') }
}
function code(...lines: string[]) {
  return { cell_type: 'code', metadata: {}, execution_count: null, outputs: [], source: lines.join('\n') }
}
for (const p of projects) {
  const definition =
    'fields = ' +
    JSON.stringify(p.headings) +
    '\nrows = ' +
    JSON.stringify(p.rows).replaceAll('],[', '],\n        [')
  const problem = p.check.prompt + ' ' + (p.check.unit ? '(' + p.check.unit + ')' : '')
  const cells = [
    markdown(
      '# ' + p.title,
      '[Chemistry Atlas](' +
        site +
        'project/' +
        p.chapter.id +
        ') · [Open the virtual lab](' +
        site +
        'lab/' +
        p.lab +
        ') · [Review the chapter](' +
        site +
        'chapter/' +
        p.chapter.id +
        ')',
      p.context,
      'All data here are synthetic or idealised for learning. This notebook uses the Python 3 standard library and needs no network connection.',
    ),
    markdown(
      '## Inspect the data',
      'Read the units in the column names and note any missing-value codes before computing a statistic.',
    ),
    code(definition, 'print(fields)', 'for row in rows:', '    print(row)'),
    ...p.tasks.flatMap((task, i) => [
      markdown('## ' + (i + 1) + '. ' + ['Frame the problem', 'Calculate', 'Check', 'Explain'][i], task),
      code('# Write your reasoning or calculation here.'),
    ]),
    markdown(
      '## Check your work',
      problem,
      'Try this on your own before reading the reference calculation. The check covers one numerical result. Your analysis and figures are part of the project.',
    ),
    code('# Set my_result to your answer.', 'my_result = None'),
    markdown('## Reference calculation'),
    code(
      p.python,
      'print("Reference result", answer)',
      'if my_result is not None:',
      '    print("Within tolerance", abs(my_result - answer) <= ' +
        Math.max(1e-9, p.check.tolerance) +
        ')',
    ),
    markdown(
      p.check.why,
      '## Go further',
      p.extension,
      '## Report',
      'Describe your assumptions, one independent check, one limitation and one follow-up question. Label all axes and units. Remove personal information before sharing.',
    ),
  ]
  const notebook = {
    cells: cells.map((c, i) => ({ ...c, id: p.chapter.id + '-' + (i + 1) })),
    metadata: {
      kernelspec: { display_name: 'Python 3', language: 'python', name: 'python3' },
      language_info: { name: 'python' },
    },
    nbformat: 4,
    nbformat_minor: 5,
  }
  writeFileSync(resolve(output, p.chapter.id + '.ipynb'), JSON.stringify(notebook, null, 2) + '\n')
}
console.log('Wrote ' + projects.length + ' student notebooks')
