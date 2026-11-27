<template>
  <div
    ref="timelineRoot"
    class="relative ui-text-color"
    :class="[
      direction === 'vertical' ? 'py-2' : 'py-6 px-2'
    ]"
  >
    <!--
      Rail line — one element spanning the whole timeline.

      Skipped when `segmented`, which draws a separate run of line beneath
      each dot instead. That costs a few more nodes but buys two things a
      single rail cannot do: a per-item colour (so the line itself can show
      progress) and a line that stops at the last dot rather than running on
      to the foot of the container.
    -->
    <div
      v-if="!segmented"
      :class="[
        'absolute top-0 bottom-0 w-0.5 bg-color-4',
        direction === 'vertical' && side === 'both' ? 'left-1/2 -translate-x-1/2' : '',
        direction === 'horizontal' ? 'left-0 right-0 h-0.5 w-full' : 'h-full',
        lineStyle === 'dashed' ? 'timeline-dashed-line' : ''
      ]"
      :style="{
        top: direction === 'horizontal' ? `calc(24px + (${dotSizePx}px / 2))` : '0',
        ...(direction === 'vertical' && side === 'one'
          ? (isRtl ? { right: `${dotSizePx / 2 - 1}px` } : { left: `${dotSizePx / 2 - 1}px` })
          : {})
      }"
    ></div>

    <!-- Vertical items -->
    <div v-if="direction === 'vertical'" class="block">
      <div
        v-for="(item, i) in items"
        :key="item.id ?? i"
        :class="[
          'relative clear-both',
          condensed ? 'mb-3' : 'mb-6'
        ]"
      >
        <!-- This item's run of line, when the rail is drawn per item. -->
        <div
          v-if="segmented && i < items.length - 1"
          :class="['absolute w-0.5', item.lineClass || 'bg-color-3']"
          :style="{
            // From the bottom of this dot to the top of the next one: the next
            // dot sits 0.5rem below its item's top, past the gap between items.
            top: `calc(0.5rem + ${dotSizePx}px)`,
            bottom: `calc(-${condensed ? 12 : 24}px - 0.5rem)`,
            ...(side === 'one'
              ? (isRtl ? { right: `${dotSizePx / 2 - 1}px` } : { left: `${dotSizePx / 2 - 1}px` })
              : { left: '50%', transform: 'translateX(-50%)' })
          }"
        ></div>

        <!-- Dot. The slot replaces it outright, so the caller can put a tick,
             an icon or a number inside one — set `dot-size` to its pixel size
             and the rail and card stay lined up with it. -->
        <div
          v-if="hasDotSlot"
          :class="[
            'absolute z-10 flex items-center justify-center',
            side === 'one' ? (isRtl ? 'right-0' : 'left-0') : 'left-1/2 -translate-x-1/2'
          ]"
          :style="{ top: '0.5rem' }"
        >
          <slot name="dot" :item="item" :index="i" />
        </div>
        <div
          v-else
          :class="[
            'absolute rounded-full border border-solid shadow-sm',
            statusColor(item),
            side === 'one' ? (isRtl ? 'right-0' : 'left-0') : 'left-1/2 -translate-x-1/2'
          ]"
          :style="{
            width: dotSizePx + 'px',
            height: dotSizePx + 'px',
            borderColor: 'var(--color-1)',
            top: '0.5rem'
          }"
        ></div>

        <!-- Content card -->
        <div
          :class="[
            'border border-color-2 shadow-sm rounded-md py-3 px-4 transition-all',
            'align-' + align,
            clickable ? 'cursor-pointer hover:shadow-md' : '',
            elevation === 0 ? 'shadow-none' : elevation === 1 ? 'shadow-sm' : elevation === 2 ? 'shadow-md' : 'shadow-lg',
            item.cardClass
          ]"
          :style="{
            background: 'var(--color-1)',
            ...cardOffset(i),
            ...(item.cardStyle || {})
          }"
          role="group"
          tabindex="0"
          @click="emit('item-click', { item, index: i })"
          @keydown.enter.prevent="emit('item-click', { item, index: i })"
          @keydown.space.prevent="emit('item-click', { item, index: i })"
        >
          <template v-if="hasItemSlot">
            <slot name="item" :item="item" :index="i" />
          </template>

          <template v-else-if="hasDefaultSlot">
            <slot :item="item" :index="i" />
          </template>

          <template v-else>
            <div v-if="item.title" class="font-semibold mb-1">{{ item.title }}</div>
            <div v-if="item.time" class="text-secondary text-xs mb-2">{{ item.time }}</div>
            <div v-if="item.content" class="text-sm">{{ item.content }}</div>
          </template>
        </div>
      </div>
    </div>

    <!-- Horizontal items -->
    <div v-else class="flex gap-6 items-start justify-between relative" :class="[equalizeCards ? 'items-stretch' : '']">
      <div
        v-for="(item, i) in items"
        :key="item.id ?? i"
        class="relative flex flex-col flex-1 pt-6"
      >
        <!-- Dot -->
        <div
          v-if="hasDotSlot"
          class="absolute z-10 flex items-center justify-center left-1/2 -translate-x-1/2 top-0"
        >
          <slot name="dot" :item="item" :index="i" />
        </div>
        <div
          v-else
          :class="[
            'absolute rounded-full border border-solid shadow-sm left-1/2 -translate-x-1/2 top-0',
            statusColor(item)
          ]"
          :style="{
            width: dotSizePx + 'px',
            height: dotSizePx + 'px',
            borderColor: 'var(--color-1)'
          }"
        ></div>

        <!-- Content card -->
        <div
          :class="[
            'border border-solid border-color rounded-md py-3 px-4 mt-4 transition-all',
            'align-' + align,
            elevation === 0 ? 'shadow-none' : elevation === 1 ? 'shadow-sm' : elevation === 2 ? 'shadow-md' : 'shadow-lg',
            equalizeCards ? 'flex-1' : '',
            item.cardClass
          ]"
          :style="{ background: 'var(--color-2)', ...(item.cardStyle || {}) }"
          role="group"
          tabindex="0"
          @click="emit('item-click', { item, index: i })"
          @keydown.enter.prevent="emit('item-click', { item, index: i })"
          @keydown.space.prevent="emit('item-click', { item, index: i })"
        >
          <template v-if="hasItemSlot">
            <slot name="item" :item="item" :index="i" />
          </template>
          <template v-else-if="hasDefaultSlot">
            <slot :item="item" :index="i" />
          </template>
          <template v-else>
            <div v-if="item.title" class="font-semibold mb-1">{{ item.title }}</div>
            <div v-if="item.time" class="text-secondary text-xs mb-2">{{ item.time }}</div>
            <div v-if="item.content" class="text-sm">{{ item.content }}</div>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { computed, inject, ref, useSlots } from 'vue'

  import { useInheritedRtl } from '../../lib/core/useInheritedRtl'
  const { language } = inject('i18n', { language: ref('en'), t: (key) => key, setLanguage: () => {} })

  const props = defineProps({
    items: {
      type: Array,
      default: () => []
    },
    direction: {
      type: String,
      default: 'vertical'
    },
    side: {
      type: String,
      default: 'both'
    },
    align: {
      type: String,
      default: 'start'
    },
    alternate: {
      type: Boolean,
      default: true
    },
    rtl: {
      type: Boolean,
      // undefined = follow the page / surrounding direction
      default: undefined
    },
    lineStyle: {
      type: String,
      default: 'solid'
    },
    dotShape: {
      type: String,
      default: 'circle'
    },
    /**
     * 'sm' | 'md' | 'lg', or a number of pixels. Pass the pixel size when
     * using the #dot slot so the rail and the card offset line up with
     * whatever the slot renders.
     */
    dotSize: {
      type: [String, Number],
      default: 'lg'
    },
    /**
     * Draw the rail as a separate run of line beneath each dot rather than
     * one element behind the whole timeline. Lets an item colour its own
     * segment through `item.lineClass`, and stops the line at the last dot.
     */
    segmented: {
      type: Boolean,
      default: false
    },
    clickable: {
      type: Boolean,
      default: false
    },
    condensed: {
      type: Boolean,
      default: false
    },
    elevation: {
      type: [Number, String],
      default: 1
    },
    equalizeCards: {
      type: Boolean,
      default: true
    },
    gap: {
      type: Number,
      default: 30
    }
  })

  // Follows setRtl() and any dir="rtl" wrapper; the rtl prop forces it either way
  const timelineRoot = ref(null)
  const isRtl = useInheritedRtl(timelineRoot, () => props.rtl)

  // Slots detection for card content customization
  const slots = useSlots()
  const hasItemSlot = computed(() => !!slots.item)
  const hasDefaultSlot = computed(() => !!slots.default)
  const hasDotSlot = computed(() => !!slots.dot)

  // Vertical line position and dot offsets. A number (or a numeric string) is
  // taken as a pixel size, which is what a #dot slot needs so the rail and the
  // card offset follow whatever it renders.
  const dotSizePx = computed(() => {
    const n = Number(props.dotSize)
    if (props.dotSize !== '' && props.dotSize !== null && !Number.isNaN(n)) return n
    return props.dotSize === 'sm' ? 10 : props.dotSize === 'lg' ? 16 : 12
  })
  const gapPx = computed(() => props.gap ?? 16)

  function itemSide(index) {
    if (props.direction === 'horizontal') return 'bottom'
    if (props.side === 'one') {
      return isRtl.value ? 'right' : 'left'
    }
    const left = props.alternate ? index % 2 === 0 : true
    const logical = left ? 'left' : 'right'
    return isRtl.value ? (logical === 'left' ? 'right' : 'left') : logical
  }

  /** Where the card sits relative to the rail. Not to be confused with an
   *  item's own `cardStyle`, which is merged in after this. */
  function cardOffset(index) {
    if (props.direction === 'horizontal') return {}
    if (props.side === 'one') {
      return {
        maxWidth: '100%',
        marginLeft: '0',
        marginRight: '0',
        marginInlineStart: gapPx.value + 'px',
        marginInlineEnd: '0'
      }
    }
    const side = itemSide(index)
    if (side === 'left') {
      return {
        maxWidth: '50%',
        marginLeft: '0',
        marginRight: 'calc(50% + 16px)'
      }
    }
    return {
      maxWidth: '50%',
      marginRight: '0',
      marginLeft: 'calc(50% + 16px)'
    }
  }

  function statusColor(item) {
    const s = item.status ?? 'default'
    switch (s) {
      case 'primary':
        return 'bg-primary'
      case 'success':
        return 'bg-success'
      case 'warning':
        return 'bg-warning'
      case 'error':
        return 'bg-error'
      case 'info':
        return 'bg-info'
      default:
        return 'bg-color-4'
    }
  }

  const emit = defineEmits(['item-click'])
</script>

<style scoped>
  .timeline-dashed-line {
    background-image: linear-gradient(180deg, currentColor 50%, transparent 50%);
    background-size: 2px 8px;
    background-repeat: repeat-y;
    background-color: transparent;
  }

  .timeline-dashed-line[style*="horizontal"] {
    background-image: repeating-linear-gradient(
      90deg,
      currentColor 0,
      currentColor 4px,
      transparent 4px,
      transparent 8px
    );
    background-size: auto;
    background-repeat: repeat-x;
  }

  .align-start {
    text-align: left;
  }

  .align-center {
    text-align: center;
  }

  .align-end {
    text-align: right;
  }

  :dir(rtl) .align-start {
    text-align: right;
  }

  :dir(rtl) .align-end {
    text-align: left;
  }
</style>
