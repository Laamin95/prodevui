type __VLS_Props = {
    modelValue: boolean;
    /** Edge the drawer slides in from */
    location?: 'right' | 'left' | 'top' | 'bottom' | 'start' | 'end';
    /** Width for left/right drawers, height for top/bottom. Numbers are pixels */
    size?: number | string;
    title?: string;
    subtitle?: string;
    /** Clicking the scrim or pressing Esc does not close it (the panel shakes instead) */
    persistent?: boolean;
    closebutton?: boolean;
    /** Dim the page behind the drawer */
    scrim?: boolean;
    /** Lock page scroll while open */
    lockScroll?: boolean;
    teleport?: boolean;
    zIndex?: string;
    panelClass?: string;
    headerClass?: string;
    contentClass?: string;
    footerClass?: string;
    /** Force a direction. By default the drawer follows the place it's used in */
    dir?: 'rtl' | 'ltr';
    /** `dv` also switches to right-to-left with the Thaana font */
    lang?: string;
};
declare function close(): void;
declare var __VLS_21: {}, __VLS_28: {
    close: typeof close;
}, __VLS_30: {
    close: typeof close;
};
type __VLS_Slots = {} & {
    header?: (props: typeof __VLS_21) => any;
} & {
    default?: (props: typeof __VLS_28) => any;
} & {
    footer?: (props: typeof __VLS_30) => any;
};
declare const __VLS_base: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    close: () => any;
    open: () => any;
    "update:modelValue": (value: boolean) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    onClose?: (() => any) | undefined;
    onOpen?: (() => any) | undefined;
    "onUpdate:modelValue"?: ((value: boolean) => any) | undefined;
}>, {
    size: number | string;
    location: "right" | "left" | "top" | "bottom" | "start" | "end";
    closebutton: boolean;
    scrim: boolean;
    lockScroll: boolean;
    teleport: boolean;
    zIndex: string;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
