import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Two pages: the site, and the 404 the Worker serves for anything else.
export default defineConfig({
  plugins: [react()],
  build: { rollupOptions: { input: { main: 'index.html', notFound: '404.html' } } },
})
