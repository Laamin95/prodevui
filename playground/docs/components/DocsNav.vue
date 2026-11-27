<template>
  <nav class="text-sm">
    <div class="docs-nav-group">
      <p class="docs-nav-title">Getting started</p>
      <RouterLink
        v-for="p in guidePages"
        :key="p.slug"
        :to="`/docs/${p.slug}`"
        class="docs-nav-link"
        @click="emit('navigate')"
      >{{ p.name }}</RouterLink>
    </div>

    <div v-for="g in componentGroups" :key="g.title" class="docs-nav-group">
      <p class="docs-nav-title">{{ g.title }}</p>
      <RouterLink
        v-for="c in g.items"
        :key="c.slug"
        :to="`/docs/components/${c.slug}`"
        class="docs-nav-link"
        @click="emit('navigate')"
      >{{ c.name }}</RouterLink>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { componentGroups, guidePages } from '../registry'

const emit = defineEmits<{ navigate: [] }>()
</script>
