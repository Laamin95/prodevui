import { roundedMap } from '../../lib/componentConfig';
type Color = 'primary' | 'success' | 'danger' | 'warning' | 'info' | 'gray';
type __VLS_Props = {
    /** Current value, from 0 to `max` */
    modelValue?: number;
    max?: number;
    /** Secondary, lighter bar (e.g. buffered amount) */
    buffer?: number;
    /** Unknown duration: shows a moving bar instead of a value */
    indeterminate?: boolean;
    color?: Color;
    size?: 'xs' | 'sm' | 'md' | 'lg';
    rounded?: keyof typeof roundedMap;
    /** Text above the bar, on the left */
    label?: string;
    /** Show the value above the bar, on the right */
    showValue?: boolean;
    /** Format the value shown by `showValue` */
    formatValue?: (value: number, max: number) => string;
    striped?: boolean;
    /** Animate the stripes (needs `striped`) */
    animated?: boolean;
    margin?: string;
};
declare const __VLS_export: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    rounded: keyof typeof roundedMap;
    size: "xs" | "sm" | "md" | "lg";
    color: Color;
    modelValue: number;
    max: number;
    buffer: number;
    margin: string;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
