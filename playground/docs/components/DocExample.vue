<template>
  <section class="doc-example scroll-mt-24" :id="id" data-doc-heading :data-title="title">
    <h2 class="doc-h2">
      <a :href="`#${id}`" class="doc-anchor">{{ title }}</a>
    </h2>
    <p v-if="description" class="doc-lead-sm">{{ description }}</p>

    <div class="doc-example__tabs" role="tablist">
      <button
        v-for="t in tabs"
        :key="t"
        type="button"
        role="tab"
        :aria-selected="tab === t"
        class="doc-example__tab"
        :class="{ 'is-active': tab === t }"
        @click="tab = t"
      >
        {{ t === 'preview' ? 'Preview' : 'Code' }}
      </button>
    </div>

    <div class="doc-example__frame">
      <!-- v-show keeps the preview's state while you look at the code -->
      <div v-show="tab === 'preview'" class="doc-example__preview">
        <slot />
      </div>
      <CodeBlock v-if="tab === 'code'" :code="code" lang="vue" flush max-height="32rem" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import CodeBlock from './CodeBlock.vue'
import { slugify } from '../slugify'

const props = defineProps<{
  title: string
  description?: string
  /** Injected at compile time by the doc-example-source Vite plugin */
  codeB64?: string
}>()

const tabs = ['preview', 'code'] as const
const tab = ref<(typeof tabs)[number]>('preview')
const id = computed(() => slugify(props.title))

const code = computed(() => {
  if (!props.codeB64) return ''
  const bytes = Uint8Array.from(atob(props.codeB64), c => c.charCodeAt(0))
  return new TextDecoder().decode(bytes)
})
</script>
