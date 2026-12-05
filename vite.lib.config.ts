import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import dts from 'vite-plugin-dts'
import pkg from './package.json' with { type: 'json' }

// Library build: `npm run build:lib` -> dist-lib (ESM + CJS + .d.ts).
const externals = [
  ...Object.keys(pkg.peerDependencies),
]

export default defineConfig({
  plugins: [
    react(),
    dts({ entryRoot: 'src/prism', include: ['src/prism'], tsconfigPath: './tsconfig.json' }),
  ],
  build: {
    outDir: 'dist-lib',
    emptyOutDir: true,
    copyPublicDir: false,
    sourcemap: true,
    lib: {
      entry: 'src/prism/index.ts',
      formats: ['es', 'cjs'],
      fileName: (format) => (format === 'es' ? 'index.js' : 'index.cjs'),
      cssFileName: 'style',
    },
    rollupOptions: {
      output: { interop: 'auto' },
      external: (id) =>
        externals.some((dep) => id === dep || id.startsWith(`${dep}/`)),
    },
  },
})
