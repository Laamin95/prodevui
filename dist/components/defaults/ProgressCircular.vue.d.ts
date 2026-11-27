type Color = 'primary' | 'success' | 'danger' | 'warning' | 'info' | 'gray' | 'current';
type __VLS_Props = {
    modelValue?: number;
    max?: number;
    indeterminate?: boolean;
    /** Diameter: a preset or a number of pixels */
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number;
    /** Ring thickness in pixels (defaults to ~10% of the size) */
    width?: number;
    /** `current` inherits the text colour, e.g. inside a button */
    color?: Color;
    /** Show the percentage in the middle (or use the default slot) */
    showValue?: boolean;
    ariaLabel?: string;
};
declare var __VLS_1: {
    value: number;
    percent: number;
};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_1) => any;
};
declare const __VLS_base: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    size: "xs" | "sm" | "md" | "lg" | "xl" | number;
    color: Color;
    modelValue: number;
    max: number;
    ariaLabel: string;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
