<template>
  <!-- Several lines of text -->
  <div v-if="variant === 'text' && lines > 1" class="flex flex-col" :class="gapClass" aria-hidden="true">
    <div
      v-for="i in lines"
      :key="i"
      :class="[base, roundedClass, lineHeight]"
      :style="{ width: i === lines ? lastLineWidth : toCss(width) ?? '100%' }"
    />
  </div>

  <div
    v-else
    aria-hidden="true"
    :class="[base, shapeClass]"
    :style="style"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { roundedMap } from '../../lib/componentConfig'

const props = withDefaults(defineProps<{
  /** `text` = line(s) of text, `rect` = block such as an image or card, `circle` = avatar */
  variant?: 'text' | 'rect' | 'circle'
  /** Number or CSS length; numbers are pixels */
  width?: number | string
  /** Number or CSS length; numbers are pixels. For `circle` only `width` is needed */
  height?: number | string
  /** Lines of text (variant `text`) */
  lines?: number
  /** Width of the last line when `lines` > 1 */
  lastLineWidth?: string
  rounded?: keyof typeof roundedMap
  /** `pulse` fades, `wave` sweeps a highlight across, `none` is static */
  animation?: 'pulse' | 'wave' | 'none'
}>(), {
  variant: 'text',
  lines: 1,
  lastLineWidth: '60%',
  animation: 'pulse',
})

const toCss = (v?: number | string) => (v === undefined ? undefined : typeof v === 'number' ? `${v}px` : v)

const base = computed(() => [
  'relative overflow-hidden bg-color-3',
  props.animation === 'pulse' && 'animate-pulse',
  props.animation === 'wave' && 'ui-skeleton-wave',
])

const roundedClass = computed(() =>
  props.rounded ? roundedMap[props.rounded] : props.variant === 'rect' ? 'rounded-lg' : 'rounded',
)
const shapeClass = computed(() => (props.variant === 'circle' ? 'rounded-full shrink-0' : roundedClass.value))
const lineHeight = 'h-3.5'
const gapClass = 'gap-2.5'

const style = computed(() => {
  const w = toCss(props.width)
  if (props.variant === 'circle') {
    const d = w ?? '40px'
    return { width: d, height: toCss(props.height) ?? d }
  }
  if (props.variant === 'rect') return { width: w ?? '100%', height: toCss(props.height) ?? '8rem' }
  return { width: w ?? '100%', height: toCss(props.height) ?? '0.875rem' }
})
</script>

<style scoped>
.ui-skeleton-wave::after {
  content: '';
  position: absolute;
  inset: 0;
  transform: translateX(-100%);
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.45), transparent);
  animation: ui-skeleton-wave 1.6s ease-in-out infinite;
}
:global(.dark) .ui-skeleton-wave::after {
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.06), transparent);
}
@keyframes ui-skeleton-wave {
  100% { transform: translateX(100%); }
}
@media (prefers-reduced-motion: reduce) {
  .ui-skeleton-wave::after { animation: none; }
}
</style>
