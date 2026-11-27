<template>
  <article>
    <header class="mb-12 space-y-3">
      <p class="doc-eyebrow">Getting started</p>
      <h1 class="doc-h1">Installation</h1>
      <p class="doc-lead">Add ProdevUi to a Vue 3 app that uses Tailwind CSS 3. Setup takes four steps.</p>
    </header>

    <div class="doc-examples">
      <DocSection title="1. Install the package" description="ProdevUi is installed from GitHub at a release tag. Install the peer dependencies alongside it.">
        <CodeBlock lang="bash" :code="install" />
        <p class="doc-prose mt-4 doc-muted">
          When you move to a newer release, install the new tag explicitly. A plain <code>npm install</code> keeps the
          version already in your lockfile.
        </p>
      </DocSection>

      <DocSection title="2. Register the plugin" description="This registers every component and the v-tooltip directive, and applies your global defaults.">
        <CodeBlock lang="ts" filename="src/main.ts" :code="main" />
      </DocSection>

      <DocSection title="3. Configure Tailwind" description="ProdevUi uses Tailwind classes internally, so Tailwind has to scan its build output. Dark mode must use the class strategy.">
        <CodeBlock lang="js" filename="tailwind.config.js" :code="tailwind" />
      </DocSection>

      <DocSection title="4. Mount the global providers" description="Snackbar and ConfirmDialog are shown through composables, so mount them once at the root of your app.">
        <CodeBlock lang="vue" filename="src/App.vue" :code="app" />
        <p class="doc-prose mt-4">
          Then copy the theme variables from <RouterLink to="/docs/theming" class="doc-link">Theming</RouterLink> into your global CSS.
        </p>
      </DocSection>
    </div>
  </article>
</template>

<script setup lang="ts">
import pkg from '../../../package.json'
import CodeBlock from '../components/CodeBlock.vue'

const install = `# Install a release
npm install github:Laamin95/prodevui#v${pkg.version}

# Peer dependencies
npm install @heroicons/vue @vueuse/core @vueuse/components`

const main = `import { createApp } from 'vue'
import App from './App.vue'
import ProDevUI, { defineUiConfig } from 'prodevui'
import 'prodevui/style.css'

const app = createApp(App)

app.use(ProDevUI, defineUiConfig({
  defaults: {
    rounded: 'lg', // corner radius for every component
  },
}))

app.mount('#app')`

const tailwind = `export default {
  darkMode: 'class', // ProdevUi toggles :root.dark
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
    './node_modules/prodevui/dist/**/*.{js,cjs}', // required
  ],
  theme: {
    extend: {
      colors: {
        primary: '#368B76', // your brand colour
        error: '#ef4444',
        warning: '#f59e0b',
        success: '#10b981',
        info: '#0ea5e9',
        'ui-text-primary': 'var(--text-color)',
        'ui-text-secondary': 'var(--text-secondary)',
        'ui-surface': 'var(--bg-color)',
        'color-1': 'var(--color-1)',
        'color-2': 'var(--color-2)',
        'color-3': 'var(--color-3)',
        'color-4': 'var(--color-4)',
      },
    },
  },
}`

const app = `<template>
  <Snackbar />
  <ConfirmDialog />
  <RouterView />
</template>`
</script>
