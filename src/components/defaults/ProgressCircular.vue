<template>
  <div
    role="progressbar"
    :aria-label="ariaLabel"
    :aria-valuemin="indeterminate ? undefined : 0"
    :aria-valuemax="indeterminate ? undefined : max"
    :aria-valuenow="indeterminate ? undefined : clamped"
    class="relative inline-grid shrink-0 place-items-center align-middle"
    :class="colorClass"
    :style="{ width: `${px}px`, height: `${px}px` }"
  >
    <svg
      :viewBox="`0 0 ${box} ${box}`"
      class="absolute inset-0 h-full w-full"
      :class="indeterminate ? 'ui-pc-rotate' : '-rotate-90'"
      aria-hidden="true"
    >
      <circle
        :cx="box / 2" :cy="box / 2" :r="radius"
        fill="none" stroke="currentColor" :stroke-width="stroke"
        class="opacity-15"
      />
      <circle
        :cx="box / 2" :cy="box / 2" :r="radius"
        fill="none" stroke="currentColor" :stroke-width="stroke" stroke-linecap="round"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="indeterminate ? undefined : offset"
        :class="indeterminate ? 'ui-pc-dash' : 'transition-[stroke-dashoffset] duration-300 ease-out'"
      />
    </svg>
    <span v-if="$slots.default || showValue" class="relative font-medium tabular-nums ui-text-color" :style="{ fontSize: `${Math.max(px * 0.24, 10)}px` }">
      <slot :value="clamped" :percent="percent">{{ Math.round(percent) }}%</slot>
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

type Color = 'primary' | 'success' | 'danger' | 'warning' | 'info' | 'gray' | 'current'

const props = withDefaults(defineProps<{
  modelValue?: number
  max?: number
  indeterminate?: boolean
  /** Diameter: a preset or a number of pixels */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number
  /** Ring thickness in pixels (defaults to ~10% of the size) */
  width?: number
  /** `current` inherits the text colour, e.g. inside a button */
  color?: Color
  /** Show the percentage in the middle (or use the default slot) */
  showValue?: boolean
  ariaLabel?: string
}>(), {
  modelValue: 0,
  max: 100,
  size: 'md',
  color: 'primary',
  ariaLabel: 'Loading',
})

const px = computed(() =>
  typeof props.size === 'number' ? props.size : { xs: 16, sm: 20, md: 32, lg: 48, xl: 64 }[props.size],
)
const box = 48
const stroke = computed(() => (props.width ? (props.width / px.value) * box : px.value <= 20 ? 6 : 4.5))
const radius = computed(() => (box - stroke.value) / 2)
const circumference = computed(() => 2 * Math.PI * radius.value)

const clamped = computed(() => Math.min(Math.max(props.modelValue, 0), props.max))
const percent = computed(() => (props.max > 0 ? (clamped.value / props.max) * 100 : 0))
const offset = computed(() => circumference.value * (1 - percent.value / 100))

const colorClass = computed(() => ({
  primary: 'text-primary',
  success: 'text-green-500',
  danger: 'text-red-500',
  warning: 'text-yellow-500',
  info: 'text-blue-500',
  gray: 'text-gray-500',
  current: '',
})[props.color])
</script>

<style scoped>
.ui-pc-rotate { animation: ui-pc-rotate 1.4s linear infinite; }
.ui-pc-dash {
  animation: ui-pc-dash 1.4s ease-in-out infinite;
  stroke-dasharray: 1 200;
  stroke-dashoffset: 0;
}
@keyframes ui-pc-rotate { 100% { transform: rotate(360deg); } }
@keyframes ui-pc-dash {
  0% { stroke-dasharray: 1 200; stroke-dashoffset: 0; }
  50% { stroke-dasharray: 90 200; stroke-dashoffset: -35; }
  100% { stroke-dasharray: 90 200; stroke-dashoffset: -124; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-pc-rotate { animation-duration: 3s; }
}
</style>
