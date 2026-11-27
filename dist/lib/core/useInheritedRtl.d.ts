import { MaybeRefOrGetter } from 'vue';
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
export declare function useInheritedRtl(el: MaybeRefOrGetter<Element | null | undefined>, explicit?: () => boolean | null | undefined): import('vue').ComputedRef<boolean>;
