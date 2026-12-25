import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1]
const base = repositoryName && !repositoryName.toLowerCase().endsWith('.github.io')
  ? `/${repositoryName}/`
  : '/'

export default defineConfig({ base, plugins: [react(), tailwindcss()] })
