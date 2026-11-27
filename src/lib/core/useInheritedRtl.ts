import { computed, onMounted, ref, toValue, type MaybeRefOrGetter } from 'vue'
import { globalRtl } from '../rtl/rtl'

// One observer for the whole page: bumps a counter whenever any `dir` attribute
// changes, so every component using this re-reads its direction.
const dirTick = ref(0)
let observing = false
function ensureObserver() {
  if (observing || typeof MutationObserver === 'undefined' || typeof document === 'undefined') return
  observing = true
  new MutationObserver(() => dirTick.value++).observe(document.documentElement, {
    attributes: true,
    subtree: true,
    attributeFilter: ['dir'],
  })
}

/**
 * Whether a component sits in a right-to-left context.
 *
 * An explicit value (e.g. an `rtl` prop) wins. Otherwise it reads the computed
 * direction of the component's parent element, so it follows `setRtl()` on the
 * page as well as a local `<div dir="rtl">` around it.
 *
 * @param el       the component's root element (a template ref or getter)
 * @param explicit returns true/false to force a direction, or undefined/null to inherit
 */
export function useInheritedRtl(
  el: MaybeRefOrGetter<Element | null | undefined>,
  explicit: () => boolean | null | undefined = () => undefined,
) {
  const mounted = ref(false)
  onMounted(() => {
    ensureObserver()
    mounted.value = true
  })

  return computed(() => {
    const forced = explicit()
    if (typeof forced === 'boolean') return forced
    // dependencies that should trigger a re-read
    void dirTick.value
    void globalRtl.value
    if (!mounted.value) return globalRtl.value
    const parent = toValue(el)?.parentElement
    if (!parent) return globalRtl.value
    return getComputedStyle(parent).direction === 'rtl'
  })
}
