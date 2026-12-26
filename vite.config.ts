import { defineConfig } from 'vite'
import { outline } from './src/content/outline.ts'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  plugins: [
    react(),
    {
      name: 'atlas-navigation-outline',
      // The config's content imports are watched by Vite in development.
      // Emit a compact navigation index without maintaining a second copy.
      load(id) {
        if (id.endsWith('/src/content/outline.ts'))
          return 'export const outline = ' + JSON.stringify(outline)
      },
    },
  ],
  server: { host: '127.0.0.1' },
  preview: { host: '127.0.0.1' },
})
