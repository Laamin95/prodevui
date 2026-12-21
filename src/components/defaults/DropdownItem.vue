<template>
  <div
    @click="handleClick"
    :class="itemClasses"
    role="menuitem"
    :tabindex="disabled ? -1 : 0"
  >
    <!-- Prepend Icon -->
    <span v-if="($slots.prepend || prependIcon)" class="mr-2">
      <slot name="prepend">
        <Icon v-if="prependIcon" :name="prependIcon" type="outline" :size="iconSizes[props.size]" color="text-current" />
      </slot>
    </span>

    <!-- Label/Content -->
    <span class="flex-1">
      <slot>
        {{ label }}
      </slot>
    </span>

    <!-- Append Icon -->
    <span v-if="($slots.append || appendIcon)" class="ml-2">
      <slot name="append">
        <Icon
          v-if="appendIcon"
          :name="appendIcon"
          type="outline"
          :size="iconSizes[props.size]"
          stroke="currentColor"
          color="text-current"
        />
      </slot>
    </span>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { iconSizes, roundedMap } from '../../lib/componentConfig'

// Compact sizes specifically for dropdown items (smaller than button sizes)
const itemSizes = {
  xs:  'text-xs  px-2   py-1',
  sm:  'text-xs  px-2.5 py-1.5',
  md:  'text-sm  px-2.5 py-1.5',
  lg:  'text-sm  px-3   py-2',
  xl:  'text-base px-3  py-2.5',
}

const props = defineProps({
    disabled: { type: Boolean, default: false },
    active: { type: Boolean, default: false },
    dense: { type: Boolean, default: false },
    rounded: {
        type: String,
        default: 'lg' // none | sm | md | lg | xl | full
    },
    label: {
      type: String,
      default: ''
    },
    icon: {
      type: String,
      default: ''
    },
    size: {
      type: String,
      default: 'md' // xs | sm | md | lg | xl
    },
    prependIcon: {
      type: String,
      default: ''
    },
    appendIcon: {
      type: String,
      default: ''
    },
    color: {
      type: String,
      default: 'primary'
    },
})

const emit = defineEmits(['select'])

const itemClasses = computed(() => [
  'relative flex cursor-pointer select-none items-center gap-2',
  'outline-none transition-colors',
  roundedMap[props.rounded],
  itemSizes[props.size] ?? itemSizes.md,
  props.disabled
    ? 'pointer-events-none opacity-50'
    : 'hover:bg-color-1 ui-text-color focus:bg-color-2',
  props.active ? 'bg-color-2 ui-text-color' : '',
])

const handleClick = () => {
  if (!props.disabled) {
    emit('select')
  }
}

</script>