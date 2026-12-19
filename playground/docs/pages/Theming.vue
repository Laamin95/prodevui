<template>
  <article>
    <header class="mb-12 space-y-3">
      <p class="doc-eyebrow">Getting started</p>
      <h1 class="doc-h1">Theming</h1>
      <p class="doc-lead">
        Components take their colours from CSS variables, so you can restyle the whole library from one block of CSS.
        Dark mode switches those variables when <code class="doc-inline-code">:root</code> has the
        <code class="doc-inline-code">dark</code> class.
      </p>
    </header>

    <div class="doc-examples">
      <DocSection title="Colour tokens" description="The swatches show the live values for the current theme. Switch theme in the header to compare.">
        <div class="doc-table-wrap">
          <table class="doc-table">
            <thead><tr><th>Variable</th><th>Used for</th><th>Current value</th></tr></thead>
            <tbody>
              <tr v-for="t in tokens" :key="t.name">
                <td><code class="doc-prop">{{ t.name }}</code></td>
                <td class="doc-muted">{{ t.use }}</td>
                <td>
                  <span class="inline-flex items-center gap-2">
                    <span class="h-5 w-5 shrink-0 rounded border" :style="{ background: `var(${t.name})`, borderColor: 'var(--doc-border)' }" />
                    <code class="doc-default">{{ values[t.name] }}</code>
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection title="CSS variables" description="Copy this into your global stylesheet and change the values to match your brand.">
        <CodeBlock lang="css" filename="src/style.css" :code="css" max-height="28rem" />
      </DocSection>

      <DocSection title="Dark mode" description="ThemeToggle adds or removes the dark class on the root element and remembers the choice in localStorage.">
        <div class="doc-example__frame">
          <div class="doc-example__preview flex items-center gap-4">
            <ThemeToggle />
            <span class="text-sm doc-muted">This is the same toggle used in the docs header.</span>
          </div>
        </div>
        <CodeBlock class="mt-4" lang="vue" :code="toggle" />
      </DocSection>

      <DocSection title="Global defaults" description="Set shared defaults once when you install the plugin. Per-component settings override the global ones, and props on a single component override both.">
        <CodeBlock lang="ts" filename="src/main.ts" :code="config" />
        <div class="doc-table-wrap mt-4">
          <table class="doc-table">
            <thead><tr><th>Option</th><th>Values</th><th>Default</th></tr></thead>
            <tbody>
              <tr><td><code class="doc-prop">rounded</code></td><td><code class="doc-type">none · d · sm · md · lg · xl · 2xl · 3xl · full</code></td><td><code class="doc-default">'d'</code></td></tr>
              <tr><td><code class="doc-prop">size</code></td><td><code class="doc-type">xs · sm · md · lg · xl</code></td><td><code class="doc-default">'md'</code></td></tr>
              <tr><td><code class="doc-prop">color</code></td><td><code class="doc-type">primary · success · danger · warning · info · gray</code></td><td><code class="doc-default">'primary'</code></td></tr>
              <tr><td><code class="doc-prop">variant</code></td><td><code class="doc-type">contained · outlined · text · tonal · white</code></td><td><code class="doc-default">'contained'</code></td></tr>
            </tbody>
          </table>
        </div>
      </DocSection>
    </div>
  </article>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, reactive } from 'vue'
import CodeBlock from '../components/CodeBlock.vue'

const tokens = [
  { name: '--primary', use: 'Primary accent colour' },
  { name: '--bg-color', use: 'Page and overlay background' },
  { name: '--text-color', use: 'Primary text' },
  { name: '--text-secondary', use: 'Muted text and labels' },
  { name: '--border-color', use: 'Borders and dividers' },
  { name: '--card-bg', use: 'Card backgrounds' },
  { name: '--button-bg', use: 'Default button background' },
  { name: '--hover-bg', use: 'Hover backgrounds' },
  { name: '--color-1', use: 'Surface 1: sidebars, app bars' },
  { name: '--color-2', use: 'Surface 2' },
  { name: '--color-3', use: 'Surface 3' },
  { name: '--color-4', use: 'Surface 4: borders, separators' },
]

// Read live values, and re-read when the theme class changes
const values = reactive<Record<string, string>>({})
const read = () => {
  const cs = getComputedStyle(document.documentElement)
  tokens.forEach(t => (values[t.name] = cs.getPropertyValue(t.name).trim()))
}
let mo: MutationObserver | undefined
onMounted(() => {
  read()
  mo = new MutationObserver(read)
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
})
onBeforeUnmount(() => mo?.disconnect())

const css = `@layer base {
  :root {
    --primary: #368B76;
    --bg-color: #ffffff;
    --text-color: #262626;
    --text-secondary: #64748b;
    --border-color: rgba(0, 0, 0, 0.1);
    --card-bg: #f8fafc;
    --button-bg: #f1f5f9;
    --hover-bg: rgba(0, 0, 0, 0.05);

    /* Surface scale: NavBar, AppBar, Card, Dropdown… */
    --color-1: #f9fafb;
    --color-2: #f3f4f6;
    --color-3: #e5e7eb;
    --color-4: #d1d5db;
  }

  :root.dark {
    --bg-color: #0b1220;
    --text-color: rgba(255, 255, 255, 0.87);
    --text-secondary: hsl(215 20.2% 65.1%);
    --border-color: rgba(255, 255, 255, 0.1);
    --card-bg: #1e293b;
    --button-bg: #334155;
    --hover-bg: rgba(255, 255, 255, 0.05);

    --color-1: #111827;
    --color-2: #151d2e;
    --color-3: #1a2233;
    --color-4: #1e2635;
  }
}

/* Required by Icon: heroicon sizing */
.hero-icon { display: block; flex-shrink: 0; overflow: hidden; }
.hero-icon > svg { display: block; width: 100%; height: 100%; }`

const toggle = `<template>
  <AppBar>
    <template #actions>
      <ThemeToggle />
    </template>
  </AppBar>
</template>`

const config = `app.use(ProDevUI, defineUiConfig({
  defaults: {
    rounded: 'lg',
    size: 'md',
  },
  components: {
    Button: { rounded: 'full' },
    InputText: { size: 'sm' },
  },
}))`
</script>
