import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { outline } from './src/content/outline.ts'
import { equations } from './src/content/equations.ts'
import { keywords } from './src/content/keywords.ts'
import { exerciseTitles } from './src/formulas/titles.ts'

// Each table is derived from the same modules that the tests and notebooks
// use. Keep them separate so a reader who needs one does not fetch the rest.
const tables = [
  ['/src/content/outline.ts', 'outline', outline],
  ['/src/content/equations.ts', 'equations', equations],
  ['/src/content/keywords.ts', 'keywords', keywords],
  ['/src/formulas/titles.ts', 'exerciseTitles', exerciseTitles],
] as const
export default defineConfig({
  base: './',
  plugins: [
    react(),
    {
      name: 'atlas-course-indexes',
      // Vite watches these config dependencies in development as well.
      load(id) {
        for (const [path, name, value] of tables)
          if (id.endsWith(path)) return 'export const ' + name + ' = ' + JSON.stringify(value)
      },
    },
  ],
  server: { host: '127.0.0.1' },
  preview: { host: '127.0.0.1' },
})
