import { roundedMap } from '../../lib/componentConfig';
type __VLS_Props = {
    /** `text` = line(s) of text, `rect` = block such as an image or card, `circle` = avatar */
    variant?: 'text' | 'rect' | 'circle';
    /** Number or CSS length; numbers are pixels */
    width?: number | string;
    /** Number or CSS length; numbers are pixels. For `circle` only `width` is needed */
    height?: number | string;
    /** Lines of text (variant `text`) */
    lines?: number;
    /** Width of the last line when `lines` > 1 */
    lastLineWidth?: string;
    rounded?: keyof typeof roundedMap;
    /** `pulse` fades, `wave` sweeps a highlight across, `none` is static */
    animation?: 'pulse' | 'wave' | 'none';
};
declare const __VLS_export: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    variant: "text" | "rect" | "circle";
    animation: "pulse" | "wave" | "none";
    lines: number;
    lastLineWidth: string;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
