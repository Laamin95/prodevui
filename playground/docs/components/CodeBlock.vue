<template>
  <div class="doc-code group relative" :class="{ 'doc-code--flush': flush }">
    <div v-if="filename" class="doc-code__bar">
      <span class="font-mono">{{ filename }}</span>
    </div>
    <button
      type="button"
      class="doc-code__copy"
      :aria-label="copied ? 'Copied' : 'Copy code'"
      @click="copy"
    >
      <Icon :name="copied ? 'check' : 'clipboard-document'" :size="16" />
      <span class="sr-only">{{ copied ? 'Copied' : 'Copy' }}</span>
    </button>
    <pre class="doc-code__pre" :style="maxHeight ? { maxHeight } : undefined"><code v-html="html" /></pre>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { highlight, type Lang } from '../highlight'

const props = withDefaults(defineProps<{
  code: string
  lang?: Lang
  filename?: string
  /** No outer border/radius (used inside an example frame) */
  flush?: boolean
  maxHeight?: string
}>(), { lang: 'vue' })

const html = computed(() => highlight(props.code, props.lang))
const copied = ref(false)

async function copy() {
  try {
    await navigator.clipboard.writeText(props.code)
  } catch {
    const ta = document.createElement('textarea')
    ta.value = props.code
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    ta.remove()
  }
  copied.value = true
  setTimeout(() => (copied.value = false), 1600)
}
</script>
