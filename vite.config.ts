import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// With the custom domain readycheck.org the site lives at the root ("/").
// Without a custom domain GitHub Pages serves it under /<repo>/: build with BASE_PATH=/<repo>/ then.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react()],
})
