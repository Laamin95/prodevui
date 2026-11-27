<template>
  <div class="docs">
    <SiteHeader show-menu @menu="navOpen = true" />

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
            <BrandLogo class="text-lg" />
            <button type="button" class="grid h-8 w-8 place-items-center rounded-md" aria-label="Close navigation" @click="navOpen = false">
              <Icon name="x-mark" type="outline" :size="20" />
            </button>
          </div>
          <DocsNav @navigate="navOpen = false" />
        </div>
      </div>
    </Teleport>

  </div>
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import DocsNav from './components/DocsNav.vue'
import DocsPager from './components/DocsPager.vue'
import SiteHeader from './components/SiteHeader.vue'
import BrandLogo from './components/BrandLogo.vue'

const route = useRoute()

const navOpen = ref(false)
watch(() => route.path, () => (navOpen.value = false))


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
  mo = new MutationObserver(() => {
    clearTimeout(timer)
    timer = window.setTimeout(buildToc, 80)
  })
  if (main.value) mo.observe(main.value, { childList: true, subtree: true })
  buildToc()
})
watch(() => route.path, async () => { activeId.value = ''; await nextTick(); buildToc() })
onBeforeUnmount(() => {
  mo?.disconnect()
  io?.disconnect()
})
</script>

