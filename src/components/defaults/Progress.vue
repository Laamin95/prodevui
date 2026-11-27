<template>
  <div class="w-full" :class="margin">
    <div v-if="label || showValue" class="mb-1.5 flex items-center justify-between gap-3 text-sm">
      <span v-if="label" class="ui-text-color font-medium">{{ label }}</span>
      <span v-if="showValue && !indeterminate" class="ml-auto ui-text-secondary tabular-nums">{{ valueText }}</span>
    </div>

    <div
      role="progressbar"
      :aria-label="label || undefined"
      :aria-valuemin="0"
      :aria-valuemax="max"
      :aria-valuenow="indeterminate ? undefined : clamped"
      :aria-valuetext="indeterminate ? undefined : valueText"
      class="relative w-full overflow-hidden"
      :class="[heightClass, roundedClass, trackClass]"
    >
      <!-- Buffer (e.g. downloaded but not yet played) -->
      <div
        v-if="buffer !== undefined && !indeterminate"
        class="absolute inset-y-0 left-0 opacity-30 transition-[width] duration-300"
        :class="[barClass, roundedClass]"
        :style="{ width: `${(Math.min(Math.max(buffer, 0), max) / max) * 100}%` }"
      />

      <div
        v-if="!indeterminate"
        class="relative h-full transition-[width] duration-300 ease-out"
        :class="[barClass, roundedClass, striped && 'ui-progress-striped', striped && animated && 'ui-progress-striped--animated']"
        :style="{ width: `${percent}%` }"
      />
      <div
        v-else
        class="ui-progress-indeterminate absolute inset-y-0"
        :class="[barClass, roundedClass]"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { roundedMap } from '../../lib/componentConfig'

type Color = 'primary' | 'success' | 'danger' | 'warning' | 'info' | 'gray'

const props = withDefaults(defineProps<{
  /** Current value, from 0 to `max` */
  modelValue?: number
  max?: number
  /** Secondary, lighter bar (e.g. buffered amount) */
  buffer?: number
  /** Unknown duration: shows a moving bar instead of a value */
  indeterminate?: boolean
  color?: Color
  size?: 'xs' | 'sm' | 'md' | 'lg'
  rounded?: keyof typeof roundedMap
  /** Text above the bar, on the left */
  label?: string
  /** Show the value above the bar, on the right */
  showValue?: boolean
  /** Format the value shown by `showValue` */
  formatValue?: (value: number, max: number) => string
  striped?: boolean
  /** Animate the stripes (needs `striped`) */
  animated?: boolean
  margin?: string
}>(), {
  modelValue: 0,
  max: 100,
  buffer: undefined,
  color: 'primary',
  size: 'sm',
  rounded: 'full',
  margin: '',
})

const clamped = computed(() => Math.min(Math.max(props.modelValue, 0), props.max))
const percent = computed(() => (props.max > 0 ? (clamped.value / props.max) * 100 : 0))
const valueText = computed(() =>
  props.formatValue ? props.formatValue(clamped.value, props.max) : `${Math.round(percent.value)}%`,
)

const heightClass = computed(() => ({ xs: 'h-1', sm: 'h-1.5', md: 'h-2.5', lg: 'h-4' })[props.size])
const roundedClass = computed(() => roundedMap[props.rounded] ?? 'rounded-full')

const barClass = computed(() => ({
  primary: 'bg-primary',
  success: 'bg-green-500',
  danger: 'bg-red-500',
  warning: 'bg-yellow-500',
  info: 'bg-blue-500',
  gray: 'bg-gray-500',
})[props.color])

const trackClass = computed(() => ({
  primary: 'bg-primary/15',
  success: 'bg-green-500/15',
  danger: 'bg-red-500/15',
  warning: 'bg-yellow-500/20',
  info: 'bg-blue-500/15',
  gray: 'bg-gray-500/15',
})[props.color])
</script>

<style scoped>
.ui-progress-indeterminate {
  width: 40%;
  animation: ui-progress-slide 1.4s cubic-bezier(0.65, 0, 0.35, 1) infinite;
}
@keyframes ui-progress-slide {
  0% { left: -40%; }
  100% { left: 100%; }
}
.ui-progress-striped {
  background-image: linear-gradient(
    45deg,
    rgba(255, 255, 255, 0.22) 25%, transparent 25%,
    transparent 50%, rgba(255, 255, 255, 0.22) 50%,
    rgba(255, 255, 255, 0.22) 75%, transparent 75%, transparent
  );
  background-size: 1rem 1rem;
}
.ui-progress-striped--animated {
  animation: ui-progress-stripes 0.8s linear infinite;
}
@keyframes ui-progress-stripes {
  from { background-position: 1rem 0; }
  to { background-position: 0 0; }
}
@media (prefers-reduced-motion: reduce) {
  .ui-progress-indeterminate { animation-duration: 3s; }
  .ui-progress-striped--animated { animation: none; }
}
</style>
