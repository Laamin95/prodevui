import { computed as i, ref as T, watch as pe, shallowRef as Yt, triggerRef as kt, readonly as Xt, reactive as st, inject as be, createElementBlock as a, openBlock as r, normalizeClass as c, createCommentVNode as p, createElementVNode as m, renderSlot as M, createBlock as _, unref as W, toDisplayString as B, createTextVNode as he, Fragment as ie, renderList as ve, withModifiers as oe, createVNode as K, Transition as Be, withCtx as le, provide as et, toRef as ot, resolveComponent as Se, normalizeStyle as ce, onMounted as Le, onBeforeUnmount as Pe, withDirectives as Ee, vShow as qe, defineComponent as Te, useSlots as it, useAttrs as Jt, defineAsyncComponent as ft, normalizeProps as Qt, guardReactiveProps as Zt, resolveDynamicComponent as Ke, getCurrentInstance as Pt, toValue as Dt, nextTick as Ne, Teleport as Xe, mergeProps as we, withKeys as $e, vModelText as ht, createSlots as Je, onUpdated as _t, isRef as St, createStaticVNode as el, toHandlers as bt } from "vue";
import { vOnClickOutside as Ot } from "@vueuse/components";
import { VueDatePicker as tl } from "@vuepic/vue-datepicker";
const yt = {
  required: (e) => !!e || {
    en: "This field is required.",
    dv: "ފުރަންޖެހޭ"
  },
  email: (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) || "Invalid email address.",
  min: (e) => (n) => n && n.length >= e || `Minimum length is ${e} characters.`,
  max: (e) => (n) => n && n.length <= e || `Maximum length is ${e} characters.`,
  numeric: (e) => !isNaN(parseFloat(e)) && isFinite(e) || "This field must be a number.",
  nid: (e) => (n) => e === "mv" ? /^A\d{6}$/.test(n) || "NID must start with A followed by 6 digits for Maldives" : !0,
  customPattern: (e, n, t = "Invalid format.") => (l) => e() ? new RegExp(n).test(l) || t : !0
}, ll = {
  install(e) {
    e.config.globalProperties.$rules = yt, e.provide("validationRules", yt);
  }
}, Ct = {
  en: {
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
  },
  dv: {
    buttons: {
      submit: "ސަބްމިޓް",
      cancel: "ކެންސަލް",
      add: "އެޑް",
      save: "ސޭވް",
      ok: "އޯކޭ",
      print: "ޕްރިންޓް",
      download: "ޑައިންލޯޑް",
      yes: "ރަގަނޅު",
      no: "ނޫން",
      delete: "ޑިލިޓް",
      edit: "އެޑިޓް",
      close: "ކްލޯސް",
      search: "ހޯދާ"
    },
    placeholders: {
      search: "ހޯދާ...",
      select: "އޮޕްޝަން"
    },
    labels: {
      name: "ނަން",
      email: "އީމެއިލް",
      password: "ޕާސްވަޑް"
    }
  }
}, gt = T(localStorage.getItem("language") || "en"), nt = () => {
  const e = (l, o = "") => {
    const s = o || gt.value, h = l.split(".");
    let g = Ct[s];
    for (const k of h)
      g = g?.[k];
    return g || l;
  }, n = (l) => {
    Ct[l] && (gt.value = l, localStorage.setItem("language", l), document.documentElement.lang = l);
  }, t = i(() => gt.value);
  return {
    t: e,
    setLanguage: n,
    language: t
  };
}, De = T(!1);
function $t(e) {
  De.value = e, localStorage.setItem("rtlSetting", JSON.stringify(e)), typeof document < "u" && (document.documentElement.setAttribute("dir", e ? "rtl" : "ltr"), document.documentElement.setAttribute("lang", e == !0 ? "dv" : "en"), e ? document.documentElement.classList.add("rtl-font") : document.documentElement.classList.remove("rtl-font"));
}
const nl = {
  install(e) {
    const { t: n, setLanguage: t, language: l } = nt();
    pe(l, (o) => {
      $t(o === "dv");
    }), e.provide("i18n", {
      t: n,
      setLanguage: t,
      language: l
    }), e.config.globalProperties.$t = n, e.config.globalProperties.$setLanguage = t, e.config.globalProperties.$language = l;
  }
}, xt = {
  xs: "text-xs px-2 py-1 ",
  sm: "text-sm px-3 py-1 ",
  md: "text-base-1 px-4 py-1.5",
  lg: "text-md px-5 py-[8px]",
  xl: "text-lg px-6 py-2"
}, Ue = {
  xs: 14,
  sm: 16,
  md: 18,
  lg: 20,
  xl: 24
}, Ie = {
  none: "rounded-none",
  d: "rounded-default",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  "2xl": "rounded-2xl",
  "3xl": "rounded-3xl",
  full: "rounded-full"
}, Ze = {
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
}, rl = {
  none: "",
  xs: "h-6",
  sm: "h-8",
  md: "h-10",
  lg: "h-12",
  xl: "h-14"
}, al = {
  sm: "rounded-t-sm",
  md: "rounded-t-md",
  lg: "rounded-t-lg",
  xl: "rounded-t-xl",
  "2xl": "rounded-t-2xl",
  "3xl": "rounded-t-3xl",
  full: "rounded-t-full",
  default: "rounded-t-lg"
}, ol = {
  sm: "rounded-b-sm",
  md: "rounded-b-md",
  lg: "rounded-b-lg",
  xl: "rounded-b-xl",
  "2xl": "rounded-b-2xl",
  "3xl": "rounded-b-3xl",
  full: "rounded-b-full",
  default: "rounded-b-lg"
}, tt = (e, n, t = null) => {
  const { language: l } = nt(), o = i(() => {
    let h = "";
    return n != "" ? h = n : h = l.value, h === "dv" ? "dv" : "en";
  });
  if (typeof e == "string" && e !== "")
    return e;
  if (!e) return "";
  const s = o.value === "dv" ? "dv" : "en";
  return t ? e[s][t] : e[s];
};
function zt(e) {
  const n = e.value, l = typeof n == "object" && n !== null && ("text" in n || "placement" in n || "arrow" in n || "openOnHover" in n || "showDelay" in n || "hideDelay" in n || "disabled" in n);
  return {
    text: typeof n == "string" ? n : l && "text" in n ? n.text : l ? "default tooltip" : n,
    placement: l && n.placement ? n.placement : "top",
    arrow: l && n.arrow !== void 0 ? !!n.arrow : !0,
    openOnHover: l && n.openOnHover !== void 0 ? !!n.openOnHover : !0,
    openOnFocus: l && n.openOnFocus !== void 0 ? !!n.openOnFocus : !0,
    openOnClick: l && n.openOnClick !== void 0 ? !!n.openOnClick : !1,
    showDelay: l && n.showDelay !== void 0 ? Number(n.showDelay) : 80,
    hideDelay: l && n.hideDelay !== void 0 ? Number(n.hideDelay) : 80,
    offset: l && n.offset ? n.offset : { x: 0, y: 0 },
    disabled: l && n.disabled !== void 0 ? !!n.disabled : !1
  };
}
function Bt(e, n) {
  return !(n?.hover || n?.click || n?.focus) ? e : {
    ...e,
    openOnHover: !!n.hover,
    openOnClick: !!n.click,
    openOnFocus: !!n.focus
  };
}
function It(e, n) {
  if (!n) return e;
  const l = ["top", "bottom", "left", "right"].find((o) => n[o]);
  return l ? { ...e, placement: l } : e;
}
function Vt(e) {
  const n = [];
  return e && (e.dhivehi || e.faruma) && n.push("dhivehi"), n;
}
function Et(e) {
  if (!e.tooltipEl) return;
  const n = ["dhivehi"];
  for (const t of n)
    e.classModifiers.includes(t) ? e.tooltipEl.classList.add(t) : e.tooltipEl.classList.remove(t);
}
function sl(e) {
  return !De.value ? e : e === "left" ? "right" : e === "right" ? "left" : e;
}
function jt(e) {
  return e && tt(e, "") || "empty-tooltip";
}
function il(e) {
  if (e.tooltipEl) return;
  const n = document.createElement("div");
  n.className = "vts-tooltip", n.setAttribute("role", "tooltip"), n.style.position = "absolute", n.style.top = "-9999px", n.style.left = "-9999px", n.style.visibility = "hidden", n.style.zIndex = "var(--vts-z-tooltip, 1000)";
  const t = document.createElement("div");
  t.className = "vts-tooltip-content";
  const { language: l } = nt();
  if ((l.value === "dv" || e.classModifiers.includes("dhivehi")) && t.classList.add("dhivehi"), t.textContent = jt(e.options.text), n.appendChild(t), e.options.arrow) {
    const o = document.createElement("div");
    o.className = "vts-tooltip-arrow", n.appendChild(o), e.arrowEl = o;
  }
  document.body.appendChild(n), e.tooltipEl = n, Et(e);
}
function Tt(e) {
  if (!e.tooltipEl) return;
  const n = e.tooltipEl.querySelector(".vts-tooltip-content");
  if (n) {
    n.textContent = jt(e.options.text);
    const { language: t } = nt();
    t.value === "dv" || e.classModifiers.includes("dhivehi") ? n.classList.add("dhivehi") : n.classList.remove("dhivehi");
  }
}
function pt(e, n) {
  if (!n.tooltipEl) return;
  const t = n.tooltipEl, l = e.getBoundingClientRect(), o = t.getBoundingClientRect(), s = window.scrollX || window.pageXOffset, h = window.scrollY || window.pageYOffset, g = sl(n.options.placement || "top"), k = n.options.offset?.x ?? 0, $ = n.options.offset?.y ?? 0, y = n.options.arrow ? 8 : 0;
  let b = 0, f = 0;
  switch (g) {
    case "top":
      b = l.top + h - o.height - y - $, f = l.left + s + l.width / 2 - o.width / 2 + k;
      break;
    case "bottom":
      b = l.bottom + h + y + $, f = l.left + s + l.width / 2 - o.width / 2 + k;
      break;
    case "left":
      b = l.top + h + l.height / 2 - o.height / 2 + $, f = l.left + s - o.width - y - k;
      break;
    case "right":
      b = l.top + h + l.height / 2 - o.height / 2 + $, f = l.right + s + y + k;
      break;
  }
  if (t.style.top = `${b}px`, t.style.left = `${f}px`, t.style.visibility = "", n.options.arrow && n.arrowEl) {
    const d = n.arrowEl;
    switch (d.style.width = "8px", d.style.height = "8px", g) {
      case "top":
        d.style.bottom = "-4px", d.style.left = "50%", d.style.top = "", d.style.right = "", d.style.transform = "translateX(-50%) rotate(225deg)";
        break;
      case "bottom":
        d.style.top = "-4px", d.style.left = "50%", d.style.bottom = "", d.style.right = "", d.style.transform = "translateX(-50%) rotate(45deg)";
        break;
      case "left":
        d.style.right = "-4px", d.style.top = "50%", d.style.left = "", d.style.bottom = "", d.style.transform = "translateY(-50%) rotate(135deg)";
        break;
      case "right":
        d.style.left = "-4px", d.style.top = "50%", d.style.right = "", d.style.bottom = "", d.style.transform = "translateY(-50%) rotate(315deg)";
        break;
    }
  }
}
function mt(e, n, t = null) {
  n.options.disabled || (n.showTimer && window.clearTimeout(n.showTimer), n.hideTimer && window.clearTimeout(n.hideTimer), n.showTimer = window.setTimeout(() => {
    n.lastTrigger = t, il(n), n.open = !0, pt(e, n);
  }, n.options.showDelay ?? 80));
}
function Qe(e) {
  e.showTimer && window.clearTimeout(e.showTimer), e.hideTimer && window.clearTimeout(e.hideTimer), e.hideTimer = window.setTimeout(() => {
    e.open = !1, e.tooltipEl && (e.tooltipEl.style.visibility = "hidden"), e.lastTrigger = null;
  }, e.options.hideDelay ?? 80);
}
function dl(e, n) {
  e.removeEventListener("mouseover", n.handlers.mouseover), e.removeEventListener("mouseout", n.handlers.mouseout), e.removeEventListener("focusin", n.handlers.focusin), e.removeEventListener("focusout", n.handlers.focusout), e.removeEventListener("click", n.handlers.click), document.removeEventListener("click", n.handlers.docClick), document.removeEventListener("keydown", n.handlers.keydown), n.unwatchLanguage && n.unwatchLanguage(), n.tooltipEl && n.tooltipEl.parentNode && n.tooltipEl.parentNode.removeChild(n.tooltipEl), n.showTimer && window.clearTimeout(n.showTimer), n.hideTimer && window.clearTimeout(n.hideTimer), e.__tooltipState = void 0;
}
const ul = {
  mounted(e, n) {
    const l = {
      options: It(
        Bt(zt(n), n.modifiers || {}),
        n.modifiers || {}
      ),
      tooltipEl: null,
      arrowEl: null,
      showTimer: null,
      hideTimer: null,
      open: !1,
      handlers: {},
      lastTrigger: null,
      classModifiers: Vt(n.modifiers)
    }, { language: o } = nt(), s = pe(o, () => {
      Tt(l), l.open && pt(e, l);
    });
    l.unwatchLanguage = s, l.handlers.mouseover = (h) => {
      l.options.openOnHover && mt(e, l, "hover");
    }, l.handlers.mouseout = (h) => {
      if (!l.options.openOnHover) return;
      const g = h.relatedTarget;
      g && e.contains(g) || Qe(l);
    }, l.handlers.focusin = () => l.options.openOnFocus && mt(e, l, "focus"), l.handlers.focusout = () => l.options.openOnFocus && Qe(l), l.handlers.click = () => {
      l.options.openOnClick && (l.open ? Qe(l) : mt(e, l, "click"));
    }, l.handlers.docClick = (h) => {
      if (!l.open) return;
      const g = h.target;
      l.tooltipEl && l.tooltipEl.contains(g) || e.contains(g) || Qe(l);
    }, l.handlers.keydown = (h) => {
      h.key === "Escape" && Qe(l);
    }, e.addEventListener("mouseover", l.handlers.mouseover), e.addEventListener("mouseout", l.handlers.mouseout), e.addEventListener("focusin", l.handlers.focusin), e.addEventListener("focusout", l.handlers.focusout), e.addEventListener("click", l.handlers.click), document.addEventListener("click", l.handlers.docClick, { passive: !0 }), document.addEventListener("keydown", l.handlers.keydown), e.__tooltipState = l;
  },
  updated(e, n) {
    const t = e.__tooltipState;
    t && (t.options = It(
      Bt(zt(n), n.modifiers || {}),
      n.modifiers || {}
    ), t.classModifiers = Vt(n.modifiers), Tt(t), Et(t), t.open && pt(e, t));
  },
  unmounted(e) {
    const n = e.__tooltipState;
    n && dl(e, n);
  }
}, Ge = Yt([]);
let cl = 0, vt = null;
function fl() {
  if (vt)
    return vt;
  const e = (h) => {
    const g = ++cl, k = T(!0), $ = () => {
      k.value = !1, setTimeout(() => {
        const b = Ge.value.findIndex((f) => f.id === g);
        b > -1 && (Ge.value.splice(b, 1), kt(Ge));
      }, 300);
    }, y = {
      id: g,
      isVisible: k,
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
      close: $
    };
    return Ge.value.push(y), kt(Ge), y.options.timeout > 0 && setTimeout(() => {
      $();
    }, y.options.timeout), y;
  }, s = {
    snackbars: Ge,
    show: e,
    success: (h, g = {}) => e({ message: h, variant: "success", icon: "success", ...g }),
    error: (h, g = {}) => e({ message: h, variant: "error", icon: "error", ...g }),
    warning: (h, g = {}) => e({ message: h, variant: "warning", icon: "warning", ...g }),
    info: (h, g = {}) => e({ message: h, variant: "info", icon: "info", ...g })
  };
  return vt = s, s;
}
const gl = {
  rounded: "d",
  size: "md",
  color: "primary",
  variant: "contained"
}, lt = st({
  defaults: { ...gl },
  components: {}
});
function Di(e = {}) {
  return e;
}
function ml(e) {
  e.defaults && Object.assign(lt.defaults, e.defaults), e.components && Object.assign(lt.components, e.components);
}
function Ve(e, n) {
  const t = lt.components[e];
  return t && t[n] !== void 0 ? t[n] : lt.defaults[n];
}
function Oi() {
  return Xt(lt);
}
const me = (e, n) => {
  const t = e.__vccOpts || e;
  for (const [l, o] of n)
    t[l] = o;
  return t;
}, vl = ["disabled"], yl = {
  key: 0,
  class: "me-2"
}, pl = {
  key: 0,
  class: "loader"
}, hl = { class: "whitespace-nowrap" }, bl = { key: 1 }, xl = {
  key: 1,
  class: "ms-2"
}, wl = {
  __name: "Button",
  props: {
    variant: {
      type: String,
      default: () => Ve("Button", "variant")
    },
    color: {
      type: String,
      default: () => Ve("Button", "color")
    },
    size: {
      type: String,
      default: () => Ve("Button", "size")
    },
    rounded: {
      type: String,
      default: () => Ve("Button", "rounded")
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
    },
    lang: {
      type: String,
      default: ""
      // Component-level language override
    }
  },
  emits: ["click"],
  setup(e, { emit: n }) {
    const { t, setLanguage: l } = be("i18n", { t: (u) => u, setLanguage: () => {
    } }), o = n, s = be("parentLang", ""), h = i(() => g.lang ? g.lang : s), g = e, k = {
      xs: "p-2",
      sm: "p-1.5",
      md: "p-2",
      lg: "p-2.5",
      xl: "p-3"
    }, $ = i(() => Ze[g.color] ? Ze[g.color][g.variant] : Ze.primary[g.variant]), y = i(() => [
      "inline-flex items-center justify-center font-medium transition-all select-none",
      g.padding ? k[g.size] : g.icon ? "" : xt[g.size],
      Ie[g.rounded],
      $.value,
      g.block ? "w-full" : "",
      h.value === "dv" ? "dhivehi" : "",
      g.disabled || g.loading ? "opacity-90 cursor-not-allowed" : "cursor-pointer"
    ]), b = (u) => {
      !g.disabled && !g.loading && o("click", u);
    }, f = i(() => {
      if (!g.label)
        return t("buttons.submit", h.value);
      if (g.label.startsWith("buttons.")) {
        const u = t(g.label, h.value);
        if (u !== g.label)
          return u;
      }
      return g.label;
    });
    return (u, d) => (r(), a("button", {
      class: c(y.value),
      disabled: e.disabled || e.loading,
      onClick: b
    }, [
      u.$slots.prepend || e.prependIcon || e.loading ? (r(), a("span", yl, [
        e.loading ? (r(), a("span", pl)) : p("", !0),
        e.loading ? p("", !0) : M(u.$slots, "prepend", { key: 1 }, () => [
          e.prependIcon ? (r(), _(W(_e), {
            key: 0,
            name: e.prependIcon,
            type: "outline",
            size: W(Ue)[g.size],
            color: "text-current",
            strokeWidth: e.strokeWidth,
            class: c(e.iconClass)
          }, null, 8, ["name", "size", "strokeWidth", "class"])) : p("", !0)
        ], !0)
      ])) : p("", !0),
      m("span", hl, [
        M(u.$slots, "default", {}, () => [
          e.icon ? (r(), _(W(_e), {
            key: 0,
            name: e.icon,
            type: e.strokeWidth !== "" && e.strokeWidth != null ? "outline" : "mini",
            size: W(Ue)[g.size],
            color: "text-current",
            strokeWidth: e.strokeWidth,
            class: c(e.iconClass)
          }, null, 8, ["name", "type", "size", "strokeWidth", "class"])) : p("", !0),
          e.icon ? p("", !0) : (r(), a("div", bl, B(f.value), 1))
        ], !0)
      ]),
      u.$slots.append || e.appendIcon ? (r(), a("span", xl, [
        M(u.$slots, "append", {}, () => [
          e.appendIcon ? (r(), _(W(_e), {
            key: 0,
            name: e.appendIcon,
            type: "outline",
            size: W(Ue)[g.size],
            class: c(e.iconClass),
            stroke: "currentColor",
            color: "text-current",
            strokeWidth: e.strokeWidth
          }, null, 8, ["name", "size", "class", "strokeWidth"])) : p("", !0)
        ], !0)
      ])) : p("", !0)
    ], 10, vl));
  }
}, kl = /* @__PURE__ */ me(wl, [["__scopeId", "data-v-8d7ce2a7"]]), Sl = {
  key: 0,
  class: "text-red-500 ml-0.5"
}, Cl = ["aria-label"], $l = ["onClick"], zl = {
  key: 0,
  class: "absolute inset-0 rounded-full ring-2 ring-primary/30 ring-offset-2 ring-offset-transparent"
}, Bl = {
  key: 0,
  class: "flex flex-col"
}, Il = {
  key: 1,
  class: "mt-2 text-sm text-red-500 flex items-center gap-1"
}, Vl = {
  key: 2,
  class: "mt-2 text-sm ui-text-secondary"
}, Tl = {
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
  setup(e, { emit: n }) {
    const t = e, l = n, o = T(null), s = i(() => t.items.map((w) => typeof w != "object" || w === null ? {
      label: String(w),
      value: w,
      description: "",
      disabled: !1
    } : {
      label: w[t.itemLabel] || "",
      value: w[t.itemValue] ?? w,
      description: w[t.itemDescription] || "",
      disabled: w[t.itemDisabled] || !1
    })), h = (w) => t.modelValue === null || t.modelValue === void 0 ? !1 : typeof w == "object" && typeof t.modelValue == "object" ? JSON.stringify(w) === JSON.stringify(t.modelValue) : t.modelValue === w, g = (w) => {
      t.readonly || (l("update:modelValue", w), l("change", w));
    }, k = i(() => {
      const w = {
        xs: "w-3.5 h-3.5",
        sm: "w-4 h-4",
        md: "w-5 h-5",
        lg: "w-6 h-6",
        xl: "w-7 h-7"
      };
      return w[t.size] || w.md;
    }), $ = i(() => {
      const w = {
        xs: "w-1.5 h-1.5",
        sm: "w-2 h-2",
        md: "w-2.5 h-2.5",
        lg: "w-3 h-3",
        xl: "w-3.5 h-3.5"
      };
      return w[t.size] || w.md;
    }), y = i(() => {
      const w = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg"
      };
      return w[t.size] || w.md;
    }), b = i(() => {
      const w = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg"
      };
      return w[t.size] || w.md;
    }), f = i(() => {
      const w = {
        xs: "text-xs",
        sm: "text-xs",
        md: "text-xs",
        lg: "text-sm",
        xl: "text-base"
      };
      return w[t.size] || w.md;
    }), u = i(() => {
      const w = {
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
      return w[t.color] || w.primary;
    }), d = (w, z) => {
      const x = z || t.disabled;
      return t.error ? h(w) ? "border-red-500 text-red-500" : "border-red-500 hover:border-red-600" : x ? h(w) ? "border-gray-400 text-gray-400 cursor-not-allowed" : "border-gray-300 bg-gray-100 dark:bg-gray-800 cursor-not-allowed" : h(w) ? u.value.selected : u.value.unselected;
    }, S = (w) => {
      if (t.error) return "bg-red-500";
      if (w || t.disabled) return "bg-gray-400";
      const z = {
        primary: "bg-primary",
        success: "bg-green-500",
        warning: "bg-yellow-500",
        danger: "bg-red-500",
        info: "bg-blue-500"
      };
      return z[t.color] || z.primary;
    };
    return (w, z) => (r(), a("div", {
      class: c(["relative", e.margin])
    }, [
      e.groupLabel ? (r(), a("label", {
        key: 0,
        class: c([
          "block mb-2 font-medium ui-text-primary",
          b.value
        ])
      }, [
        he(B(e.groupLabel) + " ", 1),
        e.required ? (r(), a("span", Sl, "*")) : p("", !0)
      ], 2)) : p("", !0),
      m("div", {
        class: c([
          "flex",
          e.inline ? "flex-row flex-wrap gap-x-6 gap-y-2" : "flex-col gap-2"
        ]),
        role: "radiogroup",
        "aria-label": e.groupLabel
      }, [
        (r(!0), a(ie, null, ve(s.value, (x, E) => (r(), a("label", {
          key: x.value,
          class: c([
            "inline-flex items-start gap-3 cursor-pointer select-none group",
            x.disabled || e.disabled ? "opacity-50 cursor-not-allowed" : "",
            e.labelPosition === "left" ? "flex-row-reverse" : ""
          ]),
          onClick: oe((P) => !x.disabled && !e.disabled && g(x.value), ["prevent"])
        }, [
          m("div", {
            class: c([
              "relative flex-shrink-0 flex items-center justify-center rounded-full border-2 transition-all duration-200",
              k.value,
              d(x.value, x.disabled)
            ])
          }, [
            K(Be, { name: "scale" }, {
              default: le(() => [
                h(x.value) ? (r(), a("div", {
                  key: 0,
                  class: c([
                    "rounded-full bg-current transition-all duration-200",
                    $.value,
                    S(x.disabled)
                  ])
                }, null, 2)) : p("", !0)
              ]),
              _: 2
            }, 1024),
            o.value === x.value ? (r(), a("div", zl)) : p("", !0)
          ], 2),
          x.label || x.description ? (r(), a("div", Bl, [
            x.label ? (r(), a("span", {
              key: 0,
              class: c([
                "ui-text-primary leading-tight transition-colors",
                y.value,
                !x.disabled && !e.disabled ? "group-hover:text-primary" : ""
              ])
            }, B(x.label), 3)) : p("", !0),
            x.description ? (r(), a("span", {
              key: 1,
              class: c([
                "ui-text-secondary mt-0.5",
                f.value
              ])
            }, B(x.description), 3)) : p("", !0)
          ])) : p("", !0)
        ], 10, $l))), 128))
      ], 10, Cl),
      e.error ? (r(), a("p", Il, [
        z[0] || (z[0] = m("svg", {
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
        he(" " + B(typeof e.error == "string" ? e.error : "Please select an option"), 1)
      ])) : p("", !0),
      e.hint && !e.error ? (r(), a("p", Vl, B(e.hint), 1)) : p("", !0)
    ], 2));
  }
}, Ml = /* @__PURE__ */ me(Tl, [["__scopeId", "data-v-5aa3c31e"]]), Ll = ["aria-label"], Al = {
  key: 0,
  class: "text-red-500 ml-0.5"
}, Pl = {
  key: 1,
  class: "mt-2 text-sm text-red-500 flex items-center gap-1"
}, Dl = {
  key: 2,
  class: "mt-2 text-sm ui-text-secondary"
}, Ol = {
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
  setup(e, { emit: n }) {
    const t = e, l = n;
    et("radioGroup", {
      modelValue: ot(t, "modelValue"),
      disabled: ot(t, "disabled"),
      size: ot(t, "size"),
      color: ot(t, "color"),
      select: (s) => {
        l("update:modelValue", s), l("change", s);
      }
    });
    const o = i(() => {
      const s = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg"
      };
      return s[t.size] || s.md;
    });
    return (s, h) => (r(), a("div", {
      class: c(["relative", e.margin]),
      role: "radiogroup",
      "aria-label": e.label
    }, [
      e.label ? (r(), a("label", {
        key: 0,
        class: c([
          "block mb-2 font-medium ui-text-primary",
          o.value
        ])
      }, [
        he(B(e.label) + " ", 1),
        e.required ? (r(), a("span", Al, "*")) : p("", !0)
      ], 2)) : p("", !0),
      m("div", {
        class: c([
          "flex",
          e.inline ? "flex-row flex-wrap gap-x-6 gap-y-2" : "flex-col gap-2"
        ])
      }, [
        M(s.$slots, "default")
      ], 2),
      e.error ? (r(), a("p", Pl, [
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
        he(" " + B(typeof e.error == "string" ? e.error : "Please select an option"), 1)
      ])) : p("", !0),
      e.hint && !e.error ? (r(), a("p", Dl, B(e.hint), 1)) : p("", !0)
    ], 10, Ll));
  }
}, El = {
  key: 0,
  class: "flex flex-col"
}, jl = {
  key: 0,
  class: "text-red-500 ml-0.5"
}, Nl = {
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
  setup(e, { emit: n }) {
    const t = e, l = be("radioGroup", null), o = n, s = i(() => l ? l.modelValue.value === t.value : !1), h = () => {
      l && l.select(t.value), o("update:modelValue", t.value), o("change", t.value);
    }, g = i(() => {
      const d = {
        xs: "w-3.5 h-3.5",
        sm: "w-4 h-4",
        md: "w-5 h-5",
        lg: "w-6 h-6",
        xl: "w-7 h-7"
      };
      return d[t.size] || d.md;
    }), k = i(() => {
      const d = {
        xs: "w-1.5 h-1.5",
        sm: "w-2 h-2",
        md: "w-2.5 h-2.5",
        lg: "w-3 h-3",
        xl: "w-3.5 h-3.5"
      };
      return d[t.size] || d.md;
    }), $ = i(() => {
      const d = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg"
      };
      return d[t.size] || d.md;
    }), y = i(() => {
      const d = {
        xs: "text-xs",
        sm: "text-xs",
        md: "text-xs",
        lg: "text-sm",
        xl: "text-base"
      };
      return d[t.size] || d.md;
    }), b = i(() => {
      const d = {
        primary: { selected: "border-primary", unselected: "border-color-3 hover:border-primary" },
        success: { selected: "border-green-500", unselected: "border-color-3 hover:border-green-500" },
        warning: { selected: "border-yellow-500", unselected: "border-color-3 hover:border-yellow-500" },
        danger: { selected: "border-red-500", unselected: "border-color-3 hover:border-red-500" },
        info: { selected: "border-blue-500", unselected: "border-color-3 hover:border-blue-500" }
      };
      return d[t.color] || d.primary;
    }), f = i(() => {
      const d = {
        primary: "bg-primary",
        success: "bg-green-500",
        warning: "bg-yellow-500",
        danger: "bg-red-500",
        info: "bg-blue-500"
      };
      return d[t.color] || d.primary;
    }), u = i(() => t.disabled ? s.value ? "border-gray-400 cursor-not-allowed" : "border-gray-300 bg-gray-100 dark:bg-gray-800 cursor-not-allowed" : s.value ? b.value.selected : b.value.unselected);
    return (d, S) => (r(), a("label", {
      class: c([
        "inline-flex items-start gap-3 cursor-pointer select-none group",
        e.disabled ? "opacity-50 cursor-not-allowed" : "",
        e.labelPosition === "left" ? "flex-row-reverse" : "",
        e.margin
      ]),
      onClick: S[0] || (S[0] = oe((w) => !e.disabled && h(), ["prevent"]))
    }, [
      m("div", {
        class: c([
          "relative flex-shrink-0 flex items-center justify-center rounded-full border-2 transition-all duration-200",
          g.value,
          u.value
        ])
      }, [
        K(Be, { name: "scale" }, {
          default: le(() => [
            s.value ? (r(), a("div", {
              key: 0,
              class: c([
                "rounded-full transition-all duration-200",
                k.value,
                f.value
              ])
            }, null, 2)) : p("", !0)
          ]),
          _: 1
        })
      ], 2),
      e.label || e.description || d.$slots.default ? (r(), a("div", El, [
        e.label || d.$slots.default ? (r(), a("span", {
          key: 0,
          class: c([
            "ui-text-primary leading-tight transition-colors",
            $.value,
            e.disabled ? "" : "group-hover:text-primary"
          ])
        }, [
          M(d.$slots, "default", {}, () => [
            he(B(e.label), 1)
          ], !0),
          e.required ? (r(), a("span", jl, "*")) : p("", !0)
        ], 2)) : p("", !0),
        e.description ? (r(), a("span", {
          key: 1,
          class: c([
            "ui-text-secondary mt-0.5",
            y.value
          ])
        }, B(e.description), 3)) : p("", !0)
      ])) : p("", !0)
    ], 2));
  }
}, Rl = /* @__PURE__ */ me(Nl, [["__scopeId", "data-v-d7324604"]]), Ul = {
  key: 0,
  class: "flex items-center justify-between w-full h-full px-1"
}, Hl = {
  key: 0,
  class: "flex flex-col"
}, Wl = {
  key: 0,
  class: "text-red-500 ml-0.5"
}, Fl = {
  key: 0,
  class: "mt-1.5 text-sm text-red-500 flex items-center gap-1"
}, ql = {
  key: 1,
  class: "mt-1.5 text-sm ui-text-secondary"
}, Kl = {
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
  setup(e, { emit: n }) {
    const t = e, l = n, o = i(() => t.modelValue === t.trueValue), s = () => {
      if (t.disabled || t.loading || t.readonly) return;
      const w = o.value ? t.falseValue : t.trueValue;
      l("update:modelValue", w), l("change", w);
    }, h = i(() => {
      if (t.inset) {
        const z = {
          xs: "w-8 h-4",
          sm: "w-10 h-5",
          md: "w-12 h-6",
          lg: "w-14 h-7",
          xl: "w-16 h-8"
        };
        return z[t.size] || z.md;
      }
      const w = {
        xs: "w-7 h-4",
        sm: "w-9 h-5",
        md: "w-11 h-6",
        lg: "w-13 h-7",
        xl: "w-15 h-8"
      };
      return w[t.size] || w.md;
    }), g = i(() => {
      const w = {
        xs: "w-3 h-3",
        sm: "w-4 h-4",
        md: "w-5 h-5",
        lg: "w-6 h-6",
        xl: "w-7 h-7"
      };
      return w[t.size] || w.md;
    }), k = i(() => {
      const w = {
        xs: o.value ? "translate-x-3.5" : "translate-x-0.5",
        sm: o.value ? "translate-x-4.5" : "translate-x-0.5",
        md: o.value ? "translate-x-5.5" : "translate-x-0.5",
        lg: o.value ? "translate-x-6.5" : "translate-x-0.5",
        xl: o.value ? "translate-x-7.5" : "translate-x-0.5"
      }, z = {
        xs: "top-0.5",
        sm: "top-0.5",
        md: "top-0.5",
        lg: "top-0.5",
        xl: "top-0.5"
      };
      return `${w[t.size] || w.md} ${z[t.size] || z.md}`;
    }), $ = i(() => {
      const w = {
        xs: "w-2 h-2",
        sm: "w-2.5 h-2.5",
        md: "w-3 h-3",
        lg: "w-3.5 h-3.5",
        xl: "w-4 h-4"
      };
      return w[t.size] || w.md;
    }), y = i(() => {
      const w = {
        xs: "w-2 h-2",
        sm: "w-2.5 h-2.5",
        md: "w-3 h-3",
        lg: "w-3.5 h-3.5",
        xl: "w-4 h-4"
      };
      return w[t.size] || w.md;
    }), b = i(() => {
      const w = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg"
      };
      return w[t.size] || w.md;
    }), f = i(() => {
      const w = {
        xs: "text-xs",
        sm: "text-xs",
        md: "text-xs",
        lg: "text-sm",
        xl: "text-base"
      };
      return w[t.size] || w.md;
    }), u = i(() => {
      const w = {
        primary: "bg-primary",
        success: "bg-green-500",
        warning: "bg-yellow-500",
        danger: "bg-red-500",
        info: "bg-blue-500"
      };
      return w[t.color] || w.primary;
    }), d = i(() => {
      const w = {
        primary: "text-primary",
        success: "text-green-500",
        warning: "text-yellow-500",
        danger: "text-red-500",
        info: "text-blue-500"
      };
      return w[t.color] || w.primary;
    }), S = i(() => t.error ? o.value ? "bg-red-500" : "bg-red-200 dark:bg-red-900/30" : t.disabled || t.loading ? o.value ? "bg-gray-400 dark:bg-gray-600" : "bg-gray-200 dark:bg-gray-700" : o.value ? u.value : "bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600");
    return (w, z) => (r(), a("div", {
      class: c(["relative", e.margin])
    }, [
      m("label", {
        class: c([
          "inline-flex items-center gap-3 cursor-pointer select-none group",
          e.disabled || e.loading ? "opacity-50 cursor-not-allowed" : "",
          e.labelPosition === "left" ? "flex-row-reverse" : "",
          e.reverse ? "justify-between w-full" : ""
        ]),
        onClick: oe(s, ["prevent"])
      }, [
        m("div", {
          class: c([
            "relative inline-flex flex-shrink-0 transition-colors duration-200 ease-in-out rounded-full",
            h.value,
            S.value,
            !e.disabled && !e.loading ? "cursor-pointer" : "cursor-not-allowed"
          ])
        }, [
          m("span", {
            class: c([
              "ui-switch-thumb absolute inline-flex items-center justify-center bg-white rounded-full shadow-md transition-all duration-200 ease-in-out",
              g.value,
              k.value
            ])
          }, [
            e.loading ? (r(), a("svg", {
              key: 0,
              class: c(["animate-spin text-gray-400", $.value]),
              xmlns: "http://www.w3.org/2000/svg",
              fill: "none",
              viewBox: "0 0 24 24"
            }, [...z[0] || (z[0] = [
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
            ])], 2)) : p("", !0),
            K(Be, { name: "fade" }, {
              default: le(() => [
                o.value && !e.loading && e.showIcons ? (r(), a("svg", {
                  key: 0,
                  class: c([$.value, d.value]),
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24"
                }, [...z[1] || (z[1] = [
                  m("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "3",
                    d: "M5 13l4 4L19 7"
                  }, null, -1)
                ])], 2)) : p("", !0)
              ]),
              _: 1
            }),
            K(Be, { name: "fade" }, {
              default: le(() => [
                !o.value && !e.loading && e.showIcons ? (r(), a("svg", {
                  key: 0,
                  class: c([$.value, "text-gray-400"]),
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24"
                }, [...z[2] || (z[2] = [
                  m("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "3",
                    d: "M6 18L18 6M6 6l12 12"
                  }, null, -1)
                ])], 2)) : p("", !0)
              ]),
              _: 1
            })
          ], 2),
          e.inset ? (r(), a("span", Ul, [
            m("span", {
              class: c(["transition-opacity duration-200", o.value ? "opacity-100" : "opacity-0"])
            }, [
              (r(), a("svg", {
                class: c([y.value, "text-white"]),
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [...z[3] || (z[3] = [
                m("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "3",
                  d: "M5 13l4 4L19 7"
                }, null, -1)
              ])], 2))
            ], 2),
            m("span", {
              class: c(["transition-opacity duration-200", o.value ? "opacity-0" : "opacity-100"])
            }, [
              (r(), a("svg", {
                class: c([y.value, "text-gray-400"]),
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [...z[4] || (z[4] = [
                m("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "3",
                  d: "M6 18L18 6M6 6l12 12"
                }, null, -1)
              ])], 2))
            ], 2)
          ])) : p("", !0)
        ], 2),
        e.label || e.description || w.$slots.default ? (r(), a("div", Hl, [
          e.label || w.$slots.default ? (r(), a("span", {
            key: 0,
            class: c([
              "ui-text-primary leading-tight transition-colors",
              b.value,
              !e.disabled && !e.loading ? "group-hover:text-primary" : ""
            ])
          }, [
            M(w.$slots, "default", {}, () => [
              he(B(e.label), 1)
            ], !0),
            e.required ? (r(), a("span", Wl, "*")) : p("", !0)
          ], 2)) : p("", !0),
          e.description ? (r(), a("span", {
            key: 1,
            class: c([
              "ui-text-secondary mt-0.5",
              f.value
            ])
          }, B(e.description), 3)) : p("", !0)
        ])) : p("", !0)
      ], 2),
      e.error ? (r(), a("p", Fl, [
        z[5] || (z[5] = m("svg", {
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
        he(" " + B(typeof e.error == "string" ? e.error : ""), 1)
      ])) : p("", !0),
      e.hint && !e.error ? (r(), a("p", ql, B(e.hint), 1)) : p("", !0)
    ], 2));
  }
}, Gl = /* @__PURE__ */ me(Kl, [["__scopeId", "data-v-838475f5"]]), Yl = ["src", "alt"], Xl = { key: 0 }, Jl = {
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
  setup(e, { emit: n }) {
    const t = e, l = n, o = T(!1), s = i(() => {
      const x = {
        xs: "w-6 h-6 text-xs",
        sm: "w-8 h-8 text-sm",
        md: "w-10 h-10 text-base",
        lg: "w-12 h-12 text-lg",
        xl: "w-16 h-16 text-xl",
        "2xl": "w-20 h-20 text-2xl"
      };
      return x[t.size] || x.md;
    }), h = i(() => {
      const x = {
        xs: "text-[10px]",
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg",
        "2xl": "text-xl"
      };
      return x[t.size] || x.md;
    }), g = {
      xs: 14,
      sm: 16,
      md: 20,
      lg: 24,
      xl: 30,
      "2xl": 36
    }, k = i(() => {
      const x = {
        default: "bg-color-3 text-ui-text-color",
        primary: "bg-primary text-white",
        secondary: "bg-secondary text-white",
        success: "bg-success text-white",
        error: "bg-error text-white",
        warning: "bg-warning text-white",
        info: "bg-info text-white",
        gradient: "bg-gradient-to-br from-primary to-secondary text-white"
      };
      return x[t.variant] || x.default;
    }), $ = i(() => {
      const x = {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        full: "rounded-full",
        square: "rounded-none"
      };
      return x[t.rounded] || x.full;
    }), y = i(() => {
      if (!t.bordered) return "";
      const x = {
        primary: "ring-primary",
        secondary: "ring-secondary",
        success: "ring-success",
        error: "ring-error",
        warning: "ring-warning",
        info: "ring-info",
        default: "ring-color-4"
      };
      return x[t.borderColor] || x.primary;
    }), b = i(() => {
      const x = {
        xs: "w-2 h-2",
        sm: "w-2.5 h-2.5",
        md: "w-3 h-3",
        lg: "w-3.5 h-3.5",
        xl: "w-4 h-4",
        "2xl": "w-5 h-5"
      };
      if (t.badge) {
        const E = {
          xs: "w-4 h-4 min-w-[16px]",
          sm: "w-5 h-5 min-w-[20px]",
          md: "w-6 h-6 min-w-[24px]",
          lg: "w-7 h-7 min-w-[28px]",
          xl: "w-8 h-8 min-w-[32px]",
          "2xl": "w-9 h-9 min-w-[36px]"
        };
        return E[t.size] || E.md;
      }
      return x[t.size] || x.md;
    }), f = i(() => {
      const x = {
        "top-left": "-top-0.5 -left-0.5",
        "top-right": "-top-0.5 -right-0.5",
        "bottom-left": "-bottom-0.5 -left-0.5",
        "bottom-right": "-bottom-0.5 -right-0.5"
      };
      return x[t.dotPosition] || x["bottom-right"];
    }), u = i(() => {
      const x = {
        success: "bg-success",
        error: "bg-error",
        warning: "bg-warning",
        info: "bg-info",
        primary: "bg-primary",
        secondary: "bg-secondary"
      };
      return x[t.dotColor] || x.success;
    }), d = i(() => ({
      border: "2px solid var(--bg-color)"
    })), S = i(() => {
      if (t.initials) return t.initials.slice(0, 2);
      if (t.name) {
        const x = t.name.trim().split(" ");
        return x.length >= 2 ? (x[0][0] + x[x.length - 1][0]).toUpperCase() : x[0].slice(0, 2).toUpperCase();
      }
      return "";
    }), w = (x) => {
      o.value = !0, l("image-error", x);
    }, z = (x) => {
      t.clickable && l("click", x);
    };
    return (x, E) => {
      const P = Se("Icon");
      return r(), a("div", {
        class: c([
          "inline-flex items-center justify-center flex-shrink-0 relative",
          "font-medium select-none overflow-hidden",
          s.value,
          k.value,
          $.value,
          e.bordered && "ring-2 ring-offset-2",
          y.value,
          e.clickable && "cursor-pointer hover:opacity-80 transition-opacity",
          e.containerClass
        ]),
        style: ce(e.containerStyle),
        onClick: z
      }, [
        e.src && !o.value ? (r(), a("img", {
          key: 0,
          src: e.src,
          alt: e.alt,
          class: c(["w-full h-full object-cover", e.imageClass]),
          onError: w
        }, null, 42, Yl)) : e.icon ? (r(), _(P, {
          key: 1,
          name: e.icon,
          size: g[t.size],
          color: "text-current"
        }, null, 8, ["name", "size"])) : e.initials || e.name ? (r(), a("span", {
          key: 2,
          class: c(["uppercase font-semibold", h.value])
        }, B(S.value), 3)) : (r(), _(P, {
          key: 3,
          name: "user",
          size: g[t.size],
          color: "text-current"
        }, null, 8, ["size"])),
        e.dot || e.badge ? (r(), a("span", {
          key: 4,
          class: c([
            "absolute rounded-full",
            f.value,
            b.value,
            u.value,
            e.badge && "flex items-center justify-center text-xs font-bold text-white"
          ]),
          style: ce(d.value)
        }, [
          e.badge ? (r(), a("span", Xl, B(e.badge), 1)) : p("", !0)
        ], 6)) : p("", !0),
        M(x.$slots, "default", {}, void 0, !0)
      ], 6);
    };
  }
}, Nt = /* @__PURE__ */ me(Jl, [["__scopeId", "data-v-a1aef5d2"]]), Ql = ["dir"], Zl = {
  key: 0,
  class: "relative"
}, _l = ["onClick"], en = {
  key: 0,
  class: "mr-2"
}, tn = {
  class: "md:hidden vts-border-sm",
  style: { backgroundColor: "var(--vts-color-surfaceElevated)", borderColor: "var(--vts-color-divider)" }
}, ln = { class: "vts-px-2 vts-pt-2 vts-pb-3 vts-space-y-1" }, nn = {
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
    rtl: { type: Boolean, default: De.value },
    dense: Boolean,
    collapseOnScroll: Boolean
  },
  setup(e) {
    const n = e, t = be("layout", null), l = T(null), o = T(0);
    function s() {
      l.value && (o.value = l.value.getBoundingClientRect().height, t && t.register("appBar", n.id, {
        height: o.value,
        dense: n.dense
      }));
    }
    Le(() => {
      s();
      const C = new ResizeObserver(s);
      l.value && C.observe(l.value), n.collapseOnScroll && window.addEventListener("scroll", k, { passive: !0 }), Pe(() => {
        C.disconnect(), n.collapseOnScroll && window.removeEventListener("scroll", k), t && t.unregister("appBar", n.id);
      });
    });
    let h = 0;
    const g = T("");
    function k() {
      const C = window.scrollY, q = C - h;
      h = C, C > 0 && q > 0 ? g.value = "-translate-y-12 opacity-95" : g.value = "";
    }
    const $ = i(() => n.rtl ? ["actions", "nav", "prepend"] : ["prepend", "nav", "actions"]), y = i(() => n.rtl ? "flex-row-reverse" : "flex-row"), b = i(() => n.rtl ? "mr-2" : ""), f = i(() => n.rtl ? "mr-2" : "ml-2"), u = i(() => {
      const C = n.titleAlign;
      return n.rtl ? {
        center: "justify-center text-center w-full",
        left: "justify-end text-right w-full",
        right: ""
      }[C] : {
        center: "justify-center text-center w-full",
        right: "justify-end text-right w-full",
        left: ""
      }[C];
    }), d = i(
      () => n.rtl ? "hidden md:flex md:mr-6 md:space-x-4 items-center" : "hidden md:flex md:ml-6 md:space-x-4 items-center"
    ), S = i(() => n.rtl ? "space-x-2 space-x-reverse" : "space-x-2"), w = i(() => n.rtl ? "left-0" : "right-0"), z = T(!1), x = () => z.value = !z.value, E = i(() => n.shadow ? n.shadow : n.elevation ? `shadow-${n.elevation}` : ""), P = i(() => typeof n.zIndex == "string" && n.zIndex.startsWith("z-") ? n.zIndex : "z-30"), R = i(() => typeof n.zIndex == "number" ? { zIndex: n.zIndex } : void 0), ne = i(() => n.dense ? "py-1" : ""), ee = T(!1);
    return (C, q) => {
      const re = Se("Icon");
      return r(), a("header", {
        ref_key: "el",
        ref: l,
        "data-component": "appbar",
        dir: e.rtl ? "rtl" : "ltr",
        class: c([
          "w-full flex flex-col transition-transform duration-300 bg-color-1",
          P.value,
          e.fixed ? "fixed top-0 left-0" : e.floating ? "absolute top-0 left-1/2 -translate-x-1/2 rounded-xl shadow-lg" : "relative",
          E.value,
          e.hidden ? "hidden" : "",
          e.color,
          e.bd,
          e.p,
          e.m,
          e.customClass,
          ne.value,
          g.value
        ]),
        style: ce([e.customStyle, R.value])
      }, [
        m("div", {
          class: c(["w-full flex items-center justify-between", y.value, e.dense ? "h-12" : "h-16"])
        }, [
          (r(!0), a(ie, null, ve($.value, (D) => (r(), a(ie, { key: D }, [
            D === "prepend" ? (r(), a("div", {
              key: 0,
              class: c(["flex items-center", b.value])
            }, [
              M(C.$slots, "prepend"),
              e.drawer || e.menu ? (r(), a("button", {
                key: 0,
                onClick: q[0] || (q[0] = (j) => C.$emit("toggle-drawer")),
                class: "inline-flex items-center justify-center .vts-pa-2 rounded-md"
              }, [
                M(C.$slots, "drawer-icon", {}, () => [
                  K(re, {
                    name: "bars-3",
                    size: "24",
                    color: "text-gray-600"
                  })
                ])
              ])) : p("", !0),
              m("div", {
                class: c(["flex-shrink-0 flex items-center", f.value, u.value])
              }, [
                M(C.$slots, "title", {}, () => [
                  m("span", {
                    class: c(["font-semibold", e.titleClass])
                  }, B(e.title), 3)
                ])
              ], 2)
            ], 2)) : p("", !0),
            D === "nav" ? (r(), a("nav", {
              key: 1,
              class: c(d.value)
            }, [
              M(C.$slots, "nav")
            ], 2)) : p("", !0),
            D === "actions" ? (r(), a("div", {
              key: 2,
              class: c(["flex items-center", S.value])
            }, [
              M(C.$slots, "actions"),
              e.overflowActions.length ? (r(), a("div", Zl, [
                m("button", {
                  onClick: x,
                  class: "p-2 rounded-md hover:bg-black/5 dark:hover:bg-white/10"
                }, [
                  K(re, {
                    name: "ellipsis-vertical",
                    size: "20"
                  })
                ]),
                z.value ? (r(), a("div", {
                  key: 0,
                  class: c(["absolute vts-mt-2 w-40 rounded shadow-lg z-50 bg-color-1", w.value])
                }, [
                  m("ul", null, [
                    (r(!0), a(ie, null, ve(e.overflowActions, (j, J) => (r(), a("li", { key: J }, [
                      m("button", {
                        onClick: j.onClick,
                        class: "w-full flex gap-2 text-left px-4 py-2 hover:bg-color-2"
                      }, [
                        j.icon ? (r(), a("span", en, [
                          K(re, {
                            name: j.icon
                          }, null, 8, ["name"])
                        ])) : p("", !0),
                        he(" " + B(j.label), 1)
                      ], 8, _l)
                    ]))), 128))
                  ])
                ], 2)) : p("", !0)
              ])) : p("", !0),
              M(C.$slots, "append")
            ], 2)) : p("", !0)
          ], 64))), 128))
        ], 2),
        Ee(m("div", tn, [
          m("div", ln, [
            M(C.$slots, "mobile-nav")
          ])
        ], 512), [
          [qe, ee.value]
        ])
      ], 14, Ql);
    };
  }
}, rn = {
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
  setup(e, { emit: n }) {
    const t = e, l = n, o = i(() => {
      if (t.rounded === "full") {
        const w = {
          xs: "w-[18px] h-[18px] text-[10px] p-0",
          sm: "w-[20px] h-[20px] text-[10px] p-0",
          md: "w-[24px] h-[24px] text-xs p-0",
          lg: "w-[28px] h-[28px] text-sm p-0",
          xl: "w-[32px] h-[32px] text-base p-0"
        };
        return w[t.size] || w.md;
      }
      const S = {
        xs: "px-1.5 py-0.5 text-[10px] gap-0.5",
        sm: "px-2 py-0.5 text-xs gap-1",
        md: "px-2.5 py-1 text-sm gap-1",
        lg: "px-3 py-1.5 text-base gap-1.5",
        xl: "px-4 py-2 text-lg gap-2"
      };
      return S[t.size] || S.md;
    }), s = i(() => {
      const S = {
        xs: 10,
        sm: 12,
        md: 14,
        lg: 16,
        xl: 20
      };
      return S[t.size] || S.md;
    }), h = i(() => {
      const S = {
        xs: "w-1 h-1",
        sm: "w-1.5 h-1.5",
        md: "w-2 h-2",
        lg: "w-2.5 h-2.5",
        xl: "w-3 h-3"
      };
      return S[t.size] || S.md;
    }), g = i(() => {
      const S = {
        xs: "w-3 h-3",
        sm: "w-3.5 h-3.5",
        md: "w-4 h-4",
        lg: "w-5 h-5",
        xl: "w-6 h-6"
      };
      return S[t.size] || S.md;
    }), k = i(() => {
      const S = {
        default: "bg-color-3 text-ui-text-color",
        primary: "bg-primary text-white",
        secondary: "bg-secondary text-white",
        success: "bg-success text-white",
        error: "bg-error text-white",
        warning: "bg-warning text-white",
        info: "bg-info text-white",
        outline: "bg-transparent text-ui-text-color border border-color"
      };
      return S[t.variant] || S.default;
    }), $ = i(() => {
      const S = {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        full: "rounded-full",
        pill: "rounded-full"
      };
      return S[t.rounded] || S.md;
    }), y = i(() => {
      if (!t.bordered) return "";
      const S = {
        default: "ring-color-4",
        primary: "ring-primary",
        secondary: "ring-secondary",
        success: "ring-success",
        error: "ring-error",
        warning: "ring-warning",
        info: "ring-info",
        outline: "ring-color"
      };
      return S[t.variant] || S.default;
    }), b = i(() => t.dotColor && {
      primary: "bg-primary",
      secondary: "bg-secondary",
      success: "bg-success",
      error: "bg-error",
      warning: "bg-warning",
      info: "bg-info"
    }[t.dotColor] || "bg-current"), f = i(() => t.uppercase ? "uppercase" : ""), u = (S) => {
      t.clickable && l("click", S);
    }, d = (S) => {
      l("close", S);
    };
    return (S, w) => {
      const z = Se("Icon");
      return r(), a("span", {
        class: c([
          "inline-flex items-center justify-center font-medium transition-all",
          o.value,
          k.value,
          $.value,
          e.bordered && "ring-1 ring-offset-1",
          y.value,
          e.clickable && "cursor-pointer hover:opacity-80",
          e.dot && "ps-1.5",
          e.containerClass
        ]),
        style: ce(e.containerStyle),
        onClick: u
      }, [
        e.dot ? (r(), a("span", {
          key: 0,
          class: c([
            "rounded-full me-1.5",
            h.value,
            b.value
          ])
        }, null, 2)) : p("", !0),
        e.icon && e.iconPosition === "left" ? (r(), _(z, {
          key: 1,
          name: e.icon,
          type: e.iconType,
          size: s.value,
          class: c(["flex-shrink-0", e.content && "me-1"])
        }, null, 8, ["name", "type", "size", "class"])) : p("", !0),
        e.content || S.$slots.default ? (r(), a("span", {
          key: 2,
          class: c(f.value)
        }, [
          M(S.$slots, "default", {}, () => [
            he(B(e.content), 1)
          ], !0)
        ], 2)) : p("", !0),
        e.icon && e.iconPosition === "right" ? (r(), _(z, {
          key: 3,
          name: e.icon,
          type: e.iconType,
          size: s.value,
          class: c(["flex-shrink-0", e.content && "ms-1"])
        }, null, 8, ["name", "type", "size", "class"])) : p("", !0),
        e.closeable ? (r(), a("button", {
          key: 4,
          type: "button",
          onClick: oe(d, ["stop"]),
          class: c([
            "ms-1 flex-shrink-0 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors",
            g.value
          ]),
          "aria-label": "Remove badge"
        }, [
          K(z, {
            name: "x-mark",
            type: e.iconType,
            size: s.value
          }, null, 8, ["type", "size"])
        ], 2)) : p("", !0)
      ], 6);
    };
  }
}, an = /* @__PURE__ */ me(rn, [["__scopeId", "data-v-06308207"]]), on = {
  key: 0,
  class: "flex-shrink-0"
}, sn = {
  key: 0,
  fill: "currentColor",
  viewBox: "0 0 20 20",
  class: "h-5 w-5"
}, dn = {
  key: 1,
  fill: "currentColor",
  viewBox: "0 0 20 20",
  class: "h-5 w-5"
}, un = {
  key: 2,
  fill: "currentColor",
  viewBox: "0 0 20 20",
  class: "h-5 w-5"
}, cn = {
  key: 3,
  fill: "currentColor",
  viewBox: "0 0 20 20",
  class: "h-5 w-5"
}, fn = { class: "flex-1 min-w-0" }, gn = {
  key: 1,
  class: "flex items-center gap-2"
}, mn = {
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
    rounded: { type: String, default: () => Ve("Banner", "rounded") },
    // none | sm | md | lg
    elevation: { type: Boolean, default: !0 },
    outlined: { type: Boolean, default: !1 },
    dense: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "close", "dismiss"],
  setup(e, { expose: n, emit: t }) {
    const l = e, o = t, s = T(l.modelValue), h = T(100);
    let g = null, k = null;
    pe(() => l.modelValue, (P) => {
      s.value = P, P && l.timeout && x();
    });
    const $ = i(() => l.icon), y = i(() => {
      const P = [
        "w-full relative overflow-hidden",
        l.sticky ? "sticky z-50" : "relative"
      ];
      l.sticky && P.push(l.position === "bottom" ? "bottom-0" : "top-0");
      const R = {
        default: "bg-background border-border text-foreground",
        // Dark mode: a faint tint of the colour on the dark surface, with light text
        info: "bg-blue-50 border-blue-200 text-blue-900 dark:bg-blue-500/10 dark:border-blue-500/30 dark:text-blue-200",
        success: "bg-green-50 border-green-200 text-green-900 dark:bg-green-500/10 dark:border-green-500/30 dark:text-green-200",
        warning: "bg-yellow-50 border-yellow-200 text-yellow-600 dark:bg-yellow-500/10 dark:border-yellow-500/30 dark:text-yellow-200",
        error: "bg-red-50 border-red-200 text-red-900 dark:bg-red-500/10 dark:border-red-500/30 dark:text-red-200"
      };
      return P.push(R[l.variant]), l.outlined ? P.push("border-t-4") : P.push("border-t"), l.elevation && P.push("shadow-md"), P.push(Ie[l.rounded]), P;
    }), b = i(() => [
      "flex items-start gap-3",
      l.dense ? "p-3" : "p-4"
    ]), f = i(() => [
      "font-semibold",
      l.dense ? "text-sm" : "text-base"
    ]), u = i(() => [
      l.dense ? "text-xs" : "text-sm",
      "mt-1"
    ]), d = i(() => [
      "flex-shrink-0 rounded-md p-1.5",
      "hover:bg-black/5 dark:hover:bg-white/10",
      "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
      "transition-colors"
    ]), S = i(() => [
      "absolute bottom-0 start-0 h-1 transition-all duration-100",
      {
        default: "bg-gray-400",
        info: "bg-blue-400",
        success: "bg-green-400",
        warning: "bg-yellow-400",
        error: "bg-red-400"
      }[l.variant]
    ]), w = i(() => ({
      width: `${h.value}%`
    })), z = () => {
      s.value = !1, o("update:modelValue", !1), o("close"), E();
    }, x = () => {
      if (!l.timeout) return;
      E();
      const P = Date.now(), R = l.timeout;
      l.showProgress && (k = setInterval(() => {
        const ne = Date.now() - P;
        h.value = Math.max(0, 100 - ne / R * 100);
      }, 10)), g = setTimeout(() => {
        z(), o("dismiss");
      }, l.timeout);
    }, E = () => {
      g && (clearTimeout(g), g = null), k && (clearInterval(k), k = null), h.value = 100;
    };
    return Le(() => {
      s.value && l.timeout && x();
    }), Pe(() => {
      E();
    }), n({ close: z }), (P, R) => (r(), _(Be, {
      "enter-active-class": "transition ease-out duration-300",
      "enter-from-class": "transform translate-y-[-100%] opacity-0",
      "enter-to-class": "transform translate-y-0 opacity-100",
      "leave-active-class": "transition ease-in duration-200",
      "leave-from-class": "transform translate-y-0 opacity-100",
      "leave-to-class": "transform translate-y-[-100%] opacity-0"
    }, {
      default: le(() => [
        s.value ? (r(), a("div", {
          key: 0,
          class: c(y.value),
          role: "alert"
        }, [
          m("div", {
            class: c(b.value)
          }, [
            P.$slots.prepend || $.value ? (r(), a("div", on, [
              M(P.$slots, "prepend", {}, () => [
                $.value === "info" ? (r(), a("svg", sn, [...R[0] || (R[0] = [
                  m("path", {
                    "fill-rule": "evenodd",
                    d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z",
                    "clip-rule": "evenodd"
                  }, null, -1)
                ])])) : $.value === "success" ? (r(), a("svg", dn, [...R[1] || (R[1] = [
                  m("path", {
                    "fill-rule": "evenodd",
                    d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z",
                    "clip-rule": "evenodd"
                  }, null, -1)
                ])])) : $.value === "warning" ? (r(), a("svg", un, [...R[2] || (R[2] = [
                  m("path", {
                    "fill-rule": "evenodd",
                    d: "M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z",
                    "clip-rule": "evenodd"
                  }, null, -1)
                ])])) : $.value === "error" ? (r(), a("svg", cn, [...R[3] || (R[3] = [
                  m("path", {
                    "fill-rule": "evenodd",
                    d: "M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z",
                    "clip-rule": "evenodd"
                  }, null, -1)
                ])])) : p("", !0)
              ], !0)
            ])) : p("", !0),
            m("div", fn, [
              e.title || P.$slots.title ? (r(), a("div", {
                key: 0,
                class: c(f.value)
              }, [
                M(P.$slots, "title", {}, () => [
                  he(B(e.title), 1)
                ], !0)
              ], 2)) : p("", !0),
              e.message || P.$slots.default ? (r(), a("div", {
                key: 1,
                class: c(u.value)
              }, [
                M(P.$slots, "default", {}, () => [
                  he(B(e.message), 1)
                ], !0)
              ], 2)) : p("", !0)
            ]),
            P.$slots.actions || e.closeable ? (r(), a("div", gn, [
              M(P.$slots, "actions", {}, void 0, !0),
              e.closeable ? (r(), a("button", {
                key: 0,
                onClick: z,
                class: c(d.value),
                "aria-label": "Close banner"
              }, [...R[4] || (R[4] = [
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
              ])], 2)) : p("", !0)
            ])) : p("", !0)
          ], 2),
          e.timeout && e.showProgress ? (r(), a("div", {
            key: 0,
            class: c(S.value),
            style: ce(w.value)
          }, null, 6)) : p("", !0)
        ], 2)) : p("", !0)
      ]),
      _: 3
    }));
  }
}, vn = /* @__PURE__ */ me(mn, [["__scopeId", "data-v-97be5f7f"]]), yn = ["aria-label"], pn = {
  key: 0,
  class: "flex items-center"
}, hn = ["href"], bn = { key: 1 }, xn = ["href", "onClick"], wn = ["aria-current"], kn = { key: 1 }, Sn = {
  __name: "Breadcrumbs",
  props: {
    items: {
      type: Array,
      required: !0,
      validator: (e) => e.every((n) => n.label)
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
  setup(e, { emit: n }) {
    const t = e, l = n, o = i(() => {
      const y = {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base"
      };
      return y[t.size] || y.md;
    }), s = i(() => {
      const y = {
        sm: "gap-1",
        md: "gap-2",
        lg: "gap-3"
      };
      return y[t.size] || y.md;
    }), h = i(() => {
      const y = {
        default: "text-ui-text-secondary hover:underline",
        muted: "text-ui-text-secondary/70 hover:text-ui-text-secondary hover:underline",
        bold: "text-ui-text-color font-medium hover:underline"
      };
      return y[t.variant] || y.default;
    }), g = i(() => {
      const y = {
        default: "text-ui-text-color font-medium",
        muted: "text-ui-text-secondary",
        bold: "text-ui-text-color font-semibold"
      };
      return y[t.variant] || y.default;
    }), k = i(() => "text-ui-text-secondary/50"), $ = (y, b) => {
      y.disabled || (l("item-click", { item: y, index: b }), l("click", { item: y, index: b }));
    };
    return (y, b) => {
      const f = Se("Icon");
      return r(), a("nav", {
        "aria-label": e.ariaLabel,
        class: c([
          "flex items-center",
          e.containerClass
        ]),
        style: ce(e.containerStyle)
      }, [
        m("ol", {
          class: c([
            "flex items-center flex-wrap",
            o.value,
            s.value
          ])
        }, [
          e.showHome ? (r(), a("li", pn, [
            m("a", {
              href: e.homeHref,
              onClick: b[0] || (b[0] = oe((u) => $({ label: "Home", href: e.homeHref, icon: e.homeIcon }, 0), ["prevent"])),
              class: c([
                "inline-flex items-center transition-colors",
                h.value,
                "hover:text-primary"
              ])
            }, [
              K(f, {
                name: e.homeIcon,
                size: 16,
                color: "text-current"
              }, null, 8, ["name"])
            ], 10, hn),
            m("span", {
              class: c(["mx-2", k.value])
            }, [
              e.separatorIcon ? (r(), _(f, {
                key: 0,
                name: e.separatorIcon,
                class: "rtl:-scale-x-100",
                size: 12,
                color: "text-current"
              }, null, 8, ["name"])) : (r(), a("span", bn, B(e.separator), 1))
            ], 2)
          ])) : p("", !0),
          (r(!0), a(ie, null, ve(e.items, (u, d) => (r(), a("li", {
            key: d,
            class: "flex items-center"
          }, [
            M(y.$slots, "item", {
              item: u,
              index: d,
              isLast: d === e.items.length - 1
            }, () => [
              d !== e.items.length - 1 && !u.disabled ? (r(), a("a", {
                key: 0,
                href: u.href || "#",
                onClick: oe((S) => $(u, d), ["prevent"]),
                class: c([
                  "inline-flex items-center gap-2 transition-colors",
                  h.value,
                  "hover:text-primary",
                  u.class
                ])
              }, [
                u.icon ? (r(), _(f, {
                  key: 0,
                  name: u.icon,
                  size: 14,
                  color: "text-current"
                }, null, 8, ["name"])) : p("", !0),
                m("span", null, B(u.label), 1)
              ], 10, xn)) : (r(), a("span", {
                key: 1,
                class: c([
                  "inline-flex items-center gap-2",
                  g.value,
                  u.disabled && "opacity-50 cursor-not-allowed",
                  u.class
                ]),
                "aria-current": d === e.items.length - 1 ? "page" : void 0
              }, [
                u.icon ? (r(), _(f, {
                  key: 0,
                  name: u.icon,
                  size: 14,
                  color: "text-current"
                }, null, 8, ["name"])) : p("", !0),
                m("span", {
                  class: c(e.truncate && "truncate max-w-[200px]")
                }, B(u.label), 3)
              ], 10, wn))
            ], !0),
            d !== e.items.length - 1 ? (r(), a("span", {
              key: 0,
              class: c(["mx-2", k.value]),
              "aria-hidden": "true"
            }, [
              M(y.$slots, "separator", {}, () => [
                e.separatorIcon ? (r(), _(f, {
                  key: 0,
                  name: e.separatorIcon,
                  class: "rtl:-scale-x-100",
                  size: 12,
                  color: "text-current"
                }, null, 8, ["name"])) : (r(), a("span", kn, B(e.separator), 1))
              ], !0)
            ], 2)) : p("", !0)
          ]))), 128))
        ], 2)
      ], 14, yn);
    };
  }
}, Cn = /* @__PURE__ */ me(Sn, [["__scopeId", "data-v-e2ab866e"]]), $n = ["dir"], zn = {
  key: 0,
  class: "rr"
}, Bn = {
  __name: "Card",
  props: {
    //main card props
    lang: { type: String, default: "" },
    labels: { type: [String, Object], default: () => ({
      en: {
        title: "",
        body: "",
        footer: ""
      },
      dv: {
        title: "",
        body: "",
        footer: ""
      }
    }) },
    id: { type: String, default: "" },
    width: { type: String, default: "w-[300px] md:w-full" },
    title: { type: [String, Object], default: "" },
    cardClass: { type: [String, Object], default: "" },
    overflow: { type: String, default: "overflow-auto" },
    bg: { type: String, default: "ui-bg-color" },
    border: { type: String, default: "ui-border-color" },
    rounded: { type: String, default: () => Ve("Card", "rounded") },
    shadow: { type: String, default: "" },
    dir: { type: String, default: "" },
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
    const { language: n } = be("i18n", { language: T("en"), t: (k) => k, setLanguage: () => {
    } }), t = e, l = i(() => {
      let k = "";
      return t.dir == "rtl" || t.lang == "dv" ? k = "rtl" : t.dir == "ltr" || t.lang == "en" ? k = "ltr" : k = "", k;
    }), o = i(() => {
      let k = "";
      return t.lang != "" ? k = t.lang : t.dir == "rtl" ? k = "dv" : t.dir == "ltr" ? k = "en" : k = n.value, console.log("selectLanguage in Card222:", k), k === "dv" ? "dv" : "en";
    });
    et("parentDir", l.value), et("parentLang", o.value);
    const s = i(() => ({
      id: t.id,
      dir: l.value,
      lang: o.value
    })), h = i(() => o.value == "dv" ? "dhivehi" : ""), g = i(() => tt(t.labels, o.value, ""));
    return (k, $) => (r(), a("div", {
      dir: l.value !== "" ? l.value : "",
      class: c([h.value, e.margin, e.border, W(Ie)[e.rounded], e.shadow, e.cardClass, e.width, e.bg, "relative"])
    }, [
      k.$slots.header || e.title || e.labels && (e.labels.en.title !== "" || e.labels.dv.title !== "") ? (r(), a("div", zn, [
        M(k.$slots, "header", {}, () => [
          m("div", {
            class: c([e.headerClass, e.headerBg, e.headerPadding, W(al)[e.rounded], e.headerBd, e.headerText, "overflow-hidden"])
          }, [
            m("h3", {
              class: c([e.titleClass, e.headerTextSize])
            }, B(g.value.title ? g.value.title : t.title), 3)
          ], 2)
        ])
      ])) : p("", !0),
      m("div", {
        class: c([e.bodyClass, e.padding, e.textColor, e.textSize])
      }, [
        M(k.$slots, "default", { attrs: s.value }, () => [
          he(B(g.value.body ? g.value.body : ""), 1)
        ])
      ], 2),
      k.$slots.footer ? (r(), a("div", {
        key: 1,
        class: c([e.footerClass, e.footerBg, e.footerText, e.footerTextSize, e.footerBd, e.footerMargin, e.footerPadding, W(ol)[e.rounded]])
      }, [
        M(k.$slots, "footer", {}, () => [
          he(B(g.value.footer ? g.value.footer : ""), 1)
        ])
      ], 2)) : p("", !0)
    ], 10, $n));
  }
}, Ye = T(null);
function In() {
  function e(l) {
    const o = typeof l == "string" ? { message: l } : l;
    return new Promise((s) => {
      Ye.value = { options: o, resolve: s };
    });
  }
  function n() {
    Ye.value?.resolve(!0), Ye.value = null;
  }
  function t() {
    Ye.value?.resolve(!1), Ye.value = null;
  }
  return { pending: Ye, confirm: e, accept: n, dismiss: t };
}
const Vn = { class: "px-3 pt-6 pb-2 flex flex-col items-center text-center gap-3" }, Tn = {
  key: 0,
  class: "text-base font-semibold leading-snug"
}, Mn = { class: "text-sm ui-text-secondary leading-relaxed" }, Ln = { class: "flex justify-end gap-2 px-3 py-4" }, An = /* @__PURE__ */ Te({
  __name: "ConfirmDialog",
  setup(e) {
    const { pending: n, accept: t, dismiss: l } = In(), o = i(() => !!n.value), s = i(() => n.value?.options.variant ?? "danger"), h = i(() => ({
      danger: "trash",
      warning: "exclamation-triangle",
      info: "information-circle"
    })[s.value] ?? "trash"), g = i(() => ({
      danger: "text-red-500",
      warning: "text-yellow-500",
      info: "text-blue-500"
    })[s.value] ?? "text-red-500"), k = i(() => {
      const y = {
        danger: "bg-red-100 dark:bg-red-900/30",
        warning: "bg-yellow-100 dark:bg-yellow-900/30",
        info: "bg-blue-100 dark:bg-blue-900/30"
      };
      return y[s.value] ?? y.danger;
    }), $ = i(() => ({ danger: "danger", warning: "warning", info: "primary" })[s.value] ?? "danger");
    return (y, b) => {
      const f = Se("Icon"), u = Se("Button"), d = Se("Overlay");
      return r(), _(d, {
        "model-value": o.value,
        persistent: !1,
        width: "md:w-[420px] w-[90vw]",
        "z-index": "z-[200]",
        "onUpdate:modelValue": W(l)
      }, {
        footer: le(() => [
          m("div", Ln, [
            K(u, {
              label: W(n)?.options.cancelLabel ?? "Cancel",
              variant: "outlined",
              color: "gray",
              "prepend-icon": "x-mark",
              size: "sm",
              onClick: W(l)
            }, null, 8, ["label", "onClick"]),
            K(u, {
              label: W(n)?.options.confirmLabel ?? "Confirm",
              color: $.value,
              "prepend-icon": "check",
              size: "sm",
              onClick: W(t)
            }, null, 8, ["label", "color", "onClick"])
          ])
        ]),
        default: le(() => [
          m("div", Vn, [
            m("div", {
              class: c(["flex items-center justify-center w-14 h-14 rounded-full flex-shrink-0", k.value])
            }, [
              K(f, {
                name: h.value,
                size: 28,
                color: g.value
              }, null, 8, ["name", "color"])
            ], 2),
            W(n)?.options.title ? (r(), a("h3", Tn, B(W(n).options.title), 1)) : p("", !0),
            m("p", Mn, B(W(n)?.options.message), 1)
          ])
        ]),
        _: 1
      }, 8, ["model-value", "onUpdate:modelValue"]);
    };
  }
}), Pn = ["aria-orientation"], Dn = {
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
    const n = e, t = it(), l = i(() => !!(n.text || t.default)), o = i(() => n.orientation === "vertical" ? "flex-col h-full" : "flex-row w-full"), s = i(() => {
      if (n.orientation === "vertical") {
        const b = {
          none: "",
          xs: "mx-1",
          sm: "mx-2",
          md: "mx-4",
          lg: "mx-6",
          xl: "mx-8"
        };
        return b[n.spacing] || b.md;
      } else {
        const b = {
          none: "",
          xs: "my-1",
          sm: "my-2",
          md: "my-4",
          lg: "my-6",
          xl: "my-8"
        };
        return b[n.spacing] || b.md;
      }
    }), h = i(() => `${n.inset ? n.orientation === "vertical" ? "my-4" : "mx-4" : ""}`), g = i(() => {
      if (n.orientation === "vertical") {
        const b = {
          thin: "w-px",
          medium: "w-0.5",
          thick: "w-1"
        };
        return b[n.thickness] || b.thin;
      } else {
        const b = {
          thin: "h-px",
          medium: "h-0.5",
          thick: "h-1"
        };
        return b[n.thickness] || b.thin;
      }
    }), k = i(() => {
      const b = {
        default: "bg-color-3 border-color-3",
        dashed: "border-color-3 border-dashed",
        dotted: "border-color-3 border-dotted",
        thick: "bg-color-3 border-color-3",
        gradient: "bg-gradient-to-r from-transparent via-color-3 to-transparent"
      }, f = b[n.variant] || b.default;
      if (n.variant === "dashed" || n.variant === "dotted") {
        const u = n.orientation === "vertical" ? "border-l" : "border-t";
        return `${f} ${u}`;
      }
      return f;
    }), $ = i(() => n.color ? n.variant === "dashed" || n.variant === "dotted" ? { borderColor: n.color } : { backgroundColor: n.color } : {}), y = i(() => {
      const b = n.orientation === "vertical" ? "py-2" : "px-4", f = {
        xs: "text-xs",
        sm: "text-sm",
        base: "text-base",
        lg: "text-lg"
      };
      return `${b} ${f[n.textSize] || f.sm} text-ui-text-secondary font-medium`;
    });
    return (b, f) => (r(), a("div", {
      class: c([
        "flex items-center",
        o.value,
        s.value,
        e.containerClass
      ]),
      style: ce(e.containerStyle),
      role: "separator",
      "aria-orientation": e.orientation
    }, [
      l.value && e.orientation === "horizontal" && e.position === "left" ? (r(), a("div", {
        key: 0,
        class: c(["flex-shrink-0", y.value])
      }, [
        M(b.$slots, "default", {}, () => [
          he(B(e.text), 1)
        ], !0)
      ], 2)) : p("", !0),
      m("div", {
        class: c([
          "flex-grow",
          h.value,
          g.value,
          k.value,
          e.orientation === "vertical" && "h-full"
        ]),
        style: ce($.value)
      }, null, 6),
      l.value && e.orientation === "horizontal" && e.position === "center" ? (r(), a("div", {
        key: 1,
        class: c(["flex-shrink-0", y.value])
      }, [
        M(b.$slots, "default", {}, () => [
          he(B(e.text), 1)
        ], !0)
      ], 2)) : p("", !0),
      l.value && e.orientation === "horizontal" ? (r(), a("div", {
        key: 2,
        class: c([
          "flex-grow",
          h.value,
          g.value,
          k.value
        ]),
        style: ce($.value)
      }, null, 6)) : p("", !0),
      l.value && e.orientation === "horizontal" && e.position === "right" ? (r(), a("div", {
        key: 3,
        class: c(["flex-shrink-0", y.value])
      }, [
        M(b.$slots, "default", {}, () => [
          he(B(e.text), 1)
        ], !0)
      ], 2)) : p("", !0)
    ], 14, Pn));
  }
}, On = /* @__PURE__ */ me(Dn, [["__scopeId", "data-v-3b94e81d"]]), _e = /* @__PURE__ */ Te({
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
    const n = e, t = Jt(), l = (f) => f.replace(/-([a-z])/g, (u, d) => d.toUpperCase()).replace(/(?:^|_|\s|-)(\w)/g, (u, d) => d.toUpperCase()).replace(/Icon$/, "") + "Icon", o = i(() => l(n.name)), s = i(() => {
      const f = Number(n.size);
      return Number.isFinite(f) && f > 0 ? f : null;
    }), h = i(() => {
      if (n.type === "outline") return ["o24"];
      if (n.type === "micro") return ["s16", "s20", "s24"];
      if (n.type === "mini") return ["s20", "s24"];
      const f = s.value;
      if (f !== null) {
        if (f <= 16) return ["s16", "s20", "s24"];
        if (f <= 20) return ["s20", "s24"];
      }
      return ["s24"];
    });
    async function g(f) {
      switch (f) {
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
    const k = i(
      () => ft({
        loader: async () => {
          for (const f of h.value) {
            const u = (await g(f))[o.value];
            if (u) return u;
          }
          throw new Error(`Icon "${o.value}" not found in ${n.type} icons`);
        },
        loadingComponent: ft(
          async () => (await import("./index-CdjTVJ3l.js")).ArrowPathIcon
        ),
        errorComponent: ft(
          async () => (await import("./index-BeQxidt5.js")).ExclamationTriangleIcon
        ),
        delay: 200,
        timeout: 5e3
      })
    ), $ = i(() => {
      if (n.strokeWidth !== void 0 && n.strokeWidth !== null && n.strokeWidth !== "") {
        const u = Number(n.strokeWidth);
        if (Number.isFinite(u) && u > 0) return u;
      }
      if (n.type !== "outline") return null;
      const f = s.value;
      return f === null || f >= 20 ? null : +(1.25 * 24 / f).toFixed(3);
    }), y = (f) => f ? /(?:^|\s)(?:text-|fill-|stroke-|bg-|ring-|border-)/.test(f) : !1, b = i(() => {
      const f = /^\d+(\.\d+)?$/.test(String(n.size)) ? `${n.size}px` : String(n.size), d = ["hero-icon", y(n.color) ? n.color : "", t.class].filter(Boolean), S = typeof t.style == "object" && t.style ? t.style : {}, { class: w, style: z, ...x } = t;
      return {
        ...x,
        class: d,
        style: {
          ...S,
          width: f,
          height: f,
          minWidth: f,
          maxWidth: f,
          minHeight: f,
          maxHeight: f,
          // Read by the .hero-icon > svg rule; overridable per instance.
          ...$.value !== null ? { "--hero-stroke": String($.value) } : {},
          ...y(n.color) ? {} : { color: n.color }
        }
      };
    });
    return (f, u) => (r(), a("span", Qt(Zt(b.value)), [
      (r(), _(Ke(k.value)))
    ], 16));
  }
});
function rt(e, n = () => ({})) {
  const t = T(De.value ? "rtl" : "ltr"), l = T("");
  function o() {
    const g = n();
    let k = g.dir === "rtl" || g.lang === "dv" ? "rtl" : g.dir === "ltr" || g.lang === "en" ? "ltr" : "", $ = g.lang || (g.dir === "rtl" ? "dv" : g.dir === "ltr" ? "en" : "");
    const y = Dt(e);
    y && typeof window < "u" && (k || (k = getComputedStyle(y).direction === "rtl" ? "rtl" : "ltr"), $ || ($ = y.closest("[lang]")?.getAttribute("lang") ?? "")), t.value = k || (De.value ? "rtl" : "ltr"), l.value = $;
  }
  const s = i(() => t.value === "rtl"), h = i(() => ({
    dir: t.value,
    lang: l.value || void 0,
    class: l.value === "dv" ? "dhivehi" : void 0
  }));
  return { dir: t, lang: l, isRtl: s, sync: o, teleportAttrs: h };
}
function Rt() {
  const e = Pt();
  return () => e?.proxy?.$el?.parentElement ?? null;
}
const En = ["aria-hidden"], jn = ["aria-modal", "aria-labelledby"], Nn = { class: "min-w-0 flex-1" }, Rn = {
  key: 0,
  class: "mt-0.5 text-sm ui-text-secondary"
}, Un = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])', Hn = /* @__PURE__ */ Te({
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
    footerClass: {},
    dir: {},
    lang: {}
  },
  emits: ["update:modelValue", "open", "close"],
  setup(e, { emit: n }) {
    const t = e, l = n, o = i({
      get: () => t.modelValue,
      set: (C) => l("update:modelValue", C)
    }), s = T(t.modelValue), { sync: h, isRtl: g, teleportAttrs: k } = rt(Rt(), () => ({ dir: t.dir, lang: t.lang })), $ = T(), y = T(!1), b = `ui-drawer-title-${Math.random().toString(36).slice(2, 9)}`;
    let f = null, u = "";
    const d = i(
      () => t.location === "start" ? g.value ? "right" : "left" : t.location === "end" ? g.value ? "left" : "right" : t.location
    ), S = i(() => d.value === "left" || d.value === "right"), w = i(() => typeof t.size == "number" ? `${t.size}px` : t.size), z = i(
      () => S.value ? { width: `min(${w.value}, 100vw)` } : { height: `min(${w.value}, 100dvh)` }
    ), x = i(() => ({
      right: "inset-y-0 right-0",
      left: "inset-y-0 left-0",
      top: "inset-x-0 top-0",
      bottom: "inset-x-0 bottom-0 rounded-t-2xl"
    })[d.value]), E = i(() => ({
      right: "border-l border-color-3",
      left: "border-r border-color-3",
      top: "border-b border-color-3",
      bottom: "border-t border-color-3"
    })[d.value]);
    function P() {
      o.value = !1;
    }
    function R() {
      if (t.persistent) {
        y.value = !0, setTimeout(() => y.value = !1, 400);
        return;
      }
      P();
    }
    function ne(C) {
      if (C.key === "Escape") {
        C.stopPropagation(), R();
        return;
      }
      if (C.key === "Tab" && $.value) {
        const q = Array.from($.value.querySelectorAll(Un)).filter((j) => j.offsetParent !== null);
        if (!q.length) {
          C.preventDefault();
          return;
        }
        const re = q[0], D = q[q.length - 1];
        C.shiftKey && document.activeElement === re ? (C.preventDefault(), D.focus()) : !C.shiftKey && document.activeElement === D && (C.preventDefault(), re.focus());
      }
    }
    function ee(C) {
      !t.lockScroll || typeof document > "u" || (C ? (u = document.body.style.overflow, document.body.style.overflow = "hidden") : document.body.style.overflow = u);
    }
    return pe(
      () => t.modelValue,
      async (C) => {
        C ? (h(), s.value = !0, f = document.activeElement, ee(!0), l("open"), await Ne(), $.value?.focus()) : (ee(!1), l("close"), f?.focus?.());
      },
      { immediate: !1 }
    ), t.modelValue && typeof document < "u" && ee(!0), Le(() => {
      t.modelValue && h();
    }), Pe(() => {
      t.modelValue && ee(!1);
    }), (C, q) => (r(), _(Xe, {
      to: "body",
      disabled: !e.teleport
    }, [
      s.value ? (r(), a("div", we({ key: 0 }, W(k), {
        class: ["fixed inset-0", [e.zIndex, !e.scrim && "pointer-events-none"]],
        "aria-hidden": !o.value
      }), [
        K(Be, {
          name: "ui-drawer-fade",
          appear: ""
        }, {
          default: le(() => [
            o.value && e.scrim ? (r(), a("div", {
              key: 0,
              class: "absolute inset-0 bg-black/30 backdrop-blur-[1px]",
              onClick: R
            })) : p("", !0)
          ]),
          _: 1
        }),
        K(Be, {
          name: `ui-drawer-${d.value}`,
          appear: "",
          onAfterLeave: q[0] || (q[0] = (re) => s.value = !1)
        }, {
          default: le(() => [
            o.value ? (r(), a("aside", {
              key: 0,
              ref_key: "panel",
              ref: $,
              role: "dialog",
              "aria-modal": e.scrim ? "true" : void 0,
              "aria-labelledby": e.title ? b : void 0,
              tabindex: "-1",
              class: c(["pointer-events-auto absolute flex flex-col ui-bg-color ui-text-color shadow-2xl outline-none", [x.value, E.value, y.value && "animate-shake", e.panelClass]]),
              style: ce(z.value),
              onKeydown: ne
            }, [
              e.title || C.$slots.header || e.closebutton ? (r(), a("header", {
                key: 0,
                class: c(["flex shrink-0 items-center gap-3 border-b border-color-3 px-5 py-4", e.headerClass])
              }, [
                m("div", Nn, [
                  M(C.$slots, "header", {}, () => [
                    m("h2", {
                      id: b,
                      class: "truncate text-lg font-semibold"
                    }, B(e.title), 1),
                    e.subtitle ? (r(), a("p", Rn, B(e.subtitle), 1)) : p("", !0)
                  ], !0)
                ]),
                e.closebutton ? (r(), a("button", {
                  key: 0,
                  type: "button",
                  class: "-me-1 grid h-8 w-8 shrink-0 place-items-center rounded-md ui-text-secondary transition-colors hover:bg-black/5 dark:hover:bg-white/10",
                  "aria-label": "Close",
                  onClick: P
                }, [
                  K(_e, {
                    name: "x-mark",
                    type: "outline",
                    size: 20
                  })
                ])) : p("", !0)
              ], 2)) : p("", !0),
              m("div", {
                class: c(["min-h-0 flex-1 overflow-y-auto px-5 py-4", e.contentClass])
              }, [
                M(C.$slots, "default", { close: P }, void 0, !0)
              ], 2),
              C.$slots.footer ? (r(), a("footer", {
                key: 1,
                class: c(["flex shrink-0 items-center justify-end gap-2 border-t border-color-3 px-5 py-3", e.footerClass])
              }, [
                M(C.$slots, "footer", { close: P }, void 0, !0)
              ], 2)) : p("", !0)
            ], 46, jn)) : p("", !0)
          ]),
          _: 3
        }, 8, ["name"])
      ], 16, En)) : p("", !0)
    ], 8, ["disabled"]));
  }
}), Wn = /* @__PURE__ */ me(Hn, [["__scopeId", "data-v-49204874"]]), Fn = ["onClick"], qn = {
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
    rounded: { type: String, default: () => Ve("Dropdown", "rounded") },
    // none | sm | md | lg | xl
    dense: { type: Boolean, default: !1 },
    color: { type: String, default: () => Ve("Dropdown", "color") },
    variant: { type: String, default: "contained" },
    // contained | outlined | text | tonal | white | plain
    size: { type: String, default: () => Ve("Dropdown", "size") },
    // xs | sm | md | lg | xl
    icon: { type: String, default: "" }
  },
  emits: ["update:modelValue", "select", "opened", "closed"],
  setup(e, { expose: n, emit: t }) {
    const l = e, o = t, s = T(l.modelValue), h = T(null), g = T(null), k = T({}), { sync: $, isRtl: y, teleportAttrs: b } = rt(h);
    pe(s, (C) => {
      C && $();
    }, { flush: "sync" });
    const f = i(() => {
      const C = Ze[l.color] || Ze.gray;
      return C[l.variant] || C.contained;
    }), u = i(() => [
      "inline-flex items-center justify-center font-medium transition-all cursor-pointer select-none",
      l.icon ? "" : xt[l.size],
      Ie[l.rounded],
      "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
      "disabled:pointer-events-none disabled:opacity-50",
      f.value,
      l.disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
    ]), d = i(() => [
      "fixed z-50 ui-bg-color",
      "border border-color shadow-lg",
      Ie[l.rounded],
      "p-1.5",
      "overflow-auto"
    ]), S = i(() => [
      "relative flex cursor-pointer select-none items-center",
      Ie[l.rounded],
      "px-2.5 py-1.5 text-sm outline-none transition-colors",
      "hover:bg-color-1 ui-text-color",
      "focus:bg-color-2",
      "data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
    ]);
    pe(() => l.modelValue, (C) => {
      s.value = C, C && Ne(() => P());
    });
    const w = () => {
      l.disabled || (s.value = !s.value, o("update:modelValue", s.value), s.value ? (o("opened"), Ne(() => P())) : o("closed"));
    }, z = () => {
      l.disabled || s.value || (s.value = !0, o("update:modelValue", !0), o("opened"), Ne(() => P()));
    }, x = () => {
      s.value && (s.value = !1, o("update:modelValue", !1), o("closed"));
    }, E = (C) => {
      o("select", C), l.closeOnContentClick && x();
    }, P = () => {
      if (!h.value || !g.value) return;
      const C = h.value.getBoundingClientRect(), q = g.value.getBoundingClientRect(), re = {
        width: window.innerWidth,
        height: window.innerHeight
      };
      let D = C.bottom + l.offsetY, j = C.left + l.offsetX;
      const J = D + q.height > re.height, A = j + q.width > re.width;
      J && (D = C.top - q.height - l.offsetY);
      const H = y.value ? { left: "right", right: "left" }[l.align] ?? l.align : l.align;
      H === "right" ? j = C.right - q.width + l.offsetX : H === "center" && (j = C.left + C.width / 2 - q.width / 2 + l.offsetX), A && (j = re.width - q.width - 8), j < 8 && (j = 8);
      const ae = l.width === "auto" ? `${Math.max(C.width, parseInt(l.minWidth))}px` : typeof l.width == "number" ? `${l.width}px` : l.width;
      k.value = {
        position: "fixed",
        top: `${D}px`,
        left: `${j}px`,
        width: ae,
        minWidth: `${l.minWidth}px`,
        maxHeight: `${l.maxHeight}px`,
        zIndex: 50 + l.elevation
      };
    }, R = (C) => {
      h.value && !h.value.contains(C.target) && g.value && !g.value.contains(C.target) && x();
    }, ne = () => {
      l.openOnHover && z();
    }, ee = () => {
      l.openOnHover && x();
    };
    return Le(() => {
      document.addEventListener("click", R), window.addEventListener("scroll", P, !0), window.addEventListener("resize", P), l.openOnHover && h.value && (h.value.addEventListener("mouseenter", ne), h.value.addEventListener("mouseleave", ee));
    }), Pe(() => {
      document.removeEventListener("click", R), window.removeEventListener("scroll", P, !0), window.removeEventListener("resize", P), l.openOnHover && h.value && (h.value.removeEventListener("mouseenter", ne), h.value.removeEventListener("mouseleave", ee));
    }), n({ open: z, close: x, toggle: w }), (C, q) => (r(), a(ie, null, [
      m("div", {
        ref_key: "triggerRef",
        ref: h,
        onClick: w,
        class: "inline-block"
      }, [
        M(C.$slots, "trigger", {}, () => [
          m("button", {
            class: c(u.value)
          }, [
            M(C.$slots, "label", {}, () => [
              he(B(e.label), 1)
            ], !0),
            (r(), a("svg", {
              class: c(["ms-2 h-4 w-4 transition-transform", { "rotate-180": s.value }]),
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24"
            }, [...q[0] || (q[0] = [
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
      (r(), _(Xe, { to: "body" }, [
        K(Be, {
          "enter-active-class": "transition ease-out duration-100",
          "enter-from-class": "transform opacity-0 scale-95",
          "enter-to-class": "transform opacity-100 scale-100",
          "leave-active-class": "transition ease-in duration-75",
          "leave-from-class": "transform opacity-100 scale-100",
          "leave-to-class": "transform opacity-0 scale-95"
        }, {
          default: le(() => [
            s.value ? (r(), a("div", we({
              key: 0,
              ref_key: "menuRef",
              ref: g
            }, W(b), {
              style: k.value,
              class: d.value
            }), [
              M(C.$slots, "default", {}, () => [
                (r(!0), a(ie, null, ve(e.items, (re, D) => (r(), a("div", {
                  key: D,
                  onClick: (j) => E(re),
                  class: c(S.value)
                }, B(re.label || re), 11, Fn))), 128))
              ], !0)
            ], 16)) : p("", !0)
          ]),
          _: 3
        })
      ]))
    ], 64));
  }
}, Kn = /* @__PURE__ */ me(qn, [["__scopeId", "data-v-82571570"]]), Gn = ["tabindex"], Yn = {
  key: 0,
  class: "mr-2"
}, Xn = { class: "flex-1" }, Jn = {
  key: 1,
  class: "ml-2"
}, Qn = {
  __name: "DropdownItem",
  props: {
    disabled: { type: Boolean, default: !1 },
    active: { type: Boolean, default: !1 },
    dense: { type: Boolean, default: !1 },
    lang: { type: String, default: "" },
    dir: { type: String, default: "" },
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
  setup(e, { emit: n }) {
    const { language: t } = be("i18n", { language: T("en"), t: (y) => y, setLanguage: () => {
    } }), l = {
      xs: "text-xs  px-2   py-1",
      sm: "text-xs  px-2.5 py-1.5",
      md: "text-sm  px-2.5 py-1.5",
      lg: "text-sm  px-3   py-2",
      xl: "text-base px-3  py-2.5"
    }, o = e, s = n, h = i(() => [
      "relative flex cursor-pointer select-none items-center gap-2",
      "outline-none transition-colors",
      Ie[o.rounded],
      l[o.size] ?? l.md,
      o.disabled ? "pointer-events-none opacity-50" : "hover:bg-color-1 ui-text-color focus:bg-color-2",
      o.active ? "bg-color-2 ui-text-color" : ""
    ]), g = () => {
      o.disabled || s("select");
    }, k = i(() => {
      let y = "";
      return o.lang != "" ? y = o.lang : o.dir == "rtl" ? y = "dv" : o.dir == "ltr" ? y = "en" : y = t.value, console.log("selectLanguage in Card222:", y), y === "dv" ? "dv" : "en";
    });
    i(() => k.value == "dv" ? "dhivehi" : "");
    const $ = i(() => tt(o.label, k.value, o.label));
    return (y, b) => {
      const f = Se("Icon");
      return r(), a("div", {
        onClick: g,
        class: c(h.value),
        role: "menuitem",
        tabindex: e.disabled ? -1 : 0
      }, [
        y.$slots.prepend || e.prependIcon ? (r(), a("span", Yn, [
          M(y.$slots, "prepend", {}, () => [
            e.prependIcon ? (r(), _(f, {
              key: 0,
              name: e.prependIcon,
              type: "outline",
              size: W(Ue)[o.size],
              color: "text-current"
            }, null, 8, ["name", "size"])) : p("", !0)
          ])
        ])) : p("", !0),
        m("span", Xn, [
          M(y.$slots, "default", {}, () => [
            he(B($.value), 1)
          ])
        ]),
        y.$slots.append || e.appendIcon ? (r(), a("span", Jn, [
          M(y.$slots, "append", {}, () => [
            e.appendIcon ? (r(), _(f, {
              key: 0,
              name: e.appendIcon,
              type: "outline",
              size: W(Ue)[o.size],
              stroke: "currentColor",
              color: "text-current"
            }, null, 8, ["name", "size"])) : p("", !0)
          ])
        ])) : p("", !0)
      ], 10, Gn);
    };
  }
}, Zn = ["onClick", "onKeydown", "aria-expanded", "aria-controls"], _n = {
  key: 0,
  class: "flex-shrink-0 me-3"
}, er = { class: "w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold" }, tr = { class: "flex-1 min-w-0" }, lr = { class: "font-semibold ui-text-color truncate" }, nr = {
  key: 0,
  class: "text-sm ui-text-secondary truncate mt-1"
}, rr = {
  key: 1,
  class: "flex-shrink-0 ms-4 flex items-center gap-2"
}, ar = {
  key: 1,
  class: "text-ui-text-secondary"
}, or = ["id"], sr = { class: "px-6 py-4 border-t border-color bg-color-2 text-ui-text-color" }, ir = {
  key: 0,
  class: "flex gap-2 mt-4 pt-4 border-t border-color"
}, dr = ["onClick"], ur = {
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
    rounded: { type: String, default: () => Ve("Expansion", "rounded") }
  },
  emits: ["update:modelValue", "change", "action-click"],
  setup(e, { emit: n }) {
    const t = e, l = n;
    it();
    const o = T(t.modelValue), s = i({
      get: () => t.exclusive ? o.value : t.modelValue,
      set: (b) => {
        o.value = b, l("update:modelValue", b);
      }
    });
    function h(b) {
      if (t.clickable) {
        if (t.exclusive)
          s.value = s.value === b ? -1 : b;
        else {
          const f = Array.isArray(s.value) ? [...s.value] : [], u = f.indexOf(b);
          u > -1 ? f.splice(u, 1) : f.push(b), s.value = f;
        }
        l("change", {
          index: b,
          item: t.items[b],
          active: s.value === b
        });
      }
    }
    function g(b, f, u) {
      l("action-click", {
        action: b.id || b.label,
        item: f,
        index: u
      }), b.callback && b.callback(f, u);
    }
    function k(b) {
      const f = {
        primary: "bg-primary text-white hover:bg-primary/90",
        secondary: "bg-color-3 text-ui-text-color hover:bg-color-4",
        outline: "border border-color text-ui-text-color hover:bg-color-1",
        ghost: "text-primary hover:bg-color-1",
        danger: "bg-error text-white hover:bg-error/90"
      };
      return f[b || "secondary"] || f.secondary;
    }
    function $(b) {
      b.style.height = "0", b.offsetHeight, b.style.height = b.scrollHeight + "px";
    }
    function y(b) {
      b.style.height = "0";
    }
    return (b, f) => {
      const u = Se("Icon");
      return r(), a("div", {
        class: c([
          "border overflow-hidden transition-all duration-300",
          e.border,
          e.rounded ? W(Ie)[e.rounded] : "",
          e.containerClass
        ]),
        style: ce(e.containerStyle)
      }, [
        (r(!0), a(ie, null, ve(e.items, (d, S) => (r(), a("div", {
          key: d.id ?? S,
          class: c([
            "border-b ui-border-color last:border-b-0 transition-all",
            s.value === S && "bg-color-1"
          ])
        }, [
          m("button", {
            onClick: (w) => h(S),
            onKeydown: [
              $e(oe((w) => h(S), ["prevent"]), ["enter"]),
              $e(oe((w) => h(S), ["prevent"]), ["space"])
            ],
            "aria-expanded": s.value === S,
            "aria-controls": `panel-${S}`,
            class: c(["w-full flex items-center justify-between px-6 py-4 text-start transition-all hover:bg-color-1", [
              s.value === S ? "bg-color-1" : "bg-color-2",
              e.clickable && "cursor-pointer"
            ]])
          }, [
            e.hasLeftIcon ? (r(), a("div", _n, [
              M(b.$slots, "left-icon", {
                item: d,
                index: S
              }, () => [
                m("div", er, B(S + 1), 1)
              ], !0)
            ])) : p("", !0),
            m("div", tr, [
              m("h3", lr, B(d.title), 1),
              d.subtitle ? (r(), a("p", nr, B(d.subtitle), 1)) : p("", !0)
            ]),
            d.badge || d.rightIcon ? (r(), a("div", rr, [
              d.badge ? (r(), _(W(Gt), {
                key: 0,
                chips: d.badge,
                size: "small",
                class: "px-2 py-1 text-xs font-medium rounded-full"
              }, null, 8, ["chips"])) : p("", !0),
              d.rightIcon ? (r(), a("div", ar, [
                m("i", {
                  class: c(["text-lg", d.rightIcon])
                }, null, 2)
              ])) : p("", !0)
            ])) : p("", !0),
            K(u, {
              name: "chevron-down",
              type: "outline",
              size: "16",
              color: "text-input-border",
              class: c(["transition-transform duration-200", s.value === S ? "rotate-180" : ""])
            }, null, 8, ["class"])
          ], 42, Zn),
          K(Be, {
            name: "expand",
            onEnter: $,
            onLeave: y
          }, {
            default: le(() => [
              s.value === S ? (r(), a("div", {
                key: 0,
                id: `panel-${S}`,
                class: "overflow-hidden"
              }, [
                m("div", sr, [
                  M(b.$slots, "content", {
                    item: d,
                    index: S
                  }, () => [
                    he(B(d.content), 1)
                  ], !0),
                  d.actions || b.$slots.actions ? (r(), a("div", ir, [
                    M(b.$slots, "actions", {
                      item: d,
                      index: S
                    }, () => [
                      (r(!0), a(ie, null, ve(d.actions, (w) => (r(), a("button", {
                        key: w.label,
                        onClick: (z) => g(w, d, S),
                        class: c([
                          "px-4 py-2 text-sm font-medium rounded-md transition-all",
                          k(w.variant)
                        ])
                      }, B(w.label), 11, dr))), 128))
                    ], !0)
                  ])) : p("", !0)
                ])
              ], 8, or)) : p("", !0)
            ]),
            _: 2
          }, 1024)
        ], 2))), 128))
      ], 6);
    };
  }
}, cr = /* @__PURE__ */ me(ur, [["__scopeId", "data-v-93bedb18"]]), fr = { class: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16" }, gr = {
  key: 0,
  class: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8"
}, mr = {
  key: 0,
  class: "text-sm font-semibold text-ui-text-color uppercase tracking-wider"
}, vr = { class: "space-y-2" }, yr = ["href", "target", "rel"], pr = {
  key: 1,
  class: "flex gap-4 pt-2"
}, hr = ["href", "title", "target"], br = {
  key: 1,
  class: "border-t border-color pt-8 mb-8"
}, xr = { class: "max-w-sm" }, wr = { class: "text-sm font-semibold text-ui-text-color mb-2" }, kr = { class: "text-sm text-ui-text-secondary mb-4" }, Sr = { class: "bg-color-1" }, Cr = { class: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6" }, $r = { class: "flex flex-col sm:flex-row items-center justify-between gap-4" }, zr = { class: "text-xs text-ui-text-secondary" }, Br = {
  key: 0,
  class: "flex gap-4 flex-wrap justify-center"
}, Ir = ["href"], Vr = {
  key: 1,
  class: "flex gap-2"
}, Tr = ["title"], Mr = {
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
  setup(e, { emit: n }) {
    const t = e, l = n, o = T(""), s = T(""), h = T(!1), g = i(() => document.documentElement.classList.contains("dark")), k = i(() => t.sections && t.sections.length > 0);
    function $() {
      o.value && (l("newsletter-submit", {
        email: o.value
      }), h.value = !1, s.value = "Thanks for subscribing!", o.value = "", setTimeout(() => {
        s.value = "";
      }, 3e3));
    }
    function y() {
      document.documentElement.classList.toggle("dark"), l("theme-toggle", g.value);
    }
    return (b, f) => {
      const u = Se("Icon");
      return r(), a("footer", {
        class: c([
          "border-t border-color transition-colors duration-300",
          "bg-color-2 text-ui-text-color",
          e.containerClass
        ]),
        style: ce(e.containerStyle)
      }, [
        m("div", fr, [
          k.value ? (r(), a("div", gr, [
            (r(!0), a(ie, null, ve(e.sections, (d) => (r(), a("div", {
              key: d.title,
              class: "space-y-4"
            }, [
              d.title ? (r(), a("h3", mr, B(d.title), 1)) : p("", !0),
              m("ul", vr, [
                (r(!0), a(ie, null, ve(d.links, (S) => (r(), a("li", {
                  key: S.label
                }, [
                  m("a", {
                    href: S.href,
                    target: S.target,
                    rel: S.rel,
                    class: "text-sm text-ui-text-secondary hover:text-primary transition-colors duration-200"
                  }, B(S.label), 9, yr)
                ]))), 128))
              ]),
              d.social ? (r(), a("div", pr, [
                (r(!0), a(ie, null, ve(d.social, (S) => (r(), a("a", {
                  key: S.icon,
                  href: S.href,
                  title: S.label,
                  target: S.target,
                  rel: "noopener noreferrer",
                  class: "inline-flex items-center justify-center w-8 h-8 rounded-full bg-color-3 text-ui-text-color hover:bg-primary hover:text-white transition-all duration-200"
                }, [
                  K(u, {
                    name: S.icon,
                    size: 16,
                    color: "text-current"
                  }, null, 8, ["name"])
                ], 8, hr))), 128))
              ])) : p("", !0)
            ]))), 128))
          ])) : p("", !0),
          e.newsletter ? (r(), a("div", br, [
            m("div", xr, [
              m("h3", wr, B(e.newsletter.title || "Subscribe to our newsletter"), 1),
              m("p", kr, B(e.newsletter.description || "Get updates delivered to your inbox."), 1),
              m("form", {
                onSubmit: oe($, ["prevent"]),
                class: "flex gap-2"
              }, [
                Ee(m("input", {
                  "onUpdate:modelValue": f[0] || (f[0] = (d) => o.value = d),
                  type: "email",
                  placeholder: "Enter your email",
                  class: "flex-1 px-3 py-2 text-sm border border-color rounded-md bg-color-1 text-ui-text-color placeholder-ui-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all",
                  required: ""
                }, null, 512), [
                  [ht, o.value]
                ]),
                f[1] || (f[1] = m("button", {
                  type: "submit",
                  class: "px-4 py-2 text-sm font-medium bg-primary text-white rounded-md hover:bg-primary/90 transition-all duration-200"
                }, " Subscribe ", -1))
              ], 32),
              s.value ? (r(), a("p", {
                key: 0,
                class: c(["text-xs mt-2", h.value ? "text-error" : "text-success"])
              }, B(s.value), 3)) : p("", !0)
            ])
          ])) : p("", !0),
          f[2] || (f[2] = m("div", { class: "border-t border-color" }, null, -1))
        ]),
        m("div", Sr, [
          m("div", Cr, [
            m("div", $r, [
              m("p", zr, B(e.copyright || `© ${(/* @__PURE__ */ new Date()).getFullYear()} All rights reserved.`), 1),
              e.bottomLinks ? (r(), a("div", Br, [
                (r(!0), a(ie, null, ve(e.bottomLinks, (d) => (r(), a("a", {
                  key: d.label,
                  href: d.href,
                  class: "text-xs text-ui-text-secondary hover:text-primary transition-colors duration-200"
                }, B(d.label), 9, Ir))), 128))
              ])) : p("", !0),
              e.showThemeSwitcher ? (r(), a("div", Vr, [
                m("button", {
                  onClick: y,
                  class: "p-2 rounded-md hover:bg-color-2 transition-colors",
                  title: g.value ? "Light mode" : "Dark mode"
                }, [
                  K(u, {
                    name: g.value ? "sun" : "moon",
                    size: 18,
                    color: "text-current"
                  }, null, 8, ["name"])
                ], 8, Tr)
              ])) : p("", !0)
            ])
          ])
        ])
      ], 6);
    };
  }
}, Lr = /* @__PURE__ */ me(Mr, [["__scopeId", "data-v-7a2ba9e6"]]), Ar = {
  __name: "Form",
  props: {
    modelValue: { type: Boolean, default: null },
    validateOn: {
      type: String,
      default: "blur"
    }
  },
  emits: ["update:modelValue", "submit"],
  setup(e, { expose: n, emit: t }) {
    const l = e, o = t, s = st(/* @__PURE__ */ new Map()), h = st({}), g = st({}), k = (z, x) => {
      s.set(z, x), g[z] = !1;
    }, $ = (z) => {
      s.delete(z), delete h[z], delete g[z], S();
    }, y = async () => {
      let z = !0;
      Object.keys(h).forEach((x) => delete h[x]);
      for (const [x, E] of s.entries())
        E?.validate && (g[x] = !0, await E.validate() || (z = !1));
      return S(), { valid: z, errors: { ...h } };
    }, b = () => {
      for (const [z, x] of s.entries())
        x?.reset && x.reset();
      f();
    }, f = () => {
      for (const [z, x] of s.entries())
        x?.resetValidation && x.resetValidation();
      Object.keys(h).forEach((z) => delete h[z]), Object.keys(g).forEach((z) => g[z] = !1), S();
    }, u = (z, x, E) => {
      g[z] = !0, x ? delete h[z] : h[z] = E, S();
    }, d = i(() => Array.from(s.keys()).every((x) => g[x] === !0) && Object.keys(h).length === 0), S = () => {
      Ne(() => {
        l.modelValue !== null && o("update:modelValue", d.value);
      });
    }, w = async () => {
      const z = await y();
      o("submit", z);
    };
    return et("formContext", {
      register: k,
      unregister: $,
      validate: u,
      validateOn: i(() => l.validateOn)
    }), n({
      validate: y,
      reset: b,
      resetValidation: f,
      isValid: d
    }), (z, x) => (r(), a("form", {
      onSubmit: oe(w, ["prevent"])
    }, [
      M(z.$slots, "default", {
        isValid: d.value,
        validate: y,
        reset: b,
        resetValidation: f
      })
    ], 32));
  }
}, Pr = {
  key: 0,
  class: "absolute flex px-2 items-center pointer-events-none h-[1px] -top-[1px] left-4 bg-inherit"
}, Dr = { class: "text-xs font-medium text-ui-text-secondary" }, Or = {
  __name: "GroupCard",
  props: {
    title: { type: String, default: "" },
    color: { type: String, default: "bg-white" }
  },
  setup(e) {
    return (n, t) => (r(), a("div", {
      class: c(`border border-color-3 rounded-lg ${e.color} w-full relative p-4`)
    }, [
      e.title ? (r(), a("div", Pr, [
        m("span", Dr, B(e.title), 1)
      ])) : p("", !0),
      M(n.$slots, "default")
    ], 2));
  }
}, Er = { class: "min-h-screen w-full bg-bg-color" }, jr = { class: "w-full px-6 py-5" }, Nr = {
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
    const n = e, t = i(() => {
      const l = {
        height: "100vh",
        overflowY: "auto"
      };
      if (n.appBarHeight) {
        const s = typeof n.appBarHeight == "number" ? `${n.appBarHeight}px` : n.appBarHeight;
        l.paddingTop = s;
      }
      return (n.navPermanent || n.navRail) && !n.navTemporary && n.navWidth && (n.navLocation === "right" ? l.marginRight = n.navWidth : l.marginLeft = n.navWidth), l;
    });
    return (l, o) => (r(), a("div", Er, [
      M(l.$slots, "sidebar"),
      M(l.$slots, "appbar"),
      m("main", {
        class: "",
        style: ce(t.value)
      }, [
        m("div", jr, [
          M(l.$slots, "default")
        ])
      ], 4)
    ]));
  }
}, Rr = /* @__PURE__ */ Te({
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
    const n = e, t = i(() => ({
      height: `calc(100vh - ${n.appBarOffset}px)`
    })), l = typeof n.leftWidth == "number" ? n.leftWidth : parseInt(n.leftWidth) || 320, o = T(l), s = T(!1), h = T(null), g = i(() => ({
      width: `${o.value}px`,
      minWidth: `${o.value}px`
    }));
    function k(b) {
      s.value = !0, b.preventDefault();
    }
    function $(b) {
      if (!h.value) return;
      const f = h.value.getBoundingClientRect(), u = b.clientX - f.left;
      o.value = Math.max(n.minWidth, Math.min(u, Math.min(n.maxWidth, f.width - 300)));
    }
    function y() {
      s.value = !1;
    }
    return Pe(() => {
      s.value = !1;
    }), (b, f) => (r(), a("div", {
      ref_key: "containerRef",
      ref: h,
      class: c(["flex overflow-hidden", e.bleed ? "-mx-6 -my-5" : "", s.value ? "select-none" : ""]),
      style: ce(t.value)
    }, [
      m("div", {
        class: c(["flex-shrink-0 flex flex-col overflow-hidden", e.leftClass]),
        style: ce(g.value)
      }, [
        M(b.$slots, "left")
      ], 6),
      m("div", {
        class: "relative flex-shrink-0 w-[5px] cursor-col-resize group z-10",
        onMousedown: k
      }, [
        m("div", {
          class: c(["absolute inset-y-0 left-[2px] w-px bg-[var(--border-color)] transition-colors", s.value ? "!bg-primary !w-[2px] !left-[1.5px]" : "group-hover:!bg-primary"])
        }, null, 2),
        m("div", {
          class: c(["absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col gap-[3px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none", s.value ? "!opacity-100" : ""])
        }, [
          (r(), a(ie, null, ve(4, (u) => m("span", {
            key: u,
            class: "w-[3px] h-[3px] rounded-full bg-primary block"
          })), 64))
        ], 2)
      ], 32),
      m("div", {
        class: c(["flex-1 min-w-0 flex flex-col overflow-hidden", e.rightClass])
      }, [
        M(b.$slots, "right")
      ], 2),
      (r(), _(Xe, { to: "body" }, [
        s.value ? (r(), a("div", {
          key: 0,
          class: "fixed inset-0 z-[9999] cursor-col-resize",
          onMousemove: $,
          onMouseup: y
        }, null, 32)) : p("", !0)
      ]))
    ], 6));
  }
}), Ur = { class: "relative" }, Hr = {
  key: 1,
  class: "text-sm font-medium break-words min-w-0 flex-1"
}, Wr = {
  key: 1,
  class: "px-3 py-2"
}, Fr = { class: "relative" }, qr = { class: "flex-1 overflow-y-auto py-2" }, Kr = {
  key: 0,
  class: "text-xs font-medium text-color-4 uppercase tracking-wider"
}, Gr = {
  key: 1,
  class: "w-6 h-px bg-border"
}, Yr = { class: "space-y-1 px-2" }, Xr = {
  key: 0,
  class: "flex-shrink-0 w-5 h-5 flex items-center justify-center",
  style: { "min-width": "20px", "max-width": "20px", "min-height": "20px", "max-height": "20px", overflow: "hidden" }
}, Jr = { class: "truncate" }, Qr = {
  key: 2,
  class: "mt-auto border-t border-color-3 px-4 py-4"
}, Zr = {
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
    rounded: { type: String, default: () => Ve("NavBar", "rounded") },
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
  setup(e, { expose: n, emit: t }) {
    const l = e, o = t, s = T(null), h = T(""), g = T([]), k = T(!1), $ = i({
      get: () => l.railExpanded,
      set: (A) => o("update:railExpanded", A)
    }), y = i({
      get: () => l.modelValue,
      set: (A) => o("update:modelValue", A)
    }), b = i(() => l.permanent || l.rail ? !0 : y.value), f = i(() => !l.rail || l.expandOnHover && k.value ? !1 : !$.value);
    pe(f, (A) => {
      o("update:collapsed", A);
    });
    const u = i(() => f.value ? typeof l.railWidth == "number" ? `${l.railWidth}px` : l.railWidth : typeof l.width == "number" ? `${l.width}px` : l.width);
    pe(u, (A) => {
      o("update:width", A);
    }, { immediate: !0 }), et("navWidth", u);
    const d = i(() => {
      const A = {
        width: u.value
      };
      if (l.appBarOffset) {
        const H = typeof l.appBarOffset == "number" ? `${l.appBarOffset}px` : l.appBarOffset;
        A.top = H, A.height = `calc(100vh - ${H})`;
      }
      return A;
    }), S = i(() => {
      const A = [
        "fixed bottom-0 z-40 flex flex-col",
        "bg-color-1 ui-text-secondary"
      ];
      return l.location === "right" ? A.push("right-0") : A.push("left-0"), l.bordered && (A.push(l.location === "right" ? "border-l" : "border-r"), A.push("border-color-3")), (l.elevated || l.temporary) && A.push("shadow-lg"), l.floating && A.push("m-4 rounded-lg"), l.color && A.push(l.color), A;
    }), w = i(() => l.location === "right" ? "slide-right" : "slide-left"), z = i(() => {
      let A = l.items;
      if (h.value) {
        const H = h.value.toLowerCase();
        A = l.items.filter((ae) => {
          const F = ae.label?.toLowerCase().includes(H), V = ae.children?.some(
            (v) => v.label?.toLowerCase().includes(H)
          );
          return F || V;
        });
      }
      if (l.groupBy) {
        const H = {};
        return A.forEach((ae) => {
          const F = ae[l.groupBy] || "Other";
          H[F] || (H[F] = { title: F, items: [] }), H[F].items.push(ae);
        }), Object.values(H);
      }
      return [{ title: null, items: A }];
    }), x = () => {
      y.value = !0, o("open");
    }, E = () => {
      l.permanent || (y.value = !1, o("close"));
    }, P = () => {
      y.value ? E() : x();
    }, R = () => {
      o("update:railExpanded", !$.value);
    };
    let ne = null, ee = null;
    const C = () => {
      ne && (clearTimeout(ne), ne = null), ee && (clearTimeout(ee), ee = null);
    }, q = () => {
      if (l.expandOnHover && l.rail) {
        C();
        const A = Number(l.hoverDelay) || 0;
        ne = setTimeout(() => {
          k.value = !0;
        }, A);
      }
    }, re = () => {
      if (l.expandOnHover && l.rail) {
        C();
        const A = Number(l.hoverDelay) || 0;
        ee = setTimeout(() => {
          k.value = !1;
        }, A);
      }
    }, D = (A) => {
      if (o("item-click", A), A.children) {
        const H = g.value.indexOf(A.id);
        H > -1 ? g.value.splice(H, 1) : g.value.push(A.id);
        return;
      }
      (l.closeOnClick || l.temporary) && E();
    }, j = (A) => {
      A.key === "Escape" && (l.temporary || l.persistent) && E();
    };
    function J() {
      if (l.items)
        for (const A of l.items)
          A.children && A.children.some((H) => H.active) && (g.value.includes(A.id) || g.value.push(A.id));
    }
    return pe(() => l.items, J, { deep: !0 }), Le(() => {
      J(), document.addEventListener("keydown", j);
    }), Pe(() => {
      C(), document.removeEventListener("keydown", j);
    }), n({ open: x, close: E, toggle: P, isCollapsed: f }), (A, H) => {
      const ae = Se("Icon");
      return r(), a("div", Ur, [
        K(Be, { name: "fade" }, {
          default: le(() => [
            y.value && e.temporary ? (r(), a("div", {
              key: 0,
              class: "fixed inset-0 z-40 bg-black/50 backdrop-blur-sm",
              onClick: E
            })) : p("", !0)
          ]),
          _: 1
        }),
        K(Be, { name: w.value }, {
          default: le(() => [
            Ee(m("nav", {
              ref_key: "navRef",
              ref: s,
              class: c(S.value),
              style: ce({ ...d.value, transition: "width 300ms ease-in-out" }),
              onMouseenter: q,
              onMouseleave: re
            }, [
              A.$slots.prepend || e.avatarName ? (r(), a("div", {
                key: 0,
                class: c(["flex items-center gap-2 border-b border-color-3 w-full min-w-0", f.value ? "justify-center px-2 py-4" : "px-4 py-4 overflow-hidden"])
              }, [
                M(A.$slots, "prepend", {}, () => [
                  m("div", {
                    class: c(["flex items-center gap-2 cursor-pointer px-2 py-1 rounded-md hover:bg-gray-100 dark:hover:bg-slate-700", f.value ? "" : "flex-1 min-w-0 overflow-hidden"])
                  }, [
                    e.avatarName ? (r(), _(Nt, {
                      key: 0,
                      name: e.avatarName || "",
                      size: "sm",
                      variant: "primary",
                      class: "flex-shrink-0"
                    }, null, 8, ["name"])) : p("", !0),
                    e.avatarName && !f.value ? (r(), a("span", Hr, B(e.avatarName), 1)) : p("", !0)
                  ], 2)
                ], !0),
                e.rail && !e.temporary && !f.value ? (r(), a("button", {
                  key: 0,
                  onClick: R,
                  class: "flex-shrink-0 p-1.5 rounded-md hover:bg-color-2 transition-colors",
                  "aria-label": "Toggle navigation width"
                }, [
                  (r(), a("svg", {
                    class: c(["fill-gray-600 dark:fill-gray-200 w-3", e.location === "right" ? "rotate-180" : ""]),
                    xmlns: "http://www.w3.org/2000/svg",
                    "shape-rendering": "geometricPrecision",
                    "text-rendering": "geometricPrecision",
                    "image-rendering": "optimizeQuality",
                    "fill-rule": "evenodd",
                    "clip-rule": "evenodd",
                    viewBox: "0 0 512 389.24"
                  }, [...H[1] || (H[1] = [
                    m("path", {
                      "fill-rule": "nonzero",
                      d: "M0 0h275.1v50.04H0V0zm361.79 115.14 54.44 54.44H0v50.04h416.2l-54.41 54.41 35.39 35.39L512 194.6v-.03l-35.39-35.36-79.43-79.46-35.39 35.39zM0 339.2h275.1v50.04H0V339.2z"
                    }, null, -1)
                  ])], 2))
                ])) : p("", !0),
                !e.permanent && !e.rail ? (r(), a("button", {
                  key: 1,
                  onClick: E,
                  class: "flex-shrink-0 p-1.5 rounded-md hover:bg-color-2 ui-text-secondary hover:text-foreground transition-colors",
                  "aria-label": "Close navigation"
                }, [
                  K(ae, {
                    name: "x-mark",
                    size: "18"
                  })
                ])) : p("", !0)
              ], 2)) : p("", !0),
              e.filterable && !f.value ? (r(), a("div", Wr, [
                m("div", Fr, [
                  K(W(wt), {
                    modelValue: h.value,
                    "onUpdate:modelValue": H[0] || (H[0] = (F) => h.value = F),
                    type: "text",
                    placeholder: e.searchPlaceholder,
                    prepend: "magnifying-glass"
                  }, null, 8, ["modelValue", "placeholder"])
                ])
              ])) : p("", !0),
              m("div", qr, [
                e.items && e.items.length ? (r(!0), a(ie, { key: 0 }, ve(z.value, (F, V) => (r(), a(ie, { key: V }, [
                  F.title ? (r(), a("div", {
                    key: 0,
                    class: c([
                      "flex items-center gap-2 px-3 py-2",
                      f.value ? "justify-center" : ""
                    ])
                  }, [
                    f.value ? (r(), a("div", Gr)) : (r(), a("span", Kr, B(F.title), 1))
                  ], 2)) : p("", !0),
                  m("ul", Yr, [
                    (r(!0), a(ie, null, ve(F.items, (v) => (r(), a("li", {
                      key: v.id || v.label
                    }, [
                      (r(), _(Ke(v.href ? "a" : "div"), {
                        href: v.href,
                        onClick: oe((I) => D(v), ["prevent"]),
                        class: c([
                          "group flex items-center gap-3 w-full text-sm font-medium transition-colors",
                          f.value ? "justify-center px-2 py-2.5" : "px-3 py-2",
                          v.active ? "bg-color-4 ui-text-secondary" : "ui-text-secondary hover:bg-color-1",
                          W(Ie)[e.rounded],
                          v.disabled ? "opacity-50 pointer-events-none" : "cursor-pointer"
                        ]),
                        title: f.value ? v.label : void 0
                      }, {
                        default: le(() => [
                          v.icon ? (r(), a("span", Xr, [
                            K(ae, {
                              name: v.icon,
                              size: "20"
                            }, null, 8, ["name"])
                          ])) : p("", !0),
                          Ee(m("span", { class: "truncate" }, B(v.label), 513), [
                            [qe, !f.value]
                          ]),
                          Ee(m("span", { class: "ml-auto flex items-center justify-center px-2 py-0.5 text-xs font-medium rounded-full bg-red-100 text-red-600" }, B(v.badge), 513), [
                            [qe, v.badge && !f.value]
                          ]),
                          Ee(K(ae, {
                            name: "chevron-right",
                            size: "16",
                            class: c(["ml-auto transition-transform", g.value.includes(v.id) ? "rotate-90" : ""])
                          }, null, 8, ["class"]), [
                            [qe, v.children && !f.value]
                          ])
                        ]),
                        _: 2
                      }, 1032, ["href", "onClick", "class", "title"])),
                      K(Be, { name: "collapse" }, {
                        default: le(() => [
                          v.children && g.value.includes(v.id) && !f.value ? (r(), a("ul", {
                            key: 0,
                            class: c([e.location === "left" ? "mt-1 ml-4 pl-3 border-l border-color-3 space-y-1" : "mt-1 mr-4 pr-3 border-r border-color-3 space-y-1"])
                          }, [
                            (r(!0), a(ie, null, ve(v.children, (I) => (r(), a("li", {
                              key: I.id || I.label
                            }, [
                              (r(), _(Ke(I.href ? "a" : "div"), {
                                href: I.href,
                                onClick: oe((N) => D(I), ["prevent"]),
                                class: c([
                                  "flex items-center gap-3 w-full px-3 py-2 text-sm transition-colors",
                                  I.active ? "bg-color-3 ui-text-secondary" : "ui-text-secondary hover:bg-color-1",
                                  W(Ie)[e.rounded],
                                  I.disabled ? "opacity-50 pointer-events-none" : "cursor-pointer"
                                ])
                              }, {
                                default: le(() => [
                                  I.icon ? (r(), _(ae, {
                                    key: 0,
                                    name: I.icon,
                                    size: "18"
                                  }, null, 8, ["name"])) : p("", !0),
                                  m("span", Jr, B(I.label), 1)
                                ]),
                                _: 2
                              }, 1032, ["href", "onClick", "class"]))
                            ]))), 128))
                          ], 2)) : p("", !0)
                        ]),
                        _: 2
                      }, 1024)
                    ]))), 128))
                  ])
                ], 64))), 128)) : M(A.$slots, "default", { key: 1 }, void 0, !0)
              ]),
              A.$slots.append ? (r(), a("div", Qr, [
                M(A.$slots, "append", {}, void 0, !0)
              ])) : p("", !0)
            ], 38), [
              [qe, b.value]
            ])
          ]),
          _: 3
        }, 8, ["name"])
      ]);
    };
  }
}, _r = /* @__PURE__ */ me(Zr, [["__scopeId", "data-v-bf734b18"]]), ea = {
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
    },
    // Force a direction. By default the overlay follows the place it's used in
    dir: {
      type: String,
      default: ""
    },
    // 'dv' also switches to right-to-left with the Thaana font
    lang: {
      type: String,
      default: ""
    }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: n }) {
    const t = e, l = n, o = i({
      get: () => t.modelValue,
      set: (u) => l("update:modelValue", u)
    }), s = T(!1), { sync: h, teleportAttrs: g } = rt(Rt(), () => ({ dir: t.dir, lang: t.lang }));
    pe(() => t.modelValue, (u) => {
      u && h();
    }, { flush: "sync" }), Le(() => {
      t.modelValue && h();
    });
    function k() {
      if (t.persistent) {
        s.value = !0, setTimeout(() => s.value = !1, 400);
        return;
      }
      o.value = !1;
    }
    function $(u) {
      u.key === "Escape" && o.value && !t.persistent && k();
    }
    Le(() => {
      document.addEventListener("keydown", $);
    }), Pe(() => {
      document.removeEventListener("keydown", $);
    });
    const y = i(() => `${t.transition ?? "center"}`), b = i(() => t.fullscreen ? "h-screen rounded-none" : t.mobileFull ? "!h-screen !rounded-none !mx-0 sm:!h-auto sm:!max-h-[90vh] sm:!rounded-xl sm:!mx-4" : "mx-4 max-h-screen"), f = i(() => t.fullscreen ? "w-full" : t.mobileFull ? `max-sm:!w-full ${t.width}` : t.width);
    return (u, d) => {
      const S = Se("Card");
      return r(), _(Xe, { to: "body" }, [
        K(Be, { name: y.value }, {
          default: le(() => [
            o.value ? (r(), a("div", we({ key: 0 }, W(g), {
              class: ["fixed inset-0 flex items-center justify-center", e.zIndex]
            }), [
              m("div", {
                class: c(["absolute inset-0 transition-opacity duration-300 bg-black/30 backdrop-blur-sm", e.overlayClass]),
                onClick: k
              }, null, 2),
              K(Be, { name: y.value }, {
                default: le(() => [
                  o.value ? (r(), _(S, {
                    key: 0,
                    title: e.title,
                    "card-class": [b.value, e.modalClass, s.value && "animate-shake"],
                    bg: e.cardBg,
                    "text-color": e.bodyTextColor,
                    rounded: e.rounded,
                    border: e.border,
                    "header-class": e.headerClass,
                    "footer-class": e.footerClass,
                    width: f.value,
                    onClick: d[1] || (d[1] = oe(() => {
                    }, ["stop"]))
                  }, Je({
                    default: le(() => [
                      m("div", {
                        class: c(["flex-1 pt-2", e.contentClass]),
                        style: { "overflow-x": "clip" }
                      }, [
                        e.closebutton ? (r(), a("button", {
                          key: 0,
                          type: "button",
                          class: "absolute top-3 end-4 z-10 text-ui-text-secondary hover:text-ui-text-primary transition-colors",
                          onClick: d[0] || (d[0] = (w) => o.value = !1)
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
                        ])])) : p("", !0),
                        M(u.$slots, "default")
                      ], 2)
                    ]),
                    _: 2
                  }, [
                    u.$slots.header ? {
                      name: "header",
                      fn: le(() => [
                        M(u.$slots, "header")
                      ]),
                      key: "0"
                    } : void 0,
                    u.$slots.footer ? {
                      name: "footer",
                      fn: le(() => [
                        M(u.$slots, "footer")
                      ]),
                      key: "1"
                    } : void 0
                  ]), 1032, ["title", "card-class", "bg", "text-color", "rounded", "border", "header-class", "footer-class", "width"])) : p("", !0)
                ]),
                _: 3
              }, 8, ["name"])
            ], 16)) : p("", !0)
          ]),
          _: 3
        }, 8, ["name"])
      ]);
    };
  }
}, ta = ["aria-label"], la = { key: 0 }, na = ["disabled", "aria-label"], ra = { key: 1 }, aa = { key: 1 }, oa = ["disabled", "aria-label"], sa = { key: 1 }, ia = ["disabled", "onClick", "aria-label", "aria-current"], da = { key: 2 }, ua = ["disabled", "aria-label"], ca = { key: 1 }, fa = { key: 3 }, ga = ["disabled", "aria-label"], ma = { key: 1 }, va = {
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
  setup(e, { expose: n, emit: t }) {
    const l = e, o = t, s = i({
      get: () => l.modelValue,
      set: (C) => o("update:modelValue", C)
    }), h = i(() => {
      const C = {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base"
      };
      return C[l.size] || C.md;
    }), g = i(() => {
      const C = {
        sm: "w-8 h-8 min-w-[32px]",
        md: "w-10 h-10 min-w-[40px]",
        lg: "w-12 h-12 min-w-[48px]"
      };
      return C[l.size] || C.md;
    }), k = i(() => {
      const C = {
        sm: 14,
        md: 16,
        lg: 20
      };
      return C[l.size] || C.md;
    }), $ = i(() => {
      const C = {
        sm: "gap-1",
        md: "gap-1.5",
        lg: "gap-2"
      };
      return C[l.size] || C.md;
    }), y = i(() => {
      const C = {
        sm: "rounded",
        md: "rounded-md",
        lg: "rounded-lg"
      };
      return C[l.size] || C.md;
    }), b = i(() => "border focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"), f = i(() => {
      const C = {
        default: "bg-primary text-white border-primary",
        primary: "bg-primary text-white border-primary",
        outline: "bg-primary text-white border-primary"
      };
      return C[l.variant] || C.default;
    }), u = i(() => {
      const C = {
        default: "bg-color-2 text-ui-text-color border-color",
        primary: "bg-transparent text-ui-text-color border-color",
        outline: "bg-transparent text-ui-text-color border-color"
      };
      return C[l.variant] || C.default;
    }), d = i(() => "hover:bg-color-3 hover:border-color-3"), S = i(() => "opacity-50 cursor-not-allowed"), w = i(() => {
      const C = [], q = l.totalPages, re = s.value, D = l.maxVisiblePages;
      if (q <= D)
        for (let j = 1; j <= q; j++)
          C.push(j);
      else {
        C.push(1);
        const j = Math.floor(D / 2);
        let J = re - j, A = re + j;
        J < 2 && (J = 2, A = D - 1), A > q - 1 && (A = q - 1, J = q - D + 2), J > 2 && C.push("...");
        for (let H = J; H <= A; H++)
          C.push(H);
        A < q - 1 && C.push("..."), C.push(q);
      }
      return C;
    }), z = i(() => (s.value - 1) * l.perPage + 1), x = i(() => {
      const C = s.value * l.perPage;
      return C > l.totalItems ? l.totalItems : C;
    }), E = (C) => {
      C === s.value || C < 1 || C > l.totalPages || l.disabled || (s.value = C, o("change", C), o("page-change", C));
    }, P = () => {
      s.value > 1 && E(s.value - 1);
    }, R = () => {
      s.value < l.totalPages && E(s.value + 1);
    };
    return n({
      goToPage: E,
      previousPage: P,
      nextPage: R,
      firstPage: () => {
        E(1);
      },
      lastPage: () => {
        E(l.totalPages);
      }
    }), (C, q) => {
      const re = Se("Icon");
      return r(), a("nav", {
        "aria-label": e.ariaLabel,
        class: c([
          "flex items-center justify-center",
          e.containerClass
        ]),
        style: ce(e.containerStyle)
      }, [
        m("ul", {
          class: c([
            "flex items-center",
            h.value,
            $.value
          ])
        }, [
          e.showFirstLast ? (r(), a("li", la, [
            m("button", {
              type: "button",
              disabled: s.value === 1 || e.disabled,
              onClick: q[0] || (q[0] = (D) => E(1)),
              class: c([
                "inline-flex items-center justify-center transition-all",
                g.value,
                b.value,
                s.value === 1 || e.disabled ? S.value : d.value,
                e.rounded && y.value
              ]),
              "aria-label": e.firstText || "First page"
            }, [
              e.firstText ? (r(), a("span", ra, B(e.firstText), 1)) : (r(), _(re, {
                key: 0,
                name: "chevron-double-left",
                class: "rtl:-scale-x-100",
                size: k.value,
                type: e.iconType
              }, null, 8, ["size", "type"]))
            ], 10, na)
          ])) : p("", !0),
          e.showPrevNext ? (r(), a("li", aa, [
            m("button", {
              type: "button",
              disabled: s.value === 1 || e.disabled,
              onClick: P,
              class: c([
                "inline-flex items-center justify-center transition-all",
                g.value,
                b.value,
                s.value === 1 || e.disabled ? S.value : d.value,
                e.rounded && y.value
              ]),
              "aria-label": e.prevText || "Previous page"
            }, [
              e.prevText ? (r(), a("span", sa, B(e.prevText), 1)) : (r(), _(re, {
                key: 0,
                name: "chevron-left",
                class: "rtl:-scale-x-100",
                size: k.value,
                type: e.iconType
              }, null, 8, ["size", "type"]))
            ], 10, oa)
          ])) : p("", !0),
          (r(!0), a(ie, null, ve(w.value, (D) => (r(), a("li", { key: D }, [
            D === "..." ? (r(), a("span", {
              key: 0,
              class: c([
                "inline-flex items-center justify-center",
                g.value,
                "text-ui-text-secondary"
              ])
            }, " ... ", 2)) : (r(), a("button", {
              key: 1,
              type: "button",
              disabled: e.disabled,
              onClick: (j) => E(D),
              class: c([
                "inline-flex items-center justify-center transition-all font-medium",
                g.value,
                b.value,
                D === s.value ? f.value : u.value,
                e.rounded && y.value,
                !e.disabled && D !== s.value && d.value
              ]),
              "aria-label": `Page ${D}`,
              "aria-current": D === s.value ? "page" : void 0
            }, B(D), 11, ia))
          ]))), 128)),
          e.showPrevNext ? (r(), a("li", da, [
            m("button", {
              type: "button",
              disabled: s.value === e.totalPages || e.disabled,
              onClick: R,
              class: c([
                "inline-flex items-center justify-center transition-all",
                g.value,
                b.value,
                s.value === e.totalPages || e.disabled ? S.value : d.value,
                e.rounded && y.value
              ]),
              "aria-label": e.nextText || "Next page"
            }, [
              e.nextText ? (r(), a("span", ca, B(e.nextText), 1)) : (r(), _(re, {
                key: 0,
                name: "chevron-right",
                class: "rtl:-scale-x-100",
                size: k.value,
                type: e.iconType
              }, null, 8, ["size", "type"]))
            ], 10, ua)
          ])) : p("", !0),
          e.showFirstLast ? (r(), a("li", fa, [
            m("button", {
              type: "button",
              disabled: s.value === e.totalPages || e.disabled,
              onClick: q[1] || (q[1] = (D) => E(e.totalPages)),
              class: c([
                "inline-flex items-center justify-center transition-all",
                g.value,
                b.value,
                s.value === e.totalPages || e.disabled ? S.value : d.value,
                e.rounded && y.value
              ]),
              "aria-label": e.lastText || "Last page"
            }, [
              e.lastText ? (r(), a("span", ma, B(e.lastText), 1)) : (r(), _(re, {
                key: 0,
                name: "chevron-double-right",
                class: "rtl:-scale-x-100",
                size: k.value,
                type: e.iconType
              }, null, 8, ["size", "type"]))
            ], 10, ga)
          ])) : p("", !0)
        ], 2),
        e.showPageInfo ? (r(), a("div", {
          key: 0,
          class: c([
            "ml-4 text-ui-text-secondary",
            h.value
          ])
        }, " Page " + B(s.value) + " of " + B(e.totalPages), 3)) : p("", !0),
        e.showTotalInfo && e.totalItems ? (r(), a("div", {
          key: 1,
          class: c([
            "ml-4 text-ui-text-secondary",
            h.value
          ])
        }, B(z.value) + "-" + B(x.value) + " of " + B(e.totalItems), 3)) : p("", !0)
      ], 14, ta);
    };
  }
}, ya = /* @__PURE__ */ me(va, [["__scopeId", "data-v-0a934a46"]]), pa = {
  key: 0,
  class: "mb-1.5 flex items-center justify-between gap-3 text-sm"
}, ha = {
  key: 0,
  class: "ui-text-color font-medium"
}, ba = {
  key: 1,
  class: "ml-auto ui-text-secondary tabular-nums"
}, xa = ["aria-label", "aria-valuemax", "aria-valuenow", "aria-valuetext"], wa = /* @__PURE__ */ Te({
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
    const n = e, t = i(() => Math.min(Math.max(n.modelValue, 0), n.max)), l = i(() => n.max > 0 ? t.value / n.max * 100 : 0), o = i(
      () => n.formatValue ? n.formatValue(t.value, n.max) : `${Math.round(l.value)}%`
    ), s = i(() => ({ xs: "h-1", sm: "h-1.5", md: "h-2.5", lg: "h-4" })[n.size]), h = i(() => Ie[n.rounded] ?? "rounded-full"), g = i(() => ({
      primary: "bg-primary",
      success: "bg-green-500",
      danger: "bg-red-500",
      warning: "bg-yellow-500",
      info: "bg-blue-500",
      gray: "bg-gray-500"
    })[n.color]), k = i(() => ({
      primary: "bg-primary/15",
      success: "bg-green-500/15",
      danger: "bg-red-500/15",
      warning: "bg-yellow-500/20",
      info: "bg-blue-500/15",
      gray: "bg-gray-500/15"
    })[n.color]);
    return ($, y) => (r(), a("div", {
      class: c(["w-full", e.margin])
    }, [
      e.label || e.showValue ? (r(), a("div", pa, [
        e.label ? (r(), a("span", ha, B(e.label), 1)) : p("", !0),
        e.showValue && !e.indeterminate ? (r(), a("span", ba, B(o.value), 1)) : p("", !0)
      ])) : p("", !0),
      m("div", {
        role: "progressbar",
        "aria-label": e.label || void 0,
        "aria-valuemin": 0,
        "aria-valuemax": e.max,
        "aria-valuenow": e.indeterminate ? void 0 : t.value,
        "aria-valuetext": e.indeterminate ? void 0 : o.value,
        class: c(["relative w-full overflow-hidden", [s.value, h.value, k.value]])
      }, [
        e.buffer !== void 0 && !e.indeterminate ? (r(), a("div", {
          key: 0,
          class: c(["absolute inset-y-0 left-0 opacity-30 transition-[width] duration-300", [g.value, h.value]]),
          style: ce({ width: `${Math.min(Math.max(e.buffer, 0), e.max) / e.max * 100}%` })
        }, null, 6)) : p("", !0),
        e.indeterminate ? (r(), a("div", {
          key: 2,
          class: c(["ui-progress-indeterminate absolute inset-y-0", [g.value, h.value]])
        }, null, 2)) : (r(), a("div", {
          key: 1,
          class: c(["relative h-full transition-[width] duration-300 ease-out", [g.value, h.value, e.striped && "ui-progress-striped", e.striped && e.animated && "ui-progress-striped--animated"]]),
          style: ce({ width: `${l.value}%` })
        }, null, 6))
      ], 10, xa)
    ], 2));
  }
}), ka = /* @__PURE__ */ me(wa, [["__scopeId", "data-v-e27df012"]]), Sa = ["aria-label", "aria-valuemin", "aria-valuemax", "aria-valuenow"], Ca = ["viewBox"], $a = ["cx", "cy", "r", "stroke-width"], za = ["cx", "cy", "r", "stroke-width", "stroke-dasharray", "stroke-dashoffset"], We = 48, Ba = /* @__PURE__ */ Te({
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
    const n = e, t = i(
      () => typeof n.size == "number" ? n.size : { xs: 16, sm: 20, md: 32, lg: 48, xl: 64 }[n.size]
    ), l = i(() => n.width ? n.width / t.value * We : t.value <= 20 ? 6 : 4.5), o = i(() => (We - l.value) / 2), s = i(() => 2 * Math.PI * o.value), h = i(() => Math.min(Math.max(n.modelValue, 0), n.max)), g = i(() => n.max > 0 ? h.value / n.max * 100 : 0), k = i(() => s.value * (1 - g.value / 100)), $ = i(() => ({
      primary: "text-primary",
      success: "text-green-500",
      danger: "text-red-500",
      warning: "text-yellow-500",
      info: "text-blue-500",
      gray: "text-gray-500",
      current: ""
    })[n.color]);
    return (y, b) => (r(), a("div", {
      role: "progressbar",
      "aria-label": e.ariaLabel,
      "aria-valuemin": e.indeterminate ? void 0 : 0,
      "aria-valuemax": e.indeterminate ? void 0 : e.max,
      "aria-valuenow": e.indeterminate ? void 0 : h.value,
      class: c(["relative inline-grid shrink-0 place-items-center align-middle", $.value]),
      style: ce({ width: `${t.value}px`, height: `${t.value}px` })
    }, [
      (r(), a("svg", {
        viewBox: `0 0 ${We} ${We}`,
        class: c(["absolute inset-0 h-full w-full", e.indeterminate ? "ui-pc-rotate" : "-rotate-90"]),
        "aria-hidden": "true"
      }, [
        m("circle", {
          cx: We / 2,
          cy: We / 2,
          r: o.value,
          fill: "none",
          stroke: "currentColor",
          "stroke-width": l.value,
          class: "opacity-15"
        }, null, 8, $a),
        m("circle", {
          cx: We / 2,
          cy: We / 2,
          r: o.value,
          fill: "none",
          stroke: "currentColor",
          "stroke-width": l.value,
          "stroke-linecap": "round",
          "stroke-dasharray": s.value,
          "stroke-dashoffset": e.indeterminate ? void 0 : k.value,
          class: c(e.indeterminate ? "ui-pc-dash" : "transition-[stroke-dashoffset] duration-300 ease-out")
        }, null, 10, za)
      ], 10, Ca)),
      y.$slots.default || e.showValue ? (r(), a("span", {
        key: 0,
        class: "relative font-medium tabular-nums ui-text-color",
        style: ce({ fontSize: `${Math.max(t.value * 0.24, 10)}px` })
      }, [
        M(y.$slots, "default", {
          value: h.value,
          percent: g.value
        }, () => [
          he(B(Math.round(g.value)) + "%", 1)
        ], !0)
      ], 4)) : p("", !0)
    ], 14, Sa));
  }
}), Ut = /* @__PURE__ */ me(Ba, [["__scopeId", "data-v-9bd0bfed"]]), Ia = { class: "relative" }, Va = ["aria-hidden"], Ta = {
  class: "flex h-full flex-col",
  style: { minHeight: "100vh" }
}, Ma = { class: "flex items-center justify-between px-4 py-3" }, La = { class: "flex items-center gap-2" }, Aa = {
  key: 0,
  class: /* @__PURE__ */ c(["pa-2"]),
  "aria-label": "Toggle drawer"
}, Pa = { class: "flex-1 overflow-auto" }, Da = { key: 0 }, Oa = {
  key: 0,
  class: "px-3 py-2"
}, Ea = ["tabindex", "onClick", "onKeydown", "aria-expanded"], ja = { class: "flex items-center gap-2" }, Na = {
  key: 0,
  class: "mr-2"
}, Ra = {
  key: 1,
  class: "mr-2"
}, Ua = {
  key: 0,
  class: "mr-2"
}, Ha = ["onClick", "onKeydown", "aria-expanded"], Wa = { class: "rail-label" }, Fa = { key: 1 }, qa = { class: "px-4 py-3" }, Ka = {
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
  setup(e, { emit: n }) {
    const t = e;
    i(() => {
      const L = t.location === "left";
      return t.rail && !t.modelValue && !A.value || t.rail && t.modelValue && !A.value ? L ? "chevron-right" : "chevron-left" : L ? "chevron-left" : "chevron-right";
    });
    const l = n, o = T(!!t.modelValue), s = T(null), h = T(t.items ? [...t.items] : []), g = T("");
    pe(
      () => t.items,
      (L) => {
        h.value = t.items ? [...t.items] : [];
      }
    ), pe(
      () => t.overlayAppBar,
      (L) => {
        je();
      }
    );
    const k = i(() => {
      if (!t.items) return [];
      if (!g.value || g.value.trim().length === 0) return h.value;
      const L = g.value.toLowerCase();
      return h.value.filter((te) => String(te.label || te.name || "").toLowerCase().includes(L) || te.tags && String(te.tags).toLowerCase().includes(L));
    }), $ = i(() => {
      if (!t.items) return [];
      if (!t.groupBy) return [{ group: null, items: k.value }];
      const L = {}, te = typeof t.groupBy == "function" ? t.groupBy : (se) => se[t.groupBy];
      return k.value.forEach((se) => {
        const X = te(se) || "Ungrouped";
        L[X] || (L[X] = []), L[X].push(se);
      }), Object.keys(L).map((se) => ({ group: se, items: L[se] }));
    }), y = T({});
    pe($, (L) => {
      L.forEach((te) => {
        const se = String(te.group || "Ungrouped");
        y.value[se] === void 0 && (y.value[se] = !!t.groupDefaultOpen);
      });
    });
    function b(L) {
      if (!t.collapsibleGroups) return !0;
      const te = String(L || "Ungrouped");
      return !!y.value[te];
    }
    function f(L) {
      if (!t.collapsibleGroups) return;
      const te = String(L || "Ungrouped");
      y.value[te] = !y.value[te], l("group-toggle", { group: L, open: y.value[te] });
    }
    function u(L, te) {
      const se = t.groupParents && te ? t.groupParents[te] : void 0;
      (!se || !se.href) && (L.preventDefault(), f(te));
    }
    function d(L, te) {
      if (!te) return;
      const se = t.groupParents && te ? t.groupParents[te] : void 0;
      (L.key === "Enter" || L.key === " ") && (!se || !se.href) && (L.preventDefault(), L.stopPropagation(), f(te));
    }
    function S() {
      const L = s.value;
      if (!L) return;
      L.querySelectorAll("li").forEach((X) => {
        const ue = X.querySelector("svg");
        ue && !ue.classList.contains("rail-icon") && ue.classList.add("rail-icon"), Array.from(X.childNodes).forEach((Re) => {
          if (Re.nodeType === Node.TEXT_NODE) {
            const He = Re.textContent?.trim();
            if (He && He.length) {
              const at = document.createElement("span");
              at.className = "rail-label", at.textContent = He, X.replaceChild(at, Re);
            }
          } else if (Re.nodeType === Node.ELEMENT_NODE) {
            const He = Re;
            if (He.classList.contains("rail-label") || He.classList.contains("rail-icon")) return;
            Array.from(He.childNodes).forEach((dt) => {
              if (dt.nodeType === Node.TEXT_NODE) {
                const ut = dt.textContent?.trim();
                if (ut && ut.length) {
                  const ct = document.createElement("span");
                  ct.className = "rail-label", ct.textContent = ut, He.replaceChild(ct, dt);
                }
              }
            });
          }
        });
      }), L.querySelectorAll(":scope > a, :scope > button").forEach((X) => {
        X.classList.contains("nav-drawer-link") || X.classList.add("nav-drawer-link");
        const ue = X.parentElement;
        if (ue && ue.tagName.toLowerCase() !== "li") {
          const Ae = document.createElement("li");
          Ae.className = "nav-drawer-item", ue.replaceChild(Ae, X), Ae.appendChild(X);
        }
      });
    }
    let w = null, z = null, x = null;
    function E(L, te = h.value) {
      return L == null ? -1 : te.findIndex((se) => String(se.id) === String(L));
    }
    function P(L) {
      w = L.id;
    }
    function R(L) {
      if (z = L.id, L.event && L.event.clientY !== void 0) {
        const te = document.querySelector(`[data-drawer-item-id='${L.id}']`);
        if (te) {
          const se = te.getBoundingClientRect(), X = se.top + se.height / 2;
          x = L.event.clientY < X ? "before" : "after";
        }
      } else
        x = "after";
    }
    function ne(L) {
      if (!t.items || !t.draggable) return;
      const te = L.sourceId !== void 0 ? L.sourceId : w, se = L.id;
      if (!te || !se || String(te) === String(se)) return;
      const X = E(te), ue = E(se);
      if (X === -1 || ue === -1) return;
      const Ae = [...h.value], [Re] = Ae.splice(X, 1);
      Ae.splice(ue, 0, Re), h.value = Ae, l("update:items", Ae), l("reorder", { items: Ae }), w = null, z = null, x = null;
    }
    function ee(L) {
      s.value && (s.value.contains(L.target) || V());
    }
    pe(
      () => t.modelValue,
      (L) => {
        o.value = !!L, Me();
      }
    ), pe(
      () => t.permanent,
      (L) => {
        Me();
      }
    ), pe(o, (L) => {
      l("update:modelValue", L), l(L ? "open" : "close");
    });
    const C = i(() => t.permanent ? !0 : o.value), q = () => {
      t.permanent || (o.value = !1);
    }, re = () => {
      t.closeOnScrimClick && q();
    }, D = (L) => {
      L.key === "Escape" && (t.temporary || t.persistent) && q();
    };
    Le(() => {
      document.addEventListener("keydown", D), document.addEventListener("click", ee), S();
    }), _t(() => {
      S();
    }), Pe(() => {
      document.removeEventListener("keydown", D), document.removeEventListener("click", ee), window.removeEventListener("resize", O);
    });
    let j = null;
    function J(L) {
      return Array.from(L.querySelectorAll('a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'));
    }
    pe(C, (L) => {
      if (L && (t.temporary || t.persistent)) {
        const te = s.value;
        if (!te) return;
        const se = J(te);
        se.length ? se[0].focus() : (te.setAttribute("tabindex", "-1"), te.focus()), j = (X) => {
          if (X.key !== "Tab") return;
          const ue = J(te);
          if (!ue.length) return;
          const Ae = ue[0], Re = ue[ue.length - 1];
          X.shiftKey && document.activeElement === Ae ? (X.preventDefault(), Re.focus()) : !X.shiftKey && document.activeElement === Re && (X.preventDefault(), Ae.focus());
        }, document.addEventListener("keydown", j);
      } else
        j && (document.removeEventListener("keydown", j), j = null);
      S();
    });
    const A = T(!1), H = i(() => t.rail ? !0 : !!(t.hoverExpand || t.expandOnHover));
    let ae;
    const F = () => {
      H.value && (ae && window.clearTimeout(ae), A.value = !0);
    }, V = () => {
      H.value && (ae = window.setTimeout(() => {
        A.value = !1;
      }, 150));
    }, v = i(() => t.rail && !A.value), I = i(() => t.location === "right" ? "right-0" : "left-0"), N = i(() => v.value ? typeof t.railWidth == "number" ? `w-[${t.railWidth}px]` : String(t.railWidth) : typeof t.width == "number" ? `w-[${t.width}px]` : String(t.width)), G = i(() => {
      const L = ["fixed", "h-full", "overflow-hidden", "flex", "flex-col"];
      return t.isStuck && L.push("top-0"), t.location === "right" ? L.push("right-0") : L.push("left-0"), t.rail && L.push("transition-all"), pe(
        () => t.rail,
        (te) => {
          S();
        }
      ), L.join(" ");
    }), Z = i(() => t.rail ? "drawer-rail" : ""), ye = i(() => t.rail && !v.value ? "drawer-expanded" : ""), U = i(() => !(t.rail && v.value)), Y = i(() => t.location === "right" ? "translate-x-full" : "-translate-x-full"), de = i(() => t.zIndex !== void 0 && typeof t.zIndex == "string" && t.zIndex.startsWith("z-") ? t.zIndex : t.overlayAppBar ? "z-50" : "z-10"), xe = i(() => {
      if (t.zIndex !== void 0 && typeof t.zIndex == "number")
        return { zIndex: t.zIndex };
    }), ze = i(() => {
      if (t.zIndex !== void 0 && typeof t.zIndex == "number")
        return { zIndex: t.zIndex - 1 };
    }), ke = T(0), je = () => {
      if (!t.appBarOffset && t.overlayAppBar) {
        ke.value = 0;
        return;
      }
      if (t.appBarHeight !== void 0 && t.appBarHeight !== null) {
        if (typeof t.appBarHeight == "number") ke.value = t.appBarHeight;
        else if (typeof t.appBarHeight == "string") {
          const L = Number(String(t.appBarHeight).replace(/px$/i, ""));
          ke.value = Number.isFinite(L) ? L : 0;
        }
        console.log("Using provided appBarHeight for top padding:", ke.value);
        return;
      }
      if (typeof document < "u") {
        const L = document.querySelector('[data-component="appbar"]');
        if (!L) {
          ke.value = 0;
          return;
        }
        const te = L.getBoundingClientRect();
        ke.value = Math.round(te.height), console.log("Computed top padding for drawer:", ke.value);
      }
    };
    je();
    let Ce;
    const O = () => {
      Ce && window.clearTimeout(Ce), Ce = window.setTimeout(() => {
        je();
      }, 100);
    };
    Le(() => {
      window.addEventListener("resize", O);
    }), Pe(() => {
      window.removeEventListener("resize", O);
    });
    const Q = i(() => t.zIndex !== void 0 && typeof t.zIndex == "number" ? "" : t.overlayAppBar ? "z-40" : "z-0"), fe = be("layout", null), ge = T(null), Oe = T(0);
    function Me() {
      ge.value && (Oe.value = ge.value.getBoundingClientRect().width, fe && !t.rail && fe.register("drawer", t.id, {
        mode: t.modelValue || t.permanent ? "permanent" : "rail",
        right: t.location === "right",
        width: Oe.value
      }));
    }
    return Le(() => {
      ge.value = s.value, Me();
      const L = new ResizeObserver(Me);
      ge.value && L.observe(ge.value), Pe(() => {
        L.disconnect(), fe && fe.unregister("drawer", t.id);
      });
    }), (L, te) => {
      const se = Se("Icon");
      return r(), a("div", Ia, [
        C.value && e.temporary ? (r(), a("div", {
          key: 0,
          class: c(["fixed inset-0", Q.value]),
          style: ce([ze.value]),
          onClick: re
        }, null, 6)) : p("", !0),
        m("nav", {
          ref_key: "navRef",
          ref: s,
          class: c([
            de.value,
            t.location === "right" ? "border-l" : "border",
            "border-color-2 transform transition-transform duration-200 ease-in-out",
            G.value,
            I.value,
            Z.value,
            ye.value,
            e.color,
            N.value,
            !C.value && !e.permanent ? Y.value : "translate-x-0"
          ]),
          style: ce([xe.value, ke.value ? { paddingTop: ke.value + "px" } : void 0]),
          "aria-hidden": !C.value && !e.permanent,
          onClick: F
        }, [
          m("div", Ta, [
            m("div", Ma, [
              U.value ? M(L.$slots, "prepend", { key: 0 }, () => [
                te[1] || (te[1] = m("span", { class: "font-semibold" }, "Menu", -1))
              ], !0) : p("", !0),
              m("div", La, [
                M(L.$slots, "append", {}, void 0, !0),
                !e.permanent && !e.temporary ? (r(), a("button", Aa, [
                  e.location === "left" && !W(De) && v.value && !e.rail ? (r(), _(se, {
                    key: 0,
                    name: "chevron-right",
                    color: "fill-color-4",
                    size: "20"
                  })) : p("", !0),
                  e.location === "left" && !W(De) && !e.rail && !v.value ? (r(), _(se, {
                    key: 1,
                    name: "chevron-left",
                    color: "fill-color-4",
                    size: "20"
                  })) : p("", !0),
                  e.location === "right" && W(De) && !e.rail && v.value ? (r(), _(se, {
                    key: 2,
                    name: "chevron-left",
                    color: "fill-color-4",
                    size: "20"
                  })) : p("", !0),
                  e.location === "right" && W(De) && !e.rail && !v.value ? (r(), _(se, {
                    key: 3,
                    name: "chevron-right",
                    color: "fill-color-4",
                    size: "20"
                  })) : p("", !0)
                ])) : p("", !0),
                e.temporary ? (r(), a("button", {
                  key: 1,
                  onClick: q,
                  class: c(["ml-2 rounded p-2"]),
                  "aria-label": "Close drawer"
                }, [
                  K(se, {
                    name: "x-mark",
                    color: "fill-color-4",
                    class: "hover:fill-color-3",
                    size: "20"
                  })
                ])) : p("", !0)
              ])
            ]),
            m("div", Pa, [
              t.items ? (r(), a("div", Da, [
                t.filterable && !(t.rail && v.value) ? (r(), a("div", Oa, [
                  K(W(wt), {
                    prepend: "magnifying-glass",
                    label: "Search",
                    modelValue: g.value,
                    "onUpdate:modelValue": te[0] || (te[0] = (X) => g.value = X),
                    placeholder: t.searchPlaceholder
                  }, null, 8, ["modelValue", "placeholder"])
                ])) : p("", !0),
                (r(!0), a(ie, null, ve($.value, (X) => (r(), a("div", {
                  key: X.group,
                  class: c(["py-2", v.value ? "py-1" : ""])
                }, [
                  X.group ? (r(), a("div", {
                    key: 0,
                    class: c(["group-header px-3 pt-3 pb-1 text-lg uppercase flex items-center justify-between", L.groupHeaderStyles, v.value ? "pt-1 pb-0 px-1" : ""]),
                    role: "button",
                    tabindex: t.collapsibleGroups ? 0 : -1,
                    onClick: oe((ue) => f(X.group), ["prevent"]),
                    onKeydown: [
                      $e(oe((ue) => f(X.group), ["prevent"]), ["enter"]),
                      $e(oe((ue) => f(X.group), ["prevent"]), ["space"])
                    ],
                    "aria-expanded": b(X.group)
                  }, [
                    m("span", ja, [
                      t.renderGroupParent ? (r(), _(Ke(t.groupParents && t.groupParents[X.group] && t.groupParents[X.group].href ? "a" : "button"), {
                        key: 0,
                        href: t.groupParents && t.groupParents[X.group] && t.groupParents[X.group].href || void 0,
                        class: "group-parent flex items-center gap-3 px-0 py-0 w-full text-left",
                        onClick: oe((ue) => u(ue, X.group), ["stop"]),
                        onKeydown: (ue) => d(ue, X.group)
                      }, {
                        default: le(() => [
                          t.groupParents && t.groupParents[X.group] && t.groupParents[X.group].icon ? (r(), a("span", Na, [
                            K(se, {
                              name: t.groupParents[X.group].icon,
                              size: "18"
                            }, null, 8, ["name"])
                          ])) : t.groupIcons && t.groupIcons[X.group] ? (r(), a("span", Ra, [
                            K(se, {
                              name: t.groupIcons[X.group],
                              size: "18"
                            }, null, 8, ["name"])
                          ])) : p("", !0),
                          !t.rail || !v.value ? (r(), a("span", {
                            key: 2,
                            class: c(["text-lg uppercase", L.groupHeaderStyles])
                          }, B(t.groupParents && t.groupParents[X.group] && t.groupParents[X.group].label || X.group), 3)) : p("", !0)
                        ]),
                        _: 2
                      }, 1064, ["href", "onClick", "onKeydown"])) : (r(), a(ie, { key: 1 }, [
                        t.groupIcons && t.groupIcons[X.group] ? (r(), a("span", Ua, [
                          K(se, {
                            name: t.groupIcons[X.group],
                            size: "18"
                          }, null, 8, ["name"])
                        ])) : p("", !0),
                        !t.rail || !v.value ? (r(), a("span", {
                          key: 1,
                          class: c(["text-lg uppercase", L.groupHeaderStyles])
                        }, B(X.group), 3)) : p("", !0)
                      ], 64))
                    ]),
                    t.collapsibleGroups && (!t.rail || !v.value) ? (r(), a("button", {
                      key: 0,
                      onClick: oe((ue) => f(X.group), ["stop", "prevent"]),
                      onKeydown: [
                        $e(oe((ue) => f(X.group), ["stop", "prevent"]), ["enter"]),
                        $e(oe((ue) => f(X.group), ["stop", "prevent"]), ["space"])
                      ],
                      class: c(["px-2 py-1 rounded focus:outline-none", L.groupHeaderStyles]),
                      style: { opacity: 0.7 },
                      "aria-expanded": b(X.group)
                    }, [
                      K(se, {
                        name: "chevron-down",
                        size: "16",
                        class: c({ "rotate-180": b(X.group) })
                      }, null, 8, ["class"])
                    ], 42, Ha)) : p("", !0)
                  ], 42, Ea)) : p("", !0),
                  Ee(m("ul", {
                    class: c(["py-1", v.value ? "py-0" : ""])
                  }, [
                    (r(!0), a(ie, null, ve(X.items, (ue) => (r(), _(W(Ht), {
                      key: ue.id,
                      id: ue.id,
                      href: ue.href,
                      draggable: t.draggable && !ue.disabled,
                      dragging: String(W(w)) === String(ue.id),
                      "is-drag-over": String(W(z)) === String(ue.id),
                      "drag-pos": W(x),
                      onDragstart: P,
                      onDragover: R,
                      onDragleave: (Ae) => {
                        String(W(z)) === String(ue.id) && (St(z) ? z.value = null : z = null, St(x) ? x.value = null : x = null);
                      },
                      onDrop: ne
                    }, {
                      default: le(() => [
                        ue.icon ? (r(), _(se, {
                          key: 0,
                          name: ue.icon,
                          size: "20",
                          class: "rail-icon mr-2"
                        }, null, 8, ["name"])) : p("", !0),
                        m("span", Wa, B(ue.label), 1)
                      ]),
                      _: 2
                    }, 1032, ["id", "href", "draggable", "dragging", "is-drag-over", "drag-pos", "onDragleave"]))), 128))
                  ], 2), [
                    [qe, b(X.group)]
                  ])
                ], 2))), 128))
              ])) : (r(), a("div", Fa, [
                M(L.$slots, "default", {}, void 0, !0)
              ]))
            ]),
            m("div", qa, [
              M(L.$slots, "footer", {}, void 0, !0)
            ])
          ])
        ], 14, Va)
      ]);
    };
  }
}, Ga = /* @__PURE__ */ me(Ka, [["__scopeId", "data-v-177419db"]]), Ya = ["data-drawer-item-id", "draggable"], Xa = ["href"], Ja = {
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
  setup(e, { emit: n }) {
    const t = e, l = n, o = ($) => {
      t.draggable && ($.dataTransfer.setData("text/plain", String(t.id)), l("dragstart", { id: t.id, event: $ }));
    }, s = ($) => {
      t.draggable && l("dragover", { id: t.id, event: $ });
    }, h = ($) => {
      l("dragleave", { id: t.id, event: $ });
    }, g = ($) => {
      const y = $.dataTransfer.getData("text/plain");
      l("drop", { id: t.id, sourceId: y, event: $ });
    }, k = ($) => {
      l("click", { id: t.id, event: $ });
    };
    return ($, y) => (r(), a("li", {
      "data-drawer-item-id": e.id,
      draggable: e.draggable,
      class: c([
        "nav-drawer-item flex items-center px-3 py-2 rounded-md cursor-pointer transition-colors",
        "hover:bg-color-2",
        e.dragging ? "opacity-50" : "",
        e.isDragOver && e.dragPos === "before" ? "border-t-2 border-color-1" : "",
        e.isDragOver && e.dragPos === "after" ? "border-b-2 border-color-1" : ""
      ]),
      onDragstart: o,
      onDragover: oe(s, ["prevent"]),
      onDragleave: h,
      onDrop: oe(g, ["prevent"]),
      onClick: k
    }, [
      e.href ? (r(), a("a", {
        key: 0,
        href: e.href,
        class: "flex items-center w-full"
      }, [
        M($.$slots, "default", {}, void 0, !0)
      ], 8, Xa)) : M($.$slots, "default", { key: 1 }, void 0, !0)
    ], 42, Ya));
  }
}, Ht = /* @__PURE__ */ me(Ja, [["__scopeId", "data-v-464014e1"]]), Qa = "h-3.5", Za = "gap-2.5", _a = /* @__PURE__ */ Te({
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
    const n = e, t = (g) => g === void 0 ? void 0 : typeof g == "number" ? `${g}px` : g, l = i(() => [
      "relative overflow-hidden bg-color-3",
      n.animation === "pulse" && "animate-pulse",
      n.animation === "wave" && "ui-skeleton-wave"
    ]), o = i(
      () => n.rounded ? Ie[n.rounded] : n.variant === "rect" ? "rounded-lg" : "rounded"
    ), s = i(() => n.variant === "circle" ? "rounded-full shrink-0" : o.value), h = i(() => {
      const g = t(n.width);
      if (n.variant === "circle") {
        const k = g ?? "40px";
        return { width: k, height: t(n.height) ?? k };
      }
      return n.variant === "rect" ? { width: g ?? "100%", height: t(n.height) ?? "8rem" } : { width: g ?? "100%", height: t(n.height) ?? "0.875rem" };
    });
    return (g, k) => e.variant === "text" && e.lines > 1 ? (r(), a("div", {
      key: 0,
      class: c(["flex flex-col", Za]),
      "aria-hidden": "true"
    }, [
      (r(!0), a(ie, null, ve(e.lines, ($) => (r(), a("div", {
        key: $,
        class: c([l.value, o.value, Qa]),
        style: ce({ width: $ === e.lines ? e.lastLineWidth : t(e.width) ?? "100%" })
      }, null, 6))), 128))
    ])) : (r(), a("div", {
      key: 1,
      "aria-hidden": "true",
      class: c([l.value, s.value]),
      style: ce(h.value)
    }, null, 6));
  }
}), eo = /* @__PURE__ */ me(_a, [["__scopeId", "data-v-48b9f9b2"]]), to = {
  key: 0,
  class: "flex-shrink-0"
}, lo = { class: "flex-1 min-w-0" }, no = {
  key: 0,
  class: "font-semibold text-sm mb-1"
}, ro = {
  key: 3,
  class: "absolute bottom-0 left-0 right-0 h-1 bg-black/20 rounded-b overflow-hidden"
}, ao = {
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
  setup(e, { emit: n }) {
    const t = e, l = n, o = T(100);
    let s = null;
    const h = i(() => {
      const y = {
        default: "bg-color-2 text-ui-text-color border-color",
        success: "bg-green-50 text-success border-green-400",
        error: "bg-red-50 text-error border-red-400",
        warning: "bg-yellow-50 text-warning border-yellow-400",
        info: "bg-blue-50 text-info border-blue-400"
      };
      return y[t.variant] || y.default;
    }), g = i(() => {
      if (t.icon && !["success", "error", "warning", "info"].includes(t.icon))
        return t.icon;
      const y = {
        success: "check-circle",
        error: "x-circle",
        warning: "exclamation-triangle",
        info: "information-circle",
        default: "bell"
      };
      return y[t.variant] || y.default;
    }), k = () => {
      l("update:modelValue", !1), l("close");
    }, $ = () => {
      l("action"), t.onAction && t.onAction();
    };
    return pe(() => t.modelValue, (y) => {
      if (y && t.showProgress && t.timeout > 0) {
        o.value = 100;
        const b = 50, f = 100 / t.timeout * b;
        s = setInterval(() => {
          o.value -= f, o.value <= 0 && (clearInterval(s), o.value = 0);
        }, b);
      }
    }, { immediate: !0 }), Pe(() => {
      s && clearInterval(s);
    }), (y, b) => {
      const f = Se("Icon");
      return r(), _(Be, {
        "enter-active-class": "transition-all duration-300",
        "enter-from-class": "translate-x-full opacity-0",
        "enter-to-class": "translate-x-0 opacity-100",
        "leave-active-class": "transition-all duration-200",
        "leave-from-class": "translate-x-0 opacity-100",
        "leave-to-class": "translate-x-full opacity-0"
      }, {
        default: le(() => [
          e.modelValue ? (r(), a("div", {
            key: 0,
            class: c([
              "min-w-[300px] max-w-md rounded-lg shadow-lg border",
              "flex items-start gap-3 pointer-events-auto",
              h.value,
              e.multiline ? "flex-col p-4" : "items-center px-4 py-3"
            ]),
            role: "alert"
          }, [
            e.icon || e.variant !== "default" ? (r(), a("div", to, [
              K(f, {
                name: g.value,
                size: 20,
                color: "text-current"
              }, null, 8, ["name"])
            ])) : p("", !0),
            m("div", lo, [
              e.title ? (r(), a("h3", no, B(e.title), 1)) : p("", !0),
              m("p", {
                class: c(["text-sm", e.multiline ? "" : "truncate"])
              }, B(e.message), 3)
            ]),
            e.action ? (r(), a("button", {
              key: 1,
              onClick: $,
              class: "flex-shrink-0 px-3 py-1 text-sm font-medium rounded hover:bg-black/10 transition-colors"
            }, B(e.action), 1)) : p("", !0),
            e.closeable ? (r(), a("button", {
              key: 2,
              onClick: k,
              class: "flex-shrink-0 p-1 rounded hover:bg-black/10 transition-colors"
            }, [
              K(f, {
                name: "x-mark",
                size: 16,
                color: "text-current"
              })
            ])) : p("", !0),
            e.showProgress && e.timeout > 0 ? (r(), a("div", ro, [
              m("div", {
                class: "h-full bg-current transition-all ease-linear",
                style: ce({ width: o.value + "%" })
              }, null, 4)
            ])) : p("", !0)
          ], 2)) : p("", !0)
        ]),
        _: 1
      });
    };
  }
}, oo = /* @__PURE__ */ me(ao, [["__scopeId", "data-v-5076a311"]]), so = {
  class: "inline-flex items-center gap-2 align-middle",
  role: "status"
}, io = {
  key: 0,
  class: "text-sm ui-text-secondary"
}, uo = /* @__PURE__ */ Te({
  __name: "Spinner",
  props: {
    size: { default: "sm" },
    width: {},
    color: { default: "primary" },
    label: {}
  },
  setup(e) {
    return (n, t) => (r(), a("span", so, [
      K(Ut, {
        indeterminate: "",
        size: e.size,
        width: e.width,
        color: e.color,
        "aria-label": e.label || "Loading"
      }, null, 8, ["size", "width", "color", "aria-label"]),
      e.label ? (r(), a("span", io, B(e.label), 1)) : p("", !0)
    ]));
  }
}), Wt = T(0);
let Mt = !1;
function co() {
  Mt || typeof MutationObserver > "u" || typeof document > "u" || (Mt = !0, new MutationObserver(() => Wt.value++).observe(document.documentElement, {
    attributes: !0,
    subtree: !0,
    attributeFilter: ["dir"]
  }));
}
function Ft(e, n = () => {
}) {
  const t = T(!1);
  return Le(() => {
    co(), t.value = !0;
  }), i(() => {
    const l = n();
    if (typeof l == "boolean") return l;
    if (Wt.value, De.value, !t.value) return De.value;
    const o = Dt(e)?.parentElement;
    return o ? getComputedStyle(o).direction === "rtl" : De.value;
  });
}
const fo = {
  key: 1,
  class: "block"
}, go = ["onClick", "onKeydown"], mo = {
  key: 0,
  class: "font-semibold mb-1"
}, vo = {
  key: 1,
  class: "text-secondary text-xs mb-2"
}, yo = {
  key: 2,
  class: "text-sm"
}, po = {
  key: 0,
  class: "absolute z-10 flex items-center justify-center left-1/2 -translate-x-1/2 top-0"
}, ho = ["onClick", "onKeydown"], bo = {
  key: 0,
  class: "font-semibold mb-1"
}, xo = {
  key: 1,
  class: "text-secondary text-xs mb-2"
}, wo = {
  key: 2,
  class: "text-sm"
}, ko = {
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
    rtl: {
      type: Boolean,
      // undefined = follow the page / surrounding direction
      default: void 0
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
  setup(e, { emit: n }) {
    const { language: t } = be("i18n", { language: T("en"), t: (w) => w, setLanguage: () => {
    } }), l = e, o = T(null), s = Ft(o, () => l.rtl), h = it(), g = i(() => !!h.item), k = i(() => !!h.default), $ = i(() => !!h.dot), y = i(() => {
      const w = Number(l.dotSize);
      return l.dotSize !== "" && l.dotSize !== null && !Number.isNaN(w) ? w : l.dotSize === "sm" ? 10 : l.dotSize === "lg" ? 16 : 12;
    }), b = i(() => l.gap ?? 16);
    function f(w) {
      if (l.direction === "horizontal") return "bottom";
      if (l.side === "one")
        return s.value ? "right" : "left";
      const x = (l.alternate ? w % 2 === 0 : !0) ? "left" : "right";
      return s.value ? x === "left" ? "right" : "left" : x;
    }
    function u(w) {
      return l.direction === "horizontal" ? {} : l.side === "one" ? {
        maxWidth: "100%",
        marginLeft: "0",
        marginRight: "0",
        marginInlineStart: b.value + "px",
        marginInlineEnd: "0"
      } : f(w) === "left" ? {
        maxWidth: "50%",
        marginLeft: "0",
        marginRight: "calc(50% + 16px)"
      } : {
        maxWidth: "50%",
        marginRight: "0",
        marginLeft: "calc(50% + 16px)"
      };
    }
    function d(w) {
      switch (w.status ?? "default") {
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
    const S = n;
    return (w, z) => (r(), a("div", {
      ref_key: "timelineRoot",
      ref: o,
      class: c(["relative ui-text-color", [
        e.direction === "vertical" ? "py-2" : "py-6 px-2"
      ]])
    }, [
      e.segmented ? p("", !0) : (r(), a("div", {
        key: 0,
        class: c([
          "absolute top-0 bottom-0 w-0.5 bg-color-4",
          e.direction === "vertical" && e.side === "both" ? "left-1/2 -translate-x-1/2" : "",
          e.direction === "horizontal" ? "left-0 right-0 h-0.5 w-full" : "h-full",
          e.lineStyle === "dashed" ? "timeline-dashed-line" : ""
        ]),
        style: ce({
          top: e.direction === "horizontal" ? `calc(24px + (${y.value}px / 2))` : "0",
          ...e.direction === "vertical" && e.side === "one" ? W(s) ? { right: `${y.value / 2 - 1}px` } : { left: `${y.value / 2 - 1}px` } : {}
        })
      }, null, 6)),
      e.direction === "vertical" ? (r(), a("div", fo, [
        (r(!0), a(ie, null, ve(e.items, (x, E) => (r(), a("div", {
          key: x.id ?? E,
          class: c([
            "relative clear-both",
            e.condensed ? "mb-3" : "mb-6"
          ])
        }, [
          e.segmented && E < e.items.length - 1 ? (r(), a("div", {
            key: 0,
            class: c(["absolute w-0.5", x.lineClass || "bg-color-3"]),
            style: ce({
              // From the bottom of this dot to the top of the next one: the next
              // dot sits 0.5rem below its item's top, past the gap between items.
              top: `calc(0.5rem + ${y.value}px)`,
              bottom: `calc(-${e.condensed ? 12 : 24}px - 0.5rem)`,
              ...e.side === "one" ? W(s) ? { right: `${y.value / 2 - 1}px` } : { left: `${y.value / 2 - 1}px` } : { left: "50%", transform: "translateX(-50%)" }
            })
          }, null, 6)) : p("", !0),
          $.value ? (r(), a("div", {
            key: 1,
            class: c([
              "absolute z-10 flex items-center justify-center",
              e.side === "one" ? W(s) ? "right-0" : "left-0" : "left-1/2 -translate-x-1/2"
            ]),
            style: { top: "0.5rem" }
          }, [
            M(w.$slots, "dot", {
              item: x,
              index: E
            }, void 0, !0)
          ], 2)) : (r(), a("div", {
            key: 2,
            class: c([
              "absolute rounded-full border border-solid shadow-sm",
              d(x),
              e.side === "one" ? W(s) ? "right-0" : "left-0" : "left-1/2 -translate-x-1/2"
            ]),
            style: ce({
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
              x.cardClass
            ]),
            style: ce({
              background: "var(--color-1)",
              ...u(E),
              ...x.cardStyle || {}
            }),
            role: "group",
            tabindex: "0",
            onClick: (P) => S("item-click", { item: x, index: E }),
            onKeydown: [
              $e(oe((P) => S("item-click", { item: x, index: E }), ["prevent"]), ["enter"]),
              $e(oe((P) => S("item-click", { item: x, index: E }), ["prevent"]), ["space"])
            ]
          }, [
            g.value ? M(w.$slots, "item", {
              key: 0,
              item: x,
              index: E
            }, void 0, !0) : k.value ? M(w.$slots, "default", {
              key: 1,
              item: x,
              index: E
            }, void 0, !0) : (r(), a(ie, { key: 2 }, [
              x.title ? (r(), a("div", mo, B(x.title), 1)) : p("", !0),
              x.time ? (r(), a("div", vo, B(x.time), 1)) : p("", !0),
              x.content ? (r(), a("div", yo, B(x.content), 1)) : p("", !0)
            ], 64))
          ], 46, go)
        ], 2))), 128))
      ])) : (r(), a("div", {
        key: 2,
        class: c(["flex gap-6 items-start justify-between relative", [e.equalizeCards ? "items-stretch" : ""]])
      }, [
        (r(!0), a(ie, null, ve(e.items, (x, E) => (r(), a("div", {
          key: x.id ?? E,
          class: "relative flex flex-col flex-1 pt-6"
        }, [
          $.value ? (r(), a("div", po, [
            M(w.$slots, "dot", {
              item: x,
              index: E
            }, void 0, !0)
          ])) : (r(), a("div", {
            key: 1,
            class: c([
              "absolute rounded-full border border-solid shadow-sm left-1/2 -translate-x-1/2 top-0",
              d(x)
            ]),
            style: ce({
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
              x.cardClass
            ]),
            style: ce({ background: "var(--color-2)", ...x.cardStyle || {} }),
            role: "group",
            tabindex: "0",
            onClick: (P) => S("item-click", { item: x, index: E }),
            onKeydown: [
              $e(oe((P) => S("item-click", { item: x, index: E }), ["prevent"]), ["enter"]),
              $e(oe((P) => S("item-click", { item: x, index: E }), ["prevent"]), ["space"])
            ]
          }, [
            g.value ? M(w.$slots, "item", {
              key: 0,
              item: x,
              index: E
            }, void 0, !0) : k.value ? M(w.$slots, "default", {
              key: 1,
              item: x,
              index: E
            }, void 0, !0) : (r(), a(ie, { key: 2 }, [
              x.title ? (r(), a("div", bo, B(x.title), 1)) : p("", !0),
              x.time ? (r(), a("div", xo, B(x.time), 1)) : p("", !0),
              x.content ? (r(), a("div", wo, B(x.content), 1)) : p("", !0)
            ], 64))
          ], 46, ho)
        ]))), 128))
      ], 2))
    ], 2));
  }
}, So = /* @__PURE__ */ me(ko, [["__scopeId", "data-v-077de07b"]]), Co = { class: "v-timeline-item" }, $o = { class: "v-timeline-item__opposite py-2 px-4" }, zo = {
  key: 0,
  class: "v-timeline-item__icon"
}, Bo = { class: "v-timeline-item__content py-2 px-4 rounded-md" }, Io = {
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
    const n = be("timeline", null);
    return i(() => ({
      "v-timeline-item": !0,
      "v-timeline-item--alternate": n?.align === "alternate"
    })), (t, l) => (r(), a("div", Co, [
      m("div", $o, [
        M(t.$slots, "opposite", {}, void 0, !0)
      ]),
      e.hideDot ? p("", !0) : (r(), a("div", {
        key: 0,
        class: "v-timeline-item__dot rounded-full mt-3",
        style: ce({ background: e.color })
      }, [
        M(t.$slots, "icon", {}, () => [
          e.icon ? (r(), a("span", zo, B(e.icon), 1)) : p("", !0)
        ], !0)
      ], 4)),
      m("div", Bo, [
        M(t.$slots, "default", {}, void 0, !0)
      ])
    ]));
  }
}, Vo = /* @__PURE__ */ me(Io, [["__scopeId", "data-v-6b3c0fc8"]]), To = ["id", "dir"], Mo = ["aria-orientation", "aria-label"], Lo = ["id", "aria-selected", "aria-controls", "tabindex", "disabled", "onClick", "onKeydown"], Ao = ["aria-label", "onClick"], Po = {
  key: 0,
  class: "absolute top-1/2 -translate-y-1/2 right-0 flex items-center gap-1 bg-gradient-to-l from-color-1 via-color-1 to-transparent pl-6 pr-1"
}, Do = ["id", "aria-labelledby"], Oo = {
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
  setup(e, { emit: n }) {
    const t = e, l = n, o = i(() => (
      /** @type {any[]} */
      t.tabs
    )), s = T(`tabs-${Math.random().toString(36).substr(2, 9)}`), h = T(t.modelValue), g = T(null), k = T(!1), $ = T(!1), y = T(null), b = Ft(y), f = i(() => t.scrollable), u = i(() => f.value ? t.vertical ? "overflow-y-auto" : "overflow-x-auto" : "overflow-visible"), d = ["default", "pills"], S = i(() => ({ left: "self-start", center: "self-center", right: "self-end" })[t.align] || "self-start"), w = i(() => ({ left: "justify-start", center: "justify-center", right: "justify-end" })[t.align] || "justify-start"), z = i(() => t.vertical || t.fullWidth ? "" : d.includes(t.variant) ? S.value : w.value), x = i(() => {
      const v = [];
      return t.variant === "default" ? t.vertical ? v.push("inline-flex flex-col h-auto items-stretch rounded-lg bg-color-2 p-1 ui-text-secondary") : v.push("inline-flex h-10 items-center rounded-lg bg-color-2 p-1 ui-text-secondary") : t.variant === "outline" ? t.vertical ? v.push("flex flex-col space-y-1 border-r border-color-3 pr-4") : v.push("flex border-b border-color-3") : t.variant === "pills" ? (v.push("flex gap-2"), t.vertical && v.push("flex-col")) : t.variant === "underline" && (t.vertical ? v.push("flex flex-col space-y-1 border-r-2 border-color-3 pr-4") : v.push("flex border-b-2 border-color-3")), t.fullWidth && !t.vertical && v.push("w-full"), z.value && v.push(z.value), v.join(" ");
    }), E = i(() => t.variant === "default" ? t.fullWidth ? "w-full" : "" : t.variant === "outline" || t.variant === "underline" ? t.vertical ? "" : t.fullWidth ? "w-full" : "inline-flex" : ""), P = i(() => f.value && t.contentHeight ? "flex-1 min-w-0 min-h-0 overflow-auto" : "flex-1 min-w-0"), R = i(() => {
      const v = {
        sm: "text-xs px-2.5 py-1.5",
        default: "text-sm px-3 py-2",
        lg: "text-base px-4 py-2.5"
      };
      return v[t.size] || v.default;
    }), ne = i(() => {
      const v = {
        sm: "h-3.5 w-3.5",
        default: "h-4 w-4",
        lg: "h-5 w-5"
      };
      return v[t.size] || v.default;
    }), ee = i(() => {
      const v = {
        sm: "h-4 min-w-4 px-1 text-[10px]",
        default: "h-5 min-w-5 px-1.5 text-xs",
        lg: "h-6 min-w-6 px-2 text-xs"
      };
      return v[t.size] || v.default;
    }), C = (v) => {
      const I = h.value === v, G = o.value[v]?.disabled || t.disabled;
      let Z = "font-medium ";
      return t.fullWidth && !t.vertical && (Z += "flex-1 "), t.vertical && (Z += "w-full justify-start "), t.variant === "default" ? (Z += "rounded-md ", I ? Z += "bg-color-1 ui-text-color shadow-sm " : G || (Z += "hover:bg-color-3 hover:ui-text-color ")) : t.variant === "outline" ? t.vertical ? (Z += "rounded-md border border-transparent ", I ? Z += "border-color-3 bg-color-1 ui-text-color shadow-sm " : G || (Z += "ui-text-secondary hover:ui-text-color hover:bg-color-2 ")) : (Z += "border-b-2 -mb-[2px] rounded-none ", I ? Z += "border-primary ui-text-color " : G || (Z += "border-transparent ui-text-secondary hover:ui-text-color hover:border-color-4 ")) : t.variant === "pills" ? (Z += "rounded-full ", I ? Z += "bg-primary text-white shadow-sm " : G || (Z += "ui-text-secondary hover:ui-text-color hover:bg-color-2 ")) : t.variant === "underline" && (t.vertical ? (Z += "border-r-2 -mr-[2px] rounded-none pr-4 ", I ? Z += "border-primary ui-text-color " : G || (Z += "border-transparent ui-text-secondary hover:ui-text-color hover:border-color-4 ")) : (Z += "border-b-2 -mb-[2px] rounded-none ", I ? Z += "border-primary ui-text-color " : G || (Z += "border-transparent ui-text-secondary hover:ui-text-color "))), Z;
    }, q = (v) => {
      const I = String(v?.badgeVariant || "").toLowerCase();
      return I.includes("error") || I.includes("danger") || I.includes("red") ? "bg-red-500 text-white" : I.includes("success") || I.includes("green") ? "bg-green-500 text-white" : I.includes("warning") || I.includes("yellow") ? "bg-yellow-500 text-white" : I.includes("info") || I.includes("blue") ? "bg-blue-500 text-white" : I.includes("secondary") ? "bg-color-3 ui-text-color" : "bg-primary text-white";
    }, re = i(() => {
      const v = {
        sm: "mt-3",
        default: "mt-4",
        lg: "mt-6"
      };
      return t.vertical ? "pl-0" : v[t.size] || v.default;
    }), D = (v) => {
      o.value[v]?.disabled || t.disabled || (h.value = v, l("update:modelValue", v), l("change", v), f.value && Ne(() => {
        const N = document.getElementById(`tab-${s.value}-${v}`), G = g.value;
        if (N && G) {
          const Z = N.offsetLeft, ye = Z + N.offsetWidth, U = G.scrollLeft, Y = U + G.clientWidth;
          Z < U ? G.scrollTo({ left: Z - 8, behavior: "smooth" }) : ye > Y && G.scrollTo({ left: ye - G.clientWidth + 8, behavior: "smooth" });
        }
      }));
    }, j = (v) => {
      l("close", v);
    }, J = (v, I) => {
      l("keydown", v, I);
      const N = o.value.length;
      let G = I;
      const Z = (ye, U) => {
        let Y = ye;
        for (let de = 0; de < N; de++)
          if (Y = (Y + U + N) % N, !o.value[Y]?.disabled)
            return Y;
        return ye;
      };
      switch (v.key) {
        case "ArrowDown":
          t.vertical && (v.preventDefault(), G = Z(I, 1));
          break;
        case "ArrowUp":
          t.vertical && (v.preventDefault(), G = Z(I, -1));
          break;
        case "ArrowRight":
          t.vertical || (v.preventDefault(), G = Z(I, b.value ? -1 : 1));
          break;
        case "ArrowLeft":
          t.vertical || (v.preventDefault(), G = Z(I, b.value ? 1 : -1));
          break;
        case "Home":
          v.preventDefault(), G = Z(-1, 1);
          break;
        case "End":
          v.preventDefault(), G = Z(N, -1);
          break;
      }
      G !== I && (D(G), document.getElementById(`tab-${s.value}-${G}`)?.focus());
    }, A = (v) => {
      if (!g.value || !f.value) return;
      const I = Math.max(200, g.value.clientWidth * 0.5);
      g.value.scrollBy({ left: v * I, behavior: "smooth" });
    }, H = () => {
      if (!g.value || !f.value) {
        k.value = !1, $.value = !1;
        return;
      }
      const { scrollLeft: v, scrollWidth: I, clientWidth: N } = g.value;
      k.value = v > 0, $.value = v < I - N - 10;
    };
    pe(
      () => t.modelValue,
      (v) => {
        h.value = v;
      }
    );
    let ae = null;
    const F = () => {
      !g.value || !f.value || (Ne(H), g.value.addEventListener("scroll", H), typeof ResizeObserver < "u" && (ae = new ResizeObserver(H), ae.observe(g.value)));
    }, V = () => {
      g.value && g.value.removeEventListener("scroll", H), ae && (ae.disconnect(), ae = null);
    };
    return pe(f, (v) => {
      V(), v && F();
    }), Le(() => {
      f.value && F();
    }), Pe(() => {
      V();
    }), (v, I) => (r(), a("div", {
      ref_key: "tabRoot",
      ref: y,
      id: s.value,
      dir: W(b) ? "rtl" : "ltr",
      class: c([
        e.vertical ? "flex flex-row gap-6" : "flex flex-col",
        e.scrollable && e.contentHeight ? e.contentHeight : "",
        e.scrollable ? "" : "h-auto"
      ])
    }, [
      m("div", {
        ref_key: "scrollContainer",
        ref: g,
        role: "tablist",
        "aria-orientation": e.vertical ? "vertical" : "horizontal",
        "aria-label": e.ariaLabel,
        class: c([
          "relative flex-shrink-0",
          u.value,
          x.value
        ])
      }, [
        m("div", {
          class: c([
            "flex",
            e.vertical ? "flex-col space-y-1" : e.scrollable ? "flex-row whitespace-nowrap" : "flex-row flex-wrap",
            E.value
          ])
        }, [
          (r(!0), a(ie, null, ve(o.value, (N, G) => (r(), a("button", {
            id: `tab-${s.value}-${G}`,
            key: G,
            role: "tab",
            type: "button",
            "aria-selected": h.value === G,
            "aria-controls": `panel-${s.value}-${G}`,
            tabindex: h.value === G ? 0 : -1,
            disabled: N.disabled || e.disabled,
            class: c([
              "relative inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
              "disabled:pointer-events-none disabled:opacity-50",
              R.value,
              C(G)
            ]),
            onClick: (Z) => D(G),
            onKeydown: (Z) => J(Z, G)
          }, [
            N.icon ? (r(), _(Ke(N.icon), {
              key: 0,
              class: c(ne.value)
            }, null, 8, ["class"])) : p("", !0),
            m("span", null, B(N.label), 1),
            N.badge ? (r(), a("span", {
              key: 1,
              class: c([
                "inline-flex items-center justify-center rounded-full text-xs font-medium",
                ee.value,
                q(N)
              ])
            }, B(N.badge), 3)) : p("", !0),
            e.closable && !N.disabled ? (r(), a("button", {
              key: 2,
              type: "button",
              "aria-label": `Close ${N.label}`,
              class: "ml-1 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
              onClick: oe((Z) => j(G), ["stop"])
            }, [...I[2] || (I[2] = [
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
            ])], 8, Ao)) : p("", !0)
          ], 42, Lo))), 128))
        ], 2),
        !e.vertical && e.scrollable && e.showScrollButtons && (k.value || $.value) ? (r(), a("div", Po, [
          k.value ? (r(), a("button", {
            key: 0,
            type: "button",
            class: "inline-flex items-center justify-center rounded-md h-7 w-7 ui-text-secondary hover:ui-text-primary hover:bg-color-3 transition-colors",
            onClick: I[0] || (I[0] = (N) => A(-1))
          }, [...I[3] || (I[3] = [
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
          ])])) : p("", !0),
          $.value ? (r(), a("button", {
            key: 1,
            type: "button",
            class: "inline-flex items-center justify-center rounded-md h-7 w-7 ui-text-secondary hover:ui-text-primary hover:bg-color-3 transition-colors",
            onClick: I[1] || (I[1] = (N) => A(1))
          }, [...I[4] || (I[4] = [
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
          ])])) : p("", !0)
        ])) : p("", !0)
      ], 10, Mo),
      m("div", {
        class: c(P.value)
      }, [
        (r(!0), a(ie, null, ve(o.value, (N, G) => (r(), a(ie, { key: G }, [
          !e.lazy || h.value === G ? Ee((r(), a("div", {
            key: 0,
            id: `panel-${s.value}-${G}`,
            role: "tabpanel",
            "aria-labelledby": `tab-${s.value}-${G}`,
            tabindex: 0,
            class: c(["focus-visible:outline-none", re.value])
          }, [
            M(v.$slots, `content-${G}`, { tab: N }, () => [
              he(B(N.content), 1)
            ])
          ], 10, Do)), [
            [qe, h.value === G]
          ]) : p("", !0)
        ], 64))), 128))
      ], 2)
    ], 10, To));
  }
}, Eo = ["title"], jo = {
  key: 0,
  class: "w-5 h-5 transition-transform duration-300 ease-in-out hover:rotate-15",
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, No = {
  key: 1,
  class: "w-5 h-5 transition-transform duration-300 ease-in-out hover:rotate-15",
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, Ro = { class: "sr-only" }, Uo = /* @__PURE__ */ Te({
  __name: "ThemeToggle",
  setup(e) {
    const n = T(!1);
    Le(() => {
      const o = localStorage.getItem("theme");
      o ? n.value = o === "dark" : n.value = window.matchMedia("(prefers-color-scheme: dark)").matches, t();
    }), pe(n, () => {
      t(), localStorage.setItem("theme", n.value ? "dark" : "light");
    });
    const t = () => {
      n.value ? document.documentElement.classList.add("dark") : document.documentElement.classList.remove("dark");
    }, l = () => {
      n.value = !n.value;
    };
    return (o, s) => (r(), a("button", {
      onClick: l,
      class: "flex items-center justify-center w-10 h-10 p-2 bg-transparent rounded-full cursor-pointer transition-all duration-300 ease-in-out text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:scale-105 focus:outline-none",
      title: n.value ? "Switch to light mode" : "Switch to dark mode"
    }, [
      n.value ? (r(), a("svg", jo, [...s[0] || (s[0] = [
        el('<circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2" data-v-8069750e></circle><path d="m12 2 0 2" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path><path d="m12 20 0 2" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path><path d="m4.93 4.93 1.41 1.41" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path><path d="m17.66 17.66 1.41 1.41" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path><path d="m2 12 2 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path><path d="m20 12 2 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path><path d="m6.34 17.66-1.41 1.41" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path><path d="m19.07 4.93-1.41 1.41" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path>', 9)
      ])])) : (r(), a("svg", No, [...s[1] || (s[1] = [
        m("path", {
          d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z",
          stroke: "currentColor",
          "stroke-width": "2",
          fill: "currentColor"
        }, null, -1)
      ])])),
      m("span", Ro, B(n.value ? "Switch to light mode" : "Switch to dark mode"), 1)
    ], 8, Eo));
  }
}), Ho = /* @__PURE__ */ me(Uo, [["__scopeId", "data-v-8069750e"]]), Wo = {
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
    return (n, t) => (r(), a("div", {
      class: c(["flex items-center justify-between gap-4", e.bg, e.border, W(Ie)[e.rounded], e.padding, e.margin, e.width, e.height, e.elevation])
    }, [
      M(n.$slots, "title", {}, () => [
        e.title ? (r(), a("h1", {
          key: 0,
          class: c([n.textClass ?? "text-2xl font-semibold md:text-nowrap md:whitespace-nowrap"])
        }, B(e.title), 3)) : p("", !0)
      ]),
      M(n.$slots, "default")
    ], 2));
  }
}, Fo = { class: "relative w-full overflow-auto rounded-lg border border-color-3" }, qo = /* @__PURE__ */ Te({
  inheritAttrs: !1,
  __name: "Table",
  props: {
    class: {}
  },
  setup(e) {
    return (n, t) => (r(), a("div", Fo, [
      m("table", we({ class: "w-full caption-bottom text-sm" }, n.$attrs), [
        M(n.$slots, "default")
      ], 16)
    ]));
  }
}), Ko = /* @__PURE__ */ Te({
  inheritAttrs: !1,
  __name: "TableHead",
  setup(e) {
    return (n, t) => (r(), a("thead", we({ class: "bg-color-1 [&_tr]:border-b [&_tr]:border-color-3" }, n.$attrs), [
      M(n.$slots, "default")
    ], 16));
  }
}), Go = /* @__PURE__ */ Te({
  inheritAttrs: !1,
  __name: "TableBody",
  setup(e) {
    return (n, t) => (r(), a("tbody", we({ class: "[&_tr:last-child]:border-0 divide-y divide-color-3" }, n.$attrs), [
      M(n.$slots, "default")
    ], 16));
  }
}), Yo = ["data-state"], Xo = /* @__PURE__ */ Te({
  inheritAttrs: !1,
  __name: "TableRow",
  props: {
    selected: { type: Boolean }
  },
  setup(e) {
    return (n, t) => (r(), a("tr", we({
      class: ["border-b border-color-3 transition-colors", [
        e.selected ? "bg-color-2" : "hover:bg-color-1/60"
      ]],
      "data-state": e.selected ? "selected" : void 0
    }, n.$attrs), [
      M(n.$slots, "default")
    ], 16, Yo));
  }
}), Jo = { class: "inline-flex items-center gap-1" }, Qo = {
  key: 0,
  class: "ms-1 flex flex-col opacity-40 group-hover:opacity-100 transition-opacity"
}, Zo = {
  key: 0,
  class: "w-3 h-3 opacity-100 text-primary",
  fill: "currentColor",
  viewBox: "0 0 20 20"
}, _o = {
  key: 1,
  class: "w-3 h-3 opacity-100 text-primary",
  fill: "currentColor",
  viewBox: "0 0 20 20"
}, es = {
  key: 2,
  class: "w-3 h-3",
  fill: "currentColor",
  viewBox: "0 0 20 20"
}, ts = /* @__PURE__ */ Te({
  inheritAttrs: !1,
  __name: "Th",
  props: {
    sortable: { type: Boolean },
    sortDirection: {},
    align: {}
  },
  emits: ["sort"],
  setup(e, { emit: n }) {
    const t = e, l = n, o = i(() => ({
      start: "text-start",
      end: "text-end",
      left: "text-left",
      center: "text-center",
      right: "text-right"
    })[t.align ?? "start"]);
    return (s, h) => (r(), a("th", we({
      class: ["h-11 px-4 align-middle text-xs font-semibold uppercase tracking-wider ui-text-secondary whitespace-nowrap", [
        o.value,
        e.sortable ? "cursor-pointer select-none hover:text-foreground group" : ""
      ]]
    }, s.$attrs, {
      onClick: h[0] || (h[0] = (g) => e.sortable ? l("sort") : void 0)
    }), [
      m("div", Jo, [
        M(s.$slots, "default"),
        e.sortable ? (r(), a("span", Qo, [
          e.sortDirection === "asc" ? (r(), a("svg", Zo, [...h[1] || (h[1] = [
            m("path", {
              "fill-rule": "evenodd",
              d: "M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z",
              "clip-rule": "evenodd"
            }, null, -1)
          ])])) : e.sortDirection === "desc" ? (r(), a("svg", _o, [...h[2] || (h[2] = [
            m("path", {
              "fill-rule": "evenodd",
              d: "M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z",
              "clip-rule": "evenodd"
            }, null, -1)
          ])])) : (r(), a("svg", es, [...h[3] || (h[3] = [
            m("path", { d: "M5 10a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z" }, null, -1),
            m("path", {
              "fill-rule": "evenodd",
              d: "M10 3a1 1 0 01.707.293l3 3a1 1 0 01-1.414 1.414L10 5.414 7.707 7.707a1 1 0 01-1.414-1.414l3-3A1 1 0 0110 3zm-3.707 9.293a1 1 0 011.414 0L10 14.586l2.293-2.293a1 1 0 011.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z",
              "clip-rule": "evenodd"
            }, null, -1)
          ])]))
        ])) : p("", !0)
      ])
    ], 16));
  }
}), ls = /* @__PURE__ */ Te({
  inheritAttrs: !1,
  __name: "Td",
  props: {
    align: {},
    muted: { type: Boolean },
    mono: { type: Boolean }
  },
  setup(e) {
    const n = e, t = i(() => ({
      start: "text-start",
      end: "text-end",
      left: "text-left",
      center: "text-center",
      right: "text-right"
    })[n.align ?? "start"]);
    return (l, o) => (r(), a("td", we({
      class: ["px-4 py-3 align-middle", [
        t.value,
        e.muted ? "ui-text-secondary text-xs" : "",
        e.mono ? "font-mono text-xs" : ""
      ]]
    }, l.$attrs), [
      M(l.$slots, "default")
    ], 16));
  }
}), ns = ["colspan"], rs = { class: "flex flex-col items-center gap-2 ui-text-secondary" }, as = {
  key: 0,
  class: "w-8 h-8 opacity-40",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "1.5",
  viewBox: "0 0 24 24"
}, os = { class: "text-sm" }, ss = /* @__PURE__ */ Te({
  __name: "TableEmpty",
  props: {
    colspan: {},
    message: {},
    icon: {}
  },
  setup(e) {
    return (n, t) => (r(), a("tr", null, [
      m("td", {
        colspan: e.colspan ?? 99,
        class: "px-4 py-12 text-center"
      }, [
        m("div", rs, [
          n.$slots.icon ? p("", !0) : (r(), a("svg", as, [...t[0] || (t[0] = [
            m("path", {
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              d: "M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-7.5A1.125 1.125 0 0112 18.375m9.75-12.75c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125m19.5 0v1.5c0 .621-.504 1.125-1.125 1.125M2.25 5.625v1.5c0 .621.504 1.125 1.125 1.125m0 0h17.25m-17.25 0h7.5c.621 0 1.125.504 1.125 1.125M3.375 8.25c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m17.25-3.75h-7.5c-.621 0-1.125.504-1.125 1.125m8.625-1.125c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-1.5-3.75c-.621 0-1.125.504-1.125 1.125"
            }, null, -1)
          ])])),
          M(n.$slots, "icon"),
          m("span", os, B(e.message ?? "No results found."), 1),
          M(n.$slots, "default")
        ])
      ], 8, ns)
    ]));
  }
}), is = /* @__PURE__ */ Te({
  __name: "TableSkeleton",
  props: {
    cols: {},
    rows: {}
  },
  setup(e) {
    return (n, t) => (r(!0), a(ie, null, ve(e.rows ?? 5, (l) => (r(), a("tr", {
      key: l,
      class: "border-b border-color-3 animate-pulse"
    }, [
      (r(!0), a(ie, null, ve(e.cols ?? 4, (o) => (r(), a("td", {
        key: o,
        class: "px-4 py-3"
      }, [
        m("div", {
          class: "h-4 rounded bg-color-2",
          style: ce({ width: `${55 + Math.floor((l * 7 + o * 3) % 5 * 10)}%` })
        }, null, 4)
      ]))), 128))
    ]))), 128));
  }
}), ds = ["dir"], us = {
  key: 0,
  class: "text-red-500"
}, cs = { class: "flex items-center w-full gap-2 min-w-0" }, fs = {
  key: 0,
  class: "flex-shrink-0"
}, gs = { class: "flex-1 w-full min-w-0" }, ms = { class: "flex items-center gap-2 flex-shrink-0" }, vs = {
  key: 1,
  class: ""
}, ys = {
  key: 0,
  class: /* @__PURE__ */ c(["mt-1 text-xs", "text-start", "ui-text-secondary"])
}, Fe = {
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
    dir: { type: String, default: "" },
    lang: { type: String, default: "" },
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
    size: { type: String, default: () => Ve("Base", "size") },
    id: { type: String, default: "" },
    width: { type: String, default: "w-full" },
    border: { type: String, default: "border-color-2" },
    textColor: { type: String, default: "ui-text-secondary " },
    margin: { type: String, default: "" },
    bg: { type: String, default: "bg-color-1" },
    hover: { type: String, default: "hover:border-color-3" },
    focus: { type: String, default: "focus:border-color-4" },
    rounded: { type: String, default: () => Ve("Base", "rounded") },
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
  setup(e, { emit: n }) {
    const { language: t } = be("i18n", { language: T("en"), t: (V) => V, setLanguage: () => {
    } }), l = it(), o = n, s = e, h = be("formContext", null), k = Pt()?.uid, $ = T(!1), y = T(!1), b = T([]), f = T(!1), u = i(() => s.focused !== void 0 ? s.focused : $.value), d = i(() => {
      if (s.error === !0 || s.errorMessages && Array.isArray(s.errorMessages) && s.errorMessages.length > 0) return !0;
      if (s.errorMessage && s.errorMessage !== "") {
        if (Array.isArray(s.errorMessage))
          return s.errorMessage.length > 0;
        if (typeof s.errorMessage == "string")
          return s.errorMessage.trim() !== "";
      }
      return !!(f.value && b.value && b.value.length > 0);
    }), S = i(() => s.required ? !0 : Array.isArray(s.rules) && s.rules.includes(yt.required)), w = i(() => s.modelValue === null || s.modelValue === void 0 || s.modelValue === "" ? !1 : Array.isArray(s.modelValue) ? s.modelValue.length > 0 : (typeof s.modelValue == "boolean", !0)), z = i(() => {
      const V = [];
      return s.errorMessages && Array.isArray(s.errorMessages) && s.errorMessages.length > 0 && V.push(...s.errorMessages), s.errorMessage && (Array.isArray(s.errorMessage) && s.errorMessage.length > 0 ? V.push(...s.errorMessage) : typeof s.errorMessage == "string" && s.errorMessage.trim() !== "" && V.push(s.errorMessage)), f.value && b.value && b.value.length > 0 && V.push(...b.value), V;
    });
    function x() {
      if (b.value = [], !s.rules || s.rules.length === 0) return !0;
      for (const V of s.rules) {
        const v = V(s.modelValue);
        v !== !0 && b.value.push(v);
      }
      return b.value.length === 0;
    }
    const E = i(() => {
      let V = "";
      return s.dir == "rtl" || s.lang == "dv" ? V = "rtl" : s.dir == "ltr" || s.lang == "en" ? V = "ltr" : V = "", V;
    }), P = i(() => {
      let V = "";
      return s.lang != "" ? V = s.lang : s.dir == "rtl" ? V = "dv" : s.dir == "ltr" ? V = "en" : V = t.value, V === "dv" ? "dv" : "en";
    }), R = i(() => P.value == "dv" ? "dhivehi" : ""), ne = i(() => {
      let V = tt(s.label, P.value, "");
      return typeof V == "object" && V !== null && "label" in V ? V : null;
    }), ee = i(() => {
      const V = {
        disabled: s.disabled,
        readonly: s.readonly,
        value: s.modelValue,
        required: S.value,
        "aria-invalid": d.value,
        dir: E.value
      };
      return s.id && (V.id = s.id), V;
    }), C = {
      input: (V) => H(V.target ? V.target.value : V),
      focus: J,
      blur: A,
      change: (V) => o("change", V.target ? V.target.value : V)
    }, q = i(() => u.value || w.value || s.isOpen ? "-top-[1px]" : "top-[48%]"), re = i(() => {
      let V = "", v = "";
      return s.size === "xs" ? (v = "text-xs", V = s.prepend || l.prepend ? "inset-4" : "inset-3") : s.size === "sm" ? (v = "text-sm", V = s.prepend || l.prepend ? "inset-8" : "inset-3") : s.size === "md" ? (v = "text-md", V = s.prepend || l.prepend ? "inset-10" : "inset-3") : s.size === "lg" ? (v = "text-lg", V = s.prepend || l.prepend ? "inset-12" : "inset-3") : s.size === "xl" ? (v = "text-lg", V = s.prepend || l.prepend ? "inset-14" : "inset-3") : (v = "text-sm", V = s.prepend || l.prepend ? "inset-8" : "inset-3"), (u.value || w.value || s.isOpen) && (P.value, V = "start-8", v = "text-xs"), V + " " + v;
    }), D = i(() => {
      const V = ["absolute flex gap-1 px-2 items-center transition-all pointer-events-none h-[1px]", re.value, q.value];
      return u.value || w.value || s.isOpen ? V.push("bg-inherit") : V.push("bg-transparent"), d.value ? V.push("text-error") : u.value ? V.push("border-input-focus-border") : V.push("text-input-text"), V;
    }), j = i(() => {
      if (s.hideDetails) return [];
      if (d.value) return z.value;
      if (s.messages) {
        if (Array.isArray(s.messages))
          return s.messages.filter((V) => V && V.trim && V.trim() !== "");
        if (typeof s.messages == "string" && s.messages.trim() !== "")
          return [s.messages];
      }
      return s.hint && s.hint.trim() !== "" && (s.persistentHint || u.value) ? [s.hint] : [];
    });
    function J(V) {
      $.value = !0, o("focus", V);
    }
    function A(V) {
      if ($.value = !1, f.value = !0, h?.validateOn?.value) {
        const v = h.validateOn.value;
        if (v === "blur" || Array.isArray(v) && v.includes("blur")) {
          const N = x();
          h.validate && h.validate(k, N, b.value);
        }
      } else
        x();
      o("blur", V);
    }
    function H(V) {
      o("update:modelValue", V);
    }
    function ae() {
      b.value = [], y.value = !1, f.value = !1;
    }
    const F = () => {
      const V = s.multiple ? [] : "";
      o("update:modelValue", V), o("change", V), o("click:clear");
    };
    return Le(() => {
      h && h.register(k, {
        validate: () => {
          const V = x(), v = V ? [] : b.value;
          return h.validate && h.validate(k, V, v), V;
        },
        reset: () => {
          o("update:modelValue", s.multiple ? [] : ""), ae();
        },
        resetValidation: () => {
          b.value = [], y.value = !1;
        }
      });
    }), pe(
      () => s.isOpen,
      (V, v) => {
        if (v === !0 && V === !1) {
          f.value = !0;
          const I = x();
          h?.validate && h.validate(k, I, b.value);
        }
      }
    ), Pe(() => {
      h && h.unregister(k);
    }), (V, v) => {
      const I = Se("Icon");
      return r(), a("div", {
        dir: E.value !== "" ? E.value : "",
        class: c([R.value, e.margin, e.width, "group/select overflow-visible "])
      }, [
        m("div", {
          class: c([
            "relative border focus:outline-none transition cursor-pointer flex items-center justify-between gap-2 ",
            e.width,
            s.height || W(rl)[e.size],
            W(xt)[e.size],
            d.value ? "border-red-500" : ` ${e.border}`,
            e.disabled ? "bg-color-2 cursor-not-allowed" : `${e.bg} ${e.hover} ${e.focus}`,
            e.isOpen && !d.value ? "border-color-4" : "",
            !e.isOpen && !d.value ? "border-color-2" : "",
            e.rounded ? W(Ie)[e.rounded] : "",
            e.textColor
          ])
        }, [
          e.label ? (r(), a("div", {
            key: 0,
            class: c(D.value),
            "aria-hidden": "true"
          }, [
            he(B(ne.value ? ne.value.label : e.label) + " ", 1),
            S.value ? (r(), a("span", us, "*")) : p("", !0)
          ], 2)) : p("", !0),
          m("div", cs, [
            V.$slots.prepend || e.prepend ? (r(), a("div", fs, [
              M(V.$slots, "prepend", {}, () => [
                K(I, {
                  size: W(Ue)[e.size],
                  name: e.prepend,
                  type: e.iconType == "outline" ? "outline" : "solid",
                  color: e.iconColor
                }, null, 8, ["size", "name", "type", "color"])
              ])
            ])) : p("", !0),
            m("div", gs, [
              M(V.$slots, "control", {
                attrs: ee.value,
                events: C
              })
            ])
          ]),
          m("div", ms, [
            e.clearable && w.value && !e.disabled ? (r(), a("button", {
              key: 0,
              class: "hover:text-input-focus-border text-input-text flex items-center invisible group-hover/select:visible transition-all cursor-pointer",
              title: "Clear selection",
              type: "button",
              onClick: oe(F, ["stop"])
            }, [...v[0] || (v[0] = [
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
            ])])) : p("", !0),
            V.$slots.append || e.append ? (r(), a("div", vs, [
              M(V.$slots, "append", {}, () => [
                K(I, {
                  size: W(Ue)[e.size],
                  name: e.append,
                  type: e.iconType == "outline" ? "outline" : "solid",
                  color: e.iconColor
                }, null, 8, ["size", "name", "type", "color"])
              ])
            ])) : p("", !0)
          ])
        ], 2),
        j.value.length ? (r(), a("div", ys, [
          (r(!0), a(ie, null, ve(j.value, (N, G) => (r(), a("div", {
            key: G,
            class: c(d.value ? "text-red-500" : "")
          }, B(W(tt)(N, P.value, "")), 3))), 128))
        ])) : p("", !0)
      ], 10, ds);
    };
  }
}, ps = {
  key: 0,
  class: "flex flex-col"
}, hs = {
  key: 0,
  class: "text-red-500 ms-0.5"
}, bs = {
  key: 0,
  class: "mt-1 text-sm text-red-500"
}, xs = {
  key: 1,
  class: "mt-1 text-sm ui-text-secondary"
}, ws = {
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
  setup(e, { emit: n }) {
    const t = e, l = n, o = i(() => Array.isArray(t.modelValue) ? t.modelValue.includes(t.value) : t.modelValue === t.trueValue), s = () => {
      if (t.disabled) return;
      let u;
      if (Array.isArray(t.modelValue)) {
        u = [...t.modelValue];
        const d = u.indexOf(t.value);
        d === -1 ? u.push(t.value) : u.splice(d, 1);
      } else
        u = t.modelValue === t.trueValue ? t.falseValue : t.trueValue;
      l("update:modelValue", u), l("change", u);
    }, h = i(() => {
      const u = {
        xs: "w-3.5 h-3.5",
        sm: "w-4 h-4",
        md: "w-5 h-5",
        lg: "w-6 h-6",
        xl: "w-7 h-7"
      };
      return u[t.size] || u.md;
    }), g = i(() => {
      const u = {
        xs: "w-2.5 h-2.5",
        sm: "w-3 h-3",
        md: "w-3.5 h-3.5",
        lg: "w-4 h-4",
        xl: "w-5 h-5"
      };
      return u[t.size] || u.md;
    }), k = i(() => {
      const u = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg"
      };
      return u[t.size] || u.md;
    }), $ = i(() => {
      const u = {
        xs: "text-xs",
        sm: "text-xs",
        md: "text-xs",
        lg: "text-sm",
        xl: "text-base"
      };
      return u[t.size] || u.md;
    }), y = i(() => {
      const u = {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded",
        lg: "rounded-lg",
        full: "rounded-full"
      };
      return u[t.rounded] || u.md;
    }), b = i(() => {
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
    }), f = i(() => t.error ? o.value || t.indeterminate ? "bg-red-500 border-red-500" : "border-red-500 hover:border-red-600" : o.value || t.indeterminate ? b.value.checked : t.disabled ? "border-color-3 bg-color-2" : b.value.unchecked);
    return (u, d) => (r(), a("div", {
      class: c(["relative", e.margin])
    }, [
      m("label", {
        class: c([
          "inline-flex items-start gap-3 cursor-pointer select-none",
          e.disabled ? "opacity-50 cursor-not-allowed" : "",
          e.labelPosition === "left" ? "flex-row-reverse" : ""
        ]),
        onClick: oe(s, ["prevent"])
      }, [
        m("div", {
          class: c([
            "flex-shrink-0 flex items-center justify-center border-2 transition-all duration-200",
            h.value,
            y.value,
            f.value,
            e.disabled ? "cursor-not-allowed" : "cursor-pointer"
          ])
        }, [
          K(Be, { name: "scale" }, {
            default: le(() => [
              o.value && !e.indeterminate ? (r(), a("svg", {
                key: 0,
                class: c(["text-white", g.value]),
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [...d[0] || (d[0] = [
                m("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "3",
                  d: "M5 13l4 4L19 7"
                }, null, -1)
              ])], 2)) : p("", !0)
            ]),
            _: 1
          }),
          K(Be, { name: "scale" }, {
            default: le(() => [
              e.indeterminate ? (r(), a("svg", {
                key: 0,
                class: c(["text-white", g.value]),
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [...d[1] || (d[1] = [
                m("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "3",
                  d: "M5 12h14"
                }, null, -1)
              ])], 2)) : p("", !0)
            ]),
            _: 1
          })
        ], 2),
        e.label || e.description || u.$slots.default ? (r(), a("div", ps, [
          e.label || u.$slots.default ? (r(), a("span", {
            key: 0,
            class: c([
              "ui-text-color leading-tight",
              k.value
            ])
          }, [
            M(u.$slots, "default", {}, () => [
              he(B(e.label), 1)
            ], !0),
            e.required ? (r(), a("span", hs, "*")) : p("", !0)
          ], 2)) : p("", !0),
          e.description ? (r(), a("span", {
            key: 1,
            class: c([
              "ui-text-secondary mt-0.5",
              $.value
            ])
          }, B(e.description), 3)) : p("", !0)
        ])) : p("", !0)
      ], 2),
      e.error ? (r(), a("p", bs, B(typeof e.error == "string" ? e.error : ""), 1)) : p("", !0),
      e.hint && !e.error ? (r(), a("p", xs, B(e.hint), 1)) : p("", !0)
    ], 2));
  }
}, qt = /* @__PURE__ */ me(ws, [["__scopeId", "data-v-744adbdb"]]), ks = ["tabindex", "onKeydown"], Ss = {
  key: 0,
  class: "flex items-center"
}, Cs = ["src", "alt"], $s = { class: "flex items-center gap-1 min-w-0" }, zs = {
  key: 1,
  class: "flex items-center"
}, Bs = ["disabled", "onKeydown"], Is = {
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
  setup(e, { emit: n }) {
    const t = e, l = n, o = i(() => {
      const d = {
        small: "px-2 py-1 text-xs min-h-6",
        default: "px-3 py-1.5 text-sm min-h-8",
        large: "px-4 py-2 text-base min-h-10"
      };
      return d[t.size] ? d[t.size] : t.size || d.default;
    }), s = i(() => t.rounded === "none" ? "rounded-none" : t.rounded === "sm" ? "rounded-sm" : t.rounded === "md" ? "rounded-md" : t.rounded === "lg" ? "rounded-lg" : t.rounded === "xl" ? "rounded-xl" : "rounded-full"), h = i(() => {
      if (t.bgColor || t.textColor || t.borderColor) {
        const w = t.bgColor || "bg-gray-100", z = t.textColor || "text-gray-800", x = t.borderColor ? `border ${t.borderColor}` : "";
        return t.variant === "outlined" ? `bg-transparent ${z} border ${x || "border-gray-300"}` : `${w} ${z} ${x}`;
      }
      const d = {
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
      }, S = d[t.color];
      return S && S[t.variant] ? S[t.variant] : t.color ? t.color : d.primary.default;
    }), g = i(() => {
      const d = "font-medium";
      return t.textClass ? `${d} ${t.textClass}` : d;
    }), k = i(() => {
      const d = {
        small: "w-3 h-3",
        default: "w-4 h-4",
        large: "w-5 h-5"
      };
      return d[t.size] || d.default;
    }), $ = i(() => {
      const d = {
        small: "w-4 h-4",
        default: "w-5 h-5",
        large: "w-6 h-6"
      };
      return `${d[t.size] || d.default} rounded-full object-cover`;
    }), y = i(() => {
      const d = {
        small: "w-4 h-4",
        default: "w-5 h-5",
        large: "w-6 h-6"
      };
      return d[t.size] || d.default;
    }), b = i(() => {
      const d = {
        small: "w-2.5 h-2.5",
        default: "w-3 h-3",
        large: "w-3.5 h-3.5"
      };
      return d[t.size] || d.default;
    }), f = () => {
      !t.disabled && t.clickable && l("click");
    }, u = () => {
      t.disabled || l("close");
    };
    return (d, S) => (r(), a("div", {
      class: c([
        "inline-flex items-center gap-2 transition-all duration-200 ease-in-out select-none",
        o.value,
        h.value,
        s.value,
        {
          "cursor-pointer hover:shadow-md": e.clickable,
          "opacity-60": e.disabled,
          "cursor-not-allowed": e.disabled
        },
        e.chipClass
      ]),
      tabindex: e.clickable && !e.disabled ? 0 : -1,
      onClick: f,
      onKeydown: [
        $e(f, ["enter"]),
        $e(oe(f, ["prevent"]), ["space"])
      ]
    }, [
      d.$slots.prepend || e.avatar || e.prependIcon ? (r(), a("div", Ss, [
        M(d.$slots, "prepend", {}, () => [
          e.avatar ? (r(), a("img", {
            key: 0,
            src: e.avatar,
            alt: e.avatarAlt,
            class: c($.value)
          }, null, 10, Cs)) : e.prependIcon ? (r(), _(Ke(e.prependIcon), {
            key: 1,
            class: c(k.value)
          }, null, 8, ["class"])) : (r(), a("svg", {
            key: 2,
            class: c(k.value),
            fill: "none",
            stroke: "currentColor",
            viewBox: "0 0 24 24"
          }, [...S[0] || (S[0] = [
            m("circle", {
              cx: "12",
              cy: "12",
              r: "10"
            }, null, -1),
            m("path", { d: "M12 6v6l4 2" }, null, -1)
          ])], 2))
        ], !0)
      ])) : p("", !0),
      m("div", $s, [
        m("span", {
          class: c(["truncate", g.value])
        }, [
          M(d.$slots, "default", {}, () => [
            he(B(e.label), 1)
          ], !0)
        ], 2)
      ]),
      d.$slots.append || e.appendIcon || e.closable ? (r(), a("div", zs, [
        M(d.$slots, "append", {}, () => [
          e.closable ? (r(), a("button", {
            key: 0,
            type: "button",
            class: c([
              "inline-flex items-center justify-center rounded-full transition-colors duration-200 hover:bg-black/10 focus:outline-none focus:ring-2 focus:ring-offset-1",
              y.value
            ]),
            disabled: e.disabled,
            onClick: oe(u, ["stop"]),
            onKeydown: [
              $e(oe(u, ["stop"]), ["enter"]),
              $e(oe(u, ["stop", "prevent"]), ["space"])
            ]
          }, [
            (r(), a("svg", {
              class: c(b.value),
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24"
            }, [...S[1] || (S[1] = [
              m("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "2",
                d: "M6 18L18 6M6 6l12 12"
              }, null, -1)
            ])], 2))
          ], 42, Bs)) : e.appendIcon ? (r(), _(Ke(e.appendIcon), {
            key: 1,
            class: c(k.value)
          }, null, 8, ["class"])) : p("", !0)
        ], !0)
      ])) : p("", !0)
    ], 42, ks));
  }
}, Kt = /* @__PURE__ */ me(Is, [["__scopeId", "data-v-87c674ac"]]), Vs = ["aria-label"], Ts = {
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
  setup(e, { emit: n }) {
    const t = e, l = n, o = i(() => {
      const y = {
        none: "gap-0",
        sm: "gap-1",
        md: "gap-2",
        lg: "gap-3",
        xl: "gap-4"
      };
      return y[t.gap] || y.md;
    }), s = i(() => {
      const y = {
        start: "justify-start",
        center: "justify-center",
        end: "justify-end",
        between: "justify-between",
        around: "justify-around",
        evenly: "justify-evenly"
      };
      return y[t.justify] || y.start;
    }), h = (y, b) => typeof y == "object" && y[t.itemKey] ? y[t.itemKey] : typeof y == "object" && y.id ? y.id : b, g = (y) => typeof y == "string" ? y : typeof y == "object" ? y[t.itemText] || y.text || y.label || y.name || "" : String(y), k = (y, b) => {
      l("chip-click", { groupName: t.groupName, chip: y, index: b });
    }, $ = (y, b) => {
      const f = [...t.chips];
      f.splice(b, 1), l("chip-close", { chip: y, index: b }), l("update:chips", f);
    };
    return (y, b) => (r(), a("div", {
      class: c([
        "flex flex-wrap",
        o.value,
        s.value,
        e.containerClass
      ]),
      role: "group",
      "aria-label": e.ariaLabel
    }, [
      (r(!0), a(ie, null, ve(e.chips, (f, u) => (r(), _(W(Kt), {
        key: h(f, u),
        label: g(f),
        variant: f.variant || e.variant,
        color: f.color || e.color,
        size: f.size || e.size,
        rounded: f.rounded || e.rounded,
        clickable: f.clickable !== void 0 ? f.clickable : e.clickable,
        closable: f.closable !== void 0 ? f.closable : e.closable,
        disabled: f.disabled || e.disabled,
        avatar: f.avatar,
        "avatar-alt": f.avatarAlt,
        "prepend-icon": f.prependIcon,
        "append-icon": f.appendIcon,
        "chip-class": f.chipClass || e.chipClass,
        "text-class": f.textClass || e.textClass,
        "bg-color": f.bgColor || e.bgColor,
        "text-color": f.textColor || e.textColor,
        "border-color": f.borderColor || e.borderColor,
        onClick: (d) => k(f, u),
        onClose: (d) => $(f, u)
      }, Je({ _: 2 }, [
        y.$slots.chip ? {
          name: "default",
          fn: le((d) => [
            M(y.$slots, "chip", we({ ref_for: !0 }, { ...d, chip: f, index: u }), void 0, !0)
          ]),
          key: "0"
        } : void 0,
        y.$slots.prepend ? {
          name: "prepend",
          fn: le((d) => [
            M(y.$slots, "prepend", we({ ref_for: !0 }, { ...d, chip: f, index: u }), void 0, !0)
          ]),
          key: "1"
        } : void 0,
        y.$slots.append ? {
          name: "append",
          fn: le((d) => [
            M(y.$slots, "append", we({ ref_for: !0 }, { ...d, chip: f, index: u }), void 0, !0)
          ]),
          key: "2"
        } : void 0
      ]), 1032, ["label", "variant", "color", "size", "rounded", "clickable", "closable", "disabled", "avatar", "avatar-alt", "prepend-icon", "append-icon", "chip-class", "text-class", "bg-color", "text-color", "border-color", "onClick", "onClose"]))), 128))
    ], 10, Vs));
  }
}, Gt = /* @__PURE__ */ me(Ts, [["__scopeId", "data-v-045fbbbb"]]), Ms = {
  class: /* @__PURE__ */ c(["flex-1", "flex", "items-center", "gap-2", "justify-between", "w-full", "h-full"])
}, Ls = ["placeholder", "disabled", "readonly", "onBlur"], As = {
  dir: "ltr",
  class: "ui-dp-ltr"
}, Ps = {
  __name: "DatePicker",
  props: {
    modelValue: {
      type: [String, Date, Number, Array],
      default: null
    },
    label: { type: [Object, String], default: "" },
    dir: { type: String, default: "" },
    placeholder: { type: String, default: "" },
    prepend: { type: String, default: "" },
    append: { type: String, default: "" },
    disabled: { type: Boolean, default: !1 },
    // Singular form. Must be declared or it never reaches Base: the forwarding
    // below (and v-bind="$props") only sees declared props.
    errorMessage: { type: [String, Array], default: "" },
    errorMessages: { type: Array, default: () => [] },
    rounded: { type: String, default: () => Ve("DatePicker", "rounded") },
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
    lang: { type: String },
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
  setup(e, { expose: n, emit: t }) {
    const l = t, o = e, s = be("parentDir", ""), h = be("parentLang", "");
    be("formContext", null);
    const g = i(() => o.dir || s), k = i(() => o.lang || h), $ = i(() => o.enableTimePicker !== void 0 ? o.enableTimePicker : o.type === "datetime" || o.type === "datetime-local"), y = /^\d{4}-\d{2}-\d{2}$/, b = (U) => {
      if (U instanceof Date) return isNaN(U.getTime()) ? null : U;
      if (U == null || U === "") return null;
      if (typeof U == "string" && y.test(U)) {
        const [de, xe, ze] = U.split("-").map(Number);
        return new Date(de, xe - 1, ze);
      }
      const Y = new Date(U);
      return isNaN(Y.getTime()) ? null : Y;
    }, f = (U) => {
      const Y = b(U);
      if (!Y) return null;
      const de = (xe) => String(xe).padStart(2, "0");
      return `${Y.getFullYear()}-${de(Y.getMonth() + 1)}-${de(Y.getDate())}`;
    }, u = (U) => $.value ? U : f(U), d = i(() => {
      const U = ["modelValue", "label", "dir", "placeholder", "prepend", "append", "disabled", "readonly", "required", "clearable", "errorMessages", "rounded", "size", "border", "textColor", "bg", "width", "hint", "lang", "rules", "error", "errorMessage", "messages", "hideDetails", "id", "height", "margin", "hover", "focus", "bgColorVariant", "borderColorVariant", "textColorVariant", "labelTextSize", "iconType", "labelTextColor"], Y = {};
      return U.forEach((de) => {
        de in o && (Y[de] = o[de]);
      }), Y;
    }), S = T(!1), w = T(o.modelValue), z = T(""), x = T(null), E = T(null), P = T(null), R = T(!1), ne = T(!1), ee = T({ position: "fixed", zIndex: 9999 }), { sync: C, isRtl: q, teleportAttrs: re } = rt(E, () => ({ dir: g.value, lang: k.value })), D = () => {
      if (!E.value) return;
      C();
      const U = E.value.getBoundingClientRect();
      ee.value = {
        position: "fixed",
        top: `${U.bottom + 4}px`,
        ...q.value ? { right: `${document.documentElement.clientWidth - U.right}px` } : { left: `${U.left}px` },
        zIndex: 9999
      };
    }, j = () => {
      S.value || (D(), S.value = !0, l("open"));
    }, J = (U, Y) => {
      if (!U) return "";
      const de = b(U);
      if (!de) return "";
      const xe = de.getFullYear(), ze = String(de.getMonth() + 1).padStart(2, "0"), ke = String(de.getDate()).padStart(2, "0"), je = String(de.getHours()).padStart(2, "0"), Ce = String(de.getMinutes()).padStart(2, "0");
      String(de.getSeconds()).padStart(2, "0");
      let O = Y.replace("yyyy", xe).replace("MM", ze).replace("dd", ke);
      return $.value && (O += ` ${je}:${Ce}`), O;
    }, A = (U, Y) => {
      if (!U) return null;
      const de = U.split(" "), xe = de[0], ze = de[1];
      let ke = null;
      const je = Y.includes("/") ? "/" : Y.includes("-") ? "-" : "/", Ce = xe.split(je);
      if (Y.startsWith("dd") ? Ce.length >= 3 && (ke = new Date(Ce[2], Ce[1] - 1, Ce[0])) : Y.startsWith("MM") ? Ce.length >= 3 && (ke = new Date(Ce[2], Ce[0] - 1, Ce[1])) : Y.startsWith("yyyy") && Ce.length >= 3 && (ke = new Date(Ce[0], Ce[1] - 1, Ce[2])), ke && ze && $.value) {
        const O = ze.split(":");
        O.length >= 2 && (ke.setHours(parseInt(O[0], 10) || 0), ke.setMinutes(parseInt(O[1], 10) || 0), O.length === 3 && ke.setSeconds(parseInt(O[2], 10) || 0));
      }
      return ke;
    }, H = i(() => {
      if (!o.modelValue) return "";
      if (o.range) {
        if (!Array.isArray(o.modelValue)) return "";
        const [U, Y] = o.modelValue;
        return !U || !Y ? "" : `${J(U, o.format)} - ${J(Y, o.format)}`;
      }
      return J(o.modelValue, o.format);
    });
    pe(() => o.modelValue, (U) => {
      w.value = Array.isArray(U) ? U.map(b) : b(U), z.value = H.value;
    }, { immediate: !0 }), pe(w, (U) => {
      U && b(U) && !R.value && Ne(() => {
        z.value = J(U, o.format);
      });
    });
    const ae = (U) => {
    }, F = (U) => {
      R.value = !0, z.value = U.target.value;
      const Y = o.format.includes("/") ? "/" : o.format.includes("-") ? "-" : "/", de = z.value.split(" ")[0].split(Y);
      if (de.length === 3 && de.every((xe) => xe.length > 0)) {
        let xe;
        if (o.format.startsWith("dd") || o.format.startsWith("MM") ? xe = de[2] : o.format.startsWith("yyyy") && (xe = de[0]), xe && xe.length === 4) {
          const ze = A(z.value, o.format);
          ze && !isNaN(ze.getTime()) && (w.value = new Date(ze.getTime()));
        }
      }
    }, V = () => {
      ne.value = !0, j();
    }, v = () => {
      ne.value = !1;
      const U = R.value;
      if (R.value = !1, !U) {
        z.value = H.value;
        return;
      }
      if (!z.value) {
        ye();
        return;
      }
      const Y = A(z.value, o.format);
      Y && !isNaN(Y.getTime()) ? (z.value = J(Y, o.format), l("update:modelValue", u(Y)), l("change", u(Y)), w.value = Y) : z.value = H.value;
    }, I = (U) => {
      w.value = U;
      const Y = o.range && Array.isArray(U) ? U.map(u) : u(U);
      l("update:modelValue", Y), l("change", Y), o.range ? Array.isArray(U) && U[0] && U[1] && (z.value = `${J(U[0], o.format)} - ${J(U[1], o.format)}`, o.closeOnSelect && N()) : (z.value = J(U, o.format), o.closeOnSelect && N());
    }, N = () => {
      S.value && (S.value = !1, l("close"));
    }, G = (U) => {
      const Y = P.value;
      return !Y || !U ? !1 : typeof U.composedPath == "function" ? U.composedPath().includes(Y) : U.target instanceof Node && Y.contains(U.target);
    }, Z = (U) => {
      G(U) || N();
    }, ye = () => {
      w.value = null, z.value = "", R.value = !1, l("update:modelValue", null), l("change", null), l("clear");
    };
    return n({
      close: N,
      open: j,
      clear: ye
    }), (U, Y) => Ee((r(), a("div", {
      ref_key: "containerRef",
      ref: E,
      class: c(["relative", e.width, e.margin])
    }, [
      K(W(Fe), we(d.value, {
        "model-value": H.value,
        "onUpdate:modelValue": ae,
        "onClick:clear": ye,
        dir: g.value,
        lang: k.value,
        label: e.label,
        prepend: e.prepend || "calendar",
        append: e.append,
        isOpen: S.value,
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
        control: le(({ attrs: de, events: xe }) => [
          m("div", Ms, [
            Ee(m("input", {
              ref_key: "inputRef",
              ref: x,
              "onUpdate:modelValue": Y[0] || (Y[0] = (ze) => z.value = ze),
              type: "text",
              placeholder: ne.value ? e.placeholder : "",
              disabled: e.disabled,
              readonly: e.range,
              class: c([
                "w-full bg-transparent outline-none border-none",
                "placeholder:text-gray-400",
                "focus:outline-none",
                "cursor-text"
              ]),
              onClick: Y[1] || (Y[1] = oe(() => {
              }, ["stop"])),
              onInput: F,
              onFocus: V,
              onBlur: (ze) => {
                v(), xe.blur(ze);
              }
            }, null, 40, Ls), [
              [ht, z.value]
            ])
          ])
        ]),
        prepend: le(() => [...Y[3] || (Y[3] = [])]),
        _: 1
      }, 16, ["model-value", "dir", "lang", "label", "prepend", "append", "isOpen", "size", "disabled", "required", "bg", "border", "text-color", "rounded", "width", "hint", "persistent-hint", "rules"]),
      (r(), _(Xe, { to: "body" }, [
        K(Be, { name: "fade" }, {
          default: le(() => [
            S.value ? (r(), a("div", we({
              key: 0,
              ref_key: "panelRef",
              ref: P
            }, W(re), {
              class: [
                "w-fit",
                e.menuClass
              ],
              style: { ...ee.value, ...e.menuStyle }
            }), [
              m("div", As, [
                K(W(tl), {
                  modelValue: w.value,
                  "onUpdate:modelValue": [
                    Y[2] || (Y[2] = (de) => w.value = de),
                    I
                  ],
                  inline: "",
                  placeholder: e.placeholder,
                  range: e.range,
                  "auto-apply": e.range ? !1 : e.autoApply,
                  "multi-calendars": e.multiCalendars,
                  "enable-time-picker": $.value,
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
              ])
            ], 16)) : p("", !0)
          ]),
          _: 1
        })
      ]))
    ], 2)), [
      [W(Ot), Z]
    ]);
  }
}, Lt = /* @__PURE__ */ me(Ps, [["__scopeId", "data-v-092b6f2d"]]), Ds = ["aria-disabled", "onKeydown"], Os = ["id", "accept", "multiple", "disabled", "readonly", "required"], Es = { class: "w-full flex items-center gap-2 sm:gap-3 flex-wrap" }, js = { class: "" }, Ns = { class: "text-xs text-input-text mt-1 hidden sm:block" }, Rs = {
  key: 0,
  class: "mt-2 space-y-2"
}, Us = {
  key: 0,
  class: "w-10 h-10 overflow-hidden rounded-md border border-color-2 flex-shrink-0"
}, Hs = ["src"], Ws = { class: "min-w-0" }, Fs = { class: "text-sm text-input-text truncate" }, qs = { class: "text-xs text-input-text opacity-80" }, Ks = ["onClick"], Gs = {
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
  setup(e, { emit: n }) {
    const t = e, l = n, o = T(null), s = T(!0), h = T(""), g = T([]), k = T([]), $ = i(() => {
      const D = Array.isArray(t.errorMessages) ? t.errorMessages : [], j = Array.isArray(k.value) ? k.value : [];
      return [...D, ...j];
    });
    pe(
      () => t.modelValue,
      (D) => {
        g.value = y(D);
      },
      { immediate: !0 }
    );
    function y(D) {
      return (Array.isArray(D) ? D : []).map((J) => ({ file: J.file ?? J, preview: J.preview ?? null, _id: b() }));
    }
    function b() {
      return Math.random().toString(36).slice(2);
    }
    const f = i(() => [
      "w-full h-full flex items-center justify-between",
      "gap-2 sm:gap-3 px-2 sm:px-3",
      "cursor-pointer select-none transition",
      "bg-input-background"
    ]), u = i(() => {
      const D = t.accept && t.accept.length ? t.accept : "any file";
      return `${t.multiple ? "Upload multiple " : "Upload "}(${D}) • Max ${t.maxSizeMB}MB each`;
    });
    function d() {
      t.disabled || t.readonly || o.value?.click();
    }
    function S(D) {
      if (!D.target.files) return;
      const j = Array.from(D.target.files);
      P(j), D.target.value = "";
    }
    function w() {
      t.disabled || (s.value = !0);
    }
    function z() {
      t.disabled || (s.value = !0);
    }
    function x() {
      s.value = !1;
    }
    function E(D) {
      if (s.value = !1, t.disabled) return;
      const j = D.dataTransfer, J = j ? Array.from(j.files || []) : [];
      l("drop", J), P(J);
    }
    function P(D) {
      k.value = [];
      const j = [], J = t.maxSizeMB * 1024 * 1024, A = C(t.accept);
      for (const F of D) {
        if (F.size > J) {
          k.value.push(`${F.name} exceeds ${t.maxSizeMB}MB`), l("error", { type: "size", file: F });
          continue;
        }
        if (A.size && !q(F, A)) {
          k.value.push(`${F.name} type not allowed`), l("error", { type: "type", file: F });
          continue;
        }
        j.push(F);
      }
      if (!j.length) return;
      const H = j.map((F) => ({ file: F, preview: R(F), _id: b() })), ae = t.multiple ? g.value.concat(H) : H.slice(0, 1);
      g.value = ae, l("select", j), l("update:modelValue", ae.map((F) => ({ file: F.file, preview: F.preview }))), l("change", ae.map((F) => F.file));
    }
    function R(D) {
      if (!ne(D)) return null;
      try {
        return URL.createObjectURL(D);
      } catch {
        return null;
      }
    }
    function ne(D) {
      return /^image\//.test(D.type);
    }
    function ee(D) {
      const j = g.value.splice(D, 1);
      l("remove", j[0]?.file), l("update:modelValue", g.value.map((J) => ({ file: J.file, preview: J.preview }))), l("change", g.value.map((J) => J.file));
    }
    function C(D) {
      const j = /* @__PURE__ */ new Set();
      return D && D.split(",").map((J) => J.trim()).filter(Boolean).forEach((J) => j.add(J.toLowerCase())), j;
    }
    function q(D, j) {
      if (!j || !j.size) return !0;
      const J = D.type.toLowerCase(), A = D.name.toLowerCase().split(".").pop();
      for (const H of j)
        if (H.includes("/")) {
          const [ae, F] = H.split("/"), [V, v] = J.split("/");
          if (F === "*") {
            if (ae === V) return !0;
          } else if (H === J)
            return !0;
        } else if (H.startsWith(".") && A && H.slice(1) === A)
          return !0;
      return !1;
    }
    function re(D) {
      if (D < 1024) return `${D} B`;
      const j = D / 1024;
      return j < 1024 ? `${j.toFixed(1)} KB` : `${(j / 1024).toFixed(2)} MB`;
    }
    return (D, j) => {
      const J = Se("Icon"), A = Se("Button");
      return r(), a("div", {
        class: c([h.value, e.width])
      }, [
        K(W(Fe), we(D.$props, {
          "persistent-hint": !!e.hint,
          error: $.value.length > 0,
          "is-open": s.value,
          clearable: !1
        }), {
          control: le(({ attrs: H }) => [
            m("div", {
              class: c(f.value),
              "aria-disabled": e.disabled,
              role: "button",
              tabindex: "0",
              onClick: d,
              onKeydown: [
                $e(oe(d, ["prevent"]), ["enter"]),
                $e(oe(d, ["prevent"]), ["space"])
              ],
              onDragenter: oe(w, ["prevent"]),
              onDragover: oe(z, ["prevent"]),
              onDragleave: oe(x, ["prevent"]),
              onDrop: oe(E, ["prevent"])
            }, [
              m("input", {
                id: H.id,
                ref_key: "inputRef",
                ref: o,
                type: "file",
                accept: e.accept,
                multiple: e.multiple,
                class: "hidden",
                disabled: e.disabled,
                readonly: H.readonly,
                required: H.required,
                onChange: S
              }, null, 40, Os),
              m("div", Es, [
                K(J, {
                  name: "arrow-up-tray",
                  size: "16"
                }),
                m("div", js, [
                  j[0] || (j[0] = m("div", { class: "text-sm text-input-text truncate" }, [
                    m("span", { class: "font-medium" }, "Click to upload"),
                    he(" or drag and drop ")
                  ], -1)),
                  m("div", Ns, B(u.value), 1)
                ])
              ]),
              K(A, {
                type: "button",
                size: "xs",
                disabled: e.disabled,
                rounded: e.rounded,
                class: "px-3 py-1.5 text-sm text-primaryText"
              }, {
                default: le(() => [...j[1] || (j[1] = [
                  he(" Browse ", -1)
                ])]),
                _: 1
              }, 8, ["disabled", "rounded"])
            ], 42, Ds)
          ]),
          _: 1
        }, 16, ["persistent-hint", "error", "is-open"]),
        g.value.length ? (r(), a("div", Rs, [
          (r(!0), a(ie, null, ve(g.value, (H, ae) => (r(), a("div", {
            key: H._id,
            class: c(["flex items-center gap-3 p-2 border bg-color-1 ", e.border, e.rounded ? W(Ie)[e.rounded] : "rounded-md"])
          }, [
            e.showPreview && ne(H.file) ? (r(), a("div", Us, [
              m("img", {
                src: H.preview,
                alt: "preview",
                class: "w-full h-full object-cover",
                loading: "lazy"
              }, null, 8, Hs)
            ])) : p("", !0),
            m("div", Ws, [
              m("div", Fs, B(H.file.name), 1),
              m("div", qs, B(re(H.file.size)), 1)
            ]),
            m("button", {
              type: "button",
              class: "text-input-text hover:text-input-focus",
              onClick: (F) => ee(ae)
            }, [...j[2] || (j[2] = [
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
            ])], 8, Ks)
          ], 2))), 128))
        ])) : p("", !0)
      ], 2);
    };
  }
}, Ys = ["disabled"], Xs = ["disabled"], Js = { class: "flex items-center w-full h-full" }, Qs = {
  key: 0,
  class: "flex flex-col border-r border-color-3 h-full"
}, Zs = ["disabled"], _s = ["disabled"], ei = ["value", "placeholder", "disabled", "readonly", "onBlur", "onFocus"], ti = {
  key: 3,
  class: "flex flex-col border-l border-color-3 h-full"
}, li = ["disabled"], ni = ["disabled"], ri = {
  __name: "InputNumber",
  props: {
    modelValue: {
      type: [Number, String, null],
      default: null
    },
    label: { type: [Object, String], default: "" },
    dir: { type: String, default: "" },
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
    rounded: { type: String, default: () => Ve("InputNumber", "rounded") },
    size: { type: String, default: () => Ve("InputNumber", "size") },
    border: { type: String },
    textColor: { type: String },
    bg: { type: String },
    width: { type: String, default: "" },
    hint: { type: String, default: "" },
    lang: { type: String },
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
  setup(e, { expose: n, emit: t }) {
    const l = t, o = e, s = be("parentDir", ""), h = be("parentLang", ""), g = i(() => o.dir || s), k = i(() => o.lang || h), $ = i(() => {
      const v = ["modelValue", "label", "dir", "placeholder", "prepend", "append", "disabled", "readonly", "required", "clearable", "errorMessages", "rounded", "size", "border", "textColor", "bg", "width", "hint", "lang", "rules", "error", "errorMessage", "messages", "hideDetails", "id", "height", "margin", "hover", "focus", "bgColorVariant", "borderColorVariant", "textColorVariant", "labelTextSize", "iconType", "labelTextColor"], I = {};
      return v.forEach((N) => {
        N in o && (I[N] = o[N]);
      }), I;
    }), y = T(null), b = T(!1), f = T(null), u = T(null), d = i(() => {
      if (o.modelValue === null || o.modelValue === "" || o.modelValue === void 0)
        return null;
      const v = parseFloat(o.modelValue);
      return isNaN(v) ? null : v;
    }), S = i(() => d.value !== null && d.value <= o.min), w = i(() => d.value !== null && d.value >= o.max), z = i(() => ({
      start: "text-start",
      end: "text-end",
      left: "text-left",
      center: "text-center",
      right: "text-right"
    })[o.align] || "text-start"), x = i(() => {
      const v = {
        xs: { button: "w-6 h-6", icon: "12", stackedButton: "px-1.5", stackedIcon: "10", affix: "text-xs px-1" },
        sm: { button: "w-7 h-7", icon: "14", stackedButton: "px-2", stackedIcon: "12", affix: "text-sm px-1.5" },
        md: { button: "w-8 h-8", icon: "16", stackedButton: "px-2.5", stackedIcon: "14", affix: "text-sm px-2" },
        lg: { button: "w-9 h-9", icon: "18", stackedButton: "px-3", stackedIcon: "16", affix: "text-base px-2" },
        xl: { button: "w-10 h-10", icon: "20", stackedButton: "px-3.5", stackedIcon: "18", affix: "text-lg px-2.5" }
      };
      return v[o.size] || v.md;
    }), E = i(() => {
      if (d.value === null) return "";
      let v = d.value;
      if (o.precision !== void 0 ? v = v.toFixed(o.precision) : v = String(v), o.thousandSeparator) {
        const I = o.thousandSeparator === !0 ? "," : o.thousandSeparator, N = v.split(".");
        N[0] = N[0].replace(/\B(?=(\d{3})+(?!\d))/g, I), v = N.join(o.decimalSeparator);
      } else o.decimalSeparator !== "." && (v = v.replace(".", o.decimalSeparator));
      return v;
    }), P = i(() => o.label && (!b.value || E.value) ? "" : o.placeholder), R = (v) => {
      if (v === "" || v === null || v === void 0) return null;
      let I = String(v);
      if (o.thousandSeparator) {
        const G = o.thousandSeparator === !0 ? "," : o.thousandSeparator;
        I = I.split(G).join("");
      }
      o.decimalSeparator !== "." && (I = I.replace(o.decimalSeparator, "."));
      const N = parseFloat(I);
      return isNaN(N) ? null : N;
    }, ne = (v) => v === null ? null : Math.min(Math.max(v, o.min), o.max), ee = (v) => v === null || o.precision === void 0 ? v : parseFloat(v.toFixed(o.precision)), C = (v) => {
      if (v === "-" || v === o.decimalSeparator || v === "-" + o.decimalSeparator)
        return;
      const I = R(v);
      b.value || J(I);
    }, q = (v) => {
      b.value = !1;
      const I = v.target.value;
      let N = R(I);
      N !== null && (N = ne(N), N = ee(N)), l("update:modelValue", N), l("blur", v), l("change", N);
    }, re = (v) => {
      b.value = !0, l("focus", v);
    }, D = (v) => {
      if (o.disabled || o.readonly) return;
      v.key === "ArrowUp" ? (v.preventDefault(), A()) : v.key === "ArrowDown" ? (v.preventDefault(), H()) : v.key === "Enter" && q(v);
      const I = ["Backspace", "Delete", "Tab", "Escape", "Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"], N = /^[0-9]$/.test(v.key), G = v.key === o.decimalSeparator || v.key === ".", Z = v.key === "-" && o.allowNegative, ye = v.ctrlKey || v.metaKey;
      !I.includes(v.key) && !N && !G && !Z && !ye && v.preventDefault();
    }, j = (v) => {
      !o.mouseWheel || o.disabled || o.readonly || !b.value || (v.preventDefault(), v.deltaY < 0 ? A() : H());
    }, J = (v) => {
      v !== null && (v = ne(v), v = ee(v)), l("update:modelValue", v), l("change", v);
    }, A = () => {
      if (o.disabled || o.readonly || w.value) return;
      let v = (d.value ?? 0) + o.step;
      v = ne(v), v = ee(v), l("update:modelValue", v), l("change", v);
    }, H = () => {
      if (o.disabled || o.readonly || S.value) return;
      let v = (d.value ?? 0) - o.step;
      v = ne(v), v = ee(v), l("update:modelValue", v), l("change", v);
    }, ae = (v) => {
      o.disabled || o.readonly || (u.value = setTimeout(() => {
        f.value = setInterval(() => {
          v === "increment" ? A() : H();
        }, 75);
      }, 400));
    }, F = () => {
      u.value && (clearTimeout(u.value), u.value = null), f.value && (clearInterval(f.value), f.value = null);
    }, V = () => {
      l("update:modelValue", null), l("change", null);
    };
    return n({
      focus: () => y.value?.focus(),
      blur: () => y.value?.blur(),
      select: () => y.value?.select(),
      increment: A,
      decrement: H
    }), (v, I) => {
      const N = Se("Icon");
      return r(), _(W(Fe), we($.value, {
        "model-value": E.value,
        "onUpdate:modelValue": C,
        "onClick:clear": V,
        dir: g.value,
        lang: k.value,
        readonly: e.readonly,
        disabled: e.disabled,
        clearable: e.clearable,
        focused: b.value
      }), Je({
        control: le(({ attrs: G, events: Z }) => [
          m("div", Js, [
            e.showControls && e.controlsPosition === "stacked-left" ? (r(), a("div", Qs, [
              m("button", {
                type: "button",
                disabled: e.disabled || w.value,
                class: c([
                  "flex-1 flex items-center justify-center transition-colors",
                  "hover:bg-color-3 border-b border-color-3",
                  x.value.stackedButton,
                  e.disabled || w.value ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                ]),
                onClick: A,
                onMousedown: I[4] || (I[4] = (ye) => ae("increment")),
                onMouseup: F,
                onMouseleave: F
              }, [
                K(N, {
                  name: "chevron-up",
                  size: x.value.stackedIcon
                }, null, 8, ["size"])
              ], 42, Zs),
              m("button", {
                type: "button",
                disabled: e.disabled || S.value,
                class: c([
                  "flex-1 flex items-center justify-center transition-colors",
                  "hover:bg-color-3",
                  x.value.stackedButton,
                  e.disabled || S.value ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                ]),
                onClick: H,
                onMousedown: I[5] || (I[5] = (ye) => ae("decrement")),
                onMouseup: F,
                onMouseleave: F
              }, [
                K(N, {
                  name: "chevron-down",
                  size: x.value.stackedIcon
                }, null, 8, ["size"])
              ], 42, _s)
            ])) : p("", !0),
            e.prefix ? (r(), a("span", {
              key: 1,
              class: c(["ui-text-secondary select-none", x.value.affix])
            }, B(e.prefix), 3)) : p("", !0),
            m("input", {
              ref_key: "inputRef",
              ref: y,
              value: E.value,
              type: "text",
              inputmode: "decimal",
              placeholder: P.value,
              disabled: e.disabled,
              readonly: e.readonly,
              class: c([
                "flex-1 w-full bg-transparent outline-none border-none",
                "placeholder:text-gray-400",
                z.value,
                e.disabled ? "cursor-not-allowed" : "",
                e.readonly ? "cursor-default" : ""
              ]),
              onInput: I[6] || (I[6] = (ye) => C(ye.target.value)),
              onBlur: (ye) => {
                q(ye), Z.blur?.(ye);
              },
              onFocus: (ye) => {
                re(ye), Z.focus?.(ye);
              },
              onKeydown: D,
              onWheel: j
            }, null, 42, ei),
            e.suffix ? (r(), a("span", {
              key: 2,
              class: c(["ui-text-secondary select-none", x.value.affix])
            }, B(e.suffix), 3)) : p("", !0),
            e.showControls && e.controlsPosition === "stacked-right" ? (r(), a("div", ti, [
              m("button", {
                type: "button",
                disabled: e.disabled || w.value,
                class: c([
                  "flex-1 flex items-center justify-center transition-colors",
                  "hover:bg-color-3 border-b border-color-3",
                  x.value.stackedButton,
                  e.disabled || w.value ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                ]),
                onClick: A,
                onMousedown: I[7] || (I[7] = (ye) => ae("increment")),
                onMouseup: F,
                onMouseleave: F
              }, [
                K(N, {
                  name: "chevron-up",
                  size: x.value.stackedIcon
                }, null, 8, ["size"])
              ], 42, li),
              m("button", {
                type: "button",
                disabled: e.disabled || S.value,
                class: c([
                  "flex-1 flex items-center justify-center transition-colors",
                  "hover:bg-color-3",
                  x.value.stackedButton,
                  e.disabled || S.value ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                ]),
                onClick: H,
                onMousedown: I[8] || (I[8] = (ye) => ae("decrement")),
                onMouseup: F,
                onMouseleave: F
              }, [
                K(N, {
                  name: "chevron-down",
                  size: x.value.stackedIcon
                }, null, 8, ["size"])
              ], 42, ni)
            ])) : p("", !0)
          ])
        ]),
        _: 2
      }, [
        e.showControls && e.controlsPosition === "sides" ? {
          name: "prepend",
          fn: le(() => [
            m("button", {
              type: "button",
              disabled: e.disabled || S.value,
              class: c([
                "flex items-center justify-center transition-colors",
                "hover:bg-color-3 rounded-l",
                x.value.button,
                e.disabled || S.value ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
              ]),
              onClick: H,
              onMousedown: I[0] || (I[0] = (G) => ae("decrement")),
              onMouseup: F,
              onMouseleave: F,
              onTouchstart: I[1] || (I[1] = oe((G) => ae("decrement"), ["prevent"])),
              onTouchend: F
            }, [
              K(N, {
                name: "minus",
                size: x.value.icon
              }, null, 8, ["size"])
            ], 42, Ys)
          ]),
          key: "0"
        } : void 0,
        e.showControls && e.controlsPosition === "sides" ? {
          name: "append",
          fn: le(() => [
            m("button", {
              type: "button",
              disabled: e.disabled || w.value,
              class: c([
                "flex items-center justify-center transition-colors",
                "hover:bg-color-3 rounded-r",
                x.value.button,
                e.disabled || w.value ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
              ]),
              onClick: A,
              onMousedown: I[2] || (I[2] = (G) => ae("increment")),
              onMouseup: F,
              onMouseleave: F,
              onTouchstart: I[3] || (I[3] = oe((G) => ae("increment"), ["prevent"])),
              onTouchend: F
            }, [
              K(N, {
                name: "plus",
                size: x.value.icon
              }, null, 8, ["size"])
            ], 42, Xs)
          ]),
          key: "1"
        } : void 0
      ]), 1040, ["model-value", "dir", "lang", "readonly", "disabled", "clearable", "focused"]);
    };
  }
}, ai = { class: "flex items-center w-full gap-0" }, oi = {
  key: 0,
  class: "text-sm ui-text-secondary whitespace-nowrap px-2"
}, si = ["type", "value", "placeholder"], ii = {
  key: 1,
  class: "text-sm ui-text-secondary whitespace-nowrap px-2"
}, di = {
  key: 2,
  class: "animate-spin h-4 w-4",
  fill: "none",
  viewBox: "0 0 24 24"
}, wt = {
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
    // RTL/Lang support
    dir: { type: String, default: "" },
    lang: { type: String, default: "" },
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
  setup(e, { expose: n, emit: t }) {
    const l = e, o = be("parentDir", ""), s = be("parentLang", ""), h = i(() => l.dir || o), g = i(() => l.lang || s), k = T(!1), $ = i(() => k.value ? "text" : "password"), y = i(() => {
      const ee = ["label", "hint", "persistentHint", "disabled", "readonly", "required", "error", "errorMessages", "clearable", "size", "id", "prepend", "append", "isOpen", "bg", "border", "textColor", "rounded", "dir", "lang", "width", "rules", "errorMessage", "messages", "hideDetails", "height", "margin", "hover", "focus", "bgColorVariant", "borderColorVariant", "textColorVariant", "labelTextSize", "iconType", "labelTextColor"], C = {};
      return ee.forEach((q) => {
        q in l && (C[q] = l[q]);
      }), C;
    }), b = t, f = T(null), u = T(null), d = T(!1), S = i(() => l.id || `input-${Math.random().toString(36).substr(2, 9)}`), w = i(() => [
      "w-full bg-transparent outline-none border-none",
      "placeholder:text-gray-400",
      "focus:outline-none"
    ]), z = (ee) => {
      const C = ee.target.value;
      b("update:modelValue", C);
    }, x = (ee) => {
      d.value = !0, b("focus", ee);
    }, E = (ee) => {
      d.value = !1, b("blur", ee);
    }, P = (ee) => {
      b("enter", l.modelValue);
    }, R = () => {
      b("update:modelValue", ""), b("clear"), f.value?.focus();
    };
    return n({ focus: () => {
      f.value?.focus();
    }, clear: R }), (ee, C) => {
      const q = Se("Icon");
      return r(), a("div", {
        ref_key: "containerRef",
        ref: u,
        class: c(["relative", e.containerClass, e.width])
      }, [
        K(W(Fe), we(y.value, {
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
          id: S.value,
          prepend: e.prepend,
          append: e.append,
          "is-open": d.value,
          "onClick:clear": R,
          bg: e.bg,
          border: e.border,
          "text-color": e.textColor,
          rounded: e.rounded,
          dir: h.value,
          lang: g.value,
          width: e.width,
          rules: e.rules
        }), Je({
          control: le(({ attrs: re, events: D }) => [
            m("div", ai, [
              e.prefix ? (r(), a("span", oi, B(e.prefix), 1)) : p("", !0),
              m("input", we({
                ref_key: "inputRef",
                ref: f
              }, re, bt(D, !0), {
                type: e.type === "password" ? $.value : e.type,
                value: e.modelValue,
                placeholder: d.value && !e.modelValue ? e.placeholder : "",
                class: w.value,
                onInput: z,
                onKeydown: $e(P, ["enter"]),
                onFocus: x,
                onBlur: E
              }), null, 16, si),
              e.suffix ? (r(), a("span", ii, B(e.suffix), 1)) : p("", !0)
            ])
          ]),
          _: 2
        }, [
          e.loading || e.type === "password" ? {
            name: "append",
            fn: le(() => [
              e.type === "password" && k.value ? (r(), _(q, {
                key: 0,
                onClick: C[0] || (C[0] = (re) => k.value = !1),
                size: W(Ue)[e.size],
                name: "eye",
                type: e.iconType == "outline" ? "outline" : "solid"
              }, null, 8, ["size", "type"])) : p("", !0),
              e.type === "password" && !k.value ? (r(), _(q, {
                key: 1,
                onClick: C[1] || (C[1] = (re) => k.value = !0),
                size: W(Ue)[e.size],
                name: "eye-slash",
                type: e.iconType == "outline" ? "outline" : "solid"
              }, null, 8, ["size", "type"])) : p("", !0),
              e.loading ? (r(), a("svg", di, [...C[2] || (C[2] = [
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
              ])])) : p("", !0)
            ]),
            key: "0"
          } : void 0
        ]), 1040, ["model-value", "label", "hint", "persistent-hint", "disabled", "readonly", "required", "error", "error-messages", "clearable", "size", "id", "prepend", "append", "is-open", "bg", "border", "text-color", "rounded", "dir", "lang", "width", "rules"])
      ], 2);
    };
  }
}, ui = ["value", "placeholder"], ci = {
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
    // RTL/Lang support
    dir: { type: String, default: "" },
    lang: { type: String, default: "" },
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
  setup(e, { expose: n, emit: t }) {
    const l = e, o = be("parentDir", ""), s = be("parentLang", ""), h = i(() => l.dir || o), g = i(() => l.lang || s), k = t, $ = T(null), y = T(null), b = T(!1);
    let f = null;
    const u = i(() => l.id || `search-${Math.random().toString(36).substr(2, 9)}`), d = i(() => [
      "w-full bg-transparent outline-none border-none",
      "placeholder:text-gray-400",
      "focus:outline-none"
    ]), S = (R) => {
      const ne = R.target.value;
      k("update:modelValue", ne), clearTimeout(f), f = setTimeout(() => {
        k("input", ne), k("search", ne);
      }, l.debounce);
    }, w = (R) => {
      b.value = !0, k("focus", R);
    }, z = (R) => {
      b.value = !1, k("blur", R);
    }, x = (R) => {
      k("enter", l.modelValue), k("search", l.modelValue);
    }, E = () => {
      k("update:modelValue", ""), k("clear"), $.value?.focus();
    }, P = () => {
      $.value?.focus();
    };
    return Pe(() => {
      clearTimeout(f);
    }), n({ focus: P, clear: E }), (R, ne) => (r(), a("div", {
      ref_key: "containerRef",
      ref: y,
      class: c(["relative", e.containerClass, e.width])
    }, [
      K(W(Fe), {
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
        id: u.value,
        prepend: e.prepend,
        append: e.append,
        "is-open": b.value,
        "onClick:clear": E,
        bg: e.bg,
        border: e.border,
        "text-color": e.textColor,
        rounded: e.rounded,
        dir: h.value,
        lang: g.value,
        width: e.width,
        rules: e.rules
      }, Je({
        control: le(({ attrs: ee, events: C }) => [
          m("input", we({
            ref_key: "inputRef",
            ref: $
          }, ee, bt(C, !0), {
            type: "search",
            value: e.modelValue,
            placeholder: b.value && !e.modelValue || !e.label && !e.modelValue ? e.placeholder : "",
            class: d.value,
            onInput: S,
            onKeydown: $e(x, ["enter"]),
            onFocus: w,
            onBlur: z
          }), null, 16, ui)
        ]),
        _: 2
      }, [
        e.loading ? {
          name: "append",
          fn: le(() => [
            ne[0] || (ne[0] = m("svg", {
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
      ]), 1032, ["model-value", "label", "hint", "persistent-hint", "disabled", "readonly", "required", "error", "error-messages", "error-message", "clearable", "size", "id", "prepend", "append", "is-open", "bg", "border", "text-color", "rounded", "dir", "lang", "width", "rules"])
    ], 2));
  }
}, fi = /* @__PURE__ */ me(ci, [["__scopeId", "data-v-d672028c"]]), gi = {
  class: /* @__PURE__ */ c(["flex", "items-center", "gap-2", "justify-between", "w-full", "h-full"])
}, mi = ["id", "disabled", "required", "dir", "placeholder"], vi = {
  key: 0,
  class: /* @__PURE__ */ c(["absolute start-0 end-8 px-3 truncate pointer-events-none text-gray-400"])
}, yi = {
  key: 1,
  class: /* @__PURE__ */ c(["absolute start-0 end-8 px-3 truncate pointer-events-none"])
}, pi = {
  key: 2,
  class: "absolute inset-y-0 start-3 end-14 flex items-center gap-1 overflow-hidden"
}, hi = { class: "truncate max-w-[100px]" }, bi = { class: "p-1.5" }, xi = {
  key: 0,
  class: /* @__PURE__ */ c(["px-2.5 py-1.5 ui-text-secondary text-center text-sm rounded-lg"])
}, wi = ["onMousedown"], ki = { class: "flex items-center gap-2 w-full" }, Si = {
  key: 1,
  class: "flex-1"
}, Ci = {
  key: 2,
  xmlns: "http://www.w3.org/2000/svg",
  fill: "none",
  viewBox: "0 0 24 24",
  "stroke-width": "2",
  stroke: "text-input-text",
  class: "w-4 h-4"
}, $i = {
  __name: "Select",
  props: {
    modelValue: {
      type: [String, Number, Array],
      // Added Array back for multiple selection
      default: ""
    },
    label: { type: [Object, String], default: "" },
    dir: { type: String, default: "" },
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
    rounded: { type: String, default: () => Ve("Select", "rounded") },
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
    lang: { type: String },
    rules: { type: Array, default: () => [] },
    eager: { type: Boolean, default: !1 },
    cacheItems: { type: Boolean, default: !0 }
  },
  emits: ["update:modelValue", "change", "select", "clear", "open", "close", "focus", "blur", "enter", "search"],
  setup(e, { expose: n, emit: t }) {
    const l = t, o = T(""), s = T(null), h = T(null), g = T(null), k = T({ position: "fixed" });
    T("");
    const $ = T(!1), y = T(!1), b = T(null), f = T([]);
    T([]);
    const u = e, d = be("parentDir", ""), S = be("parentLang", ""), w = be("formContext", null), z = be("api", null), x = i(() => u.dir || d), E = i(() => u.lang || S), P = i(() => {
      const O = ["modelValue", "label", "dir", "placeholder", "prepend", "append", "disabled", "readonly", "required", "clearable", "multiple", "errorMessages", "rounded", "size", "border", "textColor", "bg", "width", "hint", "lang", "rules", "error", "errorMessage", "messages", "hideDetails", "id", "height", "margin", "hover", "focus", "bgColorVariant", "borderColorVariant", "textColorVariant", "labelTextSize", "iconType", "labelTextColor"], Q = {};
      return O.forEach((fe) => {
        fe in u && (Q[fe] = u[fe]);
      }), Q;
    }), R = T(!1), ne = [(O) => U(), { ignore: [g] }], { sync: ee, teleportAttrs: C } = rt(h, () => ({ dir: x.value, lang: E.value }));
    pe(R, (O) => {
      O && ee();
    }, { flush: "sync" });
    const q = i(() => u.url && f.value.length > 0 ? f.value : u.items), re = async () => {
      if (u.url && !(u.cacheItems && f.value.length > 0)) {
        y.value = !0, b.value = null;
        try {
          let O;
          if (z)
            O = await z.get(u.url);
          else {
            const ge = await fetch(u.url);
            if (!ge.ok) throw new Error(`HTTP error! status: ${ge.status}`);
            O = { data: await ge.json() };
          }
          const Q = O.data;
          let fe = null;
          if (Array.isArray(Q))
            fe = Q;
          else if (Q.data && Array.isArray(Q.data))
            fe = Q.data;
          else if (Q.items && Array.isArray(Q.items))
            fe = Q.items;
          else if (Q.results && Array.isArray(Q.results))
            fe = Q.results;
          else
            for (const ge in Q)
              if (Array.isArray(Q[ge])) {
                fe = Q[ge];
                break;
              }
          if (!fe)
            throw new Error("No array found in response");
          f.value = fe;
        } catch (O) {
          console.error("Error fetching items:", O), b.value = O.message || "Failed to load items";
        } finally {
          y.value = !1;
        }
      }
    };
    Le(() => {
      u.eager && u.url && re();
    });
    const D = (O) => {
      $.value = !0, l("focus", O);
    }, j = (O) => {
      $.value = !1, l("blur", O);
    }, J = (O) => {
      l("update:modelValue", O);
    }, A = (O) => {
      l("enter", u.modelValue), l("search", u.modelValue);
    }, H = () => {
      de(), s.value?.focus();
    }, ae = i(() => [
      "bg-transparent outline-none border-none flex-1 min-w-0 max-w-auto",
      "placeholder:text-neutral-300",
      "focus:outline-none",
      // For multiple select with badges, make input flexible to fit remaining space
      u.multiple && F.value.length > 0 ? "flex-1 min-w-0" : "w-full",
      !u.multiple && V.value && !o.value ? "text-transparent" : "",
      u.searchable ? "cursor-text" : "no-caret invisible cursor-pointer"
    ]), F = i(() => u.multiple ? Array.isArray(u.modelValue) ? u.modelValue : [] : u.modelValue !== null && u.modelValue !== void 0 ? [u.modelValue] : []), V = i(() => {
      const O = q.value.find((Q) => String(N(Q)) === String(u.modelValue));
      return O ? I(O) : "";
    });
    i(() => u.multiple ? F.value.length > 0 ? `${F.value.length} selected` : "" : V.value);
    const v = i(() => o.value ? q.value.filter((O) => I(O).toLowerCase().includes(o.value.toLowerCase())) : q.value), I = (O) => O ? typeof O == "string" || typeof O == "number" ? O.toString() : typeof u.itemTitle == "function" ? u.itemTitle(O) : O[u.itemTitle] || "" : "", N = (O) => {
      if (!O) return "";
      if (typeof O == "string" || typeof O == "number") return O;
      if (typeof u.itemValue == "function") return u.itemValue(O);
      const Q = O[u.itemValue];
      return Q !== void 0 ? Q : O;
    }, G = (O) => {
      const Q = q.value.find((fe) => String(N(fe)) === String(O));
      return Q ? I(Q) : O.toString();
    }, Z = (O) => F.value.some((Q) => String(Q) === String(O)), ye = (O) => {
      const Q = u.returnObject ? O : N(O);
      if (u.multiple) {
        let fe = [...F.value];
        const ge = N(O), Oe = fe.findIndex((Me) => String(Me) === String(ge));
        Oe > -1 ? fe.splice(Oe, 1) : fe.push(ge), l("update:modelValue", fe);
      } else
        l("update:modelValue", Q), l("change", Q), l("select", O), R.value = !1, o.value = "";
    }, U = (O) => {
      if (!u.multiple) {
        je();
        return;
      }
      je();
    }, Y = (O) => {
      if (u.multiple) {
        const Q = F.value.filter((fe) => String(fe) !== String(O));
        l("update:modelValue", Q), l("change", Q);
      }
    }, de = () => {
      const O = u.multiple ? [] : "";
      l("update:modelValue", O), l("change", O), l("clear");
    }, xe = async () => {
      u.disabled || R.value || (R.value = !0, u.url && !u.eager && await re(), l("open"), u.searchable && Ne(() => {
        s.value?.focus();
      }));
    }, ze = async () => {
      u.disabled || (R.value ? (R.value = !1, l("close"), o.value = "") : await xe());
    }, ke = () => {
      u.searchable && !R.value && xe();
    }, je = () => {
      if (R.value = !1, o.value = "", w?.validateOn?.value) {
        const O = w.validateOn.value;
        (O === "blur" || Array.isArray(O) && O.includes("blur")) && Ne(() => {
        });
      }
      l("close");
    };
    pe(R, async (O) => {
      if (!O) {
        o.value = "";
        return;
      }
      await Ne(), Ce();
    });
    function Ce() {
      if (!h.value) return;
      const O = h.value.getBoundingClientRect(), Q = 4, fe = window.innerHeight - O.bottom - Q, ge = O.top - Q, Oe = 80, Me = fe < Oe && ge > fe;
      k.value = {
        position: "fixed",
        left: `${O.left}px`,
        width: u.dropdownWidth || `${O.width}px`,
        zIndex: 9999,
        overflowY: "auto",
        ...Me ? {
          bottom: `${window.innerHeight - O.top + Q}px`,
          maxHeight: `${Math.min(ge, 240)}px`
        } : {
          top: `${O.bottom + Q}px`,
          maxHeight: `${Math.max(Math.min(fe, 240), Oe)}px`
        }
      };
    }
    return n({
      close: je,
      open: () => ze(),
      clear: de,
      refresh: re,
      focus: () => {
        u.searchable && R.value && s.value?.focus();
      }
    }), (O, Q) => {
      const fe = Se("Icon");
      return Ee((r(), a("div", {
        ref_key: "triggerRef",
        ref: h,
        class: c(["relative group", e.width, e.margin])
      }, [
        K(W(Fe), we(P.value, {
          "model-value": e.modelValue,
          "onUpdate:modelValue": J,
          dir: x.value,
          lang: E.value,
          label: e.label,
          prepend: e.prepend,
          append: e.append,
          isOpen: R.value,
          focused: $.value,
          size: e.size,
          onClick: ze,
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
          "onClick:clear": H
        }), {
          control: le(({ attrs: ge, events: Oe }) => [
            m("div", gi, [
              Ee(m("input", {
                ref_key: "searchInputRef",
                ref: s,
                "onUpdate:modelValue": Q[0] || (Q[0] = (Me) => o.value = Me),
                id: ge.id,
                disabled: ge.disabled,
                required: ge.required,
                dir: ge.dir,
                type: "text",
                size: "1",
                placeholder: !o.value && (e.multiple ? !F.value.length : !V.value) && ($.value || !e.label) ? e.placeholder : "",
                class: c(ae.value),
                onClick: oe(xe, ["stop"]),
                onInput: ke,
                onFocus: D,
                onBlur: j,
                onKeydown: $e(A, ["enter"])
              }, null, 42, mi), [
                [ht, o.value]
              ]),
              !V.value && !e.multiple && !o.value && !e.label ? (r(), a("div", vi, B(e.placeholder), 1)) : p("", !0),
              V.value && !e.multiple && !o.value ? (r(), a("div", yi, B(V.value), 1)) : p("", !0),
              e.multiple && F.value.length > 0 && !o.value ? (r(), a("div", pi, [
                F.value.length < 2 ? (r(!0), a(ie, { key: 0 }, ve(F.value, (Me) => (r(), a("div", { key: Me }, [
                  m("div", {
                    class: c(["px-2 py-0.5 text-xs flex items-center gap-1 border border-dashed whitespace-nowrap", e.textColor, e.border, e.rounded ? W(Ie)[e.rounded] : ""])
                  }, [
                    m("div", hi, B(G(Me)), 1),
                    K(fe, {
                      onClick: oe((L) => Y(Me), ["stop"]),
                      name: "x-mark",
                      type: "outline",
                      size: "10",
                      color: "text-current"
                    }, null, 8, ["onClick"])
                  ], 2)
                ]))), 128)) : (r(), a("div", {
                  key: 1,
                  class: c(["px-2 py-0.5 text-xs flex items-center gap-1 border border-dashed whitespace-nowrap flex-shrink-0", e.textColor, e.border, e.rounded ? W(Ie)[e.rounded] : ""])
                }, [
                  m("div", null, B(F.value.length) + " selected", 1)
                ], 2))
              ])) : p("", !0)
            ])
          ]),
          append: le(() => [
            e.append ? (r(), _(fe, {
              key: 1,
              name: e.append,
              type: "outline",
              size: "16",
              color: "text-input-border"
            }, null, 8, ["name"])) : (r(), _(fe, {
              key: 0,
              name: "chevron-down",
              type: "outline",
              size: "16",
              color: "text-input-border",
              class: c(["transition-transform duration-200", R.value ? "rotate-180" : ""])
            }, null, 8, ["class"]))
          ]),
          _: 1
        }, 16, ["model-value", "dir", "lang", "label", "prepend", "append", "isOpen", "focused", "size", "disabled", "readonly", "required", "bg", "border", "text-color", "rounded", "width", "hint", "persistent-hint", "rules"]),
        (r(), _(Xe, { to: "body" }, [
          K(Be, { name: "fade" }, {
            default: le(() => [
              R.value ? (r(), a("div", we({
                key: 0,
                ref_key: "dropdownRef",
                ref: g
              }, W(C), {
                class: [
                  "shadow-lg z-[9999] overflow-hidden",
                  e.bg ?? "ui-bg-color",
                  e.border ? "border " + e.border : "border border-color",
                  e.rounded ? W(Ie)[e.rounded] : "rounded-lg",
                  e.menuClass
                ],
                style: { ...k.value, ...e.menuStyle }
              }), [
                m("ul", bi, [
                  v.value.length === 0 ? (r(), a("li", xi, [
                    M(O.$slots, "no-data", {}, () => [
                      Q[2] || (Q[2] = he("No items found", -1))
                    ], !0)
                  ])) : p("", !0),
                  (r(!0), a(ie, null, ve(v.value, (ge, Oe) => (r(), a("li", {
                    key: N(ge),
                    onMousedown: (Me) => {
                      Me.preventDefault(), ye(ge);
                    },
                    class: c([
                      "px-2.5 py-1.5 cursor-pointer transition flex items-center text-sm rounded-lg ui-text-color",
                      Z(N(ge)) ? e.selectedItemClass || "bg-primary/10 text-primary font-medium" : e.itemClass || "hover:bg-color-1",
                      e.itemHoverClass
                    ])
                  }, [
                    M(O.$slots, "item", {
                      item: ge,
                      index: Oe,
                      selected: Z(N(ge))
                    }, () => [
                      m("div", ki, [
                        e.multiple ? (r(), _(W(qt), {
                          key: 0,
                          "model-value": Z(N(ge)),
                          value: Oe,
                          label: I(ge),
                          required: !1,
                          error: !1,
                          onClick: Q[1] || (Q[1] = oe(() => {
                          }, ["stop"]))
                        }, null, 8, ["model-value", "value", "label"])) : p("", !0),
                        e.multiple ? p("", !0) : (r(), a("span", Si, B(I(ge)), 1)),
                        !e.multiple && Z(N(ge)) ? (r(), a("svg", Ci, [...Q[3] || (Q[3] = [
                          m("path", {
                            "stroke-linecap": "round",
                            "stroke-linejoin": "round",
                            d: "M4.5 12.75l6 6 9-13.5"
                          }, null, -1)
                        ])])) : p("", !0)
                      ])
                    ], !0)
                  ], 42, wi))), 128))
                ])
              ], 16)) : p("", !0)
            ]),
            _: 3
          })
        ]))
      ], 2)), [
        [W(Ot), ne]
      ]);
    };
  }
}, zi = /* @__PURE__ */ me($i, [["__scopeId", "data-v-1d947022"]]), Bi = ["value", "placeholder", "rows", "maxlength"], Ii = {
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
    // RTL/Lang support
    dir: { type: String, default: "" },
    lang: { type: String, default: "" },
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
  setup(e, { expose: n, emit: t }) {
    const l = e, o = be("parentDir", ""), s = be("parentLang", ""), h = i(() => l.dir || o), g = i(() => l.lang || s), k = t, $ = T(null), y = T(null), b = T(!1), f = i(() => l.id || `input-${Math.random().toString(36).substr(2, 9)}`), u = i(() => [
      "w-full bg-transparent outline-none border-none",
      "placeholder:text-gray-400",
      "focus:outline-none"
    ]), d = (P) => {
      const R = P.target.value;
      k("update:modelValue", R);
    }, S = (P) => {
      b.value = !0, k("focus", P);
    }, w = (P) => {
      b.value = !1, k("blur", P);
    }, z = (P) => {
      k("enter", l.modelValue);
    }, x = () => {
      k("update:modelValue", ""), k("clear"), $.value?.focus();
    };
    return n({ focus: () => {
      $.value?.focus();
    }, clear: x }), (P, R) => (r(), a("div", {
      ref_key: "containerRef",
      ref: y,
      class: c(["relative", e.containerClass, e.width])
    }, [
      K(W(Fe), we(P.$props, {
        "model-value": e.modelValue,
        error: !!e.error || e.errorMessages.length > 0,
        clearable: e.clearable && !e.loading,
        id: f.value,
        "is-open": b.value,
        "onClick:clear": x,
        dir: h.value,
        lang: g.value,
        rules: e.rules
      }), Je({
        control: le(({ attrs: ne, events: ee }) => [
          m("textarea", we({
            ref_key: "inputRef",
            ref: $
          }, ne, bt(ee, !0), {
            type: "text",
            value: e.modelValue,
            placeholder: b.value && !e.modelValue ? e.placeholder : "",
            class: u.value,
            rows: e.rows,
            maxlength: e.maxlength,
            onInput: d,
            onKeydown: $e(z, ["enter"]),
            onFocus: S,
            onBlur: w
          }), null, 16, Bi)
        ]),
        _: 2
      }, [
        e.loading ? {
          name: "append",
          fn: le(() => [
            R[0] || (R[0] = m("svg", {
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
      ]), 1040, ["model-value", "error", "clearable", "id", "is-open", "dir", "lang", "rules"])
    ], 2));
  }
}, Vi = /* @__PURE__ */ me(Ii, [["__scopeId", "data-v-f4b34525"]]), Ti = {
  UiButton: kl,
  UiRadio: Ml,
  UiRadioGroup: Ol,
  UiRadioItem: Rl,
  UiSwitch: Gl,
  UiAppBar: nn,
  UiAvatar: Nt,
  UiBadge: an,
  UiBanner: vn,
  UiBreadcrumbs: Cn,
  UiCard: Bn,
  UiConfirmDialog: An,
  UiDivider: On,
  UiDrawer: Wn,
  UiDropdown: Kn,
  UiDropdownItem: Qn,
  UiExpansion: cr,
  UiFooter: Lr,
  UiForm: Ar,
  UiGroupCard: Or,
  UiLayout: Nr,
  UiSplitLayout: Rr,
  UiNavBar: _r,
  UiOverlay: ea,
  UiPagination: ya,
  UiProgress: ka,
  UiProgressCircular: Ut,
  UiSideBar: Ga,
  UiSideBarItem: Ht,
  UiSkeleton: eo,
  UiSnackbar: oo,
  UiSpinner: uo,
  UiThemeToggle: Ho,
  UiTimeline: So,
  UiTimelineItem: Vo,
  UiTab: Oo,
  UiToolbar: Wo,
  UiTable: qo,
  UiTableHead: Ko,
  UiTableBody: Go,
  UiTableRow: Xo,
  UiTh: ts,
  UiTd: ls,
  UiTableEmpty: ss,
  UiTableSkeleton: is,
  UiBase: Fe,
  UiCheckbox: qt,
  UiChip: Kt,
  UiChipGroup: Gt,
  UiDatepicker: Lt,
  UiDatePicker: Lt,
  UiFile: Gs,
  UiInputNumber: ri,
  UiInputText: wt,
  UiSearchInput: fi,
  UiSelect: zi,
  UiTextarea: Vi,
  UiIcon: _e
}, Mi = {
  install(e) {
    for (const [n, t] of Object.entries(Ti)) {
      e.component(n, t);
      const l = n.replace(/^Ui/, "");
      e.component(l, t);
    }
  }
};
function Ei(e) {
  const n = i(
    () => typeof e == "boolean" ? e : De.value
  ), t = i(() => n.value ? "rtl" : "ltr");
  return { isRtl: n, rtlClass: t };
}
const At = fl(), ji = {
  install(e, n = {}) {
    ml(n), e.provide("snackbar", At), e.config.globalProperties.$snackbar = At, e.use(Mi), e.use(ll), e.use(nl), e.directive("tooltip", ul);
  }
};
export {
  nn as AppBar,
  Nt as Avatar,
  an as Badge,
  vn as Banner,
  Fe as Base,
  Cn as Breadcrumbs,
  kl as Button,
  Bn as Card,
  qt as Checkbox,
  Kt as Chip,
  Gt as ChipGroup,
  An as ConfirmDialog,
  Lt as DatePicker,
  Lt as Datepicker,
  On as Divider,
  Wn as Drawer,
  Kn as Dropdown,
  Qn as DropdownItem,
  cr as Expansion,
  Gs as File,
  Lr as Footer,
  Ar as Form,
  Or as GroupCard,
  _e as Icon,
  ri as InputNumber,
  wt as InputText,
  Nr as Layout,
  _r as NavBar,
  ea as Overlay,
  ya as Pagination,
  ka as Progress,
  Ut as ProgressCircular,
  Ml as Radio,
  Ol as RadioGroup,
  Rl as RadioItem,
  fi as SearchInput,
  zi as Select,
  Ga as SideBar,
  Ht as SideBarItem,
  eo as Skeleton,
  oo as Snackbar,
  uo as Spinner,
  Rr as SplitLayout,
  Gl as Switch,
  Oo as Tab,
  qo as Table,
  Go as TableBody,
  ss as TableEmpty,
  Ko as TableHead,
  Xo as TableRow,
  is as TableSkeleton,
  ls as Td,
  Vi as Textarea,
  ts as Th,
  Ho as ThemeToggle,
  So as Timeline,
  Vo as TimelineItem,
  Wo as Toolbar,
  ji as default,
  Di as defineUiConfig,
  Ve as getDefault,
  $t as setRtl,
  In as useConfirm,
  nt as useI18n,
  Ei as useRtl,
  fl as useSnackbar,
  rt as useTeleportDir,
  Oi as useUiConfig
};
//# sourceMappingURL=index.js.map
