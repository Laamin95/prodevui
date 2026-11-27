<template>
  <article v-if="doc">
    <header class="mb-12 space-y-3">
      <p class="doc-eyebrow">
        <RouterLink to="/docs/introduction" class="hover:underline">Docs</RouterLink>
        <span class="mx-1.5">/</span>
        <span>{{ group }}</span>
      </p>
      <h1 class="doc-h1">{{ doc.name }}</h1>
      <p class="doc-lead">{{ doc.description }}</p>
      <div class="flex flex-wrap items-center gap-2 pt-1 text-xs doc-muted">
        <code class="doc-pill" style="color: var(--tk-component)">&lt;{{ doc.tag }}&gt;</code>
        <code v-for="r in doc.related" :key="r.tag" class="doc-pill" style="color: var(--tk-component)">&lt;{{ r.tag }}&gt;</code>
        <code v-if="doc.composable" class="doc-pill" style="color: var(--tk-fn)">{{ doc.composable }}()</code>
      </div>
    </header>

    <div class="doc-examples">
      <DocSection title="Usage" description="Every component is registered globally when you install the plugin, so you can use it straight away. Import it by name if you prefer explicit imports.">
        <CodeBlock :code="usage" lang="vue" />
      </DocSection>

      <component :is="Examples" />

      <DocSection v-if="!doc.manualApi && doc.source" title="API Reference" description="Generated from the component's prop and event definitions.">
        <ApiTable :components="[{ tag: doc.tag, source: doc.source }, ...(doc.related ?? [])]" />
      </DocSection>
    </div>
  </article>

  <article v-else class="py-20 text-center">
    <h1 class="doc-h1">Component not found</h1>
    <p class="doc-lead mx-auto mt-3">There's no page called “{{ slug }}”. Pick a component from the sidebar or search with ⌘K.</p>
  </article>
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent, h } from 'vue'
import { useRoute } from 'vue-router'
import { componentGroups, findComponent } from '../registry'
import ApiTable from '../components/ApiTable.vue'
import CodeBlock from '../components/CodeBlock.vue'

const route = useRoute()
const slug = computed(() => String(route.params.slug))
const doc = computed(() => findComponent(slug.value))
const group = computed(() => componentGroups.find(g => g.items.includes(doc.value!))?.title)

const Loading = {
  render: () =>
    h('div', { class: 'space-y-4' }, [0, 1].map(() =>
      h('div', { class: 'h-48 rounded-xl animate-pulse', style: 'background: var(--doc-surface)' }))),
}

const Examples = computed(() =>
  doc.value ? defineAsyncComponent({ loader: doc.value.examples, loadingComponent: Loading, delay: 120 }) : null,
)

const usage = computed(() => {
  const d = doc.value!
  const names = [d.tag, ...(d.related ?? []).map(r => r.tag)]
  if (d.composable) names.push(d.composable)
  return `<script setup>
import { ${names.join(', ')} } from 'prodevui'
<\/script>

<template>
  <${d.tag} />
</template>`
})
</script>
