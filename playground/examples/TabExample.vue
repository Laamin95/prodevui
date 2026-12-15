<template>
  <div class="doc-examples">

    <!-- Example 1: Basic -->
    <DocExample title="Basic Tabs" description="Pass an array of items and bind the active index with v-model.">
      <Tab v-model="basic" :tabs="basicTabs">
        <template #content-0><p class="text-sm">Everything about the overview lives here.</p></template>
        <template #content-1><p class="text-sm">Activity for the last 30 days.</p></template>
        <template #content-2><p class="text-sm">Settings for this workspace.</p></template>
      </Tab>
    </DocExample>

    <!-- Example 2: Variants -->
    <DocExample title="Variants" description="Four looks for the tab strip: default, outline, pills and underline.">
      <div class="space-y-8">
        <div v-for="v in variants" :key="v">
          <p class="text-xs font-semibold uppercase tracking-wider ui-text-secondary mb-2">{{ v }}</p>
          <Tab v-model="variantModels[v]" :tabs="basicTabs" :variant="v">
            <template #content-0><p class="text-sm">Overview panel.</p></template>
            <template #content-1><p class="text-sm">Activity panel.</p></template>
            <template #content-2><p class="text-sm">Settings panel.</p></template>
          </Tab>
        </div>
      </div>
    </DocExample>

    <!-- Example 3: Sizes -->
    <DocExample title="Sizes" description="sm, default and lg.">
      <div class="space-y-8">
        <div v-for="s in sizes" :key="s">
          <p class="text-xs font-semibold uppercase tracking-wider ui-text-secondary mb-2">{{ s }}</p>
          <Tab v-model="sizeModels[s]" :tabs="basicTabs" :size="s">
            <template #content-0><p class="text-sm">Overview panel.</p></template>
            <template #content-1><p class="text-sm">Activity panel.</p></template>
            <template #content-2><p class="text-sm">Settings panel.</p></template>
          </Tab>
        </div>
      </div>
    </DocExample>

    <!-- Example 4: Icons and badges -->
    <DocExample title="Icons and Badges" description="An item may carry an icon name and a badge, and can be disabled.">
      <Tab v-model="rich" :tabs="richTabs">
        <template #content-0><p class="text-sm">Your inbox is empty.</p></template>
        <template #content-1><p class="text-sm">Three drafts waiting.</p></template>
        <template #content-2><p class="text-sm">Nothing archived yet.</p></template>
        <template #content-3><p class="text-sm">You will not see this — the tab is disabled.</p></template>
      </Tab>
    </DocExample>

    <!-- Example 5: Alignment and full width -->
    <DocExample title="Alignment and Full Width" description="align moves the strip; fullWidth makes the items share the row and overrides align.">
      <div class="space-y-8">
        <div v-for="a in alignments" :key="a">
          <p class="text-xs font-semibold uppercase tracking-wider ui-text-secondary mb-2">align: {{ a }}</p>
          <Tab v-model="alignModels[a]" :tabs="basicTabs" :align="a" variant="pills">
            <template #content-0><p class="text-sm">Overview panel.</p></template>
            <template #content-1><p class="text-sm">Activity panel.</p></template>
            <template #content-2><p class="text-sm">Settings panel.</p></template>
          </Tab>
        </div>
        <div>
          <p class="text-xs font-semibold uppercase tracking-wider ui-text-secondary mb-2">fullWidth</p>
          <Tab v-model="fullWidth" :tabs="basicTabs" full-width variant="underline">
            <template #content-0><p class="text-sm">Overview panel.</p></template>
            <template #content-1><p class="text-sm">Activity panel.</p></template>
            <template #content-2><p class="text-sm">Settings panel.</p></template>
          </Tab>
        </div>
      </div>
    </DocExample>

    <!-- Example 6: Vertical -->
    <DocExample title="Vertical" description="The strip sits beside the panel instead of above it. align is ignored here.">
      <Tab v-model="vertical" :tabs="richTabs" vertical>
        <template #content-0><p class="text-sm">Your inbox is empty.</p></template>
        <template #content-1><p class="text-sm">Three drafts waiting.</p></template>
        <template #content-2><p class="text-sm">Nothing archived yet.</p></template>
        <template #content-3><p class="text-sm">Disabled.</p></template>
      </Tab>
    </DocExample>

    <!-- Example 7: Closable -->
    <DocExample title="Closable Tabs" description="Shows a close button on each item and emits close with its index.">
      <Tab v-model="closable" :tabs="closableTabs" closable variant="outline" @close="onClose">
        <template #content-0><p class="text-sm">Contents of {{ closableTabs[0]?.label }}.</p></template>
        <template #content-1><p class="text-sm">Contents of {{ closableTabs[1]?.label }}.</p></template>
        <template #content-2><p class="text-sm">Contents of {{ closableTabs[2]?.label }}.</p></template>
      </Tab>
      <p v-if="!closableTabs.length" class="text-sm ui-text-secondary italic">Every tab was closed.</p>
      <p class="text-xs ui-text-secondary mt-3">
        The component emits <code>close</code>; removing the item from the array is up to you.
      </p>
    </DocExample>

    <!-- Example 8: Lazy -->
    <DocExample title="Lazy Panels" description="With lazy, a panel is only mounted once its tab is first opened — useful when a panel fetches data.">
      <Tab v-model="lazy" :tabs="lazyTabs" lazy>
        <template #content-0><LazyProbe label="First" /></template>
        <template #content-1><LazyProbe label="Second" /></template>
        <template #content-2><LazyProbe label="Third" /></template>
      </Tab>
      <p class="text-xs ui-text-secondary mt-3">
        Each panel records when it mounted. Without <code>lazy</code> all three would share the same timestamp.
      </p>
    </DocExample>

    <!-- Example 9: Scrollable content -->
    <DocExample title="Scrollable Panel" description="scrollable plus contentHeight caps the panel and scrolls inside it. Both are needed.">
      <Tab v-model="scroll" :tabs="basicTabs" scrollable content-height="h-48">
        <template #content-0>
          <p v-for="n in 12" :key="n" class="text-sm py-1">Overview row {{ n }}.</p>
        </template>
        <template #content-1>
          <p v-for="n in 12" :key="n" class="text-sm py-1">Activity row {{ n }}.</p>
        </template>
        <template #content-2>
          <p v-for="n in 12" :key="n" class="text-sm py-1">Settings row {{ n }}.</p>
        </template>
      </Tab>
    </DocExample>

    <!-- Example 10: Change event -->
    <DocExample title="Reacting to Changes" description="change fires with the new index whenever the active tab moves.">
      <Tab v-model="watched" :tabs="basicTabs" variant="pills" @change="onChange">
        <template #content-0><p class="text-sm">Overview panel.</p></template>
        <template #content-1><p class="text-sm">Activity panel.</p></template>
        <template #content-2><p class="text-sm">Settings panel.</p></template>
      </Tab>
      <p class="text-sm ui-text-secondary mt-3">
        Last change: <strong>{{ lastChange ?? '—' }}</strong>
      </p>
    </DocExample>

  </div>
</template>

<script setup lang="ts">
import { ref, reactive, h, onMounted } from 'vue'

type Variant = 'default' | 'outline' | 'pills' | 'underline'
type Size    = 'sm' | 'default' | 'lg'
type Align   = 'left' | 'center' | 'right'

const basicTabs = [
  { label: 'Overview' },
  { label: 'Activity' },
  { label: 'Settings' },
]

const richTabs = [
  { label: 'Inbox',    icon: 'inbox',          badge: '12' },
  { label: 'Drafts',   icon: 'pencil-square',  badge: '3'  },
  { label: 'Archive',  icon: 'archive-box' },
  { label: 'Spam',     icon: 'no-symbol', disabled: true },
]

const lazyTabs = [{ label: 'First' }, { label: 'Second' }, { label: 'Third' }]

const basic     = ref(0)
const rich      = ref(0)
const vertical  = ref(0)
const fullWidth = ref(0)
const lazy      = ref(0)
const scroll    = ref(0)
const watched   = ref(0)
const closable  = ref(0)

const variants: Variant[] = ['default', 'outline', 'pills', 'underline']
const sizes:    Size[]    = ['sm', 'default', 'lg']
const alignments: Align[] = ['left', 'center', 'right']

const variantModels = reactive<Record<Variant, number>>({ default: 0, outline: 1, pills: 2, underline: 0 })
const sizeModels    = reactive<Record<Size, number>>({ sm: 0, default: 1, lg: 2 })
const alignModels   = reactive<Record<Align, number>>({ left: 0, center: 1, right: 2 })

const closableTabs = ref([
  { label: 'Report' },
  { label: 'Budget' },
  { label: 'Notes' },
])

function onClose(index: number) {
  closableTabs.value.splice(index, 1)
  if (closable.value > closableTabs.value.length - 1) {
    closable.value = Math.max(0, closableTabs.value.length - 1)
  }
}

const lastChange = ref<string | null>(null)
function onChange(index: number) {
  lastChange.value = `index ${index} — ${basicTabs[index]?.label ?? ''}`
}

/** Stamps the time it mounted, so lazy mounting is visible. */
const LazyProbe = {
  props: { label: { type: String, required: true } },
  setup(props: { label: string }) {
    const at = ref('')
    onMounted(() => { at.value = new Date().toLocaleTimeString() })
    return () => h('p', { class: 'text-sm' }, `${props.label} panel mounted at ${at.value}`)
  },
}
</script>
