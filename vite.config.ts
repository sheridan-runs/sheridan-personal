import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Bundle everything into the build-time prerender (scripts/prerender.ts),
  // so it runs in Node without depending on how each package is published.
  ssr: {
    noExternal: true,
  },
})
