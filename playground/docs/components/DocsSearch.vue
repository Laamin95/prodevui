<template>
  <Teleport to="body">
    <div v-if="open" class="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[12vh]" @keydown.esc="close">
      <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px]" @click="close" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search documentation"
        class="relative w-full max-w-xl overflow-hidden rounded-xl border shadow-2xl"
        style="background: var(--bg-color); border-color: var(--doc-border)"
      >
        <div class="flex items-center gap-3 px-4 border-b" style="border-color: var(--doc-border)">
          <Icon name="magnifying-glass" type="outline" :size="20" color="var(--doc-muted)" />
          <input
            id="docs-search-input"
            ref="input"
            v-model="query"
            type="text"
            autocomplete="off"
            placeholder="Search components and guides…"
            class="h-12 w-full bg-transparent text-[0.9375rem] outline-none placeholder:text-[var(--doc-muted)]"
            @keydown.down.prevent="move(1)"
            @keydown.up.prevent="move(-1)"
            @keydown.enter.prevent="go(results[active])"
          />
          <kbd class="doc-kbd">Esc</kbd>
        </div>

        <ul class="max-h-[22rem] overflow-y-auto p-2" role="listbox">
          <li v-if="!results.length" class="px-3 py-8 text-center text-sm doc-muted">
            No page matches “{{ query }}”.
          </li>
          <li
            v-for="(r, i) in results"
            :key="r.to"
            role="option"
            :aria-selected="i === active"
            class="flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2"
            :style="i === active ? 'background: var(--doc-surface)' : ''"
            @mouseenter="active = i"
            @click="go(r)"
          >
            <div class="min-w-0">
              <div class="text-sm font-medium">{{ r.name }}</div>
              <div class="truncate text-xs doc-muted">{{ r.description }}</div>
            </div>
            <span class="shrink-0 text-xs doc-muted">{{ r.group }}</span>
          </li>
        </ul>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { allPages } from '../registry'

const open = defineModel<boolean>({ default: false })
const router = useRouter()
const query = ref('')
const active = ref(0)
const input = ref<HTMLInputElement>()

const results = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return allPages
  return allPages
    .map(p => {
      const name = p.name.toLowerCase()
      const score = name.startsWith(q) ? 3 : name.includes(q) ? 2 : p.description.toLowerCase().includes(q) ? 1 : 0
      return { p, score }
    })
    .filter(r => r.score)
    .sort((a, b) => b.score - a.score)
    .map(r => r.p)
})

watch(query, () => (active.value = 0))
watch(open, async v => {
  if (!v) return
  query.value = ''
  active.value = 0
  await nextTick()
  input.value?.focus()
})

const move = (d: number) => {
  const n = results.value.length
  if (n) active.value = (active.value + d + n) % n
}
const close = () => (open.value = false)
const go = (r?: (typeof allPages)[number]) => {
  if (!r) return
  router.push(r.to)
  close()
}
</script>
