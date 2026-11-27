<script setup lang="ts">
import { computed } from 'vue'

defineOptions({ inheritAttrs: false })

const props = defineProps<{
  /** start/end follow the text direction; left/right are fixed */
  align?: 'start' | 'end' | 'left' | 'center' | 'right'
  muted?: boolean
  mono?: boolean
}>()

const alignClass = computed(() => ({
  start: 'text-start',
  end: 'text-end',
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
}[props.align ?? 'start']))
</script>

<template>
  <td
    class="px-4 py-3 align-middle"
    :class="[
      alignClass,
      muted ? 'ui-text-secondary text-xs' : '',
      mono ? 'font-mono text-xs' : '',
    ]"
    v-bind="$attrs"
  >
    <slot />
  </td>
</template>
