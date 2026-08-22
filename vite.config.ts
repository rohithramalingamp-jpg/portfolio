import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // GitHub Pages serves a project site from /<repo-name>/, so asset URLs need
  // that prefix. The Pages workflow sets VITE_BASE; everywhere else (local dev,
  // Vercel, Netlify, a user/org Pages site) the default root is correct.
  base: process.env.VITE_BASE ?? '/',
  build: {
    sourcemap: false,
  },
})
