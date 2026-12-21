import { shallowRef as Pt, ref as P, triggerRef as vt, readonly as Ot, reactive as et, inject as Oe, computed as s, createElementBlock as o, openBlock as n, normalizeClass as c, createCommentVNode as v, createElementVNode as m, renderSlot as A, createBlock as Q, unref as G, toDisplayString as T, createTextVNode as fe, Fragment as oe, renderList as ue, withModifiers as _, createVNode as q, Transition as he, withCtx as Z, provide as ut, toRef as _e, resolveComponent as ye, normalizeStyle as le, onMounted as Te, onBeforeUnmount as ze, withDirectives as Ve, vShow as je, watch as ge, defineComponent as ke, useSlots as lt, useAttrs as Et, defineAsyncComponent as ot, normalizeProps as Dt, guardReactiveProps as Lt, resolveDynamicComponent as Ne, nextTick as Me, Teleport as He, withKeys as pe, vModelText as ct, createSlots as We, onUpdated as jt, isRef as pt, createStaticVNode as Nt, mergeProps as be, getCurrentInstance as Rt, toHandlers as ft } from "vue";
import { vOnClickOutside as St } from "@vueuse/components";
import { VueDatePicker as Ut } from "@vuepic/vue-datepicker";
const dt = {
  required: (e) => !!e || "This field is required.",
  email: (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) || "Invalid email address.",
  min: (e) => (a) => a && a.length >= e || `Minimum length is ${e} characters.`,
  max: (e) => (a) => a && a.length <= e || `Maximum length is ${e} characters.`,
  numeric: (e) => !isNaN(parseFloat(e)) && isFinite(e) || "This field must be a number.",
  nid: (e) => (a) => e === "mv" ? /^A\d{6}$/.test(a) || "NID must start with A followed by 6 digits for Maldives" : !0,
  customPattern: (e, a, t = "Invalid format.") => (l) => e() ? new RegExp(a).test(l) || t : !0
}, Ht = {
  install(e) {
    e.config.globalProperties.$rules = dt, e.provide("validationRules", dt);
  }
}, Wt = {
  buttons: {
    submit: "Submit",
    cancel: "Cancel",
    save: "Save",
    add: "Add",
    ok: "OK",
    print: "Print",
    download: "Download",
    yes: "Yes",
    no: "No",
    delete: "Delete",
    edit: "Edit",
    close: "Close",
    search: "Search"
  },
  placeholders: {
    search: "Search...",
    select: "Select an option"
  },
  labels: {
    name: "Name",
    email: "Email",
    password: "Password"
  }
}, Ft = (e) => {
  let a = Wt;
  for (const t of e.split(".")) a = a?.[t];
  return a || e;
}, qt = () => ({ t: Ft }), Kt = {
  install(e) {
    const { t: a } = qt();
    e.provide("i18n", { t: a }), e.config.globalProperties.$t = a;
  }
}, mt = {
  xs: "text-xs px-2 py-1 ",
  sm: "text-sm px-3 py-1 ",
  md: "text-base-1 px-4 py-1.5",
  lg: "text-md px-5 py-[8px]",
  xl: "text-lg px-6 py-2"
}, Pe = {
  xs: 14,
  sm: 16,
  md: 18,
  lg: 20,
  xl: 24
}, xe = {
  none: "rounded-none",
  d: "rounded-default",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  "2xl": "rounded-2xl",
  "3xl": "rounded-3xl",
  full: "rounded-full"
}, Ke = {
  primary: {
    contained: "bg-primary text-white transition-colors hover:bg-primary/90 border border-primary shadow-sm shadow-primary/10",
    outlined: "border border-primary/20 text-primary bg-white transition-colors hover:bg-primary/10 shadow-sm shadow-primary/10",
    text: "text-primary bg-transparent transition-colors hover:text-primary/80",
    tonal: "bg-primary/10 text-primary transition-colors hover:bg-primary/20 shadow-sm shadow-primary/10",
    white: "bg-white border border-white text-primary transition-colors hover:bg-primary/5 shadow-sm shadow-primary/10"
  },
  success: {
    contained: "bg-green-500 text-white transition-colors hover:bg-green-600",
    outlined: "border border-green-500 text-green-500 bg-transparent transition-colors hover:bg-green-100",
    text: "text-green-500 bg-transparent transition-colors hover:text-green-400",
    tonal: "bg-green-100 text-green-500 transition-colors hover:bg-green-100",
    white: "bg-white border border-white text-green-500 transition-colors hover:bg-green-50 shadow-sm"
  },
  danger: {
    contained: "bg-red-500 text-white transition-colors hover:bg-red-600",
    outlined: "border border-red-500 text-red-500 bg-transparent transition-colors hover:bg-red-100",
    text: "text-red-500 bg-transparent transition-colors hover:text-red-400",
    tonal: "bg-red-100 text-red-500 transition-colors hover:bg-red-100",
    white: "bg-white border border-white text-red-500 transition-colors hover:bg-red-50 shadow-sm"
  },
  warning: {
    contained: "bg-yellow-500 text-white transition-colors hover:bg-yellow-600",
    outlined: "border border-yellow-500 text-yellow-500 bg-transparent transition-colors hover:bg-yellow-100",
    text: "text-yellow-500 bg-transparent transition-colors hover:text-yellow-400",
    tonal: "bg-yellow-100 text-yellow-500 transition-colors hover:bg-yellow-100",
    white: "bg-white border border-white text-yellow-500 transition-colors hover:bg-yellow-50 shadow-sm"
  },
  info: {
    contained: "bg-blue-500 text-white transition-colors hover:bg-blue-600",
    outlined: "border border-blue-500 text-blue-500 bg-transparent transition-colors hover:bg-blue-100",
    text: "text-blue-500 bg-transparent transition-colors hover:text-blue-400",
    tonal: "bg-blue-100 text-blue-500 transition-colors hover:bg-blue-100",
    white: "bg-white border border-white text-blue-500 transition-colors hover:bg-blue-50 shadow-sm"
  },
  gray: {
    contained: "bg-gray-500 dark:bg-gray-800 text-gray-50  transition-colors hover:bg-gray-600 dark:hover:bg-gray-700",
    outlined: "border border-gray-500 text-gray-500 bg-transparent transition-colors hover:bg-gray-100",
    text: "text-gray-500 bg-transparent transition-colors hover:text-gray-400",
    tonal: "bg-gray-100 text-gray-500 transition-colors hover:bg-gray-100",
    white: "bg-white border border-white text-gray-500 transition-colors hover:bg-gray-50 shadow-sm"
  },
  disable: {
    contained: "bg-gray-200 text-white transition-colors",
    outlined: "border border-gray-400 text-gray-400 bg-transparent transition-colors",
    text: "text-gray-400 bg-transparent transition-colors",
    tonal: "bg-gray-400 text-gray-400 transition-colors",
    white: "bg-white border border-white text-gray-400 transition-colors"
  }
}, Gt = {
  none: "",
  xs: "h-6",
  sm: "h-8",
  md: "h-10",
  lg: "h-12",
  xl: "h-14"
}, Yt = {
  sm: "rounded-t-sm",
  md: "rounded-t-md",
  lg: "rounded-t-lg",
  xl: "rounded-t-xl",
  "2xl": "rounded-t-2xl",
  "3xl": "rounded-t-3xl",
  full: "rounded-t-full",
  default: "rounded-t-lg"
}, Xt = {
  sm: "rounded-b-sm",
  md: "rounded-b-md",
  lg: "rounded-b-lg",
  xl: "rounded-b-xl",
  "2xl": "rounded-b-2xl",
  "3xl": "rounded-b-3xl",
  full: "rounded-b-full",
  default: "rounded-b-lg"
}, tt = (e) => e ? typeof e == "string" ? e : e.en ?? e : "";
function ht(e) {
  const a = e.value, l = typeof a == "object" && a !== null && ("text" in a || "placement" in a || "arrow" in a || "openOnHover" in a || "showDelay" in a || "hideDelay" in a || "disabled" in a);
  return {
    text: typeof a == "string" ? a : l && "text" in a ? a.text : l ? "default tooltip" : a,
    placement: l && a.placement ? a.placement : "top",
    arrow: l && a.arrow !== void 0 ? !!a.arrow : !0,
    openOnHover: l && a.openOnHover !== void 0 ? !!a.openOnHover : !0,
    openOnFocus: l && a.openOnFocus !== void 0 ? !!a.openOnFocus : !0,
    openOnClick: l && a.openOnClick !== void 0 ? !!a.openOnClick : !1,
    showDelay: l && a.showDelay !== void 0 ? Number(a.showDelay) : 80,
    hideDelay: l && a.hideDelay !== void 0 ? Number(a.hideDelay) : 80,
    offset: l && a.offset ? a.offset : { x: 0, y: 0 },
    disabled: l && a.disabled !== void 0 ? !!a.disabled : !1
  };
}
function bt(e, a) {
  return !(a?.hover || a?.click || a?.focus) ? e : {
    ...e,
    openOnHover: !!a.hover,
    openOnClick: !!a.click,
    openOnFocus: !!a.focus
  };
}
function xt(e, a) {
  if (!a) return e;
  const l = ["top", "bottom", "left", "right"].find((r) => a[r]);
  return l ? { ...e, placement: l } : e;
}
function Ct(e) {
  return e && tt(e) || "empty-tooltip";
}
function Jt(e) {
  if (e.tooltipEl) return;
  const a = document.createElement("div");
  a.className = "vts-tooltip", a.setAttribute("role", "tooltip"), a.style.position = "absolute", a.style.top = "-9999px", a.style.left = "-9999px", a.style.visibility = "hidden", a.style.zIndex = "var(--vts-z-tooltip, 1000)";
  const t = document.createElement("div");
  if (t.className = "vts-tooltip-content", t.textContent = Ct(e.options.text), a.appendChild(t), e.options.arrow) {
    const l = document.createElement("div");
    l.className = "vts-tooltip-arrow", a.appendChild(l), e.arrowEl = l;
  }
  document.body.appendChild(a), e.tooltipEl = a;
}
function Qt(e) {
  if (!e.tooltipEl) return;
  const a = e.tooltipEl.querySelector(".vts-tooltip-content");
  a && (a.textContent = Ct(e.options.text));
}
function $t(e, a) {
  if (!a.tooltipEl) return;
  const t = a.tooltipEl, l = e.getBoundingClientRect(), r = t.getBoundingClientRect(), i = window.scrollX || window.pageXOffset, h = window.scrollY || window.pageYOffset, y = a.options.placement || "top", I = a.options.offset?.x ?? 0, z = a.options.offset?.y ?? 0, f = a.options.arrow ? 8 : 0;
  let p = 0, d = 0;
  switch (y) {
    case "top":
      p = l.top + h - r.height - f - z, d = l.left + i + l.width / 2 - r.width / 2 + I;
      break;
    case "bottom":
      p = l.bottom + h + f + z, d = l.left + i + l.width / 2 - r.width / 2 + I;
      break;
    case "left":
      p = l.top + h + l.height / 2 - r.height / 2 + z, d = l.left + i - r.width - f - I;
      break;
    case "right":
      p = l.top + h + l.height / 2 - r.height / 2 + z, d = l.right + i + f + I;
      break;
  }
  if (t.style.top = `${p}px`, t.style.left = `${d}px`, t.style.visibility = "", a.options.arrow && a.arrowEl) {
    const g = a.arrowEl;
    switch (g.style.width = "8px", g.style.height = "8px", y) {
      case "top":
        g.style.bottom = "-4px", g.style.left = "50%", g.style.top = "", g.style.right = "", g.style.transform = "translateX(-50%) rotate(225deg)";
        break;
      case "bottom":
        g.style.top = "-4px", g.style.left = "50%", g.style.bottom = "", g.style.right = "", g.style.transform = "translateX(-50%) rotate(45deg)";
        break;
      case "left":
        g.style.right = "-4px", g.style.top = "50%", g.style.left = "", g.style.bottom = "", g.style.transform = "translateY(-50%) rotate(135deg)";
        break;
      case "right":
        g.style.left = "-4px", g.style.top = "50%", g.style.right = "", g.style.bottom = "", g.style.transform = "translateY(-50%) rotate(315deg)";
        break;
    }
  }
}
function st(e, a, t = null) {
  a.options.disabled || (a.showTimer && window.clearTimeout(a.showTimer), a.hideTimer && window.clearTimeout(a.hideTimer), a.showTimer = window.setTimeout(() => {
    a.lastTrigger = t, Jt(a), a.open = !0, $t(e, a);
  }, a.options.showDelay ?? 80));
}
function qe(e) {
  e.showTimer && window.clearTimeout(e.showTimer), e.hideTimer && window.clearTimeout(e.hideTimer), e.hideTimer = window.setTimeout(() => {
    e.open = !1, e.tooltipEl && (e.tooltipEl.style.visibility = "hidden"), e.lastTrigger = null;
  }, e.options.hideDelay ?? 80);
}
function Zt(e, a) {
  e.removeEventListener("mouseover", a.handlers.mouseover), e.removeEventListener("mouseout", a.handlers.mouseout), e.removeEventListener("focusin", a.handlers.focusin), e.removeEventListener("focusout", a.handlers.focusout), e.removeEventListener("click", a.handlers.click), document.removeEventListener("click", a.handlers.docClick), document.removeEventListener("keydown", a.handlers.keydown), a.tooltipEl && a.tooltipEl.parentNode && a.tooltipEl.parentNode.removeChild(a.tooltipEl), a.showTimer && window.clearTimeout(a.showTimer), a.hideTimer && window.clearTimeout(a.hideTimer), e.__tooltipState = void 0;
}
const _t = {
  mounted(e, a) {
    const l = {
      options: xt(
        bt(ht(a), a.modifiers || {}),
        a.modifiers || {}
      ),
      tooltipEl: null,
      arrowEl: null,
      showTimer: null,
      hideTimer: null,
      open: !1,
      handlers: {},
      lastTrigger: null
    };
    l.handlers.mouseover = (r) => {
      l.options.openOnHover && st(e, l, "hover");
    }, l.handlers.mouseout = (r) => {
      if (!l.options.openOnHover) return;
      const i = r.relatedTarget;
      i && e.contains(i) || qe(l);
    }, l.handlers.focusin = () => l.options.openOnFocus && st(e, l, "focus"), l.handlers.focusout = () => l.options.openOnFocus && qe(l), l.handlers.click = () => {
      l.options.openOnClick && (l.open ? qe(l) : st(e, l, "click"));
    }, l.handlers.docClick = (r) => {
      if (!l.open) return;
      const i = r.target;
      l.tooltipEl && l.tooltipEl.contains(i) || e.contains(i) || qe(l);
    }, l.handlers.keydown = (r) => {
      r.key === "Escape" && qe(l);
    }, e.addEventListener("mouseover", l.handlers.mouseover), e.addEventListener("mouseout", l.handlers.mouseout), e.addEventListener("focusin", l.handlers.focusin), e.addEventListener("focusout", l.handlers.focusout), e.addEventListener("click", l.handlers.click), document.addEventListener("click", l.handlers.docClick, { passive: !0 }), document.addEventListener("keydown", l.handlers.keydown), e.__tooltipState = l;
  },
  updated(e, a) {
    const t = e.__tooltipState;
    t && (t.options = xt(
      bt(ht(a), a.modifiers || {}),
      a.modifiers || {}
    ), Qt(t), t.open && $t(e, t));
  },
  unmounted(e) {
    const a = e.__tooltipState;
    a && Zt(e, a);
  }
}, Re = Pt([]);
let el = 0, it = null;
function tl() {
  if (it)
    return it;
  const e = (h) => {
    const y = ++el, I = P(!0), z = () => {
      I.value = !1, setTimeout(() => {
        const p = Re.value.findIndex((d) => d.id === y);
        p > -1 && (Re.value.splice(p, 1), vt(Re));
      }, 300);
    }, f = {
      id: y,
      isVisible: I,
      options: {
        message: "",
        title: "",
        variant: "default",
        icon: "",
        action: "",
        timeout: 5e3,
        position: "bottom",
        closeable: !0,
        showProgress: !1,
        multiline: !1,
        onAction: null,
        ...h
      },
      close: z
    };
    return Re.value.push(f), vt(Re), f.options.timeout > 0 && setTimeout(() => {
      z();
    }, f.options.timeout), f;
  }, i = {
    snackbars: Re,
    show: e,
    success: (h, y = {}) => e({ message: h, variant: "success", icon: "success", ...y }),
    error: (h, y = {}) => e({ message: h, variant: "error", icon: "error", ...y }),
    warning: (h, y = {}) => e({ message: h, variant: "warning", icon: "warning", ...y }),
    info: (h, y = {}) => e({ message: h, variant: "info", icon: "info", ...y })
  };
  return it = i, i;
}
const ll = {
  rounded: "d",
  size: "md",
  color: "primary",
  variant: "contained"
}, Ye = et({
  defaults: { ...ll },
  components: {}
});
function Si(e = {}) {
  return e;
}
function rl(e) {
  e.defaults && Object.assign(Ye.defaults, e.defaults), e.components && Object.assign(Ye.components, e.components);
}
function we(e, a) {
  const t = Ye.components[e];
  return t && t[a] !== void 0 ? t[a] : Ye.defaults[a];
}
function Ci() {
  return Ot(Ye);
}
const ie = (e, a) => {
  const t = e.__vccOpts || e;
  for (const [l, r] of a)
    t[l] = r;
  return t;
}, nl = ["disabled"], al = {
  key: 0,
  class: "me-2"
}, ol = {
  key: 0,
  class: "loader"
}, sl = { class: "whitespace-nowrap" }, il = { key: 1 }, dl = {
  key: 1,
  class: "ms-2"
}, ul = {
  __name: "Button",
  props: {
    variant: {
      type: String,
      default: () => we("Button", "variant")
    },
    color: {
      type: String,
      default: () => we("Button", "color")
    },
    size: {
      type: String,
      default: () => we("Button", "size")
    },
    rounded: {
      type: String,
      default: () => we("Button", "rounded")
    },
    iconClass: {
      type: String,
      default: ""
    },
    block: {
      type: Boolean,
      default: !1
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    loading: {
      type: Boolean,
      default: !1
    },
    label: {
      type: String,
      default: ""
    },
    icon: {
      type: String,
      default: ""
    },
    // Outline stroke width for the button's icons (24px-artwork units, default
    // 1.5). Setting it also switches an icon-only button to outline artwork.
    strokeWidth: {
      type: [Number, String],
      default: ""
    },
    prependIcon: {
      type: String,
      default: ""
    },
    appendIcon: {
      type: String,
      default: ""
    },
    padding: {
      type: Boolean,
      default: !1
      // true = force IconPadding, false = no padding on icon-only buttons
    }
  },
  emits: ["click"],
  setup(e, { emit: a }) {
    const { t } = Oe("i18n", { t: (f) => f }), l = a, r = e, i = {
      xs: "p-2",
      sm: "p-1.5",
      md: "p-2",
      lg: "p-2.5",
      xl: "p-3"
    }, h = s(() => Ke[r.color] ? Ke[r.color][r.variant] : Ke.primary[r.variant]), y = s(() => [
      "inline-flex items-center justify-center font-medium transition-all select-none",
      r.padding ? i[r.size] : r.icon ? "" : mt[r.size],
      xe[r.rounded],
      h.value,
      r.block ? "w-full" : "",
      r.disabled || r.loading ? "opacity-90 cursor-not-allowed" : "cursor-pointer"
    ]), I = (f) => {
      !r.disabled && !r.loading && l("click", f);
    }, z = s(() => {
      if (!r.label)
        return t("buttons.submit");
      if (r.label.startsWith("buttons.")) {
        const f = t(r.label);
        if (f !== r.label)
          return f;
      }
      return r.label;
    });
    return (f, p) => (n(), o("button", {
      class: c(y.value),
      disabled: e.disabled || e.loading,
      onClick: I
    }, [
      f.$slots.prepend || e.prependIcon || e.loading ? (n(), o("span", al, [
        e.loading ? (n(), o("span", ol)) : v("", !0),
        e.loading ? v("", !0) : A(f.$slots, "prepend", { key: 1 }, () => [
          e.prependIcon ? (n(), Q(G(Ge), {
            key: 0,
            name: e.prependIcon,
            type: "outline",
            size: G(Pe)[r.size],
            color: "text-current",
            strokeWidth: e.strokeWidth,
            class: c(e.iconClass)
          }, null, 8, ["name", "size", "strokeWidth", "class"])) : v("", !0)
        ], !0)
      ])) : v("", !0),
      m("span", sl, [
        A(f.$slots, "default", {}, () => [
          e.icon ? (n(), Q(G(Ge), {
            key: 0,
            name: e.icon,
            type: e.strokeWidth !== "" && e.strokeWidth != null ? "outline" : "mini",
            size: G(Pe)[r.size],
            color: "text-current",
            strokeWidth: e.strokeWidth,
            class: c(e.iconClass)
          }, null, 8, ["name", "type", "size", "strokeWidth", "class"])) : v("", !0),
          e.icon ? v("", !0) : (n(), o("div", il, T(z.value), 1))
        ], !0)
      ]),
      f.$slots.append || e.appendIcon ? (n(), o("span", dl, [
        A(f.$slots, "append", {}, () => [
          e.appendIcon ? (n(), Q(G(Ge), {
            key: 0,
            name: e.appendIcon,
            type: "outline",
            size: G(Pe)[r.size],
            class: c(e.iconClass),
            stroke: "currentColor",
            color: "text-current",
            strokeWidth: e.strokeWidth
          }, null, 8, ["name", "size", "class", "strokeWidth"])) : v("", !0)
        ], !0)
      ])) : v("", !0)
    ], 10, nl));
  }
}, cl = /* @__PURE__ */ ie(ul, [["__scopeId", "data-v-8d52384a"]]), fl = {
  key: 0,
  class: "text-red-500 ml-0.5"
}, ml = ["aria-label"], gl = ["onClick"], yl = {
  key: 0,
  class: "absolute inset-0 rounded-full ring-2 ring-primary/30 ring-offset-2 ring-offset-transparent"
}, vl = {
  key: 0,
  class: "flex flex-col"
}, pl = {
  key: 1,
  class: "mt-2 text-sm text-red-500 flex items-center gap-1"
}, hl = {
  key: 2,
  class: "mt-2 text-sm ui-text-secondary"
}, bl = {
  __name: "Radio",
  props: {
    // v-model value
    modelValue: {
      type: [String, Number, Boolean, Object],
      default: null
    },
    // Items array - can be simple values or objects
    items: {
      type: Array,
      default: () => []
    },
    // Keys for object items
    itemLabel: {
      type: String,
      default: "label"
    },
    itemValue: {
      type: String,
      default: "value"
    },
    itemDescription: {
      type: String,
      default: "description"
    },
    itemDisabled: {
      type: String,
      default: "disabled"
    },
    // Group label
    groupLabel: {
      type: String,
      default: ""
    },
    // Layout
    inline: {
      type: Boolean,
      default: !1
    },
    labelPosition: {
      type: String,
      default: "right",
      // 'left' | 'right'
      validator: (e) => ["left", "right"].includes(e)
    },
    // States
    disabled: {
      type: Boolean,
      default: !1
    },
    required: {
      type: Boolean,
      default: !1
    },
    readonly: {
      type: Boolean,
      default: !1
    },
    error: {
      type: [String, Boolean],
      default: !1
    },
    hint: {
      type: String,
      default: ""
    },
    // Styling
    size: {
      type: String,
      default: "md",
      validator: (e) => ["xs", "sm", "md", "lg", "xl"].includes(e)
    },
    color: {
      type: String,
      default: "primary"
      // 'primary' | 'success' | 'warning' | 'danger' | 'info'
    },
    margin: {
      type: String,
      default: ""
    },
    // Validation
    rules: {
      type: Array,
      default: () => []
    }
  },
  emits: ["update:modelValue", "change", "focus", "blur"],
  setup(e, { emit: a }) {
    const t = e, l = a, r = P(null), i = s(() => t.items.map((k) => typeof k != "object" || k === null ? {
      label: String(k),
      value: k,
      description: "",
      disabled: !1
    } : {
      label: k[t.itemLabel] || "",
      value: k[t.itemValue] ?? k,
      description: k[t.itemDescription] || "",
      disabled: k[t.itemDisabled] || !1
    })), h = (k) => t.modelValue === null || t.modelValue === void 0 ? !1 : typeof k == "object" && typeof t.modelValue == "object" ? JSON.stringify(k) === JSON.stringify(t.modelValue) : t.modelValue === k, y = (k) => {
      t.readonly || (l("update:modelValue", k), l("change", k));
    }, I = s(() => {
      const k = {
        xs: "w-3.5 h-3.5",
        sm: "w-4 h-4",
        md: "w-5 h-5",
        lg: "w-6 h-6",
        xl: "w-7 h-7"
      };
      return k[t.size] || k.md;
    }), z = s(() => {
      const k = {
        xs: "w-1.5 h-1.5",
        sm: "w-2 h-2",
        md: "w-2.5 h-2.5",
        lg: "w-3 h-3",
        xl: "w-3.5 h-3.5"
      };
      return k[t.size] || k.md;
    }), f = s(() => {
      const k = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg"
      };
      return k[t.size] || k.md;
    }), p = s(() => {
      const k = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg"
      };
      return k[t.size] || k.md;
    }), d = s(() => {
      const k = {
        xs: "text-xs",
        sm: "text-xs",
        md: "text-xs",
        lg: "text-sm",
        xl: "text-base"
      };
      return k[t.size] || k.md;
    }), u = s(() => {
      const k = {
        primary: {
          selected: "border-primary text-primary",
          unselected: "border-color-3 hover:border-primary",
          dot: "text-primary"
        },
        success: {
          selected: "border-green-500 text-green-500",
          unselected: "border-color-3 hover:border-green-500",
          dot: "text-green-500"
        },
        warning: {
          selected: "border-yellow-500 text-yellow-500",
          unselected: "border-color-3 hover:border-yellow-500",
          dot: "text-yellow-500"
        },
        danger: {
          selected: "border-red-500 text-red-500",
          unselected: "border-color-3 hover:border-red-500",
          dot: "text-red-500"
        },
        info: {
          selected: "border-blue-500 text-blue-500",
          unselected: "border-color-3 hover:border-blue-500",
          dot: "text-blue-500"
        }
      };
      return k[t.color] || k.primary;
    }), g = (k, w) => {
      const C = w || t.disabled;
      return t.error ? h(k) ? "border-red-500 text-red-500" : "border-red-500 hover:border-red-600" : C ? h(k) ? "border-gray-400 text-gray-400 cursor-not-allowed" : "border-gray-300 bg-gray-100 dark:bg-gray-800 cursor-not-allowed" : h(k) ? u.value.selected : u.value.unselected;
    }, b = (k) => {
      if (t.error) return "bg-red-500";
      if (k || t.disabled) return "bg-gray-400";
      const w = {
        primary: "bg-primary",
        success: "bg-green-500",
        warning: "bg-yellow-500",
        danger: "bg-red-500",
        info: "bg-blue-500"
      };
      return w[t.color] || w.primary;
    };
    return (k, w) => (n(), o("div", {
      class: c(["relative", e.margin])
    }, [
      e.groupLabel ? (n(), o("label", {
        key: 0,
        class: c([
          "block mb-2 font-medium ui-text-primary",
          p.value
        ])
      }, [
        fe(T(e.groupLabel) + " ", 1),
        e.required ? (n(), o("span", fl, "*")) : v("", !0)
      ], 2)) : v("", !0),
      m("div", {
        class: c([
          "flex",
          e.inline ? "flex-row flex-wrap gap-x-6 gap-y-2" : "flex-col gap-2"
        ]),
        role: "radiogroup",
        "aria-label": e.groupLabel
      }, [
        (n(!0), o(oe, null, ue(i.value, (C, R) => (n(), o("label", {
          key: C.value,
          class: c([
            "inline-flex items-start gap-3 cursor-pointer select-none group",
            C.disabled || e.disabled ? "opacity-50 cursor-not-allowed" : "",
            e.labelPosition === "left" ? "flex-row-reverse" : ""
          ]),
          onClick: _((L) => !C.disabled && !e.disabled && y(C.value), ["prevent"])
        }, [
          m("div", {
            class: c([
              "relative flex-shrink-0 flex items-center justify-center rounded-full border-2 transition-all duration-200",
              I.value,
              g(C.value, C.disabled)
            ])
          }, [
            q(he, { name: "scale" }, {
              default: Z(() => [
                h(C.value) ? (n(), o("div", {
                  key: 0,
                  class: c([
                    "rounded-full bg-current transition-all duration-200",
                    z.value,
                    b(C.disabled)
                  ])
                }, null, 2)) : v("", !0)
              ]),
              _: 2
            }, 1024),
            r.value === C.value ? (n(), o("div", yl)) : v("", !0)
          ], 2),
          C.label || C.description ? (n(), o("div", vl, [
            C.label ? (n(), o("span", {
              key: 0,
              class: c([
                "ui-text-primary leading-tight transition-colors",
                f.value,
                !C.disabled && !e.disabled ? "group-hover:text-primary" : ""
              ])
            }, T(C.label), 3)) : v("", !0),
            C.description ? (n(), o("span", {
              key: 1,
              class: c([
                "ui-text-secondary mt-0.5",
                d.value
              ])
            }, T(C.description), 3)) : v("", !0)
          ])) : v("", !0)
        ], 10, gl))), 128))
      ], 10, ml),
      e.error ? (n(), o("p", pl, [
        w[0] || (w[0] = m("svg", {
          class: "w-4 h-4",
          fill: "none",
          stroke: "currentColor",
          viewBox: "0 0 24 24"
        }, [
          m("path", {
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "stroke-width": "2",
            d: "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          })
        ], -1)),
        fe(" " + T(typeof e.error == "string" ? e.error : "Please select an option"), 1)
      ])) : v("", !0),
      e.hint && !e.error ? (n(), o("p", hl, T(e.hint), 1)) : v("", !0)
    ], 2));
  }
}, xl = /* @__PURE__ */ ie(bl, [["__scopeId", "data-v-5aa3c31e"]]), wl = ["aria-label"], kl = {
  key: 0,
  class: "text-red-500 ml-0.5"
}, Sl = {
  key: 1,
  class: "mt-2 text-sm text-red-500 flex items-center gap-1"
}, Cl = {
  key: 2,
  class: "mt-2 text-sm ui-text-secondary"
}, $l = {
  __name: "RadioGroup",
  props: {
    modelValue: {
      type: [String, Number, Boolean, Object],
      default: null
    },
    label: {
      type: String,
      default: ""
    },
    inline: {
      type: Boolean,
      default: !1
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    required: {
      type: Boolean,
      default: !1
    },
    error: {
      type: [String, Boolean],
      default: !1
    },
    hint: {
      type: String,
      default: ""
    },
    size: {
      type: String,
      default: "md"
    },
    color: {
      type: String,
      default: "primary"
    },
    margin: {
      type: String,
      default: ""
    }
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: a }) {
    const t = e, l = a;
    ut("radioGroup", {
      modelValue: _e(t, "modelValue"),
      disabled: _e(t, "disabled"),
      size: _e(t, "size"),
      color: _e(t, "color"),
      select: (i) => {
        l("update:modelValue", i), l("change", i);
      }
    });
    const r = s(() => {
      const i = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg"
      };
      return i[t.size] || i.md;
    });
    return (i, h) => (n(), o("div", {
      class: c(["relative", e.margin]),
      role: "radiogroup",
      "aria-label": e.label
    }, [
      e.label ? (n(), o("label", {
        key: 0,
        class: c([
          "block mb-2 font-medium ui-text-primary",
          r.value
        ])
      }, [
        fe(T(e.label) + " ", 1),
        e.required ? (n(), o("span", kl, "*")) : v("", !0)
      ], 2)) : v("", !0),
      m("div", {
        class: c([
          "flex",
          e.inline ? "flex-row flex-wrap gap-x-6 gap-y-2" : "flex-col gap-2"
        ])
      }, [
        A(i.$slots, "default")
      ], 2),
      e.error ? (n(), o("p", Sl, [
        h[0] || (h[0] = m("svg", {
          class: "w-4 h-4",
          fill: "none",
          stroke: "currentColor",
          viewBox: "0 0 24 24"
        }, [
          m("path", {
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "stroke-width": "2",
            d: "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          })
        ], -1)),
        fe(" " + T(typeof e.error == "string" ? e.error : "Please select an option"), 1)
      ])) : v("", !0),
      e.hint && !e.error ? (n(), o("p", Cl, T(e.hint), 1)) : v("", !0)
    ], 10, wl));
  }
}, zl = {
  key: 0,
  class: "flex flex-col"
}, Bl = {
  key: 0,
  class: "text-red-500 ml-0.5"
}, Il = {
  __name: "RadioItem",
  props: {
    value: {
      type: [String, Number, Boolean, Object],
      required: !0
    },
    label: {
      type: String,
      default: ""
    },
    description: {
      type: String,
      default: ""
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    required: {
      type: Boolean,
      default: !1
    },
    labelPosition: {
      type: String,
      default: "right"
    },
    size: {
      type: String,
      default: "md"
    },
    color: {
      type: String,
      default: "primary"
    },
    margin: {
      type: String,
      default: ""
    }
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: a }) {
    const t = e, l = Oe("radioGroup", null), r = a, i = s(() => l ? l.modelValue.value === t.value : !1), h = () => {
      l && l.select(t.value), r("update:modelValue", t.value), r("change", t.value);
    }, y = s(() => {
      const g = {
        xs: "w-3.5 h-3.5",
        sm: "w-4 h-4",
        md: "w-5 h-5",
        lg: "w-6 h-6",
        xl: "w-7 h-7"
      };
      return g[t.size] || g.md;
    }), I = s(() => {
      const g = {
        xs: "w-1.5 h-1.5",
        sm: "w-2 h-2",
        md: "w-2.5 h-2.5",
        lg: "w-3 h-3",
        xl: "w-3.5 h-3.5"
      };
      return g[t.size] || g.md;
    }), z = s(() => {
      const g = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg"
      };
      return g[t.size] || g.md;
    }), f = s(() => {
      const g = {
        xs: "text-xs",
        sm: "text-xs",
        md: "text-xs",
        lg: "text-sm",
        xl: "text-base"
      };
      return g[t.size] || g.md;
    }), p = s(() => {
      const g = {
        primary: { selected: "border-primary", unselected: "border-color-3 hover:border-primary" },
        success: { selected: "border-green-500", unselected: "border-color-3 hover:border-green-500" },
        warning: { selected: "border-yellow-500", unselected: "border-color-3 hover:border-yellow-500" },
        danger: { selected: "border-red-500", unselected: "border-color-3 hover:border-red-500" },
        info: { selected: "border-blue-500", unselected: "border-color-3 hover:border-blue-500" }
      };
      return g[t.color] || g.primary;
    }), d = s(() => {
      const g = {
        primary: "bg-primary",
        success: "bg-green-500",
        warning: "bg-yellow-500",
        danger: "bg-red-500",
        info: "bg-blue-500"
      };
      return g[t.color] || g.primary;
    }), u = s(() => t.disabled ? i.value ? "border-gray-400 cursor-not-allowed" : "border-gray-300 bg-gray-100 dark:bg-gray-800 cursor-not-allowed" : i.value ? p.value.selected : p.value.unselected);
    return (g, b) => (n(), o("label", {
      class: c([
        "inline-flex items-start gap-3 cursor-pointer select-none group",
        e.disabled ? "opacity-50 cursor-not-allowed" : "",
        e.labelPosition === "left" ? "flex-row-reverse" : "",
        e.margin
      ]),
      onClick: b[0] || (b[0] = _((k) => !e.disabled && h(), ["prevent"]))
    }, [
      m("div", {
        class: c([
          "relative flex-shrink-0 flex items-center justify-center rounded-full border-2 transition-all duration-200",
          y.value,
          u.value
        ])
      }, [
        q(he, { name: "scale" }, {
          default: Z(() => [
            i.value ? (n(), o("div", {
              key: 0,
              class: c([
                "rounded-full transition-all duration-200",
                I.value,
                d.value
              ])
            }, null, 2)) : v("", !0)
          ]),
          _: 1
        })
      ], 2),
      e.label || e.description || g.$slots.default ? (n(), o("div", zl, [
        e.label || g.$slots.default ? (n(), o("span", {
          key: 0,
          class: c([
            "ui-text-primary leading-tight transition-colors",
            z.value,
            e.disabled ? "" : "group-hover:text-primary"
          ])
        }, [
          A(g.$slots, "default", {}, () => [
            fe(T(e.label), 1)
          ], !0),
          e.required ? (n(), o("span", Bl, "*")) : v("", !0)
        ], 2)) : v("", !0),
        e.description ? (n(), o("span", {
          key: 1,
          class: c([
            "ui-text-secondary mt-0.5",
            f.value
          ])
        }, T(e.description), 3)) : v("", !0)
      ])) : v("", !0)
    ], 2));
  }
}, Vl = /* @__PURE__ */ ie(Il, [["__scopeId", "data-v-d7324604"]]), Tl = {
  key: 0,
  class: "flex items-center justify-between w-full h-full px-1"
}, Ml = {
  key: 0,
  class: "flex flex-col"
}, Al = {
  key: 0,
  class: "text-red-500 ml-0.5"
}, Pl = {
  key: 0,
  class: "mt-1.5 text-sm text-red-500 flex items-center gap-1"
}, Ol = {
  key: 1,
  class: "mt-1.5 text-sm ui-text-secondary"
}, El = {
  __name: "Switch",
  props: {
    // v-model value
    modelValue: {
      type: [Boolean, String, Number],
      default: !1
    },
    // Values for checked/unchecked states
    trueValue: {
      type: [Boolean, String, Number],
      default: !0
    },
    falseValue: {
      type: [Boolean, String, Number],
      default: !1
    },
    // Label and description
    label: {
      type: String,
      default: ""
    },
    description: {
      type: String,
      default: ""
    },
    // Label position
    labelPosition: {
      type: String,
      default: "right",
      // 'left' | 'right'
      validator: (e) => ["left", "right"].includes(e)
    },
    // Reverse (label on far side)
    reverse: {
      type: Boolean,
      default: !1
    },
    // States
    disabled: {
      type: Boolean,
      default: !1
    },
    loading: {
      type: Boolean,
      default: !1
    },
    readonly: {
      type: Boolean,
      default: !1
    },
    required: {
      type: Boolean,
      default: !1
    },
    // Validation
    error: {
      type: [String, Boolean],
      default: !1
    },
    hint: {
      type: String,
      default: ""
    },
    // Styling
    size: {
      type: String,
      default: "md",
      validator: (e) => ["xs", "sm", "md", "lg", "xl"].includes(e)
    },
    color: {
      type: String,
      default: "primary"
      // 'primary' | 'success' | 'warning' | 'danger' | 'info'
    },
    // Show icons in thumb
    showIcons: {
      type: Boolean,
      default: !1
    },
    // Inset mode (icons inside track)
    inset: {
      type: Boolean,
      default: !1
    },
    margin: {
      type: String,
      default: ""
    }
  },
  emits: ["update:modelValue", "change", "focus", "blur"],
  setup(e, { emit: a }) {
    const t = e, l = a, r = s(() => t.modelValue === t.trueValue), i = () => {
      if (t.disabled || t.loading || t.readonly) return;
      const k = r.value ? t.falseValue : t.trueValue;
      l("update:modelValue", k), l("change", k);
    }, h = s(() => {
      if (t.inset) {
        const w = {
          xs: "w-8 h-4",
          sm: "w-10 h-5",
          md: "w-12 h-6",
          lg: "w-14 h-7",
          xl: "w-16 h-8"
        };
        return w[t.size] || w.md;
      }
      const k = {
        xs: "w-7 h-4",
        sm: "w-9 h-5",
        md: "w-11 h-6",
        lg: "w-13 h-7",
        xl: "w-15 h-8"
      };
      return k[t.size] || k.md;
    }), y = s(() => {
      const k = {
        xs: "w-3 h-3",
        sm: "w-4 h-4",
        md: "w-5 h-5",
        lg: "w-6 h-6",
        xl: "w-7 h-7"
      };
      return k[t.size] || k.md;
    }), I = s(() => {
      const k = {
        xs: r.value ? "translate-x-3.5" : "translate-x-0.5",
        sm: r.value ? "translate-x-4.5" : "translate-x-0.5",
        md: r.value ? "translate-x-5.5" : "translate-x-0.5",
        lg: r.value ? "translate-x-6.5" : "translate-x-0.5",
        xl: r.value ? "translate-x-7.5" : "translate-x-0.5"
      }, w = {
        xs: "top-0.5",
        sm: "top-0.5",
        md: "top-0.5",
        lg: "top-0.5",
        xl: "top-0.5"
      };
      return `${k[t.size] || k.md} ${w[t.size] || w.md}`;
    }), z = s(() => {
      const k = {
        xs: "w-2 h-2",
        sm: "w-2.5 h-2.5",
        md: "w-3 h-3",
        lg: "w-3.5 h-3.5",
        xl: "w-4 h-4"
      };
      return k[t.size] || k.md;
    }), f = s(() => {
      const k = {
        xs: "w-2 h-2",
        sm: "w-2.5 h-2.5",
        md: "w-3 h-3",
        lg: "w-3.5 h-3.5",
        xl: "w-4 h-4"
      };
      return k[t.size] || k.md;
    }), p = s(() => {
      const k = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg"
      };
      return k[t.size] || k.md;
    }), d = s(() => {
      const k = {
        xs: "text-xs",
        sm: "text-xs",
        md: "text-xs",
        lg: "text-sm",
        xl: "text-base"
      };
      return k[t.size] || k.md;
    }), u = s(() => {
      const k = {
        primary: "bg-primary",
        success: "bg-green-500",
        warning: "bg-yellow-500",
        danger: "bg-red-500",
        info: "bg-blue-500"
      };
      return k[t.color] || k.primary;
    }), g = s(() => {
      const k = {
        primary: "text-primary",
        success: "text-green-500",
        warning: "text-yellow-500",
        danger: "text-red-500",
        info: "text-blue-500"
      };
      return k[t.color] || k.primary;
    }), b = s(() => t.error ? r.value ? "bg-red-500" : "bg-red-200 dark:bg-red-900/30" : t.disabled || t.loading ? r.value ? "bg-gray-400 dark:bg-gray-600" : "bg-gray-200 dark:bg-gray-700" : r.value ? u.value : "bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600");
    return (k, w) => (n(), o("div", {
      class: c(["relative", e.margin])
    }, [
      m("label", {
        class: c([
          "inline-flex items-center gap-3 cursor-pointer select-none group",
          e.disabled || e.loading ? "opacity-50 cursor-not-allowed" : "",
          e.labelPosition === "left" ? "flex-row-reverse" : "",
          e.reverse ? "justify-between w-full" : ""
        ]),
        onClick: _(i, ["prevent"])
      }, [
        m("div", {
          class: c([
            "relative inline-flex flex-shrink-0 transition-colors duration-200 ease-in-out rounded-full",
            h.value,
            b.value,
            !e.disabled && !e.loading ? "cursor-pointer" : "cursor-not-allowed"
          ])
        }, [
          m("span", {
            class: c([
              "absolute inline-flex items-center justify-center bg-white rounded-full shadow-md transition-all duration-200 ease-in-out",
              y.value,
              I.value
            ])
          }, [
            e.loading ? (n(), o("svg", {
              key: 0,
              class: c(["animate-spin text-gray-400", z.value]),
              xmlns: "http://www.w3.org/2000/svg",
              fill: "none",
              viewBox: "0 0 24 24"
            }, [...w[0] || (w[0] = [
              m("circle", {
                class: "opacity-25",
                cx: "12",
                cy: "12",
                r: "10",
                stroke: "currentColor",
                "stroke-width": "4"
              }, null, -1),
              m("path", {
                class: "opacity-75",
                fill: "currentColor",
                d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              }, null, -1)
            ])], 2)) : v("", !0),
            q(he, { name: "fade" }, {
              default: Z(() => [
                r.value && !e.loading && e.showIcons ? (n(), o("svg", {
                  key: 0,
                  class: c([z.value, g.value]),
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24"
                }, [...w[1] || (w[1] = [
                  m("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "3",
                    d: "M5 13l4 4L19 7"
                  }, null, -1)
                ])], 2)) : v("", !0)
              ]),
              _: 1
            }),
            q(he, { name: "fade" }, {
              default: Z(() => [
                !r.value && !e.loading && e.showIcons ? (n(), o("svg", {
                  key: 0,
                  class: c([z.value, "text-gray-400"]),
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24"
                }, [...w[2] || (w[2] = [
                  m("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "3",
                    d: "M6 18L18 6M6 6l12 12"
                  }, null, -1)
                ])], 2)) : v("", !0)
              ]),
              _: 1
            })
          ], 2),
          e.inset ? (n(), o("span", Tl, [
            m("span", {
              class: c(["transition-opacity duration-200", r.value ? "opacity-100" : "opacity-0"])
            }, [
              (n(), o("svg", {
                class: c([f.value, "text-white"]),
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [...w[3] || (w[3] = [
                m("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "3",
                  d: "M5 13l4 4L19 7"
                }, null, -1)
              ])], 2))
            ], 2),
            m("span", {
              class: c(["transition-opacity duration-200", r.value ? "opacity-0" : "opacity-100"])
            }, [
              (n(), o("svg", {
                class: c([f.value, "text-gray-400"]),
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [...w[4] || (w[4] = [
                m("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "3",
                  d: "M6 18L18 6M6 6l12 12"
                }, null, -1)
              ])], 2))
            ], 2)
          ])) : v("", !0)
        ], 2),
        e.label || e.description || k.$slots.default ? (n(), o("div", Ml, [
          e.label || k.$slots.default ? (n(), o("span", {
            key: 0,
            class: c([
              "ui-text-primary leading-tight transition-colors",
              p.value,
              !e.disabled && !e.loading ? "group-hover:text-primary" : ""
            ])
          }, [
            A(k.$slots, "default", {}, () => [
              fe(T(e.label), 1)
            ], !0),
            e.required ? (n(), o("span", Al, "*")) : v("", !0)
          ], 2)) : v("", !0),
          e.description ? (n(), o("span", {
            key: 1,
            class: c([
              "ui-text-secondary mt-0.5",
              d.value
            ])
          }, T(e.description), 3)) : v("", !0)
        ])) : v("", !0)
      ], 2),
      e.error ? (n(), o("p", Pl, [
        w[5] || (w[5] = m("svg", {
          class: "w-4 h-4 flex-shrink-0",
          fill: "none",
          stroke: "currentColor",
          viewBox: "0 0 24 24"
        }, [
          m("path", {
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "stroke-width": "2",
            d: "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          })
        ], -1)),
        fe(" " + T(typeof e.error == "string" ? e.error : ""), 1)
      ])) : v("", !0),
      e.hint && !e.error ? (n(), o("p", Ol, T(e.hint), 1)) : v("", !0)
    ], 2));
  }
}, Dl = /* @__PURE__ */ ie(El, [["__scopeId", "data-v-8210c0cc"]]), Ll = ["src", "alt"], jl = { key: 0 }, Nl = {
  __name: "Avatar",
  props: {
    src: {
      type: String,
      default: ""
    },
    alt: {
      type: String,
      default: "Avatar"
    },
    name: {
      type: String,
      default: ""
    },
    initials: {
      type: String,
      default: ""
    },
    icon: {
      type: String,
      default: ""
    },
    size: {
      type: String,
      default: "md",
      validator: (e) => ["xs", "sm", "md", "lg", "xl", "2xl"].includes(e)
    },
    variant: {
      type: String,
      default: "default",
      validator: (e) => ["default", "primary", "secondary", "success", "error", "warning", "info", "gradient"].includes(e)
    },
    rounded: {
      type: String,
      default: "full",
      validator: (e) => ["none", "sm", "md", "lg", "full", "square"].includes(e)
    },
    bordered: {
      type: Boolean,
      default: !1
    },
    borderColor: {
      type: String,
      default: "primary"
    },
    dot: {
      type: Boolean,
      default: !1
    },
    dotColor: {
      type: String,
      default: "success",
      validator: (e) => ["success", "error", "warning", "info", "primary", "secondary"].includes(e)
    },
    dotPosition: {
      type: String,
      default: "bottom-right",
      validator: (e) => ["top-left", "top-right", "bottom-left", "bottom-right"].includes(e)
    },
    badge: {
      type: [String, Number],
      default: ""
    },
    clickable: {
      type: Boolean,
      default: !1
    },
    containerClass: {
      type: String,
      default: ""
    },
    containerStyle: {
      type: Object,
      default: () => ({})
    },
    imageClass: {
      type: String,
      default: ""
    }
  },
  emits: ["click", "image-error"],
  setup(e, { emit: a }) {
    const t = e, l = a, r = P(!1), i = s(() => {
      const C = {
        xs: "w-6 h-6 text-xs",
        sm: "w-8 h-8 text-sm",
        md: "w-10 h-10 text-base",
        lg: "w-12 h-12 text-lg",
        xl: "w-16 h-16 text-xl",
        "2xl": "w-20 h-20 text-2xl"
      };
      return C[t.size] || C.md;
    }), h = s(() => {
      const C = {
        xs: "text-[10px]",
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg",
        "2xl": "text-xl"
      };
      return C[t.size] || C.md;
    }), y = {
      xs: 14,
      sm: 16,
      md: 20,
      lg: 24,
      xl: 30,
      "2xl": 36
    }, I = s(() => {
      const C = {
        default: "bg-color-3 text-ui-text-color",
        primary: "bg-primary text-white",
        secondary: "bg-secondary text-white",
        success: "bg-success text-white",
        error: "bg-error text-white",
        warning: "bg-warning text-white",
        info: "bg-info text-white",
        gradient: "bg-gradient-to-br from-primary to-secondary text-white"
      };
      return C[t.variant] || C.default;
    }), z = s(() => {
      const C = {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        full: "rounded-full",
        square: "rounded-none"
      };
      return C[t.rounded] || C.full;
    }), f = s(() => {
      if (!t.bordered) return "";
      const C = {
        primary: "ring-primary",
        secondary: "ring-secondary",
        success: "ring-success",
        error: "ring-error",
        warning: "ring-warning",
        info: "ring-info",
        default: "ring-color-4"
      };
      return C[t.borderColor] || C.primary;
    }), p = s(() => {
      const C = {
        xs: "w-2 h-2",
        sm: "w-2.5 h-2.5",
        md: "w-3 h-3",
        lg: "w-3.5 h-3.5",
        xl: "w-4 h-4",
        "2xl": "w-5 h-5"
      };
      if (t.badge) {
        const R = {
          xs: "w-4 h-4 min-w-[16px]",
          sm: "w-5 h-5 min-w-[20px]",
          md: "w-6 h-6 min-w-[24px]",
          lg: "w-7 h-7 min-w-[28px]",
          xl: "w-8 h-8 min-w-[32px]",
          "2xl": "w-9 h-9 min-w-[36px]"
        };
        return R[t.size] || R.md;
      }
      return C[t.size] || C.md;
    }), d = s(() => {
      const C = {
        "top-left": "-top-0.5 -left-0.5",
        "top-right": "-top-0.5 -right-0.5",
        "bottom-left": "-bottom-0.5 -left-0.5",
        "bottom-right": "-bottom-0.5 -right-0.5"
      };
      return C[t.dotPosition] || C["bottom-right"];
    }), u = s(() => {
      const C = {
        success: "bg-success",
        error: "bg-error",
        warning: "bg-warning",
        info: "bg-info",
        primary: "bg-primary",
        secondary: "bg-secondary"
      };
      return C[t.dotColor] || C.success;
    }), g = s(() => ({
      border: "2px solid var(--bg-color)"
    })), b = s(() => {
      if (t.initials) return t.initials.slice(0, 2);
      if (t.name) {
        const C = t.name.trim().split(" ");
        return C.length >= 2 ? (C[0][0] + C[C.length - 1][0]).toUpperCase() : C[0].slice(0, 2).toUpperCase();
      }
      return "";
    }), k = (C) => {
      r.value = !0, l("image-error", C);
    }, w = (C) => {
      t.clickable && l("click", C);
    };
    return (C, R) => {
      const L = ye("Icon");
      return n(), o("div", {
        class: c([
          "inline-flex items-center justify-center flex-shrink-0 relative",
          "font-medium select-none overflow-hidden",
          i.value,
          I.value,
          z.value,
          e.bordered && "ring-2 ring-offset-2",
          f.value,
          e.clickable && "cursor-pointer hover:opacity-80 transition-opacity",
          e.containerClass
        ]),
        style: le(e.containerStyle),
        onClick: w
      }, [
        e.src && !r.value ? (n(), o("img", {
          key: 0,
          src: e.src,
          alt: e.alt,
          class: c(["w-full h-full object-cover", e.imageClass]),
          onError: k
        }, null, 42, Ll)) : e.icon ? (n(), Q(L, {
          key: 1,
          name: e.icon,
          size: y[t.size],
          color: "text-current"
        }, null, 8, ["name", "size"])) : e.initials || e.name ? (n(), o("span", {
          key: 2,
          class: c(["uppercase font-semibold", h.value])
        }, T(b.value), 3)) : (n(), Q(L, {
          key: 3,
          name: "user",
          size: y[t.size],
          color: "text-current"
        }, null, 8, ["size"])),
        e.dot || e.badge ? (n(), o("span", {
          key: 4,
          class: c([
            "absolute rounded-full",
            d.value,
            p.value,
            u.value,
            e.badge && "flex items-center justify-center text-xs font-bold text-white"
          ]),
          style: le(g.value)
        }, [
          e.badge ? (n(), o("span", jl, T(e.badge), 1)) : v("", !0)
        ], 6)) : v("", !0),
        A(C.$slots, "default", {}, void 0, !0)
      ], 6);
    };
  }
}, zt = /* @__PURE__ */ ie(Nl, [["__scopeId", "data-v-a1aef5d2"]]), Rl = { class: "flex items-center" }, Ul = { class: "hidden md:flex md:ml-6 md:space-x-4 items-center" }, Hl = { class: "flex items-center space-x-2" }, Wl = {
  key: 0,
  class: "relative"
}, Fl = {
  key: 0,
  class: "absolute right-0 vts-mt-2 w-40 rounded shadow-lg z-50 bg-color-1"
}, ql = ["onClick"], Kl = {
  key: 0,
  class: "mr-2"
}, Gl = {
  class: "md:hidden vts-border-sm",
  style: { backgroundColor: "var(--vts-color-surfaceElevated)", borderColor: "var(--vts-color-divider)" }
}, Yl = { class: "vts-px-2 vts-pt-2 vts-pb-3 vts-space-y-1" }, Xl = {
  __name: "AppBar",
  props: {
    id: {
      type: String,
      default: () => `appbar-${Math.random().toString(36).slice(2, 9)}`
    },
    title: String,
    titleAlign: { type: String, default: "left" },
    titleClass: String,
    fixed: Boolean,
    floating: Boolean,
    elevation: [String, Number],
    shadow: String,
    // kept for compatibility
    color: String,
    bd: { type: String, default: "border-b border-color-3" },
    p: { type: String, default: "" },
    m: { type: String, default: "" },
    hidden: { type: Boolean, default: !1 },
    customClass: { type: String, default: "" },
    customStyle: { type: [String, Object], default: "" },
    zIndex: { type: [String, Number], default: void 0 },
    drawer: Boolean,
    menu: Boolean,
    overflowActions: { type: Array, default: () => [] },
    dense: Boolean,
    collapseOnScroll: Boolean
  },
  setup(e) {
    const a = e, t = Oe("layout", null), l = P(null), r = P(0);
    function i() {
      l.value && (r.value = l.value.getBoundingClientRect().height, t && t.register("appBar", a.id, {
        height: r.value,
        dense: a.dense
      }));
    }
    Te(() => {
      i();
      const w = new ResizeObserver(i);
      l.value && w.observe(l.value), a.collapseOnScroll && window.addEventListener("scroll", I, { passive: !0 }), ze(() => {
        w.disconnect(), a.collapseOnScroll && window.removeEventListener("scroll", I), t && t.unregister("appBar", a.id);
      });
    });
    let h = 0;
    const y = P("");
    function I() {
      const w = window.scrollY, C = w - h;
      h = w, w > 0 && C > 0 ? y.value = "-translate-y-12 opacity-95" : y.value = "";
    }
    const z = s(() => {
      const w = a.titleAlign;
      return {
        center: "justify-center text-center w-full",
        right: "justify-end text-right w-full",
        left: ""
      }[w];
    }), f = P(!1), p = () => f.value = !f.value, d = s(() => a.shadow ? a.shadow : a.elevation ? `shadow-${a.elevation}` : ""), u = s(() => typeof a.zIndex == "string" && a.zIndex.startsWith("z-") ? a.zIndex : "z-30"), g = s(() => typeof a.zIndex == "number" ? { zIndex: a.zIndex } : void 0), b = s(() => a.dense ? "py-1" : ""), k = P(!1);
    return (w, C) => {
      const R = ye("Icon");
      return n(), o("header", {
        ref_key: "el",
        ref: l,
        "data-component": "appbar",
        class: c([
          "w-full flex flex-col transition-transform duration-300 bg-color-1",
          u.value,
          e.fixed ? "fixed top-0 left-0" : e.floating ? "absolute top-0 left-1/2 -translate-x-1/2 rounded-xl shadow-lg" : "relative",
          d.value,
          e.hidden ? "hidden" : "",
          e.color,
          e.bd,
          e.p,
          e.m,
          e.customClass,
          b.value,
          y.value
        ]),
        style: le([e.customStyle, g.value])
      }, [
        m("div", {
          class: c(["w-full flex items-center justify-between", e.dense ? "h-12" : "h-16"])
        }, [
          m("div", Rl, [
            A(w.$slots, "prepend"),
            e.drawer || e.menu ? (n(), o("button", {
              key: 0,
              onClick: C[0] || (C[0] = (L) => w.$emit("toggle-drawer")),
              class: "inline-flex items-center justify-center .vts-pa-2 rounded-md"
            }, [
              A(w.$slots, "drawer-icon", {}, () => [
                q(R, {
                  name: "bars-3",
                  size: "24",
                  color: "text-gray-600"
                })
              ])
            ])) : v("", !0),
            m("div", {
              class: c(["flex-shrink-0 flex items-center ml-2", z.value])
            }, [
              A(w.$slots, "title", {}, () => [
                m("span", {
                  class: c(["font-semibold", e.titleClass])
                }, T(e.title), 3)
              ])
            ], 2)
          ]),
          m("nav", Ul, [
            A(w.$slots, "nav")
          ]),
          m("div", Hl, [
            A(w.$slots, "actions"),
            e.overflowActions.length ? (n(), o("div", Wl, [
              m("button", {
                onClick: p,
                class: "p-2 rounded-md hover:bg-black/5 dark:hover:bg-white/10"
              }, [
                q(R, {
                  name: "ellipsis-vertical",
                  size: "20"
                })
              ]),
              f.value ? (n(), o("div", Fl, [
                m("ul", null, [
                  (n(!0), o(oe, null, ue(e.overflowActions, (L, O) => (n(), o("li", { key: O }, [
                    m("button", {
                      onClick: L.onClick,
                      class: "w-full flex gap-2 text-left px-4 py-2 hover:bg-color-2"
                    }, [
                      L.icon ? (n(), o("span", Kl, [
                        q(R, {
                          name: L.icon
                        }, null, 8, ["name"])
                      ])) : v("", !0),
                      fe(" " + T(L.label), 1)
                    ], 8, ql)
                  ]))), 128))
                ])
              ])) : v("", !0)
            ])) : v("", !0),
            A(w.$slots, "append")
          ])
        ], 2),
        Ve(m("div", Gl, [
          m("div", Yl, [
            A(w.$slots, "mobile-nav")
          ])
        ], 512), [
          [je, k.value]
        ])
      ], 6);
    };
  }
}, Jl = {
  __name: "Badge",
  props: {
    content: {
      type: [String, Number],
      default: ""
    },
    variant: {
      type: String,
      default: "default",
      validator: (e) => ["default", "primary", "secondary", "success", "error", "warning", "info", "outline"].includes(e)
    },
    size: {
      type: String,
      default: "md",
      validator: (e) => ["xs", "sm", "md", "lg", "xl"].includes(e)
    },
    rounded: {
      type: String,
      default: "md",
      validator: (e) => ["none", "sm", "md", "lg", "full", "pill"].includes(e)
    },
    icon: {
      type: String,
      default: ""
    },
    iconType: {
      type: String,
      default: "solid",
      validator: (e) => ["solid", "outline"].includes(e)
    },
    iconPosition: {
      type: String,
      default: "left",
      validator: (e) => ["left", "right"].includes(e)
    },
    dot: {
      type: Boolean,
      default: !1
    },
    dotColor: {
      type: String,
      default: "",
      validator: (e) => ["", "primary", "secondary", "success", "error", "warning", "info"].includes(e)
    },
    bordered: {
      type: Boolean,
      default: !1
    },
    closeable: {
      type: Boolean,
      default: !1
    },
    clickable: {
      type: Boolean,
      default: !1
    },
    uppercase: {
      type: Boolean,
      default: !1
    },
    containerClass: {
      type: String,
      default: ""
    },
    containerStyle: {
      type: Object,
      default: () => ({})
    }
  },
  emits: ["click", "close"],
  setup(e, { emit: a }) {
    const t = e, l = a, r = s(() => {
      if (t.rounded === "full") {
        const k = {
          xs: "w-[18px] h-[18px] text-[10px] p-0",
          sm: "w-[20px] h-[20px] text-[10px] p-0",
          md: "w-[24px] h-[24px] text-xs p-0",
          lg: "w-[28px] h-[28px] text-sm p-0",
          xl: "w-[32px] h-[32px] text-base p-0"
        };
        return k[t.size] || k.md;
      }
      const b = {
        xs: "px-1.5 py-0.5 text-[10px] gap-0.5",
        sm: "px-2 py-0.5 text-xs gap-1",
        md: "px-2.5 py-1 text-sm gap-1",
        lg: "px-3 py-1.5 text-base gap-1.5",
        xl: "px-4 py-2 text-lg gap-2"
      };
      return b[t.size] || b.md;
    }), i = s(() => {
      const b = {
        xs: 10,
        sm: 12,
        md: 14,
        lg: 16,
        xl: 20
      };
      return b[t.size] || b.md;
    }), h = s(() => {
      const b = {
        xs: "w-1 h-1",
        sm: "w-1.5 h-1.5",
        md: "w-2 h-2",
        lg: "w-2.5 h-2.5",
        xl: "w-3 h-3"
      };
      return b[t.size] || b.md;
    }), y = s(() => {
      const b = {
        xs: "w-3 h-3",
        sm: "w-3.5 h-3.5",
        md: "w-4 h-4",
        lg: "w-5 h-5",
        xl: "w-6 h-6"
      };
      return b[t.size] || b.md;
    }), I = s(() => {
      const b = {
        default: "bg-color-3 text-ui-text-color",
        primary: "bg-primary text-white",
        secondary: "bg-secondary text-white",
        success: "bg-success text-white",
        error: "bg-error text-white",
        warning: "bg-warning text-white",
        info: "bg-info text-white",
        outline: "bg-transparent text-ui-text-color border border-color"
      };
      return b[t.variant] || b.default;
    }), z = s(() => {
      const b = {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        full: "rounded-full",
        pill: "rounded-full"
      };
      return b[t.rounded] || b.md;
    }), f = s(() => {
      if (!t.bordered) return "";
      const b = {
        default: "ring-color-4",
        primary: "ring-primary",
        secondary: "ring-secondary",
        success: "ring-success",
        error: "ring-error",
        warning: "ring-warning",
        info: "ring-info",
        outline: "ring-color"
      };
      return b[t.variant] || b.default;
    }), p = s(() => t.dotColor && {
      primary: "bg-primary",
      secondary: "bg-secondary",
      success: "bg-success",
      error: "bg-error",
      warning: "bg-warning",
      info: "bg-info"
    }[t.dotColor] || "bg-current"), d = s(() => t.uppercase ? "uppercase" : ""), u = (b) => {
      t.clickable && l("click", b);
    }, g = (b) => {
      l("close", b);
    };
    return (b, k) => {
      const w = ye("Icon");
      return n(), o("span", {
        class: c([
          "inline-flex items-center justify-center font-medium transition-all",
          r.value,
          I.value,
          z.value,
          e.bordered && "ring-1 ring-offset-1",
          f.value,
          e.clickable && "cursor-pointer hover:opacity-80",
          e.dot && "ps-1.5",
          e.containerClass
        ]),
        style: le(e.containerStyle),
        onClick: u
      }, [
        e.dot ? (n(), o("span", {
          key: 0,
          class: c([
            "rounded-full me-1.5",
            h.value,
            p.value
          ])
        }, null, 2)) : v("", !0),
        e.icon && e.iconPosition === "left" ? (n(), Q(w, {
          key: 1,
          name: e.icon,
          type: e.iconType,
          size: i.value,
          class: c(["flex-shrink-0", e.content && "me-1"])
        }, null, 8, ["name", "type", "size", "class"])) : v("", !0),
        e.content || b.$slots.default ? (n(), o("span", {
          key: 2,
          class: c(d.value)
        }, [
          A(b.$slots, "default", {}, () => [
            fe(T(e.content), 1)
          ], !0)
        ], 2)) : v("", !0),
        e.icon && e.iconPosition === "right" ? (n(), Q(w, {
          key: 3,
          name: e.icon,
          type: e.iconType,
          size: i.value,
          class: c(["flex-shrink-0", e.content && "ms-1"])
        }, null, 8, ["name", "type", "size", "class"])) : v("", !0),
        e.closeable ? (n(), o("button", {
          key: 4,
          type: "button",
          onClick: _(g, ["stop"]),
          class: c([
            "ms-1 flex-shrink-0 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors",
            y.value
          ]),
          "aria-label": "Remove badge"
        }, [
          q(w, {
            name: "x-mark",
            type: e.iconType,
            size: i.value
          }, null, 8, ["type", "size"])
        ], 2)) : v("", !0)
      ], 6);
    };
  }
}, Ql = /* @__PURE__ */ ie(Jl, [["__scopeId", "data-v-06308207"]]), Zl = {
  key: 0,
  class: "flex-shrink-0"
}, _l = {
  key: 0,
  fill: "currentColor",
  viewBox: "0 0 20 20",
  class: "h-5 w-5"
}, er = {
  key: 1,
  fill: "currentColor",
  viewBox: "0 0 20 20",
  class: "h-5 w-5"
}, tr = {
  key: 2,
  fill: "currentColor",
  viewBox: "0 0 20 20",
  class: "h-5 w-5"
}, lr = {
  key: 3,
  fill: "currentColor",
  viewBox: "0 0 20 20",
  class: "h-5 w-5"
}, rr = { class: "flex-1 min-w-0" }, nr = {
  key: 1,
  class: "flex items-center gap-2"
}, ar = {
  __name: "Banner",
  props: {
    modelValue: { type: Boolean, default: !0 },
    title: { type: String, default: "" },
    message: { type: String, default: "" },
    variant: { type: String, default: "default" },
    // default | info | success | warning | error
    icon: { type: String, default: "" },
    // info | success | warning | error | custom
    closeable: { type: Boolean, default: !0 },
    sticky: { type: Boolean, default: !1 },
    position: { type: String, default: "top" },
    // top | bottom
    timeout: { type: Number, default: 0 },
    // Auto-dismiss after X ms (0 = no auto-dismiss)
    showProgress: { type: Boolean, default: !1 },
    rounded: { type: String, default: () => we("Banner", "rounded") },
    // none | sm | md | lg
    elevation: { type: Boolean, default: !0 },
    outlined: { type: Boolean, default: !1 },
    dense: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "close", "dismiss"],
  setup(e, { expose: a, emit: t }) {
    const l = e, r = t, i = P(l.modelValue), h = P(100);
    let y = null, I = null;
    ge(() => l.modelValue, (L) => {
      i.value = L, L && l.timeout && C();
    });
    const z = s(() => l.icon), f = s(() => {
      const L = [
        "w-full relative overflow-hidden",
        l.sticky ? "sticky z-50" : "relative"
      ];
      l.sticky && L.push(l.position === "bottom" ? "bottom-0" : "top-0");
      const O = {
        default: "bg-background border-border text-foreground",
        // Dark mode: a faint tint of the colour on the dark surface, with light text
        info: "bg-blue-50 border-blue-200 text-blue-900 dark:bg-blue-500/10 dark:border-blue-500/30 dark:text-blue-200",
        success: "bg-green-50 border-green-200 text-green-900 dark:bg-green-500/10 dark:border-green-500/30 dark:text-green-200",
        warning: "bg-yellow-50 border-yellow-200 text-yellow-600 dark:bg-yellow-500/10 dark:border-yellow-500/30 dark:text-yellow-200",
        error: "bg-red-50 border-red-200 text-red-900 dark:bg-red-500/10 dark:border-red-500/30 dark:text-red-200"
      };
      return L.push(O[l.variant]), l.outlined ? L.push("border-t-4") : L.push("border-t"), l.elevation && L.push("shadow-md"), L.push(xe[l.rounded]), L;
    }), p = s(() => [
      "flex items-start gap-3",
      l.dense ? "p-3" : "p-4"
    ]), d = s(() => [
      "font-semibold",
      l.dense ? "text-sm" : "text-base"
    ]), u = s(() => [
      l.dense ? "text-xs" : "text-sm",
      "mt-1"
    ]), g = s(() => [
      "flex-shrink-0 rounded-md p-1.5",
      "hover:bg-black/5 dark:hover:bg-white/10",
      "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
      "transition-colors"
    ]), b = s(() => [
      "absolute bottom-0 start-0 h-1 transition-all duration-100",
      {
        default: "bg-gray-400",
        info: "bg-blue-400",
        success: "bg-green-400",
        warning: "bg-yellow-400",
        error: "bg-red-400"
      }[l.variant]
    ]), k = s(() => ({
      width: `${h.value}%`
    })), w = () => {
      i.value = !1, r("update:modelValue", !1), r("close"), R();
    }, C = () => {
      if (!l.timeout) return;
      R();
      const L = Date.now(), O = l.timeout;
      l.showProgress && (I = setInterval(() => {
        const Y = Date.now() - L;
        h.value = Math.max(0, 100 - Y / O * 100);
      }, 10)), y = setTimeout(() => {
        w(), r("dismiss");
      }, l.timeout);
    }, R = () => {
      y && (clearTimeout(y), y = null), I && (clearInterval(I), I = null), h.value = 100;
    };
    return Te(() => {
      i.value && l.timeout && C();
    }), ze(() => {
      R();
    }), a({ close: w }), (L, O) => (n(), Q(he, {
      "enter-active-class": "transition ease-out duration-300",
      "enter-from-class": "transform translate-y-[-100%] opacity-0",
      "enter-to-class": "transform translate-y-0 opacity-100",
      "leave-active-class": "transition ease-in duration-200",
      "leave-from-class": "transform translate-y-0 opacity-100",
      "leave-to-class": "transform translate-y-[-100%] opacity-0"
    }, {
      default: Z(() => [
        i.value ? (n(), o("div", {
          key: 0,
          class: c(f.value),
          role: "alert"
        }, [
          m("div", {
            class: c(p.value)
          }, [
            L.$slots.prepend || z.value ? (n(), o("div", Zl, [
              A(L.$slots, "prepend", {}, () => [
                z.value === "info" ? (n(), o("svg", _l, [...O[0] || (O[0] = [
                  m("path", {
                    "fill-rule": "evenodd",
                    d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z",
                    "clip-rule": "evenodd"
                  }, null, -1)
                ])])) : z.value === "success" ? (n(), o("svg", er, [...O[1] || (O[1] = [
                  m("path", {
                    "fill-rule": "evenodd",
                    d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z",
                    "clip-rule": "evenodd"
                  }, null, -1)
                ])])) : z.value === "warning" ? (n(), o("svg", tr, [...O[2] || (O[2] = [
                  m("path", {
                    "fill-rule": "evenodd",
                    d: "M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z",
                    "clip-rule": "evenodd"
                  }, null, -1)
                ])])) : z.value === "error" ? (n(), o("svg", lr, [...O[3] || (O[3] = [
                  m("path", {
                    "fill-rule": "evenodd",
                    d: "M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z",
                    "clip-rule": "evenodd"
                  }, null, -1)
                ])])) : v("", !0)
              ], !0)
            ])) : v("", !0),
            m("div", rr, [
              e.title || L.$slots.title ? (n(), o("div", {
                key: 0,
                class: c(d.value)
              }, [
                A(L.$slots, "title", {}, () => [
                  fe(T(e.title), 1)
                ], !0)
              ], 2)) : v("", !0),
              e.message || L.$slots.default ? (n(), o("div", {
                key: 1,
                class: c(u.value)
              }, [
                A(L.$slots, "default", {}, () => [
                  fe(T(e.message), 1)
                ], !0)
              ], 2)) : v("", !0)
            ]),
            L.$slots.actions || e.closeable ? (n(), o("div", nr, [
              A(L.$slots, "actions", {}, void 0, !0),
              e.closeable ? (n(), o("button", {
                key: 0,
                onClick: w,
                class: c(g.value),
                "aria-label": "Close banner"
              }, [...O[4] || (O[4] = [
                m("svg", {
                  class: "h-4 w-4",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24"
                }, [
                  m("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "2",
                    d: "M6 18L18 6M6 6l12 12"
                  })
                ], -1)
              ])], 2)) : v("", !0)
            ])) : v("", !0)
          ], 2),
          e.timeout && e.showProgress ? (n(), o("div", {
            key: 0,
            class: c(b.value),
            style: le(k.value)
          }, null, 6)) : v("", !0)
        ], 2)) : v("", !0)
      ]),
      _: 3
    }));
  }
}, or = /* @__PURE__ */ ie(ar, [["__scopeId", "data-v-97be5f7f"]]), sr = ["aria-label"], ir = {
  key: 0,
  class: "flex items-center"
}, dr = ["href"], ur = { key: 1 }, cr = ["href", "onClick"], fr = ["aria-current"], mr = { key: 1 }, gr = {
  __name: "Breadcrumbs",
  props: {
    items: {
      type: Array,
      required: !0,
      validator: (e) => e.every((a) => a.label)
    },
    separator: {
      type: String,
      default: "/"
    },
    separatorIcon: {
      type: String,
      default: ""
    },
    showHome: {
      type: Boolean,
      default: !1
    },
    homeIcon: {
      type: String,
      default: "home"
    },
    homeHref: {
      type: String,
      default: "/"
    },
    size: {
      type: String,
      default: "md",
      validator: (e) => ["sm", "md", "lg"].includes(e)
    },
    variant: {
      type: String,
      default: "default",
      validator: (e) => ["default", "muted", "bold"].includes(e)
    },
    truncate: {
      type: Boolean,
      default: !1
    },
    ariaLabel: {
      type: String,
      default: "Breadcrumb"
    },
    containerClass: {
      type: String,
      default: ""
    },
    containerStyle: {
      type: Object,
      default: () => ({})
    }
  },
  emits: ["click", "item-click"],
  setup(e, { emit: a }) {
    const t = e, l = a, r = s(() => {
      const f = {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base"
      };
      return f[t.size] || f.md;
    }), i = s(() => {
      const f = {
        sm: "gap-1",
        md: "gap-2",
        lg: "gap-3"
      };
      return f[t.size] || f.md;
    }), h = s(() => {
      const f = {
        default: "text-ui-text-secondary hover:underline",
        muted: "text-ui-text-secondary/70 hover:text-ui-text-secondary hover:underline",
        bold: "text-ui-text-color font-medium hover:underline"
      };
      return f[t.variant] || f.default;
    }), y = s(() => {
      const f = {
        default: "text-ui-text-color font-medium",
        muted: "text-ui-text-secondary",
        bold: "text-ui-text-color font-semibold"
      };
      return f[t.variant] || f.default;
    }), I = s(() => "text-ui-text-secondary/50"), z = (f, p) => {
      f.disabled || (l("item-click", { item: f, index: p }), l("click", { item: f, index: p }));
    };
    return (f, p) => {
      const d = ye("Icon");
      return n(), o("nav", {
        "aria-label": e.ariaLabel,
        class: c([
          "flex items-center",
          e.containerClass
        ]),
        style: le(e.containerStyle)
      }, [
        m("ol", {
          class: c([
            "flex items-center flex-wrap",
            r.value,
            i.value
          ])
        }, [
          e.showHome ? (n(), o("li", ir, [
            m("a", {
              href: e.homeHref,
              onClick: p[0] || (p[0] = _((u) => z({ label: "Home", href: e.homeHref, icon: e.homeIcon }, 0), ["prevent"])),
              class: c([
                "inline-flex items-center transition-colors",
                h.value,
                "hover:text-primary"
              ])
            }, [
              q(d, {
                name: e.homeIcon,
                size: 16,
                color: "text-current"
              }, null, 8, ["name"])
            ], 10, dr),
            m("span", {
              class: c(["mx-2", I.value])
            }, [
              e.separatorIcon ? (n(), Q(d, {
                key: 0,
                name: e.separatorIcon,
                size: 12,
                color: "text-current"
              }, null, 8, ["name"])) : (n(), o("span", ur, T(e.separator), 1))
            ], 2)
          ])) : v("", !0),
          (n(!0), o(oe, null, ue(e.items, (u, g) => (n(), o("li", {
            key: g,
            class: "flex items-center"
          }, [
            A(f.$slots, "item", {
              item: u,
              index: g,
              isLast: g === e.items.length - 1
            }, () => [
              g !== e.items.length - 1 && !u.disabled ? (n(), o("a", {
                key: 0,
                href: u.href || "#",
                onClick: _((b) => z(u, g), ["prevent"]),
                class: c([
                  "inline-flex items-center gap-2 transition-colors",
                  h.value,
                  "hover:text-primary",
                  u.class
                ])
              }, [
                u.icon ? (n(), Q(d, {
                  key: 0,
                  name: u.icon,
                  size: 14,
                  color: "text-current"
                }, null, 8, ["name"])) : v("", !0),
                m("span", null, T(u.label), 1)
              ], 10, cr)) : (n(), o("span", {
                key: 1,
                class: c([
                  "inline-flex items-center gap-2",
                  y.value,
                  u.disabled && "opacity-50 cursor-not-allowed",
                  u.class
                ]),
                "aria-current": g === e.items.length - 1 ? "page" : void 0
              }, [
                u.icon ? (n(), Q(d, {
                  key: 0,
                  name: u.icon,
                  size: 14,
                  color: "text-current"
                }, null, 8, ["name"])) : v("", !0),
                m("span", {
                  class: c(e.truncate && "truncate max-w-[200px]")
                }, T(u.label), 3)
              ], 10, fr))
            ], !0),
            g !== e.items.length - 1 ? (n(), o("span", {
              key: 0,
              class: c(["mx-2", I.value]),
              "aria-hidden": "true"
            }, [
              A(f.$slots, "separator", {}, () => [
                e.separatorIcon ? (n(), Q(d, {
                  key: 0,
                  name: e.separatorIcon,
                  size: 12,
                  color: "text-current"
                }, null, 8, ["name"])) : (n(), o("span", mr, T(e.separator), 1))
              ], !0)
            ], 2)) : v("", !0)
          ]))), 128))
        ], 2)
      ], 14, sr);
    };
  }
}, yr = /* @__PURE__ */ ie(gr, [["__scopeId", "data-v-c86efb83"]]), vr = {
  key: 0,
  class: "rr"
}, pr = {
  __name: "Card",
  props: {
    //main card props
    labels: { type: [String, Object], default: () => ({ title: "", body: "", footer: "" }) },
    id: { type: String, default: "" },
    width: { type: String, default: "w-[300px] md:w-full" },
    title: { type: [String, Object], default: "" },
    cardClass: { type: [String, Object], default: "" },
    overflow: { type: String, default: "overflow-auto" },
    bg: { type: String, default: "ui-bg-color" },
    border: { type: String, default: "ui-border-color" },
    rounded: { type: String, default: () => we("Card", "rounded") },
    shadow: { type: String, default: "" },
    item: { type: Object, default: null },
    //body props
    bodyClass: { type: String, default: "overflow-y-auto " },
    margin: { type: String, default: "mx-0 my-6" },
    padding: { type: String, default: "px-6 py-4" },
    textColor: { type: String, default: "ui-text-color" },
    textSize: { type: String, default: "text-base" },
    // header props
    headerClass: { type: String, default: "" },
    titleClass: { type: String, default: "" },
    headerBg: { type: String, default: "" },
    headerText: { type: String, default: "ui-text-color" },
    headerTextSize: { type: String, default: "text-lg font-semibold" },
    headerBd: { type: String, default: "" },
    headerMargin: { type: String, default: "" },
    headerPadding: { type: String, default: "px-6 pt-4" },
    //footer props
    footerClass: { type: String, default: "" },
    footerBg: { type: String, default: "" },
    footerText: { type: String, default: "ui-text-color" },
    footerTextSize: { type: String, default: "" },
    footerBd: { type: String, default: "" },
    footerMargin: { type: String, default: "" },
    footerPadding: { type: String, default: "px-6 py-4" }
  },
  setup(e) {
    const a = e, t = s(() => ({
      id: a.id
    })), l = s(() => tt(a.labels));
    return (r, i) => (n(), o("div", {
      class: c([e.margin, e.border, G(xe)[e.rounded], e.shadow, e.cardClass, e.width, e.bg, "relative"])
    }, [
      r.$slots.header || e.title || l.value.title ? (n(), o("div", vr, [
        A(r.$slots, "header", {}, () => [
          m("div", {
            class: c([e.headerClass, e.headerBg, e.headerPadding, G(Yt)[e.rounded], e.headerBd, e.headerText, "overflow-hidden"])
          }, [
            m("h3", {
              class: c([e.titleClass, e.headerTextSize])
            }, T(l.value.title ? l.value.title : a.title), 3)
          ], 2)
        ])
      ])) : v("", !0),
      m("div", {
        class: c([e.bodyClass, e.padding, e.textColor, e.textSize])
      }, [
        A(r.$slots, "default", { attrs: t.value }, () => [
          fe(T(l.value.body ? l.value.body : ""), 1)
        ])
      ], 2),
      r.$slots.footer ? (n(), o("div", {
        key: 1,
        class: c([e.footerClass, e.footerBg, e.footerText, e.footerTextSize, e.footerBd, e.footerMargin, e.footerPadding, G(Xt)[e.rounded]])
      }, [
        A(r.$slots, "footer", {}, () => [
          fe(T(l.value.footer ? l.value.footer : ""), 1)
        ])
      ], 2)) : v("", !0)
    ], 2));
  }
}, Ue = P(null);
function hr() {
  function e(l) {
    const r = typeof l == "string" ? { message: l } : l;
    return new Promise((i) => {
      Ue.value = { options: r, resolve: i };
    });
  }
  function a() {
    Ue.value?.resolve(!0), Ue.value = null;
  }
  function t() {
    Ue.value?.resolve(!1), Ue.value = null;
  }
  return { pending: Ue, confirm: e, accept: a, dismiss: t };
}
const br = { class: "px-3 pt-6 pb-2 flex flex-col items-center text-center gap-3" }, xr = {
  key: 0,
  class: "text-base font-semibold leading-snug"
}, wr = { class: "text-sm ui-text-secondary leading-relaxed" }, kr = { class: "flex justify-end gap-2 px-3 py-4" }, Sr = /* @__PURE__ */ ke({
  __name: "ConfirmDialog",
  setup(e) {
    const { pending: a, accept: t, dismiss: l } = hr(), r = s(() => !!a.value), i = s(() => a.value?.options.variant ?? "danger"), h = s(() => ({
      danger: "trash",
      warning: "exclamation-triangle",
      info: "information-circle"
    })[i.value] ?? "trash"), y = s(() => ({
      danger: "text-red-500",
      warning: "text-yellow-500",
      info: "text-blue-500"
    })[i.value] ?? "text-red-500"), I = s(() => {
      const f = {
        danger: "bg-red-100 dark:bg-red-900/30",
        warning: "bg-yellow-100 dark:bg-yellow-900/30",
        info: "bg-blue-100 dark:bg-blue-900/30"
      };
      return f[i.value] ?? f.danger;
    }), z = s(() => ({ danger: "danger", warning: "warning", info: "primary" })[i.value] ?? "danger");
    return (f, p) => {
      const d = ye("Icon"), u = ye("Button"), g = ye("Overlay");
      return n(), Q(g, {
        "model-value": r.value,
        persistent: !1,
        width: "md:w-[420px] w-[90vw]",
        "z-index": "z-[200]",
        "onUpdate:modelValue": G(l)
      }, {
        footer: Z(() => [
          m("div", kr, [
            q(u, {
              label: G(a)?.options.cancelLabel ?? "Cancel",
              variant: "outlined",
              color: "gray",
              "prepend-icon": "x-mark",
              size: "sm",
              onClick: G(l)
            }, null, 8, ["label", "onClick"]),
            q(u, {
              label: G(a)?.options.confirmLabel ?? "Confirm",
              color: z.value,
              "prepend-icon": "check",
              size: "sm",
              onClick: G(t)
            }, null, 8, ["label", "color", "onClick"])
          ])
        ]),
        default: Z(() => [
          m("div", br, [
            m("div", {
              class: c(["flex items-center justify-center w-14 h-14 rounded-full flex-shrink-0", I.value])
            }, [
              q(d, {
                name: h.value,
                size: 28,
                color: y.value
              }, null, 8, ["name", "color"])
            ], 2),
            G(a)?.options.title ? (n(), o("h3", xr, T(G(a).options.title), 1)) : v("", !0),
            m("p", wr, T(G(a)?.options.message), 1)
          ])
        ]),
        _: 1
      }, 8, ["model-value", "onUpdate:modelValue"]);
    };
  }
}), Cr = ["aria-orientation"], $r = {
  __name: "Divider",
  props: {
    orientation: {
      type: String,
      default: "horizontal",
      validator: (e) => ["horizontal", "vertical"].includes(e)
    },
    variant: {
      type: String,
      default: "default",
      validator: (e) => ["default", "dashed", "dotted", "thick", "gradient"].includes(e)
    },
    thickness: {
      type: String,
      default: "thin",
      validator: (e) => ["thin", "medium", "thick"].includes(e)
    },
    spacing: {
      type: String,
      default: "md",
      validator: (e) => ["none", "xs", "sm", "md", "lg", "xl"].includes(e)
    },
    position: {
      type: String,
      default: "center",
      validator: (e) => ["left", "center", "right"].includes(e)
    },
    text: {
      type: String,
      default: ""
    },
    textSize: {
      type: String,
      default: "sm",
      validator: (e) => ["xs", "sm", "base", "lg"].includes(e)
    },
    color: {
      type: String,
      default: ""
    },
    inset: {
      type: Boolean,
      default: !1
    },
    containerClass: {
      type: String,
      default: ""
    },
    containerStyle: {
      type: Object,
      default: () => ({})
    }
  },
  setup(e) {
    const a = e, t = lt(), l = s(() => !!(a.text || t.default)), r = s(() => a.orientation === "vertical" ? "flex-col h-full" : "flex-row w-full"), i = s(() => {
      if (a.orientation === "vertical") {
        const p = {
          none: "",
          xs: "mx-1",
          sm: "mx-2",
          md: "mx-4",
          lg: "mx-6",
          xl: "mx-8"
        };
        return p[a.spacing] || p.md;
      } else {
        const p = {
          none: "",
          xs: "my-1",
          sm: "my-2",
          md: "my-4",
          lg: "my-6",
          xl: "my-8"
        };
        return p[a.spacing] || p.md;
      }
    }), h = s(() => `${a.inset ? a.orientation === "vertical" ? "my-4" : "mx-4" : ""}`), y = s(() => {
      if (a.orientation === "vertical") {
        const p = {
          thin: "w-px",
          medium: "w-0.5",
          thick: "w-1"
        };
        return p[a.thickness] || p.thin;
      } else {
        const p = {
          thin: "h-px",
          medium: "h-0.5",
          thick: "h-1"
        };
        return p[a.thickness] || p.thin;
      }
    }), I = s(() => {
      const p = {
        default: "bg-color-3 border-color-3",
        dashed: "border-color-3 border-dashed",
        dotted: "border-color-3 border-dotted",
        thick: "bg-color-3 border-color-3",
        gradient: "bg-gradient-to-r from-transparent via-color-3 to-transparent"
      }, d = p[a.variant] || p.default;
      if (a.variant === "dashed" || a.variant === "dotted") {
        const u = a.orientation === "vertical" ? "border-l" : "border-t";
        return `${d} ${u}`;
      }
      return d;
    }), z = s(() => a.color ? a.variant === "dashed" || a.variant === "dotted" ? { borderColor: a.color } : { backgroundColor: a.color } : {}), f = s(() => {
      const p = a.orientation === "vertical" ? "py-2" : "px-4", d = {
        xs: "text-xs",
        sm: "text-sm",
        base: "text-base",
        lg: "text-lg"
      };
      return `${p} ${d[a.textSize] || d.sm} text-ui-text-secondary font-medium`;
    });
    return (p, d) => (n(), o("div", {
      class: c([
        "flex items-center",
        r.value,
        i.value,
        e.containerClass
      ]),
      style: le(e.containerStyle),
      role: "separator",
      "aria-orientation": e.orientation
    }, [
      l.value && e.orientation === "horizontal" && e.position === "left" ? (n(), o("div", {
        key: 0,
        class: c(["flex-shrink-0", f.value])
      }, [
        A(p.$slots, "default", {}, () => [
          fe(T(e.text), 1)
        ], !0)
      ], 2)) : v("", !0),
      m("div", {
        class: c([
          "flex-grow",
          h.value,
          y.value,
          I.value,
          e.orientation === "vertical" && "h-full"
        ]),
        style: le(z.value)
      }, null, 6),
      l.value && e.orientation === "horizontal" && e.position === "center" ? (n(), o("div", {
        key: 1,
        class: c(["flex-shrink-0", f.value])
      }, [
        A(p.$slots, "default", {}, () => [
          fe(T(e.text), 1)
        ], !0)
      ], 2)) : v("", !0),
      l.value && e.orientation === "horizontal" ? (n(), o("div", {
        key: 2,
        class: c([
          "flex-grow",
          h.value,
          y.value,
          I.value
        ]),
        style: le(z.value)
      }, null, 6)) : v("", !0),
      l.value && e.orientation === "horizontal" && e.position === "right" ? (n(), o("div", {
        key: 3,
        class: c(["flex-shrink-0", f.value])
      }, [
        A(p.$slots, "default", {}, () => [
          fe(T(e.text), 1)
        ], !0)
      ], 2)) : v("", !0)
    ], 14, Cr));
  }
}, zr = /* @__PURE__ */ ie($r, [["__scopeId", "data-v-3b94e81d"]]), Ge = /* @__PURE__ */ ke({
  inheritAttrs: !1,
  __name: "Icon",
  props: {
    name: {},
    type: { default: "solid" },
    size: { default: 24 },
    color: { default: "currentColor" },
    strokeWidth: { default: void 0 }
  },
  setup(e) {
    const a = e, t = Et(), l = (d) => d.replace(/-([a-z])/g, (u, g) => g.toUpperCase()).replace(/(?:^|_|\s|-)(\w)/g, (u, g) => g.toUpperCase()).replace(/Icon$/, "") + "Icon", r = s(() => l(a.name)), i = s(() => {
      const d = Number(a.size);
      return Number.isFinite(d) && d > 0 ? d : null;
    }), h = s(() => {
      if (a.type === "outline") return ["o24"];
      if (a.type === "micro") return ["s16", "s20", "s24"];
      if (a.type === "mini") return ["s20", "s24"];
      const d = i.value;
      if (d !== null) {
        if (d <= 16) return ["s16", "s20", "s24"];
        if (d <= 20) return ["s20", "s24"];
      }
      return ["s24"];
    });
    async function y(d) {
      switch (d) {
        case "o24":
          return await import("./index-CdjTVJ3l.js");
        case "s20":
          return await import("./index-CzckdG3U.js");
        case "s16":
          return await import("./index-5JdaCs2M.js");
        default:
          return await import("./index-BeQxidt5.js");
      }
    }
    const I = s(
      () => ot({
        loader: async () => {
          for (const d of h.value) {
            const u = (await y(d))[r.value];
            if (u) return u;
          }
          throw new Error(`Icon "${r.value}" not found in ${a.type} icons`);
        },
        loadingComponent: ot(
          async () => (await import("./index-CdjTVJ3l.js")).ArrowPathIcon
        ),
        errorComponent: ot(
          async () => (await import("./index-BeQxidt5.js")).ExclamationTriangleIcon
        ),
        delay: 200,
        timeout: 5e3
      })
    ), z = s(() => {
      if (a.strokeWidth !== void 0 && a.strokeWidth !== null && a.strokeWidth !== "") {
        const u = Number(a.strokeWidth);
        if (Number.isFinite(u) && u > 0) return u;
      }
      if (a.type !== "outline") return null;
      const d = i.value;
      return d === null || d >= 20 ? null : +(1.25 * 24 / d).toFixed(3);
    }), f = (d) => d ? /(?:^|\s)(?:text-|fill-|stroke-|bg-|ring-|border-)/.test(d) : !1, p = s(() => {
      const d = /^\d+(\.\d+)?$/.test(String(a.size)) ? `${a.size}px` : String(a.size), g = ["hero-icon", f(a.color) ? a.color : "", t.class].filter(Boolean), b = typeof t.style == "object" && t.style ? t.style : {}, { class: k, style: w, ...C } = t;
      return {
        ...C,
        class: g,
        style: {
          ...b,
          width: d,
          height: d,
          minWidth: d,
          maxWidth: d,
          minHeight: d,
          maxHeight: d,
          // Read by the .hero-icon > svg rule; overridable per instance.
          ...z.value !== null ? { "--hero-stroke": String(z.value) } : {},
          ...f(a.color) ? {} : { color: a.color }
        }
      };
    });
    return (d, u) => (n(), o("span", Dt(Lt(p.value)), [
      (n(), Q(Ne(I.value)))
    ], 16));
  }
}), Br = ["aria-hidden"], Ir = ["aria-modal", "aria-labelledby"], Vr = { class: "min-w-0 flex-1" }, Tr = {
  key: 0,
  class: "mt-0.5 text-sm ui-text-secondary"
}, Mr = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])', Ar = /* @__PURE__ */ ke({
  __name: "Drawer",
  props: {
    modelValue: { type: Boolean },
    location: { default: "right" },
    size: { default: 400 },
    title: {},
    subtitle: {},
    persistent: { type: Boolean },
    closebutton: { type: Boolean, default: !0 },
    scrim: { type: Boolean, default: !0 },
    lockScroll: { type: Boolean, default: !0 },
    teleport: { type: Boolean, default: !0 },
    zIndex: { default: "z-50" },
    panelClass: {},
    headerClass: {},
    contentClass: {},
    footerClass: {}
  },
  emits: ["update:modelValue", "open", "close"],
  setup(e, { emit: a }) {
    const t = e, l = a, r = s({
      get: () => t.modelValue,
      set: (O) => l("update:modelValue", O)
    }), i = P(t.modelValue), h = P(), y = P(!1), I = `ui-drawer-title-${Math.random().toString(36).slice(2, 9)}`;
    let z = null, f = "";
    const p = s(
      () => t.location === "start" ? "left" : t.location === "end" ? "right" : t.location
    ), d = s(() => p.value === "left" || p.value === "right"), u = s(() => typeof t.size == "number" ? `${t.size}px` : t.size), g = s(
      () => d.value ? { width: `min(${u.value}, 100vw)` } : { height: `min(${u.value}, 100dvh)` }
    ), b = s(() => ({
      right: "inset-y-0 right-0",
      left: "inset-y-0 left-0",
      top: "inset-x-0 top-0",
      bottom: "inset-x-0 bottom-0 rounded-t-2xl"
    })[p.value]), k = s(() => ({
      right: "border-l border-color-3",
      left: "border-r border-color-3",
      top: "border-b border-color-3",
      bottom: "border-t border-color-3"
    })[p.value]);
    function w() {
      r.value = !1;
    }
    function C() {
      if (t.persistent) {
        y.value = !0, setTimeout(() => y.value = !1, 400);
        return;
      }
      w();
    }
    function R(O) {
      if (O.key === "Escape") {
        O.stopPropagation(), C();
        return;
      }
      if (O.key === "Tab" && h.value) {
        const Y = Array.from(h.value.querySelectorAll(Mr)).filter((ee) => ee.offsetParent !== null);
        if (!Y.length) {
          O.preventDefault();
          return;
        }
        const ae = Y[0], j = Y[Y.length - 1];
        O.shiftKey && document.activeElement === ae ? (O.preventDefault(), j.focus()) : !O.shiftKey && document.activeElement === j && (O.preventDefault(), ae.focus());
      }
    }
    function L(O) {
      !t.lockScroll || typeof document > "u" || (O ? (f = document.body.style.overflow, document.body.style.overflow = "hidden") : document.body.style.overflow = f);
    }
    return ge(
      () => t.modelValue,
      async (O) => {
        O ? (i.value = !0, z = document.activeElement, L(!0), l("open"), await Me(), h.value?.focus()) : (L(!1), l("close"), z?.focus?.());
      },
      { immediate: !1 }
    ), t.modelValue && typeof document < "u" && L(!0), ze(() => {
      t.modelValue && L(!1);
    }), (O, Y) => (n(), Q(He, {
      to: "body",
      disabled: !e.teleport
    }, [
      i.value ? (n(), o("div", {
        key: 0,
        class: c(["fixed inset-0", [e.zIndex, !e.scrim && "pointer-events-none"]]),
        "aria-hidden": !r.value
      }, [
        q(he, {
          name: "ui-drawer-fade",
          appear: ""
        }, {
          default: Z(() => [
            r.value && e.scrim ? (n(), o("div", {
              key: 0,
              class: "absolute inset-0 bg-black/30 backdrop-blur-[1px]",
              onClick: C
            })) : v("", !0)
          ]),
          _: 1
        }),
        q(he, {
          name: `ui-drawer-${p.value}`,
          appear: "",
          onAfterLeave: Y[0] || (Y[0] = (ae) => i.value = !1)
        }, {
          default: Z(() => [
            r.value ? (n(), o("aside", {
              key: 0,
              ref_key: "panel",
              ref: h,
              role: "dialog",
              "aria-modal": e.scrim ? "true" : void 0,
              "aria-labelledby": e.title ? I : void 0,
              tabindex: "-1",
              class: c(["pointer-events-auto absolute flex flex-col ui-bg-color ui-text-color shadow-2xl outline-none", [b.value, k.value, y.value && "animate-shake", e.panelClass]]),
              style: le(g.value),
              onKeydown: R
            }, [
              e.title || O.$slots.header || e.closebutton ? (n(), o("header", {
                key: 0,
                class: c(["flex shrink-0 items-center gap-3 border-b border-color-3 px-5 py-4", e.headerClass])
              }, [
                m("div", Vr, [
                  A(O.$slots, "header", {}, () => [
                    m("h2", {
                      id: I,
                      class: "truncate text-lg font-semibold"
                    }, T(e.title), 1),
                    e.subtitle ? (n(), o("p", Tr, T(e.subtitle), 1)) : v("", !0)
                  ], !0)
                ]),
                e.closebutton ? (n(), o("button", {
                  key: 0,
                  type: "button",
                  class: "-me-1 grid h-8 w-8 shrink-0 place-items-center rounded-md ui-text-secondary transition-colors hover:bg-black/5 dark:hover:bg-white/10",
                  "aria-label": "Close",
                  onClick: w
                }, [
                  q(Ge, {
                    name: "x-mark",
                    type: "outline",
                    size: 20
                  })
                ])) : v("", !0)
              ], 2)) : v("", !0),
              m("div", {
                class: c(["min-h-0 flex-1 overflow-y-auto px-5 py-4", e.contentClass])
              }, [
                A(O.$slots, "default", { close: w }, void 0, !0)
              ], 2),
              O.$slots.footer ? (n(), o("footer", {
                key: 1,
                class: c(["flex shrink-0 items-center justify-end gap-2 border-t border-color-3 px-5 py-3", e.footerClass])
              }, [
                A(O.$slots, "footer", { close: w }, void 0, !0)
              ], 2)) : v("", !0)
            ], 46, Ir)) : v("", !0)
          ]),
          _: 3
        }, 8, ["name"])
      ], 10, Br)) : v("", !0)
    ], 8, ["disabled"]));
  }
}), Pr = /* @__PURE__ */ ie(Ar, [["__scopeId", "data-v-dc321c44"]]), Or = ["onClick"], Er = {
  __name: "Dropdown",
  props: {
    modelValue: { type: Boolean, default: !1 },
    label: { type: String, default: "Menu" },
    items: { type: Array, default: () => [] },
    width: { type: [String, Number], default: "auto" },
    minWidth: { type: [String, Number], default: "200" },
    maxHeight: { type: [String, Number], default: "400" },
    align: { type: String, default: "left" },
    // left | right | center
    offsetX: { type: Number, default: 0 },
    offsetY: { type: Number, default: 8 },
    openOnHover: { type: Boolean, default: !1 },
    closeOnContentClick: { type: Boolean, default: !0 },
    disabled: { type: Boolean, default: !1 },
    elevation: { type: Number, default: 8 },
    rounded: { type: String, default: () => we("Dropdown", "rounded") },
    // none | sm | md | lg | xl
    dense: { type: Boolean, default: !1 },
    color: { type: String, default: () => we("Dropdown", "color") },
    variant: { type: String, default: "contained" },
    // contained | outlined | text | tonal | white | plain
    size: { type: String, default: () => we("Dropdown", "size") },
    // xs | sm | md | lg | xl
    icon: { type: String, default: "" }
  },
  emits: ["update:modelValue", "select", "opened", "closed"],
  setup(e, { expose: a, emit: t }) {
    const l = e, r = t, i = P(l.modelValue), h = P(null), y = P(null), I = P({}), z = s(() => {
      const O = Ke[l.color] || Ke.gray;
      return O[l.variant] || O.contained;
    }), f = s(() => [
      "inline-flex items-center justify-center font-medium transition-all cursor-pointer select-none",
      l.icon ? "" : mt[l.size],
      xe[l.rounded],
      "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
      "disabled:pointer-events-none disabled:opacity-50",
      z.value,
      l.disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
    ]), p = s(() => [
      "fixed z-50 ui-bg-color",
      "border border-color shadow-lg",
      xe[l.rounded],
      "p-1.5",
      "overflow-auto"
    ]), d = s(() => [
      "relative flex cursor-pointer select-none items-center",
      xe[l.rounded],
      "px-2.5 py-1.5 text-sm outline-none transition-colors",
      "hover:bg-color-1 ui-text-color",
      "focus:bg-color-2",
      "data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
    ]);
    ge(() => l.modelValue, (O) => {
      i.value = O, O && Me(() => w());
    });
    const u = () => {
      l.disabled || (i.value = !i.value, r("update:modelValue", i.value), i.value ? (r("opened"), Me(() => w())) : r("closed"));
    }, g = () => {
      l.disabled || i.value || (i.value = !0, r("update:modelValue", !0), r("opened"), Me(() => w()));
    }, b = () => {
      i.value && (i.value = !1, r("update:modelValue", !1), r("closed"));
    }, k = (O) => {
      r("select", O), l.closeOnContentClick && b();
    }, w = () => {
      if (!h.value || !y.value) return;
      const O = h.value.getBoundingClientRect(), Y = y.value.getBoundingClientRect(), ae = {
        width: window.innerWidth,
        height: window.innerHeight
      };
      let j = O.bottom + l.offsetY, ee = O.left + l.offsetX;
      const se = j + Y.height > ae.height, D = ee + Y.width > ae.width;
      se && (j = O.top - Y.height - l.offsetY), l.align === "right" ? ee = O.right - Y.width + l.offsetX : l.align === "center" && (ee = O.left + O.width / 2 - Y.width / 2 + l.offsetX), D && (ee = ae.width - Y.width - 8), ee < 8 && (ee = 8);
      const N = l.width === "auto" ? `${Math.max(O.width, parseInt(l.minWidth))}px` : typeof l.width == "number" ? `${l.width}px` : l.width;
      I.value = {
        position: "fixed",
        top: `${j}px`,
        left: `${ee}px`,
        width: N,
        minWidth: `${l.minWidth}px`,
        maxHeight: `${l.maxHeight}px`,
        zIndex: 50 + l.elevation
      };
    }, C = (O) => {
      h.value && !h.value.contains(O.target) && y.value && !y.value.contains(O.target) && b();
    }, R = () => {
      l.openOnHover && g();
    }, L = () => {
      l.openOnHover && b();
    };
    return Te(() => {
      document.addEventListener("click", C), window.addEventListener("scroll", w, !0), window.addEventListener("resize", w), l.openOnHover && h.value && (h.value.addEventListener("mouseenter", R), h.value.addEventListener("mouseleave", L));
    }), ze(() => {
      document.removeEventListener("click", C), window.removeEventListener("scroll", w, !0), window.removeEventListener("resize", w), l.openOnHover && h.value && (h.value.removeEventListener("mouseenter", R), h.value.removeEventListener("mouseleave", L));
    }), a({ open: g, close: b, toggle: u }), (O, Y) => (n(), o(oe, null, [
      m("div", {
        ref_key: "triggerRef",
        ref: h,
        onClick: u,
        class: "inline-block"
      }, [
        A(O.$slots, "trigger", {}, () => [
          m("button", {
            class: c(f.value)
          }, [
            A(O.$slots, "label", {}, () => [
              fe(T(e.label), 1)
            ], !0),
            (n(), o("svg", {
              class: c(["ms-2 h-4 w-4 transition-transform", { "rotate-180": i.value }]),
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24"
            }, [...Y[0] || (Y[0] = [
              m("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "2",
                d: "M19 9l-7 7-7-7"
              }, null, -1)
            ])], 2))
          ], 2)
        ], !0)
      ], 512),
      (n(), Q(He, { to: "body" }, [
        q(he, {
          "enter-active-class": "transition ease-out duration-100",
          "enter-from-class": "transform opacity-0 scale-95",
          "enter-to-class": "transform opacity-100 scale-100",
          "leave-active-class": "transition ease-in duration-75",
          "leave-from-class": "transform opacity-100 scale-100",
          "leave-to-class": "transform opacity-0 scale-95"
        }, {
          default: Z(() => [
            i.value ? (n(), o("div", {
              key: 0,
              ref_key: "menuRef",
              ref: y,
              style: le(I.value),
              class: c(p.value)
            }, [
              A(O.$slots, "default", {}, () => [
                (n(!0), o(oe, null, ue(e.items, (ae, j) => (n(), o("div", {
                  key: j,
                  onClick: (ee) => k(ae),
                  class: c(d.value)
                }, T(ae.label || ae), 11, Or))), 128))
              ], !0)
            ], 6)) : v("", !0)
          ]),
          _: 3
        })
      ]))
    ], 64));
  }
}, Dr = /* @__PURE__ */ ie(Er, [["__scopeId", "data-v-4ef400d2"]]), Lr = ["tabindex"], jr = {
  key: 0,
  class: "mr-2"
}, Nr = { class: "flex-1" }, Rr = {
  key: 1,
  class: "ml-2"
}, Ur = {
  __name: "DropdownItem",
  props: {
    disabled: { type: Boolean, default: !1 },
    active: { type: Boolean, default: !1 },
    dense: { type: Boolean, default: !1 },
    rounded: {
      type: String,
      default: "lg"
      // none | sm | md | lg | xl | full
    },
    label: {
      type: String,
      default: ""
    },
    icon: {
      type: String,
      default: ""
    },
    size: {
      type: String,
      default: "md"
      // xs | sm | md | lg | xl
    },
    prependIcon: {
      type: String,
      default: ""
    },
    appendIcon: {
      type: String,
      default: ""
    },
    color: {
      type: String,
      default: "primary"
    }
  },
  emits: ["select"],
  setup(e, { emit: a }) {
    const t = {
      xs: "text-xs  px-2   py-1",
      sm: "text-xs  px-2.5 py-1.5",
      md: "text-sm  px-2.5 py-1.5",
      lg: "text-sm  px-3   py-2",
      xl: "text-base px-3  py-2.5"
    }, l = e, r = a, i = s(() => [
      "relative flex cursor-pointer select-none items-center gap-2",
      "outline-none transition-colors",
      xe[l.rounded],
      t[l.size] ?? t.md,
      l.disabled ? "pointer-events-none opacity-50" : "hover:bg-color-1 ui-text-color focus:bg-color-2",
      l.active ? "bg-color-2 ui-text-color" : ""
    ]), h = () => {
      l.disabled || r("select");
    };
    return (y, I) => {
      const z = ye("Icon");
      return n(), o("div", {
        onClick: h,
        class: c(i.value),
        role: "menuitem",
        tabindex: e.disabled ? -1 : 0
      }, [
        y.$slots.prepend || e.prependIcon ? (n(), o("span", jr, [
          A(y.$slots, "prepend", {}, () => [
            e.prependIcon ? (n(), Q(z, {
              key: 0,
              name: e.prependIcon,
              type: "outline",
              size: G(Pe)[l.size],
              color: "text-current"
            }, null, 8, ["name", "size"])) : v("", !0)
          ])
        ])) : v("", !0),
        m("span", Nr, [
          A(y.$slots, "default", {}, () => [
            fe(T(e.label), 1)
          ])
        ]),
        y.$slots.append || e.appendIcon ? (n(), o("span", Rr, [
          A(y.$slots, "append", {}, () => [
            e.appendIcon ? (n(), Q(z, {
              key: 0,
              name: e.appendIcon,
              type: "outline",
              size: G(Pe)[l.size],
              stroke: "currentColor",
              color: "text-current"
            }, null, 8, ["name", "size"])) : v("", !0)
          ])
        ])) : v("", !0)
      ], 10, Lr);
    };
  }
}, Hr = ["onClick", "onKeydown", "aria-expanded", "aria-controls"], Wr = {
  key: 0,
  class: "flex-shrink-0 me-3"
}, Fr = { class: "w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold" }, qr = { class: "flex-1 min-w-0" }, Kr = { class: "font-semibold ui-text-color truncate" }, Gr = {
  key: 0,
  class: "text-sm ui-text-secondary truncate mt-1"
}, Yr = {
  key: 1,
  class: "flex-shrink-0 ms-4 flex items-center gap-2"
}, Xr = {
  key: 1,
  class: "text-ui-text-secondary"
}, Jr = ["id"], Qr = { class: "px-6 py-4 border-t border-color bg-color-2 text-ui-text-color" }, Zr = {
  key: 0,
  class: "flex gap-2 mt-4 pt-4 border-t border-color"
}, _r = ["onClick"], en = {
  __name: "Expansion",
  props: {
    items: {
      type: Array,
      required: !0,
      validator: (e) => Array.isArray(e) && e.length > 0
    },
    modelValue: { type: [Number, Array], default: 0 },
    exclusive: { type: Boolean, default: !0 },
    clickable: { type: Boolean, default: !0 },
    elevation: { type: [Number, String], default: 1 },
    rounded: { type: String, default: "lg" },
    flat: { type: Boolean, default: !1 },
    containerClass: { type: String, default: "" },
    containerStyle: { type: Object, default: () => ({}) },
    hasLeftIcon: { type: Boolean, default: !1 },
    border: { type: String, default: "ui-border-color " },
    rounded: { type: String, default: () => we("Expansion", "rounded") }
  },
  emits: ["update:modelValue", "change", "action-click"],
  setup(e, { emit: a }) {
    const t = e, l = a;
    lt();
    const r = P(t.modelValue), i = s({
      get: () => t.exclusive ? r.value : t.modelValue,
      set: (p) => {
        r.value = p, l("update:modelValue", p);
      }
    });
    function h(p) {
      if (t.clickable) {
        if (t.exclusive)
          i.value = i.value === p ? -1 : p;
        else {
          const d = Array.isArray(i.value) ? [...i.value] : [], u = d.indexOf(p);
          u > -1 ? d.splice(u, 1) : d.push(p), i.value = d;
        }
        l("change", {
          index: p,
          item: t.items[p],
          active: i.value === p
        });
      }
    }
    function y(p, d, u) {
      l("action-click", {
        action: p.id || p.label,
        item: d,
        index: u
      }), p.callback && p.callback(d, u);
    }
    function I(p) {
      const d = {
        primary: "bg-primary text-white hover:bg-primary/90",
        secondary: "bg-color-3 text-ui-text-color hover:bg-color-4",
        outline: "border border-color text-ui-text-color hover:bg-color-1",
        ghost: "text-primary hover:bg-color-1",
        danger: "bg-error text-white hover:bg-error/90"
      };
      return d[p || "secondary"] || d.secondary;
    }
    function z(p) {
      p.style.height = "0", p.offsetHeight, p.style.height = p.scrollHeight + "px";
    }
    function f(p) {
      p.style.height = "0";
    }
    return (p, d) => {
      const u = ye("Icon");
      return n(), o("div", {
        class: c([
          "border overflow-hidden transition-all duration-300",
          e.border,
          e.rounded ? G(xe)[e.rounded] : "",
          e.containerClass
        ]),
        style: le(e.containerStyle)
      }, [
        (n(!0), o(oe, null, ue(e.items, (g, b) => (n(), o("div", {
          key: g.id ?? b,
          class: c([
            "border-b ui-border-color last:border-b-0 transition-all",
            i.value === b && "bg-color-1"
          ])
        }, [
          m("button", {
            onClick: (k) => h(b),
            onKeydown: [
              pe(_((k) => h(b), ["prevent"]), ["enter"]),
              pe(_((k) => h(b), ["prevent"]), ["space"])
            ],
            "aria-expanded": i.value === b,
            "aria-controls": `panel-${b}`,
            class: c(["w-full flex items-center justify-between px-6 py-4 text-start transition-all hover:bg-color-1", [
              i.value === b ? "bg-color-1" : "bg-color-2",
              e.clickable && "cursor-pointer"
            ]])
          }, [
            e.hasLeftIcon ? (n(), o("div", Wr, [
              A(p.$slots, "left-icon", {
                item: g,
                index: b
              }, () => [
                m("div", Fr, T(b + 1), 1)
              ], !0)
            ])) : v("", !0),
            m("div", qr, [
              m("h3", Kr, T(g.title), 1),
              g.subtitle ? (n(), o("p", Gr, T(g.subtitle), 1)) : v("", !0)
            ]),
            g.badge || g.rightIcon ? (n(), o("div", Yr, [
              g.badge ? (n(), Q(G(Mt), {
                key: 0,
                chips: g.badge,
                size: "small",
                class: "px-2 py-1 text-xs font-medium rounded-full"
              }, null, 8, ["chips"])) : v("", !0),
              g.rightIcon ? (n(), o("div", Xr, [
                m("i", {
                  class: c(["text-lg", g.rightIcon])
                }, null, 2)
              ])) : v("", !0)
            ])) : v("", !0),
            q(u, {
              name: "chevron-down",
              type: "outline",
              size: "16",
              color: "text-input-border",
              class: c(["transition-transform duration-200", i.value === b ? "rotate-180" : ""])
            }, null, 8, ["class"])
          ], 42, Hr),
          q(he, {
            name: "expand",
            onEnter: z,
            onLeave: f
          }, {
            default: Z(() => [
              i.value === b ? (n(), o("div", {
                key: 0,
                id: `panel-${b}`,
                class: "overflow-hidden"
              }, [
                m("div", Qr, [
                  A(p.$slots, "content", {
                    item: g,
                    index: b
                  }, () => [
                    fe(T(g.content), 1)
                  ], !0),
                  g.actions || p.$slots.actions ? (n(), o("div", Zr, [
                    A(p.$slots, "actions", {
                      item: g,
                      index: b
                    }, () => [
                      (n(!0), o(oe, null, ue(g.actions, (k) => (n(), o("button", {
                        key: k.label,
                        onClick: (w) => y(k, g, b),
                        class: c([
                          "px-4 py-2 text-sm font-medium rounded-md transition-all",
                          I(k.variant)
                        ])
                      }, T(k.label), 11, _r))), 128))
                    ], !0)
                  ])) : v("", !0)
                ])
              ], 8, Jr)) : v("", !0)
            ]),
            _: 2
          }, 1024)
        ], 2))), 128))
      ], 6);
    };
  }
}, tn = /* @__PURE__ */ ie(en, [["__scopeId", "data-v-3d5b1fbe"]]), ln = { class: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16" }, rn = {
  key: 0,
  class: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8"
}, nn = {
  key: 0,
  class: "text-sm font-semibold text-ui-text-color uppercase tracking-wider"
}, an = { class: "space-y-2" }, on = ["href", "target", "rel"], sn = {
  key: 1,
  class: "flex gap-4 pt-2"
}, dn = ["href", "title", "target"], un = {
  key: 1,
  class: "border-t border-color pt-8 mb-8"
}, cn = { class: "max-w-sm" }, fn = { class: "text-sm font-semibold text-ui-text-color mb-2" }, mn = { class: "text-sm text-ui-text-secondary mb-4" }, gn = { class: "bg-color-1" }, yn = { class: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6" }, vn = { class: "flex flex-col sm:flex-row items-center justify-between gap-4" }, pn = { class: "text-xs text-ui-text-secondary" }, hn = {
  key: 0,
  class: "flex gap-4 flex-wrap justify-center"
}, bn = ["href"], xn = {
  key: 1,
  class: "flex gap-2"
}, wn = ["title"], kn = {
  __name: "Footer",
  props: {
    sections: {
      type: Array,
      default: () => [
        {
          title: "Product",
          links: [
            { label: "Features", href: "#features" },
            { label: "Pricing", href: "#pricing" },
            { label: "Security", href: "#security" },
            { label: "Blog", href: "#blog" }
          ]
        },
        {
          title: "Company",
          links: [
            { label: "About", href: "#about" },
            { label: "Careers", href: "#careers" },
            { label: "Contact", href: "#contact" },
            { label: "Press", href: "#press" }
          ]
        },
        {
          title: "Legal",
          links: [
            { label: "Privacy", href: "#privacy" },
            { label: "Terms", href: "#terms" },
            { label: "Cookie Policy", href: "#cookies" },
            { label: "License", href: "#license" }
          ]
        },
        {
          title: "Follow",
          social: [
            { icon: "at-symbol", href: "#twitter", label: "Twitter", target: "_blank" },
            { icon: "command-line", href: "#github", label: "GitHub", target: "_blank" },
            { icon: "briefcase", href: "#linkedin", label: "LinkedIn", target: "_blank" },
            { icon: "user-group", href: "#facebook", label: "Facebook", target: "_blank" }
          ]
        }
      ]
    },
    newsletter: {
      type: Object,
      default: null
    },
    bottomLinks: {
      type: Array,
      default: () => [
        { label: "Privacy Policy", href: "#privacy" },
        { label: "Terms of Service", href: "#terms" },
        { label: "Cookie Settings", href: "#cookies" }
      ]
    },
    copyright: {
      type: String,
      default: ""
    },
    containerClass: {
      type: String,
      default: ""
    },
    containerStyle: {
      type: Object,
      default: () => ({})
    },
    showThemeSwitcher: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["newsletter-submit", "theme-toggle", "link-click"],
  setup(e, { emit: a }) {
    const t = e, l = a, r = P(""), i = P(""), h = P(!1), y = s(() => document.documentElement.classList.contains("dark")), I = s(() => t.sections && t.sections.length > 0);
    function z() {
      r.value && (l("newsletter-submit", {
        email: r.value
      }), h.value = !1, i.value = "Thanks for subscribing!", r.value = "", setTimeout(() => {
        i.value = "";
      }, 3e3));
    }
    function f() {
      document.documentElement.classList.toggle("dark"), l("theme-toggle", y.value);
    }
    return (p, d) => {
      const u = ye("Icon");
      return n(), o("footer", {
        class: c([
          "border-t border-color transition-colors duration-300",
          "bg-color-2 text-ui-text-color",
          e.containerClass
        ]),
        style: le(e.containerStyle)
      }, [
        m("div", ln, [
          I.value ? (n(), o("div", rn, [
            (n(!0), o(oe, null, ue(e.sections, (g) => (n(), o("div", {
              key: g.title,
              class: "space-y-4"
            }, [
              g.title ? (n(), o("h3", nn, T(g.title), 1)) : v("", !0),
              m("ul", an, [
                (n(!0), o(oe, null, ue(g.links, (b) => (n(), o("li", {
                  key: b.label
                }, [
                  m("a", {
                    href: b.href,
                    target: b.target,
                    rel: b.rel,
                    class: "text-sm text-ui-text-secondary hover:text-primary transition-colors duration-200"
                  }, T(b.label), 9, on)
                ]))), 128))
              ]),
              g.social ? (n(), o("div", sn, [
                (n(!0), o(oe, null, ue(g.social, (b) => (n(), o("a", {
                  key: b.icon,
                  href: b.href,
                  title: b.label,
                  target: b.target,
                  rel: "noopener noreferrer",
                  class: "inline-flex items-center justify-center w-8 h-8 rounded-full bg-color-3 text-ui-text-color hover:bg-primary hover:text-white transition-all duration-200"
                }, [
                  q(u, {
                    name: b.icon,
                    size: 16,
                    color: "text-current"
                  }, null, 8, ["name"])
                ], 8, dn))), 128))
              ])) : v("", !0)
            ]))), 128))
          ])) : v("", !0),
          e.newsletter ? (n(), o("div", un, [
            m("div", cn, [
              m("h3", fn, T(e.newsletter.title || "Subscribe to our newsletter"), 1),
              m("p", mn, T(e.newsletter.description || "Get updates delivered to your inbox."), 1),
              m("form", {
                onSubmit: _(z, ["prevent"]),
                class: "flex gap-2"
              }, [
                Ve(m("input", {
                  "onUpdate:modelValue": d[0] || (d[0] = (g) => r.value = g),
                  type: "email",
                  placeholder: "Enter your email",
                  class: "flex-1 px-3 py-2 text-sm border border-color rounded-md bg-color-1 text-ui-text-color placeholder-ui-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all",
                  required: ""
                }, null, 512), [
                  [ct, r.value]
                ]),
                d[1] || (d[1] = m("button", {
                  type: "submit",
                  class: "px-4 py-2 text-sm font-medium bg-primary text-white rounded-md hover:bg-primary/90 transition-all duration-200"
                }, " Subscribe ", -1))
              ], 32),
              i.value ? (n(), o("p", {
                key: 0,
                class: c(["text-xs mt-2", h.value ? "text-error" : "text-success"])
              }, T(i.value), 3)) : v("", !0)
            ])
          ])) : v("", !0),
          d[2] || (d[2] = m("div", { class: "border-t border-color" }, null, -1))
        ]),
        m("div", gn, [
          m("div", yn, [
            m("div", vn, [
              m("p", pn, T(e.copyright || `© ${(/* @__PURE__ */ new Date()).getFullYear()} All rights reserved.`), 1),
              e.bottomLinks ? (n(), o("div", hn, [
                (n(!0), o(oe, null, ue(e.bottomLinks, (g) => (n(), o("a", {
                  key: g.label,
                  href: g.href,
                  class: "text-xs text-ui-text-secondary hover:text-primary transition-colors duration-200"
                }, T(g.label), 9, bn))), 128))
              ])) : v("", !0),
              e.showThemeSwitcher ? (n(), o("div", xn, [
                m("button", {
                  onClick: f,
                  class: "p-2 rounded-md hover:bg-color-2 transition-colors",
                  title: y.value ? "Light mode" : "Dark mode"
                }, [
                  q(u, {
                    name: y.value ? "sun" : "moon",
                    size: 18,
                    color: "text-current"
                  }, null, 8, ["name"])
                ], 8, wn)
              ])) : v("", !0)
            ])
          ])
        ])
      ], 6);
    };
  }
}, Sn = /* @__PURE__ */ ie(kn, [["__scopeId", "data-v-7a2ba9e6"]]), Cn = {
  __name: "Form",
  props: {
    modelValue: { type: Boolean, default: null },
    validateOn: {
      type: String,
      default: "blur"
    }
  },
  emits: ["update:modelValue", "submit"],
  setup(e, { expose: a, emit: t }) {
    const l = e, r = t, i = et(/* @__PURE__ */ new Map()), h = et({}), y = et({}), I = (w, C) => {
      i.set(w, C), y[w] = !1;
    }, z = (w) => {
      i.delete(w), delete h[w], delete y[w], b();
    }, f = async () => {
      let w = !0;
      Object.keys(h).forEach((C) => delete h[C]);
      for (const [C, R] of i.entries())
        R?.validate && (y[C] = !0, await R.validate() || (w = !1));
      return b(), { valid: w, errors: { ...h } };
    }, p = () => {
      for (const [w, C] of i.entries())
        C?.reset && C.reset();
      d();
    }, d = () => {
      for (const [w, C] of i.entries())
        C?.resetValidation && C.resetValidation();
      Object.keys(h).forEach((w) => delete h[w]), Object.keys(y).forEach((w) => y[w] = !1), b();
    }, u = (w, C, R) => {
      y[w] = !0, C ? delete h[w] : h[w] = R, b();
    }, g = s(() => Array.from(i.keys()).every((C) => y[C] === !0) && Object.keys(h).length === 0), b = () => {
      Me(() => {
        l.modelValue !== null && r("update:modelValue", g.value);
      });
    }, k = async () => {
      const w = await f();
      r("submit", w);
    };
    return ut("formContext", {
      register: I,
      unregister: z,
      validate: u,
      validateOn: s(() => l.validateOn)
    }), a({
      validate: f,
      reset: p,
      resetValidation: d,
      isValid: g
    }), (w, C) => (n(), o("form", {
      onSubmit: _(k, ["prevent"])
    }, [
      A(w.$slots, "default", {
        isValid: g.value,
        validate: f,
        reset: p,
        resetValidation: d
      })
    ], 32));
  }
}, $n = {
  key: 0,
  class: "absolute flex px-2 items-center pointer-events-none h-[1px] -top-[1px] left-4 bg-inherit"
}, zn = { class: "text-xs font-medium text-ui-text-secondary" }, Bn = {
  __name: "GroupCard",
  props: {
    title: { type: String, default: "" },
    color: { type: String, default: "bg-white" }
  },
  setup(e) {
    return (a, t) => (n(), o("div", {
      class: c(`border border-color-3 rounded-lg ${e.color} w-full relative p-4`)
    }, [
      e.title ? (n(), o("div", $n, [
        m("span", zn, T(e.title), 1)
      ])) : v("", !0),
      A(a.$slots, "default")
    ], 2));
  }
}, In = { class: "min-h-screen w-full bg-bg-color" }, Vn = { class: "w-full px-6 py-5" }, Tn = {
  __name: "Layout",
  props: {
    appBarHeight: { type: [String, Number], default: 64 },
    navWidth: { type: String, default: "64px" },
    navLocation: { type: String, default: "left" },
    navPermanent: { type: Boolean, default: !1 },
    navTemporary: { type: Boolean, default: !1 },
    navRail: { type: Boolean, default: !1 }
  },
  setup(e) {
    const a = e, t = s(() => {
      const l = {
        height: "100vh",
        overflowY: "auto"
      };
      if (a.appBarHeight) {
        const i = typeof a.appBarHeight == "number" ? `${a.appBarHeight}px` : a.appBarHeight;
        l.paddingTop = i;
      }
      return (a.navPermanent || a.navRail) && !a.navTemporary && a.navWidth && (a.navLocation === "right" ? l.marginRight = a.navWidth : l.marginLeft = a.navWidth), l;
    });
    return (l, r) => (n(), o("div", In, [
      A(l.$slots, "sidebar"),
      A(l.$slots, "appbar"),
      m("main", {
        class: "",
        style: le(t.value)
      }, [
        m("div", Vn, [
          A(l.$slots, "default")
        ])
      ], 4)
    ]));
  }
}, Mn = /* @__PURE__ */ ke({
  __name: "SplitLayout",
  props: {
    leftWidth: { default: 320 },
    appBarOffset: { default: 64 },
    bleed: { type: Boolean, default: !0 },
    leftClass: { default: "" },
    rightClass: { default: "" },
    minWidth: { default: 200 },
    maxWidth: { default: 640 }
  },
  setup(e) {
    const a = e, t = s(() => ({
      height: `calc(100vh - ${a.appBarOffset}px)`
    })), l = typeof a.leftWidth == "number" ? a.leftWidth : parseInt(a.leftWidth) || 320, r = P(l), i = P(!1), h = P(null), y = s(() => ({
      width: `${r.value}px`,
      minWidth: `${r.value}px`
    }));
    function I(p) {
      i.value = !0, p.preventDefault();
    }
    function z(p) {
      if (!h.value) return;
      const d = h.value.getBoundingClientRect(), u = p.clientX - d.left;
      r.value = Math.max(a.minWidth, Math.min(u, Math.min(a.maxWidth, d.width - 300)));
    }
    function f() {
      i.value = !1;
    }
    return ze(() => {
      i.value = !1;
    }), (p, d) => (n(), o("div", {
      ref_key: "containerRef",
      ref: h,
      class: c(["flex overflow-hidden", e.bleed ? "-mx-6 -my-5" : "", i.value ? "select-none" : ""]),
      style: le(t.value)
    }, [
      m("div", {
        class: c(["flex-shrink-0 flex flex-col overflow-hidden", e.leftClass]),
        style: le(y.value)
      }, [
        A(p.$slots, "left")
      ], 6),
      m("div", {
        class: "relative flex-shrink-0 w-[5px] cursor-col-resize group z-10",
        onMousedown: I
      }, [
        m("div", {
          class: c(["absolute inset-y-0 left-[2px] w-px bg-[var(--border-color)] transition-colors", i.value ? "!bg-primary !w-[2px] !left-[1.5px]" : "group-hover:!bg-primary"])
        }, null, 2),
        m("div", {
          class: c(["absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col gap-[3px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none", i.value ? "!opacity-100" : ""])
        }, [
          (n(), o(oe, null, ue(4, (u) => m("span", {
            key: u,
            class: "w-[3px] h-[3px] rounded-full bg-primary block"
          })), 64))
        ], 2)
      ], 32),
      m("div", {
        class: c(["flex-1 min-w-0 flex flex-col overflow-hidden", e.rightClass])
      }, [
        A(p.$slots, "right")
      ], 2),
      (n(), Q(He, { to: "body" }, [
        i.value ? (n(), o("div", {
          key: 0,
          class: "fixed inset-0 z-[9999] cursor-col-resize",
          onMousemove: z,
          onMouseup: f
        }, null, 32)) : v("", !0)
      ]))
    ], 6));
  }
}), An = { class: "relative" }, Pn = {
  key: 1,
  class: "text-sm font-medium break-words min-w-0 flex-1"
}, On = {
  key: 1,
  class: "px-3 py-2"
}, En = { class: "relative" }, Dn = { class: "flex-1 overflow-y-auto py-2" }, Ln = {
  key: 0,
  class: "text-xs font-medium text-color-4 uppercase tracking-wider"
}, jn = {
  key: 1,
  class: "w-6 h-px bg-border"
}, Nn = { class: "space-y-1 px-2" }, Rn = {
  key: 0,
  class: "flex-shrink-0 w-5 h-5 flex items-center justify-center",
  style: { "min-width": "20px", "max-width": "20px", "min-height": "20px", "max-height": "20px", overflow: "hidden" }
}, Un = { class: "truncate" }, Hn = {
  key: 2,
  class: "mt-auto border-t border-color-3 px-4 py-4"
}, Wn = {
  __name: "NavBar",
  props: {
    modelValue: { type: Boolean, default: !0 },
    avatarName: { type: String, default: "" },
    items: { type: Array, default: () => [] },
    // Drawer modes
    temporary: { type: Boolean, default: !1 },
    permanent: { type: Boolean, default: !1 },
    persistent: { type: Boolean, default: !1 },
    // Rail mode
    rail: { type: Boolean, default: !1 },
    railWidth: { type: [String, Number], default: 64 },
    railExpanded: { type: Boolean, default: !1 },
    expandOnHover: { type: Boolean, default: !1 },
    // Delay (ms) before expand-on-hover opens/closes the rail, so quick
    // mouse passes don't make the sidebar snap open/shut.
    hoverDelay: { type: [String, Number], default: 200 },
    // Layout offset
    appBarOffset: { type: [String, Number], default: 0 },
    // Positioning
    location: { type: String, default: "left" },
    width: { type: [String, Number], default: 256 },
    // Features
    filterable: { type: Boolean, default: !1 },
    searchPlaceholder: { type: String, default: "Search..." },
    groupBy: { type: String, default: "" },
    // Styling
    color: { type: String, default: "" },
    bordered: { type: Boolean, default: !0 },
    elevated: { type: Boolean, default: !1 },
    floating: { type: Boolean, default: !1 },
    rounded: { type: String, default: () => we("NavBar", "rounded") },
    // Behavior
    closeOnClick: { type: Boolean, default: !1 },
    disableRouteWatcher: { type: Boolean, default: !1 }
  },
  emits: [
    "update:modelValue",
    "update:railExpanded",
    "update:width",
    "update:collapsed",
    "open",
    "close",
    "item-click"
  ],
  setup(e, { expose: a, emit: t }) {
    const l = e, r = t, i = P(null), h = P(""), y = P([]), I = P(!1), z = s({
      get: () => l.railExpanded,
      set: (S) => r("update:railExpanded", S)
    }), f = s({
      get: () => l.modelValue,
      set: (S) => r("update:modelValue", S)
    }), p = s(() => l.permanent || l.rail ? !0 : f.value), d = s(() => !l.rail || l.expandOnHover && I.value ? !1 : !z.value);
    ge(d, (S) => {
      r("update:collapsed", S);
    });
    const u = s(() => d.value ? typeof l.railWidth == "number" ? `${l.railWidth}px` : l.railWidth : typeof l.width == "number" ? `${l.width}px` : l.width);
    ge(u, (S) => {
      r("update:width", S);
    }, { immediate: !0 }), ut("navWidth", u);
    const g = s(() => {
      const S = {
        width: u.value
      };
      if (l.appBarOffset) {
        const x = typeof l.appBarOffset == "number" ? `${l.appBarOffset}px` : l.appBarOffset;
        S.top = x, S.height = `calc(100vh - ${x})`;
      }
      return S;
    }), b = s(() => {
      const S = [
        "fixed bottom-0 z-40 flex flex-col",
        "bg-color-1 ui-text-secondary"
      ];
      return l.location === "right" ? S.push("right-0") : S.push("left-0"), l.bordered && (S.push(l.location === "right" ? "border-l" : "border-r"), S.push("border-color-3")), (l.elevated || l.temporary) && S.push("shadow-lg"), l.floating && S.push("m-4 rounded-lg"), l.color && S.push(l.color), S;
    }), k = s(() => l.location === "right" ? "slide-right" : "slide-left"), w = s(() => {
      let S = l.items;
      if (h.value) {
        const x = h.value.toLowerCase();
        S = l.items.filter((U) => {
          const $ = U.label?.toLowerCase().includes(x), B = U.children?.some(
            (V) => V.label?.toLowerCase().includes(x)
          );
          return $ || B;
        });
      }
      if (l.groupBy) {
        const x = {};
        return S.forEach((U) => {
          const $ = U[l.groupBy] || "Other";
          x[$] || (x[$] = { title: $, items: [] }), x[$].items.push(U);
        }), Object.values(x);
      }
      return [{ title: null, items: S }];
    }), C = () => {
      f.value = !0, r("open");
    }, R = () => {
      l.permanent || (f.value = !1, r("close"));
    }, L = () => {
      f.value ? R() : C();
    }, O = () => {
      r("update:railExpanded", !z.value);
    };
    let Y = null, ae = null;
    const j = () => {
      Y && (clearTimeout(Y), Y = null), ae && (clearTimeout(ae), ae = null);
    }, ee = () => {
      if (l.expandOnHover && l.rail) {
        j();
        const S = Number(l.hoverDelay) || 0;
        Y = setTimeout(() => {
          I.value = !0;
        }, S);
      }
    }, se = () => {
      if (l.expandOnHover && l.rail) {
        j();
        const S = Number(l.hoverDelay) || 0;
        ae = setTimeout(() => {
          I.value = !1;
        }, S);
      }
    }, D = (S) => {
      if (r("item-click", S), S.children) {
        const x = y.value.indexOf(S.id);
        x > -1 ? y.value.splice(x, 1) : y.value.push(S.id);
        return;
      }
      (l.closeOnClick || l.temporary) && R();
    }, N = (S) => {
      S.key === "Escape" && (l.temporary || l.persistent) && R();
    };
    function W() {
      if (l.items)
        for (const S of l.items)
          S.children && S.children.some((x) => x.active) && (y.value.includes(S.id) || y.value.push(S.id));
    }
    return ge(() => l.items, W, { deep: !0 }), Te(() => {
      W(), document.addEventListener("keydown", N);
    }), ze(() => {
      j(), document.removeEventListener("keydown", N);
    }), a({ open: C, close: R, toggle: L, isCollapsed: d }), (S, x) => {
      const U = ye("Icon");
      return n(), o("div", An, [
        q(he, { name: "fade" }, {
          default: Z(() => [
            f.value && e.temporary ? (n(), o("div", {
              key: 0,
              class: "fixed inset-0 z-40 bg-black/50 backdrop-blur-sm",
              onClick: R
            })) : v("", !0)
          ]),
          _: 1
        }),
        q(he, { name: k.value }, {
          default: Z(() => [
            Ve(m("nav", {
              ref_key: "navRef",
              ref: i,
              class: c(b.value),
              style: le({ ...g.value, transition: "width 300ms ease-in-out" }),
              onMouseenter: ee,
              onMouseleave: se
            }, [
              S.$slots.prepend || e.avatarName ? (n(), o("div", {
                key: 0,
                class: c(["flex items-center gap-2 border-b border-color-3 w-full min-w-0", d.value ? "justify-center px-2 py-4" : "px-4 py-4 overflow-hidden"])
              }, [
                A(S.$slots, "prepend", {}, () => [
                  m("div", {
                    class: c(["flex items-center gap-2 cursor-pointer px-2 py-1 rounded-md hover:bg-gray-100 dark:hover:bg-slate-700", d.value ? "" : "flex-1 min-w-0 overflow-hidden"])
                  }, [
                    e.avatarName ? (n(), Q(zt, {
                      key: 0,
                      name: e.avatarName || "",
                      size: "sm",
                      variant: "primary",
                      class: "flex-shrink-0"
                    }, null, 8, ["name"])) : v("", !0),
                    e.avatarName && !d.value ? (n(), o("span", Pn, T(e.avatarName), 1)) : v("", !0)
                  ], 2)
                ], !0),
                e.rail && !e.temporary && !d.value ? (n(), o("button", {
                  key: 0,
                  onClick: O,
                  class: "flex-shrink-0 p-1.5 rounded-md hover:bg-color-2 transition-colors",
                  "aria-label": "Toggle navigation width"
                }, [
                  (n(), o("svg", {
                    class: c(["fill-gray-600 dark:fill-gray-200 w-3", e.location === "right" ? "rotate-180" : ""]),
                    xmlns: "http://www.w3.org/2000/svg",
                    "shape-rendering": "geometricPrecision",
                    "text-rendering": "geometricPrecision",
                    "image-rendering": "optimizeQuality",
                    "fill-rule": "evenodd",
                    "clip-rule": "evenodd",
                    viewBox: "0 0 512 389.24"
                  }, [...x[1] || (x[1] = [
                    m("path", {
                      "fill-rule": "nonzero",
                      d: "M0 0h275.1v50.04H0V0zm361.79 115.14 54.44 54.44H0v50.04h416.2l-54.41 54.41 35.39 35.39L512 194.6v-.03l-35.39-35.36-79.43-79.46-35.39 35.39zM0 339.2h275.1v50.04H0V339.2z"
                    }, null, -1)
                  ])], 2))
                ])) : v("", !0),
                !e.permanent && !e.rail ? (n(), o("button", {
                  key: 1,
                  onClick: R,
                  class: "flex-shrink-0 p-1.5 rounded-md hover:bg-color-2 ui-text-secondary hover:text-foreground transition-colors",
                  "aria-label": "Close navigation"
                }, [
                  q(U, {
                    name: "x-mark",
                    size: "18"
                  })
                ])) : v("", !0)
              ], 2)) : v("", !0),
              e.filterable && !d.value ? (n(), o("div", On, [
                m("div", En, [
                  q(G(gt), {
                    modelValue: h.value,
                    "onUpdate:modelValue": x[0] || (x[0] = ($) => h.value = $),
                    type: "text",
                    placeholder: e.searchPlaceholder,
                    prepend: "magnifying-glass"
                  }, null, 8, ["modelValue", "placeholder"])
                ])
              ])) : v("", !0),
              m("div", Dn, [
                e.items && e.items.length ? (n(!0), o(oe, { key: 0 }, ue(w.value, ($, B) => (n(), o(oe, { key: B }, [
                  $.title ? (n(), o("div", {
                    key: 0,
                    class: c([
                      "flex items-center gap-2 px-3 py-2",
                      d.value ? "justify-center" : ""
                    ])
                  }, [
                    d.value ? (n(), o("div", jn)) : (n(), o("span", Ln, T($.title), 1))
                  ], 2)) : v("", !0),
                  m("ul", Nn, [
                    (n(!0), o(oe, null, ue($.items, (V) => (n(), o("li", {
                      key: V.id || V.label
                    }, [
                      (n(), Q(Ne(V.href ? "a" : "div"), {
                        href: V.href,
                        onClick: _((M) => D(V), ["prevent"]),
                        class: c([
                          "group flex items-center gap-3 w-full text-sm font-medium transition-colors",
                          d.value ? "justify-center px-2 py-2.5" : "px-3 py-2",
                          V.active ? "bg-color-4 ui-text-secondary" : "ui-text-secondary hover:bg-color-1",
                          G(xe)[e.rounded],
                          V.disabled ? "opacity-50 pointer-events-none" : "cursor-pointer"
                        ]),
                        title: d.value ? V.label : void 0
                      }, {
                        default: Z(() => [
                          V.icon ? (n(), o("span", Rn, [
                            q(U, {
                              name: V.icon,
                              size: "20"
                            }, null, 8, ["name"])
                          ])) : v("", !0),
                          Ve(m("span", { class: "truncate" }, T(V.label), 513), [
                            [je, !d.value]
                          ]),
                          Ve(m("span", { class: "ml-auto flex items-center justify-center px-2 py-0.5 text-xs font-medium rounded-full bg-red-100 text-red-600" }, T(V.badge), 513), [
                            [je, V.badge && !d.value]
                          ]),
                          Ve(q(U, {
                            name: "chevron-right",
                            size: "16",
                            class: c(["ml-auto transition-transform", y.value.includes(V.id) ? "rotate-90" : ""])
                          }, null, 8, ["class"]), [
                            [je, V.children && !d.value]
                          ])
                        ]),
                        _: 2
                      }, 1032, ["href", "onClick", "class", "title"])),
                      q(he, { name: "collapse" }, {
                        default: Z(() => [
                          V.children && y.value.includes(V.id) && !d.value ? (n(), o("ul", {
                            key: 0,
                            class: c([e.location === "left" ? "mt-1 ml-4 pl-3 border-l border-color-3 space-y-1" : "mt-1 mr-4 pr-3 border-r border-color-3 space-y-1"])
                          }, [
                            (n(!0), o(oe, null, ue(V.children, (M) => (n(), o("li", {
                              key: M.id || M.label
                            }, [
                              (n(), Q(Ne(M.href ? "a" : "div"), {
                                href: M.href,
                                onClick: _((F) => D(M), ["prevent"]),
                                class: c([
                                  "flex items-center gap-3 w-full px-3 py-2 text-sm transition-colors",
                                  M.active ? "bg-color-3 ui-text-secondary" : "ui-text-secondary hover:bg-color-1",
                                  G(xe)[e.rounded],
                                  M.disabled ? "opacity-50 pointer-events-none" : "cursor-pointer"
                                ])
                              }, {
                                default: Z(() => [
                                  M.icon ? (n(), Q(U, {
                                    key: 0,
                                    name: M.icon,
                                    size: "18"
                                  }, null, 8, ["name"])) : v("", !0),
                                  m("span", Un, T(M.label), 1)
                                ]),
                                _: 2
                              }, 1032, ["href", "onClick", "class"]))
                            ]))), 128))
                          ], 2)) : v("", !0)
                        ]),
                        _: 2
                      }, 1024)
                    ]))), 128))
                  ])
                ], 64))), 128)) : A(S.$slots, "default", { key: 1 }, void 0, !0)
              ]),
              S.$slots.append ? (n(), o("div", Hn, [
                A(S.$slots, "append", {}, void 0, !0)
              ])) : v("", !0)
            ], 38), [
              [je, p.value]
            ])
          ]),
          _: 3
        }, 8, ["name"])
      ]);
    };
  }
}, Fn = /* @__PURE__ */ ie(Wn, [["__scopeId", "data-v-20f67ea7"]]), qn = {
  __name: "Overlay",
  props: {
    modelValue: {
      type: Boolean,
      required: !0
    },
    title: {
      type: String,
      default: ""
    },
    persistent: {
      type: Boolean,
      default: !0
    },
    fullscreen: {
      type: Boolean,
      default: !1
    },
    transition: {
      type: String,
      default: "center"
    },
    overlayClass: {
      type: String,
      default: ""
    },
    modalClass: {
      type: String,
      default: ""
    },
    headerClass: {
      type: String,
      default: ""
    },
    contentClass: {
      type: String,
      default: ""
    },
    footerClass: {
      type: String,
      default: ""
    },
    headerTextSize: {
      type: String,
      default: "text-lg font-semibold"
    },
    cardBg: {
      type: String,
      default: "ui-bg-color"
    },
    rounded: {
      type: String
    },
    border: {
      type: String,
      default: "ui-border-color"
    },
    bodyTextColor: {
      type: String
    },
    closebutton: {
      type: Boolean,
      default: !1
    },
    width: {
      type: String,
      default: "md:w-[800px] w-[600px]"
    },
    zIndex: {
      type: String,
      default: "z-50"
    },
    mobileFull: {
      type: Boolean,
      default: !0
    }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: a }) {
    const t = e, l = a, r = s({
      get: () => t.modelValue,
      set: (p) => l("update:modelValue", p)
    }), i = P(!1);
    function h() {
      if (t.persistent) {
        i.value = !0, setTimeout(() => i.value = !1, 400);
        return;
      }
      r.value = !1;
    }
    function y(p) {
      p.key === "Escape" && r.value && !t.persistent && h();
    }
    Te(() => {
      document.addEventListener("keydown", y);
    }), ze(() => {
      document.removeEventListener("keydown", y);
    });
    const I = s(() => `${t.transition ?? "center"}`), z = s(() => t.fullscreen ? "h-screen rounded-none" : t.mobileFull ? "!h-screen !rounded-none !mx-0 sm:!h-auto sm:!max-h-[90vh] sm:!rounded-xl sm:!mx-4" : "mx-4 max-h-screen"), f = s(() => t.fullscreen ? "w-full" : t.mobileFull ? `max-sm:!w-full ${t.width}` : t.width);
    return (p, d) => {
      const u = ye("Card");
      return n(), Q(He, { to: "body" }, [
        q(he, { name: I.value }, {
          default: Z(() => [
            r.value ? (n(), o("div", {
              key: 0,
              class: c(["fixed inset-0 flex items-center justify-center", e.zIndex])
            }, [
              m("div", {
                class: c(["absolute inset-0 transition-opacity duration-300 bg-black/30 backdrop-blur-sm", e.overlayClass]),
                onClick: h
              }, null, 2),
              q(he, { name: I.value }, {
                default: Z(() => [
                  r.value ? (n(), Q(u, {
                    key: 0,
                    title: e.title,
                    "card-class": [z.value, e.modalClass, i.value && "animate-shake"],
                    bg: e.cardBg,
                    "text-color": e.bodyTextColor,
                    rounded: e.rounded,
                    border: e.border,
                    "header-class": e.headerClass,
                    "footer-class": e.footerClass,
                    width: f.value,
                    onClick: d[1] || (d[1] = _(() => {
                    }, ["stop"]))
                  }, We({
                    default: Z(() => [
                      m("div", {
                        class: c(["flex-1 pt-2", e.contentClass]),
                        style: { "overflow-x": "clip" }
                      }, [
                        e.closebutton ? (n(), o("button", {
                          key: 0,
                          type: "button",
                          class: "absolute top-3 end-4 z-10 text-ui-text-secondary hover:text-ui-text-primary transition-colors",
                          onClick: d[0] || (d[0] = (g) => r.value = !1)
                        }, [...d[2] || (d[2] = [
                          m("svg", {
                            xmlns: "http://www.w3.org/2000/svg",
                            fill: "none",
                            viewBox: "0 0 24 24",
                            "stroke-width": "1.5",
                            stroke: "currentColor",
                            class: "size-5"
                          }, [
                            m("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              d: "M6 18 18 6M6 6l12 12"
                            })
                          ], -1)
                        ])])) : v("", !0),
                        A(p.$slots, "default")
                      ], 2)
                    ]),
                    _: 2
                  }, [
                    p.$slots.header ? {
                      name: "header",
                      fn: Z(() => [
                        A(p.$slots, "header")
                      ]),
                      key: "0"
                    } : void 0,
                    p.$slots.footer ? {
                      name: "footer",
                      fn: Z(() => [
                        A(p.$slots, "footer")
                      ]),
                      key: "1"
                    } : void 0
                  ]), 1032, ["title", "card-class", "bg", "text-color", "rounded", "border", "header-class", "footer-class", "width"])) : v("", !0)
                ]),
                _: 3
              }, 8, ["name"])
            ], 2)) : v("", !0)
          ]),
          _: 3
        }, 8, ["name"])
      ]);
    };
  }
}, Kn = ["aria-label"], Gn = { key: 0 }, Yn = ["disabled", "aria-label"], Xn = { key: 1 }, Jn = { key: 1 }, Qn = ["disabled", "aria-label"], Zn = { key: 1 }, _n = ["disabled", "onClick", "aria-label", "aria-current"], ea = { key: 2 }, ta = ["disabled", "aria-label"], la = { key: 1 }, ra = { key: 3 }, na = ["disabled", "aria-label"], aa = { key: 1 }, oa = {
  __name: "Pagination",
  props: {
    modelValue: {
      type: Number,
      default: 1
    },
    totalPages: {
      type: Number,
      required: !0,
      validator: (e) => e > 0
    },
    totalItems: {
      type: Number,
      default: 0
    },
    perPage: {
      type: Number,
      default: 10
    },
    maxVisiblePages: {
      type: Number,
      default: 7,
      validator: (e) => e >= 5
    },
    size: {
      type: String,
      default: "md",
      validator: (e) => ["sm", "md", "lg"].includes(e)
    },
    variant: {
      type: String,
      default: "default",
      validator: (e) => ["default", "primary", "outline"].includes(e)
    },
    rounded: {
      type: Boolean,
      default: !0
    },
    showPrevNext: {
      type: Boolean,
      default: !0
    },
    showFirstLast: {
      type: Boolean,
      default: !1
    },
    showPageInfo: {
      type: Boolean,
      default: !1
    },
    showTotalInfo: {
      type: Boolean,
      default: !1
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    prevText: {
      type: String,
      default: ""
    },
    nextText: {
      type: String,
      default: ""
    },
    firstText: {
      type: String,
      default: ""
    },
    lastText: {
      type: String,
      default: ""
    },
    iconType: {
      type: String,
      default: "solid",
      validator: (e) => ["solid", "outline"].includes(e)
    },
    ariaLabel: {
      type: String,
      default: "Pagination"
    },
    containerClass: {
      type: String,
      default: ""
    },
    containerStyle: {
      type: Object,
      default: () => ({})
    }
  },
  emits: ["update:modelValue", "change", "page-change"],
  setup(e, { expose: a, emit: t }) {
    const l = e, r = t, i = s({
      get: () => l.modelValue,
      set: (j) => r("update:modelValue", j)
    }), h = s(() => {
      const j = {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base"
      };
      return j[l.size] || j.md;
    }), y = s(() => {
      const j = {
        sm: "w-8 h-8 min-w-[32px]",
        md: "w-10 h-10 min-w-[40px]",
        lg: "w-12 h-12 min-w-[48px]"
      };
      return j[l.size] || j.md;
    }), I = s(() => {
      const j = {
        sm: 14,
        md: 16,
        lg: 20
      };
      return j[l.size] || j.md;
    }), z = s(() => {
      const j = {
        sm: "gap-1",
        md: "gap-1.5",
        lg: "gap-2"
      };
      return j[l.size] || j.md;
    }), f = s(() => {
      const j = {
        sm: "rounded",
        md: "rounded-md",
        lg: "rounded-lg"
      };
      return j[l.size] || j.md;
    }), p = s(() => "border focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"), d = s(() => {
      const j = {
        default: "bg-primary text-white border-primary",
        primary: "bg-primary text-white border-primary",
        outline: "bg-primary text-white border-primary"
      };
      return j[l.variant] || j.default;
    }), u = s(() => {
      const j = {
        default: "bg-color-2 text-ui-text-color border-color",
        primary: "bg-transparent text-ui-text-color border-color",
        outline: "bg-transparent text-ui-text-color border-color"
      };
      return j[l.variant] || j.default;
    }), g = s(() => "hover:bg-color-3 hover:border-color-3"), b = s(() => "opacity-50 cursor-not-allowed"), k = s(() => {
      const j = [], ee = l.totalPages, se = i.value, D = l.maxVisiblePages;
      if (ee <= D)
        for (let N = 1; N <= ee; N++)
          j.push(N);
      else {
        j.push(1);
        const N = Math.floor(D / 2);
        let W = se - N, S = se + N;
        W < 2 && (W = 2, S = D - 1), S > ee - 1 && (S = ee - 1, W = ee - D + 2), W > 2 && j.push("...");
        for (let x = W; x <= S; x++)
          j.push(x);
        S < ee - 1 && j.push("..."), j.push(ee);
      }
      return j;
    }), w = s(() => (i.value - 1) * l.perPage + 1), C = s(() => {
      const j = i.value * l.perPage;
      return j > l.totalItems ? l.totalItems : j;
    }), R = (j) => {
      j === i.value || j < 1 || j > l.totalPages || l.disabled || (i.value = j, r("change", j), r("page-change", j));
    }, L = () => {
      i.value > 1 && R(i.value - 1);
    }, O = () => {
      i.value < l.totalPages && R(i.value + 1);
    };
    return a({
      goToPage: R,
      previousPage: L,
      nextPage: O,
      firstPage: () => {
        R(1);
      },
      lastPage: () => {
        R(l.totalPages);
      }
    }), (j, ee) => {
      const se = ye("Icon");
      return n(), o("nav", {
        "aria-label": e.ariaLabel,
        class: c([
          "flex items-center justify-center",
          e.containerClass
        ]),
        style: le(e.containerStyle)
      }, [
        m("ul", {
          class: c([
            "flex items-center",
            h.value,
            z.value
          ])
        }, [
          e.showFirstLast ? (n(), o("li", Gn, [
            m("button", {
              type: "button",
              disabled: i.value === 1 || e.disabled,
              onClick: ee[0] || (ee[0] = (D) => R(1)),
              class: c([
                "inline-flex items-center justify-center transition-all",
                y.value,
                p.value,
                i.value === 1 || e.disabled ? b.value : g.value,
                e.rounded && f.value
              ]),
              "aria-label": e.firstText || "First page"
            }, [
              e.firstText ? (n(), o("span", Xn, T(e.firstText), 1)) : (n(), Q(se, {
                key: 0,
                name: "chevron-double-left",
                size: I.value,
                type: e.iconType
              }, null, 8, ["size", "type"]))
            ], 10, Yn)
          ])) : v("", !0),
          e.showPrevNext ? (n(), o("li", Jn, [
            m("button", {
              type: "button",
              disabled: i.value === 1 || e.disabled,
              onClick: L,
              class: c([
                "inline-flex items-center justify-center transition-all",
                y.value,
                p.value,
                i.value === 1 || e.disabled ? b.value : g.value,
                e.rounded && f.value
              ]),
              "aria-label": e.prevText || "Previous page"
            }, [
              e.prevText ? (n(), o("span", Zn, T(e.prevText), 1)) : (n(), Q(se, {
                key: 0,
                name: "chevron-left",
                size: I.value,
                type: e.iconType
              }, null, 8, ["size", "type"]))
            ], 10, Qn)
          ])) : v("", !0),
          (n(!0), o(oe, null, ue(k.value, (D) => (n(), o("li", { key: D }, [
            D === "..." ? (n(), o("span", {
              key: 0,
              class: c([
                "inline-flex items-center justify-center",
                y.value,
                "text-ui-text-secondary"
              ])
            }, " ... ", 2)) : (n(), o("button", {
              key: 1,
              type: "button",
              disabled: e.disabled,
              onClick: (N) => R(D),
              class: c([
                "inline-flex items-center justify-center transition-all font-medium",
                y.value,
                p.value,
                D === i.value ? d.value : u.value,
                e.rounded && f.value,
                !e.disabled && D !== i.value && g.value
              ]),
              "aria-label": `Page ${D}`,
              "aria-current": D === i.value ? "page" : void 0
            }, T(D), 11, _n))
          ]))), 128)),
          e.showPrevNext ? (n(), o("li", ea, [
            m("button", {
              type: "button",
              disabled: i.value === e.totalPages || e.disabled,
              onClick: O,
              class: c([
                "inline-flex items-center justify-center transition-all",
                y.value,
                p.value,
                i.value === e.totalPages || e.disabled ? b.value : g.value,
                e.rounded && f.value
              ]),
              "aria-label": e.nextText || "Next page"
            }, [
              e.nextText ? (n(), o("span", la, T(e.nextText), 1)) : (n(), Q(se, {
                key: 0,
                name: "chevron-right",
                size: I.value,
                type: e.iconType
              }, null, 8, ["size", "type"]))
            ], 10, ta)
          ])) : v("", !0),
          e.showFirstLast ? (n(), o("li", ra, [
            m("button", {
              type: "button",
              disabled: i.value === e.totalPages || e.disabled,
              onClick: ee[1] || (ee[1] = (D) => R(e.totalPages)),
              class: c([
                "inline-flex items-center justify-center transition-all",
                y.value,
                p.value,
                i.value === e.totalPages || e.disabled ? b.value : g.value,
                e.rounded && f.value
              ]),
              "aria-label": e.lastText || "Last page"
            }, [
              e.lastText ? (n(), o("span", aa, T(e.lastText), 1)) : (n(), Q(se, {
                key: 0,
                name: "chevron-double-right",
                size: I.value,
                type: e.iconType
              }, null, 8, ["size", "type"]))
            ], 10, na)
          ])) : v("", !0)
        ], 2),
        e.showPageInfo ? (n(), o("div", {
          key: 0,
          class: c([
            "ml-4 text-ui-text-secondary",
            h.value
          ])
        }, " Page " + T(i.value) + " of " + T(e.totalPages), 3)) : v("", !0),
        e.showTotalInfo && e.totalItems ? (n(), o("div", {
          key: 1,
          class: c([
            "ml-4 text-ui-text-secondary",
            h.value
          ])
        }, T(w.value) + "-" + T(C.value) + " of " + T(e.totalItems), 3)) : v("", !0)
      ], 14, Kn);
    };
  }
}, sa = /* @__PURE__ */ ie(oa, [["__scopeId", "data-v-fc90f75a"]]), ia = {
  key: 0,
  class: "mb-1.5 flex items-center justify-between gap-3 text-sm"
}, da = {
  key: 0,
  class: "ui-text-color font-medium"
}, ua = {
  key: 1,
  class: "ml-auto ui-text-secondary tabular-nums"
}, ca = ["aria-label", "aria-valuemax", "aria-valuenow", "aria-valuetext"], fa = /* @__PURE__ */ ke({
  __name: "Progress",
  props: {
    modelValue: { default: 0 },
    max: { default: 100 },
    buffer: { default: void 0 },
    indeterminate: { type: Boolean },
    color: { default: "primary" },
    size: { default: "sm" },
    rounded: { default: "full" },
    label: {},
    showValue: { type: Boolean },
    formatValue: {},
    striped: { type: Boolean },
    animated: { type: Boolean },
    margin: { default: "" }
  },
  setup(e) {
    const a = e, t = s(() => Math.min(Math.max(a.modelValue, 0), a.max)), l = s(() => a.max > 0 ? t.value / a.max * 100 : 0), r = s(
      () => a.formatValue ? a.formatValue(t.value, a.max) : `${Math.round(l.value)}%`
    ), i = s(() => ({ xs: "h-1", sm: "h-1.5", md: "h-2.5", lg: "h-4" })[a.size]), h = s(() => xe[a.rounded] ?? "rounded-full"), y = s(() => ({
      primary: "bg-primary",
      success: "bg-green-500",
      danger: "bg-red-500",
      warning: "bg-yellow-500",
      info: "bg-blue-500",
      gray: "bg-gray-500"
    })[a.color]), I = s(() => ({
      primary: "bg-primary/15",
      success: "bg-green-500/15",
      danger: "bg-red-500/15",
      warning: "bg-yellow-500/20",
      info: "bg-blue-500/15",
      gray: "bg-gray-500/15"
    })[a.color]);
    return (z, f) => (n(), o("div", {
      class: c(["w-full", e.margin])
    }, [
      e.label || e.showValue ? (n(), o("div", ia, [
        e.label ? (n(), o("span", da, T(e.label), 1)) : v("", !0),
        e.showValue && !e.indeterminate ? (n(), o("span", ua, T(r.value), 1)) : v("", !0)
      ])) : v("", !0),
      m("div", {
        role: "progressbar",
        "aria-label": e.label || void 0,
        "aria-valuemin": 0,
        "aria-valuemax": e.max,
        "aria-valuenow": e.indeterminate ? void 0 : t.value,
        "aria-valuetext": e.indeterminate ? void 0 : r.value,
        class: c(["relative w-full overflow-hidden", [i.value, h.value, I.value]])
      }, [
        e.buffer !== void 0 && !e.indeterminate ? (n(), o("div", {
          key: 0,
          class: c(["absolute inset-y-0 left-0 opacity-30 transition-[width] duration-300", [y.value, h.value]]),
          style: le({ width: `${Math.min(Math.max(e.buffer, 0), e.max) / e.max * 100}%` })
        }, null, 6)) : v("", !0),
        e.indeterminate ? (n(), o("div", {
          key: 2,
          class: c(["ui-progress-indeterminate absolute inset-y-0", [y.value, h.value]])
        }, null, 2)) : (n(), o("div", {
          key: 1,
          class: c(["relative h-full transition-[width] duration-300 ease-out", [y.value, h.value, e.striped && "ui-progress-striped", e.striped && e.animated && "ui-progress-striped--animated"]]),
          style: le({ width: `${l.value}%` })
        }, null, 6))
      ], 10, ca)
    ], 2));
  }
}), ma = /* @__PURE__ */ ie(fa, [["__scopeId", "data-v-e27df012"]]), ga = ["aria-label", "aria-valuemin", "aria-valuemax", "aria-valuenow"], ya = ["viewBox"], va = ["cx", "cy", "r", "stroke-width"], pa = ["cx", "cy", "r", "stroke-width", "stroke-dasharray", "stroke-dashoffset"], De = 48, ha = /* @__PURE__ */ ke({
  __name: "ProgressCircular",
  props: {
    modelValue: { default: 0 },
    max: { default: 100 },
    indeterminate: { type: Boolean },
    size: { default: "md" },
    width: {},
    color: { default: "primary" },
    showValue: { type: Boolean },
    ariaLabel: { default: "Loading" }
  },
  setup(e) {
    const a = e, t = s(
      () => typeof a.size == "number" ? a.size : { xs: 16, sm: 20, md: 32, lg: 48, xl: 64 }[a.size]
    ), l = s(() => a.width ? a.width / t.value * De : t.value <= 20 ? 6 : 4.5), r = s(() => (De - l.value) / 2), i = s(() => 2 * Math.PI * r.value), h = s(() => Math.min(Math.max(a.modelValue, 0), a.max)), y = s(() => a.max > 0 ? h.value / a.max * 100 : 0), I = s(() => i.value * (1 - y.value / 100)), z = s(() => ({
      primary: "text-primary",
      success: "text-green-500",
      danger: "text-red-500",
      warning: "text-yellow-500",
      info: "text-blue-500",
      gray: "text-gray-500",
      current: ""
    })[a.color]);
    return (f, p) => (n(), o("div", {
      role: "progressbar",
      "aria-label": e.ariaLabel,
      "aria-valuemin": e.indeterminate ? void 0 : 0,
      "aria-valuemax": e.indeterminate ? void 0 : e.max,
      "aria-valuenow": e.indeterminate ? void 0 : h.value,
      class: c(["relative inline-grid shrink-0 place-items-center align-middle", z.value]),
      style: le({ width: `${t.value}px`, height: `${t.value}px` })
    }, [
      (n(), o("svg", {
        viewBox: `0 0 ${De} ${De}`,
        class: c(["absolute inset-0 h-full w-full", e.indeterminate ? "ui-pc-rotate" : "-rotate-90"]),
        "aria-hidden": "true"
      }, [
        m("circle", {
          cx: De / 2,
          cy: De / 2,
          r: r.value,
          fill: "none",
          stroke: "currentColor",
          "stroke-width": l.value,
          class: "opacity-15"
        }, null, 8, va),
        m("circle", {
          cx: De / 2,
          cy: De / 2,
          r: r.value,
          fill: "none",
          stroke: "currentColor",
          "stroke-width": l.value,
          "stroke-linecap": "round",
          "stroke-dasharray": i.value,
          "stroke-dashoffset": e.indeterminate ? void 0 : I.value,
          class: c(e.indeterminate ? "ui-pc-dash" : "transition-[stroke-dashoffset] duration-300 ease-out")
        }, null, 10, pa)
      ], 10, ya)),
      f.$slots.default || e.showValue ? (n(), o("span", {
        key: 0,
        class: "relative font-medium tabular-nums ui-text-color",
        style: le({ fontSize: `${Math.max(t.value * 0.24, 10)}px` })
      }, [
        A(f.$slots, "default", {
          value: h.value,
          percent: y.value
        }, () => [
          fe(T(Math.round(y.value)) + "%", 1)
        ], !0)
      ], 4)) : v("", !0)
    ], 14, ga));
  }
}), Bt = /* @__PURE__ */ ie(ha, [["__scopeId", "data-v-9bd0bfed"]]), ba = { class: "relative" }, xa = ["aria-hidden"], wa = {
  class: "flex h-full flex-col",
  style: { minHeight: "100vh" }
}, ka = { class: "flex items-center justify-between px-4 py-3" }, Sa = { class: "flex items-center gap-2" }, Ca = {
  key: 0,
  class: /* @__PURE__ */ c(["pa-2"]),
  "aria-label": "Toggle drawer"
}, $a = { class: "flex-1 overflow-auto" }, za = { key: 0 }, Ba = {
  key: 0,
  class: "px-3 py-2"
}, Ia = ["tabindex", "onClick", "onKeydown", "aria-expanded"], Va = { class: "flex items-center gap-2" }, Ta = {
  key: 0,
  class: "mr-2"
}, Ma = {
  key: 1,
  class: "mr-2"
}, Aa = {
  key: 0,
  class: "mr-2"
}, Pa = ["onClick", "onKeydown", "aria-expanded"], Oa = { class: "rail-label" }, Ea = { key: 1 }, Da = { class: "px-4 py-3" }, La = {
  __name: "SideBar",
  props: {
    id: {
      type: String,
      default: () => `drawer-${Math.random().toString(36).slice(2, 9)}`
    },
    modelValue: { type: Boolean, default: !1 },
    permanent: { type: Boolean, default: !1 },
    temporary: { type: Boolean, default: !1 },
    persistent: { type: Boolean, default: !1 },
    rail: { type: Boolean, default: !1 },
    hoverExpand: { type: Boolean, default: !1 },
    isStuck: { type: Boolean, default: !1 },
    belowAppbar: { type: Boolean, default: !1 },
    location: { type: String, default: "left" },
    // color: { type: String, default: 'bg-white dark:bg-gray-900' },
    color: { type: String },
    width: { type: [String, Number], default: "w-64" },
    railWidth: { type: [String, Number], default: "w-16" },
    closeOnScrimClick: { type: Boolean, default: !0 },
    expandOnHover: { type: Boolean, default: !1 },
    overlayAppBar: { type: Boolean, default: !0 },
    // if false, drawer will appear under app bar
    zIndex: { type: [String, Number], default: void 0 },
    appBarOffset: { type: Boolean, default: !1 },
    appBarHeight: { type: [String, Number], default: void 0 },
    // data-driven items
    items: {
      type: Array,
      default: void 0
    },
    filterable: { type: Boolean, default: !1 },
    searchPlaceholder: { type: String, default: "Search" },
    draggable: { type: Boolean, default: !1 },
    groupBy: {
      type: [String, Function],
      default: void 0
    },
    allowCrossGroupReorder: { type: Boolean, default: !1 },
    collapsibleGroups: { type: Boolean, default: !0 },
    groupDefaultOpen: { type: Boolean, default: !0 },
    groupIcons: {
      type: Object,
      default: void 0
    },
    renderGroupParent: { type: Boolean, default: !1 },
    groupParents: {
      type: Object,
      default: void 0
    }
  },
  emits: ["update:modelValue", "open", "close", "update:items", "reorder", "group-toggle"],
  setup(e, { emit: a }) {
    const t = e;
    s(() => {
      const E = t.location === "left";
      return t.rail && !t.modelValue && !S.value || t.rail && t.modelValue && !S.value ? E ? "chevron-right" : "chevron-left" : E ? "chevron-left" : "chevron-right";
    });
    const l = a, r = P(!!t.modelValue), i = P(null), h = P(t.items ? [...t.items] : []), y = P("");
    ge(
      () => t.items,
      (E) => {
        h.value = t.items ? [...t.items] : [];
      }
    ), ge(
      () => t.overlayAppBar,
      (E) => {
        Be();
      }
    );
    const I = s(() => {
      if (!t.items) return [];
      if (!y.value || y.value.trim().length === 0) return h.value;
      const E = y.value.toLowerCase();
      return h.value.filter((J) => String(J.label || J.name || "").toLowerCase().includes(E) || J.tags && String(J.tags).toLowerCase().includes(E));
    }), z = s(() => {
      if (!t.items) return [];
      if (!t.groupBy) return [{ group: null, items: I.value }];
      const E = {}, J = typeof t.groupBy == "function" ? t.groupBy : (te) => te[t.groupBy];
      return I.value.forEach((te) => {
        const K = J(te) || "Ungrouped";
        E[K] || (E[K] = []), E[K].push(te);
      }), Object.keys(E).map((te) => ({ group: te, items: E[te] }));
    }), f = P({});
    ge(z, (E) => {
      E.forEach((J) => {
        const te = String(J.group || "Ungrouped");
        f.value[te] === void 0 && (f.value[te] = !!t.groupDefaultOpen);
      });
    });
    function p(E) {
      if (!t.collapsibleGroups) return !0;
      const J = String(E || "Ungrouped");
      return !!f.value[J];
    }
    function d(E) {
      if (!t.collapsibleGroups) return;
      const J = String(E || "Ungrouped");
      f.value[J] = !f.value[J], l("group-toggle", { group: E, open: f.value[J] });
    }
    function u(E, J) {
      const te = t.groupParents && J ? t.groupParents[J] : void 0;
      (!te || !te.href) && (E.preventDefault(), d(J));
    }
    function g(E, J) {
      if (!J) return;
      const te = t.groupParents && J ? t.groupParents[J] : void 0;
      (E.key === "Enter" || E.key === " ") && (!te || !te.href) && (E.preventDefault(), E.stopPropagation(), d(J));
    }
    function b() {
      const E = i.value;
      if (!E) return;
      E.querySelectorAll("li").forEach((K) => {
        const ne = K.querySelector("svg");
        ne && !ne.classList.contains("rail-icon") && ne.classList.add("rail-icon"), Array.from(K.childNodes).forEach((Ae) => {
          if (Ae.nodeType === Node.TEXT_NODE) {
            const Ee = Ae.textContent?.trim();
            if (Ee && Ee.length) {
              const Ze = document.createElement("span");
              Ze.className = "rail-label", Ze.textContent = Ee, K.replaceChild(Ze, Ae);
            }
          } else if (Ae.nodeType === Node.ELEMENT_NODE) {
            const Ee = Ae;
            if (Ee.classList.contains("rail-label") || Ee.classList.contains("rail-icon")) return;
            Array.from(Ee.childNodes).forEach((rt) => {
              if (rt.nodeType === Node.TEXT_NODE) {
                const nt = rt.textContent?.trim();
                if (nt && nt.length) {
                  const at = document.createElement("span");
                  at.className = "rail-label", at.textContent = nt, Ee.replaceChild(at, rt);
                }
              }
            });
          }
        });
      }), E.querySelectorAll(":scope > a, :scope > button").forEach((K) => {
        K.classList.contains("nav-drawer-link") || K.classList.add("nav-drawer-link");
        const ne = K.parentElement;
        if (ne && ne.tagName.toLowerCase() !== "li") {
          const $e = document.createElement("li");
          $e.className = "nav-drawer-item", ne.replaceChild($e, K), $e.appendChild(K);
        }
      });
    }
    let k = null, w = null, C = null;
    function R(E, J = h.value) {
      return E == null ? -1 : J.findIndex((te) => String(te.id) === String(E));
    }
    function L(E) {
      k = E.id;
    }
    function O(E) {
      if (w = E.id, E.event && E.event.clientY !== void 0) {
        const J = document.querySelector(`[data-drawer-item-id='${E.id}']`);
        if (J) {
          const te = J.getBoundingClientRect(), K = te.top + te.height / 2;
          C = E.event.clientY < K ? "before" : "after";
        }
      } else
        C = "after";
    }
    function Y(E) {
      if (!t.items || !t.draggable) return;
      const J = E.sourceId !== void 0 ? E.sourceId : k, te = E.id;
      if (!J || !te || String(J) === String(te)) return;
      const K = R(J), ne = R(te);
      if (K === -1 || ne === -1) return;
      const $e = [...h.value], [Ae] = $e.splice(K, 1);
      $e.splice(ne, 0, Ae), h.value = $e, l("update:items", $e), l("reorder", { items: $e }), k = null, w = null, C = null;
    }
    function ae(E) {
      i.value && (i.value.contains(E.target) || B());
    }
    ge(
      () => t.modelValue,
      (E) => {
        r.value = !!E, Qe();
      }
    ), ge(
      () => t.permanent,
      (E) => {
        Qe();
      }
    ), ge(r, (E) => {
      l("update:modelValue", E), l(E ? "open" : "close");
    });
    const j = s(() => t.permanent ? !0 : r.value), ee = () => {
      t.permanent || (r.value = !1);
    }, se = () => {
      t.closeOnScrimClick && ee();
    }, D = (E) => {
      E.key === "Escape" && (t.temporary || t.persistent) && ee();
    };
    Te(() => {
      document.addEventListener("keydown", D), document.addEventListener("click", ae), b();
    }), jt(() => {
      b();
    }), ze(() => {
      document.removeEventListener("keydown", D), document.removeEventListener("click", ae), window.removeEventListener("resize", Xe);
    });
    let N = null;
    function W(E) {
      return Array.from(E.querySelectorAll('a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'));
    }
    ge(j, (E) => {
      if (E && (t.temporary || t.persistent)) {
        const J = i.value;
        if (!J) return;
        const te = W(J);
        te.length ? te[0].focus() : (J.setAttribute("tabindex", "-1"), J.focus()), N = (K) => {
          if (K.key !== "Tab") return;
          const ne = W(J);
          if (!ne.length) return;
          const $e = ne[0], Ae = ne[ne.length - 1];
          K.shiftKey && document.activeElement === $e ? (K.preventDefault(), Ae.focus()) : !K.shiftKey && document.activeElement === Ae && (K.preventDefault(), $e.focus());
        }, document.addEventListener("keydown", N);
      } else
        N && (document.removeEventListener("keydown", N), N = null);
      b();
    });
    const S = P(!1), x = s(() => t.rail ? !0 : !!(t.hoverExpand || t.expandOnHover));
    let U;
    const $ = () => {
      x.value && (U && window.clearTimeout(U), S.value = !0);
    }, B = () => {
      x.value && (U = window.setTimeout(() => {
        S.value = !1;
      }, 150));
    }, V = s(() => t.rail && !S.value), M = s(() => t.location === "right" ? "right-0" : "left-0"), F = s(() => V.value ? typeof t.railWidth == "number" ? `w-[${t.railWidth}px]` : String(t.railWidth) : typeof t.width == "number" ? `w-[${t.width}px]` : String(t.width)), ce = s(() => {
      const E = ["fixed", "h-full", "overflow-hidden", "flex", "flex-col"];
      return t.isStuck && E.push("top-0"), t.location === "right" ? E.push("right-0") : E.push("left-0"), t.rail && E.push("transition-all"), ge(
        () => t.rail,
        (J) => {
          b();
        }
      ), E.join(" ");
    }), ve = s(() => t.rail ? "drawer-rail" : ""), Ce = s(() => t.rail && !V.value ? "drawer-expanded" : ""), me = s(() => !(t.rail && V.value)), Ie = s(() => t.location === "right" ? "translate-x-full" : "-translate-x-full"), H = s(() => t.zIndex !== void 0 && typeof t.zIndex == "string" && t.zIndex.startsWith("z-") ? t.zIndex : t.overlayAppBar ? "z-50" : "z-10"), X = s(() => {
      if (t.zIndex !== void 0 && typeof t.zIndex == "number")
        return { zIndex: t.zIndex };
    }), de = s(() => {
      if (t.zIndex !== void 0 && typeof t.zIndex == "number")
        return { zIndex: t.zIndex - 1 };
    }), re = P(0), Be = () => {
      if (!t.appBarOffset && t.overlayAppBar) {
        re.value = 0;
        return;
      }
      if (t.appBarHeight !== void 0 && t.appBarHeight !== null) {
        if (typeof t.appBarHeight == "number") re.value = t.appBarHeight;
        else if (typeof t.appBarHeight == "string") {
          const E = Number(String(t.appBarHeight).replace(/px$/i, ""));
          re.value = Number.isFinite(E) ? E : 0;
        }
        console.log("Using provided appBarHeight for top padding:", re.value);
        return;
      }
      if (typeof document < "u") {
        const E = document.querySelector('[data-component="appbar"]');
        if (!E) {
          re.value = 0;
          return;
        }
        const J = E.getBoundingClientRect();
        re.value = Math.round(J.height), console.log("Computed top padding for drawer:", re.value);
      }
    };
    Be();
    let Se;
    const Xe = () => {
      Se && window.clearTimeout(Se), Se = window.setTimeout(() => {
        Be();
      }, 100);
    };
    Te(() => {
      window.addEventListener("resize", Xe);
    }), ze(() => {
      window.removeEventListener("resize", Xe);
    });
    const At = s(() => t.zIndex !== void 0 && typeof t.zIndex == "number" ? "" : t.overlayAppBar ? "z-40" : "z-0"), Je = Oe("layout", null), Fe = P(null), yt = P(0);
    function Qe() {
      Fe.value && (yt.value = Fe.value.getBoundingClientRect().width, Je && !t.rail && Je.register("drawer", t.id, {
        mode: t.modelValue || t.permanent ? "permanent" : "rail",
        right: t.location === "right",
        width: yt.value
      }));
    }
    return Te(() => {
      Fe.value = i.value, Qe();
      const E = new ResizeObserver(Qe);
      Fe.value && E.observe(Fe.value), ze(() => {
        E.disconnect(), Je && Je.unregister("drawer", t.id);
      });
    }), (E, J) => {
      const te = ye("Icon");
      return n(), o("div", ba, [
        j.value && e.temporary ? (n(), o("div", {
          key: 0,
          class: c(["fixed inset-0", At.value]),
          style: le([de.value]),
          onClick: se
        }, null, 6)) : v("", !0),
        m("nav", {
          ref_key: "navRef",
          ref: i,
          class: c([
            H.value,
            t.location === "right" ? "border-l" : "border",
            "border-color-2 transform transition-transform duration-200 ease-in-out",
            ce.value,
            M.value,
            ve.value,
            Ce.value,
            e.color,
            F.value,
            !j.value && !e.permanent ? Ie.value : "translate-x-0"
          ]),
          style: le([X.value, re.value ? { paddingTop: re.value + "px" } : void 0]),
          "aria-hidden": !j.value && !e.permanent,
          onClick: $
        }, [
          m("div", wa, [
            m("div", ka, [
              me.value ? A(E.$slots, "prepend", { key: 0 }, () => [
                J[1] || (J[1] = m("span", { class: "font-semibold" }, "Menu", -1))
              ], !0) : v("", !0),
              m("div", Sa, [
                A(E.$slots, "append", {}, void 0, !0),
                !e.permanent && !e.temporary ? (n(), o("button", Ca, [
                  e.location === "left" && V.value && !e.rail ? (n(), Q(te, {
                    key: 0,
                    name: "chevron-right",
                    color: "fill-color-4",
                    size: "20"
                  })) : v("", !0),
                  e.location === "left" && !e.rail && !V.value ? (n(), Q(te, {
                    key: 1,
                    name: "chevron-left",
                    color: "fill-color-4",
                    size: "20"
                  })) : v("", !0)
                ])) : v("", !0),
                e.temporary ? (n(), o("button", {
                  key: 1,
                  onClick: ee,
                  class: c(["ml-2 rounded p-2"]),
                  "aria-label": "Close drawer"
                }, [
                  q(te, {
                    name: "x-mark",
                    color: "fill-color-4",
                    class: "hover:fill-color-3",
                    size: "20"
                  })
                ])) : v("", !0)
              ])
            ]),
            m("div", $a, [
              t.items ? (n(), o("div", za, [
                t.filterable && !(t.rail && V.value) ? (n(), o("div", Ba, [
                  q(G(gt), {
                    prepend: "magnifying-glass",
                    label: "Search",
                    modelValue: y.value,
                    "onUpdate:modelValue": J[0] || (J[0] = (K) => y.value = K),
                    placeholder: t.searchPlaceholder
                  }, null, 8, ["modelValue", "placeholder"])
                ])) : v("", !0),
                (n(!0), o(oe, null, ue(z.value, (K) => (n(), o("div", {
                  key: K.group,
                  class: c(["py-2", V.value ? "py-1" : ""])
                }, [
                  K.group ? (n(), o("div", {
                    key: 0,
                    class: c(["group-header px-3 pt-3 pb-1 text-lg uppercase flex items-center justify-between", E.groupHeaderStyles, V.value ? "pt-1 pb-0 px-1" : ""]),
                    role: "button",
                    tabindex: t.collapsibleGroups ? 0 : -1,
                    onClick: _((ne) => d(K.group), ["prevent"]),
                    onKeydown: [
                      pe(_((ne) => d(K.group), ["prevent"]), ["enter"]),
                      pe(_((ne) => d(K.group), ["prevent"]), ["space"])
                    ],
                    "aria-expanded": p(K.group)
                  }, [
                    m("span", Va, [
                      t.renderGroupParent ? (n(), Q(Ne(t.groupParents && t.groupParents[K.group] && t.groupParents[K.group].href ? "a" : "button"), {
                        key: 0,
                        href: t.groupParents && t.groupParents[K.group] && t.groupParents[K.group].href || void 0,
                        class: "group-parent flex items-center gap-3 px-0 py-0 w-full text-left",
                        onClick: _((ne) => u(ne, K.group), ["stop"]),
                        onKeydown: (ne) => g(ne, K.group)
                      }, {
                        default: Z(() => [
                          t.groupParents && t.groupParents[K.group] && t.groupParents[K.group].icon ? (n(), o("span", Ta, [
                            q(te, {
                              name: t.groupParents[K.group].icon,
                              size: "18"
                            }, null, 8, ["name"])
                          ])) : t.groupIcons && t.groupIcons[K.group] ? (n(), o("span", Ma, [
                            q(te, {
                              name: t.groupIcons[K.group],
                              size: "18"
                            }, null, 8, ["name"])
                          ])) : v("", !0),
                          !t.rail || !V.value ? (n(), o("span", {
                            key: 2,
                            class: c(["text-lg uppercase", E.groupHeaderStyles])
                          }, T(t.groupParents && t.groupParents[K.group] && t.groupParents[K.group].label || K.group), 3)) : v("", !0)
                        ]),
                        _: 2
                      }, 1064, ["href", "onClick", "onKeydown"])) : (n(), o(oe, { key: 1 }, [
                        t.groupIcons && t.groupIcons[K.group] ? (n(), o("span", Aa, [
                          q(te, {
                            name: t.groupIcons[K.group],
                            size: "18"
                          }, null, 8, ["name"])
                        ])) : v("", !0),
                        !t.rail || !V.value ? (n(), o("span", {
                          key: 1,
                          class: c(["text-lg uppercase", E.groupHeaderStyles])
                        }, T(K.group), 3)) : v("", !0)
                      ], 64))
                    ]),
                    t.collapsibleGroups && (!t.rail || !V.value) ? (n(), o("button", {
                      key: 0,
                      onClick: _((ne) => d(K.group), ["stop", "prevent"]),
                      onKeydown: [
                        pe(_((ne) => d(K.group), ["stop", "prevent"]), ["enter"]),
                        pe(_((ne) => d(K.group), ["stop", "prevent"]), ["space"])
                      ],
                      class: c(["px-2 py-1 rounded focus:outline-none", E.groupHeaderStyles]),
                      style: { opacity: 0.7 },
                      "aria-expanded": p(K.group)
                    }, [
                      q(te, {
                        name: "chevron-down",
                        size: "16",
                        class: c({ "rotate-180": p(K.group) })
                      }, null, 8, ["class"])
                    ], 42, Pa)) : v("", !0)
                  ], 42, Ia)) : v("", !0),
                  Ve(m("ul", {
                    class: c(["py-1", V.value ? "py-0" : ""])
                  }, [
                    (n(!0), o(oe, null, ue(K.items, (ne) => (n(), Q(G(It), {
                      key: ne.id,
                      id: ne.id,
                      href: ne.href,
                      draggable: t.draggable && !ne.disabled,
                      dragging: String(G(k)) === String(ne.id),
                      "is-drag-over": String(G(w)) === String(ne.id),
                      "drag-pos": G(C),
                      onDragstart: L,
                      onDragover: O,
                      onDragleave: ($e) => {
                        String(G(w)) === String(ne.id) && (pt(w) ? w.value = null : w = null, pt(C) ? C.value = null : C = null);
                      },
                      onDrop: Y
                    }, {
                      default: Z(() => [
                        ne.icon ? (n(), Q(te, {
                          key: 0,
                          name: ne.icon,
                          size: "20",
                          class: "rail-icon mr-2"
                        }, null, 8, ["name"])) : v("", !0),
                        m("span", Oa, T(ne.label), 1)
                      ]),
                      _: 2
                    }, 1032, ["id", "href", "draggable", "dragging", "is-drag-over", "drag-pos", "onDragleave"]))), 128))
                  ], 2), [
                    [je, p(K.group)]
                  ])
                ], 2))), 128))
              ])) : (n(), o("div", Ea, [
                A(E.$slots, "default", {}, void 0, !0)
              ]))
            ]),
            m("div", Da, [
              A(E.$slots, "footer", {}, void 0, !0)
            ])
          ])
        ], 14, xa)
      ]);
    };
  }
}, ja = /* @__PURE__ */ ie(La, [["__scopeId", "data-v-763e9201"]]), Na = ["data-drawer-item-id", "draggable"], Ra = ["href"], Ua = {
  __name: "SideBarItem",
  props: {
    id: { type: [String, Number], default: "" },
    href: { type: String, default: "" },
    draggable: { type: Boolean, default: !1 },
    dragging: { type: Boolean, default: !1 },
    isDragOver: { type: Boolean, default: !1 },
    dragPos: { type: String, default: null }
  },
  emits: ["dragstart", "dragover", "dragleave", "drop", "click"],
  setup(e, { emit: a }) {
    const t = e, l = a, r = (z) => {
      t.draggable && (z.dataTransfer.setData("text/plain", String(t.id)), l("dragstart", { id: t.id, event: z }));
    }, i = (z) => {
      t.draggable && l("dragover", { id: t.id, event: z });
    }, h = (z) => {
      l("dragleave", { id: t.id, event: z });
    }, y = (z) => {
      const f = z.dataTransfer.getData("text/plain");
      l("drop", { id: t.id, sourceId: f, event: z });
    }, I = (z) => {
      l("click", { id: t.id, event: z });
    };
    return (z, f) => (n(), o("li", {
      "data-drawer-item-id": e.id,
      draggable: e.draggable,
      class: c([
        "nav-drawer-item flex items-center px-3 py-2 rounded-md cursor-pointer transition-colors",
        "hover:bg-color-2",
        e.dragging ? "opacity-50" : "",
        e.isDragOver && e.dragPos === "before" ? "border-t-2 border-color-1" : "",
        e.isDragOver && e.dragPos === "after" ? "border-b-2 border-color-1" : ""
      ]),
      onDragstart: r,
      onDragover: _(i, ["prevent"]),
      onDragleave: h,
      onDrop: _(y, ["prevent"]),
      onClick: I
    }, [
      e.href ? (n(), o("a", {
        key: 0,
        href: e.href,
        class: "flex items-center w-full"
      }, [
        A(z.$slots, "default", {}, void 0, !0)
      ], 8, Ra)) : A(z.$slots, "default", { key: 1 }, void 0, !0)
    ], 42, Na));
  }
}, It = /* @__PURE__ */ ie(Ua, [["__scopeId", "data-v-464014e1"]]), Ha = "h-3.5", Wa = "gap-2.5", Fa = /* @__PURE__ */ ke({
  __name: "Skeleton",
  props: {
    variant: { default: "text" },
    width: {},
    height: {},
    lines: { default: 1 },
    lastLineWidth: { default: "60%" },
    rounded: {},
    animation: { default: "pulse" }
  },
  setup(e) {
    const a = e, t = (y) => y === void 0 ? void 0 : typeof y == "number" ? `${y}px` : y, l = s(() => [
      "relative overflow-hidden bg-color-3",
      a.animation === "pulse" && "animate-pulse",
      a.animation === "wave" && "ui-skeleton-wave"
    ]), r = s(
      () => a.rounded ? xe[a.rounded] : a.variant === "rect" ? "rounded-lg" : "rounded"
    ), i = s(() => a.variant === "circle" ? "rounded-full shrink-0" : r.value), h = s(() => {
      const y = t(a.width);
      if (a.variant === "circle") {
        const I = y ?? "40px";
        return { width: I, height: t(a.height) ?? I };
      }
      return a.variant === "rect" ? { width: y ?? "100%", height: t(a.height) ?? "8rem" } : { width: y ?? "100%", height: t(a.height) ?? "0.875rem" };
    });
    return (y, I) => e.variant === "text" && e.lines > 1 ? (n(), o("div", {
      key: 0,
      class: c(["flex flex-col", Wa]),
      "aria-hidden": "true"
    }, [
      (n(!0), o(oe, null, ue(e.lines, (z) => (n(), o("div", {
        key: z,
        class: c([l.value, r.value, Ha]),
        style: le({ width: z === e.lines ? e.lastLineWidth : t(e.width) ?? "100%" })
      }, null, 6))), 128))
    ])) : (n(), o("div", {
      key: 1,
      "aria-hidden": "true",
      class: c([l.value, i.value]),
      style: le(h.value)
    }, null, 6));
  }
}), qa = /* @__PURE__ */ ie(Fa, [["__scopeId", "data-v-48b9f9b2"]]), Ka = {
  key: 0,
  class: "flex-shrink-0"
}, Ga = { class: "flex-1 min-w-0" }, Ya = {
  key: 0,
  class: "font-semibold text-sm mb-1"
}, Xa = {
  key: 3,
  class: "absolute bottom-0 left-0 right-0 h-1 bg-black/20 rounded-b overflow-hidden"
}, Ja = {
  __name: "Snackbar",
  props: {
    modelValue: {
      type: Boolean,
      default: !1
    },
    message: {
      type: String,
      default: ""
    },
    title: {
      type: String,
      default: ""
    },
    variant: {
      type: String,
      default: "default",
      validator: (e) => ["default", "success", "error", "warning", "info"].includes(e)
    },
    icon: {
      type: String,
      default: ""
    },
    action: {
      type: String,
      default: ""
    },
    timeout: {
      type: Number,
      default: 5e3
    },
    position: {
      type: String,
      default: "bottom",
      validator: (e) => ["top", "bottom"].includes(e)
    },
    closeable: {
      type: Boolean,
      default: !0
    },
    showProgress: {
      type: Boolean,
      default: !1
    },
    multiline: {
      type: Boolean,
      default: !1
    },
    onAction: {
      type: Function,
      default: null
    }
  },
  emits: ["update:modelValue", "close", "action"],
  setup(e, { emit: a }) {
    const t = e, l = a, r = P(100);
    let i = null;
    const h = s(() => {
      const f = {
        default: "bg-color-2 text-ui-text-color border-color",
        success: "bg-green-50 text-success border-green-400",
        error: "bg-red-50 text-error border-red-400",
        warning: "bg-yellow-50 text-warning border-yellow-400",
        info: "bg-blue-50 text-info border-blue-400"
      };
      return f[t.variant] || f.default;
    }), y = s(() => {
      if (t.icon && !["success", "error", "warning", "info"].includes(t.icon))
        return t.icon;
      const f = {
        success: "check-circle",
        error: "x-circle",
        warning: "exclamation-triangle",
        info: "information-circle",
        default: "bell"
      };
      return f[t.variant] || f.default;
    }), I = () => {
      l("update:modelValue", !1), l("close");
    }, z = () => {
      l("action"), t.onAction && t.onAction();
    };
    return ge(() => t.modelValue, (f) => {
      if (f && t.showProgress && t.timeout > 0) {
        r.value = 100;
        const p = 50, d = 100 / t.timeout * p;
        i = setInterval(() => {
          r.value -= d, r.value <= 0 && (clearInterval(i), r.value = 0);
        }, p);
      }
    }, { immediate: !0 }), ze(() => {
      i && clearInterval(i);
    }), (f, p) => {
      const d = ye("Icon");
      return n(), Q(he, {
        "enter-active-class": "transition-all duration-300",
        "enter-from-class": "translate-x-full opacity-0",
        "enter-to-class": "translate-x-0 opacity-100",
        "leave-active-class": "transition-all duration-200",
        "leave-from-class": "translate-x-0 opacity-100",
        "leave-to-class": "translate-x-full opacity-0"
      }, {
        default: Z(() => [
          e.modelValue ? (n(), o("div", {
            key: 0,
            class: c([
              "min-w-[300px] max-w-md rounded-lg shadow-lg border",
              "flex items-start gap-3 pointer-events-auto",
              h.value,
              e.multiline ? "flex-col p-4" : "items-center px-4 py-3"
            ]),
            role: "alert"
          }, [
            e.icon || e.variant !== "default" ? (n(), o("div", Ka, [
              q(d, {
                name: y.value,
                size: 20,
                color: "text-current"
              }, null, 8, ["name"])
            ])) : v("", !0),
            m("div", Ga, [
              e.title ? (n(), o("h3", Ya, T(e.title), 1)) : v("", !0),
              m("p", {
                class: c(["text-sm", e.multiline ? "" : "truncate"])
              }, T(e.message), 3)
            ]),
            e.action ? (n(), o("button", {
              key: 1,
              onClick: z,
              class: "flex-shrink-0 px-3 py-1 text-sm font-medium rounded hover:bg-black/10 transition-colors"
            }, T(e.action), 1)) : v("", !0),
            e.closeable ? (n(), o("button", {
              key: 2,
              onClick: I,
              class: "flex-shrink-0 p-1 rounded hover:bg-black/10 transition-colors"
            }, [
              q(d, {
                name: "x-mark",
                size: 16,
                color: "text-current"
              })
            ])) : v("", !0),
            e.showProgress && e.timeout > 0 ? (n(), o("div", Xa, [
              m("div", {
                class: "h-full bg-current transition-all ease-linear",
                style: le({ width: r.value + "%" })
              }, null, 4)
            ])) : v("", !0)
          ], 2)) : v("", !0)
        ]),
        _: 1
      });
    };
  }
}, Qa = /* @__PURE__ */ ie(Ja, [["__scopeId", "data-v-5076a311"]]), Za = {
  class: "inline-flex items-center gap-2 align-middle",
  role: "status"
}, _a = {
  key: 0,
  class: "text-sm ui-text-secondary"
}, eo = /* @__PURE__ */ ke({
  __name: "Spinner",
  props: {
    size: { default: "sm" },
    width: {},
    color: { default: "primary" },
    label: {}
  },
  setup(e) {
    return (a, t) => (n(), o("span", Za, [
      q(Bt, {
        indeterminate: "",
        size: e.size,
        width: e.width,
        color: e.color,
        "aria-label": e.label || "Loading"
      }, null, 8, ["size", "width", "color", "aria-label"]),
      e.label ? (n(), o("span", _a, T(e.label), 1)) : v("", !0)
    ]));
  }
}), to = {
  key: 1,
  class: "block"
}, lo = ["onClick", "onKeydown"], ro = {
  key: 0,
  class: "font-semibold mb-1"
}, no = {
  key: 1,
  class: "text-secondary text-xs mb-2"
}, ao = {
  key: 2,
  class: "text-sm"
}, oo = {
  key: 0,
  class: "absolute z-10 flex items-center justify-center left-1/2 -translate-x-1/2 top-0"
}, so = ["onClick", "onKeydown"], io = {
  key: 0,
  class: "font-semibold mb-1"
}, uo = {
  key: 1,
  class: "text-secondary text-xs mb-2"
}, co = {
  key: 2,
  class: "text-sm"
}, fo = {
  __name: "Timeline",
  props: {
    items: {
      type: Array,
      default: () => []
    },
    direction: {
      type: String,
      default: "vertical"
    },
    side: {
      type: String,
      default: "both"
    },
    align: {
      type: String,
      default: "start"
    },
    alternate: {
      type: Boolean,
      default: !0
    },
    lineStyle: {
      type: String,
      default: "solid"
    },
    dotShape: {
      type: String,
      default: "circle"
    },
    /**
     * 'sm' | 'md' | 'lg', or a number of pixels. Pass the pixel size when
     * using the #dot slot so the rail and the card offset line up with
     * whatever the slot renders.
     */
    dotSize: {
      type: [String, Number],
      default: "lg"
    },
    /**
     * Draw the rail as a separate run of line beneath each dot rather than
     * one element behind the whole timeline. Lets an item colour its own
     * segment through `item.lineClass`, and stops the line at the last dot.
     */
    segmented: {
      type: Boolean,
      default: !1
    },
    clickable: {
      type: Boolean,
      default: !1
    },
    condensed: {
      type: Boolean,
      default: !1
    },
    elevation: {
      type: [Number, String],
      default: 1
    },
    equalizeCards: {
      type: Boolean,
      default: !0
    },
    gap: {
      type: Number,
      default: 30
    }
  },
  emits: ["item-click"],
  setup(e, { emit: a }) {
    const t = e, l = lt(), r = s(() => !!l.item), i = s(() => !!l.default), h = s(() => !!l.dot), y = s(() => {
      const u = Number(t.dotSize);
      return t.dotSize !== "" && t.dotSize !== null && !Number.isNaN(u) ? u : t.dotSize === "sm" ? 10 : t.dotSize === "lg" ? 16 : 12;
    }), I = s(() => t.gap ?? 16);
    function z(u) {
      return t.direction === "horizontal" ? "bottom" : t.side === "one" || (t.alternate ? u % 2 === 0 : !0) ? "left" : "right";
    }
    function f(u) {
      return t.direction === "horizontal" ? {} : t.side === "one" ? {
        maxWidth: "100%",
        marginLeft: "0",
        marginRight: "0",
        marginInlineStart: I.value + "px",
        marginInlineEnd: "0"
      } : z(u) === "left" ? {
        maxWidth: "50%",
        marginLeft: "0",
        marginRight: "calc(50% + 16px)"
      } : {
        maxWidth: "50%",
        marginRight: "0",
        marginLeft: "calc(50% + 16px)"
      };
    }
    function p(u) {
      switch (u.status ?? "default") {
        case "primary":
          return "bg-primary";
        case "success":
          return "bg-success";
        case "warning":
          return "bg-warning";
        case "error":
          return "bg-error";
        case "info":
          return "bg-info";
        default:
          return "bg-color-4";
      }
    }
    const d = a;
    return (u, g) => (n(), o("div", {
      class: c(["relative ui-text-color", [
        e.direction === "vertical" ? "py-2" : "py-6 px-2"
      ]])
    }, [
      e.segmented ? v("", !0) : (n(), o("div", {
        key: 0,
        class: c([
          "absolute top-0 bottom-0 w-0.5 bg-color-4",
          e.direction === "vertical" && e.side === "both" ? "left-1/2 -translate-x-1/2" : "",
          e.direction === "horizontal" ? "left-0 right-0 h-0.5 w-full" : "h-full",
          e.lineStyle === "dashed" ? "timeline-dashed-line" : ""
        ]),
        style: le({
          top: e.direction === "horizontal" ? `calc(24px + (${y.value}px / 2))` : "0",
          ...e.direction === "vertical" && e.side === "one" ? { left: `${y.value / 2 - 1}px` } : {}
        })
      }, null, 6)),
      e.direction === "vertical" ? (n(), o("div", to, [
        (n(!0), o(oe, null, ue(e.items, (b, k) => (n(), o("div", {
          key: b.id ?? k,
          class: c([
            "relative clear-both",
            e.condensed ? "mb-3" : "mb-6"
          ])
        }, [
          e.segmented && k < e.items.length - 1 ? (n(), o("div", {
            key: 0,
            class: c(["absolute w-0.5", b.lineClass || "bg-color-3"]),
            style: le({
              // From the bottom of this dot to the top of the next one: the next
              // dot sits 0.5rem below its item's top, past the gap between items.
              top: `calc(0.5rem + ${y.value}px)`,
              bottom: `calc(-${e.condensed ? 12 : 24}px - 0.5rem)`,
              ...e.side === "one" ? { left: `${y.value / 2 - 1}px` } : { left: "50%", transform: "translateX(-50%)" }
            })
          }, null, 6)) : v("", !0),
          h.value ? (n(), o("div", {
            key: 1,
            class: c([
              "absolute z-10 flex items-center justify-center",
              e.side === "one" ? "left-0" : "left-1/2 -translate-x-1/2"
            ]),
            style: { top: "0.5rem" }
          }, [
            A(u.$slots, "dot", {
              item: b,
              index: k
            }, void 0, !0)
          ], 2)) : (n(), o("div", {
            key: 2,
            class: c([
              "absolute rounded-full border border-solid shadow-sm",
              p(b),
              e.side === "one" ? "left-0" : "left-1/2 -translate-x-1/2"
            ]),
            style: le({
              width: y.value + "px",
              height: y.value + "px",
              borderColor: "var(--color-1)",
              top: "0.5rem"
            })
          }, null, 6)),
          m("div", {
            class: c([
              "border border-color-2 shadow-sm rounded-md py-3 px-4 transition-all",
              "align-" + e.align,
              e.clickable ? "cursor-pointer hover:shadow-md" : "",
              e.elevation === 0 ? "shadow-none" : e.elevation === 1 ? "shadow-sm" : e.elevation === 2 ? "shadow-md" : "shadow-lg",
              b.cardClass
            ]),
            style: le({
              background: "var(--color-1)",
              ...f(k),
              ...b.cardStyle || {}
            }),
            role: "group",
            tabindex: "0",
            onClick: (w) => d("item-click", { item: b, index: k }),
            onKeydown: [
              pe(_((w) => d("item-click", { item: b, index: k }), ["prevent"]), ["enter"]),
              pe(_((w) => d("item-click", { item: b, index: k }), ["prevent"]), ["space"])
            ]
          }, [
            r.value ? A(u.$slots, "item", {
              key: 0,
              item: b,
              index: k
            }, void 0, !0) : i.value ? A(u.$slots, "default", {
              key: 1,
              item: b,
              index: k
            }, void 0, !0) : (n(), o(oe, { key: 2 }, [
              b.title ? (n(), o("div", ro, T(b.title), 1)) : v("", !0),
              b.time ? (n(), o("div", no, T(b.time), 1)) : v("", !0),
              b.content ? (n(), o("div", ao, T(b.content), 1)) : v("", !0)
            ], 64))
          ], 46, lo)
        ], 2))), 128))
      ])) : (n(), o("div", {
        key: 2,
        class: c(["flex gap-6 items-start justify-between relative", [e.equalizeCards ? "items-stretch" : ""]])
      }, [
        (n(!0), o(oe, null, ue(e.items, (b, k) => (n(), o("div", {
          key: b.id ?? k,
          class: "relative flex flex-col flex-1 pt-6"
        }, [
          h.value ? (n(), o("div", oo, [
            A(u.$slots, "dot", {
              item: b,
              index: k
            }, void 0, !0)
          ])) : (n(), o("div", {
            key: 1,
            class: c([
              "absolute rounded-full border border-solid shadow-sm left-1/2 -translate-x-1/2 top-0",
              p(b)
            ]),
            style: le({
              width: y.value + "px",
              height: y.value + "px",
              borderColor: "var(--color-1)"
            })
          }, null, 6)),
          m("div", {
            class: c([
              "border border-solid border-color rounded-md py-3 px-4 mt-4 transition-all",
              "align-" + e.align,
              e.elevation === 0 ? "shadow-none" : e.elevation === 1 ? "shadow-sm" : e.elevation === 2 ? "shadow-md" : "shadow-lg",
              e.equalizeCards ? "flex-1" : "",
              b.cardClass
            ]),
            style: le({ background: "var(--color-2)", ...b.cardStyle || {} }),
            role: "group",
            tabindex: "0",
            onClick: (w) => d("item-click", { item: b, index: k }),
            onKeydown: [
              pe(_((w) => d("item-click", { item: b, index: k }), ["prevent"]), ["enter"]),
              pe(_((w) => d("item-click", { item: b, index: k }), ["prevent"]), ["space"])
            ]
          }, [
            r.value ? A(u.$slots, "item", {
              key: 0,
              item: b,
              index: k
            }, void 0, !0) : i.value ? A(u.$slots, "default", {
              key: 1,
              item: b,
              index: k
            }, void 0, !0) : (n(), o(oe, { key: 2 }, [
              b.title ? (n(), o("div", io, T(b.title), 1)) : v("", !0),
              b.time ? (n(), o("div", uo, T(b.time), 1)) : v("", !0),
              b.content ? (n(), o("div", co, T(b.content), 1)) : v("", !0)
            ], 64))
          ], 46, so)
        ]))), 128))
      ], 2))
    ], 2));
  }
}, mo = /* @__PURE__ */ ie(fo, [["__scopeId", "data-v-17e94a6f"]]), go = { class: "v-timeline-item" }, yo = { class: "v-timeline-item__opposite py-2 px-4" }, vo = {
  key: 0,
  class: "v-timeline-item__icon"
}, po = { class: "v-timeline-item__content py-2 px-4 rounded-md" }, ho = {
  __name: "TimelineItem",
  props: {
    color: {
      type: String,
      default: "var(--color-primary)"
    },
    icon: {
      type: String,
      default: null
    },
    dot: {
      type: Boolean,
      default: !0
    },
    hideDot: {
      type: Boolean,
      default: !1
    }
  },
  setup(e) {
    const a = Oe("timeline", null);
    return s(() => ({
      "v-timeline-item": !0,
      "v-timeline-item--alternate": a?.align === "alternate"
    })), (t, l) => (n(), o("div", go, [
      m("div", yo, [
        A(t.$slots, "opposite", {}, void 0, !0)
      ]),
      e.hideDot ? v("", !0) : (n(), o("div", {
        key: 0,
        class: "v-timeline-item__dot rounded-full mt-3",
        style: le({ background: e.color })
      }, [
        A(t.$slots, "icon", {}, () => [
          e.icon ? (n(), o("span", vo, T(e.icon), 1)) : v("", !0)
        ], !0)
      ], 4)),
      m("div", po, [
        A(t.$slots, "default", {}, void 0, !0)
      ])
    ]));
  }
}, bo = /* @__PURE__ */ ie(ho, [["__scopeId", "data-v-6b3c0fc8"]]), xo = ["id"], wo = ["aria-orientation", "aria-label"], ko = ["id", "aria-selected", "aria-controls", "tabindex", "disabled", "onClick", "onKeydown"], So = ["aria-label", "onClick"], Co = {
  key: 0,
  class: "absolute top-1/2 -translate-y-1/2 right-0 flex items-center gap-1 bg-gradient-to-l from-color-1 via-color-1 to-transparent pl-6 pr-1"
}, $o = ["id", "aria-labelledby"], zo = {
  __name: "Tab",
  props: {
    // Data
    tabs: { type: Array, required: !0 },
    modelValue: { type: Number, default: 0 },
    // Styling / variants
    variant: {
      type: String,
      default: "default",
      validator: (e) => ["default", "outline", "pills", "underline"].includes(e)
    },
    size: {
      type: String,
      default: "default",
      validator: (e) => ["sm", "default", "lg"].includes(e)
    },
    // Behavior
    vertical: { type: Boolean, default: !1 },
    // Horizontal placement of the tab strip. Ignored when vertical, and when
    // fullWidth is set (the tabs already span the whole row).
    align: {
      type: String,
      default: "left",
      validator: (e) => ["left", "center", "right"].includes(e)
    },
    closable: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    lazy: { type: Boolean, default: !1 },
    showScrollButtons: { type: Boolean, default: !0 },
    fullWidth: { type: Boolean, default: !1 },
    // Scrolling - only scroll when this is true AND contentHeight is provided
    scrollable: { type: Boolean, default: !1 },
    // Layout - height for scrollable content (e.g., 'h-[500px]', 'h-screen', 'max-h-[80vh]')
    contentHeight: { type: String, default: "" },
    // Accessibility
    ariaLabel: { type: String, default: "Tabs" }
  },
  emits: ["update:modelValue", "change", "close", "keydown"],
  setup(e, { emit: a }) {
    const t = e, l = a, r = s(() => (
      /** @type {any[]} */
      t.tabs
    )), i = P(`tabs-${Math.random().toString(36).substr(2, 9)}`), h = P(t.modelValue), y = P(null), I = P(!1), z = P(!1), f = s(() => t.scrollable), p = s(() => f.value ? t.vertical ? "overflow-y-auto" : "overflow-x-auto" : "overflow-visible"), d = ["default", "pills"], u = s(() => ({ left: "self-start", center: "self-center", right: "self-end" })[t.align] || "self-start"), g = s(() => ({ left: "justify-start", center: "justify-center", right: "justify-end" })[t.align] || "justify-start"), b = s(() => t.vertical || t.fullWidth ? "" : d.includes(t.variant) ? u.value : g.value), k = s(() => {
      const $ = [];
      return t.variant === "default" ? t.vertical ? $.push("inline-flex flex-col h-auto items-stretch rounded-lg bg-color-2 p-1 ui-text-secondary") : $.push("inline-flex h-10 items-center rounded-lg bg-color-2 p-1 ui-text-secondary") : t.variant === "outline" ? t.vertical ? $.push("flex flex-col space-y-1 border-r border-color-3 pr-4") : $.push("flex border-b border-color-3") : t.variant === "pills" ? ($.push("flex gap-2"), t.vertical && $.push("flex-col")) : t.variant === "underline" && (t.vertical ? $.push("flex flex-col space-y-1 border-r-2 border-color-3 pr-4") : $.push("flex border-b-2 border-color-3")), t.fullWidth && !t.vertical && $.push("w-full"), b.value && $.push(b.value), $.join(" ");
    }), w = s(() => t.variant === "default" ? t.fullWidth ? "w-full" : "" : t.variant === "outline" || t.variant === "underline" ? t.vertical ? "" : t.fullWidth ? "w-full" : "inline-flex" : ""), C = s(() => f.value && t.contentHeight ? "flex-1 min-w-0 min-h-0 overflow-auto" : "flex-1 min-w-0"), R = s(() => {
      const $ = {
        sm: "text-xs px-2.5 py-1.5",
        default: "text-sm px-3 py-2",
        lg: "text-base px-4 py-2.5"
      };
      return $[t.size] || $.default;
    }), L = s(() => {
      const $ = {
        sm: "h-3.5 w-3.5",
        default: "h-4 w-4",
        lg: "h-5 w-5"
      };
      return $[t.size] || $.default;
    }), O = s(() => {
      const $ = {
        sm: "h-4 min-w-4 px-1 text-[10px]",
        default: "h-5 min-w-5 px-1.5 text-xs",
        lg: "h-6 min-w-6 px-2 text-xs"
      };
      return $[t.size] || $.default;
    }), Y = ($) => {
      const B = h.value === $, M = r.value[$]?.disabled || t.disabled;
      let F = "font-medium ";
      return t.fullWidth && !t.vertical && (F += "flex-1 "), t.vertical && (F += "w-full justify-start "), t.variant === "default" ? (F += "rounded-md ", B ? F += "bg-color-1 ui-text-color shadow-sm " : M || (F += "hover:bg-color-3 hover:ui-text-color ")) : t.variant === "outline" ? t.vertical ? (F += "rounded-md border border-transparent ", B ? F += "border-color-3 bg-color-1 ui-text-color shadow-sm " : M || (F += "ui-text-secondary hover:ui-text-color hover:bg-color-2 ")) : (F += "border-b-2 -mb-[2px] rounded-none ", B ? F += "border-primary ui-text-color " : M || (F += "border-transparent ui-text-secondary hover:ui-text-color hover:border-color-4 ")) : t.variant === "pills" ? (F += "rounded-full ", B ? F += "bg-primary text-white shadow-sm " : M || (F += "ui-text-secondary hover:ui-text-color hover:bg-color-2 ")) : t.variant === "underline" && (t.vertical ? (F += "border-r-2 -mr-[2px] rounded-none pr-4 ", B ? F += "border-primary ui-text-color " : M || (F += "border-transparent ui-text-secondary hover:ui-text-color hover:border-color-4 ")) : (F += "border-b-2 -mb-[2px] rounded-none ", B ? F += "border-primary ui-text-color " : M || (F += "border-transparent ui-text-secondary hover:ui-text-color "))), F;
    }, ae = ($) => {
      const B = String($?.badgeVariant || "").toLowerCase();
      return B.includes("error") || B.includes("danger") || B.includes("red") ? "bg-red-500 text-white" : B.includes("success") || B.includes("green") ? "bg-green-500 text-white" : B.includes("warning") || B.includes("yellow") ? "bg-yellow-500 text-white" : B.includes("info") || B.includes("blue") ? "bg-blue-500 text-white" : B.includes("secondary") ? "bg-color-3 ui-text-color" : "bg-primary text-white";
    }, j = s(() => {
      const $ = {
        sm: "mt-3",
        default: "mt-4",
        lg: "mt-6"
      };
      return t.vertical ? "pl-0" : $[t.size] || $.default;
    }), ee = ($) => {
      r.value[$]?.disabled || t.disabled || (h.value = $, l("update:modelValue", $), l("change", $), f.value && Me(() => {
        const V = document.getElementById(`tab-${i.value}-${$}`), M = y.value;
        if (V && M) {
          const F = V.offsetLeft, ce = F + V.offsetWidth, ve = M.scrollLeft, Ce = ve + M.clientWidth;
          F < ve ? M.scrollTo({ left: F - 8, behavior: "smooth" }) : ce > Ce && M.scrollTo({ left: ce - M.clientWidth + 8, behavior: "smooth" });
        }
      }));
    }, se = ($) => {
      l("close", $);
    }, D = ($, B) => {
      l("keydown", $, B);
      const V = r.value.length;
      let M = B;
      const F = (ce, ve) => {
        let Ce = ce;
        for (let me = 0; me < V; me++)
          if (Ce = (Ce + ve + V) % V, !r.value[Ce]?.disabled)
            return Ce;
        return ce;
      };
      switch ($.key) {
        case "ArrowDown":
          t.vertical && ($.preventDefault(), M = F(B, 1));
          break;
        case "ArrowUp":
          t.vertical && ($.preventDefault(), M = F(B, -1));
          break;
        case "ArrowRight":
          t.vertical || ($.preventDefault(), M = F(B, 1));
          break;
        case "ArrowLeft":
          t.vertical || ($.preventDefault(), M = F(B, -1));
          break;
        case "Home":
          $.preventDefault(), M = F(-1, 1);
          break;
        case "End":
          $.preventDefault(), M = F(V, -1);
          break;
      }
      M !== B && (ee(M), document.getElementById(`tab-${i.value}-${M}`)?.focus());
    }, N = ($) => {
      if (!y.value || !f.value) return;
      const B = Math.max(200, y.value.clientWidth * 0.5);
      y.value.scrollBy({ left: $ * B, behavior: "smooth" });
    }, W = () => {
      if (!y.value || !f.value) {
        I.value = !1, z.value = !1;
        return;
      }
      const { scrollLeft: $, scrollWidth: B, clientWidth: V } = y.value;
      I.value = $ > 0, z.value = $ < B - V - 10;
    };
    ge(
      () => t.modelValue,
      ($) => {
        h.value = $;
      }
    );
    let S = null;
    const x = () => {
      !y.value || !f.value || (Me(W), y.value.addEventListener("scroll", W), typeof ResizeObserver < "u" && (S = new ResizeObserver(W), S.observe(y.value)));
    }, U = () => {
      y.value && y.value.removeEventListener("scroll", W), S && (S.disconnect(), S = null);
    };
    return ge(f, ($) => {
      U(), $ && x();
    }), Te(() => {
      f.value && x();
    }), ze(() => {
      U();
    }), ($, B) => (n(), o("div", {
      id: i.value,
      class: c([
        e.vertical ? "flex flex-row gap-6" : "flex flex-col",
        e.scrollable && e.contentHeight ? e.contentHeight : "",
        e.scrollable ? "" : "h-auto"
      ])
    }, [
      m("div", {
        ref_key: "scrollContainer",
        ref: y,
        role: "tablist",
        "aria-orientation": e.vertical ? "vertical" : "horizontal",
        "aria-label": e.ariaLabel,
        class: c([
          "relative flex-shrink-0",
          p.value,
          k.value
        ])
      }, [
        m("div", {
          class: c([
            "flex",
            e.vertical ? "flex-col space-y-1" : e.scrollable ? "flex-row whitespace-nowrap" : "flex-row flex-wrap",
            w.value
          ])
        }, [
          (n(!0), o(oe, null, ue(r.value, (V, M) => (n(), o("button", {
            id: `tab-${i.value}-${M}`,
            key: M,
            role: "tab",
            type: "button",
            "aria-selected": h.value === M,
            "aria-controls": `panel-${i.value}-${M}`,
            tabindex: h.value === M ? 0 : -1,
            disabled: V.disabled || e.disabled,
            class: c([
              "relative inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
              "disabled:pointer-events-none disabled:opacity-50",
              R.value,
              Y(M)
            ]),
            onClick: (F) => ee(M),
            onKeydown: (F) => D(F, M)
          }, [
            V.icon ? (n(), Q(Ne(V.icon), {
              key: 0,
              class: c(L.value)
            }, null, 8, ["class"])) : v("", !0),
            m("span", null, T(V.label), 1),
            V.badge ? (n(), o("span", {
              key: 1,
              class: c([
                "inline-flex items-center justify-center rounded-full text-xs font-medium",
                O.value,
                ae(V)
              ])
            }, T(V.badge), 3)) : v("", !0),
            e.closable && !V.disabled ? (n(), o("button", {
              key: 2,
              type: "button",
              "aria-label": `Close ${V.label}`,
              class: "ml-1 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
              onClick: _((F) => se(M), ["stop"])
            }, [...B[2] || (B[2] = [
              m("svg", {
                class: "h-3.5 w-3.5",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [
                m("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M6 18L18 6M6 6l12 12"
                })
              ], -1)
            ])], 8, So)) : v("", !0)
          ], 42, ko))), 128))
        ], 2),
        !e.vertical && e.scrollable && e.showScrollButtons && (I.value || z.value) ? (n(), o("div", Co, [
          I.value ? (n(), o("button", {
            key: 0,
            type: "button",
            class: "inline-flex items-center justify-center rounded-md h-7 w-7 ui-text-secondary hover:ui-text-primary hover:bg-color-3 transition-colors",
            onClick: B[0] || (B[0] = (V) => N(-1))
          }, [...B[3] || (B[3] = [
            m("svg", {
              class: "h-4 w-4",
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24"
            }, [
              m("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "2",
                d: "M15 19l-7-7 7-7"
              })
            ], -1)
          ])])) : v("", !0),
          z.value ? (n(), o("button", {
            key: 1,
            type: "button",
            class: "inline-flex items-center justify-center rounded-md h-7 w-7 ui-text-secondary hover:ui-text-primary hover:bg-color-3 transition-colors",
            onClick: B[1] || (B[1] = (V) => N(1))
          }, [...B[4] || (B[4] = [
            m("svg", {
              class: "h-4 w-4",
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24"
            }, [
              m("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "2",
                d: "M9 5l7 7-7 7"
              })
            ], -1)
          ])])) : v("", !0)
        ])) : v("", !0)
      ], 10, wo),
      m("div", {
        class: c(C.value)
      }, [
        (n(!0), o(oe, null, ue(r.value, (V, M) => (n(), o(oe, { key: M }, [
          !e.lazy || h.value === M ? Ve((n(), o("div", {
            key: 0,
            id: `panel-${i.value}-${M}`,
            role: "tabpanel",
            "aria-labelledby": `tab-${i.value}-${M}`,
            tabindex: 0,
            class: c(["focus-visible:outline-none", j.value])
          }, [
            A($.$slots, `content-${M}`, { tab: V }, () => [
              fe(T(V.content), 1)
            ])
          ], 10, $o)), [
            [je, h.value === M]
          ]) : v("", !0)
        ], 64))), 128))
      ], 2)
    ], 10, xo));
  }
}, Bo = ["title"], Io = {
  key: 0,
  class: "w-5 h-5 transition-transform duration-300 ease-in-out hover:rotate-15",
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, Vo = {
  key: 1,
  class: "w-5 h-5 transition-transform duration-300 ease-in-out hover:rotate-15",
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, To = { class: "sr-only" }, Mo = /* @__PURE__ */ ke({
  __name: "ThemeToggle",
  setup(e) {
    const a = P(!1);
    Te(() => {
      const r = localStorage.getItem("theme");
      r ? a.value = r === "dark" : a.value = window.matchMedia("(prefers-color-scheme: dark)").matches, t();
    }), ge(a, () => {
      t(), localStorage.setItem("theme", a.value ? "dark" : "light");
    });
    const t = () => {
      a.value ? document.documentElement.classList.add("dark") : document.documentElement.classList.remove("dark");
    }, l = () => {
      a.value = !a.value;
    };
    return (r, i) => (n(), o("button", {
      onClick: l,
      class: "flex items-center justify-center w-10 h-10 p-2 bg-transparent rounded-full cursor-pointer transition-all duration-300 ease-in-out text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:scale-105 focus:outline-none",
      title: a.value ? "Switch to light mode" : "Switch to dark mode"
    }, [
      a.value ? (n(), o("svg", Io, [...i[0] || (i[0] = [
        Nt('<circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2" data-v-8069750e></circle><path d="m12 2 0 2" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path><path d="m12 20 0 2" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path><path d="m4.93 4.93 1.41 1.41" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path><path d="m17.66 17.66 1.41 1.41" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path><path d="m2 12 2 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path><path d="m20 12 2 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path><path d="m6.34 17.66-1.41 1.41" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path><path d="m19.07 4.93-1.41 1.41" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path>', 9)
      ])])) : (n(), o("svg", Vo, [...i[1] || (i[1] = [
        m("path", {
          d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z",
          stroke: "currentColor",
          "stroke-width": "2",
          fill: "currentColor"
        }, null, -1)
      ])])),
      m("span", To, T(a.value ? "Switch to light mode" : "Switch to dark mode"), 1)
    ], 8, Bo));
  }
}), Ao = /* @__PURE__ */ ie(Mo, [["__scopeId", "data-v-8069750e"]]), Po = {
  __name: "Toolbar",
  props: {
    title: { type: String },
    bg: { type: String, default: "ui-bg-color" },
    border: { type: String, default: "border border-solid ui-border-color" },
    rounded: { type: String, default: "none" },
    padding: { type: String, default: "p-4" },
    margin: { type: String, default: "m-0" },
    width: { type: String, default: "w-full" },
    height: { type: String, default: "h-auto" },
    elevation: { type: String, default: "shadow-lg" },
    titleClass: { type: String }
  },
  setup(e) {
    return (a, t) => (n(), o("div", {
      class: c(["flex items-center justify-between gap-4", e.bg, e.border, G(xe)[e.rounded], e.padding, e.margin, e.width, e.height, e.elevation])
    }, [
      A(a.$slots, "title", {}, () => [
        e.title ? (n(), o("h1", {
          key: 0,
          class: c([a.textClass ?? "text-2xl font-semibold md:text-nowrap md:whitespace-nowrap"])
        }, T(e.title), 3)) : v("", !0)
      ]),
      A(a.$slots, "default")
    ], 2));
  }
}, Oo = { class: "relative w-full overflow-auto rounded-lg border border-color-3" }, Eo = /* @__PURE__ */ ke({
  inheritAttrs: !1,
  __name: "Table",
  props: {
    class: {}
  },
  setup(e) {
    return (a, t) => (n(), o("div", Oo, [
      m("table", be({ class: "w-full caption-bottom text-sm" }, a.$attrs), [
        A(a.$slots, "default")
      ], 16)
    ]));
  }
}), Do = /* @__PURE__ */ ke({
  inheritAttrs: !1,
  __name: "TableHead",
  setup(e) {
    return (a, t) => (n(), o("thead", be({ class: "bg-color-1 [&_tr]:border-b [&_tr]:border-color-3" }, a.$attrs), [
      A(a.$slots, "default")
    ], 16));
  }
}), Lo = /* @__PURE__ */ ke({
  inheritAttrs: !1,
  __name: "TableBody",
  setup(e) {
    return (a, t) => (n(), o("tbody", be({ class: "[&_tr:last-child]:border-0 divide-y divide-color-3" }, a.$attrs), [
      A(a.$slots, "default")
    ], 16));
  }
}), jo = ["data-state"], No = /* @__PURE__ */ ke({
  inheritAttrs: !1,
  __name: "TableRow",
  props: {
    selected: { type: Boolean }
  },
  setup(e) {
    return (a, t) => (n(), o("tr", be({
      class: ["border-b border-color-3 transition-colors", [
        e.selected ? "bg-color-2" : "hover:bg-color-1/60"
      ]],
      "data-state": e.selected ? "selected" : void 0
    }, a.$attrs), [
      A(a.$slots, "default")
    ], 16, jo));
  }
}), Ro = { class: "inline-flex items-center gap-1" }, Uo = {
  key: 0,
  class: "ms-1 flex flex-col opacity-40 group-hover:opacity-100 transition-opacity"
}, Ho = {
  key: 0,
  class: "w-3 h-3 opacity-100 text-primary",
  fill: "currentColor",
  viewBox: "0 0 20 20"
}, Wo = {
  key: 1,
  class: "w-3 h-3 opacity-100 text-primary",
  fill: "currentColor",
  viewBox: "0 0 20 20"
}, Fo = {
  key: 2,
  class: "w-3 h-3",
  fill: "currentColor",
  viewBox: "0 0 20 20"
}, qo = /* @__PURE__ */ ke({
  inheritAttrs: !1,
  __name: "Th",
  props: {
    sortable: { type: Boolean },
    sortDirection: {},
    align: {}
  },
  emits: ["sort"],
  setup(e, { emit: a }) {
    const t = e, l = a, r = s(() => ({
      start: "text-start",
      end: "text-end",
      left: "text-left",
      center: "text-center",
      right: "text-right"
    })[t.align ?? "start"]);
    return (i, h) => (n(), o("th", be({
      class: ["h-11 px-4 align-middle text-xs font-semibold uppercase tracking-wider ui-text-secondary whitespace-nowrap", [
        r.value,
        e.sortable ? "cursor-pointer select-none hover:text-foreground group" : ""
      ]]
    }, i.$attrs, {
      onClick: h[0] || (h[0] = (y) => e.sortable ? l("sort") : void 0)
    }), [
      m("div", Ro, [
        A(i.$slots, "default"),
        e.sortable ? (n(), o("span", Uo, [
          e.sortDirection === "asc" ? (n(), o("svg", Ho, [...h[1] || (h[1] = [
            m("path", {
              "fill-rule": "evenodd",
              d: "M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z",
              "clip-rule": "evenodd"
            }, null, -1)
          ])])) : e.sortDirection === "desc" ? (n(), o("svg", Wo, [...h[2] || (h[2] = [
            m("path", {
              "fill-rule": "evenodd",
              d: "M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z",
              "clip-rule": "evenodd"
            }, null, -1)
          ])])) : (n(), o("svg", Fo, [...h[3] || (h[3] = [
            m("path", { d: "M5 10a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z" }, null, -1),
            m("path", {
              "fill-rule": "evenodd",
              d: "M10 3a1 1 0 01.707.293l3 3a1 1 0 01-1.414 1.414L10 5.414 7.707 7.707a1 1 0 01-1.414-1.414l3-3A1 1 0 0110 3zm-3.707 9.293a1 1 0 011.414 0L10 14.586l2.293-2.293a1 1 0 011.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z",
              "clip-rule": "evenodd"
            }, null, -1)
          ])]))
        ])) : v("", !0)
      ])
    ], 16));
  }
}), Ko = /* @__PURE__ */ ke({
  inheritAttrs: !1,
  __name: "Td",
  props: {
    align: {},
    muted: { type: Boolean },
    mono: { type: Boolean }
  },
  setup(e) {
    const a = e, t = s(() => ({
      start: "text-start",
      end: "text-end",
      left: "text-left",
      center: "text-center",
      right: "text-right"
    })[a.align ?? "start"]);
    return (l, r) => (n(), o("td", be({
      class: ["px-4 py-3 align-middle", [
        t.value,
        e.muted ? "ui-text-secondary text-xs" : "",
        e.mono ? "font-mono text-xs" : ""
      ]]
    }, l.$attrs), [
      A(l.$slots, "default")
    ], 16));
  }
}), Go = ["colspan"], Yo = { class: "flex flex-col items-center gap-2 ui-text-secondary" }, Xo = {
  key: 0,
  class: "w-8 h-8 opacity-40",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "1.5",
  viewBox: "0 0 24 24"
}, Jo = { class: "text-sm" }, Qo = /* @__PURE__ */ ke({
  __name: "TableEmpty",
  props: {
    colspan: {},
    message: {},
    icon: {}
  },
  setup(e) {
    return (a, t) => (n(), o("tr", null, [
      m("td", {
        colspan: e.colspan ?? 99,
        class: "px-4 py-12 text-center"
      }, [
        m("div", Yo, [
          a.$slots.icon ? v("", !0) : (n(), o("svg", Xo, [...t[0] || (t[0] = [
            m("path", {
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              d: "M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-7.5A1.125 1.125 0 0112 18.375m9.75-12.75c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125m19.5 0v1.5c0 .621-.504 1.125-1.125 1.125M2.25 5.625v1.5c0 .621.504 1.125 1.125 1.125m0 0h17.25m-17.25 0h7.5c.621 0 1.125.504 1.125 1.125M3.375 8.25c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m17.25-3.75h-7.5c-.621 0-1.125.504-1.125 1.125m8.625-1.125c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-1.5-3.75c-.621 0-1.125.504-1.125 1.125"
            }, null, -1)
          ])])),
          A(a.$slots, "icon"),
          m("span", Jo, T(e.message ?? "No results found."), 1),
          A(a.$slots, "default")
        ])
      ], 8, Go)
    ]));
  }
}), Zo = /* @__PURE__ */ ke({
  __name: "TableSkeleton",
  props: {
    cols: {},
    rows: {}
  },
  setup(e) {
    return (a, t) => (n(!0), o(oe, null, ue(e.rows ?? 5, (l) => (n(), o("tr", {
      key: l,
      class: "border-b border-color-3 animate-pulse"
    }, [
      (n(!0), o(oe, null, ue(e.cols ?? 4, (r) => (n(), o("td", {
        key: r,
        class: "px-4 py-3"
      }, [
        m("div", {
          class: "h-4 rounded bg-color-2",
          style: le({ width: `${55 + Math.floor((l * 7 + r * 3) % 5 * 10)}%` })
        }, null, 4)
      ]))), 128))
    ]))), 128));
  }
}), _o = {
  key: 0,
  class: "text-red-500"
}, es = { class: "flex items-center w-full gap-2 min-w-0" }, ts = {
  key: 0,
  class: "flex-shrink-0"
}, ls = { class: "flex-1 w-full min-w-0" }, rs = { class: "flex items-center gap-2 flex-shrink-0" }, ns = {
  key: 1,
  class: ""
}, as = {
  key: 0,
  class: /* @__PURE__ */ c(["mt-1 text-xs", "text-start", "ui-text-secondary"])
}, Le = {
  __name: "Base",
  props: {
    modelValue: [String, Number, Boolean, Object, Array, null],
    label: { type: [Object, String], default: "" },
    items: { type: Array, default: () => [] },
    itemText: { type: String, default: "text" },
    itemValue: { type: String, default: "value" },
    disabled: { type: Boolean, default: !1 },
    required: { type: Boolean, default: !1 },
    readonly: { type: Boolean, default: !1 },
    clearable: { type: Boolean, default: !0 },
    error: { type: Boolean, default: !1 },
    errorMessage: { type: [String, Array], default: "" },
    errorMessages: { type: Array, default: () => [] },
    rules: { type: Array, default: () => [] },
    messages: { type: [String, Array], default: "" },
    hint: { type: String, default: "" },
    persistentHint: { type: Boolean, default: !1 },
    hideDetails: { type: Boolean, default: !1 },
    isOpen: { type: Boolean, default: !1 },
    prepend: { type: String, default: "" },
    append: { type: String, default: "" },
    size: { type: String, default: () => we("Base", "size") },
    id: { type: String, default: "" },
    width: { type: String, default: "w-full" },
    border: { type: String, default: "border-color-2" },
    textColor: { type: String, default: "ui-text-secondary " },
    margin: { type: String, default: "" },
    bg: { type: String, default: "bg-color-1" },
    hover: { type: String, default: "hover:border-color-3" },
    focus: { type: String, default: "focus:border-color-4" },
    rounded: { type: String, default: () => we("Base", "rounded") },
    multiple: { type: Boolean, default: !1 },
    searchable: { type: Boolean, default: !1 },
    bgColorVariant: { type: String, default: "" },
    borderColorVariant: { type: String, default: "" },
    textColorVariant: { type: String, default: "" },
    iconColor: { type: String, default: "currentcolor" },
    labelTextSize: { type: String, default: "text-base" },
    iconType: { type: String, default: "outline" },
    labelTextColor: { type: String, default: "ui-text-secondary" },
    height: { type: String, default: "" },
    focused: { type: Boolean, default: void 0 }
    // External focus control
  },
  emits: ["update:modelValue", "focus", "blur", "change", "click:prepend", "click:append", "click:clear"],
  setup(e, { emit: a }) {
    const t = lt(), l = a, r = e, i = Oe("formContext", null), y = Rt()?.uid, I = P(!1), z = P(!1), f = P([]), p = P(!1), d = s(() => r.focused !== void 0 ? r.focused : I.value), u = s(() => {
      if (r.error === !0 || r.errorMessages && Array.isArray(r.errorMessages) && r.errorMessages.length > 0) return !0;
      if (r.errorMessage && r.errorMessage !== "") {
        if (Array.isArray(r.errorMessage))
          return r.errorMessage.length > 0;
        if (typeof r.errorMessage == "string")
          return r.errorMessage.trim() !== "";
      }
      return !!(p.value && f.value && f.value.length > 0);
    }), g = s(() => r.required ? !0 : Array.isArray(r.rules) && r.rules.includes(dt.required)), b = s(() => r.modelValue === null || r.modelValue === void 0 || r.modelValue === "" ? !1 : Array.isArray(r.modelValue) ? r.modelValue.length > 0 : (typeof r.modelValue == "boolean", !0)), k = s(() => {
      const S = [];
      return r.errorMessages && Array.isArray(r.errorMessages) && r.errorMessages.length > 0 && S.push(...r.errorMessages), r.errorMessage && (Array.isArray(r.errorMessage) && r.errorMessage.length > 0 ? S.push(...r.errorMessage) : typeof r.errorMessage == "string" && r.errorMessage.trim() !== "" && S.push(r.errorMessage)), p.value && f.value && f.value.length > 0 && S.push(...f.value), S;
    });
    function w() {
      if (f.value = [], !r.rules || r.rules.length === 0) return !0;
      for (const S of r.rules) {
        const x = S(r.modelValue);
        x !== !0 && f.value.push(x);
      }
      return f.value.length === 0;
    }
    const C = s(() => {
      const S = tt(r.label);
      return typeof S == "object" && S !== null && "label" in S ? S : null;
    }), R = s(() => {
      const S = {
        disabled: r.disabled,
        readonly: r.readonly,
        value: r.modelValue,
        required: g.value,
        "aria-invalid": u.value
      };
      return r.id && (S.id = r.id), S;
    }), L = {
      input: (S) => D(S.target ? S.target.value : S),
      focus: ee,
      blur: se,
      change: (S) => l("change", S.target ? S.target.value : S)
    }, O = s(() => d.value || b.value || r.isOpen ? "-top-[1px]" : "top-[48%]"), Y = s(() => {
      let S = "", x = "";
      return r.size === "xs" ? (x = "text-xs", S = r.prepend || t.prepend ? "inset-4" : "inset-3") : r.size === "sm" ? (x = "text-sm", S = r.prepend || t.prepend ? "inset-8" : "inset-3") : r.size === "md" ? (x = "text-md", S = r.prepend || t.prepend ? "inset-10" : "inset-3") : r.size === "lg" ? (x = "text-lg", S = r.prepend || t.prepend ? "inset-12" : "inset-3") : r.size === "xl" ? (x = "text-lg", S = r.prepend || t.prepend ? "inset-14" : "inset-3") : (x = "text-sm", S = r.prepend || t.prepend ? "inset-8" : "inset-3"), (d.value || b.value || r.isOpen) && (S = "start-8", x = "text-xs"), S + " " + x;
    }), ae = s(() => {
      const S = ["absolute flex gap-1 px-2 items-center transition-all pointer-events-none h-[1px]", Y.value, O.value];
      return d.value || b.value || r.isOpen ? S.push("bg-inherit") : S.push("bg-transparent"), u.value ? S.push("text-error") : d.value ? S.push("border-input-focus-border") : S.push("text-input-text"), S;
    }), j = s(() => {
      if (r.hideDetails) return [];
      if (u.value) return k.value;
      if (r.messages) {
        if (Array.isArray(r.messages))
          return r.messages.filter((S) => S && S.trim && S.trim() !== "");
        if (typeof r.messages == "string" && r.messages.trim() !== "")
          return [r.messages];
      }
      return r.hint && r.hint.trim() !== "" && (r.persistentHint || d.value) ? [r.hint] : [];
    });
    function ee(S) {
      I.value = !0, l("focus", S);
    }
    function se(S) {
      if (I.value = !1, p.value = !0, i?.validateOn?.value) {
        const x = i.validateOn.value;
        if (x === "blur" || Array.isArray(x) && x.includes("blur")) {
          const $ = w();
          i.validate && i.validate(y, $, f.value);
        }
      } else
        w();
      l("blur", S);
    }
    function D(S) {
      l("update:modelValue", S);
    }
    function N() {
      f.value = [], z.value = !1, p.value = !1;
    }
    const W = () => {
      const S = r.multiple ? [] : "";
      l("update:modelValue", S), l("change", S), l("click:clear");
    };
    return Te(() => {
      i && i.register(y, {
        validate: () => {
          const S = w(), x = S ? [] : f.value;
          return i.validate && i.validate(y, S, x), S;
        },
        reset: () => {
          l("update:modelValue", r.multiple ? [] : ""), N();
        },
        resetValidation: () => {
          f.value = [], z.value = !1;
        }
      });
    }), ge(
      () => r.isOpen,
      (S, x) => {
        if (x === !0 && S === !1) {
          p.value = !0;
          const U = w();
          i?.validate && i.validate(y, U, f.value);
        }
      }
    ), ze(() => {
      i && i.unregister(y);
    }), (S, x) => {
      const U = ye("Icon");
      return n(), o("div", {
        class: c([e.margin, e.width, "group/select overflow-visible "])
      }, [
        m("div", {
          class: c([
            "relative border focus:outline-none transition cursor-pointer flex items-center justify-between gap-2 ",
            e.width,
            r.height || G(Gt)[e.size],
            G(mt)[e.size],
            u.value ? "border-red-500" : ` ${e.border}`,
            e.disabled ? "bg-color-2 cursor-not-allowed" : `${e.bg} ${e.hover} ${e.focus}`,
            e.isOpen && !u.value ? "border-color-4" : "",
            !e.isOpen && !u.value ? "border-color-2" : "",
            e.rounded ? G(xe)[e.rounded] : "",
            e.textColor
          ])
        }, [
          e.label ? (n(), o("div", {
            key: 0,
            class: c(ae.value),
            "aria-hidden": "true"
          }, [
            fe(T(C.value ? C.value.label : e.label) + " ", 1),
            g.value ? (n(), o("span", _o, "*")) : v("", !0)
          ], 2)) : v("", !0),
          m("div", es, [
            S.$slots.prepend || e.prepend ? (n(), o("div", ts, [
              A(S.$slots, "prepend", {}, () => [
                q(U, {
                  size: G(Pe)[e.size],
                  name: e.prepend,
                  type: e.iconType == "outline" ? "outline" : "solid",
                  color: e.iconColor
                }, null, 8, ["size", "name", "type", "color"])
              ])
            ])) : v("", !0),
            m("div", ls, [
              A(S.$slots, "control", {
                attrs: R.value,
                events: L
              })
            ])
          ]),
          m("div", rs, [
            e.clearable && b.value && !e.disabled ? (n(), o("button", {
              key: 0,
              class: "hover:text-input-focus-border text-input-text flex items-center invisible group-hover/select:visible transition-all cursor-pointer",
              title: "Clear selection",
              type: "button",
              onClick: _(W, ["stop"])
            }, [...x[0] || (x[0] = [
              m("svg", {
                xmlns: "http://www.w3.org/2000/svg",
                fill: "none",
                viewBox: "0 0 24 24",
                "stroke-width": "1.5",
                stroke: "currentColor",
                class: "size-4"
              }, [
                m("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  d: "M6 18 18 6M6 6l12 12"
                })
              ], -1)
            ])])) : v("", !0),
            S.$slots.append || e.append ? (n(), o("div", ns, [
              A(S.$slots, "append", {}, () => [
                q(U, {
                  size: G(Pe)[e.size],
                  name: e.append,
                  type: e.iconType == "outline" ? "outline" : "solid",
                  color: e.iconColor
                }, null, 8, ["size", "name", "type", "color"])
              ])
            ])) : v("", !0)
          ])
        ], 2),
        j.value.length ? (n(), o("div", as, [
          (n(!0), o(oe, null, ue(j.value, ($, B) => (n(), o("div", {
            key: B,
            class: c(u.value ? "text-red-500" : "")
          }, T(G(tt)($)), 3))), 128))
        ])) : v("", !0)
      ], 2);
    };
  }
}, os = {
  key: 0,
  class: "flex flex-col"
}, ss = {
  key: 0,
  class: "text-red-500 ms-0.5"
}, is = {
  key: 0,
  class: "mt-1 text-sm text-red-500"
}, ds = {
  key: 1,
  class: "mt-1 text-sm ui-text-secondary"
}, us = {
  __name: "Checkbox",
  props: {
    modelValue: {
      type: [Boolean, Array, String, Number],
      default: !1
    },
    value: {
      type: [String, Number, Boolean, Object],
      default: !0
    },
    trueValue: {
      type: [String, Number, Boolean],
      default: !0
    },
    falseValue: {
      type: [String, Number, Boolean],
      default: !1
    },
    label: {
      type: String,
      default: ""
    },
    description: {
      type: String,
      default: ""
    },
    labelPosition: {
      type: String,
      default: "right",
      // 'left' | 'right'
      validator: (e) => ["left", "right"].includes(e)
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    required: {
      type: Boolean,
      default: !1
    },
    indeterminate: {
      type: Boolean,
      default: !1
    },
    error: {
      type: [String, Boolean],
      default: !1
    },
    hint: {
      type: String,
      default: ""
    },
    size: {
      type: String,
      default: "md",
      validator: (e) => ["xs", "sm", "md", "lg", "xl"].includes(e)
    },
    rounded: {
      type: String,
      default: "md",
      validator: (e) => ["none", "sm", "md", "lg", "full"].includes(e)
    },
    color: {
      type: String,
      default: "primary"
      // 'primary' | 'success' | 'warning' | 'danger' | 'info'
    },
    margin: {
      type: String,
      default: ""
    }
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: a }) {
    const t = e, l = a, r = s(() => Array.isArray(t.modelValue) ? t.modelValue.includes(t.value) : t.modelValue === t.trueValue), i = () => {
      if (t.disabled) return;
      let u;
      if (Array.isArray(t.modelValue)) {
        u = [...t.modelValue];
        const g = u.indexOf(t.value);
        g === -1 ? u.push(t.value) : u.splice(g, 1);
      } else
        u = t.modelValue === t.trueValue ? t.falseValue : t.trueValue;
      l("update:modelValue", u), l("change", u);
    }, h = s(() => {
      const u = {
        xs: "w-3.5 h-3.5",
        sm: "w-4 h-4",
        md: "w-5 h-5",
        lg: "w-6 h-6",
        xl: "w-7 h-7"
      };
      return u[t.size] || u.md;
    }), y = s(() => {
      const u = {
        xs: "w-2.5 h-2.5",
        sm: "w-3 h-3",
        md: "w-3.5 h-3.5",
        lg: "w-4 h-4",
        xl: "w-5 h-5"
      };
      return u[t.size] || u.md;
    }), I = s(() => {
      const u = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg"
      };
      return u[t.size] || u.md;
    }), z = s(() => {
      const u = {
        xs: "text-xs",
        sm: "text-xs",
        md: "text-xs",
        lg: "text-sm",
        xl: "text-base"
      };
      return u[t.size] || u.md;
    }), f = s(() => {
      const u = {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded",
        lg: "rounded-lg",
        full: "rounded-full"
      };
      return u[t.rounded] || u.md;
    }), p = s(() => {
      const u = {
        primary: {
          checked: "bg-primary border-primary",
          unchecked: "cb-unchecked hover:border-primary"
        },
        success: {
          checked: "bg-green-500 border-green-500",
          unchecked: "cb-unchecked hover:border-green-500"
        },
        warning: {
          checked: "bg-yellow-500 border-yellow-500",
          unchecked: "cb-unchecked hover:border-yellow-500"
        },
        danger: {
          checked: "bg-red-500 border-red-500",
          unchecked: "cb-unchecked hover:border-red-500"
        },
        info: {
          checked: "bg-blue-500 border-blue-500",
          unchecked: "cb-unchecked hover:border-blue-500"
        }
      };
      return u[t.color] || u.primary;
    }), d = s(() => t.error ? r.value || t.indeterminate ? "bg-red-500 border-red-500" : "border-red-500 hover:border-red-600" : r.value || t.indeterminate ? p.value.checked : t.disabled ? "border-color-3 bg-color-2" : p.value.unchecked);
    return (u, g) => (n(), o("div", {
      class: c(["relative", e.margin])
    }, [
      m("label", {
        class: c([
          "inline-flex items-start gap-3 cursor-pointer select-none",
          e.disabled ? "opacity-50 cursor-not-allowed" : "",
          e.labelPosition === "left" ? "flex-row-reverse" : ""
        ]),
        onClick: _(i, ["prevent"])
      }, [
        m("div", {
          class: c([
            "flex-shrink-0 flex items-center justify-center border-2 transition-all duration-200",
            h.value,
            f.value,
            d.value,
            e.disabled ? "cursor-not-allowed" : "cursor-pointer"
          ])
        }, [
          q(he, { name: "scale" }, {
            default: Z(() => [
              r.value && !e.indeterminate ? (n(), o("svg", {
                key: 0,
                class: c(["text-white", y.value]),
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [...g[0] || (g[0] = [
                m("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "3",
                  d: "M5 13l4 4L19 7"
                }, null, -1)
              ])], 2)) : v("", !0)
            ]),
            _: 1
          }),
          q(he, { name: "scale" }, {
            default: Z(() => [
              e.indeterminate ? (n(), o("svg", {
                key: 0,
                class: c(["text-white", y.value]),
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [...g[1] || (g[1] = [
                m("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "3",
                  d: "M5 12h14"
                }, null, -1)
              ])], 2)) : v("", !0)
            ]),
            _: 1
          })
        ], 2),
        e.label || e.description || u.$slots.default ? (n(), o("div", os, [
          e.label || u.$slots.default ? (n(), o("span", {
            key: 0,
            class: c([
              "ui-text-color leading-tight",
              I.value
            ])
          }, [
            A(u.$slots, "default", {}, () => [
              fe(T(e.label), 1)
            ], !0),
            e.required ? (n(), o("span", ss, "*")) : v("", !0)
          ], 2)) : v("", !0),
          e.description ? (n(), o("span", {
            key: 1,
            class: c([
              "ui-text-secondary mt-0.5",
              z.value
            ])
          }, T(e.description), 3)) : v("", !0)
        ])) : v("", !0)
      ], 2),
      e.error ? (n(), o("p", is, T(typeof e.error == "string" ? e.error : ""), 1)) : v("", !0),
      e.hint && !e.error ? (n(), o("p", ds, T(e.hint), 1)) : v("", !0)
    ], 2));
  }
}, Vt = /* @__PURE__ */ ie(us, [["__scopeId", "data-v-744adbdb"]]), cs = ["tabindex", "onKeydown"], fs = {
  key: 0,
  class: "flex items-center"
}, ms = ["src", "alt"], gs = { class: "flex items-center gap-1 min-w-0" }, ys = {
  key: 1,
  class: "flex items-center"
}, vs = ["disabled", "onKeydown"], ps = {
  __name: "Chip",
  props: {
    // Content
    label: {
      type: String,
      default: ""
    },
    // Behavior
    clickable: {
      type: Boolean,
      default: !1
    },
    closable: {
      type: Boolean,
      default: !1
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    // Styling
    variant: {
      type: String,
      default: "default",
      validator: (e) => ["default", "outlined", "filled", "tonal"].includes(e)
    },
    color: {
      type: String,
      default: "primary"
    },
    size: {
      type: String,
      default: "default"
    },
    rounded: {
      type: String,
      default: "full"
    },
    // Icons and avatars
    prependIcon: {
      type: [String, Object],
      default: null
    },
    appendIcon: {
      type: [String, Object],
      default: null
    },
    avatar: {
      type: String,
      default: null
    },
    avatarAlt: {
      type: String,
      default: "Avatar"
    },
    // Custom classes
    chipClass: {
      type: String,
      default: ""
    },
    textClass: {
      type: String,
      default: ""
    },
    // Color customization
    bgColor: {
      type: String,
      default: ""
    },
    textColor: {
      type: String,
      default: ""
    },
    borderColor: {
      type: String,
      default: ""
    }
  },
  emits: ["click", "close"],
  setup(e, { emit: a }) {
    const t = e, l = a, r = s(() => {
      const g = {
        small: "px-2 py-1 text-xs min-h-6",
        default: "px-3 py-1.5 text-sm min-h-8",
        large: "px-4 py-2 text-base min-h-10"
      };
      return g[t.size] ? g[t.size] : t.size || g.default;
    }), i = s(() => t.rounded === "none" ? "rounded-none" : t.rounded === "sm" ? "rounded-sm" : t.rounded === "md" ? "rounded-md" : t.rounded === "lg" ? "rounded-lg" : t.rounded === "xl" ? "rounded-xl" : "rounded-full"), h = s(() => {
      if (t.bgColor || t.textColor || t.borderColor) {
        const k = t.bgColor || "bg-gray-100", w = t.textColor || "text-gray-800", C = t.borderColor ? `border ${t.borderColor}` : "";
        return t.variant === "outlined" ? `bg-transparent ${w} border ${C || "border-gray-300"}` : `${k} ${w} ${C}`;
      }
      const g = {
        primary: {
          default: "bg-primary/10 text-primary hover:bg-primary/20",
          outlined: "bg-transparent text-primary border border-primary/30 hover:bg-primary/50",
          filled: "bg-primary text-white hover:bg-primary/80",
          tonal: "bg-primary/10 text-primary hover:bg-primary/20"
        },
        secondary: {
          default: "bg-gray-100 text-gray-800 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600",
          outlined: "bg-transparent text-gray-500 border border-gray-300 hover:bg-gray-50 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-800",
          filled: "bg-gray-600 text-white hover:bg-gray-700",
          tonal: "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700/50 dark:text-gray-300 dark:hover:bg-gray-700"
        },
        success: {
          default: "bg-green-100 text-green-800 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-400 dark:hover:bg-green-900/50",
          outlined: "bg-transparent text-green-600 border border-green-300 hover:bg-green-50 dark:text-green-400 dark:border-green-700 dark:hover:bg-green-900/20",
          filled: "bg-green-600 text-white hover:bg-green-700",
          tonal: "bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-400 dark:hover:bg-green-900/50"
        },
        warning: {
          default: "bg-yellow-100 text-yellow-800 hover:bg-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:hover:bg-yellow-900/50",
          outlined: "bg-transparent text-yellow-600 border border-yellow-300 hover:bg-yellow-50 dark:text-yellow-400 dark:border-yellow-700 dark:hover:bg-yellow-900/20",
          filled: "bg-yellow-600 text-white hover:bg-yellow-700",
          tonal: "bg-yellow-100 text-yellow-700 hover:bg-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:hover:bg-yellow-900/50"
        },
        error: {
          default: "bg-red-100 text-red-800 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50",
          outlined: "bg-transparent text-red-600 border border-red-300 hover:bg-red-50 dark:text-red-400 dark:border-red-700 dark:hover:bg-red-900/20",
          filled: "bg-red-600 text-white hover:bg-red-700",
          tonal: "bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 dark:hover:bg-red-900/50"
        },
        info: {
          default: "bg-cyan-100 text-cyan-800 hover:bg-cyan-200 dark:bg-cyan-900/30 dark:text-cyan-400 dark:hover:bg-cyan-900/50",
          outlined: "bg-transparent text-cyan-600 border border-cyan-300 hover:bg-cyan-50 dark:text-cyan-400 dark:border-cyan-700 dark:hover:bg-cyan-900/20",
          filled: "bg-cyan-600 text-white hover:bg-cyan-700",
          tonal: "bg-cyan-100 text-cyan-700 hover:bg-cyan-200 dark:bg-cyan-900/30 dark:text-cyan-400 dark:hover:bg-cyan-900/50"
        },
        gray: {
          default: "bg-neutral-100 text-neutral-600 hover:bg-neutral-200 dark:bg-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-600",
          outlined: "bg-transparent text-neutral-600 border border-neutral-300 hover:bg-neutral-50 dark:text-neutral-400 dark:border-neutral-600 dark:hover:bg-neutral-800",
          filled: "bg-neutral-600 text-white hover:bg-neutral-700",
          tonal: "bg-neutral-100 text-neutral-600 hover:bg-neutral-200 dark:bg-neutral-700/50 dark:text-neutral-300 dark:hover:bg-neutral-700"
        }
      }, b = g[t.color];
      return b && b[t.variant] ? b[t.variant] : t.color ? t.color : g.primary.default;
    }), y = s(() => {
      const g = "font-medium";
      return t.textClass ? `${g} ${t.textClass}` : g;
    }), I = s(() => {
      const g = {
        small: "w-3 h-3",
        default: "w-4 h-4",
        large: "w-5 h-5"
      };
      return g[t.size] || g.default;
    }), z = s(() => {
      const g = {
        small: "w-4 h-4",
        default: "w-5 h-5",
        large: "w-6 h-6"
      };
      return `${g[t.size] || g.default} rounded-full object-cover`;
    }), f = s(() => {
      const g = {
        small: "w-4 h-4",
        default: "w-5 h-5",
        large: "w-6 h-6"
      };
      return g[t.size] || g.default;
    }), p = s(() => {
      const g = {
        small: "w-2.5 h-2.5",
        default: "w-3 h-3",
        large: "w-3.5 h-3.5"
      };
      return g[t.size] || g.default;
    }), d = () => {
      !t.disabled && t.clickable && l("click");
    }, u = () => {
      t.disabled || l("close");
    };
    return (g, b) => (n(), o("div", {
      class: c([
        "inline-flex items-center gap-2 transition-all duration-200 ease-in-out select-none",
        r.value,
        h.value,
        i.value,
        {
          "cursor-pointer hover:shadow-md": e.clickable,
          "opacity-60": e.disabled,
          "cursor-not-allowed": e.disabled
        },
        e.chipClass
      ]),
      tabindex: e.clickable && !e.disabled ? 0 : -1,
      onClick: d,
      onKeydown: [
        pe(d, ["enter"]),
        pe(_(d, ["prevent"]), ["space"])
      ]
    }, [
      g.$slots.prepend || e.avatar || e.prependIcon ? (n(), o("div", fs, [
        A(g.$slots, "prepend", {}, () => [
          e.avatar ? (n(), o("img", {
            key: 0,
            src: e.avatar,
            alt: e.avatarAlt,
            class: c(z.value)
          }, null, 10, ms)) : e.prependIcon ? (n(), Q(Ne(e.prependIcon), {
            key: 1,
            class: c(I.value)
          }, null, 8, ["class"])) : (n(), o("svg", {
            key: 2,
            class: c(I.value),
            fill: "none",
            stroke: "currentColor",
            viewBox: "0 0 24 24"
          }, [...b[0] || (b[0] = [
            m("circle", {
              cx: "12",
              cy: "12",
              r: "10"
            }, null, -1),
            m("path", { d: "M12 6v6l4 2" }, null, -1)
          ])], 2))
        ], !0)
      ])) : v("", !0),
      m("div", gs, [
        m("span", {
          class: c(["truncate", y.value])
        }, [
          A(g.$slots, "default", {}, () => [
            fe(T(e.label), 1)
          ], !0)
        ], 2)
      ]),
      g.$slots.append || e.appendIcon || e.closable ? (n(), o("div", ys, [
        A(g.$slots, "append", {}, () => [
          e.closable ? (n(), o("button", {
            key: 0,
            type: "button",
            class: c([
              "inline-flex items-center justify-center rounded-full transition-colors duration-200 hover:bg-black/10 focus:outline-none focus:ring-2 focus:ring-offset-1",
              f.value
            ]),
            disabled: e.disabled,
            onClick: _(u, ["stop"]),
            onKeydown: [
              pe(_(u, ["stop"]), ["enter"]),
              pe(_(u, ["stop", "prevent"]), ["space"])
            ]
          }, [
            (n(), o("svg", {
              class: c(p.value),
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24"
            }, [...b[1] || (b[1] = [
              m("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "2",
                d: "M6 18L18 6M6 6l12 12"
              }, null, -1)
            ])], 2))
          ], 42, vs)) : e.appendIcon ? (n(), Q(Ne(e.appendIcon), {
            key: 1,
            class: c(I.value)
          }, null, 8, ["class"])) : v("", !0)
        ], !0)
      ])) : v("", !0)
    ], 42, cs));
  }
}, Tt = /* @__PURE__ */ ie(ps, [["__scopeId", "data-v-87c674ac"]]), hs = ["aria-label"], bs = {
  __name: "ChipGroup",
  props: {
    // Data
    chips: {
      type: Array,
      default: () => []
    },
    // Default properties for all chips
    variant: {
      type: String,
      default: "default"
    },
    color: {
      type: String,
      default: "primary"
    },
    size: {
      type: String,
      default: "default"
    },
    rounded: {
      type: String,
      default: "full"
    },
    // Default behavior
    clickable: {
      type: Boolean,
      default: !1
    },
    closable: {
      type: Boolean,
      default: !1
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    // Layout
    gap: {
      type: String,
      default: "md"
    },
    justify: {
      type: String,
      default: "start"
    },
    // Custom classes
    containerClass: {
      type: String,
      default: ""
    },
    chipClass: {
      type: String,
      default: ""
    },
    textClass: {
      type: String,
      default: ""
    },
    // Default color customization
    bgColor: {
      type: String,
      default: ""
    },
    textColor: {
      type: String,
      default: ""
    },
    borderColor: {
      type: String,
      default: ""
    },
    // Accessibility
    ariaLabel: {
      type: String,
      default: "Chip group"
    },
    // Key field for tracking chips
    itemKey: {
      type: String,
      default: "id"
    },
    itemText: {
      type: String,
      default: "text"
    },
    groupName: {
      type: String,
      default: ""
    }
  },
  emits: ["chip-click", "chip-close", "update:chips"],
  setup(e, { emit: a }) {
    const t = e, l = a, r = s(() => {
      const f = {
        none: "gap-0",
        sm: "gap-1",
        md: "gap-2",
        lg: "gap-3",
        xl: "gap-4"
      };
      return f[t.gap] || f.md;
    }), i = s(() => {
      const f = {
        start: "justify-start",
        center: "justify-center",
        end: "justify-end",
        between: "justify-between",
        around: "justify-around",
        evenly: "justify-evenly"
      };
      return f[t.justify] || f.start;
    }), h = (f, p) => typeof f == "object" && f[t.itemKey] ? f[t.itemKey] : typeof f == "object" && f.id ? f.id : p, y = (f) => typeof f == "string" ? f : typeof f == "object" ? f[t.itemText] || f.text || f.label || f.name || "" : String(f), I = (f, p) => {
      l("chip-click", { groupName: t.groupName, chip: f, index: p });
    }, z = (f, p) => {
      const d = [...t.chips];
      d.splice(p, 1), l("chip-close", { chip: f, index: p }), l("update:chips", d);
    };
    return (f, p) => (n(), o("div", {
      class: c([
        "flex flex-wrap",
        r.value,
        i.value,
        e.containerClass
      ]),
      role: "group",
      "aria-label": e.ariaLabel
    }, [
      (n(!0), o(oe, null, ue(e.chips, (d, u) => (n(), Q(G(Tt), {
        key: h(d, u),
        label: y(d),
        variant: d.variant || e.variant,
        color: d.color || e.color,
        size: d.size || e.size,
        rounded: d.rounded || e.rounded,
        clickable: d.clickable !== void 0 ? d.clickable : e.clickable,
        closable: d.closable !== void 0 ? d.closable : e.closable,
        disabled: d.disabled || e.disabled,
        avatar: d.avatar,
        "avatar-alt": d.avatarAlt,
        "prepend-icon": d.prependIcon,
        "append-icon": d.appendIcon,
        "chip-class": d.chipClass || e.chipClass,
        "text-class": d.textClass || e.textClass,
        "bg-color": d.bgColor || e.bgColor,
        "text-color": d.textColor || e.textColor,
        "border-color": d.borderColor || e.borderColor,
        onClick: (g) => I(d, u),
        onClose: (g) => z(d, u)
      }, We({ _: 2 }, [
        f.$slots.chip ? {
          name: "default",
          fn: Z((g) => [
            A(f.$slots, "chip", be({ ref_for: !0 }, { ...g, chip: d, index: u }), void 0, !0)
          ]),
          key: "0"
        } : void 0,
        f.$slots.prepend ? {
          name: "prepend",
          fn: Z((g) => [
            A(f.$slots, "prepend", be({ ref_for: !0 }, { ...g, chip: d, index: u }), void 0, !0)
          ]),
          key: "1"
        } : void 0,
        f.$slots.append ? {
          name: "append",
          fn: Z((g) => [
            A(f.$slots, "append", be({ ref_for: !0 }, { ...g, chip: d, index: u }), void 0, !0)
          ]),
          key: "2"
        } : void 0
      ]), 1032, ["label", "variant", "color", "size", "rounded", "clickable", "closable", "disabled", "avatar", "avatar-alt", "prepend-icon", "append-icon", "chip-class", "text-class", "bg-color", "text-color", "border-color", "onClick", "onClose"]))), 128))
    ], 10, hs));
  }
}, Mt = /* @__PURE__ */ ie(bs, [["__scopeId", "data-v-045fbbbb"]]), xs = {
  class: /* @__PURE__ */ c(["flex-1", "flex", "items-center", "gap-2", "justify-between", "w-full", "h-full"])
}, ws = ["placeholder", "disabled", "readonly", "onBlur"], ks = {
  __name: "DatePicker",
  props: {
    modelValue: {
      type: [String, Date, Number, Array],
      default: null
    },
    label: { type: [Object, String], default: "" },
    placeholder: { type: String, default: "" },
    prepend: { type: String, default: "" },
    append: { type: String, default: "" },
    disabled: { type: Boolean, default: !1 },
    // Singular form. Must be declared or it never reaches Base: the forwarding
    // below (and v-bind="$props") only sees declared props.
    errorMessage: { type: [String, Array], default: "" },
    errorMessages: { type: Array, default: () => [] },
    rounded: { type: String, default: () => we("DatePicker", "rounded") },
    size: { type: String },
    border: { type: String },
    textColor: { type: String },
    menuClass: { type: String, default: "" },
    menuStyle: { type: Object, default: () => ({}) },
    bg: { type: String },
    readonly: { type: Boolean, default: !1 },
    required: { type: Boolean, default: !1 },
    width: { type: String, default: "" },
    hint: { type: String, default: "" },
    rules: { type: Array, default: () => [] },
    format: { type: String, default: "dd/MM/yyyy" },
    range: { type: Boolean, default: !1 },
    autoApply: { type: Boolean, default: !0 },
    multiCalendars: { type: Number },
    // What this field collects. A day with no time is the default, so
    // `type="date"` is only ever a statement of intent. Pass
    // 'datetime' (or 'datetime-local') to add the time panel, keep the time
    // in the model and show it in the field.
    type: { type: String, default: "" },
    // `default: undefined`, not `true`, on purpose. An absent Boolean prop
    // is otherwise indistinguishable from one passed as false, and telling
    // those apart is exactly what lets `type` act as the fallback. Vue
    // skips its absent-Boolean-to-false cast when a default is declared, so
    // this really does arrive as undefined.
    //
    // Read it through showTimePicker, never directly — the default moved
    // there. Passing it explicitly still wins over `type`.
    //
    // Turning this on also changes what the field emits: see toModel.
    enableTimePicker: { type: Boolean, default: void 0 },
    // With autoApply on, the picker commits on every change — the date
    // click, and then each hour and minute. The panel closes on each
    // commit, which makes a time impossible to finish choosing. Set this
    // false for date+time fields: the value still updates live, and the
    // panel stays open until the user clicks away.
    closeOnSelect: { type: Boolean, default: !0 },
    weekPicker: { type: Boolean, default: !1 },
    monthPicker: { type: Boolean, default: !1 },
    yearPicker: { type: Boolean, default: !1 },
    minDate: { type: Date, default: null },
    maxDate: { type: Date, default: null },
    disabledDates: { default: void 0 },
    multiDates: { type: Boolean, default: !1 },
    textInput: { type: Boolean, default: !0 },
    margin: { type: String, default: "" }
  },
  emits: ["update:modelValue", "change", "clear", "open", "close"],
  setup(e, { expose: a, emit: t }) {
    const l = t, r = e;
    Oe("formContext", null);
    const i = s(() => r.enableTimePicker !== void 0 ? r.enableTimePicker : r.type === "datetime" || r.type === "datetime-local"), h = /^\d{4}-\d{2}-\d{2}$/, y = (B) => {
      if (B instanceof Date) return isNaN(B.getTime()) ? null : B;
      if (B == null || B === "") return null;
      if (typeof B == "string" && h.test(B)) {
        const [M, F, ce] = B.split("-").map(Number);
        return new Date(M, F - 1, ce);
      }
      const V = new Date(B);
      return isNaN(V.getTime()) ? null : V;
    }, I = (B) => {
      const V = y(B);
      if (!V) return null;
      const M = (F) => String(F).padStart(2, "0");
      return `${V.getFullYear()}-${M(V.getMonth() + 1)}-${M(V.getDate())}`;
    }, z = (B) => i.value ? B : I(B), f = s(() => {
      const B = ["modelValue", "label", "placeholder", "prepend", "append", "disabled", "readonly", "required", "clearable", "errorMessages", "rounded", "size", "border", "textColor", "bg", "width", "hint", "rules", "error", "errorMessage", "messages", "hideDetails", "id", "height", "margin", "hover", "focus", "bgColorVariant", "borderColorVariant", "textColorVariant", "labelTextSize", "iconType", "labelTextColor"], V = {};
      return B.forEach((M) => {
        M in r && (V[M] = r[M]);
      }), V;
    }), p = P(!1), d = P(r.modelValue), u = P(""), g = P(null), b = P(null), k = P(null), w = P(!1), C = P(!1), R = P({ position: "fixed", zIndex: 9999 }), L = () => {
      if (!b.value) return;
      const B = b.value.getBoundingClientRect();
      R.value = {
        position: "fixed",
        top: `${B.bottom + 4}px`,
        left: `${B.left}px`,
        zIndex: 9999
      };
    }, O = () => {
      p.value || (L(), p.value = !0, l("open"));
    }, Y = (B, V) => {
      if (!B) return "";
      const M = y(B);
      if (!M) return "";
      const F = M.getFullYear(), ce = String(M.getMonth() + 1).padStart(2, "0"), ve = String(M.getDate()).padStart(2, "0"), Ce = String(M.getHours()).padStart(2, "0"), me = String(M.getMinutes()).padStart(2, "0");
      String(M.getSeconds()).padStart(2, "0");
      let Ie = V.replace("yyyy", F).replace("MM", ce).replace("dd", ve);
      return i.value && (Ie += ` ${Ce}:${me}`), Ie;
    }, ae = (B, V) => {
      if (!B) return null;
      const M = B.split(" "), F = M[0], ce = M[1];
      let ve = null;
      const Ce = V.includes("/") ? "/" : V.includes("-") ? "-" : "/", me = F.split(Ce);
      if (V.startsWith("dd") ? me.length >= 3 && (ve = new Date(me[2], me[1] - 1, me[0])) : V.startsWith("MM") ? me.length >= 3 && (ve = new Date(me[2], me[0] - 1, me[1])) : V.startsWith("yyyy") && me.length >= 3 && (ve = new Date(me[0], me[1] - 1, me[2])), ve && ce && i.value) {
        const Ie = ce.split(":");
        Ie.length >= 2 && (ve.setHours(parseInt(Ie[0], 10) || 0), ve.setMinutes(parseInt(Ie[1], 10) || 0), Ie.length === 3 && ve.setSeconds(parseInt(Ie[2], 10) || 0));
      }
      return ve;
    }, j = s(() => {
      if (!r.modelValue) return "";
      if (r.range) {
        if (!Array.isArray(r.modelValue)) return "";
        const [B, V] = r.modelValue;
        return !B || !V ? "" : `${Y(B, r.format)} - ${Y(V, r.format)}`;
      }
      return Y(r.modelValue, r.format);
    });
    ge(() => r.modelValue, (B) => {
      d.value = Array.isArray(B) ? B.map(y) : y(B), u.value = j.value;
    }, { immediate: !0 }), ge(d, (B) => {
      B && y(B) && !w.value && Me(() => {
        u.value = Y(B, r.format);
      });
    });
    const ee = (B) => {
    }, se = (B) => {
      w.value = !0, u.value = B.target.value;
      const V = r.format.includes("/") ? "/" : r.format.includes("-") ? "-" : "/", M = u.value.split(" ")[0].split(V);
      if (M.length === 3 && M.every((F) => F.length > 0)) {
        let F;
        if (r.format.startsWith("dd") || r.format.startsWith("MM") ? F = M[2] : r.format.startsWith("yyyy") && (F = M[0]), F && F.length === 4) {
          const ce = ae(u.value, r.format);
          ce && !isNaN(ce.getTime()) && (d.value = new Date(ce.getTime()));
        }
      }
    }, D = () => {
      C.value = !0, O();
    }, N = () => {
      C.value = !1;
      const B = w.value;
      if (w.value = !1, !B) {
        u.value = j.value;
        return;
      }
      if (!u.value) {
        $();
        return;
      }
      const V = ae(u.value, r.format);
      V && !isNaN(V.getTime()) ? (u.value = Y(V, r.format), l("update:modelValue", z(V)), l("change", z(V)), d.value = V) : u.value = j.value;
    }, W = (B) => {
      d.value = B;
      const V = r.range && Array.isArray(B) ? B.map(z) : z(B);
      l("update:modelValue", V), l("change", V), r.range ? Array.isArray(B) && B[0] && B[1] && (u.value = `${Y(B[0], r.format)} - ${Y(B[1], r.format)}`, r.closeOnSelect && S()) : (u.value = Y(B, r.format), r.closeOnSelect && S());
    }, S = () => {
      p.value && (p.value = !1, l("close"));
    }, x = (B) => {
      const V = k.value;
      return !V || !B ? !1 : typeof B.composedPath == "function" ? B.composedPath().includes(V) : B.target instanceof Node && V.contains(B.target);
    }, U = (B) => {
      x(B) || S();
    }, $ = () => {
      d.value = null, u.value = "", w.value = !1, l("update:modelValue", null), l("change", null), l("clear");
    };
    return a({
      close: S,
      open: O,
      clear: $
    }), (B, V) => Ve((n(), o("div", {
      ref_key: "containerRef",
      ref: b,
      class: c(["relative", e.width, e.margin])
    }, [
      q(G(Le), be(f.value, {
        "model-value": j.value,
        "onUpdate:modelValue": ee,
        "onClick:clear": $,
        label: e.label,
        prepend: e.prepend || "calendar",
        append: e.append,
        isOpen: p.value,
        size: e.size,
        disabled: e.disabled,
        readonly: !1,
        required: e.required,
        bg: e.bg,
        border: e.border,
        "text-color": e.textColor,
        rounded: e.rounded,
        width: e.width,
        hint: e.hint,
        "icon-color": "text-ui-text-secondary",
        "persistent-hint": !!e.hint,
        rules: e.rules,
        clearable: !0
      }), {
        control: Z(({ attrs: M, events: F }) => [
          m("div", xs, [
            Ve(m("input", {
              ref_key: "inputRef",
              ref: g,
              "onUpdate:modelValue": V[0] || (V[0] = (ce) => u.value = ce),
              type: "text",
              placeholder: C.value ? e.placeholder : "",
              disabled: e.disabled,
              readonly: e.range,
              class: c([
                "w-full bg-transparent outline-none border-none",
                "placeholder:text-gray-400",
                "focus:outline-none",
                "cursor-text"
              ]),
              onClick: V[1] || (V[1] = _(() => {
              }, ["stop"])),
              onInput: se,
              onFocus: D,
              onBlur: (ce) => {
                N(), F.blur(ce);
              }
            }, null, 40, ws), [
              [ct, u.value]
            ])
          ])
        ]),
        prepend: Z(() => [...V[3] || (V[3] = [])]),
        _: 1
      }, 16, ["model-value", "label", "prepend", "append", "isOpen", "size", "disabled", "required", "bg", "border", "text-color", "rounded", "width", "hint", "persistent-hint", "rules"]),
      (n(), Q(He, { to: "body" }, [
        q(he, { name: "fade" }, {
          default: Z(() => [
            p.value ? (n(), o("div", {
              key: 0,
              ref_key: "panelRef",
              ref: k,
              class: c([
                "w-fit",
                e.menuClass
              ]),
              style: le({ ...R.value, ...e.menuStyle })
            }, [
              q(G(Ut), {
                modelValue: d.value,
                "onUpdate:modelValue": [
                  V[2] || (V[2] = (M) => d.value = M),
                  W
                ],
                inline: "",
                placeholder: e.placeholder,
                range: e.range,
                "auto-apply": e.range ? !1 : e.autoApply,
                "multi-calendars": e.multiCalendars,
                "enable-time-picker": i.value,
                format: e.format,
                "week-picker": e.weekPicker,
                "month-picker": e.monthPicker,
                "year-picker": e.yearPicker,
                "min-date": e.minDate,
                "max-date": e.maxDate,
                "disabled-dates": e.disabledDates,
                "multi-dates": e.multiDates,
                "text-input": e.textInput
              }, null, 8, ["modelValue", "placeholder", "range", "auto-apply", "multi-calendars", "enable-time-picker", "format", "week-picker", "month-picker", "year-picker", "min-date", "max-date", "disabled-dates", "multi-dates", "text-input"])
            ], 6)) : v("", !0)
          ]),
          _: 1
        })
      ]))
    ], 2)), [
      [G(St), U]
    ]);
  }
}, wt = /* @__PURE__ */ ie(ks, [["__scopeId", "data-v-537c8219"]]), Ss = ["aria-disabled", "onKeydown"], Cs = ["id", "accept", "multiple", "disabled", "readonly", "required"], $s = { class: "w-full flex items-center gap-2 sm:gap-3 flex-wrap" }, zs = { class: "" }, Bs = { class: "text-xs text-input-text mt-1 hidden sm:block" }, Is = {
  key: 0,
  class: "mt-2 space-y-2"
}, Vs = {
  key: 0,
  class: "w-10 h-10 overflow-hidden rounded-md border border-color-2 flex-shrink-0"
}, Ts = ["src"], Ms = { class: "min-w-0" }, As = { class: "text-sm text-input-text truncate" }, Ps = { class: "text-xs text-input-text opacity-80" }, Os = ["onClick"], Es = {
  __name: "FileUpload",
  props: {
    modelValue: { type: Array, default: () => [] },
    label: { type: [String, Object] },
    hint: { type: String, default: "" },
    disabled: { type: Boolean, default: !1 },
    readonly: { type: Boolean, default: !1 },
    required: { type: Boolean, default: !1 },
    // Singular form. Must be declared or it never reaches Base: the forwarding
    // below (and v-bind="$props") only sees declared props.
    errorMessage: { type: [String, Array], default: "" },
    errorMessages: { type: Array, default: () => [] },
    prepend: { type: String, default: "" },
    append: { type: String, default: "" },
    size: { type: String },
    rounded: { type: String },
    border: { type: String, default: "border-color-2" },
    textColor: { type: String, default: "ui-text-secondary" },
    bg: { type: String, default: "bg-color-1" },
    width: { type: String, default: "w-full" },
    multiple: { type: Boolean, default: !0 },
    accept: { type: String, default: "" },
    maxSizeMB: { type: Number, default: 2 },
    showPreview: { type: Boolean, default: !0 }
  },
  emits: ["update:modelValue", "change", "error", "select", "drop", "remove"],
  setup(e, { emit: a }) {
    const t = e, l = a, r = P(null), i = P(!0), h = P(""), y = P([]), I = P([]), z = s(() => {
      const D = Array.isArray(t.errorMessages) ? t.errorMessages : [], N = Array.isArray(I.value) ? I.value : [];
      return [...D, ...N];
    });
    ge(
      () => t.modelValue,
      (D) => {
        y.value = f(D);
      },
      { immediate: !0 }
    );
    function f(D) {
      return (Array.isArray(D) ? D : []).map((W) => ({ file: W.file ?? W, preview: W.preview ?? null, _id: p() }));
    }
    function p() {
      return Math.random().toString(36).slice(2);
    }
    const d = s(() => [
      "w-full h-full flex items-center justify-between",
      "gap-2 sm:gap-3 px-2 sm:px-3",
      "cursor-pointer select-none transition",
      "bg-input-background"
    ]), u = s(() => {
      const D = t.accept && t.accept.length ? t.accept : "any file";
      return `${t.multiple ? "Upload multiple " : "Upload "}(${D}) • Max ${t.maxSizeMB}MB each`;
    });
    function g() {
      t.disabled || t.readonly || r.value?.click();
    }
    function b(D) {
      if (!D.target.files) return;
      const N = Array.from(D.target.files);
      L(N), D.target.value = "";
    }
    function k() {
      t.disabled || (i.value = !0);
    }
    function w() {
      t.disabled || (i.value = !0);
    }
    function C() {
      i.value = !1;
    }
    function R(D) {
      if (i.value = !1, t.disabled) return;
      const N = D.dataTransfer, W = N ? Array.from(N.files || []) : [];
      l("drop", W), L(W);
    }
    function L(D) {
      I.value = [];
      const N = [], W = t.maxSizeMB * 1024 * 1024, S = j(t.accept);
      for (const $ of D) {
        if ($.size > W) {
          I.value.push(`${$.name} exceeds ${t.maxSizeMB}MB`), l("error", { type: "size", file: $ });
          continue;
        }
        if (S.size && !ee($, S)) {
          I.value.push(`${$.name} type not allowed`), l("error", { type: "type", file: $ });
          continue;
        }
        N.push($);
      }
      if (!N.length) return;
      const x = N.map(($) => ({ file: $, preview: O($), _id: p() })), U = t.multiple ? y.value.concat(x) : x.slice(0, 1);
      y.value = U, l("select", N), l("update:modelValue", U.map(($) => ({ file: $.file, preview: $.preview }))), l("change", U.map(($) => $.file));
    }
    function O(D) {
      if (!Y(D)) return null;
      try {
        return URL.createObjectURL(D);
      } catch {
        return null;
      }
    }
    function Y(D) {
      return /^image\//.test(D.type);
    }
    function ae(D) {
      const N = y.value.splice(D, 1);
      l("remove", N[0]?.file), l("update:modelValue", y.value.map((W) => ({ file: W.file, preview: W.preview }))), l("change", y.value.map((W) => W.file));
    }
    function j(D) {
      const N = /* @__PURE__ */ new Set();
      return D && D.split(",").map((W) => W.trim()).filter(Boolean).forEach((W) => N.add(W.toLowerCase())), N;
    }
    function ee(D, N) {
      if (!N || !N.size) return !0;
      const W = D.type.toLowerCase(), S = D.name.toLowerCase().split(".").pop();
      for (const x of N)
        if (x.includes("/")) {
          const [U, $] = x.split("/"), [B, V] = W.split("/");
          if ($ === "*") {
            if (U === B) return !0;
          } else if (x === W)
            return !0;
        } else if (x.startsWith(".") && S && x.slice(1) === S)
          return !0;
      return !1;
    }
    function se(D) {
      if (D < 1024) return `${D} B`;
      const N = D / 1024;
      return N < 1024 ? `${N.toFixed(1)} KB` : `${(N / 1024).toFixed(2)} MB`;
    }
    return (D, N) => {
      const W = ye("Icon"), S = ye("Button");
      return n(), o("div", {
        class: c([h.value, e.width])
      }, [
        q(G(Le), be(D.$props, {
          "persistent-hint": !!e.hint,
          error: z.value.length > 0,
          "is-open": i.value,
          clearable: !1
        }), {
          control: Z(({ attrs: x }) => [
            m("div", {
              class: c(d.value),
              "aria-disabled": e.disabled,
              role: "button",
              tabindex: "0",
              onClick: g,
              onKeydown: [
                pe(_(g, ["prevent"]), ["enter"]),
                pe(_(g, ["prevent"]), ["space"])
              ],
              onDragenter: _(k, ["prevent"]),
              onDragover: _(w, ["prevent"]),
              onDragleave: _(C, ["prevent"]),
              onDrop: _(R, ["prevent"])
            }, [
              m("input", {
                id: x.id,
                ref_key: "inputRef",
                ref: r,
                type: "file",
                accept: e.accept,
                multiple: e.multiple,
                class: "hidden",
                disabled: e.disabled,
                readonly: x.readonly,
                required: x.required,
                onChange: b
              }, null, 40, Cs),
              m("div", $s, [
                q(W, {
                  name: "arrow-up-tray",
                  size: "16"
                }),
                m("div", zs, [
                  N[0] || (N[0] = m("div", { class: "text-sm text-input-text truncate" }, [
                    m("span", { class: "font-medium" }, "Click to upload"),
                    fe(" or drag and drop ")
                  ], -1)),
                  m("div", Bs, T(u.value), 1)
                ])
              ]),
              q(S, {
                type: "button",
                size: "xs",
                disabled: e.disabled,
                rounded: e.rounded,
                class: "px-3 py-1.5 text-sm text-primaryText"
              }, {
                default: Z(() => [...N[1] || (N[1] = [
                  fe(" Browse ", -1)
                ])]),
                _: 1
              }, 8, ["disabled", "rounded"])
            ], 42, Ss)
          ]),
          _: 1
        }, 16, ["persistent-hint", "error", "is-open"]),
        y.value.length ? (n(), o("div", Is, [
          (n(!0), o(oe, null, ue(y.value, (x, U) => (n(), o("div", {
            key: x._id,
            class: c(["flex items-center gap-3 p-2 border bg-color-1 ", e.border, e.rounded ? G(xe)[e.rounded] : "rounded-md"])
          }, [
            e.showPreview && Y(x.file) ? (n(), o("div", Vs, [
              m("img", {
                src: x.preview,
                alt: "preview",
                class: "w-full h-full object-cover",
                loading: "lazy"
              }, null, 8, Ts)
            ])) : v("", !0),
            m("div", Ms, [
              m("div", As, T(x.file.name), 1),
              m("div", Ps, T(se(x.file.size)), 1)
            ]),
            m("button", {
              type: "button",
              class: "text-input-text hover:text-input-focus",
              onClick: ($) => ae(U)
            }, [...N[2] || (N[2] = [
              m("svg", {
                xmlns: "http://www.w3.org/2000/svg",
                fill: "none",
                viewBox: "0 0 24 24",
                "stroke-width": "1.5",
                stroke: "currentColor",
                class: "size-5"
              }, [
                m("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  d: "M6 18 18 6M6 6l12 12"
                })
              ], -1)
            ])], 8, Os)
          ], 2))), 128))
        ])) : v("", !0)
      ], 2);
    };
  }
}, Ds = ["disabled"], Ls = ["disabled"], js = { class: "flex items-center w-full h-full" }, Ns = {
  key: 0,
  class: "flex flex-col border-r border-color-3 h-full"
}, Rs = ["disabled"], Us = ["disabled"], Hs = ["value", "placeholder", "disabled", "readonly", "onBlur", "onFocus"], Ws = {
  key: 3,
  class: "flex flex-col border-l border-color-3 h-full"
}, Fs = ["disabled"], qs = ["disabled"], Ks = {
  __name: "InputNumber",
  props: {
    modelValue: {
      type: [Number, String, null],
      default: null
    },
    label: { type: [Object, String], default: "" },
    placeholder: { type: String, default: "" },
    prepend: { type: String, default: "" },
    append: { type: String, default: "" },
    disabled: { type: Boolean, default: !1 },
    readonly: { type: Boolean, default: !1 },
    required: { type: Boolean, default: !1 },
    clearable: { type: Boolean, default: !1 },
    // Singular form. Must be declared or it never reaches Base: the forwarding
    // below (and v-bind="$props") only sees declared props.
    errorMessage: { type: [String, Array], default: "" },
    errorMessages: { type: Array, default: () => [] },
    rounded: { type: String, default: () => we("InputNumber", "rounded") },
    size: { type: String, default: () => we("InputNumber", "size") },
    border: { type: String },
    textColor: { type: String },
    bg: { type: String },
    width: { type: String, default: "" },
    hint: { type: String, default: "" },
    rules: { type: Array, default: () => [] },
    // Number-specific props
    min: { type: Number, default: -1 / 0 },
    max: { type: Number, default: 1 / 0 },
    step: { type: Number, default: 1 },
    precision: { type: Number, default: void 0 },
    showControls: { type: Boolean, default: !0 },
    controlsPosition: {
      type: String,
      default: "sides",
      // 'sides', 'stacked-left', 'stacked-right'
      validator: (e) => ["sides", "stacked-left", "stacked-right"].includes(e)
    },
    prefix: { type: String, default: "" },
    suffix: { type: String, default: "" },
    thousandSeparator: { type: [Boolean, String], default: !1 },
    decimalSeparator: { type: String, default: "." },
    allowNegative: { type: Boolean, default: !0 },
    align: {
      type: String,
      default: "start",
      validator: (e) => ["start", "end", "left", "center", "right"].includes(e)
    },
    mouseWheel: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "change", "blur", "focus"],
  setup(e, { expose: a, emit: t }) {
    const l = t, r = e, i = s(() => {
      const x = ["modelValue", "label", "placeholder", "prepend", "append", "disabled", "readonly", "required", "clearable", "errorMessages", "rounded", "size", "border", "textColor", "bg", "width", "hint", "rules", "error", "errorMessage", "messages", "hideDetails", "id", "height", "margin", "hover", "focus", "bgColorVariant", "borderColorVariant", "textColorVariant", "labelTextSize", "iconType", "labelTextColor"], U = {};
      return x.forEach(($) => {
        $ in r && (U[$] = r[$]);
      }), U;
    }), h = P(null), y = P(!1), I = P(null), z = P(null), f = s(() => {
      if (r.modelValue === null || r.modelValue === "" || r.modelValue === void 0)
        return null;
      const x = parseFloat(r.modelValue);
      return isNaN(x) ? null : x;
    }), p = s(() => f.value !== null && f.value <= r.min), d = s(() => f.value !== null && f.value >= r.max), u = s(() => ({
      start: "text-start",
      end: "text-end",
      left: "text-left",
      center: "text-center",
      right: "text-right"
    })[r.align] || "text-start"), g = s(() => {
      const x = {
        xs: { button: "w-6 h-6", icon: "12", stackedButton: "px-1.5", stackedIcon: "10", affix: "text-xs px-1" },
        sm: { button: "w-7 h-7", icon: "14", stackedButton: "px-2", stackedIcon: "12", affix: "text-sm px-1.5" },
        md: { button: "w-8 h-8", icon: "16", stackedButton: "px-2.5", stackedIcon: "14", affix: "text-sm px-2" },
        lg: { button: "w-9 h-9", icon: "18", stackedButton: "px-3", stackedIcon: "16", affix: "text-base px-2" },
        xl: { button: "w-10 h-10", icon: "20", stackedButton: "px-3.5", stackedIcon: "18", affix: "text-lg px-2.5" }
      };
      return x[r.size] || x.md;
    }), b = s(() => {
      if (f.value === null) return "";
      let x = f.value;
      if (r.precision !== void 0 ? x = x.toFixed(r.precision) : x = String(x), r.thousandSeparator) {
        const U = r.thousandSeparator === !0 ? "," : r.thousandSeparator, $ = x.split(".");
        $[0] = $[0].replace(/\B(?=(\d{3})+(?!\d))/g, U), x = $.join(r.decimalSeparator);
      } else r.decimalSeparator !== "." && (x = x.replace(".", r.decimalSeparator));
      return x;
    }), k = s(() => r.label && (!y.value || b.value) ? "" : r.placeholder), w = (x) => {
      if (x === "" || x === null || x === void 0) return null;
      let U = String(x);
      if (r.thousandSeparator) {
        const B = r.thousandSeparator === !0 ? "," : r.thousandSeparator;
        U = U.split(B).join("");
      }
      r.decimalSeparator !== "." && (U = U.replace(r.decimalSeparator, "."));
      const $ = parseFloat(U);
      return isNaN($) ? null : $;
    }, C = (x) => x === null ? null : Math.min(Math.max(x, r.min), r.max), R = (x) => x === null || r.precision === void 0 ? x : parseFloat(x.toFixed(r.precision)), L = (x) => {
      if (x === "-" || x === r.decimalSeparator || x === "-" + r.decimalSeparator)
        return;
      const U = w(x);
      y.value || ee(U);
    }, O = (x) => {
      y.value = !1;
      const U = x.target.value;
      let $ = w(U);
      $ !== null && ($ = C($), $ = R($)), l("update:modelValue", $), l("blur", x), l("change", $);
    }, Y = (x) => {
      y.value = !0, l("focus", x);
    }, ae = (x) => {
      if (r.disabled || r.readonly) return;
      x.key === "ArrowUp" ? (x.preventDefault(), se()) : x.key === "ArrowDown" ? (x.preventDefault(), D()) : x.key === "Enter" && O(x);
      const U = ["Backspace", "Delete", "Tab", "Escape", "Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"], $ = /^[0-9]$/.test(x.key), B = x.key === r.decimalSeparator || x.key === ".", V = x.key === "-" && r.allowNegative, M = x.ctrlKey || x.metaKey;
      !U.includes(x.key) && !$ && !B && !V && !M && x.preventDefault();
    }, j = (x) => {
      !r.mouseWheel || r.disabled || r.readonly || !y.value || (x.preventDefault(), x.deltaY < 0 ? se() : D());
    }, ee = (x) => {
      x !== null && (x = C(x), x = R(x)), l("update:modelValue", x), l("change", x);
    }, se = () => {
      if (r.disabled || r.readonly || d.value) return;
      let x = (f.value ?? 0) + r.step;
      x = C(x), x = R(x), l("update:modelValue", x), l("change", x);
    }, D = () => {
      if (r.disabled || r.readonly || p.value) return;
      let x = (f.value ?? 0) - r.step;
      x = C(x), x = R(x), l("update:modelValue", x), l("change", x);
    }, N = (x) => {
      r.disabled || r.readonly || (z.value = setTimeout(() => {
        I.value = setInterval(() => {
          x === "increment" ? se() : D();
        }, 75);
      }, 400));
    }, W = () => {
      z.value && (clearTimeout(z.value), z.value = null), I.value && (clearInterval(I.value), I.value = null);
    }, S = () => {
      l("update:modelValue", null), l("change", null);
    };
    return a({
      focus: () => h.value?.focus(),
      blur: () => h.value?.blur(),
      select: () => h.value?.select(),
      increment: se,
      decrement: D
    }), (x, U) => {
      const $ = ye("Icon");
      return n(), Q(G(Le), be(i.value, {
        "model-value": b.value,
        "onUpdate:modelValue": L,
        "onClick:clear": S,
        readonly: e.readonly,
        disabled: e.disabled,
        clearable: e.clearable,
        focused: y.value
      }), We({
        control: Z(({ attrs: B, events: V }) => [
          m("div", js, [
            e.showControls && e.controlsPosition === "stacked-left" ? (n(), o("div", Ns, [
              m("button", {
                type: "button",
                disabled: e.disabled || d.value,
                class: c([
                  "flex-1 flex items-center justify-center transition-colors",
                  "hover:bg-color-3 border-b border-color-3",
                  g.value.stackedButton,
                  e.disabled || d.value ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                ]),
                onClick: se,
                onMousedown: U[4] || (U[4] = (M) => N("increment")),
                onMouseup: W,
                onMouseleave: W
              }, [
                q($, {
                  name: "chevron-up",
                  size: g.value.stackedIcon
                }, null, 8, ["size"])
              ], 42, Rs),
              m("button", {
                type: "button",
                disabled: e.disabled || p.value,
                class: c([
                  "flex-1 flex items-center justify-center transition-colors",
                  "hover:bg-color-3",
                  g.value.stackedButton,
                  e.disabled || p.value ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                ]),
                onClick: D,
                onMousedown: U[5] || (U[5] = (M) => N("decrement")),
                onMouseup: W,
                onMouseleave: W
              }, [
                q($, {
                  name: "chevron-down",
                  size: g.value.stackedIcon
                }, null, 8, ["size"])
              ], 42, Us)
            ])) : v("", !0),
            e.prefix ? (n(), o("span", {
              key: 1,
              class: c(["ui-text-secondary select-none", g.value.affix])
            }, T(e.prefix), 3)) : v("", !0),
            m("input", {
              ref_key: "inputRef",
              ref: h,
              value: b.value,
              type: "text",
              inputmode: "decimal",
              placeholder: k.value,
              disabled: e.disabled,
              readonly: e.readonly,
              class: c([
                "flex-1 w-full bg-transparent outline-none border-none",
                "placeholder:text-gray-400",
                u.value,
                e.disabled ? "cursor-not-allowed" : "",
                e.readonly ? "cursor-default" : ""
              ]),
              onInput: U[6] || (U[6] = (M) => L(M.target.value)),
              onBlur: (M) => {
                O(M), V.blur?.(M);
              },
              onFocus: (M) => {
                Y(M), V.focus?.(M);
              },
              onKeydown: ae,
              onWheel: j
            }, null, 42, Hs),
            e.suffix ? (n(), o("span", {
              key: 2,
              class: c(["ui-text-secondary select-none", g.value.affix])
            }, T(e.suffix), 3)) : v("", !0),
            e.showControls && e.controlsPosition === "stacked-right" ? (n(), o("div", Ws, [
              m("button", {
                type: "button",
                disabled: e.disabled || d.value,
                class: c([
                  "flex-1 flex items-center justify-center transition-colors",
                  "hover:bg-color-3 border-b border-color-3",
                  g.value.stackedButton,
                  e.disabled || d.value ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                ]),
                onClick: se,
                onMousedown: U[7] || (U[7] = (M) => N("increment")),
                onMouseup: W,
                onMouseleave: W
              }, [
                q($, {
                  name: "chevron-up",
                  size: g.value.stackedIcon
                }, null, 8, ["size"])
              ], 42, Fs),
              m("button", {
                type: "button",
                disabled: e.disabled || p.value,
                class: c([
                  "flex-1 flex items-center justify-center transition-colors",
                  "hover:bg-color-3",
                  g.value.stackedButton,
                  e.disabled || p.value ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                ]),
                onClick: D,
                onMousedown: U[8] || (U[8] = (M) => N("decrement")),
                onMouseup: W,
                onMouseleave: W
              }, [
                q($, {
                  name: "chevron-down",
                  size: g.value.stackedIcon
                }, null, 8, ["size"])
              ], 42, qs)
            ])) : v("", !0)
          ])
        ]),
        _: 2
      }, [
        e.showControls && e.controlsPosition === "sides" ? {
          name: "prepend",
          fn: Z(() => [
            m("button", {
              type: "button",
              disabled: e.disabled || p.value,
              class: c([
                "flex items-center justify-center transition-colors",
                "hover:bg-color-3 rounded-l",
                g.value.button,
                e.disabled || p.value ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
              ]),
              onClick: D,
              onMousedown: U[0] || (U[0] = (B) => N("decrement")),
              onMouseup: W,
              onMouseleave: W,
              onTouchstart: U[1] || (U[1] = _((B) => N("decrement"), ["prevent"])),
              onTouchend: W
            }, [
              q($, {
                name: "minus",
                size: g.value.icon
              }, null, 8, ["size"])
            ], 42, Ds)
          ]),
          key: "0"
        } : void 0,
        e.showControls && e.controlsPosition === "sides" ? {
          name: "append",
          fn: Z(() => [
            m("button", {
              type: "button",
              disabled: e.disabled || d.value,
              class: c([
                "flex items-center justify-center transition-colors",
                "hover:bg-color-3 rounded-r",
                g.value.button,
                e.disabled || d.value ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
              ]),
              onClick: se,
              onMousedown: U[2] || (U[2] = (B) => N("increment")),
              onMouseup: W,
              onMouseleave: W,
              onTouchstart: U[3] || (U[3] = _((B) => N("increment"), ["prevent"])),
              onTouchend: W
            }, [
              q($, {
                name: "plus",
                size: g.value.icon
              }, null, 8, ["size"])
            ], 42, Ls)
          ]),
          key: "1"
        } : void 0
      ]), 1040, ["model-value", "readonly", "disabled", "clearable", "focused"]);
    };
  }
}, Gs = { class: "flex items-center w-full gap-0" }, Ys = {
  key: 0,
  class: "text-sm ui-text-secondary whitespace-nowrap px-2"
}, Xs = ["type", "value", "placeholder"], Js = {
  key: 1,
  class: "text-sm ui-text-secondary whitespace-nowrap px-2"
}, Qs = {
  key: 2,
  class: "animate-spin h-4 w-4",
  fill: "none",
  viewBox: "0 0 24 24"
}, gt = {
  __name: "InputText",
  props: {
    modelValue: { type: [String, Number], default: "" },
    label: { type: [String, Object], default: "" },
    placeholder: { type: String, default: "text ..." },
    hint: { type: String, default: "" },
    error: { type: String, default: "" },
    // Singular form. Must be declared or it never reaches Base: the forwarding
    // below (and v-bind="$props") only sees declared props.
    errorMessage: { type: [String, Array], default: "" },
    errorMessages: { type: Array, default: () => [] },
    disabled: { type: Boolean, default: !1 },
    readonly: { type: Boolean, default: !1 },
    required: { type: Boolean, default: !1 },
    clearable: { type: Boolean, default: !0 },
    loading: { type: Boolean, default: !1 },
    prepend: { type: String, default: "" },
    append: { type: String, default: "" },
    prefix: { type: String, default: "" },
    suffix: { type: String, default: "" },
    rules: { type: Array, default: () => [] },
    // ADD THIS
    type: { type: String, default: "text" },
    // Search behavior
    // debounce: { type: Number, default: 300 },
    // Appearance
    size: { type: String },
    rounded: { type: String },
    border: { type: String },
    textColor: { type: String },
    bg: { type: String },
    containerClass: { type: String, default: "" },
    id: { type: String, default: "" },
    width: { type: String, default: "w-full" },
    iconType: { type: String, default: "solid" },
    // Props that might be passed but not used (to avoid warnings)
    items: { type: Array, default: () => [] },
    itemText: { type: String, default: "text" },
    itemValue: { type: String, default: "value" }
  },
  emits: [
    "update:modelValue",
    "input",
    "change",
    "focus",
    "blur",
    "clear",
    // 'search',
    "enter"
  ],
  setup(e, { expose: a, emit: t }) {
    const l = e, r = P(!1), i = s(() => r.value ? "text" : "password"), h = s(() => {
      const R = ["label", "hint", "persistentHint", "disabled", "readonly", "required", "error", "errorMessages", "clearable", "size", "id", "prepend", "append", "isOpen", "bg", "border", "textColor", "rounded", "width", "rules", "errorMessage", "messages", "hideDetails", "height", "margin", "hover", "focus", "bgColorVariant", "borderColorVariant", "textColorVariant", "labelTextSize", "iconType", "labelTextColor"], L = {};
      return R.forEach((O) => {
        O in l && (L[O] = l[O]);
      }), L;
    }), y = t, I = P(null), z = P(null), f = P(!1), p = s(() => l.id || `input-${Math.random().toString(36).substr(2, 9)}`), d = s(() => [
      "w-full bg-transparent outline-none border-none",
      "placeholder:text-gray-400",
      "focus:outline-none"
    ]), u = (R) => {
      const L = R.target.value;
      y("update:modelValue", L);
    }, g = (R) => {
      f.value = !0, y("focus", R);
    }, b = (R) => {
      f.value = !1, y("blur", R);
    }, k = (R) => {
      y("enter", l.modelValue);
    }, w = () => {
      y("update:modelValue", ""), y("clear"), I.value?.focus();
    };
    return a({ focus: () => {
      I.value?.focus();
    }, clear: w }), (R, L) => {
      const O = ye("Icon");
      return n(), o("div", {
        ref_key: "containerRef",
        ref: z,
        class: c(["relative", e.containerClass, e.width])
      }, [
        q(G(Le), be(h.value, {
          "model-value": e.modelValue,
          label: e.label,
          hint: e.hint,
          "persistent-hint": !!e.hint,
          disabled: e.disabled,
          readonly: e.readonly,
          required: e.required,
          error: !!e.error || e.errorMessages.length > 0,
          "error-messages": e.errorMessages,
          clearable: e.clearable && !e.loading,
          size: e.size,
          id: p.value,
          prepend: e.prepend,
          append: e.append,
          "is-open": f.value,
          "onClick:clear": w,
          bg: e.bg,
          border: e.border,
          "text-color": e.textColor,
          rounded: e.rounded,
          width: e.width,
          rules: e.rules
        }), We({
          control: Z(({ attrs: Y, events: ae }) => [
            m("div", Gs, [
              e.prefix ? (n(), o("span", Ys, T(e.prefix), 1)) : v("", !0),
              m("input", be({
                ref_key: "inputRef",
                ref: I
              }, Y, ft(ae, !0), {
                type: e.type === "password" ? i.value : e.type,
                value: e.modelValue,
                placeholder: f.value && !e.modelValue ? e.placeholder : "",
                class: d.value,
                onInput: u,
                onKeydown: pe(k, ["enter"]),
                onFocus: g,
                onBlur: b
              }), null, 16, Xs),
              e.suffix ? (n(), o("span", Js, T(e.suffix), 1)) : v("", !0)
            ])
          ]),
          _: 2
        }, [
          e.loading || e.type === "password" ? {
            name: "append",
            fn: Z(() => [
              e.type === "password" && r.value ? (n(), Q(O, {
                key: 0,
                onClick: L[0] || (L[0] = (Y) => r.value = !1),
                size: G(Pe)[e.size],
                name: "eye",
                type: e.iconType == "outline" ? "outline" : "solid"
              }, null, 8, ["size", "type"])) : v("", !0),
              e.type === "password" && !r.value ? (n(), Q(O, {
                key: 1,
                onClick: L[1] || (L[1] = (Y) => r.value = !0),
                size: G(Pe)[e.size],
                name: "eye-slash",
                type: e.iconType == "outline" ? "outline" : "solid"
              }, null, 8, ["size", "type"])) : v("", !0),
              e.loading ? (n(), o("svg", Qs, [...L[2] || (L[2] = [
                m("circle", {
                  class: "opacity-25",
                  cx: "12",
                  cy: "12",
                  r: "10",
                  stroke: "currentColor",
                  "stroke-width": "4"
                }, null, -1),
                m("path", {
                  class: "opacity-75",
                  fill: "currentColor",
                  d: "M4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 0 1 4 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                }, null, -1)
              ])])) : v("", !0)
            ]),
            key: "0"
          } : void 0
        ]), 1040, ["model-value", "label", "hint", "persistent-hint", "disabled", "readonly", "required", "error", "error-messages", "clearable", "size", "id", "prepend", "append", "is-open", "bg", "border", "text-color", "rounded", "width", "rules"])
      ], 2);
    };
  }
}, Zs = ["value", "placeholder"], _s = {
  __name: "SearchInput",
  props: {
    modelValue: { type: [String, Number], default: "" },
    label: { type: [String, Object], default: "" },
    placeholder: { type: String, default: "Search..." },
    hint: { type: String, default: "" },
    error: { type: String, default: "" },
    // Singular form. Must be declared or it never reaches Base: the forwarding
    // below (and v-bind="$props") only sees declared props.
    errorMessage: { type: [String, Array], default: "" },
    errorMessages: { type: Array, default: () => [] },
    disabled: { type: Boolean, default: !1 },
    readonly: { type: Boolean, default: !1 },
    required: { type: Boolean, default: !1 },
    clearable: { type: Boolean, default: !0 },
    loading: { type: Boolean, default: !1 },
    prepend: { type: String, default: "magnifying-glass" },
    append: { type: String, default: "" },
    rules: { type: Array, default: () => [] },
    // ADD THIS
    // Search behavior
    debounce: { type: Number, default: 300 },
    // Appearance
    size: { type: String },
    rounded: { type: String },
    border: { type: String },
    textColor: { type: String },
    bg: { type: String },
    containerClass: { type: String, default: "" },
    id: { type: String, default: "" },
    width: { type: String, default: "w-full" },
    // Props that might be passed but not used (to avoid warnings)
    items: { type: Array, default: () => [] },
    itemText: { type: String, default: "text" },
    itemValue: { type: String, default: "value" }
  },
  emits: [
    "update:modelValue",
    "input",
    "change",
    "focus",
    "blur",
    "clear",
    "search",
    "enter"
  ],
  setup(e, { expose: a, emit: t }) {
    const l = e, r = t, i = P(null), h = P(null), y = P(!1);
    let I = null;
    const z = s(() => l.id || `search-${Math.random().toString(36).substr(2, 9)}`), f = s(() => [
      "w-full bg-transparent outline-none border-none",
      "placeholder:text-gray-400",
      "focus:outline-none"
    ]), p = (w) => {
      const C = w.target.value;
      r("update:modelValue", C), clearTimeout(I), I = setTimeout(() => {
        r("input", C), r("search", C);
      }, l.debounce);
    }, d = (w) => {
      y.value = !0, r("focus", w);
    }, u = (w) => {
      y.value = !1, r("blur", w);
    }, g = (w) => {
      r("enter", l.modelValue), r("search", l.modelValue);
    }, b = () => {
      r("update:modelValue", ""), r("clear"), i.value?.focus();
    }, k = () => {
      i.value?.focus();
    };
    return ze(() => {
      clearTimeout(I);
    }), a({ focus: k, clear: b }), (w, C) => (n(), o("div", {
      ref_key: "containerRef",
      ref: h,
      class: c(["relative", e.containerClass, e.width])
    }, [
      q(G(Le), {
        "model-value": e.modelValue,
        label: e.label,
        hint: e.hint,
        "persistent-hint": !!e.hint,
        disabled: e.disabled,
        readonly: e.readonly,
        required: e.required,
        error: !!e.error || e.errorMessages.length > 0,
        "error-messages": e.errorMessages,
        "error-message": e.errorMessage,
        clearable: e.clearable && !e.loading,
        size: e.size,
        id: z.value,
        prepend: e.prepend,
        append: e.append,
        "is-open": y.value,
        "onClick:clear": b,
        bg: e.bg,
        border: e.border,
        "text-color": e.textColor,
        rounded: e.rounded,
        width: e.width,
        rules: e.rules
      }, We({
        control: Z(({ attrs: R, events: L }) => [
          m("input", be({
            ref_key: "inputRef",
            ref: i
          }, R, ft(L, !0), {
            type: "search",
            value: e.modelValue,
            placeholder: y.value && !e.modelValue || !e.label && !e.modelValue ? e.placeholder : "",
            class: f.value,
            onInput: p,
            onKeydown: pe(g, ["enter"]),
            onFocus: d,
            onBlur: u
          }), null, 16, Zs)
        ]),
        _: 2
      }, [
        e.loading ? {
          name: "append",
          fn: Z(() => [
            C[0] || (C[0] = m("svg", {
              class: "animate-spin h-4 w-4",
              fill: "none",
              viewBox: "0 0 24 24"
            }, [
              m("circle", {
                class: "opacity-25",
                cx: "12",
                cy: "12",
                r: "10",
                stroke: "currentColor",
                "stroke-width": "4"
              }),
              m("path", {
                class: "opacity-75",
                fill: "currentColor",
                d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 714 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              })
            ], -1))
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["model-value", "label", "hint", "persistent-hint", "disabled", "readonly", "required", "error", "error-messages", "error-message", "clearable", "size", "id", "prepend", "append", "is-open", "bg", "border", "text-color", "rounded", "width", "rules"])
    ], 2));
  }
}, ei = /* @__PURE__ */ ie(_s, [["__scopeId", "data-v-a9cff097"]]), ti = {
  class: /* @__PURE__ */ c(["flex", "items-center", "gap-2", "justify-between", "w-full", "h-full"])
}, li = ["id", "disabled", "required", "placeholder"], ri = {
  key: 0,
  class: /* @__PURE__ */ c(["absolute start-0 end-8 px-3 truncate pointer-events-none text-gray-400"])
}, ni = {
  key: 1,
  class: /* @__PURE__ */ c(["absolute start-0 end-8 px-3 truncate pointer-events-none"])
}, ai = {
  key: 2,
  class: "absolute inset-y-0 start-3 end-14 flex items-center gap-1 overflow-hidden"
}, oi = { class: "truncate max-w-[100px]" }, si = { class: "p-1.5" }, ii = {
  key: 0,
  class: /* @__PURE__ */ c(["px-2.5 py-1.5 ui-text-secondary text-center text-sm rounded-lg"])
}, di = ["onMousedown"], ui = { class: "flex items-center gap-2 w-full" }, ci = {
  key: 1,
  class: "flex-1"
}, fi = {
  key: 2,
  xmlns: "http://www.w3.org/2000/svg",
  fill: "none",
  viewBox: "0 0 24 24",
  "stroke-width": "2",
  stroke: "text-input-text",
  class: "w-4 h-4"
}, mi = {
  __name: "Select",
  props: {
    modelValue: {
      type: [String, Number, Array],
      // Added Array back for multiple selection
      default: ""
    },
    label: { type: [Object, String], default: "" },
    placeholder: { type: String, default: "Search..." },
    prepend: { type: String, default: "" },
    append: { type: String, default: "" },
    url: { type: String, default: "" },
    items: { type: Array, default: () => [] },
    itemTitle: { type: [String], default: "title" },
    // Changed default from 'title' to 'text' to match your data
    itemValue: { type: String, default: "value" },
    multiple: { type: Boolean, default: !1 },
    searchable: { type: Boolean, default: !1 },
    clearable: { type: Boolean, default: !0 },
    disabled: { type: Boolean, default: !1 },
    // Singular form. Must be declared or it never reaches Base: the forwarding
    // below (and v-bind="$props") only sees declared props.
    errorMessage: { type: [String, Array], default: "" },
    errorMessages: { type: Array, default: () => [] },
    rounded: { type: String, default: () => we("Select", "rounded") },
    size: { type: String },
    border: { type: String },
    textColor: { type: String },
    menuClass: { type: String, default: "" },
    menuStyle: { type: Object, default: () => ({}) },
    dropdownWidth: { type: String, default: "" },
    itemClass: { type: String, default: "" },
    itemHoverClass: { type: String, default: "" },
    selectedItemClass: { type: String, default: "" },
    bg: { type: String },
    returnObject: { type: Boolean, default: !1 },
    readonly: { type: Boolean, default: !1 },
    required: { type: Boolean, default: !1 },
    width: { type: String, default: "w-full" },
    margin: { type: String, default: "" },
    hint: { type: String, default: "" },
    rules: { type: Array, default: () => [] },
    eager: { type: Boolean, default: !1 },
    cacheItems: { type: Boolean, default: !0 }
  },
  emits: ["update:modelValue", "change", "select", "clear", "open", "close", "focus", "blur", "enter", "search"],
  setup(e, { expose: a, emit: t }) {
    const l = t, r = P(""), i = P(null), h = P(null), y = P(null), I = P({ position: "fixed" });
    P("");
    const z = P(!1), f = P(!1), p = P(null), d = P([]);
    P([]);
    const u = e, g = Oe("formContext", null), b = Oe("api", null), k = s(() => {
      const H = ["modelValue", "label", "placeholder", "prepend", "append", "disabled", "readonly", "required", "clearable", "multiple", "errorMessages", "rounded", "size", "border", "textColor", "bg", "width", "hint", "rules", "error", "errorMessage", "messages", "hideDetails", "id", "height", "margin", "hover", "focus", "bgColorVariant", "borderColorVariant", "textColorVariant", "labelTextSize", "iconType", "labelTextColor"], X = {};
      return H.forEach((de) => {
        de in u && (X[de] = u[de]);
      }), X;
    }), w = P(!1), C = [(H) => V(), { ignore: [y] }], R = s(() => u.url && d.value.length > 0 ? d.value : u.items), L = async () => {
      if (u.url && !(u.cacheItems && d.value.length > 0)) {
        f.value = !0, p.value = null;
        try {
          let H;
          if (b)
            H = await b.get(u.url);
          else {
            const re = await fetch(u.url);
            if (!re.ok) throw new Error(`HTTP error! status: ${re.status}`);
            H = { data: await re.json() };
          }
          const X = H.data;
          let de = null;
          if (Array.isArray(X))
            de = X;
          else if (X.data && Array.isArray(X.data))
            de = X.data;
          else if (X.items && Array.isArray(X.items))
            de = X.items;
          else if (X.results && Array.isArray(X.results))
            de = X.results;
          else
            for (const re in X)
              if (Array.isArray(X[re])) {
                de = X[re];
                break;
              }
          if (!de)
            throw new Error("No array found in response");
          d.value = de;
        } catch (H) {
          console.error("Error fetching items:", H), p.value = H.message || "Failed to load items";
        } finally {
          f.value = !1;
        }
      }
    };
    Te(() => {
      u.eager && u.url && L();
    });
    const O = (H) => {
      z.value = !0, l("focus", H);
    }, Y = (H) => {
      z.value = !1, l("blur", H);
    }, ae = (H) => {
      l("update:modelValue", H);
    }, j = (H) => {
      l("enter", u.modelValue), l("search", u.modelValue);
    }, ee = () => {
      F(), i.value?.focus();
    }, se = s(() => [
      "bg-transparent outline-none border-none flex-1 min-w-0 max-w-auto",
      "placeholder:text-neutral-300",
      "focus:outline-none",
      // For multiple select with badges, make input flexible to fit remaining space
      u.multiple && D.value.length > 0 ? "flex-1 min-w-0" : "w-full",
      !u.multiple && N.value && !r.value ? "text-transparent" : "",
      u.searchable ? "cursor-text" : "no-caret invisible cursor-pointer"
    ]), D = s(() => u.multiple ? Array.isArray(u.modelValue) ? u.modelValue : [] : u.modelValue !== null && u.modelValue !== void 0 ? [u.modelValue] : []), N = s(() => {
      const H = R.value.find((X) => String(x(X)) === String(u.modelValue));
      return H ? S(H) : "";
    });
    s(() => u.multiple ? D.value.length > 0 ? `${D.value.length} selected` : "" : N.value);
    const W = s(() => r.value ? R.value.filter((H) => S(H).toLowerCase().includes(r.value.toLowerCase())) : R.value), S = (H) => H ? typeof H == "string" || typeof H == "number" ? H.toString() : typeof u.itemTitle == "function" ? u.itemTitle(H) : H[u.itemTitle] || "" : "", x = (H) => {
      if (!H) return "";
      if (typeof H == "string" || typeof H == "number") return H;
      if (typeof u.itemValue == "function") return u.itemValue(H);
      const X = H[u.itemValue];
      return X !== void 0 ? X : H;
    }, U = (H) => {
      const X = R.value.find((de) => String(x(de)) === String(H));
      return X ? S(X) : H.toString();
    }, $ = (H) => D.value.some((X) => String(X) === String(H)), B = (H) => {
      const X = u.returnObject ? H : x(H);
      if (u.multiple) {
        let de = [...D.value];
        const re = x(H), Be = de.findIndex((Se) => String(Se) === String(re));
        Be > -1 ? de.splice(Be, 1) : de.push(re), l("update:modelValue", de);
      } else
        l("update:modelValue", X), l("change", X), l("select", H), w.value = !1, r.value = "";
    }, V = (H) => {
      if (!u.multiple) {
        me();
        return;
      }
      me();
    }, M = (H) => {
      if (u.multiple) {
        const X = D.value.filter((de) => String(de) !== String(H));
        l("update:modelValue", X), l("change", X);
      }
    }, F = () => {
      const H = u.multiple ? [] : "";
      l("update:modelValue", H), l("change", H), l("clear");
    }, ce = async () => {
      u.disabled || w.value || (w.value = !0, u.url && !u.eager && await L(), l("open"), u.searchable && Me(() => {
        i.value?.focus();
      }));
    }, ve = async () => {
      u.disabled || (w.value ? (w.value = !1, l("close"), r.value = "") : await ce());
    }, Ce = () => {
      u.searchable && !w.value && ce();
    }, me = () => {
      if (w.value = !1, r.value = "", g?.validateOn?.value) {
        const H = g.validateOn.value;
        (H === "blur" || Array.isArray(H) && H.includes("blur")) && Me(() => {
        });
      }
      l("close");
    };
    ge(w, async (H) => {
      if (!H) {
        r.value = "";
        return;
      }
      await Me(), Ie();
    });
    function Ie() {
      if (!h.value) return;
      const H = h.value.getBoundingClientRect(), X = 4, de = window.innerHeight - H.bottom - X, re = H.top - X, Be = 80, Se = de < Be && re > de;
      I.value = {
        position: "fixed",
        left: `${H.left}px`,
        width: u.dropdownWidth || `${H.width}px`,
        zIndex: 9999,
        overflowY: "auto",
        ...Se ? {
          bottom: `${window.innerHeight - H.top + X}px`,
          maxHeight: `${Math.min(re, 240)}px`
        } : {
          top: `${H.bottom + X}px`,
          maxHeight: `${Math.max(Math.min(de, 240), Be)}px`
        }
      };
    }
    return a({
      close: me,
      open: () => ve(),
      clear: F,
      refresh: L,
      focus: () => {
        u.searchable && w.value && i.value?.focus();
      }
    }), (H, X) => {
      const de = ye("Icon");
      return Ve((n(), o("div", {
        ref_key: "triggerRef",
        ref: h,
        class: c(["relative group", e.width, e.margin])
      }, [
        q(G(Le), be(k.value, {
          "model-value": e.modelValue,
          "onUpdate:modelValue": ae,
          label: e.label,
          prepend: e.prepend,
          append: e.append,
          isOpen: w.value,
          focused: z.value,
          size: e.size,
          onClick: ve,
          disabled: e.disabled,
          readonly: e.readonly,
          required: e.required,
          bg: e.bg,
          border: e.border,
          "text-color": e.textColor,
          rounded: e.rounded,
          width: e.width,
          hint: e.hint,
          "persistent-hint": !!e.hint,
          rules: e.rules,
          "onClick:clear": ee
        }), {
          control: Z(({ attrs: re, events: Be }) => [
            m("div", ti, [
              Ve(m("input", {
                ref_key: "searchInputRef",
                ref: i,
                "onUpdate:modelValue": X[0] || (X[0] = (Se) => r.value = Se),
                id: re.id,
                disabled: re.disabled,
                required: re.required,
                type: "text",
                size: "1",
                placeholder: !r.value && (e.multiple ? !D.value.length : !N.value) && (z.value || !e.label) ? e.placeholder : "",
                class: c(se.value),
                onClick: _(ce, ["stop"]),
                onInput: Ce,
                onFocus: O,
                onBlur: Y,
                onKeydown: pe(j, ["enter"])
              }, null, 42, li), [
                [ct, r.value]
              ]),
              !N.value && !e.multiple && !r.value && !e.label ? (n(), o("div", ri, T(e.placeholder), 1)) : v("", !0),
              N.value && !e.multiple && !r.value ? (n(), o("div", ni, T(N.value), 1)) : v("", !0),
              e.multiple && D.value.length > 0 && !r.value ? (n(), o("div", ai, [
                D.value.length < 2 ? (n(!0), o(oe, { key: 0 }, ue(D.value, (Se) => (n(), o("div", { key: Se }, [
                  m("div", {
                    class: c(["px-2 py-0.5 text-xs flex items-center gap-1 border border-dashed whitespace-nowrap", e.textColor, e.border, e.rounded ? G(xe)[e.rounded] : ""])
                  }, [
                    m("div", oi, T(U(Se)), 1),
                    q(de, {
                      onClick: _((Xe) => M(Se), ["stop"]),
                      name: "x-mark",
                      type: "outline",
                      size: "10",
                      color: "text-current"
                    }, null, 8, ["onClick"])
                  ], 2)
                ]))), 128)) : (n(), o("div", {
                  key: 1,
                  class: c(["px-2 py-0.5 text-xs flex items-center gap-1 border border-dashed whitespace-nowrap flex-shrink-0", e.textColor, e.border, e.rounded ? G(xe)[e.rounded] : ""])
                }, [
                  m("div", null, T(D.value.length) + " selected", 1)
                ], 2))
              ])) : v("", !0)
            ])
          ]),
          append: Z(() => [
            e.append ? (n(), Q(de, {
              key: 1,
              name: e.append,
              type: "outline",
              size: "16",
              color: "text-input-border"
            }, null, 8, ["name"])) : (n(), Q(de, {
              key: 0,
              name: "chevron-down",
              type: "outline",
              size: "16",
              color: "text-input-border",
              class: c(["transition-transform duration-200", w.value ? "rotate-180" : ""])
            }, null, 8, ["class"]))
          ]),
          _: 1
        }, 16, ["model-value", "label", "prepend", "append", "isOpen", "focused", "size", "disabled", "readonly", "required", "bg", "border", "text-color", "rounded", "width", "hint", "persistent-hint", "rules"]),
        (n(), Q(He, { to: "body" }, [
          q(he, { name: "fade" }, {
            default: Z(() => [
              w.value ? (n(), o("div", {
                key: 0,
                ref_key: "dropdownRef",
                ref: y,
                class: c([
                  "shadow-lg z-[9999] overflow-hidden",
                  e.bg ?? "ui-bg-color",
                  e.border ? "border " + e.border : "border border-color",
                  e.rounded ? G(xe)[e.rounded] : "rounded-lg",
                  e.menuClass
                ]),
                style: le({ ...I.value, ...e.menuStyle })
              }, [
                m("ul", si, [
                  W.value.length === 0 ? (n(), o("li", ii, [
                    A(H.$slots, "no-data", {}, () => [
                      X[2] || (X[2] = fe("No items found", -1))
                    ], !0)
                  ])) : v("", !0),
                  (n(!0), o(oe, null, ue(W.value, (re, Be) => (n(), o("li", {
                    key: x(re),
                    onMousedown: (Se) => {
                      Se.preventDefault(), B(re);
                    },
                    class: c([
                      "px-2.5 py-1.5 cursor-pointer transition flex items-center text-sm rounded-lg ui-text-color",
                      $(x(re)) ? e.selectedItemClass || "bg-primary/10 text-primary font-medium" : e.itemClass || "hover:bg-color-1",
                      e.itemHoverClass
                    ])
                  }, [
                    A(H.$slots, "item", {
                      item: re,
                      index: Be,
                      selected: $(x(re))
                    }, () => [
                      m("div", ui, [
                        e.multiple ? (n(), Q(G(Vt), {
                          key: 0,
                          "model-value": $(x(re)),
                          value: Be,
                          label: S(re),
                          required: !1,
                          error: !1,
                          onClick: X[1] || (X[1] = _(() => {
                          }, ["stop"]))
                        }, null, 8, ["model-value", "value", "label"])) : v("", !0),
                        e.multiple ? v("", !0) : (n(), o("span", ci, T(S(re)), 1)),
                        !e.multiple && $(x(re)) ? (n(), o("svg", fi, [...X[3] || (X[3] = [
                          m("path", {
                            "stroke-linecap": "round",
                            "stroke-linejoin": "round",
                            d: "M4.5 12.75l6 6 9-13.5"
                          }, null, -1)
                        ])])) : v("", !0)
                      ])
                    ], !0)
                  ], 42, di))), 128))
                ])
              ], 6)) : v("", !0)
            ]),
            _: 3
          })
        ]))
      ], 2)), [
        [G(St), C]
      ]);
    };
  }
}, gi = /* @__PURE__ */ ie(mi, [["__scopeId", "data-v-9a167f25"]]), yi = ["value", "placeholder", "rows", "maxlength"], vi = {
  __name: "Textarea",
  props: {
    modelValue: { type: [String, Number], default: "" },
    label: { type: [String, Object], default: "" },
    placeholder: { type: String, default: "text ..." },
    hint: { type: String, default: "" },
    error: { type: String, default: "" },
    // Singular form. Must be declared or it never reaches Base: the forwarding
    // below (and v-bind="$props") only sees declared props.
    errorMessage: { type: [String, Array], default: "" },
    errorMessages: { type: Array, default: () => [] },
    disabled: { type: Boolean, default: !1 },
    readonly: { type: Boolean, default: !1 },
    required: { type: Boolean, default: !1 },
    clearable: { type: Boolean, default: !0 },
    loading: { type: Boolean, default: !1 },
    prepend: { type: String, default: "" },
    append: { type: String, default: "" },
    rules: { type: Array, default: () => [] },
    // ADD THIS
    rows: { type: [Number, String], default: 3 },
    maxlength: { type: [Number, String], default: null },
    size: { type: String },
    rounded: { type: String },
    border: { type: String },
    textColor: { type: String },
    bg: { type: String },
    containerClass: { type: String, default: "" },
    id: { type: String, default: "" },
    width: { type: String, default: "w-full" },
    // Props that might be passed but not used (to avoid warnings)
    items: { type: Array, default: () => [] },
    itemText: { type: String, default: "text" },
    itemValue: { type: String, default: "value" },
    height: { type: String, default: "h-auto" }
  },
  emits: [
    "update:modelValue",
    "input",
    "change",
    "focus",
    "blur",
    "clear",
    // 'search',
    "enter"
  ],
  setup(e, { expose: a, emit: t }) {
    const l = e, r = t, i = P(null), h = P(null), y = P(!1), I = s(() => l.id || `input-${Math.random().toString(36).substr(2, 9)}`), z = s(() => [
      "w-full bg-transparent outline-none border-none",
      "placeholder:text-gray-400",
      "focus:outline-none"
    ]), f = (k) => {
      const w = k.target.value;
      r("update:modelValue", w);
    }, p = (k) => {
      y.value = !0, r("focus", k);
    }, d = (k) => {
      y.value = !1, r("blur", k);
    }, u = (k) => {
      r("enter", l.modelValue);
    }, g = () => {
      r("update:modelValue", ""), r("clear"), i.value?.focus();
    };
    return a({ focus: () => {
      i.value?.focus();
    }, clear: g }), (k, w) => (n(), o("div", {
      ref_key: "containerRef",
      ref: h,
      class: c(["relative", e.containerClass, e.width])
    }, [
      q(G(Le), be(k.$props, {
        "model-value": e.modelValue,
        error: !!e.error || e.errorMessages.length > 0,
        clearable: e.clearable && !e.loading,
        id: I.value,
        "is-open": y.value,
        "onClick:clear": g,
        rules: e.rules
      }), We({
        control: Z(({ attrs: C, events: R }) => [
          m("textarea", be({
            ref_key: "inputRef",
            ref: i
          }, C, ft(R, !0), {
            type: "text",
            value: e.modelValue,
            placeholder: y.value && !e.modelValue ? e.placeholder : "",
            class: z.value,
            rows: e.rows,
            maxlength: e.maxlength,
            onInput: f,
            onKeydown: pe(u, ["enter"]),
            onFocus: p,
            onBlur: d
          }), null, 16, yi)
        ]),
        _: 2
      }, [
        e.loading ? {
          name: "append",
          fn: Z(() => [
            w[0] || (w[0] = m("svg", {
              class: "animate-spin h-4 w-4",
              fill: "none",
              viewBox: "0 0 24 24"
            }, [
              m("circle", {
                class: "opacity-25",
                cx: "12",
                cy: "12",
                r: "10",
                stroke: "currentColor",
                "stroke-width": "4"
              }),
              m("path", {
                class: "opacity-75",
                fill: "currentColor",
                d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 714 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              })
            ], -1))
          ]),
          key: "0"
        } : void 0
      ]), 1040, ["model-value", "error", "clearable", "id", "is-open", "rules"])
    ], 2));
  }
}, pi = /* @__PURE__ */ ie(vi, [["__scopeId", "data-v-3115929d"]]), hi = {
  UiButton: cl,
  UiRadio: xl,
  UiRadioGroup: $l,
  UiRadioItem: Vl,
  UiSwitch: Dl,
  UiAppBar: Xl,
  UiAvatar: zt,
  UiBadge: Ql,
  UiBanner: or,
  UiBreadcrumbs: yr,
  UiCard: pr,
  UiConfirmDialog: Sr,
  UiDivider: zr,
  UiDrawer: Pr,
  UiDropdown: Dr,
  UiDropdownItem: Ur,
  UiExpansion: tn,
  UiFooter: Sn,
  UiForm: Cn,
  UiGroupCard: Bn,
  UiLayout: Tn,
  UiSplitLayout: Mn,
  UiNavBar: Fn,
  UiOverlay: qn,
  UiPagination: sa,
  UiProgress: ma,
  UiProgressCircular: Bt,
  UiSideBar: ja,
  UiSideBarItem: It,
  UiSkeleton: qa,
  UiSnackbar: Qa,
  UiSpinner: eo,
  UiThemeToggle: Ao,
  UiTimeline: mo,
  UiTimelineItem: bo,
  UiTab: zo,
  UiToolbar: Po,
  UiTable: Eo,
  UiTableHead: Do,
  UiTableBody: Lo,
  UiTableRow: No,
  UiTh: qo,
  UiTd: Ko,
  UiTableEmpty: Qo,
  UiTableSkeleton: Zo,
  UiBase: Le,
  UiCheckbox: Vt,
  UiChip: Tt,
  UiChipGroup: Mt,
  UiDatepicker: wt,
  UiDatePicker: wt,
  UiFile: Es,
  UiInputNumber: Ks,
  UiInputText: gt,
  UiSearchInput: ei,
  UiSelect: gi,
  UiTextarea: pi,
  UiIcon: Ge
}, bi = {
  install(e) {
    for (const [a, t] of Object.entries(hi)) {
      e.component(a, t);
      const l = a.replace(/^Ui/, "");
      e.component(l, t);
    }
  }
}, kt = tl(), $i = {
  install(e, a = {}) {
    rl(a), e.provide("snackbar", kt), e.config.globalProperties.$snackbar = kt, e.use(bi), e.use(Ht), e.use(Kt), e.directive("tooltip", _t);
  }
};
export {
  Xl as AppBar,
  zt as Avatar,
  Ql as Badge,
  or as Banner,
  Le as Base,
  yr as Breadcrumbs,
  cl as Button,
  pr as Card,
  Vt as Checkbox,
  Tt as Chip,
  Mt as ChipGroup,
  Sr as ConfirmDialog,
  wt as DatePicker,
  wt as Datepicker,
  zr as Divider,
  Pr as Drawer,
  Dr as Dropdown,
  Ur as DropdownItem,
  tn as Expansion,
  Es as File,
  Sn as Footer,
  Cn as Form,
  Bn as GroupCard,
  Ge as Icon,
  Ks as InputNumber,
  gt as InputText,
  Tn as Layout,
  Fn as NavBar,
  qn as Overlay,
  sa as Pagination,
  ma as Progress,
  Bt as ProgressCircular,
  xl as Radio,
  $l as RadioGroup,
  Vl as RadioItem,
  ei as SearchInput,
  gi as Select,
  ja as SideBar,
  It as SideBarItem,
  qa as Skeleton,
  Qa as Snackbar,
  eo as Spinner,
  Mn as SplitLayout,
  Dl as Switch,
  zo as Tab,
  Eo as Table,
  Lo as TableBody,
  Qo as TableEmpty,
  Do as TableHead,
  No as TableRow,
  Zo as TableSkeleton,
  Ko as Td,
  pi as Textarea,
  qo as Th,
  Ao as ThemeToggle,
  mo as Timeline,
  bo as TimelineItem,
  Po as Toolbar,
  $i as default,
  Si as defineUiConfig,
  we as getDefault,
  hr as useConfirm,
  qt as useI18n,
  tl as useSnackbar,
  Ci as useUiConfig
};
//# sourceMappingURL=index.js.map
