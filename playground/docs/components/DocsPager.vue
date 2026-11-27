<template>
  <div v-if="prev || next" class="mt-20 flex items-stretch justify-between gap-4 border-t pt-8" style="border-color: var(--doc-border)">
    <RouterLink v-if="prev" :to="prev.to" class="doc-card flex-1 sm:max-w-[48%]">
      <span class="flex items-center gap-1 text-xs doc-muted"><Icon name="chevron-left" type="micro" :size="16" /> Previous</span>
      <span class="mt-1 block font-medium">{{ prev.name }}</span>
    </RouterLink>
    <span v-else />
    <RouterLink v-if="next" :to="next.to" class="doc-card flex-1 text-right sm:max-w-[48%]">
      <span class="flex items-center justify-end gap-1 text-xs doc-muted">Next <Icon name="chevron-right" type="micro" :size="16" /></span>
      <span class="mt-1 block font-medium">{{ next.name }}</span>
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { allPages } from '../registry'

const route = useRoute()
const index = computed(() => allPages.findIndex(p => p.to === route.path))
const prev = computed(() => (index.value > 0 ? allPages[index.value - 1] : null))
const next = computed(() => (index.value >= 0 && index.value < allPages.length - 1 ? allPages[index.value + 1] : null))
</script>
