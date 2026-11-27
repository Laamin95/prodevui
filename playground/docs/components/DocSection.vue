<template>
  <!-- A prose/reference section: same heading + anchor as DocExample, no preview frame -->
  <section class="doc-section scroll-mt-24" :id="id" data-doc-heading :data-title="title">
    <h2 class="doc-h2">
      <a :href="`#${id}`" class="doc-anchor">{{ title }}</a>
    </h2>
    <p v-if="description" class="doc-lead-sm">{{ description }}</p>
    <div class="doc-section__body">
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { slugify } from '../slugify'

const props = defineProps<{ title: string; description?: string }>()
const id = computed(() => slugify(props.title))
</script>
