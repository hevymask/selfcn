import { defineConfig } from 'tsup'

export default defineConfig({
  entry: [
    'src/index.ts',
    'src/updateJsonSchema.ts'
  ],

  format: ['esm'],
  target: 'esnext'
})
