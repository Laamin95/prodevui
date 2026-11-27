import { computed, getCurrentInstance, ref, toValue, type MaybeRefOrGetter } from 'vue'
import { globalRtl } from '../rtl/rtl'

/**
 * Content teleported to <body> (menus, calendars, drawers, dialogs) loses the
 * direction, language and Thaana font of the place it was opened from, because
 * <body> is not inside that element. This works out what they should be and
 * returns attributes to put on the teleported root.
 *
 * Resolution order:
 *   1. Explicit props: dir="rtl" / lang="dv" (and their ltr / en opposites)
 *   2. The anchor element's own computed direction and nearest [lang]
 *   3. The global RTL setting (setRtl)
 *
 * Call `sync()` just before opening, so it reads the anchor's current context.
 */
export function useTeleportDir(
  anchor: MaybeRefOrGetter<HTMLElement | null | undefined>,
  explicit: () => { dir?: string | null; lang?: string | null } = () => ({}),
) {
  const dir = ref<'rtl' | 'ltr'>(globalRtl.value ? 'rtl' : 'ltr')
  const lang = ref('')

  function sync() {
    const e = explicit()
    let d = e.dir === 'rtl' || e.lang === 'dv' ? 'rtl' : e.dir === 'ltr' || e.lang === 'en' ? 'ltr' : ''
    let l = e.lang || (e.dir === 'rtl' ? 'dv' : e.dir === 'ltr' ? 'en' : '')

    const el = toValue(anchor)
    if (el && typeof window !== 'undefined') {
      if (!d) d = getComputedStyle(el).direction === 'rtl' ? 'rtl' : 'ltr'
      if (!l) l = el.closest('[lang]')?.getAttribute('lang') ?? ''
    }
    dir.value = (d || (globalRtl.value ? 'rtl' : 'ltr')) as 'rtl' | 'ltr'
    lang.value = l
  }

  const isRtl = computed(() => dir.value === 'rtl')

  /** Bind on the teleported root: v-bind="teleportAttrs" */
  const teleportAttrs = computed(() => ({
    dir: dir.value,
    lang: lang.value || undefined,
    class: lang.value === 'dv' ? 'dhivehi' : undefined,
  }))

  return { dir, lang, isRtl, sync, teleportAttrs }
}

/**
 * For components whose whole template is a <Teleport> (Overlay, Drawer).
 * Vue leaves a placeholder node where the teleport was declared; its parent
 * element is the context the component was used in.
 */
export function useDeclaredParent() {
  const instance = getCurrentInstance()
  return () => ((instance?.proxy?.$el as Node | null)?.parentElement ?? null)
}
