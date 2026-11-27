<template>
  <span class="inline-flex items-center gap-2 align-middle" role="status">
    <ProgressCircular indeterminate :size="size" :width="width" :color="color" :aria-label="label || 'Loading'" />
    <span v-if="label" class="text-sm ui-text-secondary">{{ label }}</span>
  </span>
</template>

<script setup lang="ts">
import ProgressCircular from './ProgressCircular.vue'

withDefaults(defineProps<{
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number
  width?: number
  /** `current` inherits the surrounding text colour */
  color?: 'primary' | 'success' | 'danger' | 'warning' | 'info' | 'gray' | 'current'
  /** Text next to the spinner, also used as its accessible name */
  label?: string
}>(), {
  size: 'sm',
  color: 'primary',
})
</script>
