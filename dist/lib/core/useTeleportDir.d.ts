import { MaybeRefOrGetter } from 'vue';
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
export declare function useTeleportDir(anchor: MaybeRefOrGetter<HTMLElement | null | undefined>, explicit?: () => {
    dir?: string | null;
    lang?: string | null;
}): {
    dir: import('vue').Ref<"rtl" | "ltr", "rtl" | "ltr">;
    lang: import('vue').Ref<string, string>;
    isRtl: import('vue').ComputedRef<boolean>;
    sync: () => void;
    teleportAttrs: import('vue').ComputedRef<{
        dir: "rtl" | "ltr";
        lang: string | undefined;
        class: string | undefined;
    }>;
};
/**
 * For components whose whole template is a <Teleport> (Overlay, Drawer).
 * Vue leaves a placeholder node where the teleport was declared; its parent
 * element is the context the component was used in.
 */
export declare function useDeclaredParent(): () => HTMLElement | null;
