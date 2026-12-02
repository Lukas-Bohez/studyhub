import { readFile } from 'node:fs/promises'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const runtimeLicenses = [
  ['StudyHub', './LICENSE'],
  ['Inter', './node_modules/@fontsource-variable/inter/LICENSE'],
  ['React', './node_modules/react/LICENSE'],
  ['React DOM', './node_modules/react-dom/LICENSE'],
  ['Scheduler', './node_modules/scheduler/LICENSE'],
  ['React Router', './node_modules/react-router/LICENSE.md'],
  ['Route Pattern', './node_modules/@remix-run/route-pattern/LICENSE'],
  ['cookie-es', './node_modules/cookie-es/LICENSE'],
]

export default defineConfig(({ mode }) => ({
  base: mode === 'pages' ? './' : '/',
  plugins: [
    react(),
    {
      name: 'studyhub-licenses',
      apply: 'build',
      async generateBundle() {
        const notices = await Promise.all(
          runtimeLicenses.map(async ([name, path]) => {
            const license = await readFile(new URL(path, import.meta.url), 'utf8')
            return `${name}\n\n${license.trim()}`
          }),
        )
        this.emitFile({
          type: 'asset',
          fileName: 'LICENSES.txt',
          source: notices.join('\n\n---\n\n'),
        })
      },
    },
  ],

  /* WAAROM target: 'esnext'
     Vite laat CSS door Lightning CSS lopen. Met de standaardinstelling
     compileert die moderne CSS weg: light-dark() wordt dan vervangen door een
     polyfill met --lightningcss-light/--lightningcss-dark. Met 'esnext' blijft
     de CSS staan zoals ze geschreven is, en toont DevTools op het examen
     letterlijk light-dark() en @container.

     Nakijken na een build:
       grep -o "light-dark(" dist/assets/*.css | wc -l
       grep -o "lightningcss-light" dist/assets/*.css | wc -l   -> 0          */
  build: {
    target: 'esnext',
  },
}))
