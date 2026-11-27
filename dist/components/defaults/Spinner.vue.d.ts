type __VLS_Props = {
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number;
    width?: number;
    /** `current` inherits the surrounding text colour */
    color?: 'primary' | 'success' | 'danger' | 'warning' | 'info' | 'gray' | 'current';
    /** Text next to the spinner, also used as its accessible name */
    label?: string;
};
declare const __VLS_export: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    size: "xs" | "sm" | "md" | "lg" | "xl" | number;
    color: "primary" | "success" | "danger" | "warning" | "info" | "gray" | "current";
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
