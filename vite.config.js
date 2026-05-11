import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages project site: https://<user>.github.io/portfolio-website/
// For a user site (username.github.io with repo named <username>.github.io), set base: '/'
export default defineConfig({
  plugins: [react()],
  base: '/portfolio-website/',
})
