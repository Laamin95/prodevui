import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'
import { resolve } from 'path'

/**
 * Docs playground only: hands every <DocExample> its own template source so the
 * "Code" tab always shows exactly what the "Preview" tab renders.
 * The snippet is dedented and passed base64-encoded as the `code-b64` attribute.
 */
function docExampleSource(): Plugin {
  const dedent = (s: string) => {
    const lines = s.replace(/\r\n/g, '\n').replace(/^\s*\n/, '').replace(/\s+$/, '').split('\n')
    const indent = Math.min(...lines.filter(l => l.trim()).map(l => l.match(/^ */)![0].length))
    return lines.map(l => l.slice(indent)).join('\n').replace(/\n{3,}/g, '\n\n')
  }
  return {
    name: 'doc-example-source',
    enforce: 'pre',
    transform(code, id) {
      if (!/[\\/]playground[\\/]/.test(id) || !id.endsWith('.vue') || !code.includes('<DocExample')) return
      return code.replace(/<DocExample(\s[^>]*)?>([\s\S]*?)<\/DocExample>/g, (_m, attrs = '', body) => {
        const b64 = Buffer.from(dedent(body), 'utf8').toString('base64')
        return `<DocExample${attrs} code-b64="${b64}">${body}</DocExample>`
      })
    },
  }
}

export default defineConfig({
  plugins: [
    docExampleSource(),
    vue(),
    dts({ tsconfigPath: './tsconfig.app.json', insertTypesEntry: true }),
  ],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'ProdevUI',
      formats: ['es', 'cjs'],
      fileName: (format) => `index.${format === 'es' ? 'js' : 'cjs'}`
    },
    rollupOptions: {
      // Externalize dependencies that shouldn't be bundled
      external: [
        'vue',
        '@heroicons/vue',
        '@vuepic/vue-datepicker',
        '@vueuse/core',
        '@vueuse/components',
      ],
      output: {
        exports: 'named' as const,
        globals: {
          vue: 'Vue',
          '@heroicons/vue': 'HeroiconsVue',
          '@vuepic/vue-datepicker': 'VueDatePicker',
          '@vueuse/core': 'VueUseCore',
          '@vueuse/components': 'VueUseComponents',
        },
        // Preserve CSS
        assetFileNames: (assetInfo) => {
          if (assetInfo.name === 'style.css') return 'style.css'
          return assetInfo.name ?? 'assets/[name]-[hash][extname]'
        }
      }
    },
    // Generate source maps
    sourcemap: true,
    // Ensure CSS is extracted
    cssCodeSplit: false
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@components': resolve(__dirname, 'src/components')
    }
  }
})
