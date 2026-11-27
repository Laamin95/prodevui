<template>
  <div class="docs">
    <!-- Header -->
    <header class="docs-header">
      <div class="docs-shell flex h-full items-center gap-4">
        <button
          type="button"
          class="-ml-1 grid h-9 w-9 place-items-center rounded-md lg:hidden"
          aria-label="Open navigation"
          @click="navOpen = true"
        >
          <Icon name="bars-3" type="outline" :size="22" />
        </button>

        <RouterLink to="/docs" class="flex items-center gap-2.5 font-semibold tracking-tight">
          <span class="grid h-7 w-7 place-items-center rounded-md text-[0.8125rem] font-bold text-white" style="background: var(--doc-accent)">p</span>
          <span>prodevui</span>
          <span class="hidden rounded-full border px-2 py-0.5 font-mono text-[0.6875rem] font-normal doc-muted sm:inline" style="border-color: var(--doc-border)">v{{ version }}</span>
        </RouterLink>

        <nav class="ml-4 hidden items-center gap-5 text-sm md:flex">
          <RouterLink to="/docs/introduction" class="docs-top-link" :class="{ 'is-active': section === 'guide' }">Docs</RouterLink>
          <RouterLink to="/docs/components/button" class="docs-top-link" :class="{ 'is-active': section === 'components' }">Components</RouterLink>
          <RouterLink to="/" class="docs-top-link">Playground</RouterLink>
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
    </header>

    <div class="docs-shell lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[15rem_minmax(0,1fr)_13rem]">
      <!-- Left nav (desktop) -->
      <aside class="docs-sidebar hidden lg:block" aria-label="Documentation">
        <DocsNav />
      </aside>

      <!-- Content -->
      <main ref="main" class="min-w-0 pb-24 pt-8 lg:pt-10">
        <RouterView v-slot="{ Component, route: r }">
          <component :is="Component" :key="r.path" />
        </RouterView>
        <DocsPager />
      </main>

      <!-- Right outline -->
      <aside class="docs-toc hidden xl:block" aria-label="On this page">
        <template v-if="toc.length">
          <p class="mb-3 text-[0.8125rem] font-semibold">On this page</p>
          <nav class="border-l" style="border-color: var(--doc-border)">
            <a
              v-for="h in toc"
              :key="h.id"
              :href="`#${h.id}`"
              :class="{ 'is-active': h.id === activeId }"
              @click.prevent="scrollTo(h.id)"
            >{{ h.title }}</a>
          </nav>
        </template>
      </aside>
    </div>

    <!-- Mobile nav drawer -->
    <Teleport to="body">
      <div v-if="navOpen" class="docs fixed inset-0 z-[55] lg:hidden" style="min-height: 0; background: transparent">
        <div class="absolute inset-0 bg-black/40" @click="navOpen = false" />
        <div class="absolute inset-y-0 left-0 w-72 max-w-[85vw] overflow-y-auto border-r px-4 py-5" style="background: var(--bg-color); border-color: var(--doc-border)">
          <div class="mb-4 flex items-center justify-between">
            <span class="font-semibold">prodevui</span>
            <button type="button" class="grid h-8 w-8 place-items-center rounded-md" aria-label="Close navigation" @click="navOpen = false">
              <Icon name="x-mark" type="outline" :size="20" />
            </button>
          </div>
          <DocsNav @navigate="navOpen = false" />
        </div>
      </div>
    </Teleport>

    <DocsSearch v-model="searchOpen" />
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import pkg from '../../package.json'
import DocsNav from './components/DocsNav.vue'
import DocsPager from './components/DocsPager.vue'
import DocsSearch from './components/DocsSearch.vue'

const version = pkg.version
const route = useRoute()
const section = computed(() => (route.path.startsWith('/docs/components') ? 'components' : 'guide'))
const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform)

const navOpen = ref(false)
const searchOpen = ref(false)
watch(() => route.path, () => (navOpen.value = false))

// ⌘K / Ctrl+K and "/" open search
function onKey(e: KeyboardEvent) {
  const typing = /INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement)?.tagName) || (e.target as HTMLElement)?.isContentEditable
  if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
    e.preventDefault()
    searchOpen.value = true
  }
}

// "On this page": rebuilt from rendered headings (examples load async, so watch the DOM)
const main = ref<HTMLElement>()
const toc = ref<{ id: string; title: string }[]>([])
const activeId = ref('')
let mo: MutationObserver | undefined
let io: IntersectionObserver | undefined
let timer: number | undefined

function buildToc() {
  const els = Array.from(main.value?.querySelectorAll<HTMLElement>('[data-doc-heading]') ?? [])
  const next = els.map(el => ({ id: el.id, title: el.dataset.title || el.textContent || '' }))
  if (JSON.stringify(next) === JSON.stringify(toc.value)) return
  toc.value = next
  io?.disconnect()
  io = new IntersectionObserver(
    entries => {
      const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible[0]) activeId.value = (visible[0].target as HTMLElement).id
    },
    { rootMargin: '-72px 0px -65% 0px' },
  )
  els.forEach(el => io!.observe(el))
  if (!activeId.value && next[0]) activeId.value = next[0].id
}

function scrollTo(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  history.replaceState(history.state, '', `#${id}`)
  el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
  activeId.value = id
}

onMounted(() => {
  window.addEventListener('keydown', onKey)
  mo = new MutationObserver(() => {
    clearTimeout(timer)
    timer = window.setTimeout(buildToc, 80)
  })
  if (main.value) mo.observe(main.value, { childList: true, subtree: true })
  buildToc()
})
watch(() => route.path, async () => { activeId.value = ''; await nextTick(); buildToc() })
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  mo?.disconnect()
  io?.disconnect()
})
</script>

<style>
.docs-top-link { color: var(--doc-muted); transition: color .15s; }
.docs-top-link:hover, .docs-top-link.is-active { color: var(--text-color); }
</style>
