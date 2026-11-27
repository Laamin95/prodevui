<template>
  <Teleport to="body" :disabled="!teleport">
    <div v-if="mounted" v-bind="teleportAttrs" class="fixed inset-0" :class="[zIndex, !scrim && 'pointer-events-none']" :aria-hidden="!show">
      <!-- Scrim -->
      <Transition name="ui-drawer-fade" appear>
        <div
          v-if="show && scrim"
          class="absolute inset-0 bg-black/30 backdrop-blur-[1px]"
          @click="attemptClose"
        />
      </Transition>

      <!-- Panel -->
      <Transition :name="`ui-drawer-${side}`" appear @after-leave="mounted = false">
        <aside
          v-if="show"
          ref="panel"
          role="dialog"
          :aria-modal="scrim ? 'true' : undefined"
          :aria-labelledby="title ? titleId : undefined"
          tabindex="-1"
          class="pointer-events-auto absolute flex flex-col ui-bg-color ui-text-color shadow-2xl outline-none"
          :class="[placementClass, borderClass, shake && 'animate-shake', panelClass]"
          :style="sizeStyle"
          @keydown="onKeydown"
        >
          <header
            v-if="title || $slots.header || closebutton"
            class="flex shrink-0 items-center gap-3 border-b border-color-3 px-5 py-4"
            :class="headerClass"
          >
            <div class="min-w-0 flex-1">
              <slot name="header">
                <h2 :id="titleId" class="truncate text-lg font-semibold">{{ title }}</h2>
                <p v-if="subtitle" class="mt-0.5 text-sm ui-text-secondary">{{ subtitle }}</p>
              </slot>
            </div>
            <button
              v-if="closebutton"
              type="button"
              class="-me-1 grid h-8 w-8 shrink-0 place-items-center rounded-md ui-text-secondary transition-colors hover:bg-black/5 dark:hover:bg-white/10"
              aria-label="Close"
              @click="close"
            >
              <Icon name="x-mark" type="outline" :size="20" />
            </button>
          </header>

          <div class="min-h-0 flex-1 overflow-y-auto px-5 py-4" :class="contentClass">
            <slot :close="close" />
          </div>

          <footer v-if="$slots.footer" class="flex shrink-0 items-center justify-end gap-2 border-t border-color-3 px-5 py-3" :class="footerClass">
            <slot name="footer" :close="close" />
          </footer>
        </aside>
      </Transition>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import Icon from '../icons/Icon.vue'
import { useDeclaredParent, useTeleportDir } from '../../lib/core/useTeleportDir'

const props = withDefaults(defineProps<{
  modelValue: boolean
  /** Edge the drawer slides in from */
  location?: 'right' | 'left' | 'top' | 'bottom' | 'start' | 'end'
  /** Width for left/right drawers, height for top/bottom. Numbers are pixels */
  size?: number | string
  title?: string
  subtitle?: string
  /** Clicking the scrim or pressing Esc does not close it (the panel shakes instead) */
  persistent?: boolean
  closebutton?: boolean
  /** Dim the page behind the drawer */
  scrim?: boolean
  /** Lock page scroll while open */
  lockScroll?: boolean
  teleport?: boolean
  zIndex?: string
  panelClass?: string
  headerClass?: string
  contentClass?: string
  footerClass?: string
  /** Force a direction. By default the drawer follows the place it's used in */
  dir?: 'rtl' | 'ltr'
  /** `dv` also switches to right-to-left with the Thaana font */
  lang?: string
}>(), {
  location: 'right',
  size: 400,
  closebutton: true,
  scrim: true,
  lockScroll: true,
  teleport: true,
  zIndex: 'z-50',
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  open: []
  close: []
}>()

const show = computed({
  get: () => props.modelValue,
  set: v => emit('update:modelValue', v),
})

// Keep the wrapper mounted until the leave transition finishes
const mounted = ref(props.modelValue)

// Teleported to <body>: carry the direction, language and font of where it's used
const { sync: syncDir, isRtl, teleportAttrs } = useTeleportDir(useDeclaredParent(), () => ({ dir: props.dir, lang: props.lang }))
const panel = ref<HTMLElement>()
const shake = ref(false)
const titleId = `ui-drawer-title-${Math.random().toString(36).slice(2, 9)}`
let lastFocused: HTMLElement | null = null
let prevOverflow = ''

// start/end follow the text direction; left/right/top/bottom are fixed edges
const side = computed(() =>
  props.location === 'start' ? (isRtl.value ? 'right' : 'left')
    : props.location === 'end' ? (isRtl.value ? 'left' : 'right')
      : props.location,
)
const horizontal = computed(() => side.value === 'left' || side.value === 'right')
const sizeCss = computed(() => (typeof props.size === 'number' ? `${props.size}px` : props.size))
const sizeStyle = computed(() =>
  horizontal.value ? { width: `min(${sizeCss.value}, 100vw)` } : { height: `min(${sizeCss.value}, 100dvh)` },
)
const placementClass = computed(() => ({
  right: 'inset-y-0 right-0',
  left: 'inset-y-0 left-0',
  top: 'inset-x-0 top-0',
  bottom: 'inset-x-0 bottom-0 rounded-t-2xl',
})[side.value])
const borderClass = computed(() => ({
  right: 'border-l border-color-3',
  left: 'border-r border-color-3',
  top: 'border-b border-color-3',
  bottom: 'border-t border-color-3',
})[side.value])

function close() {
  show.value = false
}

function attemptClose() {
  if (props.persistent) {
    shake.value = true
    setTimeout(() => (shake.value = false), 400)
    return
  }
  close()
}

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    e.stopPropagation()
    attemptClose()
    return
  }
  // Keep Tab focus inside the drawer
  if (e.key === 'Tab' && panel.value) {
    const items = Array.from(panel.value.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(el => el.offsetParent !== null)
    if (!items.length) { e.preventDefault(); return }
    const first = items[0]!, last = items[items.length - 1]!
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
  }
}

function lock(on: boolean) {
  if (!props.lockScroll || typeof document === 'undefined') return
  if (on) {
    prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = prevOverflow
  }
}

watch(
  () => props.modelValue,
  async open => {
    if (open) {
      syncDir()
      mounted.value = true
      lastFocused = document.activeElement as HTMLElement | null
      lock(true)
      emit('open')
      await nextTick()
      panel.value?.focus()
    } else {
      lock(false)
      emit('close')
      lastFocused?.focus?.()
    }
  },
  { immediate: false },
)

if (props.modelValue && typeof document !== 'undefined') lock(true)
onMounted(() => { if (props.modelValue) syncDir() })
onBeforeUnmount(() => { if (props.modelValue) lock(false) })
</script>

<style scoped>
.ui-drawer-fade-enter-active, .ui-drawer-fade-leave-active { transition: opacity 0.25s ease; }
.ui-drawer-fade-enter-from, .ui-drawer-fade-leave-to { opacity: 0; }

.ui-drawer-right-enter-active, .ui-drawer-right-leave-active,
.ui-drawer-left-enter-active, .ui-drawer-left-leave-active,
.ui-drawer-top-enter-active, .ui-drawer-top-leave-active,
.ui-drawer-bottom-enter-active, .ui-drawer-bottom-leave-active {
  transition: transform 0.3s cubic-bezier(0.32, 0.72, 0, 1);
}
.ui-drawer-right-enter-from, .ui-drawer-right-leave-to { transform: translateX(100%); }
.ui-drawer-left-enter-from, .ui-drawer-left-leave-to { transform: translateX(-100%); }
.ui-drawer-top-enter-from, .ui-drawer-top-leave-to { transform: translateY(-100%); }
.ui-drawer-bottom-enter-from, .ui-drawer-bottom-leave-to { transform: translateY(100%); }

@media (prefers-reduced-motion: reduce) {
  [class*='ui-drawer-'] { transition-duration: 0.01ms !important; }
}
</style>
