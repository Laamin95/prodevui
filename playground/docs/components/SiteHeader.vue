<template>
  <header class="docs-header">
    <div class="docs-shell flex h-full items-center gap-4">
      <button
        v-if="showMenu"
        type="button"
        class="-ml-1 grid h-9 w-9 place-items-center rounded-md lg:hidden"
        aria-label="Open navigation"
        @click="emit('menu')"
      >
        <Icon name="bars-3" type="outline" :size="22" />
      </button>

      <RouterLink to="/" class="flex items-center gap-3" aria-label="ProdevUi home">
        <BrandLogo class="text-[1.3125rem]" />
        <span class="hidden rounded-full border px-2 py-0.5 font-mono text-[0.6875rem] font-normal doc-muted sm:inline" style="border-color: var(--doc-border)">v{{ version }}</span>
      </RouterLink>

      <nav class="ml-4 hidden items-center gap-5 text-sm md:flex">
        <RouterLink to="/docs/introduction" class="docs-top-link" :class="{ 'is-active': section === 'guide' }">Docs</RouterLink>
        <RouterLink to="/docs/components/button" class="docs-top-link" :class="{ 'is-active': section === 'components' }">Components</RouterLink>
        <RouterLink to="/docs/theming" class="docs-top-link">Theming</RouterLink>
        <RouterLink to="/playground" class="docs-top-link">Playground</RouterLink>
      </nav>

      <div class="ml-auto flex items-center gap-1.5">
        <button
          type="button"
          class="hidden h-9 w-60 items-center gap-2 rounded-lg border px-3 text-sm doc-muted transition-colors hover:text-[var(--text-color)] sm:flex"
          style="border-color: var(--doc-border); background: var(--doc-surface)"
          @click="searchOpen = true"
        >
          <Icon name="magnifying-glass" type="outline" :size="16" />
          <span>Search docs…</span>
          <kbd class="doc-kbd ml-auto">{{ isMac ? '⌘' : 'Ctrl' }} K</kbd>
        </button>
        <button type="button" class="grid h-9 w-9 place-items-center rounded-md sm:hidden" aria-label="Search docs" @click="searchOpen = true">
          <Icon name="magnifying-glass" type="outline" :size="20" />
        </button>
        <a
          href="https://github.com/Laamin95/prodevui"
          target="_blank"
          rel="noopener"
          class="grid h-9 w-9 place-items-center rounded-md doc-muted hover:text-[var(--text-color)]"
          aria-label="Source on GitHub"
        >
          <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>
        </a>
        <ThemeToggle />
      </div>
    </div>
    <DocsSearch v-model="searchOpen" />
  </header>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import pkg from '../../../package.json'
import DocsSearch from './DocsSearch.vue'
import BrandLogo from './BrandLogo.vue'

defineProps<{ showMenu?: boolean }>()
const emit = defineEmits<{ menu: [] }>()

const version = pkg.version
const route = useRoute()
const section = computed(() =>
  route.path.startsWith('/docs/components') ? 'components' : route.path.startsWith('/docs') ? 'guide' : null,
)
const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform)
const searchOpen = ref(false)

// ⌘K / Ctrl+K and "/" open search
function onKey(e: KeyboardEvent) {
  const el = e.target as HTMLElement
  const typing = /INPUT|TEXTAREA|SELECT/.test(el?.tagName) || el?.isContentEditable
  if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
    e.preventDefault()
    searchOpen.value = true
  }
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<style>
.docs-top-link { color: var(--doc-muted); transition: color .15s; }
.docs-top-link:hover, .docs-top-link.is-active { color: var(--text-color); }
</style>
