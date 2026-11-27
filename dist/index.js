import { computed as i, ref as M, watch as pe, shallowRef as Ut, triggerRef as wt, readonly as Ht, reactive as at, inject as ye, createElementBlock as a, openBlock as r, normalizeClass as u, createCommentVNode as v, createElementVNode as f, renderSlot as P, createBlock as _, unref as K, toDisplayString as I, createTextVNode as ve, Fragment as ie, renderList as me, withModifiers as ne, createVNode as W, Transition as we, withCtx as le, provide as Ze, toRef as rt, resolveComponent as be, normalizeStyle as se, onMounted as Le, onBeforeUnmount as Te, withDirectives as Me, vShow as He, defineComponent as ze, useSlots as ot, useAttrs as Ft, defineAsyncComponent as dt, normalizeProps as qt, guardReactiveProps as Wt, resolveDynamicComponent as Fe, nextTick as Pe, Teleport as Ge, withKeys as xe, vModelText as yt, createSlots as Ye, onUpdated as Kt, isRef as kt, createStaticVNode as Gt, mergeProps as Se, getCurrentInstance as Yt, toHandlers as pt } from "vue";
import { vOnClickOutside as Lt } from "@vueuse/components";
import { VueDatePicker as Xt } from "@vuepic/vue-datepicker";
const mt = {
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
}, Jt = {
  install(e) {
    e.config.globalProperties.$rules = mt, e.provide("validationRules", mt);
  }
}, St = {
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
}, ct = M(localStorage.getItem("language") || "en"), tt = () => {
  const e = (l, o = "") => {
    const s = o || ct.value, p = l.split(".");
    let g = St[s];
    for (const w of p)
      g = g?.[w];
    return g || l;
  }, n = (l) => {
    St[l] && (ct.value = l, localStorage.setItem("language", l), document.documentElement.lang = l);
  }, t = i(() => ct.value);
  return {
    t: e,
    setLanguage: n,
    language: t
  };
}, Oe = M(!1);
function Ct(e) {
  Oe.value = e, localStorage.setItem("rtlSetting", JSON.stringify(e)), typeof document < "u" && (document.documentElement.setAttribute("dir", e ? "rtl" : "ltr"), document.documentElement.setAttribute("lang", e == !0 ? "dv" : "en"), e ? document.documentElement.classList.add("rtl-font") : document.documentElement.classList.remove("rtl-font"));
}
const Qt = {
  install(e) {
    const { t: n, setLanguage: t, language: l } = tt();
    pe(l, (o) => {
      Ct(o === "dv");
    }), e.provide("i18n", {
      t: n,
      setLanguage: t,
      language: l
    }), e.config.globalProperties.$t = n, e.config.globalProperties.$setLanguage = t, e.config.globalProperties.$language = l;
  }
}, ht = {
  xs: "text-xs px-2 py-1 ",
  sm: "text-sm px-3 py-2 ",
  md: "text-base-1 px-4 py-2",
  lg: "text-md px-5 py-3",
  xl: "text-lg px-6 py-4"
}, je = {
  xs: 14,
  sm: 16,
  md: 18,
  lg: 20,
  xl: 24
}, Ce = {
  none: "rounded-none",
  d: "rounded-default",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  "2xl": "rounded-2xl",
  "3xl": "rounded-3xl",
  full: "rounded-full"
}, Je = {
  primary: {
    contained: "bg-primary text-white transition-colors hover:bg-primary/60",
    outlined: "border border-primary text-primary bg-transparent transition-colors hover:bg-primary/10",
    text: "text-primary bg-transparent transition-colors hover:text-primary/80",
    tonal: "bg-primary/10 text-primary transition-colors hover:bg-primary/20"
  },
  success: {
    contained: "bg-green-500 text-white transition-colors hover:bg-green-600",
    outlined: "border border-green-500 text-green-500 bg-transparent transition-colors hover:bg-green-100",
    text: "text-green-500 bg-transparent transition-colors hover:text-green-400",
    tonal: "bg-green-100 text-green-500 transition-colors hover:bg-green-100"
  },
  danger: {
    contained: "bg-red-500 text-white transition-colors hover:bg-red-600",
    outlined: "border border-red-500 text-red-500 bg-transparent transition-colors hover:bg-red-100",
    text: "text-red-500 bg-transparent transition-colors hover:text-red-400",
    tonal: "bg-red-100 text-red-500 transition-colors hover:bg-red-100"
  },
  warning: {
    contained: "bg-yellow-500 text-white transition-colors hover:bg-yellow-600",
    outlined: "border border-yellow-500 text-yellow-500 bg-transparent transition-colors hover:bg-yellow-100",
    text: "text-yellow-500 bg-transparent transition-colors hover:text-yellow-400",
    tonal: "bg-yellow-100 text-yellow-500 transition-colors hover:bg-yellow-100"
  },
  info: {
    contained: "bg-blue-500 text-white transition-colors hover:bg-blue-600",
    outlined: "border border-blue-500 text-blue-500 bg-transparent transition-colors hover:bg-blue-100",
    text: "text-blue-500 bg-transparent transition-colors hover:text-blue-400",
    tonal: "bg-blue-100 text-blue-500 transition-colors hover:bg-blue-100"
  },
  gray: {
    contained: "bg-gray-500 dark:bg-gray-800 text-gray-50  transition-colors hover:bg-gray-600 dark:hover:bg-gray-700",
    outlined: "border border-gray-500 text-gray-500 bg-transparent transition-colors hover:bg-gray-100",
    text: "text-gray-500 bg-transparent transition-colors hover:text-gray-400",
    tonal: "bg-gray-100 text-gray-500 transition-colors hover:bg-gray-100"
  },
  disable: {
    contained: "bg-gray-200 text-white transition-colors",
    outlined: "border border-gray-400 text-gray-400 bg-transparent transition-colors",
    text: "text-gray-400 bg-transparent transition-colors",
    tonal: "bg-gray-400 text-gray-400 transition-colors"
  }
}, Zt = {
  none: "",
  xs: "h-6",
  sm: "h-8",
  md: "h-10",
  lg: "h-12",
  xl: "h-14"
}, _t = {
  sm: "rounded-t-sm",
  md: "rounded-t-md",
  lg: "rounded-t-lg",
  xl: "rounded-t-xl",
  "2xl": "rounded-t-2xl",
  "3xl": "rounded-t-3xl",
  full: "rounded-t-full",
  default: "rounded-t-lg"
}, el = {
  sm: "rounded-b-sm",
  md: "rounded-b-md",
  lg: "rounded-b-lg",
  xl: "rounded-b-xl",
  "2xl": "rounded-b-2xl",
  "3xl": "rounded-b-3xl",
  full: "rounded-b-full",
  default: "rounded-b-lg"
}, _e = (e, n, t = null) => {
  const { language: l } = tt(), o = i(() => {
    let p = "";
    return n != "" ? p = n : p = l.value, p === "dv" ? "dv" : "en";
  });
  if (typeof e == "string" && e !== "")
    return e;
  if (!e) return "";
  const s = o.value === "dv" ? "dv" : "en";
  return t ? e[s][t] : e[s];
};
function $t(e) {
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
function zt(e, n) {
  return !(n?.hover || n?.click || n?.focus) ? e : {
    ...e,
    openOnHover: !!n.hover,
    openOnClick: !!n.click,
    openOnFocus: !!n.focus
  };
}
function Bt(e, n) {
  if (!n) return e;
  const l = ["top", "bottom", "left", "right"].find((o) => n[o]);
  return l ? { ...e, placement: l } : e;
}
function It(e) {
  const n = ["faruma"], t = [];
  if (!e) return t;
  for (const l of n)
    e[l] && t.push(l);
  return t;
}
function At(e) {
  if (!e.tooltipEl) return;
  const n = ["faruma"];
  for (const t of n)
    e.classModifiers.includes(t) ? e.tooltipEl.classList.add(t) : e.tooltipEl.classList.remove(t);
}
function tl(e) {
  return !Oe.value ? e : e === "left" ? "right" : e === "right" ? "left" : e;
}
function Pt(e) {
  return e && _e(e, "") || "empty-tooltip";
}
function ll(e) {
  if (e.tooltipEl) return;
  const n = document.createElement("div");
  n.className = "vts-tooltip", n.setAttribute("role", "tooltip"), n.style.position = "absolute", n.style.top = "-9999px", n.style.left = "-9999px", n.style.visibility = "hidden", n.style.zIndex = "var(--vts-z-tooltip, 1000)";
  const t = document.createElement("div");
  t.className = "vts-tooltip-content";
  const { language: l } = tt();
  if ((l.value === "dv" || e.classModifiers.includes("faruma")) && t.classList.add("faruma"), t.textContent = Pt(e.options.text), n.appendChild(t), e.options.arrow) {
    const o = document.createElement("div");
    o.className = "vts-tooltip-arrow", n.appendChild(o), e.arrowEl = o;
  }
  document.body.appendChild(n), e.tooltipEl = n, At(e);
}
function Vt(e) {
  if (!e.tooltipEl) return;
  const n = e.tooltipEl.querySelector(".vts-tooltip-content");
  if (n) {
    n.textContent = Pt(e.options.text);
    const { language: t } = tt();
    t.value === "dv" || e.classModifiers.includes("faruma") ? n.classList.add("faruma") : n.classList.remove("faruma");
  }
}
function vt(e, n) {
  if (!n.tooltipEl) return;
  const t = n.tooltipEl, l = e.getBoundingClientRect(), o = t.getBoundingClientRect(), s = window.scrollX || window.pageXOffset, p = window.scrollY || window.pageYOffset, g = tl(n.options.placement || "top"), w = n.options.offset?.x ?? 0, z = n.options.offset?.y ?? 0, h = n.options.arrow ? 8 : 0;
  let m = 0, d = 0;
  switch (g) {
    case "top":
      m = l.top + p - o.height - h - z, d = l.left + s + l.width / 2 - o.width / 2 + w;
      break;
    case "bottom":
      m = l.bottom + p + h + z, d = l.left + s + l.width / 2 - o.width / 2 + w;
      break;
    case "left":
      m = l.top + p + l.height / 2 - o.height / 2 + z, d = l.left + s - o.width - h - w;
      break;
    case "right":
      m = l.top + p + l.height / 2 - o.height / 2 + z, d = l.right + s + h + w;
      break;
  }
  if (t.style.top = `${m}px`, t.style.left = `${d}px`, t.style.visibility = "", n.options.arrow && n.arrowEl) {
    const c = n.arrowEl;
    switch (c.style.width = "8px", c.style.height = "8px", g) {
      case "top":
        c.style.bottom = "-4px", c.style.left = "50%", c.style.top = "", c.style.right = "", c.style.transform = "translateX(-50%) rotate(225deg)";
        break;
      case "bottom":
        c.style.top = "-4px", c.style.left = "50%", c.style.bottom = "", c.style.right = "", c.style.transform = "translateX(-50%) rotate(45deg)";
        break;
      case "left":
        c.style.right = "-4px", c.style.top = "50%", c.style.left = "", c.style.bottom = "", c.style.transform = "translateY(-50%) rotate(135deg)";
        break;
      case "right":
        c.style.left = "-4px", c.style.top = "50%", c.style.right = "", c.style.bottom = "", c.style.transform = "translateY(-50%) rotate(315deg)";
        break;
    }
  }
}
function ft(e, n, t = null) {
  n.options.disabled || (n.showTimer && window.clearTimeout(n.showTimer), n.hideTimer && window.clearTimeout(n.hideTimer), n.showTimer = window.setTimeout(() => {
    n.lastTrigger = t, ll(n), n.open = !0, vt(e, n);
  }, n.options.showDelay ?? 80));
}
function Xe(e) {
  e.showTimer && window.clearTimeout(e.showTimer), e.hideTimer && window.clearTimeout(e.hideTimer), e.hideTimer = window.setTimeout(() => {
    e.open = !1, e.tooltipEl && (e.tooltipEl.style.visibility = "hidden"), e.lastTrigger = null;
  }, e.options.hideDelay ?? 80);
}
function nl(e, n) {
  e.removeEventListener("mouseover", n.handlers.mouseover), e.removeEventListener("mouseout", n.handlers.mouseout), e.removeEventListener("focusin", n.handlers.focusin), e.removeEventListener("focusout", n.handlers.focusout), e.removeEventListener("click", n.handlers.click), document.removeEventListener("click", n.handlers.docClick), document.removeEventListener("keydown", n.handlers.keydown), n.unwatchLanguage && n.unwatchLanguage(), n.tooltipEl && n.tooltipEl.parentNode && n.tooltipEl.parentNode.removeChild(n.tooltipEl), n.showTimer && window.clearTimeout(n.showTimer), n.hideTimer && window.clearTimeout(n.hideTimer), e.__tooltipState = void 0;
}
const rl = {
  mounted(e, n) {
    const l = {
      options: Bt(
        zt($t(n), n.modifiers || {}),
        n.modifiers || {}
      ),
      tooltipEl: null,
      arrowEl: null,
      showTimer: null,
      hideTimer: null,
      open: !1,
      handlers: {},
      lastTrigger: null,
      classModifiers: It(n.modifiers)
    }, { language: o } = tt(), s = pe(o, () => {
      Vt(l), l.open && vt(e, l);
    });
    l.unwatchLanguage = s, l.handlers.mouseover = (p) => {
      l.options.openOnHover && ft(e, l, "hover");
    }, l.handlers.mouseout = (p) => {
      if (!l.options.openOnHover) return;
      const g = p.relatedTarget;
      g && e.contains(g) || Xe(l);
    }, l.handlers.focusin = () => l.options.openOnFocus && ft(e, l, "focus"), l.handlers.focusout = () => l.options.openOnFocus && Xe(l), l.handlers.click = () => {
      l.options.openOnClick && (l.open ? Xe(l) : ft(e, l, "click"));
    }, l.handlers.docClick = (p) => {
      if (!l.open) return;
      const g = p.target;
      l.tooltipEl && l.tooltipEl.contains(g) || e.contains(g) || Xe(l);
    }, l.handlers.keydown = (p) => {
      p.key === "Escape" && Xe(l);
    }, e.addEventListener("mouseover", l.handlers.mouseover), e.addEventListener("mouseout", l.handlers.mouseout), e.addEventListener("focusin", l.handlers.focusin), e.addEventListener("focusout", l.handlers.focusout), e.addEventListener("click", l.handlers.click), document.addEventListener("click", l.handlers.docClick, { passive: !0 }), document.addEventListener("keydown", l.handlers.keydown), e.__tooltipState = l;
  },
  updated(e, n) {
    const t = e.__tooltipState;
    t && (t.options = Bt(
      zt($t(n), n.modifiers || {}),
      n.modifiers || {}
    ), t.classModifiers = It(n.modifiers), Vt(t), At(t), t.open && vt(e, t));
  },
  unmounted(e) {
    const n = e.__tooltipState;
    n && nl(e, n);
  }
}, We = Ut([]);
let al = 0, gt = null;
function ol() {
  if (gt)
    return gt;
  const e = (p) => {
    const g = ++al, w = M(!0), z = () => {
      w.value = !1, setTimeout(() => {
        const m = We.value.findIndex((d) => d.id === g);
        m > -1 && (We.value.splice(m, 1), wt(We));
      }, 300);
    }, h = {
      id: g,
      isVisible: w,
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
        ...p
      },
      close: z
    };
    return We.value.push(h), wt(We), h.options.timeout > 0 && setTimeout(() => {
      z();
    }, h.options.timeout), h;
  }, s = {
    snackbars: We,
    show: e,
    success: (p, g = {}) => e({ message: p, variant: "success", icon: "success", ...g }),
    error: (p, g = {}) => e({ message: p, variant: "error", icon: "error", ...g }),
    warning: (p, g = {}) => e({ message: p, variant: "warning", icon: "warning", ...g }),
    info: (p, g = {}) => e({ message: p, variant: "info", icon: "info", ...g })
  };
  return gt = s, s;
}
const sl = {
  rounded: "d",
  size: "md",
  color: "primary",
  variant: "contained"
}, et = at({
  defaults: { ...sl },
  components: {}
});
function zi(e = {}) {
  return e;
}
function il(e) {
  e.defaults && Object.assign(et.defaults, e.defaults), e.components && Object.assign(et.components, e.components);
}
function $e(e, n) {
  const t = et.components[e];
  return t && t[n] !== void 0 ? t[n] : et.defaults[n];
}
function Bi() {
  return Ht(et);
}
const fe = (e, n) => {
  const t = e.__vccOpts || e;
  for (const [l, o] of n)
    t[l] = o;
  return t;
}, ul = ["disabled"], dl = {
  key: 0,
  class: "mr-2"
}, cl = {
  key: 0,
  class: "loader"
}, fl = { class: "whitespace-nowrap" }, gl = { key: 1 }, ml = {
  key: 1,
  class: "ml-2"
}, vl = {
  __name: "Button",
  props: {
    variant: {
      type: String,
      default: () => $e("Button", "variant")
    },
    color: {
      type: String,
      default: () => $e("Button", "color")
    },
    size: {
      type: String,
      default: () => $e("Button", "size")
    },
    rounded: {
      type: String,
      default: () => $e("Button", "rounded")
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
    const { t, setLanguage: l } = ye("i18n", { t: (y) => y, setLanguage: () => {
    } }), o = n, s = ye("parentLang", ""), p = i(() => g.lang ? g.lang : s), g = e, w = {
      xs: "p-2",
      sm: "p-1.5",
      md: "p-2",
      lg: "p-2.5",
      xl: "p-3"
    }, z = i(() => Je[g.color] ? Je[g.color][g.variant] : Je.primary[g.variant]), h = i(() => [
      "inline-flex items-center justify-center font-medium transition-all select-none",
      g.padding ? w[g.size] : g.icon ? "" : ht[g.size],
      Ce[g.rounded],
      z.value,
      g.block ? "w-full" : "",
      p.value === "dv" ? "faruma" : "",
      g.disabled || g.loading ? "opacity-90 cursor-not-allowed" : "cursor-pointer"
    ]), m = (y) => {
      !g.disabled && !g.loading && o("click", y);
    }, d = i(() => {
      if (!g.label)
        return t("buttons.submit", p.value);
      if (g.label.startsWith("buttons.")) {
        const y = t(g.label, p.value);
        if (y !== g.label)
          return y;
      }
      return g.label;
    });
    return (y, c) => (r(), a("button", {
      class: u(h.value),
      disabled: e.disabled || e.loading,
      onClick: m
    }, [
      y.$slots.prepend || e.prependIcon || e.loading ? (r(), a("span", dl, [
        e.loading ? (r(), a("span", cl)) : v("", !0),
        e.loading ? v("", !0) : P(y.$slots, "prepend", { key: 1 }, () => [
          e.prependIcon ? (r(), _(K(Qe), {
            key: 0,
            name: e.prependIcon,
            type: "outline",
            size: K(je)[g.size],
            color: "text-current",
            class: u(e.iconClass)
          }, null, 8, ["name", "size", "class"])) : v("", !0)
        ], !0)
      ])) : v("", !0),
      f("span", fl, [
        P(y.$slots, "default", {}, () => [
          e.icon ? (r(), _(K(Qe), {
            key: 0,
            name: e.icon,
            type: "mini",
            size: K(je)[g.size],
            color: "text-current",
            class: u(e.iconClass)
          }, null, 8, ["name", "size", "class"])) : v("", !0),
          e.icon ? v("", !0) : (r(), a("div", gl, I(d.value), 1))
        ], !0)
      ]),
      y.$slots.append || e.appendIcon ? (r(), a("span", ml, [
        P(y.$slots, "append", {}, () => [
          e.appendIcon ? (r(), _(K(Qe), {
            key: 0,
            name: e.appendIcon,
            type: "outline",
            size: K(je)[g.size],
            class: u(e.iconClass),
            stroke: "currentColor",
            color: "text-current"
          }, null, 8, ["name", "size", "class"])) : v("", !0)
        ], !0)
      ])) : v("", !0)
    ], 10, ul));
  }
}, yl = /* @__PURE__ */ fe(vl, [["__scopeId", "data-v-a9606ff7"]]), pl = {
  key: 0,
  class: "text-red-500 ml-0.5"
}, hl = ["aria-label"], bl = ["onClick"], xl = {
  key: 0,
  class: "absolute inset-0 rounded-full ring-2 ring-primary/30 ring-offset-2 ring-offset-transparent"
}, wl = {
  key: 0,
  class: "flex flex-col"
}, kl = {
  key: 1,
  class: "mt-2 text-sm text-red-500 flex items-center gap-1"
}, Sl = {
  key: 2,
  class: "mt-2 text-sm ui-text-secondary"
}, Cl = {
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
    const t = e, l = n, o = M(null), s = i(() => t.items.map((S) => typeof S != "object" || S === null ? {
      label: String(S),
      value: S,
      description: "",
      disabled: !1
    } : {
      label: S[t.itemLabel] || "",
      value: S[t.itemValue] ?? S,
      description: S[t.itemDescription] || "",
      disabled: S[t.itemDisabled] || !1
    })), p = (S) => t.modelValue === null || t.modelValue === void 0 ? !1 : typeof S == "object" && typeof t.modelValue == "object" ? JSON.stringify(S) === JSON.stringify(t.modelValue) : t.modelValue === S, g = (S) => {
      t.readonly || (l("update:modelValue", S), l("change", S));
    }, w = i(() => {
      const S = {
        xs: "w-3.5 h-3.5",
        sm: "w-4 h-4",
        md: "w-5 h-5",
        lg: "w-6 h-6",
        xl: "w-7 h-7"
      };
      return S[t.size] || S.md;
    }), z = i(() => {
      const S = {
        xs: "w-1.5 h-1.5",
        sm: "w-2 h-2",
        md: "w-2.5 h-2.5",
        lg: "w-3 h-3",
        xl: "w-3.5 h-3.5"
      };
      return S[t.size] || S.md;
    }), h = i(() => {
      const S = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg"
      };
      return S[t.size] || S.md;
    }), m = i(() => {
      const S = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg"
      };
      return S[t.size] || S.md;
    }), d = i(() => {
      const S = {
        xs: "text-xs",
        sm: "text-xs",
        md: "text-xs",
        lg: "text-sm",
        xl: "text-base"
      };
      return S[t.size] || S.md;
    }), y = i(() => {
      const S = {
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
      return S[t.color] || S.primary;
    }), c = (S, x) => {
      const $ = x || t.disabled;
      return t.error ? p(S) ? "border-red-500 text-red-500" : "border-red-500 hover:border-red-600" : $ ? p(S) ? "border-gray-400 text-gray-400 cursor-not-allowed" : "border-gray-300 bg-gray-100 dark:bg-gray-800 cursor-not-allowed" : p(S) ? y.value.selected : y.value.unselected;
    }, C = (S) => {
      if (t.error) return "bg-red-500";
      if (S || t.disabled) return "bg-gray-400";
      const x = {
        primary: "bg-primary",
        success: "bg-green-500",
        warning: "bg-yellow-500",
        danger: "bg-red-500",
        info: "bg-blue-500"
      };
      return x[t.color] || x.primary;
    };
    return (S, x) => (r(), a("div", {
      class: u(["relative", e.margin])
    }, [
      e.groupLabel ? (r(), a("label", {
        key: 0,
        class: u([
          "block mb-2 font-medium ui-text-primary",
          m.value
        ])
      }, [
        ve(I(e.groupLabel) + " ", 1),
        e.required ? (r(), a("span", pl, "*")) : v("", !0)
      ], 2)) : v("", !0),
      f("div", {
        class: u([
          "flex",
          e.inline ? "flex-row flex-wrap gap-x-6 gap-y-2" : "flex-col gap-2"
        ]),
        role: "radiogroup",
        "aria-label": e.groupLabel
      }, [
        (r(!0), a(ie, null, me(s.value, ($, R) => (r(), a("label", {
          key: $.value,
          class: u([
            "inline-flex items-start gap-3 cursor-pointer select-none group",
            $.disabled || e.disabled ? "opacity-50 cursor-not-allowed" : "",
            e.labelPosition === "left" ? "flex-row-reverse" : ""
          ]),
          onClick: ne((A) => !$.disabled && !e.disabled && g($.value), ["prevent"])
        }, [
          f("div", {
            class: u([
              "relative flex-shrink-0 flex items-center justify-center rounded-full border-2 transition-all duration-200",
              w.value,
              c($.value, $.disabled)
            ])
          }, [
            W(we, { name: "scale" }, {
              default: le(() => [
                p($.value) ? (r(), a("div", {
                  key: 0,
                  class: u([
                    "rounded-full bg-current transition-all duration-200",
                    z.value,
                    C($.disabled)
                  ])
                }, null, 2)) : v("", !0)
              ]),
              _: 2
            }, 1024),
            o.value === $.value ? (r(), a("div", xl)) : v("", !0)
          ], 2),
          $.label || $.description ? (r(), a("div", wl, [
            $.label ? (r(), a("span", {
              key: 0,
              class: u([
                "ui-text-primary leading-tight transition-colors",
                h.value,
                !$.disabled && !e.disabled ? "group-hover:text-primary" : ""
              ])
            }, I($.label), 3)) : v("", !0),
            $.description ? (r(), a("span", {
              key: 1,
              class: u([
                "ui-text-secondary mt-0.5",
                d.value
              ])
            }, I($.description), 3)) : v("", !0)
          ])) : v("", !0)
        ], 10, bl))), 128))
      ], 10, hl),
      e.error ? (r(), a("p", kl, [
        x[0] || (x[0] = f("svg", {
          class: "w-4 h-4",
          fill: "none",
          stroke: "currentColor",
          viewBox: "0 0 24 24"
        }, [
          f("path", {
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "stroke-width": "2",
            d: "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          })
        ], -1)),
        ve(" " + I(typeof e.error == "string" ? e.error : "Please select an option"), 1)
      ])) : v("", !0),
      e.hint && !e.error ? (r(), a("p", Sl, I(e.hint), 1)) : v("", !0)
    ], 2));
  }
}, $l = /* @__PURE__ */ fe(Cl, [["__scopeId", "data-v-5aa3c31e"]]), zl = ["aria-label"], Bl = {
  key: 0,
  class: "text-red-500 ml-0.5"
}, Il = {
  key: 1,
  class: "mt-2 text-sm text-red-500 flex items-center gap-1"
}, Vl = {
  key: 2,
  class: "mt-2 text-sm ui-text-secondary"
}, Tl = {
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
    Ze("radioGroup", {
      modelValue: rt(t, "modelValue"),
      disabled: rt(t, "disabled"),
      size: rt(t, "size"),
      color: rt(t, "color"),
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
    return (s, p) => (r(), a("div", {
      class: u(["relative", e.margin]),
      role: "radiogroup",
      "aria-label": e.label
    }, [
      e.label ? (r(), a("label", {
        key: 0,
        class: u([
          "block mb-2 font-medium ui-text-primary",
          o.value
        ])
      }, [
        ve(I(e.label) + " ", 1),
        e.required ? (r(), a("span", Bl, "*")) : v("", !0)
      ], 2)) : v("", !0),
      f("div", {
        class: u([
          "flex",
          e.inline ? "flex-row flex-wrap gap-x-6 gap-y-2" : "flex-col gap-2"
        ])
      }, [
        P(s.$slots, "default")
      ], 2),
      e.error ? (r(), a("p", Il, [
        p[0] || (p[0] = f("svg", {
          class: "w-4 h-4",
          fill: "none",
          stroke: "currentColor",
          viewBox: "0 0 24 24"
        }, [
          f("path", {
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "stroke-width": "2",
            d: "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          })
        ], -1)),
        ve(" " + I(typeof e.error == "string" ? e.error : "Please select an option"), 1)
      ])) : v("", !0),
      e.hint && !e.error ? (r(), a("p", Vl, I(e.hint), 1)) : v("", !0)
    ], 10, zl));
  }
}, Ml = {
  key: 0,
  class: "flex flex-col"
}, Ll = {
  key: 0,
  class: "text-red-500 ml-0.5"
}, Al = {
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
    const t = e, l = ye("radioGroup", null), o = n, s = i(() => l ? l.modelValue.value === t.value : !1), p = () => {
      l && l.select(t.value), o("update:modelValue", t.value), o("change", t.value);
    }, g = i(() => {
      const c = {
        xs: "w-3.5 h-3.5",
        sm: "w-4 h-4",
        md: "w-5 h-5",
        lg: "w-6 h-6",
        xl: "w-7 h-7"
      };
      return c[t.size] || c.md;
    }), w = i(() => {
      const c = {
        xs: "w-1.5 h-1.5",
        sm: "w-2 h-2",
        md: "w-2.5 h-2.5",
        lg: "w-3 h-3",
        xl: "w-3.5 h-3.5"
      };
      return c[t.size] || c.md;
    }), z = i(() => {
      const c = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg"
      };
      return c[t.size] || c.md;
    }), h = i(() => {
      const c = {
        xs: "text-xs",
        sm: "text-xs",
        md: "text-xs",
        lg: "text-sm",
        xl: "text-base"
      };
      return c[t.size] || c.md;
    }), m = i(() => {
      const c = {
        primary: { selected: "border-primary", unselected: "border-color-3 hover:border-primary" },
        success: { selected: "border-green-500", unselected: "border-color-3 hover:border-green-500" },
        warning: { selected: "border-yellow-500", unselected: "border-color-3 hover:border-yellow-500" },
        danger: { selected: "border-red-500", unselected: "border-color-3 hover:border-red-500" },
        info: { selected: "border-blue-500", unselected: "border-color-3 hover:border-blue-500" }
      };
      return c[t.color] || c.primary;
    }), d = i(() => {
      const c = {
        primary: "bg-primary",
        success: "bg-green-500",
        warning: "bg-yellow-500",
        danger: "bg-red-500",
        info: "bg-blue-500"
      };
      return c[t.color] || c.primary;
    }), y = i(() => t.disabled ? s.value ? "border-gray-400 cursor-not-allowed" : "border-gray-300 bg-gray-100 dark:bg-gray-800 cursor-not-allowed" : s.value ? m.value.selected : m.value.unselected);
    return (c, C) => (r(), a("label", {
      class: u([
        "inline-flex items-start gap-3 cursor-pointer select-none group",
        e.disabled ? "opacity-50 cursor-not-allowed" : "",
        e.labelPosition === "left" ? "flex-row-reverse" : "",
        e.margin
      ]),
      onClick: C[0] || (C[0] = ne((S) => !e.disabled && p(), ["prevent"]))
    }, [
      f("div", {
        class: u([
          "relative flex-shrink-0 flex items-center justify-center rounded-full border-2 transition-all duration-200",
          g.value,
          y.value
        ])
      }, [
        W(we, { name: "scale" }, {
          default: le(() => [
            s.value ? (r(), a("div", {
              key: 0,
              class: u([
                "rounded-full transition-all duration-200",
                w.value,
                d.value
              ])
            }, null, 2)) : v("", !0)
          ]),
          _: 1
        })
      ], 2),
      e.label || e.description || c.$slots.default ? (r(), a("div", Ml, [
        e.label || c.$slots.default ? (r(), a("span", {
          key: 0,
          class: u([
            "ui-text-primary leading-tight transition-colors",
            z.value,
            e.disabled ? "" : "group-hover:text-primary"
          ])
        }, [
          P(c.$slots, "default", {}, () => [
            ve(I(e.label), 1)
          ], !0),
          e.required ? (r(), a("span", Ll, "*")) : v("", !0)
        ], 2)) : v("", !0),
        e.description ? (r(), a("span", {
          key: 1,
          class: u([
            "ui-text-secondary mt-0.5",
            h.value
          ])
        }, I(e.description), 3)) : v("", !0)
      ])) : v("", !0)
    ], 2));
  }
}, Pl = /* @__PURE__ */ fe(Al, [["__scopeId", "data-v-d7324604"]]), Dl = {
  key: 0,
  class: "flex items-center justify-between w-full h-full px-1"
}, Ol = {
  key: 0,
  class: "flex flex-col"
}, El = {
  key: 0,
  class: "text-red-500 ml-0.5"
}, jl = {
  key: 0,
  class: "mt-1.5 text-sm text-red-500 flex items-center gap-1"
}, Nl = {
  key: 1,
  class: "mt-1.5 text-sm ui-text-secondary"
}, Rl = {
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
      const S = o.value ? t.falseValue : t.trueValue;
      l("update:modelValue", S), l("change", S);
    }, p = i(() => {
      if (t.inset) {
        const x = {
          xs: "w-8 h-4",
          sm: "w-10 h-5",
          md: "w-12 h-6",
          lg: "w-14 h-7",
          xl: "w-16 h-8"
        };
        return x[t.size] || x.md;
      }
      const S = {
        xs: "w-7 h-4",
        sm: "w-9 h-5",
        md: "w-11 h-6",
        lg: "w-13 h-7",
        xl: "w-15 h-8"
      };
      return S[t.size] || S.md;
    }), g = i(() => {
      const S = {
        xs: "w-3 h-3",
        sm: "w-4 h-4",
        md: "w-5 h-5",
        lg: "w-6 h-6",
        xl: "w-7 h-7"
      };
      return S[t.size] || S.md;
    }), w = i(() => {
      const S = {
        xs: o.value ? "translate-x-3.5" : "translate-x-0.5",
        sm: o.value ? "translate-x-4.5" : "translate-x-0.5",
        md: o.value ? "translate-x-5.5" : "translate-x-0.5",
        lg: o.value ? "translate-x-6.5" : "translate-x-0.5",
        xl: o.value ? "translate-x-7.5" : "translate-x-0.5"
      }, x = {
        xs: "top-0.5",
        sm: "top-0.5",
        md: "top-0.5",
        lg: "top-0.5",
        xl: "top-0.5"
      };
      return `${S[t.size] || S.md} ${x[t.size] || x.md}`;
    }), z = i(() => {
      const S = {
        xs: "w-2 h-2",
        sm: "w-2.5 h-2.5",
        md: "w-3 h-3",
        lg: "w-3.5 h-3.5",
        xl: "w-4 h-4"
      };
      return S[t.size] || S.md;
    }), h = i(() => {
      const S = {
        xs: "w-2 h-2",
        sm: "w-2.5 h-2.5",
        md: "w-3 h-3",
        lg: "w-3.5 h-3.5",
        xl: "w-4 h-4"
      };
      return S[t.size] || S.md;
    }), m = i(() => {
      const S = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg"
      };
      return S[t.size] || S.md;
    }), d = i(() => {
      const S = {
        xs: "text-xs",
        sm: "text-xs",
        md: "text-xs",
        lg: "text-sm",
        xl: "text-base"
      };
      return S[t.size] || S.md;
    }), y = i(() => {
      const S = {
        primary: "bg-primary",
        success: "bg-green-500",
        warning: "bg-yellow-500",
        danger: "bg-red-500",
        info: "bg-blue-500"
      };
      return S[t.color] || S.primary;
    }), c = i(() => {
      const S = {
        primary: "text-primary",
        success: "text-green-500",
        warning: "text-yellow-500",
        danger: "text-red-500",
        info: "text-blue-500"
      };
      return S[t.color] || S.primary;
    }), C = i(() => t.error ? o.value ? "bg-red-500" : "bg-red-200 dark:bg-red-900/30" : t.disabled || t.loading ? o.value ? "bg-gray-400 dark:bg-gray-600" : "bg-gray-200 dark:bg-gray-700" : o.value ? y.value : "bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600");
    return (S, x) => (r(), a("div", {
      class: u(["relative", e.margin])
    }, [
      f("label", {
        class: u([
          "inline-flex items-center gap-3 cursor-pointer select-none group",
          e.disabled || e.loading ? "opacity-50 cursor-not-allowed" : "",
          e.labelPosition === "left" ? "flex-row-reverse" : "",
          e.reverse ? "justify-between w-full" : ""
        ]),
        onClick: ne(s, ["prevent"])
      }, [
        f("div", {
          class: u([
            "relative inline-flex flex-shrink-0 transition-colors duration-200 ease-in-out rounded-full",
            p.value,
            C.value,
            !e.disabled && !e.loading ? "cursor-pointer" : "cursor-not-allowed"
          ])
        }, [
          f("span", {
            class: u([
              "absolute inline-flex items-center justify-center bg-white rounded-full shadow-md transition-all duration-200 ease-in-out",
              g.value,
              w.value
            ])
          }, [
            e.loading ? (r(), a("svg", {
              key: 0,
              class: u(["animate-spin text-gray-400", z.value]),
              xmlns: "http://www.w3.org/2000/svg",
              fill: "none",
              viewBox: "0 0 24 24"
            }, [...x[0] || (x[0] = [
              f("circle", {
                class: "opacity-25",
                cx: "12",
                cy: "12",
                r: "10",
                stroke: "currentColor",
                "stroke-width": "4"
              }, null, -1),
              f("path", {
                class: "opacity-75",
                fill: "currentColor",
                d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              }, null, -1)
            ])], 2)) : v("", !0),
            W(we, { name: "fade" }, {
              default: le(() => [
                o.value && !e.loading && e.showIcons ? (r(), a("svg", {
                  key: 0,
                  class: u([z.value, c.value]),
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24"
                }, [...x[1] || (x[1] = [
                  f("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "3",
                    d: "M5 13l4 4L19 7"
                  }, null, -1)
                ])], 2)) : v("", !0)
              ]),
              _: 1
            }),
            W(we, { name: "fade" }, {
              default: le(() => [
                !o.value && !e.loading && e.showIcons ? (r(), a("svg", {
                  key: 0,
                  class: u([z.value, "text-gray-400"]),
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24"
                }, [...x[2] || (x[2] = [
                  f("path", {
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
          e.inset ? (r(), a("span", Dl, [
            f("span", {
              class: u(["transition-opacity duration-200", o.value ? "opacity-100" : "opacity-0"])
            }, [
              (r(), a("svg", {
                class: u([h.value, "text-white"]),
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [...x[3] || (x[3] = [
                f("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "3",
                  d: "M5 13l4 4L19 7"
                }, null, -1)
              ])], 2))
            ], 2),
            f("span", {
              class: u(["transition-opacity duration-200", o.value ? "opacity-0" : "opacity-100"])
            }, [
              (r(), a("svg", {
                class: u([h.value, "text-gray-400"]),
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [...x[4] || (x[4] = [
                f("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "3",
                  d: "M6 18L18 6M6 6l12 12"
                }, null, -1)
              ])], 2))
            ], 2)
          ])) : v("", !0)
        ], 2),
        e.label || e.description || S.$slots.default ? (r(), a("div", Ol, [
          e.label || S.$slots.default ? (r(), a("span", {
            key: 0,
            class: u([
              "ui-text-primary leading-tight transition-colors",
              m.value,
              !e.disabled && !e.loading ? "group-hover:text-primary" : ""
            ])
          }, [
            P(S.$slots, "default", {}, () => [
              ve(I(e.label), 1)
            ], !0),
            e.required ? (r(), a("span", El, "*")) : v("", !0)
          ], 2)) : v("", !0),
          e.description ? (r(), a("span", {
            key: 1,
            class: u([
              "ui-text-secondary mt-0.5",
              d.value
            ])
          }, I(e.description), 3)) : v("", !0)
        ])) : v("", !0)
      ], 2),
      e.error ? (r(), a("p", jl, [
        x[5] || (x[5] = f("svg", {
          class: "w-4 h-4 flex-shrink-0",
          fill: "none",
          stroke: "currentColor",
          viewBox: "0 0 24 24"
        }, [
          f("path", {
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "stroke-width": "2",
            d: "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          })
        ], -1)),
        ve(" " + I(typeof e.error == "string" ? e.error : ""), 1)
      ])) : v("", !0),
      e.hint && !e.error ? (r(), a("p", Nl, I(e.hint), 1)) : v("", !0)
    ], 2));
  }
}, Ul = /* @__PURE__ */ fe(Rl, [["__scopeId", "data-v-cc32aa31"]]), Hl = ["src", "alt"], Fl = { key: 0 }, ql = {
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
    const t = e, l = n, o = M(!1), s = i(() => {
      const $ = {
        xs: "w-6 h-6 text-xs",
        sm: "w-8 h-8 text-sm",
        md: "w-10 h-10 text-base",
        lg: "w-12 h-12 text-lg",
        xl: "w-16 h-16 text-xl",
        "2xl": "w-20 h-20 text-2xl"
      };
      return $[t.size] || $.md;
    }), p = i(() => {
      const $ = {
        xs: "text-[10px]",
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg",
        "2xl": "text-xl"
      };
      return $[t.size] || $.md;
    }), g = {
      xs: 14,
      sm: 16,
      md: 20,
      lg: 24,
      xl: 30,
      "2xl": 36
    }, w = i(() => {
      const $ = {
        default: "bg-color-3 text-ui-text-color",
        primary: "bg-primary text-white",
        secondary: "bg-secondary text-white",
        success: "bg-success text-white",
        error: "bg-error text-white",
        warning: "bg-warning text-white",
        info: "bg-info text-white",
        gradient: "bg-gradient-to-br from-primary to-secondary text-white"
      };
      return $[t.variant] || $.default;
    }), z = i(() => {
      const $ = {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        full: "rounded-full",
        square: "rounded-none"
      };
      return $[t.rounded] || $.full;
    }), h = i(() => {
      if (!t.bordered) return "";
      const $ = {
        primary: "ring-primary",
        secondary: "ring-secondary",
        success: "ring-success",
        error: "ring-error",
        warning: "ring-warning",
        info: "ring-info",
        default: "ring-color-4"
      };
      return $[t.borderColor] || $.primary;
    }), m = i(() => {
      const $ = {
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
      return $[t.size] || $.md;
    }), d = i(() => {
      const $ = {
        "top-left": "-top-0.5 -left-0.5",
        "top-right": "-top-0.5 -right-0.5",
        "bottom-left": "-bottom-0.5 -left-0.5",
        "bottom-right": "-bottom-0.5 -right-0.5"
      };
      return $[t.dotPosition] || $["bottom-right"];
    }), y = i(() => {
      const $ = {
        success: "bg-success",
        error: "bg-error",
        warning: "bg-warning",
        info: "bg-info",
        primary: "bg-primary",
        secondary: "bg-secondary"
      };
      return $[t.dotColor] || $.success;
    }), c = i(() => ({
      border: "2px solid var(--bg-color)"
    })), C = i(() => {
      if (t.initials) return t.initials.slice(0, 2);
      if (t.name) {
        const $ = t.name.trim().split(" ");
        return $.length >= 2 ? ($[0][0] + $[$.length - 1][0]).toUpperCase() : $[0].slice(0, 2).toUpperCase();
      }
      return "";
    }), S = ($) => {
      o.value = !0, l("image-error", $);
    }, x = ($) => {
      t.clickable && l("click", $);
    };
    return ($, R) => {
      const A = be("Icon");
      return r(), a("div", {
        class: u([
          "inline-flex items-center justify-center flex-shrink-0 relative",
          "font-medium select-none overflow-hidden",
          s.value,
          w.value,
          z.value,
          e.bordered && "ring-2 ring-offset-2",
          h.value,
          e.clickable && "cursor-pointer hover:opacity-80 transition-opacity",
          e.containerClass
        ]),
        style: se(e.containerStyle),
        onClick: x
      }, [
        e.src && !o.value ? (r(), a("img", {
          key: 0,
          src: e.src,
          alt: e.alt,
          class: u(["w-full h-full object-cover", e.imageClass]),
          onError: S
        }, null, 42, Hl)) : e.icon ? (r(), _(A, {
          key: 1,
          name: e.icon,
          size: g[t.size],
          color: "text-current"
        }, null, 8, ["name", "size"])) : e.initials || e.name ? (r(), a("span", {
          key: 2,
          class: u(["uppercase font-semibold", p.value])
        }, I(C.value), 3)) : (r(), _(A, {
          key: 3,
          name: "user",
          size: g[t.size],
          color: "text-current"
        }, null, 8, ["size"])),
        e.dot || e.badge ? (r(), a("span", {
          key: 4,
          class: u([
            "absolute rounded-full",
            d.value,
            m.value,
            y.value,
            e.badge && "flex items-center justify-center text-xs font-bold text-white"
          ]),
          style: se(c.value)
        }, [
          e.badge ? (r(), a("span", Fl, I(e.badge), 1)) : v("", !0)
        ], 6)) : v("", !0),
        P($.$slots, "default", {}, void 0, !0)
      ], 6);
    };
  }
}, Dt = /* @__PURE__ */ fe(ql, [["__scopeId", "data-v-a1aef5d2"]]), Wl = ["dir"], Kl = {
  key: 0,
  class: "relative"
}, Gl = ["onClick"], Yl = {
  key: 0,
  class: "mr-2"
}, Xl = {
  class: "md:hidden vts-border-sm",
  style: { backgroundColor: "var(--vts-color-surfaceElevated)", borderColor: "var(--vts-color-divider)" }
}, Jl = { class: "vts-px-2 vts-pt-2 vts-pb-3 vts-space-y-1" }, Ql = {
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
    rtl: { type: Boolean, default: Oe.value },
    dense: Boolean,
    collapseOnScroll: Boolean
  },
  setup(e) {
    const n = e, t = ye("layout", null), l = M(null), o = M(0);
    function s() {
      l.value && (o.value = l.value.getBoundingClientRect().height, t && t.register("appBar", n.id, {
        height: o.value,
        dense: n.dense
      }));
    }
    Le(() => {
      s();
      const V = new ResizeObserver(s);
      l.value && V.observe(l.value), n.collapseOnScroll && window.addEventListener("scroll", w, { passive: !0 }), Te(() => {
        V.disconnect(), n.collapseOnScroll && window.removeEventListener("scroll", w), t && t.unregister("appBar", n.id);
      });
    });
    let p = 0;
    const g = M("");
    function w() {
      const V = window.scrollY, X = V - p;
      p = V, V > 0 && X > 0 ? g.value = "-translate-y-12 opacity-95" : g.value = "";
    }
    const z = i(() => n.rtl ? ["actions", "nav", "prepend"] : ["prepend", "nav", "actions"]), h = i(() => n.rtl ? "flex-row-reverse" : "flex-row"), m = i(() => n.rtl ? "mr-2" : ""), d = i(() => n.rtl ? "mr-2" : "ml-2"), y = i(() => {
      const V = n.titleAlign;
      return n.rtl ? {
        center: "justify-center text-center w-full",
        left: "justify-end text-right w-full",
        right: ""
      }[V] : {
        center: "justify-center text-center w-full",
        right: "justify-end text-right w-full",
        left: ""
      }[V];
    }), c = i(
      () => n.rtl ? "hidden md:flex md:mr-6 md:space-x-4 items-center" : "hidden md:flex md:ml-6 md:space-x-4 items-center"
    ), C = i(() => n.rtl ? "space-x-2 space-x-reverse" : "space-x-2"), S = i(() => n.rtl ? "left-0" : "right-0"), x = M(!1), $ = () => x.value = !x.value, R = i(() => n.shadow ? n.shadow : n.elevation ? `shadow-${n.elevation}` : ""), A = i(() => typeof n.zIndex == "string" && n.zIndex.startsWith("z-") ? n.zIndex : "z-30"), T = i(() => typeof n.zIndex == "number" ? { zIndex: n.zIndex } : void 0), G = i(() => n.dense ? "py-1" : ""), J = M(!1);
    return (V, X) => {
      const re = be("Icon");
      return r(), a("header", {
        ref_key: "el",
        ref: l,
        "data-component": "appbar",
        dir: e.rtl ? "rtl" : "ltr",
        class: u([
          "w-full flex flex-col transition-transform duration-300 bg-color-1",
          A.value,
          e.fixed ? "fixed top-0 left-0" : e.floating ? "absolute top-0 left-1/2 -translate-x-1/2 rounded-xl shadow-lg" : "relative",
          R.value,
          e.hidden ? "hidden" : "",
          e.color,
          e.bd,
          e.p,
          e.m,
          e.customClass,
          G.value,
          g.value
        ]),
        style: se([e.customStyle, T.value])
      }, [
        f("div", {
          class: u(["w-full flex items-center justify-between", h.value, e.dense ? "h-12" : "h-16"])
        }, [
          (r(!0), a(ie, null, me(z.value, (N) => (r(), a(ie, { key: N }, [
            N === "prepend" ? (r(), a("div", {
              key: 0,
              class: u(["flex items-center", m.value])
            }, [
              P(V.$slots, "prepend"),
              e.drawer || e.menu ? (r(), a("button", {
                key: 0,
                onClick: X[0] || (X[0] = (U) => V.$emit("toggle-drawer")),
                class: "inline-flex items-center justify-center .vts-pa-2 rounded-md"
              }, [
                P(V.$slots, "drawer-icon", {}, () => [
                  W(re, {
                    name: "bars-3",
                    size: "24",
                    color: "text-gray-600"
                  })
                ])
              ])) : v("", !0),
              f("div", {
                class: u(["flex-shrink-0 flex items-center", d.value, y.value])
              }, [
                P(V.$slots, "title", {}, () => [
                  f("span", {
                    class: u(["font-semibold", e.titleClass])
                  }, I(e.title), 3)
                ])
              ], 2)
            ], 2)) : v("", !0),
            N === "nav" ? (r(), a("nav", {
              key: 1,
              class: u(c.value)
            }, [
              P(V.$slots, "nav")
            ], 2)) : v("", !0),
            N === "actions" ? (r(), a("div", {
              key: 2,
              class: u(["flex items-center", C.value])
            }, [
              P(V.$slots, "actions"),
              e.overflowActions.length ? (r(), a("div", Kl, [
                f("button", {
                  onClick: $,
                  class: "p-2 rounded-md hover:bg-black/5 dark:hover:bg-white/10"
                }, [
                  W(re, {
                    name: "ellipsis-vertical",
                    size: "20"
                  })
                ]),
                x.value ? (r(), a("div", {
                  key: 0,
                  class: u(["absolute vts-mt-2 w-40 rounded shadow-lg z-50 bg-color-1", S.value])
                }, [
                  f("ul", null, [
                    (r(!0), a(ie, null, me(e.overflowActions, (U, ee) => (r(), a("li", { key: ee }, [
                      f("button", {
                        onClick: U.onClick,
                        class: "w-full flex gap-2 text-left px-4 py-2 hover:bg-color-2"
                      }, [
                        U.icon ? (r(), a("span", Yl, [
                          W(re, {
                            name: U.icon
                          }, null, 8, ["name"])
                        ])) : v("", !0),
                        ve(" " + I(U.label), 1)
                      ], 8, Gl)
                    ]))), 128))
                  ])
                ], 2)) : v("", !0)
              ])) : v("", !0),
              P(V.$slots, "append")
            ], 2)) : v("", !0)
          ], 64))), 128))
        ], 2),
        Me(f("div", Xl, [
          f("div", Jl, [
            P(V.$slots, "mobile-nav")
          ])
        ], 512), [
          [He, J.value]
        ])
      ], 14, Wl);
    };
  }
}, Zl = {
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
        const S = {
          xs: "w-[18px] h-[18px] text-[10px] p-0",
          sm: "w-[20px] h-[20px] text-[10px] p-0",
          md: "w-[24px] h-[24px] text-xs p-0",
          lg: "w-[28px] h-[28px] text-sm p-0",
          xl: "w-[32px] h-[32px] text-base p-0"
        };
        return S[t.size] || S.md;
      }
      const C = {
        xs: "px-1.5 py-0.5 text-[10px] gap-0.5",
        sm: "px-2 py-0.5 text-xs gap-1",
        md: "px-2.5 py-1 text-sm gap-1",
        lg: "px-3 py-1.5 text-base gap-1.5",
        xl: "px-4 py-2 text-lg gap-2"
      };
      return C[t.size] || C.md;
    }), s = i(() => {
      const C = {
        xs: 10,
        sm: 12,
        md: 14,
        lg: 16,
        xl: 20
      };
      return C[t.size] || C.md;
    }), p = i(() => {
      const C = {
        xs: "w-1 h-1",
        sm: "w-1.5 h-1.5",
        md: "w-2 h-2",
        lg: "w-2.5 h-2.5",
        xl: "w-3 h-3"
      };
      return C[t.size] || C.md;
    }), g = i(() => {
      const C = {
        xs: "w-3 h-3",
        sm: "w-3.5 h-3.5",
        md: "w-4 h-4",
        lg: "w-5 h-5",
        xl: "w-6 h-6"
      };
      return C[t.size] || C.md;
    }), w = i(() => {
      const C = {
        default: "bg-color-3 text-ui-text-color",
        primary: "bg-primary text-white",
        secondary: "bg-secondary text-white",
        success: "bg-success text-white",
        error: "bg-error text-white",
        warning: "bg-warning text-white",
        info: "bg-info text-white",
        outline: "bg-transparent text-ui-text-color border border-color"
      };
      return C[t.variant] || C.default;
    }), z = i(() => {
      const C = {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        full: "rounded-full",
        pill: "rounded-full"
      };
      return C[t.rounded] || C.md;
    }), h = i(() => {
      if (!t.bordered) return "";
      const C = {
        default: "ring-color-4",
        primary: "ring-primary",
        secondary: "ring-secondary",
        success: "ring-success",
        error: "ring-error",
        warning: "ring-warning",
        info: "ring-info",
        outline: "ring-color"
      };
      return C[t.variant] || C.default;
    }), m = i(() => t.dotColor && {
      primary: "bg-primary",
      secondary: "bg-secondary",
      success: "bg-success",
      error: "bg-error",
      warning: "bg-warning",
      info: "bg-info"
    }[t.dotColor] || "bg-current"), d = i(() => t.uppercase ? "uppercase" : ""), y = (C) => {
      t.clickable && l("click", C);
    }, c = (C) => {
      l("close", C);
    };
    return (C, S) => {
      const x = be("Icon");
      return r(), a("span", {
        class: u([
          "inline-flex items-center justify-center font-medium transition-all",
          o.value,
          w.value,
          z.value,
          e.bordered && "ring-1 ring-offset-1",
          h.value,
          e.clickable && "cursor-pointer hover:opacity-80",
          e.dot && "pl-1.5",
          e.containerClass
        ]),
        style: se(e.containerStyle),
        onClick: y
      }, [
        e.dot ? (r(), a("span", {
          key: 0,
          class: u([
            "rounded-full mr-1.5",
            p.value,
            m.value
          ])
        }, null, 2)) : v("", !0),
        e.icon && e.iconPosition === "left" ? (r(), _(x, {
          key: 1,
          name: e.icon,
          type: e.iconType,
          size: s.value,
          class: u(["flex-shrink-0", e.content && "mr-1"])
        }, null, 8, ["name", "type", "size", "class"])) : v("", !0),
        e.content || C.$slots.default ? (r(), a("span", {
          key: 2,
          class: u(d.value)
        }, [
          P(C.$slots, "default", {}, () => [
            ve(I(e.content), 1)
          ], !0)
        ], 2)) : v("", !0),
        e.icon && e.iconPosition === "right" ? (r(), _(x, {
          key: 3,
          name: e.icon,
          type: e.iconType,
          size: s.value,
          class: u(["flex-shrink-0", e.content && "ml-1"])
        }, null, 8, ["name", "type", "size", "class"])) : v("", !0),
        e.closeable ? (r(), a("button", {
          key: 4,
          type: "button",
          onClick: ne(c, ["stop"]),
          class: u([
            "ml-1 flex-shrink-0 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors",
            g.value
          ]),
          "aria-label": "Remove badge"
        }, [
          W(x, {
            name: "x-mark",
            type: e.iconType,
            size: s.value
          }, null, 8, ["type", "size"])
        ], 2)) : v("", !0)
      ], 6);
    };
  }
}, _l = /* @__PURE__ */ fe(Zl, [["__scopeId", "data-v-6732e204"]]), en = {
  key: 0,
  class: "flex-shrink-0"
}, tn = {
  key: 0,
  fill: "currentColor",
  viewBox: "0 0 20 20",
  class: "h-5 w-5"
}, ln = {
  key: 1,
  fill: "currentColor",
  viewBox: "0 0 20 20",
  class: "h-5 w-5"
}, nn = {
  key: 2,
  fill: "currentColor",
  viewBox: "0 0 20 20",
  class: "h-5 w-5"
}, rn = {
  key: 3,
  fill: "currentColor",
  viewBox: "0 0 20 20",
  class: "h-5 w-5"
}, an = { class: "flex-1 min-w-0" }, on = {
  key: 1,
  class: "flex items-center gap-2"
}, sn = {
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
    rounded: { type: String, default: () => $e("Banner", "rounded") },
    // none | sm | md | lg
    elevation: { type: Boolean, default: !0 },
    outlined: { type: Boolean, default: !1 },
    dense: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "close", "dismiss"],
  setup(e, { expose: n, emit: t }) {
    const l = e, o = t, s = M(l.modelValue), p = M(100);
    let g = null, w = null;
    pe(() => l.modelValue, (A) => {
      s.value = A, A && l.timeout && $();
    });
    const z = i(() => l.icon), h = i(() => {
      const A = [
        "w-full relative overflow-hidden",
        l.sticky ? "sticky z-50" : "relative"
      ];
      l.sticky && A.push(l.position === "bottom" ? "bottom-0" : "top-0");
      const T = {
        default: "bg-background border-border text-foreground",
        info: "bg-blue-50 border-blue-200 text-blue-900",
        success: "bg-green-50 border-green-200 text-green-900",
        warning: "bg-yellow-50 border-yellow-200 text-yellow-900",
        error: "bg-red-50 border-red-200 text-red-900"
      };
      return A.push(T[l.variant]), l.outlined ? A.push("border-t-4") : A.push("border-t"), l.elevation && A.push("shadow-md"), A.push(Ce[l.rounded]), A;
    }), m = i(() => [
      "flex items-start gap-3",
      l.dense ? "p-3" : "p-4"
    ]), d = i(() => [
      "font-semibold",
      l.dense ? "text-sm" : "text-base"
    ]), y = i(() => [
      l.dense ? "text-xs" : "text-sm",
      "mt-1"
    ]), c = i(() => [
      "flex-shrink-0 rounded-md p-1.5",
      "hover:bg-black/5 dark:hover:bg-white/10",
      "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
      "transition-colors"
    ]), C = i(() => [
      "absolute bottom-0 left-0 h-1 transition-all duration-100",
      {
        default: "bg-gray-400",
        info: "bg-blue-400",
        success: "bg-green-400",
        warning: "bg-yellow-400",
        error: "bg-red-400"
      }[l.variant]
    ]), S = i(() => ({
      width: `${p.value}%`
    })), x = () => {
      s.value = !1, o("update:modelValue", !1), o("close"), R();
    }, $ = () => {
      if (!l.timeout) return;
      R();
      const A = Date.now(), T = l.timeout;
      l.showProgress && (w = setInterval(() => {
        const G = Date.now() - A;
        p.value = Math.max(0, 100 - G / T * 100);
      }, 10)), g = setTimeout(() => {
        x(), o("dismiss");
      }, l.timeout);
    }, R = () => {
      g && (clearTimeout(g), g = null), w && (clearInterval(w), w = null), p.value = 100;
    };
    return Le(() => {
      s.value && l.timeout && $();
    }), Te(() => {
      R();
    }), n({ close: x }), (A, T) => (r(), _(we, {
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
          class: u(h.value),
          role: "alert"
        }, [
          f("div", {
            class: u(m.value)
          }, [
            A.$slots.prepend || z.value ? (r(), a("div", en, [
              P(A.$slots, "prepend", {}, () => [
                z.value === "info" ? (r(), a("svg", tn, [...T[0] || (T[0] = [
                  f("path", {
                    "fill-rule": "evenodd",
                    d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z",
                    "clip-rule": "evenodd"
                  }, null, -1)
                ])])) : z.value === "success" ? (r(), a("svg", ln, [...T[1] || (T[1] = [
                  f("path", {
                    "fill-rule": "evenodd",
                    d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z",
                    "clip-rule": "evenodd"
                  }, null, -1)
                ])])) : z.value === "warning" ? (r(), a("svg", nn, [...T[2] || (T[2] = [
                  f("path", {
                    "fill-rule": "evenodd",
                    d: "M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z",
                    "clip-rule": "evenodd"
                  }, null, -1)
                ])])) : z.value === "error" ? (r(), a("svg", rn, [...T[3] || (T[3] = [
                  f("path", {
                    "fill-rule": "evenodd",
                    d: "M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z",
                    "clip-rule": "evenodd"
                  }, null, -1)
                ])])) : v("", !0)
              ], !0)
            ])) : v("", !0),
            f("div", an, [
              e.title || A.$slots.title ? (r(), a("div", {
                key: 0,
                class: u(d.value)
              }, [
                P(A.$slots, "title", {}, () => [
                  ve(I(e.title), 1)
                ], !0)
              ], 2)) : v("", !0),
              e.message || A.$slots.default ? (r(), a("div", {
                key: 1,
                class: u(y.value)
              }, [
                P(A.$slots, "default", {}, () => [
                  ve(I(e.message), 1)
                ], !0)
              ], 2)) : v("", !0)
            ]),
            A.$slots.actions || e.closeable ? (r(), a("div", on, [
              P(A.$slots, "actions", {}, void 0, !0),
              e.closeable ? (r(), a("button", {
                key: 0,
                onClick: x,
                class: u(c.value),
                "aria-label": "Close banner"
              }, [...T[4] || (T[4] = [
                f("svg", {
                  class: "h-4 w-4",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24"
                }, [
                  f("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "2",
                    d: "M6 18L18 6M6 6l12 12"
                  })
                ], -1)
              ])], 2)) : v("", !0)
            ])) : v("", !0)
          ], 2),
          e.timeout && e.showProgress ? (r(), a("div", {
            key: 0,
            class: u(C.value),
            style: se(S.value)
          }, null, 6)) : v("", !0)
        ], 2)) : v("", !0)
      ]),
      _: 3
    }));
  }
}, un = /* @__PURE__ */ fe(sn, [["__scopeId", "data-v-3396a451"]]), dn = ["aria-label"], cn = {
  key: 0,
  class: "flex items-center"
}, fn = ["href"], gn = { key: 1 }, mn = ["href", "onClick"], vn = ["aria-current"], yn = { key: 1 }, pn = {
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
      const h = {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base"
      };
      return h[t.size] || h.md;
    }), s = i(() => {
      const h = {
        sm: "gap-1",
        md: "gap-2",
        lg: "gap-3"
      };
      return h[t.size] || h.md;
    }), p = i(() => {
      const h = {
        default: "text-ui-text-secondary hover:underline",
        muted: "text-ui-text-secondary/70 hover:text-ui-text-secondary hover:underline",
        bold: "text-ui-text-color font-medium hover:underline"
      };
      return h[t.variant] || h.default;
    }), g = i(() => {
      const h = {
        default: "text-ui-text-color font-medium",
        muted: "text-ui-text-secondary",
        bold: "text-ui-text-color font-semibold"
      };
      return h[t.variant] || h.default;
    }), w = i(() => "text-ui-text-secondary/50"), z = (h, m) => {
      h.disabled || (l("item-click", { item: h, index: m }), l("click", { item: h, index: m }));
    };
    return (h, m) => {
      const d = be("Icon");
      return r(), a("nav", {
        "aria-label": e.ariaLabel,
        class: u([
          "flex items-center",
          e.containerClass
        ]),
        style: se(e.containerStyle)
      }, [
        f("ol", {
          class: u([
            "flex items-center flex-wrap",
            o.value,
            s.value
          ])
        }, [
          e.showHome ? (r(), a("li", cn, [
            f("a", {
              href: e.homeHref,
              onClick: m[0] || (m[0] = ne((y) => z({ label: "Home", href: e.homeHref, icon: e.homeIcon }, 0), ["prevent"])),
              class: u([
                "inline-flex items-center transition-colors",
                p.value,
                "hover:text-primary"
              ])
            }, [
              W(d, {
                name: e.homeIcon,
                size: 16,
                color: "text-current"
              }, null, 8, ["name"])
            ], 10, fn),
            f("span", {
              class: u(["mx-2", w.value])
            }, [
              e.separatorIcon ? (r(), _(d, {
                key: 0,
                name: e.separatorIcon,
                size: 12,
                color: "text-current"
              }, null, 8, ["name"])) : (r(), a("span", gn, I(e.separator), 1))
            ], 2)
          ])) : v("", !0),
          (r(!0), a(ie, null, me(e.items, (y, c) => (r(), a("li", {
            key: c,
            class: "flex items-center"
          }, [
            P(h.$slots, "item", {
              item: y,
              index: c,
              isLast: c === e.items.length - 1
            }, () => [
              c !== e.items.length - 1 && !y.disabled ? (r(), a("a", {
                key: 0,
                href: y.href || "#",
                onClick: ne((C) => z(y, c), ["prevent"]),
                class: u([
                  "inline-flex items-center gap-2 transition-colors",
                  p.value,
                  "hover:text-primary",
                  y.class
                ])
              }, [
                y.icon ? (r(), _(d, {
                  key: 0,
                  name: y.icon,
                  size: 14,
                  color: "text-current"
                }, null, 8, ["name"])) : v("", !0),
                f("span", null, I(y.label), 1)
              ], 10, mn)) : (r(), a("span", {
                key: 1,
                class: u([
                  "inline-flex items-center gap-2",
                  g.value,
                  y.disabled && "opacity-50 cursor-not-allowed",
                  y.class
                ]),
                "aria-current": c === e.items.length - 1 ? "page" : void 0
              }, [
                y.icon ? (r(), _(d, {
                  key: 0,
                  name: y.icon,
                  size: 14,
                  color: "text-current"
                }, null, 8, ["name"])) : v("", !0),
                f("span", {
                  class: u(e.truncate && "truncate max-w-[200px]")
                }, I(y.label), 3)
              ], 10, vn))
            ], !0),
            c !== e.items.length - 1 ? (r(), a("span", {
              key: 0,
              class: u(["mx-2", w.value]),
              "aria-hidden": "true"
            }, [
              P(h.$slots, "separator", {}, () => [
                e.separatorIcon ? (r(), _(d, {
                  key: 0,
                  name: e.separatorIcon,
                  size: 12,
                  color: "text-current"
                }, null, 8, ["name"])) : (r(), a("span", yn, I(e.separator), 1))
              ], !0)
            ], 2)) : v("", !0)
          ]))), 128))
        ], 2)
      ], 14, dn);
    };
  }
}, hn = /* @__PURE__ */ fe(pn, [["__scopeId", "data-v-cf675483"]]), bn = ["dir"], xn = {
  key: 0,
  class: "rr"
}, wn = {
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
    rounded: { type: String, default: () => $e("Card", "rounded") },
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
    const { language: n } = ye("i18n", { language: M("en"), t: (w) => w, setLanguage: () => {
    } }), t = e, l = i(() => {
      let w = "";
      return t.dir == "rtl" || t.lang == "dv" ? w = "rtl" : t.dir == "ltr" || t.lang == "en" ? w = "ltr" : w = "", w;
    }), o = i(() => {
      let w = "";
      return t.lang != "" ? w = t.lang : t.dir == "rtl" ? w = "dv" : t.dir == "ltr" ? w = "en" : w = n.value, console.log("selectLanguage in Card222:", w), w === "dv" ? "dv" : "en";
    });
    Ze("parentDir", l.value), Ze("parentLang", o.value);
    const s = i(() => ({
      id: t.id,
      dir: l.value,
      lang: o.value
    })), p = i(() => o.value == "dv" ? "faruma" : ""), g = i(() => _e(t.labels, o.value, ""));
    return (w, z) => (r(), a("div", {
      dir: l.value !== "" ? l.value : "",
      class: u([p.value, e.margin, e.border, K(Ce)[e.rounded], e.shadow, e.cardClass, e.width, e.bg, "relative"])
    }, [
      w.$slots.header || e.title || e.labels && (e.labels.en.title !== "" || e.labels.dv.title !== "") ? (r(), a("div", xn, [
        P(w.$slots, "header", {}, () => [
          f("div", {
            class: u([e.headerClass, e.headerBg, e.headerPadding, K(_t)[e.rounded], e.headerBd, e.headerText, "overflow-hidden"])
          }, [
            f("h3", {
              class: u([e.titleClass, e.headerTextSize])
            }, I(g.value.title ? g.value.title : t.title), 3)
          ], 2)
        ])
      ])) : v("", !0),
      f("div", {
        class: u([e.bodyClass, e.padding, e.textColor, e.textSize])
      }, [
        P(w.$slots, "default", { attrs: s.value }, () => [
          ve(I(g.value.body ? g.value.body : ""), 1)
        ])
      ], 2),
      w.$slots.footer ? (r(), a("div", {
        key: 1,
        class: u([e.footerClass, e.footerBg, e.footerText, e.footerTextSize, e.footerBd, e.footerMargin, e.footerPadding, K(el)[e.rounded]])
      }, [
        P(w.$slots, "footer", {}, () => [
          ve(I(g.value.footer ? g.value.footer : ""), 1)
        ])
      ], 2)) : v("", !0)
    ], 10, bn));
  }
}, Ke = M(null);
function kn() {
  function e(l) {
    const o = typeof l == "string" ? { message: l } : l;
    return new Promise((s) => {
      Ke.value = { options: o, resolve: s };
    });
  }
  function n() {
    Ke.value?.resolve(!0), Ke.value = null;
  }
  function t() {
    Ke.value?.resolve(!1), Ke.value = null;
  }
  return { pending: Ke, confirm: e, accept: n, dismiss: t };
}
const Sn = { class: "px-3 pt-6 pb-2 flex flex-col items-center text-center gap-3" }, Cn = {
  key: 0,
  class: "text-base font-semibold leading-snug"
}, $n = { class: "text-sm ui-text-secondary leading-relaxed" }, zn = { class: "flex justify-end gap-2 px-3 py-4" }, Bn = /* @__PURE__ */ ze({
  __name: "ConfirmDialog",
  setup(e) {
    const { pending: n, accept: t, dismiss: l } = kn(), o = i(() => !!n.value), s = i(() => n.value?.options.variant ?? "danger"), p = i(() => ({
      danger: "trash",
      warning: "exclamation-triangle",
      info: "information-circle"
    })[s.value] ?? "trash"), g = i(() => ({
      danger: "text-red-500",
      warning: "text-yellow-500",
      info: "text-blue-500"
    })[s.value] ?? "text-red-500"), w = i(() => {
      const h = {
        danger: "bg-red-100 dark:bg-red-900/30",
        warning: "bg-yellow-100 dark:bg-yellow-900/30",
        info: "bg-blue-100 dark:bg-blue-900/30"
      };
      return h[s.value] ?? h.danger;
    }), z = i(() => ({ danger: "danger", warning: "warning", info: "primary" })[s.value] ?? "danger");
    return (h, m) => {
      const d = be("Icon"), y = be("Button"), c = be("Overlay");
      return r(), _(c, {
        "model-value": o.value,
        persistent: !1,
        width: "md:w-[420px] w-[90vw]",
        "z-index": "z-[200]",
        "onUpdate:modelValue": K(l)
      }, {
        footer: le(() => [
          f("div", zn, [
            W(y, {
              label: K(n)?.options.cancelLabel ?? "Cancel",
              variant: "outlined",
              color: "gray",
              "prepend-icon": "x-mark",
              size: "sm",
              onClick: K(l)
            }, null, 8, ["label", "onClick"]),
            W(y, {
              label: K(n)?.options.confirmLabel ?? "Confirm",
              color: z.value,
              "prepend-icon": "check",
              size: "sm",
              onClick: K(t)
            }, null, 8, ["label", "color", "onClick"])
          ])
        ]),
        default: le(() => [
          f("div", Sn, [
            f("div", {
              class: u(["flex items-center justify-center w-14 h-14 rounded-full flex-shrink-0", w.value])
            }, [
              W(d, {
                name: p.value,
                size: 28,
                color: g.value
              }, null, 8, ["name", "color"])
            ], 2),
            K(n)?.options.title ? (r(), a("h3", Cn, I(K(n).options.title), 1)) : v("", !0),
            f("p", $n, I(K(n)?.options.message), 1)
          ])
        ]),
        _: 1
      }, 8, ["model-value", "onUpdate:modelValue"]);
    };
  }
}), In = ["aria-orientation"], Vn = {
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
    const n = e, t = ot(), l = i(() => !!(n.text || t.default)), o = i(() => n.orientation === "vertical" ? "flex-col h-full" : "flex-row w-full"), s = i(() => {
      if (n.orientation === "vertical") {
        const m = {
          none: "",
          xs: "mx-1",
          sm: "mx-2",
          md: "mx-4",
          lg: "mx-6",
          xl: "mx-8"
        };
        return m[n.spacing] || m.md;
      } else {
        const m = {
          none: "",
          xs: "my-1",
          sm: "my-2",
          md: "my-4",
          lg: "my-6",
          xl: "my-8"
        };
        return m[n.spacing] || m.md;
      }
    }), p = i(() => `${n.inset ? n.orientation === "vertical" ? "my-4" : "mx-4" : ""}`), g = i(() => {
      if (n.orientation === "vertical") {
        const m = {
          thin: "w-px",
          medium: "w-0.5",
          thick: "w-1"
        };
        return m[n.thickness] || m.thin;
      } else {
        const m = {
          thin: "h-px",
          medium: "h-0.5",
          thick: "h-1"
        };
        return m[n.thickness] || m.thin;
      }
    }), w = i(() => {
      const m = {
        default: "bg-color-3 border-color-3",
        dashed: "border-color-3 border-dashed",
        dotted: "border-color-3 border-dotted",
        thick: "bg-color-3 border-color-3",
        gradient: "bg-gradient-to-r from-transparent via-color-3 to-transparent"
      }, d = m[n.variant] || m.default;
      if (n.variant === "dashed" || n.variant === "dotted") {
        const y = n.orientation === "vertical" ? "border-l" : "border-t";
        return `${d} ${y}`;
      }
      return d;
    }), z = i(() => n.color ? n.variant === "dashed" || n.variant === "dotted" ? { borderColor: n.color } : { backgroundColor: n.color } : {}), h = i(() => {
      const m = n.orientation === "vertical" ? "py-2" : "px-4", d = {
        xs: "text-xs",
        sm: "text-sm",
        base: "text-base",
        lg: "text-lg"
      };
      return `${m} ${d[n.textSize] || d.sm} text-ui-text-secondary font-medium`;
    });
    return (m, d) => (r(), a("div", {
      class: u([
        "flex items-center",
        o.value,
        s.value,
        e.containerClass
      ]),
      style: se(e.containerStyle),
      role: "separator",
      "aria-orientation": e.orientation
    }, [
      l.value && e.orientation === "horizontal" && e.position === "left" ? (r(), a("div", {
        key: 0,
        class: u(["flex-shrink-0", h.value])
      }, [
        P(m.$slots, "default", {}, () => [
          ve(I(e.text), 1)
        ], !0)
      ], 2)) : v("", !0),
      f("div", {
        class: u([
          "flex-grow",
          p.value,
          g.value,
          w.value,
          e.orientation === "vertical" && "h-full"
        ]),
        style: se(z.value)
      }, null, 6),
      l.value && e.orientation === "horizontal" && e.position === "center" ? (r(), a("div", {
        key: 1,
        class: u(["flex-shrink-0", h.value])
      }, [
        P(m.$slots, "default", {}, () => [
          ve(I(e.text), 1)
        ], !0)
      ], 2)) : v("", !0),
      l.value && e.orientation === "horizontal" ? (r(), a("div", {
        key: 2,
        class: u([
          "flex-grow",
          p.value,
          g.value,
          w.value
        ]),
        style: se(z.value)
      }, null, 6)) : v("", !0),
      l.value && e.orientation === "horizontal" && e.position === "right" ? (r(), a("div", {
        key: 3,
        class: u(["flex-shrink-0", h.value])
      }, [
        P(m.$slots, "default", {}, () => [
          ve(I(e.text), 1)
        ], !0)
      ], 2)) : v("", !0)
    ], 14, In));
  }
}, Tn = /* @__PURE__ */ fe(Vn, [["__scopeId", "data-v-3b94e81d"]]), Qe = /* @__PURE__ */ ze({
  inheritAttrs: !1,
  __name: "Icon",
  props: {
    name: {},
    type: { default: "solid" },
    size: { default: 24 },
    color: { default: "currentColor" }
  },
  setup(e) {
    const n = e, t = Ft(), l = (d) => d.replace(/-([a-z])/g, (y, c) => c.toUpperCase()).replace(/(?:^|_|\s|-)(\w)/g, (y, c) => c.toUpperCase()).replace(/Icon$/, "") + "Icon", o = i(() => l(n.name)), s = i(() => {
      const d = Number(n.size);
      return Number.isFinite(d) && d > 0 ? d : null;
    }), p = i(() => {
      if (n.type === "outline") return ["o24"];
      if (n.type === "micro") return ["s16", "s20", "s24"];
      if (n.type === "mini") return ["s20", "s24"];
      const d = s.value;
      if (d !== null) {
        if (d <= 16) return ["s16", "s20", "s24"];
        if (d <= 20) return ["s20", "s24"];
      }
      return ["s24"];
    });
    async function g(d) {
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
    const w = i(
      () => dt({
        loader: async () => {
          for (const d of p.value) {
            const y = (await g(d))[o.value];
            if (y) return y;
          }
          throw new Error(`Icon "${o.value}" not found in ${n.type} icons`);
        },
        loadingComponent: dt(
          async () => (await import("./index-CdjTVJ3l.js")).ArrowPathIcon
        ),
        errorComponent: dt(
          async () => (await import("./index-BeQxidt5.js")).ExclamationTriangleIcon
        ),
        delay: 200,
        timeout: 5e3
      })
    ), z = i(() => {
      if (n.type !== "outline") return null;
      const d = s.value;
      return d === null || d >= 20 ? null : +(1.25 * 24 / d).toFixed(3);
    }), h = (d) => d ? /(?:^|\s)(?:text-|fill-|stroke-|bg-|ring-|border-)/.test(d) : !1, m = i(() => {
      const d = /^\d+(\.\d+)?$/.test(String(n.size)) ? `${n.size}px` : String(n.size), c = ["hero-icon", h(n.color) ? n.color : "", t.class].filter(Boolean), C = typeof t.style == "object" && t.style ? t.style : {}, { class: S, style: x, ...$ } = t;
      return {
        ...$,
        class: c,
        style: {
          ...C,
          width: d,
          height: d,
          minWidth: d,
          maxWidth: d,
          minHeight: d,
          maxHeight: d,
          // Read by the .hero-icon > svg rule; overridable per instance.
          ...z.value !== null ? { "--hero-stroke": String(z.value) } : {},
          ...h(n.color) ? {} : { color: n.color }
        }
      };
    });
    return (d, y) => (r(), a("span", qt(Wt(m.value)), [
      (r(), _(Fe(w.value)))
    ], 16));
  }
}), Mn = ["aria-hidden"], Ln = ["aria-modal", "aria-labelledby"], An = { class: "min-w-0 flex-1" }, Pn = {
  key: 0,
  class: "mt-0.5 text-sm ui-text-secondary"
}, Dn = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])', On = /* @__PURE__ */ ze({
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
  setup(e, { emit: n }) {
    const t = e, l = n, o = i({
      get: () => t.modelValue,
      set: (A) => l("update:modelValue", A)
    }), s = M(t.modelValue), p = M(), g = M(!1), w = `ui-drawer-title-${Math.random().toString(36).slice(2, 9)}`;
    let z = null, h = "";
    const m = i(() => t.location === "left" || t.location === "right"), d = i(() => typeof t.size == "number" ? `${t.size}px` : t.size), y = i(
      () => m.value ? { width: `min(${d.value}, 100vw)` } : { height: `min(${d.value}, 100dvh)` }
    ), c = i(() => ({
      right: "inset-y-0 right-0",
      left: "inset-y-0 left-0",
      top: "inset-x-0 top-0",
      bottom: "inset-x-0 bottom-0 rounded-t-2xl"
    })[t.location]), C = i(() => ({
      right: "border-l border-color-3",
      left: "border-r border-color-3",
      top: "border-b border-color-3",
      bottom: "border-t border-color-3"
    })[t.location]);
    function S() {
      o.value = !1;
    }
    function x() {
      if (t.persistent) {
        g.value = !0, setTimeout(() => g.value = !1, 400);
        return;
      }
      S();
    }
    function $(A) {
      if (A.key === "Escape") {
        A.stopPropagation(), x();
        return;
      }
      if (A.key === "Tab" && p.value) {
        const T = Array.from(p.value.querySelectorAll(Dn)).filter((V) => V.offsetParent !== null);
        if (!T.length) {
          A.preventDefault();
          return;
        }
        const G = T[0], J = T[T.length - 1];
        A.shiftKey && document.activeElement === G ? (A.preventDefault(), J.focus()) : !A.shiftKey && document.activeElement === J && (A.preventDefault(), G.focus());
      }
    }
    function R(A) {
      !t.lockScroll || typeof document > "u" || (A ? (h = document.body.style.overflow, document.body.style.overflow = "hidden") : document.body.style.overflow = h);
    }
    return pe(
      () => t.modelValue,
      async (A) => {
        A ? (s.value = !0, z = document.activeElement, R(!0), l("open"), await Pe(), p.value?.focus()) : (R(!1), l("close"), z?.focus?.());
      },
      { immediate: !1 }
    ), t.modelValue && typeof document < "u" && R(!0), Te(() => {
      t.modelValue && R(!1);
    }), (A, T) => (r(), _(Ge, {
      to: "body",
      disabled: !e.teleport
    }, [
      s.value ? (r(), a("div", {
        key: 0,
        class: u(["fixed inset-0", [e.zIndex, !e.scrim && "pointer-events-none"]]),
        "aria-hidden": !o.value
      }, [
        W(we, {
          name: "ui-drawer-fade",
          appear: ""
        }, {
          default: le(() => [
            o.value && e.scrim ? (r(), a("div", {
              key: 0,
              class: "absolute inset-0 bg-black/30 backdrop-blur-[1px]",
              onClick: x
            })) : v("", !0)
          ]),
          _: 1
        }),
        W(we, {
          name: `ui-drawer-${e.location}`,
          appear: "",
          onAfterLeave: T[0] || (T[0] = (G) => s.value = !1)
        }, {
          default: le(() => [
            o.value ? (r(), a("aside", {
              key: 0,
              ref_key: "panel",
              ref: p,
              role: "dialog",
              "aria-modal": e.scrim ? "true" : void 0,
              "aria-labelledby": e.title ? w : void 0,
              tabindex: "-1",
              class: u(["pointer-events-auto absolute flex flex-col ui-bg-color ui-text-color shadow-2xl outline-none", [c.value, C.value, g.value && "animate-shake", e.panelClass]]),
              style: se(y.value),
              onKeydown: $
            }, [
              e.title || A.$slots.header || e.closebutton ? (r(), a("header", {
                key: 0,
                class: u(["flex shrink-0 items-center gap-3 border-b border-color-3 px-5 py-4", e.headerClass])
              }, [
                f("div", An, [
                  P(A.$slots, "header", {}, () => [
                    f("h2", {
                      id: w,
                      class: "truncate text-lg font-semibold"
                    }, I(e.title), 1),
                    e.subtitle ? (r(), a("p", Pn, I(e.subtitle), 1)) : v("", !0)
                  ], !0)
                ]),
                e.closebutton ? (r(), a("button", {
                  key: 0,
                  type: "button",
                  class: "-mr-1 grid h-8 w-8 shrink-0 place-items-center rounded-md ui-text-secondary transition-colors hover:bg-black/5 dark:hover:bg-white/10",
                  "aria-label": "Close",
                  onClick: S
                }, [
                  W(Qe, {
                    name: "x-mark",
                    type: "outline",
                    size: 20
                  })
                ])) : v("", !0)
              ], 2)) : v("", !0),
              f("div", {
                class: u(["min-h-0 flex-1 overflow-y-auto px-5 py-4", e.contentClass])
              }, [
                P(A.$slots, "default", { close: S }, void 0, !0)
              ], 2),
              A.$slots.footer ? (r(), a("footer", {
                key: 1,
                class: u(["flex shrink-0 items-center justify-end gap-2 border-t border-color-3 px-5 py-3", e.footerClass])
              }, [
                P(A.$slots, "footer", { close: S }, void 0, !0)
              ], 2)) : v("", !0)
            ], 46, Ln)) : v("", !0)
          ]),
          _: 3
        }, 8, ["name"])
      ], 10, Mn)) : v("", !0)
    ], 8, ["disabled"]));
  }
}), En = /* @__PURE__ */ fe(On, [["__scopeId", "data-v-98f2e68a"]]), jn = ["onClick"], Nn = {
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
    rounded: { type: String, default: () => $e("Dropdown", "rounded") },
    // none | sm | md | lg | xl
    dense: { type: Boolean, default: !1 },
    color: { type: String, default: () => $e("Dropdown", "color") },
    variant: { type: String, default: "contained" },
    // contained | outlined | text | tonal | plain
    size: { type: String, default: () => $e("Dropdown", "size") },
    // xs | sm | md | lg | xl
    icon: { type: String, default: "" }
  },
  emits: ["update:modelValue", "select", "opened", "closed"],
  setup(e, { expose: n, emit: t }) {
    const l = e, o = t, s = M(l.modelValue), p = M(null), g = M(null), w = M({}), z = i(() => {
      const T = Je[l.color] || Je.gray;
      return T[l.variant] || T.contained;
    }), h = i(() => [
      "inline-flex items-center justify-center font-medium transition-all cursor-pointer select-none",
      l.icon ? "" : ht[l.size],
      Ce[l.rounded],
      "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
      "disabled:pointer-events-none disabled:opacity-50",
      z.value,
      l.disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
    ]), m = i(() => [
      "fixed z-50 ui-bg-color",
      "border border-color shadow-lg",
      Ce[l.rounded],
      "p-1.5",
      "overflow-auto"
    ]), d = i(() => [
      "relative flex cursor-pointer select-none items-center",
      Ce[l.rounded],
      "px-2.5 py-1.5 text-sm outline-none transition-colors",
      "hover:bg-color-1 ui-text-color",
      "focus:bg-color-2",
      "data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
    ]);
    pe(() => l.modelValue, (T) => {
      s.value = T, T && Pe(() => x());
    });
    const y = () => {
      l.disabled || (s.value = !s.value, o("update:modelValue", s.value), s.value ? (o("opened"), Pe(() => x())) : o("closed"));
    }, c = () => {
      l.disabled || s.value || (s.value = !0, o("update:modelValue", !0), o("opened"), Pe(() => x()));
    }, C = () => {
      s.value && (s.value = !1, o("update:modelValue", !1), o("closed"));
    }, S = (T) => {
      o("select", T), l.closeOnContentClick && C();
    }, x = () => {
      if (!p.value || !g.value) return;
      const T = p.value.getBoundingClientRect(), G = g.value.getBoundingClientRect(), J = {
        width: window.innerWidth,
        height: window.innerHeight
      };
      let V = T.bottom + l.offsetY, X = T.left + l.offsetX;
      const re = V + G.height > J.height, N = X + G.width > J.width;
      re && (V = T.top - G.height - l.offsetY), l.align === "right" ? X = T.right - G.width + l.offsetX : l.align === "center" && (X = T.left + T.width / 2 - G.width / 2 + l.offsetX), N && (X = J.width - G.width - 8), X < 8 && (X = 8);
      const U = l.width === "auto" ? `${Math.max(T.width, parseInt(l.minWidth))}px` : typeof l.width == "number" ? `${l.width}px` : l.width;
      w.value = {
        position: "fixed",
        top: `${V}px`,
        left: `${X}px`,
        width: U,
        minWidth: `${l.minWidth}px`,
        maxHeight: `${l.maxHeight}px`,
        zIndex: 50 + l.elevation
      };
    }, $ = (T) => {
      p.value && !p.value.contains(T.target) && g.value && !g.value.contains(T.target) && C();
    }, R = () => {
      l.openOnHover && c();
    }, A = () => {
      l.openOnHover && C();
    };
    return Le(() => {
      document.addEventListener("click", $), window.addEventListener("scroll", x, !0), window.addEventListener("resize", x), l.openOnHover && p.value && (p.value.addEventListener("mouseenter", R), p.value.addEventListener("mouseleave", A));
    }), Te(() => {
      document.removeEventListener("click", $), window.removeEventListener("scroll", x, !0), window.removeEventListener("resize", x), l.openOnHover && p.value && (p.value.removeEventListener("mouseenter", R), p.value.removeEventListener("mouseleave", A));
    }), n({ open: c, close: C, toggle: y }), (T, G) => (r(), a(ie, null, [
      f("div", {
        ref_key: "triggerRef",
        ref: p,
        onClick: y,
        class: "inline-block"
      }, [
        P(T.$slots, "trigger", {}, () => [
          f("button", {
            class: u(h.value)
          }, [
            P(T.$slots, "label", {}, () => [
              ve(I(e.label), 1)
            ], !0),
            (r(), a("svg", {
              class: u(["ml-2 h-4 w-4 transition-transform", { "rotate-180": s.value }]),
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24"
            }, [...G[0] || (G[0] = [
              f("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "2",
                d: "M19 9l-7 7-7-7"
              }, null, -1)
            ])], 2))
          ], 2)
        ], !0)
      ], 512),
      (r(), _(Ge, { to: "body" }, [
        W(we, {
          "enter-active-class": "transition ease-out duration-100",
          "enter-from-class": "transform opacity-0 scale-95",
          "enter-to-class": "transform opacity-100 scale-100",
          "leave-active-class": "transition ease-in duration-75",
          "leave-from-class": "transform opacity-100 scale-100",
          "leave-to-class": "transform opacity-0 scale-95"
        }, {
          default: le(() => [
            s.value ? (r(), a("div", {
              key: 0,
              ref_key: "menuRef",
              ref: g,
              style: se(w.value),
              class: u(m.value)
            }, [
              P(T.$slots, "default", {}, () => [
                (r(!0), a(ie, null, me(e.items, (J, V) => (r(), a("div", {
                  key: V,
                  onClick: (X) => S(J),
                  class: u(d.value)
                }, I(J.label || J), 11, jn))), 128))
              ], !0)
            ], 6)) : v("", !0)
          ]),
          _: 3
        })
      ]))
    ], 64));
  }
}, Rn = /* @__PURE__ */ fe(Nn, [["__scopeId", "data-v-da7264aa"]]), Un = ["tabindex"], Hn = {
  key: 0,
  class: "mr-2"
}, Fn = { class: "flex-1" }, qn = {
  key: 1,
  class: "ml-2"
}, Wn = {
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
    const { language: t } = ye("i18n", { language: M("en"), t: (h) => h, setLanguage: () => {
    } }), l = {
      xs: "text-xs  px-2   py-1",
      sm: "text-xs  px-2.5 py-1.5",
      md: "text-sm  px-2.5 py-1.5",
      lg: "text-sm  px-3   py-2",
      xl: "text-base px-3  py-2.5"
    }, o = e, s = n, p = i(() => [
      "relative flex cursor-pointer select-none items-center gap-2",
      "outline-none transition-colors",
      Ce[o.rounded],
      l[o.size] ?? l.md,
      o.disabled ? "pointer-events-none opacity-50" : "hover:bg-color-1 ui-text-color focus:bg-color-2",
      o.active ? "bg-color-2 ui-text-color" : ""
    ]), g = () => {
      o.disabled || s("select");
    }, w = i(() => {
      let h = "";
      return o.lang != "" ? h = o.lang : o.dir == "rtl" ? h = "dv" : o.dir == "ltr" ? h = "en" : h = t.value, console.log("selectLanguage in Card222:", h), h === "dv" ? "dv" : "en";
    });
    i(() => w.value == "dv" ? "faruma" : "");
    const z = i(() => _e(o.label, w.value, o.label));
    return (h, m) => {
      const d = be("Icon");
      return r(), a("div", {
        onClick: g,
        class: u(p.value),
        role: "menuitem",
        tabindex: e.disabled ? -1 : 0
      }, [
        h.$slots.prepend || e.prependIcon ? (r(), a("span", Hn, [
          P(h.$slots, "prepend", {}, () => [
            e.prependIcon ? (r(), _(d, {
              key: 0,
              name: e.prependIcon,
              type: "outline",
              size: K(je)[o.size],
              color: "text-current"
            }, null, 8, ["name", "size"])) : v("", !0)
          ])
        ])) : v("", !0),
        f("span", Fn, [
          P(h.$slots, "default", {}, () => [
            ve(I(z.value), 1)
          ])
        ]),
        h.$slots.append || e.appendIcon ? (r(), a("span", qn, [
          P(h.$slots, "append", {}, () => [
            e.appendIcon ? (r(), _(d, {
              key: 0,
              name: e.appendIcon,
              type: "outline",
              size: K(je)[o.size],
              stroke: "currentColor",
              color: "text-current"
            }, null, 8, ["name", "size"])) : v("", !0)
          ])
        ])) : v("", !0)
      ], 10, Un);
    };
  }
}, Kn = ["onClick", "onKeydown", "aria-expanded", "aria-controls"], Gn = {
  key: 0,
  class: "flex-shrink-0 mr-3"
}, Yn = { class: "w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold" }, Xn = { class: "flex-1 min-w-0" }, Jn = { class: "font-semibold ui-text-color truncate" }, Qn = {
  key: 0,
  class: "text-sm ui-text-secondary truncate mt-1"
}, Zn = {
  key: 1,
  class: "flex-shrink-0 ml-4 flex items-center gap-2"
}, _n = {
  key: 1,
  class: "text-ui-text-secondary"
}, er = ["id"], tr = { class: "px-6 py-4 border-t border-color bg-color-2 text-ui-text-color" }, lr = {
  key: 0,
  class: "flex gap-2 mt-4 pt-4 border-t border-color"
}, nr = ["onClick"], rr = {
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
    rounded: { type: String, default: () => $e("Expansion", "rounded") }
  },
  emits: ["update:modelValue", "change", "action-click"],
  setup(e, { emit: n }) {
    const t = e, l = n;
    ot();
    const o = M(t.modelValue), s = i({
      get: () => t.exclusive ? o.value : t.modelValue,
      set: (m) => {
        o.value = m, l("update:modelValue", m);
      }
    });
    function p(m) {
      if (t.clickable) {
        if (t.exclusive)
          s.value = s.value === m ? -1 : m;
        else {
          const d = Array.isArray(s.value) ? [...s.value] : [], y = d.indexOf(m);
          y > -1 ? d.splice(y, 1) : d.push(m), s.value = d;
        }
        l("change", {
          index: m,
          item: t.items[m],
          active: s.value === m
        });
      }
    }
    function g(m, d, y) {
      l("action-click", {
        action: m.id || m.label,
        item: d,
        index: y
      }), m.callback && m.callback(d, y);
    }
    function w(m) {
      const d = {
        primary: "bg-primary text-white hover:bg-primary/90",
        secondary: "bg-color-3 text-ui-text-color hover:bg-color-4",
        outline: "border border-color text-ui-text-color hover:bg-color-1",
        ghost: "text-primary hover:bg-color-1",
        danger: "bg-error text-white hover:bg-error/90"
      };
      return d[m || "secondary"] || d.secondary;
    }
    function z(m) {
      m.style.height = "0", m.offsetHeight, m.style.height = m.scrollHeight + "px";
    }
    function h(m) {
      m.style.height = "0";
    }
    return (m, d) => {
      const y = be("Icon");
      return r(), a("div", {
        class: u([
          "border overflow-hidden transition-all duration-300",
          e.border,
          e.rounded ? K(Ce)[e.rounded] : "",
          e.containerClass
        ]),
        style: se(e.containerStyle)
      }, [
        (r(!0), a(ie, null, me(e.items, (c, C) => (r(), a("div", {
          key: c.id ?? C,
          class: u([
            "border-b ui-border-color last:border-b-0 transition-all",
            s.value === C && "bg-color-1"
          ])
        }, [
          f("button", {
            onClick: (S) => p(C),
            onKeydown: [
              xe(ne((S) => p(C), ["prevent"]), ["enter"]),
              xe(ne((S) => p(C), ["prevent"]), ["space"])
            ],
            "aria-expanded": s.value === C,
            "aria-controls": `panel-${C}`,
            class: u(["w-full flex items-center justify-between px-6 py-4 text-left transition-all hover:bg-color-1", [
              s.value === C ? "bg-color-1" : "bg-color-2",
              e.clickable && "cursor-pointer"
            ]])
          }, [
            e.hasLeftIcon ? (r(), a("div", Gn, [
              P(m.$slots, "left-icon", {
                item: c,
                index: C
              }, () => [
                f("div", Yn, I(C + 1), 1)
              ], !0)
            ])) : v("", !0),
            f("div", Xn, [
              f("h3", Jn, I(c.title), 1),
              c.subtitle ? (r(), a("p", Qn, I(c.subtitle), 1)) : v("", !0)
            ]),
            c.badge || c.rightIcon ? (r(), a("div", Zn, [
              c.badge ? (r(), _(K(Rt), {
                key: 0,
                chips: c.badge,
                size: "small",
                class: "px-2 py-1 text-xs font-medium rounded-full"
              }, null, 8, ["chips"])) : v("", !0),
              c.rightIcon ? (r(), a("div", _n, [
                f("i", {
                  class: u(["text-lg", c.rightIcon])
                }, null, 2)
              ])) : v("", !0)
            ])) : v("", !0),
            W(y, {
              name: "chevron-down",
              type: "outline",
              size: "16",
              color: "text-input-border",
              class: u(["transition-transform duration-200", s.value === C ? "rotate-180" : ""])
            }, null, 8, ["class"])
          ], 42, Kn),
          W(we, {
            name: "expand",
            onEnter: z,
            onLeave: h
          }, {
            default: le(() => [
              s.value === C ? (r(), a("div", {
                key: 0,
                id: `panel-${C}`,
                class: "overflow-hidden"
              }, [
                f("div", tr, [
                  P(m.$slots, "content", {
                    item: c,
                    index: C
                  }, () => [
                    ve(I(c.content), 1)
                  ], !0),
                  c.actions || m.$slots.actions ? (r(), a("div", lr, [
                    P(m.$slots, "actions", {
                      item: c,
                      index: C
                    }, () => [
                      (r(!0), a(ie, null, me(c.actions, (S) => (r(), a("button", {
                        key: S.label,
                        onClick: (x) => g(S, c, C),
                        class: u([
                          "px-4 py-2 text-sm font-medium rounded-md transition-all",
                          w(S.variant)
                        ])
                      }, I(S.label), 11, nr))), 128))
                    ], !0)
                  ])) : v("", !0)
                ])
              ], 8, er)) : v("", !0)
            ]),
            _: 2
          }, 1024)
        ], 2))), 128))
      ], 6);
    };
  }
}, ar = /* @__PURE__ */ fe(rr, [["__scopeId", "data-v-d73ef8ff"]]), or = { class: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16" }, sr = {
  key: 0,
  class: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8"
}, ir = {
  key: 0,
  class: "text-sm font-semibold text-ui-text-color uppercase tracking-wider"
}, ur = { class: "space-y-2" }, dr = ["href", "target", "rel"], cr = {
  key: 1,
  class: "flex gap-4 pt-2"
}, fr = ["href", "title", "target"], gr = {
  key: 1,
  class: "border-t border-color pt-8 mb-8"
}, mr = { class: "max-w-sm" }, vr = { class: "text-sm font-semibold text-ui-text-color mb-2" }, yr = { class: "text-sm text-ui-text-secondary mb-4" }, pr = { class: "bg-color-1" }, hr = { class: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6" }, br = { class: "flex flex-col sm:flex-row items-center justify-between gap-4" }, xr = { class: "text-xs text-ui-text-secondary" }, wr = {
  key: 0,
  class: "flex gap-4 flex-wrap justify-center"
}, kr = ["href"], Sr = {
  key: 1,
  class: "flex gap-2"
}, Cr = ["title"], $r = {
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
    const t = e, l = n, o = M(""), s = M(""), p = M(!1), g = i(() => document.documentElement.classList.contains("dark")), w = i(() => t.sections && t.sections.length > 0);
    function z() {
      o.value && (l("newsletter-submit", {
        email: o.value
      }), p.value = !1, s.value = "Thanks for subscribing!", o.value = "", setTimeout(() => {
        s.value = "";
      }, 3e3));
    }
    function h() {
      document.documentElement.classList.toggle("dark"), l("theme-toggle", g.value);
    }
    return (m, d) => {
      const y = be("Icon");
      return r(), a("footer", {
        class: u([
          "border-t border-color transition-colors duration-300",
          "bg-color-2 text-ui-text-color",
          e.containerClass
        ]),
        style: se(e.containerStyle)
      }, [
        f("div", or, [
          w.value ? (r(), a("div", sr, [
            (r(!0), a(ie, null, me(e.sections, (c) => (r(), a("div", {
              key: c.title,
              class: "space-y-4"
            }, [
              c.title ? (r(), a("h3", ir, I(c.title), 1)) : v("", !0),
              f("ul", ur, [
                (r(!0), a(ie, null, me(c.links, (C) => (r(), a("li", {
                  key: C.label
                }, [
                  f("a", {
                    href: C.href,
                    target: C.target,
                    rel: C.rel,
                    class: "text-sm text-ui-text-secondary hover:text-primary transition-colors duration-200"
                  }, I(C.label), 9, dr)
                ]))), 128))
              ]),
              c.social ? (r(), a("div", cr, [
                (r(!0), a(ie, null, me(c.social, (C) => (r(), a("a", {
                  key: C.icon,
                  href: C.href,
                  title: C.label,
                  target: C.target,
                  rel: "noopener noreferrer",
                  class: "inline-flex items-center justify-center w-8 h-8 rounded-full bg-color-3 text-ui-text-color hover:bg-primary hover:text-white transition-all duration-200"
                }, [
                  W(y, {
                    name: C.icon,
                    size: 16,
                    color: "text-current"
                  }, null, 8, ["name"])
                ], 8, fr))), 128))
              ])) : v("", !0)
            ]))), 128))
          ])) : v("", !0),
          e.newsletter ? (r(), a("div", gr, [
            f("div", mr, [
              f("h3", vr, I(e.newsletter.title || "Subscribe to our newsletter"), 1),
              f("p", yr, I(e.newsletter.description || "Get updates delivered to your inbox."), 1),
              f("form", {
                onSubmit: ne(z, ["prevent"]),
                class: "flex gap-2"
              }, [
                Me(f("input", {
                  "onUpdate:modelValue": d[0] || (d[0] = (c) => o.value = c),
                  type: "email",
                  placeholder: "Enter your email",
                  class: "flex-1 px-3 py-2 text-sm border border-color rounded-md bg-color-1 text-ui-text-color placeholder-ui-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all",
                  required: ""
                }, null, 512), [
                  [yt, o.value]
                ]),
                d[1] || (d[1] = f("button", {
                  type: "submit",
                  class: "px-4 py-2 text-sm font-medium bg-primary text-white rounded-md hover:bg-primary/90 transition-all duration-200"
                }, " Subscribe ", -1))
              ], 32),
              s.value ? (r(), a("p", {
                key: 0,
                class: u(["text-xs mt-2", p.value ? "text-error" : "text-success"])
              }, I(s.value), 3)) : v("", !0)
            ])
          ])) : v("", !0),
          d[2] || (d[2] = f("div", { class: "border-t border-color" }, null, -1))
        ]),
        f("div", pr, [
          f("div", hr, [
            f("div", br, [
              f("p", xr, I(e.copyright || `© ${(/* @__PURE__ */ new Date()).getFullYear()} All rights reserved.`), 1),
              e.bottomLinks ? (r(), a("div", wr, [
                (r(!0), a(ie, null, me(e.bottomLinks, (c) => (r(), a("a", {
                  key: c.label,
                  href: c.href,
                  class: "text-xs text-ui-text-secondary hover:text-primary transition-colors duration-200"
                }, I(c.label), 9, kr))), 128))
              ])) : v("", !0),
              e.showThemeSwitcher ? (r(), a("div", Sr, [
                f("button", {
                  onClick: h,
                  class: "p-2 rounded-md hover:bg-color-2 transition-colors",
                  title: g.value ? "Light mode" : "Dark mode"
                }, [
                  W(y, {
                    name: g.value ? "sun" : "moon",
                    size: 18,
                    color: "text-current"
                  }, null, 8, ["name"])
                ], 8, Cr)
              ])) : v("", !0)
            ])
          ])
        ])
      ], 6);
    };
  }
}, zr = /* @__PURE__ */ fe($r, [["__scopeId", "data-v-7a2ba9e6"]]), Br = {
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
    const l = e, o = t, s = at(/* @__PURE__ */ new Map()), p = at({}), g = at({}), w = (x, $) => {
      s.set(x, $), g[x] = !1;
    }, z = (x) => {
      s.delete(x), delete p[x], delete g[x], C();
    }, h = async () => {
      let x = !0;
      Object.keys(p).forEach(($) => delete p[$]);
      for (const [$, R] of s.entries())
        R?.validate && (g[$] = !0, await R.validate() || (x = !1));
      return C(), { valid: x, errors: { ...p } };
    }, m = () => {
      for (const [x, $] of s.entries())
        $?.reset && $.reset();
      d();
    }, d = () => {
      for (const [x, $] of s.entries())
        $?.resetValidation && $.resetValidation();
      Object.keys(p).forEach((x) => delete p[x]), Object.keys(g).forEach((x) => g[x] = !1), C();
    }, y = (x, $, R) => {
      g[x] = !0, $ ? delete p[x] : p[x] = R, C();
    }, c = i(() => Array.from(s.keys()).every(($) => g[$] === !0) && Object.keys(p).length === 0), C = () => {
      Pe(() => {
        l.modelValue !== null && o("update:modelValue", c.value);
      });
    }, S = async () => {
      const x = await h();
      o("submit", x);
    };
    return Ze("formContext", {
      register: w,
      unregister: z,
      validate: y,
      validateOn: i(() => l.validateOn)
    }), n({
      validate: h,
      reset: m,
      resetValidation: d,
      isValid: c
    }), (x, $) => (r(), a("form", {
      onSubmit: ne(S, ["prevent"])
    }, [
      P(x.$slots, "default", {
        isValid: c.value,
        validate: h,
        reset: m,
        resetValidation: d
      })
    ], 32));
  }
}, Ir = {
  key: 0,
  class: "absolute flex px-2 items-center pointer-events-none h-[1px] -top-[1px] left-4 bg-inherit"
}, Vr = { class: "text-xs font-medium text-ui-text-secondary" }, Tr = {
  __name: "GroupCard",
  props: {
    title: { type: String, default: "" },
    color: { type: String, default: "bg-white" }
  },
  setup(e) {
    return (n, t) => (r(), a("div", {
      class: u(`border border-color-3 rounded-lg ${e.color} w-full relative p-4`)
    }, [
      e.title ? (r(), a("div", Ir, [
        f("span", Vr, I(e.title), 1)
      ])) : v("", !0),
      P(n.$slots, "default")
    ], 2));
  }
}, Mr = { class: "min-h-screen w-full bg-bg-color" }, Lr = { class: "w-full px-6 py-5" }, Ar = {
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
    return (l, o) => (r(), a("div", Mr, [
      P(l.$slots, "sidebar"),
      P(l.$slots, "appbar"),
      f("main", {
        class: "",
        style: se(t.value)
      }, [
        f("div", Lr, [
          P(l.$slots, "default")
        ])
      ], 4)
    ]));
  }
}, Pr = /* @__PURE__ */ ze({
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
    })), l = typeof n.leftWidth == "number" ? n.leftWidth : parseInt(n.leftWidth) || 320, o = M(l), s = M(!1), p = M(null), g = i(() => ({
      width: `${o.value}px`,
      minWidth: `${o.value}px`
    }));
    function w(m) {
      s.value = !0, m.preventDefault();
    }
    function z(m) {
      if (!p.value) return;
      const d = p.value.getBoundingClientRect(), y = m.clientX - d.left;
      o.value = Math.max(n.minWidth, Math.min(y, Math.min(n.maxWidth, d.width - 300)));
    }
    function h() {
      s.value = !1;
    }
    return Te(() => {
      s.value = !1;
    }), (m, d) => (r(), a("div", {
      ref_key: "containerRef",
      ref: p,
      class: u(["flex overflow-hidden", e.bleed ? "-mx-6 -my-5" : "", s.value ? "select-none" : ""]),
      style: se(t.value)
    }, [
      f("div", {
        class: u(["flex-shrink-0 flex flex-col overflow-hidden", e.leftClass]),
        style: se(g.value)
      }, [
        P(m.$slots, "left")
      ], 6),
      f("div", {
        class: "relative flex-shrink-0 w-[5px] cursor-col-resize group z-10",
        onMousedown: w
      }, [
        f("div", {
          class: u(["absolute inset-y-0 left-[2px] w-px bg-[var(--border-color)] transition-colors", s.value ? "!bg-primary !w-[2px] !left-[1.5px]" : "group-hover:!bg-primary"])
        }, null, 2),
        f("div", {
          class: u(["absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col gap-[3px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none", s.value ? "!opacity-100" : ""])
        }, [
          (r(), a(ie, null, me(4, (y) => f("span", {
            key: y,
            class: "w-[3px] h-[3px] rounded-full bg-primary block"
          })), 64))
        ], 2)
      ], 32),
      f("div", {
        class: u(["flex-1 min-w-0 flex flex-col overflow-hidden", e.rightClass])
      }, [
        P(m.$slots, "right")
      ], 2),
      (r(), _(Ge, { to: "body" }, [
        s.value ? (r(), a("div", {
          key: 0,
          class: "fixed inset-0 z-[9999] cursor-col-resize",
          onMousemove: z,
          onMouseup: h
        }, null, 32)) : v("", !0)
      ]))
    ], 6));
  }
}), Dr = { class: "relative" }, Or = {
  key: 1,
  class: "text-sm font-medium break-words min-w-0 flex-1"
}, Er = {
  key: 1,
  class: "px-3 py-2"
}, jr = { class: "relative" }, Nr = { class: "flex-1 overflow-y-auto py-2" }, Rr = {
  key: 0,
  class: "text-xs font-medium text-color-4 uppercase tracking-wider"
}, Ur = {
  key: 1,
  class: "w-6 h-px bg-border"
}, Hr = { class: "space-y-1 px-2" }, Fr = {
  key: 0,
  class: "flex-shrink-0 w-5 h-5 flex items-center justify-center",
  style: { "min-width": "20px", "max-width": "20px", "min-height": "20px", "max-height": "20px", overflow: "hidden" }
}, qr = { class: "truncate" }, Wr = {
  key: 2,
  class: "mt-auto border-t border-color-3 px-4 py-4"
}, Kr = {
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
    rounded: { type: String, default: () => $e("NavBar", "rounded") },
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
    const l = e, o = t, s = M(null), p = M(""), g = M([]), w = M(!1), z = i({
      get: () => l.railExpanded,
      set: (L) => o("update:railExpanded", L)
    }), h = i({
      get: () => l.modelValue,
      set: (L) => o("update:modelValue", L)
    }), m = i(() => l.permanent || l.rail ? !0 : h.value), d = i(() => !l.rail || l.expandOnHover && w.value ? !1 : !z.value);
    pe(d, (L) => {
      o("update:collapsed", L);
    });
    const y = i(() => d.value ? typeof l.railWidth == "number" ? `${l.railWidth}px` : l.railWidth : typeof l.width == "number" ? `${l.width}px` : l.width);
    pe(y, (L) => {
      o("update:width", L);
    }, { immediate: !0 }), Ze("navWidth", y);
    const c = i(() => {
      const L = {
        width: y.value
      };
      if (l.appBarOffset) {
        const H = typeof l.appBarOffset == "number" ? `${l.appBarOffset}px` : l.appBarOffset;
        L.top = H, L.height = `calc(100vh - ${H})`;
      }
      return L;
    }), C = i(() => {
      const L = [
        "fixed bottom-0 z-40 flex flex-col",
        "bg-color-1 ui-text-secondary"
      ];
      return l.location === "right" ? L.push("right-0") : L.push("left-0"), l.bordered && (L.push(l.location === "right" ? "border-l" : "border-r"), L.push("border-color-3")), (l.elevated || l.temporary) && L.push("shadow-lg"), l.floating && L.push("m-4 rounded-lg"), l.color && L.push(l.color), L;
    }), S = i(() => l.location === "right" ? "slide-right" : "slide-left"), x = i(() => {
      let L = l.items;
      if (p.value) {
        const H = p.value.toLowerCase();
        L = l.items.filter((ae) => {
          const q = ae.label?.toLowerCase().includes(H), k = ae.children?.some(
            (b) => b.label?.toLowerCase().includes(H)
          );
          return q || k;
        });
      }
      if (l.groupBy) {
        const H = {};
        return L.forEach((ae) => {
          const q = ae[l.groupBy] || "Other";
          H[q] || (H[q] = { title: q, items: [] }), H[q].items.push(ae);
        }), Object.values(H);
      }
      return [{ title: null, items: L }];
    }), $ = () => {
      h.value = !0, o("open");
    }, R = () => {
      l.permanent || (h.value = !1, o("close"));
    }, A = () => {
      h.value ? R() : $();
    }, T = () => {
      o("update:railExpanded", !z.value);
    };
    let G = null, J = null;
    const V = () => {
      G && (clearTimeout(G), G = null), J && (clearTimeout(J), J = null);
    }, X = () => {
      if (l.expandOnHover && l.rail) {
        V();
        const L = Number(l.hoverDelay) || 0;
        G = setTimeout(() => {
          w.value = !0;
        }, L);
      }
    }, re = () => {
      if (l.expandOnHover && l.rail) {
        V();
        const L = Number(l.hoverDelay) || 0;
        J = setTimeout(() => {
          w.value = !1;
        }, L);
      }
    }, N = (L) => {
      if (o("item-click", L), L.children) {
        const H = g.value.indexOf(L.id);
        H > -1 ? g.value.splice(H, 1) : g.value.push(L.id);
        return;
      }
      (l.closeOnClick || l.temporary) && R();
    }, U = (L) => {
      L.key === "Escape" && (l.temporary || l.persistent) && R();
    };
    function ee() {
      if (l.items)
        for (const L of l.items)
          L.children && L.children.some((H) => H.active) && (g.value.includes(L.id) || g.value.push(L.id));
    }
    return pe(() => l.items, ee, { deep: !0 }), Le(() => {
      ee(), document.addEventListener("keydown", U);
    }), Te(() => {
      V(), document.removeEventListener("keydown", U);
    }), n({ open: $, close: R, toggle: A, isCollapsed: d }), (L, H) => {
      const ae = be("Icon");
      return r(), a("div", Dr, [
        W(we, { name: "fade" }, {
          default: le(() => [
            h.value && e.temporary ? (r(), a("div", {
              key: 0,
              class: "fixed inset-0 z-40 bg-black/50 backdrop-blur-sm",
              onClick: R
            })) : v("", !0)
          ]),
          _: 1
        }),
        W(we, { name: S.value }, {
          default: le(() => [
            Me(f("nav", {
              ref_key: "navRef",
              ref: s,
              class: u(C.value),
              style: se({ ...c.value, transition: "width 300ms ease-in-out" }),
              onMouseenter: X,
              onMouseleave: re
            }, [
              L.$slots.prepend || e.avatarName ? (r(), a("div", {
                key: 0,
                class: u(["flex items-center gap-2 border-b border-color-3 w-full min-w-0", d.value ? "justify-center px-2 py-4" : "px-4 py-4 overflow-hidden"])
              }, [
                P(L.$slots, "prepend", {}, () => [
                  f("div", {
                    class: u(["flex items-center gap-2 cursor-pointer px-2 py-1 rounded-md hover:bg-gray-100 dark:hover:bg-slate-700", d.value ? "" : "flex-1 min-w-0 overflow-hidden"])
                  }, [
                    e.avatarName ? (r(), _(Dt, {
                      key: 0,
                      name: e.avatarName || "",
                      size: "sm",
                      variant: "primary",
                      class: "flex-shrink-0"
                    }, null, 8, ["name"])) : v("", !0),
                    e.avatarName && !d.value ? (r(), a("span", Or, I(e.avatarName), 1)) : v("", !0)
                  ], 2)
                ], !0),
                e.rail && !e.temporary && !d.value ? (r(), a("button", {
                  key: 0,
                  onClick: T,
                  class: "flex-shrink-0 p-1.5 rounded-md hover:bg-color-2 transition-colors",
                  "aria-label": "Toggle navigation width"
                }, [
                  (r(), a("svg", {
                    class: u(["fill-gray-600 dark:fill-gray-200 w-3", e.location === "right" ? "rotate-180" : ""]),
                    xmlns: "http://www.w3.org/2000/svg",
                    "shape-rendering": "geometricPrecision",
                    "text-rendering": "geometricPrecision",
                    "image-rendering": "optimizeQuality",
                    "fill-rule": "evenodd",
                    "clip-rule": "evenodd",
                    viewBox: "0 0 512 389.24"
                  }, [...H[1] || (H[1] = [
                    f("path", {
                      "fill-rule": "nonzero",
                      d: "M0 0h275.1v50.04H0V0zm361.79 115.14 54.44 54.44H0v50.04h416.2l-54.41 54.41 35.39 35.39L512 194.6v-.03l-35.39-35.36-79.43-79.46-35.39 35.39zM0 339.2h275.1v50.04H0V339.2z"
                    }, null, -1)
                  ])], 2))
                ])) : v("", !0),
                !e.permanent && !e.rail ? (r(), a("button", {
                  key: 1,
                  onClick: R,
                  class: "flex-shrink-0 p-1.5 rounded-md hover:bg-color-2 ui-text-secondary hover:text-foreground transition-colors",
                  "aria-label": "Close navigation"
                }, [
                  W(ae, {
                    name: "x-mark",
                    size: "18"
                  })
                ])) : v("", !0)
              ], 2)) : v("", !0),
              e.filterable && !d.value ? (r(), a("div", Er, [
                f("div", jr, [
                  W(K(bt), {
                    modelValue: p.value,
                    "onUpdate:modelValue": H[0] || (H[0] = (q) => p.value = q),
                    type: "text",
                    placeholder: e.searchPlaceholder,
                    prepend: "magnifying-glass"
                  }, null, 8, ["modelValue", "placeholder"])
                ])
              ])) : v("", !0),
              f("div", Nr, [
                e.items && e.items.length ? (r(!0), a(ie, { key: 0 }, me(x.value, (q, k) => (r(), a(ie, { key: k }, [
                  q.title ? (r(), a("div", {
                    key: 0,
                    class: u([
                      "flex items-center gap-2 px-3 py-2",
                      d.value ? "justify-center" : ""
                    ])
                  }, [
                    d.value ? (r(), a("div", Ur)) : (r(), a("span", Rr, I(q.title), 1))
                  ], 2)) : v("", !0),
                  f("ul", Hr, [
                    (r(!0), a(ie, null, me(q.items, (b) => (r(), a("li", {
                      key: b.id || b.label
                    }, [
                      (r(), _(Fe(b.href ? "a" : "div"), {
                        href: b.href,
                        onClick: ne((D) => N(b), ["prevent"]),
                        class: u([
                          "group flex items-center gap-3 w-full text-sm font-medium transition-colors",
                          d.value ? "justify-center px-2 py-2.5" : "px-3 py-2",
                          b.active ? "bg-color-4 ui-text-secondary" : "ui-text-secondary hover:bg-color-1",
                          K(Ce)[e.rounded],
                          b.disabled ? "opacity-50 pointer-events-none" : "cursor-pointer"
                        ]),
                        title: d.value ? b.label : void 0
                      }, {
                        default: le(() => [
                          b.icon ? (r(), a("span", Fr, [
                            W(ae, {
                              name: b.icon,
                              size: "20"
                            }, null, 8, ["name"])
                          ])) : v("", !0),
                          Me(f("span", { class: "truncate" }, I(b.label), 513), [
                            [He, !d.value]
                          ]),
                          Me(f("span", { class: "ml-auto flex items-center justify-center px-2 py-0.5 text-xs font-medium rounded-full bg-red-100 text-red-600" }, I(b.badge), 513), [
                            [He, b.badge && !d.value]
                          ]),
                          Me(W(ae, {
                            name: "chevron-right",
                            size: "16",
                            class: u(["ml-auto transition-transform", g.value.includes(b.id) ? "rotate-90" : ""])
                          }, null, 8, ["class"]), [
                            [He, b.children && !d.value]
                          ])
                        ]),
                        _: 2
                      }, 1032, ["href", "onClick", "class", "title"])),
                      W(we, { name: "collapse" }, {
                        default: le(() => [
                          b.children && g.value.includes(b.id) && !d.value ? (r(), a("ul", {
                            key: 0,
                            class: u([e.location === "left" ? "mt-1 ml-4 pl-3 border-l border-color-3 space-y-1" : "mt-1 mr-4 pr-3 border-r border-color-3 space-y-1"])
                          }, [
                            (r(!0), a(ie, null, me(b.children, (D) => (r(), a("li", {
                              key: D.id || D.label
                            }, [
                              (r(), _(Fe(D.href ? "a" : "div"), {
                                href: D.href,
                                onClick: ne((j) => N(D), ["prevent"]),
                                class: u([
                                  "flex items-center gap-3 w-full px-3 py-2 text-sm transition-colors",
                                  D.active ? "bg-color-3 ui-text-secondary" : "ui-text-secondary hover:bg-color-1",
                                  K(Ce)[e.rounded],
                                  D.disabled ? "opacity-50 pointer-events-none" : "cursor-pointer"
                                ])
                              }, {
                                default: le(() => [
                                  D.icon ? (r(), _(ae, {
                                    key: 0,
                                    name: D.icon,
                                    size: "18"
                                  }, null, 8, ["name"])) : v("", !0),
                                  f("span", qr, I(D.label), 1)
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
                ], 64))), 128)) : P(L.$slots, "default", { key: 1 }, void 0, !0)
              ]),
              L.$slots.append ? (r(), a("div", Wr, [
                P(L.$slots, "append", {}, void 0, !0)
              ])) : v("", !0)
            ], 38), [
              [He, m.value]
            ])
          ]),
          _: 3
        }, 8, ["name"])
      ]);
    };
  }
}, Gr = /* @__PURE__ */ fe(Kr, [["__scopeId", "data-v-bf734b18"]]), Yr = {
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
  setup(e, { emit: n }) {
    const t = e, l = n, o = i({
      get: () => t.modelValue,
      set: (m) => l("update:modelValue", m)
    }), s = M(!1);
    function p() {
      if (t.persistent) {
        s.value = !0, setTimeout(() => s.value = !1, 400);
        return;
      }
      o.value = !1;
    }
    function g(m) {
      m.key === "Escape" && o.value && !t.persistent && p();
    }
    Le(() => {
      document.addEventListener("keydown", g);
    }), Te(() => {
      document.removeEventListener("keydown", g);
    });
    const w = i(() => `${t.transition ?? "center"}`), z = i(() => t.fullscreen ? "h-screen rounded-none" : t.mobileFull ? "!h-screen !rounded-none !mx-0 sm:!h-auto sm:!max-h-[90vh] sm:!rounded-xl sm:!mx-4" : "mx-4 max-h-screen"), h = i(() => t.fullscreen ? "w-full" : t.mobileFull ? `max-sm:!w-full ${t.width}` : t.width);
    return (m, d) => {
      const y = be("Card");
      return r(), _(Ge, { to: "body" }, [
        W(we, { name: w.value }, {
          default: le(() => [
            o.value ? (r(), a("div", {
              key: 0,
              class: u(["fixed inset-0 flex items-center justify-center", e.zIndex])
            }, [
              f("div", {
                class: u(["absolute inset-0 transition-opacity duration-300 bg-black/30 backdrop-blur-sm", e.overlayClass]),
                onClick: p
              }, null, 2),
              W(we, { name: w.value }, {
                default: le(() => [
                  o.value ? (r(), _(y, {
                    key: 0,
                    title: e.title,
                    "card-class": [z.value, e.modalClass, s.value && "animate-shake"],
                    bg: e.cardBg,
                    "text-color": e.bodyTextColor,
                    rounded: e.rounded,
                    border: e.border,
                    "header-class": e.headerClass,
                    "footer-class": e.footerClass,
                    width: h.value,
                    onClick: d[1] || (d[1] = ne(() => {
                    }, ["stop"]))
                  }, Ye({
                    default: le(() => [
                      f("div", {
                        class: u(["flex-1 pt-2", e.contentClass]),
                        style: { "overflow-x": "clip" }
                      }, [
                        e.closebutton ? (r(), a("button", {
                          key: 0,
                          type: "button",
                          class: "absolute top-3 right-4 z-10 text-ui-text-secondary hover:text-ui-text-primary transition-colors",
                          onClick: d[0] || (d[0] = (c) => o.value = !1)
                        }, [...d[2] || (d[2] = [
                          f("svg", {
                            xmlns: "http://www.w3.org/2000/svg",
                            fill: "none",
                            viewBox: "0 0 24 24",
                            "stroke-width": "1.5",
                            stroke: "currentColor",
                            class: "size-5"
                          }, [
                            f("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              d: "M6 18 18 6M6 6l12 12"
                            })
                          ], -1)
                        ])])) : v("", !0),
                        P(m.$slots, "default")
                      ], 2)
                    ]),
                    _: 2
                  }, [
                    m.$slots.header ? {
                      name: "header",
                      fn: le(() => [
                        P(m.$slots, "header")
                      ]),
                      key: "0"
                    } : void 0,
                    m.$slots.footer ? {
                      name: "footer",
                      fn: le(() => [
                        P(m.$slots, "footer")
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
}, Xr = ["aria-label"], Jr = { key: 0 }, Qr = ["disabled", "aria-label"], Zr = { key: 1 }, _r = { key: 1 }, ea = ["disabled", "aria-label"], ta = { key: 1 }, la = ["disabled", "onClick", "aria-label", "aria-current"], na = { key: 2 }, ra = ["disabled", "aria-label"], aa = { key: 1 }, oa = { key: 3 }, sa = ["disabled", "aria-label"], ia = { key: 1 }, ua = {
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
      set: (V) => o("update:modelValue", V)
    }), p = i(() => {
      const V = {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base"
      };
      return V[l.size] || V.md;
    }), g = i(() => {
      const V = {
        sm: "w-8 h-8 min-w-[32px]",
        md: "w-10 h-10 min-w-[40px]",
        lg: "w-12 h-12 min-w-[48px]"
      };
      return V[l.size] || V.md;
    }), w = i(() => {
      const V = {
        sm: 14,
        md: 16,
        lg: 20
      };
      return V[l.size] || V.md;
    }), z = i(() => {
      const V = {
        sm: "gap-1",
        md: "gap-1.5",
        lg: "gap-2"
      };
      return V[l.size] || V.md;
    }), h = i(() => {
      const V = {
        sm: "rounded",
        md: "rounded-md",
        lg: "rounded-lg"
      };
      return V[l.size] || V.md;
    }), m = i(() => "border focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"), d = i(() => {
      const V = {
        default: "bg-primary text-white border-primary",
        primary: "bg-primary text-white border-primary",
        outline: "bg-primary text-white border-primary"
      };
      return V[l.variant] || V.default;
    }), y = i(() => {
      const V = {
        default: "bg-color-2 text-ui-text-color border-color",
        primary: "bg-transparent text-ui-text-color border-color",
        outline: "bg-transparent text-ui-text-color border-color"
      };
      return V[l.variant] || V.default;
    }), c = i(() => "hover:bg-color-3 hover:border-color-3"), C = i(() => "opacity-50 cursor-not-allowed"), S = i(() => {
      const V = [], X = l.totalPages, re = s.value, N = l.maxVisiblePages;
      if (X <= N)
        for (let U = 1; U <= X; U++)
          V.push(U);
      else {
        V.push(1);
        const U = Math.floor(N / 2);
        let ee = re - U, L = re + U;
        ee < 2 && (ee = 2, L = N - 1), L > X - 1 && (L = X - 1, ee = X - N + 2), ee > 2 && V.push("...");
        for (let H = ee; H <= L; H++)
          V.push(H);
        L < X - 1 && V.push("..."), V.push(X);
      }
      return V;
    }), x = i(() => (s.value - 1) * l.perPage + 1), $ = i(() => {
      const V = s.value * l.perPage;
      return V > l.totalItems ? l.totalItems : V;
    }), R = (V) => {
      V === s.value || V < 1 || V > l.totalPages || l.disabled || (s.value = V, o("change", V), o("page-change", V));
    }, A = () => {
      s.value > 1 && R(s.value - 1);
    }, T = () => {
      s.value < l.totalPages && R(s.value + 1);
    };
    return n({
      goToPage: R,
      previousPage: A,
      nextPage: T,
      firstPage: () => {
        R(1);
      },
      lastPage: () => {
        R(l.totalPages);
      }
    }), (V, X) => {
      const re = be("Icon");
      return r(), a("nav", {
        "aria-label": e.ariaLabel,
        class: u([
          "flex items-center justify-center",
          e.containerClass
        ]),
        style: se(e.containerStyle)
      }, [
        f("ul", {
          class: u([
            "flex items-center",
            p.value,
            z.value
          ])
        }, [
          e.showFirstLast ? (r(), a("li", Jr, [
            f("button", {
              type: "button",
              disabled: s.value === 1 || e.disabled,
              onClick: X[0] || (X[0] = (N) => R(1)),
              class: u([
                "inline-flex items-center justify-center transition-all",
                g.value,
                m.value,
                s.value === 1 || e.disabled ? C.value : c.value,
                e.rounded && h.value
              ]),
              "aria-label": e.firstText || "First page"
            }, [
              e.firstText ? (r(), a("span", Zr, I(e.firstText), 1)) : (r(), _(re, {
                key: 0,
                name: "chevron-double-left",
                size: w.value,
                type: e.iconType
              }, null, 8, ["size", "type"]))
            ], 10, Qr)
          ])) : v("", !0),
          e.showPrevNext ? (r(), a("li", _r, [
            f("button", {
              type: "button",
              disabled: s.value === 1 || e.disabled,
              onClick: A,
              class: u([
                "inline-flex items-center justify-center transition-all",
                g.value,
                m.value,
                s.value === 1 || e.disabled ? C.value : c.value,
                e.rounded && h.value
              ]),
              "aria-label": e.prevText || "Previous page"
            }, [
              e.prevText ? (r(), a("span", ta, I(e.prevText), 1)) : (r(), _(re, {
                key: 0,
                name: "chevron-left",
                size: w.value,
                type: e.iconType
              }, null, 8, ["size", "type"]))
            ], 10, ea)
          ])) : v("", !0),
          (r(!0), a(ie, null, me(S.value, (N) => (r(), a("li", { key: N }, [
            N === "..." ? (r(), a("span", {
              key: 0,
              class: u([
                "inline-flex items-center justify-center",
                g.value,
                "text-ui-text-secondary"
              ])
            }, " ... ", 2)) : (r(), a("button", {
              key: 1,
              type: "button",
              disabled: e.disabled,
              onClick: (U) => R(N),
              class: u([
                "inline-flex items-center justify-center transition-all font-medium",
                g.value,
                m.value,
                N === s.value ? d.value : y.value,
                e.rounded && h.value,
                !e.disabled && N !== s.value && c.value
              ]),
              "aria-label": `Page ${N}`,
              "aria-current": N === s.value ? "page" : void 0
            }, I(N), 11, la))
          ]))), 128)),
          e.showPrevNext ? (r(), a("li", na, [
            f("button", {
              type: "button",
              disabled: s.value === e.totalPages || e.disabled,
              onClick: T,
              class: u([
                "inline-flex items-center justify-center transition-all",
                g.value,
                m.value,
                s.value === e.totalPages || e.disabled ? C.value : c.value,
                e.rounded && h.value
              ]),
              "aria-label": e.nextText || "Next page"
            }, [
              e.nextText ? (r(), a("span", aa, I(e.nextText), 1)) : (r(), _(re, {
                key: 0,
                name: "chevron-right",
                size: w.value,
                type: e.iconType
              }, null, 8, ["size", "type"]))
            ], 10, ra)
          ])) : v("", !0),
          e.showFirstLast ? (r(), a("li", oa, [
            f("button", {
              type: "button",
              disabled: s.value === e.totalPages || e.disabled,
              onClick: X[1] || (X[1] = (N) => R(e.totalPages)),
              class: u([
                "inline-flex items-center justify-center transition-all",
                g.value,
                m.value,
                s.value === e.totalPages || e.disabled ? C.value : c.value,
                e.rounded && h.value
              ]),
              "aria-label": e.lastText || "Last page"
            }, [
              e.lastText ? (r(), a("span", ia, I(e.lastText), 1)) : (r(), _(re, {
                key: 0,
                name: "chevron-double-right",
                size: w.value,
                type: e.iconType
              }, null, 8, ["size", "type"]))
            ], 10, sa)
          ])) : v("", !0)
        ], 2),
        e.showPageInfo ? (r(), a("div", {
          key: 0,
          class: u([
            "ml-4 text-ui-text-secondary",
            p.value
          ])
        }, " Page " + I(s.value) + " of " + I(e.totalPages), 3)) : v("", !0),
        e.showTotalInfo && e.totalItems ? (r(), a("div", {
          key: 1,
          class: u([
            "ml-4 text-ui-text-secondary",
            p.value
          ])
        }, I(x.value) + "-" + I($.value) + " of " + I(e.totalItems), 3)) : v("", !0)
      ], 14, Xr);
    };
  }
}, da = /* @__PURE__ */ fe(ua, [["__scopeId", "data-v-862a1617"]]), ca = {
  key: 0,
  class: "mb-1.5 flex items-center justify-between gap-3 text-sm"
}, fa = {
  key: 0,
  class: "ui-text-color font-medium"
}, ga = {
  key: 1,
  class: "ml-auto ui-text-secondary tabular-nums"
}, ma = ["aria-label", "aria-valuemax", "aria-valuenow", "aria-valuetext"], va = /* @__PURE__ */ ze({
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
    ), s = i(() => ({ xs: "h-1", sm: "h-1.5", md: "h-2.5", lg: "h-4" })[n.size]), p = i(() => Ce[n.rounded] ?? "rounded-full"), g = i(() => ({
      primary: "bg-primary",
      success: "bg-green-500",
      danger: "bg-red-500",
      warning: "bg-yellow-500",
      info: "bg-blue-500",
      gray: "bg-gray-500"
    })[n.color]), w = i(() => ({
      primary: "bg-primary/15",
      success: "bg-green-500/15",
      danger: "bg-red-500/15",
      warning: "bg-yellow-500/20",
      info: "bg-blue-500/15",
      gray: "bg-gray-500/15"
    })[n.color]);
    return (z, h) => (r(), a("div", {
      class: u(["w-full", e.margin])
    }, [
      e.label || e.showValue ? (r(), a("div", ca, [
        e.label ? (r(), a("span", fa, I(e.label), 1)) : v("", !0),
        e.showValue && !e.indeterminate ? (r(), a("span", ga, I(o.value), 1)) : v("", !0)
      ])) : v("", !0),
      f("div", {
        role: "progressbar",
        "aria-label": e.label || void 0,
        "aria-valuemin": 0,
        "aria-valuemax": e.max,
        "aria-valuenow": e.indeterminate ? void 0 : t.value,
        "aria-valuetext": e.indeterminate ? void 0 : o.value,
        class: u(["relative w-full overflow-hidden", [s.value, p.value, w.value]])
      }, [
        e.buffer !== void 0 && !e.indeterminate ? (r(), a("div", {
          key: 0,
          class: u(["absolute inset-y-0 left-0 opacity-30 transition-[width] duration-300", [g.value, p.value]]),
          style: se({ width: `${Math.min(Math.max(e.buffer, 0), e.max) / e.max * 100}%` })
        }, null, 6)) : v("", !0),
        e.indeterminate ? (r(), a("div", {
          key: 2,
          class: u(["ui-progress-indeterminate absolute inset-y-0", [g.value, p.value]])
        }, null, 2)) : (r(), a("div", {
          key: 1,
          class: u(["relative h-full transition-[width] duration-300 ease-out", [g.value, p.value, e.striped && "ui-progress-striped", e.striped && e.animated && "ui-progress-striped--animated"]]),
          style: se({ width: `${l.value}%` })
        }, null, 6))
      ], 10, ma)
    ], 2));
  }
}), ya = /* @__PURE__ */ fe(va, [["__scopeId", "data-v-e27df012"]]), pa = ["aria-label", "aria-valuemin", "aria-valuemax", "aria-valuenow"], ha = ["viewBox"], ba = ["cx", "cy", "r", "stroke-width"], xa = ["cx", "cy", "r", "stroke-width", "stroke-dasharray", "stroke-dashoffset"], Re = 48, wa = /* @__PURE__ */ ze({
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
    ), l = i(() => n.width ? n.width / t.value * Re : t.value <= 20 ? 6 : 4.5), o = i(() => (Re - l.value) / 2), s = i(() => 2 * Math.PI * o.value), p = i(() => Math.min(Math.max(n.modelValue, 0), n.max)), g = i(() => n.max > 0 ? p.value / n.max * 100 : 0), w = i(() => s.value * (1 - g.value / 100)), z = i(() => ({
      primary: "text-primary",
      success: "text-green-500",
      danger: "text-red-500",
      warning: "text-yellow-500",
      info: "text-blue-500",
      gray: "text-gray-500",
      current: ""
    })[n.color]);
    return (h, m) => (r(), a("div", {
      role: "progressbar",
      "aria-label": e.ariaLabel,
      "aria-valuemin": e.indeterminate ? void 0 : 0,
      "aria-valuemax": e.indeterminate ? void 0 : e.max,
      "aria-valuenow": e.indeterminate ? void 0 : p.value,
      class: u(["relative inline-grid shrink-0 place-items-center align-middle", z.value]),
      style: se({ width: `${t.value}px`, height: `${t.value}px` })
    }, [
      (r(), a("svg", {
        viewBox: `0 0 ${Re} ${Re}`,
        class: u(["absolute inset-0 h-full w-full", e.indeterminate ? "ui-pc-rotate" : "-rotate-90"]),
        "aria-hidden": "true"
      }, [
        f("circle", {
          cx: Re / 2,
          cy: Re / 2,
          r: o.value,
          fill: "none",
          stroke: "currentColor",
          "stroke-width": l.value,
          class: "opacity-15"
        }, null, 8, ba),
        f("circle", {
          cx: Re / 2,
          cy: Re / 2,
          r: o.value,
          fill: "none",
          stroke: "currentColor",
          "stroke-width": l.value,
          "stroke-linecap": "round",
          "stroke-dasharray": s.value,
          "stroke-dashoffset": e.indeterminate ? void 0 : w.value,
          class: u(e.indeterminate ? "ui-pc-dash" : "transition-[stroke-dashoffset] duration-300 ease-out")
        }, null, 10, xa)
      ], 10, ha)),
      h.$slots.default || e.showValue ? (r(), a("span", {
        key: 0,
        class: "relative font-medium tabular-nums ui-text-color",
        style: se({ fontSize: `${Math.max(t.value * 0.24, 10)}px` })
      }, [
        P(h.$slots, "default", {
          value: p.value,
          percent: g.value
        }, () => [
          ve(I(Math.round(g.value)) + "%", 1)
        ], !0)
      ], 4)) : v("", !0)
    ], 14, pa));
  }
}), Ot = /* @__PURE__ */ fe(wa, [["__scopeId", "data-v-9bd0bfed"]]), ka = { class: "relative" }, Sa = ["aria-hidden"], Ca = {
  class: "flex h-full flex-col",
  style: { minHeight: "100vh" }
}, $a = { class: "flex items-center justify-between px-4 py-3" }, za = { class: "flex items-center gap-2" }, Ba = {
  key: 0,
  class: /* @__PURE__ */ u(["pa-2"]),
  "aria-label": "Toggle drawer"
}, Ia = { class: "flex-1 overflow-auto" }, Va = { key: 0 }, Ta = {
  key: 0,
  class: "px-3 py-2"
}, Ma = ["tabindex", "onClick", "onKeydown", "aria-expanded"], La = { class: "flex items-center gap-2" }, Aa = {
  key: 0,
  class: "mr-2"
}, Pa = {
  key: 1,
  class: "mr-2"
}, Da = {
  key: 0,
  class: "mr-2"
}, Oa = ["onClick", "onKeydown", "aria-expanded"], Ea = { class: "rail-label" }, ja = { key: 1 }, Na = { class: "px-4 py-3" }, Ra = {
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
      const E = t.location === "left";
      return t.rail && !t.modelValue && !L.value || t.rail && t.modelValue && !L.value ? E ? "chevron-right" : "chevron-left" : E ? "chevron-left" : "chevron-right";
    });
    const l = n, o = M(!!t.modelValue), s = M(null), p = M(t.items ? [...t.items] : []), g = M("");
    pe(
      () => t.items,
      (E) => {
        p.value = t.items ? [...t.items] : [];
      }
    ), pe(
      () => t.overlayAppBar,
      (E) => {
        Q();
      }
    );
    const w = i(() => {
      if (!t.items) return [];
      if (!g.value || g.value.trim().length === 0) return p.value;
      const E = g.value.toLowerCase();
      return p.value.filter((te) => String(te.label || te.name || "").toLowerCase().includes(E) || te.tags && String(te.tags).toLowerCase().includes(E));
    }), z = i(() => {
      if (!t.items) return [];
      if (!t.groupBy) return [{ group: null, items: w.value }];
      const E = {}, te = typeof t.groupBy == "function" ? t.groupBy : (oe) => oe[t.groupBy];
      return w.value.forEach((oe) => {
        const Y = te(oe) || "Ungrouped";
        E[Y] || (E[Y] = []), E[Y].push(oe);
      }), Object.keys(E).map((oe) => ({ group: oe, items: E[oe] }));
    }), h = M({});
    pe(z, (E) => {
      E.forEach((te) => {
        const oe = String(te.group || "Ungrouped");
        h.value[oe] === void 0 && (h.value[oe] = !!t.groupDefaultOpen);
      });
    });
    function m(E) {
      if (!t.collapsibleGroups) return !0;
      const te = String(E || "Ungrouped");
      return !!h.value[te];
    }
    function d(E) {
      if (!t.collapsibleGroups) return;
      const te = String(E || "Ungrouped");
      h.value[te] = !h.value[te], l("group-toggle", { group: E, open: h.value[te] });
    }
    function y(E, te) {
      const oe = t.groupParents && te ? t.groupParents[te] : void 0;
      (!oe || !oe.href) && (E.preventDefault(), d(te));
    }
    function c(E, te) {
      if (!te) return;
      const oe = t.groupParents && te ? t.groupParents[te] : void 0;
      (E.key === "Enter" || E.key === " ") && (!oe || !oe.href) && (E.preventDefault(), E.stopPropagation(), d(te));
    }
    function C() {
      const E = s.value;
      if (!E) return;
      E.querySelectorAll("li").forEach((Y) => {
        const ue = Y.querySelector("svg");
        ue && !ue.classList.contains("rail-icon") && ue.classList.add("rail-icon"), Array.from(Y.childNodes).forEach((De) => {
          if (De.nodeType === Node.TEXT_NODE) {
            const Ne = De.textContent?.trim();
            if (Ne && Ne.length) {
              const nt = document.createElement("span");
              nt.className = "rail-label", nt.textContent = Ne, Y.replaceChild(nt, De);
            }
          } else if (De.nodeType === Node.ELEMENT_NODE) {
            const Ne = De;
            if (Ne.classList.contains("rail-label") || Ne.classList.contains("rail-icon")) return;
            Array.from(Ne.childNodes).forEach((st) => {
              if (st.nodeType === Node.TEXT_NODE) {
                const it = st.textContent?.trim();
                if (it && it.length) {
                  const ut = document.createElement("span");
                  ut.className = "rail-label", ut.textContent = it, Ne.replaceChild(ut, st);
                }
              }
            });
          }
        });
      }), E.querySelectorAll(":scope > a, :scope > button").forEach((Y) => {
        Y.classList.contains("nav-drawer-link") || Y.classList.add("nav-drawer-link");
        const ue = Y.parentElement;
        if (ue && ue.tagName.toLowerCase() !== "li") {
          const Ve = document.createElement("li");
          Ve.className = "nav-drawer-item", ue.replaceChild(Ve, Y), Ve.appendChild(Y);
        }
      });
    }
    let S = null, x = null, $ = null;
    function R(E, te = p.value) {
      return E == null ? -1 : te.findIndex((oe) => String(oe.id) === String(E));
    }
    function A(E) {
      S = E.id;
    }
    function T(E) {
      if (x = E.id, E.event && E.event.clientY !== void 0) {
        const te = document.querySelector(`[data-drawer-item-id='${E.id}']`);
        if (te) {
          const oe = te.getBoundingClientRect(), Y = oe.top + oe.height / 2;
          $ = E.event.clientY < Y ? "before" : "after";
        }
      } else
        $ = "after";
    }
    function G(E) {
      if (!t.items || !t.draggable) return;
      const te = E.sourceId !== void 0 ? E.sourceId : S, oe = E.id;
      if (!te || !oe || String(te) === String(oe)) return;
      const Y = R(te), ue = R(oe);
      if (Y === -1 || ue === -1) return;
      const Ve = [...p.value], [De] = Ve.splice(Y, 1);
      Ve.splice(ue, 0, De), p.value = Ve, l("update:items", Ve), l("reorder", { items: Ve }), S = null, x = null, $ = null;
    }
    function J(E) {
      s.value && (s.value.contains(E.target) || k());
    }
    pe(
      () => t.modelValue,
      (E) => {
        o.value = !!E, lt();
      }
    ), pe(
      () => t.permanent,
      (E) => {
        lt();
      }
    ), pe(o, (E) => {
      l("update:modelValue", E), l(E ? "open" : "close");
    });
    const V = i(() => t.permanent ? !0 : o.value), X = () => {
      t.permanent || (o.value = !1);
    }, re = () => {
      t.closeOnScrimClick && X();
    }, N = (E) => {
      E.key === "Escape" && (t.temporary || t.persistent) && X();
    };
    Le(() => {
      document.addEventListener("keydown", N), document.addEventListener("click", J), C();
    }), Kt(() => {
      C();
    }), Te(() => {
      document.removeEventListener("keydown", N), document.removeEventListener("click", J), window.removeEventListener("resize", ce);
    });
    let U = null;
    function ee(E) {
      return Array.from(E.querySelectorAll('a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'));
    }
    pe(V, (E) => {
      if (E && (t.temporary || t.persistent)) {
        const te = s.value;
        if (!te) return;
        const oe = ee(te);
        oe.length ? oe[0].focus() : (te.setAttribute("tabindex", "-1"), te.focus()), U = (Y) => {
          if (Y.key !== "Tab") return;
          const ue = ee(te);
          if (!ue.length) return;
          const Ve = ue[0], De = ue[ue.length - 1];
          Y.shiftKey && document.activeElement === Ve ? (Y.preventDefault(), De.focus()) : !Y.shiftKey && document.activeElement === De && (Y.preventDefault(), Ve.focus());
        }, document.addEventListener("keydown", U);
      } else
        U && (document.removeEventListener("keydown", U), U = null);
      C();
    });
    const L = M(!1), H = i(() => t.rail ? !0 : !!(t.hoverExpand || t.expandOnHover));
    let ae;
    const q = () => {
      H.value && (ae && window.clearTimeout(ae), L.value = !0);
    }, k = () => {
      H.value && (ae = window.setTimeout(() => {
        L.value = !1;
      }, 150));
    }, b = i(() => t.rail && !L.value), D = i(() => t.location === "right" ? "right-0" : "left-0"), j = i(() => b.value ? typeof t.railWidth == "number" ? `w-[${t.railWidth}px]` : String(t.railWidth) : typeof t.width == "number" ? `w-[${t.width}px]` : String(t.width)), B = i(() => {
      const E = ["fixed", "h-full", "overflow-hidden", "flex", "flex-col"];
      return t.isStuck && E.push("top-0"), t.location === "right" ? E.push("right-0") : E.push("left-0"), t.rail && E.push("transition-all"), pe(
        () => t.rail,
        (te) => {
          C();
        }
      ), E.join(" ");
    }), F = i(() => t.rail ? "drawer-rail" : ""), Z = i(() => t.rail && !b.value ? "drawer-expanded" : ""), ge = i(() => !(t.rail && b.value)), he = i(() => t.location === "right" ? "translate-x-full" : "-translate-x-full"), Ie = i(() => t.zIndex !== void 0 && typeof t.zIndex == "string" && t.zIndex.startsWith("z-") ? t.zIndex : t.overlayAppBar ? "z-50" : "z-10"), Ee = i(() => {
      if (t.zIndex !== void 0 && typeof t.zIndex == "number")
        return { zIndex: t.zIndex };
    }), ke = i(() => {
      if (t.zIndex !== void 0 && typeof t.zIndex == "number")
        return { zIndex: t.zIndex - 1 };
    }), O = M(0), Q = () => {
      if (!t.appBarOffset && t.overlayAppBar) {
        O.value = 0;
        return;
      }
      if (t.appBarHeight !== void 0 && t.appBarHeight !== null) {
        if (typeof t.appBarHeight == "number") O.value = t.appBarHeight;
        else if (typeof t.appBarHeight == "string") {
          const E = Number(String(t.appBarHeight).replace(/px$/i, ""));
          O.value = Number.isFinite(E) ? E : 0;
        }
        console.log("Using provided appBarHeight for top padding:", O.value);
        return;
      }
      if (typeof document < "u") {
        const E = document.querySelector('[data-component="appbar"]');
        if (!E) {
          O.value = 0;
          return;
        }
        const te = E.getBoundingClientRect();
        O.value = Math.round(te.height), console.log("Computed top padding for drawer:", O.value);
      }
    };
    Q();
    let de;
    const ce = () => {
      de && window.clearTimeout(de), de = window.setTimeout(() => {
        Q();
      }, 100);
    };
    Le(() => {
      window.addEventListener("resize", ce);
    }), Te(() => {
      window.removeEventListener("resize", ce);
    });
    const Ae = i(() => t.zIndex !== void 0 && typeof t.zIndex == "number" ? "" : t.overlayAppBar ? "z-40" : "z-0"), Be = ye("layout", null), qe = M(null), xt = M(0);
    function lt() {
      qe.value && (xt.value = qe.value.getBoundingClientRect().width, Be && !t.rail && Be.register("drawer", t.id, {
        mode: t.modelValue || t.permanent ? "permanent" : "rail",
        right: t.location === "right",
        width: xt.value
      }));
    }
    return Le(() => {
      qe.value = s.value, lt();
      const E = new ResizeObserver(lt);
      qe.value && E.observe(qe.value), Te(() => {
        E.disconnect(), Be && Be.unregister("drawer", t.id);
      });
    }), (E, te) => {
      const oe = be("Icon");
      return r(), a("div", ka, [
        V.value && e.temporary ? (r(), a("div", {
          key: 0,
          class: u(["fixed inset-0", Ae.value]),
          style: se([ke.value]),
          onClick: re
        }, null, 6)) : v("", !0),
        f("nav", {
          ref_key: "navRef",
          ref: s,
          class: u([
            Ie.value,
            t.location === "right" ? "border-l" : "border",
            "border-color-2 transform transition-transform duration-200 ease-in-out",
            B.value,
            D.value,
            F.value,
            Z.value,
            e.color,
            j.value,
            !V.value && !e.permanent ? he.value : "translate-x-0"
          ]),
          style: se([Ee.value, O.value ? { paddingTop: O.value + "px" } : void 0]),
          "aria-hidden": !V.value && !e.permanent,
          onClick: q
        }, [
          f("div", Ca, [
            f("div", $a, [
              ge.value ? P(E.$slots, "prepend", { key: 0 }, () => [
                te[1] || (te[1] = f("span", { class: "font-semibold" }, "Menu", -1))
              ], !0) : v("", !0),
              f("div", za, [
                P(E.$slots, "append", {}, void 0, !0),
                !e.permanent && !e.temporary ? (r(), a("button", Ba, [
                  e.location === "left" && !K(Oe) && b.value && !e.rail ? (r(), _(oe, {
                    key: 0,
                    name: "chevron-right",
                    color: "fill-color-4",
                    size: "20"
                  })) : v("", !0),
                  e.location === "left" && !K(Oe) && !e.rail && !b.value ? (r(), _(oe, {
                    key: 1,
                    name: "chevron-left",
                    color: "fill-color-4",
                    size: "20"
                  })) : v("", !0),
                  e.location === "right" && K(Oe) && !e.rail && b.value ? (r(), _(oe, {
                    key: 2,
                    name: "chevron-left",
                    color: "fill-color-4",
                    size: "20"
                  })) : v("", !0),
                  e.location === "right" && K(Oe) && !e.rail && !b.value ? (r(), _(oe, {
                    key: 3,
                    name: "chevron-right",
                    color: "fill-color-4",
                    size: "20"
                  })) : v("", !0)
                ])) : v("", !0),
                e.temporary ? (r(), a("button", {
                  key: 1,
                  onClick: X,
                  class: u(["ml-2 rounded p-2"]),
                  "aria-label": "Close drawer"
                }, [
                  W(oe, {
                    name: "x-mark",
                    color: "fill-color-4",
                    class: "hover:fill-color-3",
                    size: "20"
                  })
                ])) : v("", !0)
              ])
            ]),
            f("div", Ia, [
              t.items ? (r(), a("div", Va, [
                t.filterable && !(t.rail && b.value) ? (r(), a("div", Ta, [
                  W(K(bt), {
                    prepend: "magnifying-glass",
                    label: "Search",
                    modelValue: g.value,
                    "onUpdate:modelValue": te[0] || (te[0] = (Y) => g.value = Y),
                    placeholder: t.searchPlaceholder
                  }, null, 8, ["modelValue", "placeholder"])
                ])) : v("", !0),
                (r(!0), a(ie, null, me(z.value, (Y) => (r(), a("div", {
                  key: Y.group,
                  class: u(["py-2", b.value ? "py-1" : ""])
                }, [
                  Y.group ? (r(), a("div", {
                    key: 0,
                    class: u(["group-header px-3 pt-3 pb-1 text-lg uppercase flex items-center justify-between", E.groupHeaderStyles, b.value ? "pt-1 pb-0 px-1" : ""]),
                    role: "button",
                    tabindex: t.collapsibleGroups ? 0 : -1,
                    onClick: ne((ue) => d(Y.group), ["prevent"]),
                    onKeydown: [
                      xe(ne((ue) => d(Y.group), ["prevent"]), ["enter"]),
                      xe(ne((ue) => d(Y.group), ["prevent"]), ["space"])
                    ],
                    "aria-expanded": m(Y.group)
                  }, [
                    f("span", La, [
                      t.renderGroupParent ? (r(), _(Fe(t.groupParents && t.groupParents[Y.group] && t.groupParents[Y.group].href ? "a" : "button"), {
                        key: 0,
                        href: t.groupParents && t.groupParents[Y.group] && t.groupParents[Y.group].href || void 0,
                        class: "group-parent flex items-center gap-3 px-0 py-0 w-full text-left",
                        onClick: ne((ue) => y(ue, Y.group), ["stop"]),
                        onKeydown: (ue) => c(ue, Y.group)
                      }, {
                        default: le(() => [
                          t.groupParents && t.groupParents[Y.group] && t.groupParents[Y.group].icon ? (r(), a("span", Aa, [
                            W(oe, {
                              name: t.groupParents[Y.group].icon,
                              size: "18"
                            }, null, 8, ["name"])
                          ])) : t.groupIcons && t.groupIcons[Y.group] ? (r(), a("span", Pa, [
                            W(oe, {
                              name: t.groupIcons[Y.group],
                              size: "18"
                            }, null, 8, ["name"])
                          ])) : v("", !0),
                          !t.rail || !b.value ? (r(), a("span", {
                            key: 2,
                            class: u(["text-lg uppercase", E.groupHeaderStyles])
                          }, I(t.groupParents && t.groupParents[Y.group] && t.groupParents[Y.group].label || Y.group), 3)) : v("", !0)
                        ]),
                        _: 2
                      }, 1064, ["href", "onClick", "onKeydown"])) : (r(), a(ie, { key: 1 }, [
                        t.groupIcons && t.groupIcons[Y.group] ? (r(), a("span", Da, [
                          W(oe, {
                            name: t.groupIcons[Y.group],
                            size: "18"
                          }, null, 8, ["name"])
                        ])) : v("", !0),
                        !t.rail || !b.value ? (r(), a("span", {
                          key: 1,
                          class: u(["text-lg uppercase", E.groupHeaderStyles])
                        }, I(Y.group), 3)) : v("", !0)
                      ], 64))
                    ]),
                    t.collapsibleGroups && (!t.rail || !b.value) ? (r(), a("button", {
                      key: 0,
                      onClick: ne((ue) => d(Y.group), ["stop", "prevent"]),
                      onKeydown: [
                        xe(ne((ue) => d(Y.group), ["stop", "prevent"]), ["enter"]),
                        xe(ne((ue) => d(Y.group), ["stop", "prevent"]), ["space"])
                      ],
                      class: u(["px-2 py-1 rounded focus:outline-none", E.groupHeaderStyles]),
                      style: { opacity: 0.7 },
                      "aria-expanded": m(Y.group)
                    }, [
                      W(oe, {
                        name: "chevron-down",
                        size: "16",
                        class: u({ "rotate-180": m(Y.group) })
                      }, null, 8, ["class"])
                    ], 42, Oa)) : v("", !0)
                  ], 42, Ma)) : v("", !0),
                  Me(f("ul", {
                    class: u(["py-1", b.value ? "py-0" : ""])
                  }, [
                    (r(!0), a(ie, null, me(Y.items, (ue) => (r(), _(K(Et), {
                      key: ue.id,
                      id: ue.id,
                      href: ue.href,
                      draggable: t.draggable && !ue.disabled,
                      dragging: String(K(S)) === String(ue.id),
                      "is-drag-over": String(K(x)) === String(ue.id),
                      "drag-pos": K($),
                      onDragstart: A,
                      onDragover: T,
                      onDragleave: (Ve) => {
                        String(K(x)) === String(ue.id) && (kt(x) ? x.value = null : x = null, kt($) ? $.value = null : $ = null);
                      },
                      onDrop: G
                    }, {
                      default: le(() => [
                        ue.icon ? (r(), _(oe, {
                          key: 0,
                          name: ue.icon,
                          size: "20",
                          class: "rail-icon mr-2"
                        }, null, 8, ["name"])) : v("", !0),
                        f("span", Ea, I(ue.label), 1)
                      ]),
                      _: 2
                    }, 1032, ["id", "href", "draggable", "dragging", "is-drag-over", "drag-pos", "onDragleave"]))), 128))
                  ], 2), [
                    [He, m(Y.group)]
                  ])
                ], 2))), 128))
              ])) : (r(), a("div", ja, [
                P(E.$slots, "default", {}, void 0, !0)
              ]))
            ]),
            f("div", Na, [
              P(E.$slots, "footer", {}, void 0, !0)
            ])
          ])
        ], 14, Sa)
      ]);
    };
  }
}, Ua = /* @__PURE__ */ fe(Ra, [["__scopeId", "data-v-177419db"]]), Ha = ["data-drawer-item-id", "draggable"], Fa = ["href"], qa = {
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
    const t = e, l = n, o = (z) => {
      t.draggable && (z.dataTransfer.setData("text/plain", String(t.id)), l("dragstart", { id: t.id, event: z }));
    }, s = (z) => {
      t.draggable && l("dragover", { id: t.id, event: z });
    }, p = (z) => {
      l("dragleave", { id: t.id, event: z });
    }, g = (z) => {
      const h = z.dataTransfer.getData("text/plain");
      l("drop", { id: t.id, sourceId: h, event: z });
    }, w = (z) => {
      l("click", { id: t.id, event: z });
    };
    return (z, h) => (r(), a("li", {
      "data-drawer-item-id": e.id,
      draggable: e.draggable,
      class: u([
        "nav-drawer-item flex items-center px-3 py-2 rounded-md cursor-pointer transition-colors",
        "hover:bg-color-2",
        e.dragging ? "opacity-50" : "",
        e.isDragOver && e.dragPos === "before" ? "border-t-2 border-color-1" : "",
        e.isDragOver && e.dragPos === "after" ? "border-b-2 border-color-1" : ""
      ]),
      onDragstart: o,
      onDragover: ne(s, ["prevent"]),
      onDragleave: p,
      onDrop: ne(g, ["prevent"]),
      onClick: w
    }, [
      e.href ? (r(), a("a", {
        key: 0,
        href: e.href,
        class: "flex items-center w-full"
      }, [
        P(z.$slots, "default", {}, void 0, !0)
      ], 8, Fa)) : P(z.$slots, "default", { key: 1 }, void 0, !0)
    ], 42, Ha));
  }
}, Et = /* @__PURE__ */ fe(qa, [["__scopeId", "data-v-464014e1"]]), Wa = "h-3.5", Ka = "gap-2.5", Ga = /* @__PURE__ */ ze({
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
      () => n.rounded ? Ce[n.rounded] : n.variant === "rect" ? "rounded-lg" : "rounded"
    ), s = i(() => n.variant === "circle" ? "rounded-full shrink-0" : o.value), p = i(() => {
      const g = t(n.width);
      if (n.variant === "circle") {
        const w = g ?? "40px";
        return { width: w, height: t(n.height) ?? w };
      }
      return n.variant === "rect" ? { width: g ?? "100%", height: t(n.height) ?? "8rem" } : { width: g ?? "100%", height: t(n.height) ?? "0.875rem" };
    });
    return (g, w) => e.variant === "text" && e.lines > 1 ? (r(), a("div", {
      key: 0,
      class: u(["flex flex-col", Ka]),
      "aria-hidden": "true"
    }, [
      (r(!0), a(ie, null, me(e.lines, (z) => (r(), a("div", {
        key: z,
        class: u([l.value, o.value, Wa]),
        style: se({ width: z === e.lines ? e.lastLineWidth : t(e.width) ?? "100%" })
      }, null, 6))), 128))
    ])) : (r(), a("div", {
      key: 1,
      "aria-hidden": "true",
      class: u([l.value, s.value]),
      style: se(p.value)
    }, null, 6));
  }
}), Ya = /* @__PURE__ */ fe(Ga, [["__scopeId", "data-v-48b9f9b2"]]), Xa = {
  key: 0,
  class: "flex-shrink-0"
}, Ja = { class: "flex-1 min-w-0" }, Qa = {
  key: 0,
  class: "font-semibold text-sm mb-1"
}, Za = {
  key: 3,
  class: "absolute bottom-0 left-0 right-0 h-1 bg-black/20 rounded-b overflow-hidden"
}, _a = {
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
    const t = e, l = n, o = M(100);
    let s = null;
    const p = i(() => {
      const h = {
        default: "bg-color-2 text-ui-text-color border-color",
        success: "bg-green-50 text-success border-green-400",
        error: "bg-red-50 text-error border-red-400",
        warning: "bg-yellow-50 text-warning border-yellow-400",
        info: "bg-blue-50 text-info border-blue-400"
      };
      return h[t.variant] || h.default;
    }), g = i(() => {
      if (t.icon && !["success", "error", "warning", "info"].includes(t.icon))
        return t.icon;
      const h = {
        success: "check-circle",
        error: "x-circle",
        warning: "exclamation-triangle",
        info: "information-circle",
        default: "bell"
      };
      return h[t.variant] || h.default;
    }), w = () => {
      l("update:modelValue", !1), l("close");
    }, z = () => {
      l("action"), t.onAction && t.onAction();
    };
    return pe(() => t.modelValue, (h) => {
      if (h && t.showProgress && t.timeout > 0) {
        o.value = 100;
        const m = 50, d = 100 / t.timeout * m;
        s = setInterval(() => {
          o.value -= d, o.value <= 0 && (clearInterval(s), o.value = 0);
        }, m);
      }
    }, { immediate: !0 }), Te(() => {
      s && clearInterval(s);
    }), (h, m) => {
      const d = be("Icon");
      return r(), _(we, {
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
            class: u([
              "min-w-[300px] max-w-md rounded-lg shadow-lg border",
              "flex items-start gap-3 pointer-events-auto",
              p.value,
              e.multiline ? "flex-col p-4" : "items-center px-4 py-3"
            ]),
            role: "alert"
          }, [
            e.icon || e.variant !== "default" ? (r(), a("div", Xa, [
              W(d, {
                name: g.value,
                size: 20,
                color: "text-current"
              }, null, 8, ["name"])
            ])) : v("", !0),
            f("div", Ja, [
              e.title ? (r(), a("h3", Qa, I(e.title), 1)) : v("", !0),
              f("p", {
                class: u(["text-sm", e.multiline ? "" : "truncate"])
              }, I(e.message), 3)
            ]),
            e.action ? (r(), a("button", {
              key: 1,
              onClick: z,
              class: "flex-shrink-0 px-3 py-1 text-sm font-medium rounded hover:bg-black/10 transition-colors"
            }, I(e.action), 1)) : v("", !0),
            e.closeable ? (r(), a("button", {
              key: 2,
              onClick: w,
              class: "flex-shrink-0 p-1 rounded hover:bg-black/10 transition-colors"
            }, [
              W(d, {
                name: "x-mark",
                size: 16,
                color: "text-current"
              })
            ])) : v("", !0),
            e.showProgress && e.timeout > 0 ? (r(), a("div", Za, [
              f("div", {
                class: "h-full bg-current transition-all ease-linear",
                style: se({ width: o.value + "%" })
              }, null, 4)
            ])) : v("", !0)
          ], 2)) : v("", !0)
        ]),
        _: 1
      });
    };
  }
}, eo = /* @__PURE__ */ fe(_a, [["__scopeId", "data-v-5076a311"]]), to = {
  class: "inline-flex items-center gap-2 align-middle",
  role: "status"
}, lo = {
  key: 0,
  class: "text-sm ui-text-secondary"
}, no = /* @__PURE__ */ ze({
  __name: "Spinner",
  props: {
    size: { default: "sm" },
    width: {},
    color: { default: "primary" },
    label: {}
  },
  setup(e) {
    return (n, t) => (r(), a("span", to, [
      W(Ot, {
        indeterminate: "",
        size: e.size,
        width: e.width,
        color: e.color,
        "aria-label": e.label || "Loading"
      }, null, 8, ["size", "width", "color", "aria-label"]),
      e.label ? (r(), a("span", lo, I(e.label), 1)) : v("", !0)
    ]));
  }
}), ro = {
  key: 1,
  class: "block"
}, ao = ["onClick", "onKeydown"], oo = {
  key: 0,
  class: "font-semibold mb-1"
}, so = {
  key: 1,
  class: "text-secondary text-xs mb-2"
}, io = {
  key: 2,
  class: "text-sm"
}, uo = {
  key: 0,
  class: "absolute z-10 flex items-center justify-center left-1/2 -translate-x-1/2 top-0"
}, co = ["onClick", "onKeydown"], fo = {
  key: 0,
  class: "font-semibold mb-1"
}, go = {
  key: 1,
  class: "text-secondary text-xs mb-2"
}, mo = {
  key: 2,
  class: "text-sm"
}, vo = {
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
      default: !1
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
    const { language: t } = ye("i18n", { language: M("en"), t: (C) => C, setLanguage: () => {
    } }), l = e, o = i(() => l.rtl ?? Oe.value), s = ot(), p = i(() => !!s.item), g = i(() => !!s.default), w = i(() => !!s.dot), z = i(() => {
      const C = Number(l.dotSize);
      return l.dotSize !== "" && l.dotSize !== null && !Number.isNaN(C) ? C : l.dotSize === "sm" ? 10 : l.dotSize === "lg" ? 16 : 12;
    }), h = i(() => l.gap ?? 16);
    function m(C) {
      if (l.direction === "horizontal") return "bottom";
      if (l.side === "one")
        return o.value ? "right" : "left";
      const x = (l.alternate ? C % 2 === 0 : !0) ? "left" : "right";
      return o.value ? x === "left" ? "right" : "left" : x;
    }
    function d(C) {
      return l.direction === "horizontal" ? {} : l.side === "one" ? {
        maxWidth: "100%",
        marginLeft: "0",
        marginRight: "0",
        marginInlineStart: h.value + "px",
        marginInlineEnd: "0"
      } : m(C) === "left" ? {
        maxWidth: "50%",
        marginLeft: "0",
        marginRight: "calc(50% + 16px)"
      } : {
        maxWidth: "50%",
        marginRight: "0",
        marginLeft: "calc(50% + 16px)"
      };
    }
    function y(C) {
      switch (C.status ?? "default") {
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
    const c = n;
    return (C, S) => (r(), a("div", {
      class: u(["relative ui-text-color", [
        e.direction === "vertical" ? "py-2" : "py-6 px-2"
      ]])
    }, [
      e.segmented ? v("", !0) : (r(), a("div", {
        key: 0,
        class: u([
          "absolute top-0 bottom-0 w-0.5 bg-color-4",
          e.direction === "vertical" && e.side === "both" ? "left-1/2 -translate-x-1/2" : "",
          e.direction === "horizontal" ? "left-0 right-0 h-0.5 w-full" : "h-full",
          e.lineStyle === "dashed" ? "timeline-dashed-line" : ""
        ]),
        style: se({
          top: e.direction === "horizontal" ? `calc(24px + (${z.value}px / 2))` : "0",
          ...e.direction === "vertical" && e.side === "one" ? o.value ? { right: `${z.value / 2 - 1}px` } : { left: `${z.value / 2 - 1}px` } : {}
        })
      }, null, 6)),
      e.direction === "vertical" ? (r(), a("div", ro, [
        (r(!0), a(ie, null, me(e.items, (x, $) => (r(), a("div", {
          key: x.id ?? $,
          class: u([
            "relative clear-both",
            e.condensed ? "mb-3" : "mb-6"
          ])
        }, [
          e.segmented && $ < e.items.length - 1 ? (r(), a("div", {
            key: 0,
            class: u(["absolute w-0.5", x.lineClass || "bg-color-3"]),
            style: se({
              top: `calc(0.5rem + ${z.value}px)`,
              bottom: `-${e.condensed ? 12 : 24}px`,
              ...e.side === "one" ? o.value ? { right: `${z.value / 2 - 1}px` } : { left: `${z.value / 2 - 1}px` } : { left: "50%", transform: "translateX(-50%)" }
            })
          }, null, 6)) : v("", !0),
          w.value ? (r(), a("div", {
            key: 1,
            class: u([
              "absolute z-10 flex items-center justify-center",
              e.side === "one" ? o.value ? "right-0" : "left-0" : "left-1/2 -translate-x-1/2"
            ]),
            style: { top: "0.5rem" }
          }, [
            P(C.$slots, "dot", {
              item: x,
              index: $
            }, void 0, !0)
          ], 2)) : (r(), a("div", {
            key: 2,
            class: u([
              "absolute rounded-full border border-solid shadow-sm",
              y(x),
              e.side === "one" ? o.value ? "right-0" : "left-0" : "left-1/2 -translate-x-1/2"
            ]),
            style: se({
              width: z.value + "px",
              height: z.value + "px",
              borderColor: "var(--color-1)",
              top: "0.5rem"
            })
          }, null, 6)),
          f("div", {
            class: u([
              "border border-color-2 shadow-sm rounded-md py-3 px-4 transition-all",
              "align-" + e.align,
              e.clickable ? "cursor-pointer hover:shadow-md" : "",
              e.elevation === 0 ? "shadow-none" : e.elevation === 1 ? "shadow-sm" : e.elevation === 2 ? "shadow-md" : "shadow-lg",
              x.cardClass
            ]),
            style: se({
              background: "var(--color-1)",
              ...d($),
              ...x.cardStyle || {}
            }),
            role: "group",
            tabindex: "0",
            onClick: (R) => c("item-click", { item: x, index: $ }),
            onKeydown: [
              xe(ne((R) => c("item-click", { item: x, index: $ }), ["prevent"]), ["enter"]),
              xe(ne((R) => c("item-click", { item: x, index: $ }), ["prevent"]), ["space"])
            ]
          }, [
            p.value ? P(C.$slots, "item", {
              key: 0,
              item: x,
              index: $
            }, void 0, !0) : g.value ? P(C.$slots, "default", {
              key: 1,
              item: x,
              index: $
            }, void 0, !0) : (r(), a(ie, { key: 2 }, [
              x.title ? (r(), a("div", oo, I(x.title), 1)) : v("", !0),
              x.time ? (r(), a("div", so, I(x.time), 1)) : v("", !0),
              x.content ? (r(), a("div", io, I(x.content), 1)) : v("", !0)
            ], 64))
          ], 46, ao)
        ], 2))), 128))
      ])) : (r(), a("div", {
        key: 2,
        class: u(["flex gap-6 items-start justify-between relative", [e.equalizeCards ? "items-stretch" : ""]])
      }, [
        (r(!0), a(ie, null, me(e.items, (x, $) => (r(), a("div", {
          key: x.id ?? $,
          class: "relative flex flex-col flex-1 pt-6"
        }, [
          w.value ? (r(), a("div", uo, [
            P(C.$slots, "dot", {
              item: x,
              index: $
            }, void 0, !0)
          ])) : (r(), a("div", {
            key: 1,
            class: u([
              "absolute rounded-full border border-solid shadow-sm left-1/2 -translate-x-1/2 top-0",
              y(x)
            ]),
            style: se({
              width: z.value + "px",
              height: z.value + "px",
              borderColor: "var(--color-1)"
            })
          }, null, 6)),
          f("div", {
            class: u([
              "border border-solid border-color rounded-md py-3 px-4 mt-4 transition-all",
              "align-" + e.align,
              e.elevation === 0 ? "shadow-none" : e.elevation === 1 ? "shadow-sm" : e.elevation === 2 ? "shadow-md" : "shadow-lg",
              e.equalizeCards ? "flex-1" : "",
              x.cardClass
            ]),
            style: se({ background: "var(--color-2)", ...x.cardStyle || {} }),
            role: "group",
            tabindex: "0",
            onClick: (R) => c("item-click", { item: x, index: $ }),
            onKeydown: [
              xe(ne((R) => c("item-click", { item: x, index: $ }), ["prevent"]), ["enter"]),
              xe(ne((R) => c("item-click", { item: x, index: $ }), ["prevent"]), ["space"])
            ]
          }, [
            p.value ? P(C.$slots, "item", {
              key: 0,
              item: x,
              index: $
            }, void 0, !0) : g.value ? P(C.$slots, "default", {
              key: 1,
              item: x,
              index: $
            }, void 0, !0) : (r(), a(ie, { key: 2 }, [
              x.title ? (r(), a("div", fo, I(x.title), 1)) : v("", !0),
              x.time ? (r(), a("div", go, I(x.time), 1)) : v("", !0),
              x.content ? (r(), a("div", mo, I(x.content), 1)) : v("", !0)
            ], 64))
          ], 46, co)
        ]))), 128))
      ], 2))
    ], 2));
  }
}, yo = /* @__PURE__ */ fe(vo, [["__scopeId", "data-v-645ab716"]]), po = { class: "v-timeline-item" }, ho = { class: "v-timeline-item__opposite py-2 px-4" }, bo = {
  key: 0,
  class: "v-timeline-item__icon"
}, xo = { class: "v-timeline-item__content py-2 px-4 rounded-md" }, wo = {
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
    const n = ye("timeline", null);
    return i(() => ({
      "v-timeline-item": !0,
      "v-timeline-item--alternate": n?.align === "alternate"
    })), (t, l) => (r(), a("div", po, [
      f("div", ho, [
        P(t.$slots, "opposite", {}, void 0, !0)
      ]),
      e.hideDot ? v("", !0) : (r(), a("div", {
        key: 0,
        class: "v-timeline-item__dot rounded-full mt-3",
        style: se({ background: e.color })
      }, [
        P(t.$slots, "icon", {}, () => [
          e.icon ? (r(), a("span", bo, I(e.icon), 1)) : v("", !0)
        ], !0)
      ], 4)),
      f("div", xo, [
        P(t.$slots, "default", {}, void 0, !0)
      ])
    ]));
  }
}, ko = /* @__PURE__ */ fe(wo, [["__scopeId", "data-v-6b3c0fc8"]]), So = ["id", "dir"], Co = ["aria-orientation", "aria-label"], $o = ["id", "aria-selected", "aria-controls", "tabindex", "disabled", "onClick", "onKeydown"], zo = ["aria-label", "onClick"], Bo = {
  key: 0,
  class: "absolute top-1/2 -translate-y-1/2 right-0 flex items-center gap-1 bg-gradient-to-l from-color-1 via-color-1 to-transparent pl-6 pr-1"
}, Io = ["id", "aria-labelledby"], Vo = {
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
    )), s = M(`tabs-${Math.random().toString(36).substr(2, 9)}`), p = M(t.modelValue), g = M(null), w = M(!1), z = M(!1), h = i(() => Oe.value), m = i(() => t.scrollable), d = i(() => m.value ? t.vertical ? "overflow-y-auto" : "overflow-x-auto" : "overflow-visible"), y = ["default", "pills"], c = i(() => ({ left: "self-start", center: "self-center", right: "self-end" })[t.align] || "self-start"), C = i(() => ({ left: "justify-start", center: "justify-center", right: "justify-end" })[t.align] || "justify-start"), S = i(() => t.vertical || t.fullWidth ? "" : y.includes(t.variant) ? c.value : C.value), x = i(() => {
      const k = [];
      return t.variant === "default" ? t.vertical ? k.push("inline-flex flex-col h-auto items-stretch rounded-lg bg-color-2 p-1 ui-text-secondary") : k.push("inline-flex h-10 items-center rounded-lg bg-color-2 p-1 ui-text-secondary") : t.variant === "outline" ? t.vertical ? k.push("flex flex-col space-y-1 border-r border-color-3 pr-4") : k.push("flex border-b border-color-3") : t.variant === "pills" ? (k.push("flex gap-2"), t.vertical && k.push("flex-col")) : t.variant === "underline" && (t.vertical ? k.push("flex flex-col space-y-1 border-r-2 border-color-3 pr-4") : k.push("flex border-b-2 border-color-3")), t.fullWidth && !t.vertical && k.push("w-full"), S.value && k.push(S.value), k.join(" ");
    }), $ = i(() => t.variant === "default" ? t.fullWidth ? "w-full" : "" : t.variant === "outline" || t.variant === "underline" ? t.vertical ? "" : t.fullWidth ? "w-full" : "inline-flex" : ""), R = i(() => m.value && t.contentHeight ? "flex-1 min-w-0 min-h-0 overflow-auto" : "flex-1 min-w-0"), A = i(() => {
      const k = {
        sm: "text-xs px-2.5 py-1.5",
        default: "text-sm px-3 py-2",
        lg: "text-base px-4 py-2.5"
      };
      return k[t.size] || k.default;
    }), T = i(() => {
      const k = {
        sm: "h-3.5 w-3.5",
        default: "h-4 w-4",
        lg: "h-5 w-5"
      };
      return k[t.size] || k.default;
    }), G = i(() => {
      const k = {
        sm: "h-4 min-w-4 px-1 text-[10px]",
        default: "h-5 min-w-5 px-1.5 text-xs",
        lg: "h-6 min-w-6 px-2 text-xs"
      };
      return k[t.size] || k.default;
    }), J = (k) => {
      const b = p.value === k, j = o.value[k]?.disabled || t.disabled;
      let B = "font-medium ";
      return t.fullWidth && !t.vertical && (B += "flex-1 "), t.vertical && (B += "w-full justify-start "), t.variant === "default" ? (B += "rounded-md ", b ? B += "bg-color-1 ui-text-color shadow-sm " : j || (B += "hover:bg-color-3 hover:ui-text-color ")) : t.variant === "outline" ? t.vertical ? (B += "rounded-md border border-transparent ", b ? B += "border-color-3 bg-color-1 ui-text-color shadow-sm " : j || (B += "ui-text-secondary hover:ui-text-color hover:bg-color-2 ")) : (B += "border-b-2 -mb-[2px] rounded-none ", b ? B += "border-primary ui-text-color " : j || (B += "border-transparent ui-text-secondary hover:ui-text-color hover:border-color-4 ")) : t.variant === "pills" ? (B += "rounded-full ", b ? B += "bg-primary text-white shadow-sm " : j || (B += "ui-text-secondary hover:ui-text-color hover:bg-color-2 ")) : t.variant === "underline" && (t.vertical ? (B += "border-r-2 -mr-[2px] rounded-none pr-4 ", b ? B += "border-primary ui-text-color " : j || (B += "border-transparent ui-text-secondary hover:ui-text-color hover:border-color-4 ")) : (B += "border-b-2 -mb-[2px] rounded-none ", b ? B += "border-primary ui-text-color " : j || (B += "border-transparent ui-text-secondary hover:ui-text-color "))), B;
    }, V = (k) => {
      const b = String(k?.badgeVariant || "").toLowerCase();
      return b.includes("error") || b.includes("danger") || b.includes("red") ? "bg-red-500 text-white" : b.includes("success") || b.includes("green") ? "bg-green-500 text-white" : b.includes("warning") || b.includes("yellow") ? "bg-yellow-500 text-white" : b.includes("info") || b.includes("blue") ? "bg-blue-500 text-white" : b.includes("secondary") ? "bg-color-3 ui-text-color" : "bg-primary text-white";
    }, X = i(() => {
      const k = {
        sm: "mt-3",
        default: "mt-4",
        lg: "mt-6"
      };
      return t.vertical ? "pl-0" : k[t.size] || k.default;
    }), re = (k) => {
      o.value[k]?.disabled || t.disabled || (p.value = k, l("update:modelValue", k), l("change", k), m.value && Pe(() => {
        const D = document.getElementById(`tab-${s.value}-${k}`), j = g.value;
        if (D && j) {
          const B = D.offsetLeft, F = B + D.offsetWidth, Z = j.scrollLeft, ge = Z + j.clientWidth;
          B < Z ? j.scrollTo({ left: B - 8, behavior: "smooth" }) : F > ge && j.scrollTo({ left: F - j.clientWidth + 8, behavior: "smooth" });
        }
      }));
    }, N = (k) => {
      l("close", k);
    }, U = (k, b) => {
      l("keydown", k, b);
      const D = o.value.length;
      let j = b;
      const B = (F, Z) => {
        let ge = F;
        for (let he = 0; he < D; he++)
          if (ge = (ge + Z + D) % D, !o.value[ge]?.disabled)
            return ge;
        return F;
      };
      switch (k.key) {
        case "ArrowDown":
          t.vertical && (k.preventDefault(), j = B(b, 1));
          break;
        case "ArrowUp":
          t.vertical && (k.preventDefault(), j = B(b, -1));
          break;
        case "ArrowRight":
          t.vertical || (k.preventDefault(), j = B(b, h.value ? -1 : 1));
          break;
        case "ArrowLeft":
          t.vertical || (k.preventDefault(), j = B(b, h.value ? 1 : -1));
          break;
        case "Home":
          k.preventDefault(), j = B(-1, 1);
          break;
        case "End":
          k.preventDefault(), j = B(D, -1);
          break;
      }
      j !== b && (re(j), document.getElementById(`tab-${s.value}-${j}`)?.focus());
    }, ee = (k) => {
      if (!g.value || !m.value) return;
      const b = Math.max(200, g.value.clientWidth * 0.5);
      g.value.scrollBy({ left: k * b, behavior: "smooth" });
    }, L = () => {
      if (!g.value || !m.value) {
        w.value = !1, z.value = !1;
        return;
      }
      const { scrollLeft: k, scrollWidth: b, clientWidth: D } = g.value;
      w.value = k > 0, z.value = k < b - D - 10;
    };
    pe(
      () => t.modelValue,
      (k) => {
        p.value = k;
      }
    );
    let H = null;
    const ae = () => {
      !g.value || !m.value || (Pe(L), g.value.addEventListener("scroll", L), typeof ResizeObserver < "u" && (H = new ResizeObserver(L), H.observe(g.value)));
    }, q = () => {
      g.value && g.value.removeEventListener("scroll", L), H && (H.disconnect(), H = null);
    };
    return pe(m, (k) => {
      q(), k && ae();
    }), Le(() => {
      m.value && ae();
    }), Te(() => {
      q();
    }), (k, b) => (r(), a("div", {
      id: s.value,
      dir: h.value ? "rtl" : "ltr",
      class: u([
        e.vertical ? "flex flex-row gap-6" : "flex flex-col",
        e.scrollable && e.contentHeight ? e.contentHeight : "",
        e.scrollable ? "" : "h-auto"
      ])
    }, [
      f("div", {
        ref_key: "scrollContainer",
        ref: g,
        role: "tablist",
        "aria-orientation": e.vertical ? "vertical" : "horizontal",
        "aria-label": e.ariaLabel,
        class: u([
          "relative flex-shrink-0",
          d.value,
          x.value
        ])
      }, [
        f("div", {
          class: u([
            "flex",
            e.vertical ? "flex-col space-y-1" : e.scrollable ? "flex-row whitespace-nowrap" : "flex-row flex-wrap",
            $.value
          ])
        }, [
          (r(!0), a(ie, null, me(o.value, (D, j) => (r(), a("button", {
            id: `tab-${s.value}-${j}`,
            key: j,
            role: "tab",
            type: "button",
            "aria-selected": p.value === j,
            "aria-controls": `panel-${s.value}-${j}`,
            tabindex: p.value === j ? 0 : -1,
            disabled: D.disabled || e.disabled,
            class: u([
              "relative inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
              "disabled:pointer-events-none disabled:opacity-50",
              A.value,
              J(j)
            ]),
            onClick: (B) => re(j),
            onKeydown: (B) => U(B, j)
          }, [
            D.icon ? (r(), _(Fe(D.icon), {
              key: 0,
              class: u(T.value)
            }, null, 8, ["class"])) : v("", !0),
            f("span", null, I(D.label), 1),
            D.badge ? (r(), a("span", {
              key: 1,
              class: u([
                "inline-flex items-center justify-center rounded-full text-xs font-medium",
                G.value,
                V(D)
              ])
            }, I(D.badge), 3)) : v("", !0),
            e.closable && !D.disabled ? (r(), a("button", {
              key: 2,
              type: "button",
              "aria-label": `Close ${D.label}`,
              class: "ml-1 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
              onClick: ne((B) => N(j), ["stop"])
            }, [...b[2] || (b[2] = [
              f("svg", {
                class: "h-3.5 w-3.5",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [
                f("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M6 18L18 6M6 6l12 12"
                })
              ], -1)
            ])], 8, zo)) : v("", !0)
          ], 42, $o))), 128))
        ], 2),
        !e.vertical && e.scrollable && e.showScrollButtons && (w.value || z.value) ? (r(), a("div", Bo, [
          w.value ? (r(), a("button", {
            key: 0,
            type: "button",
            class: "inline-flex items-center justify-center rounded-md h-7 w-7 ui-text-secondary hover:ui-text-primary hover:bg-color-3 transition-colors",
            onClick: b[0] || (b[0] = (D) => ee(-1))
          }, [...b[3] || (b[3] = [
            f("svg", {
              class: "h-4 w-4",
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24"
            }, [
              f("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "2",
                d: "M15 19l-7-7 7-7"
              })
            ], -1)
          ])])) : v("", !0),
          z.value ? (r(), a("button", {
            key: 1,
            type: "button",
            class: "inline-flex items-center justify-center rounded-md h-7 w-7 ui-text-secondary hover:ui-text-primary hover:bg-color-3 transition-colors",
            onClick: b[1] || (b[1] = (D) => ee(1))
          }, [...b[4] || (b[4] = [
            f("svg", {
              class: "h-4 w-4",
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24"
            }, [
              f("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "2",
                d: "M9 5l7 7-7 7"
              })
            ], -1)
          ])])) : v("", !0)
        ])) : v("", !0)
      ], 10, Co),
      f("div", {
        class: u(R.value)
      }, [
        (r(!0), a(ie, null, me(o.value, (D, j) => (r(), a(ie, { key: j }, [
          !e.lazy || p.value === j ? Me((r(), a("div", {
            key: 0,
            id: `panel-${s.value}-${j}`,
            role: "tabpanel",
            "aria-labelledby": `tab-${s.value}-${j}`,
            tabindex: 0,
            class: u(["focus-visible:outline-none", X.value])
          }, [
            P(k.$slots, `content-${j}`, { tab: D }, () => [
              ve(I(D.content), 1)
            ])
          ], 10, Io)), [
            [He, p.value === j]
          ]) : v("", !0)
        ], 64))), 128))
      ], 2)
    ], 10, So));
  }
}, To = ["title"], Mo = {
  key: 0,
  class: "w-5 h-5 transition-transform duration-300 ease-in-out hover:rotate-15",
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, Lo = {
  key: 1,
  class: "w-5 h-5 transition-transform duration-300 ease-in-out hover:rotate-15",
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, Ao = { class: "sr-only" }, Po = /* @__PURE__ */ ze({
  __name: "ThemeToggle",
  setup(e) {
    const n = M(!1);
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
      n.value ? (r(), a("svg", Mo, [...s[0] || (s[0] = [
        Gt('<circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2" data-v-8069750e></circle><path d="m12 2 0 2" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path><path d="m12 20 0 2" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path><path d="m4.93 4.93 1.41 1.41" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path><path d="m17.66 17.66 1.41 1.41" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path><path d="m2 12 2 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path><path d="m20 12 2 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path><path d="m6.34 17.66-1.41 1.41" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path><path d="m19.07 4.93-1.41 1.41" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path>', 9)
      ])])) : (r(), a("svg", Lo, [...s[1] || (s[1] = [
        f("path", {
          d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z",
          stroke: "currentColor",
          "stroke-width": "2",
          fill: "currentColor"
        }, null, -1)
      ])])),
      f("span", Ao, I(n.value ? "Switch to light mode" : "Switch to dark mode"), 1)
    ], 8, To));
  }
}), Do = /* @__PURE__ */ fe(Po, [["__scopeId", "data-v-8069750e"]]), Oo = {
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
      class: u(["flex items-center justify-between gap-4", e.bg, e.border, K(Ce)[e.rounded], e.padding, e.margin, e.width, e.height, e.elevation])
    }, [
      P(n.$slots, "title", {}, () => [
        e.title ? (r(), a("h1", {
          key: 0,
          class: u([n.textClass ?? "text-2xl font-semibold md:text-nowrap md:whitespace-nowrap"])
        }, I(e.title), 3)) : v("", !0)
      ]),
      P(n.$slots, "default")
    ], 2));
  }
}, Eo = { class: "relative w-full overflow-auto rounded-lg border border-color-3" }, jo = /* @__PURE__ */ ze({
  inheritAttrs: !1,
  __name: "Table",
  props: {
    class: {}
  },
  setup(e) {
    return (n, t) => (r(), a("div", Eo, [
      f("table", Se({ class: "w-full caption-bottom text-sm" }, n.$attrs), [
        P(n.$slots, "default")
      ], 16)
    ]));
  }
}), No = /* @__PURE__ */ ze({
  inheritAttrs: !1,
  __name: "TableHead",
  setup(e) {
    return (n, t) => (r(), a("thead", Se({ class: "bg-color-1 [&_tr]:border-b [&_tr]:border-color-3" }, n.$attrs), [
      P(n.$slots, "default")
    ], 16));
  }
}), Ro = /* @__PURE__ */ ze({
  inheritAttrs: !1,
  __name: "TableBody",
  setup(e) {
    return (n, t) => (r(), a("tbody", Se({ class: "[&_tr:last-child]:border-0 divide-y divide-color-3" }, n.$attrs), [
      P(n.$slots, "default")
    ], 16));
  }
}), Uo = ["data-state"], Ho = /* @__PURE__ */ ze({
  inheritAttrs: !1,
  __name: "TableRow",
  props: {
    selected: { type: Boolean }
  },
  setup(e) {
    return (n, t) => (r(), a("tr", Se({
      class: ["border-b border-color-3 transition-colors", [
        e.selected ? "bg-color-2" : "hover:bg-color-1/60"
      ]],
      "data-state": e.selected ? "selected" : void 0
    }, n.$attrs), [
      P(n.$slots, "default")
    ], 16, Uo));
  }
}), Fo = { class: "inline-flex items-center gap-1" }, qo = {
  key: 0,
  class: "ml-1 flex flex-col opacity-40 group-hover:opacity-100 transition-opacity"
}, Wo = {
  key: 0,
  class: "w-3 h-3 opacity-100 text-primary",
  fill: "currentColor",
  viewBox: "0 0 20 20"
}, Ko = {
  key: 1,
  class: "w-3 h-3 opacity-100 text-primary",
  fill: "currentColor",
  viewBox: "0 0 20 20"
}, Go = {
  key: 2,
  class: "w-3 h-3",
  fill: "currentColor",
  viewBox: "0 0 20 20"
}, Yo = /* @__PURE__ */ ze({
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
      left: "text-left",
      center: "text-center",
      right: "text-right"
    })[t.align ?? "left"]);
    return (s, p) => (r(), a("th", Se({
      class: ["h-11 px-4 align-middle text-xs font-semibold uppercase tracking-wider ui-text-secondary whitespace-nowrap", [
        o.value,
        e.sortable ? "cursor-pointer select-none hover:text-foreground group" : ""
      ]]
    }, s.$attrs, {
      onClick: p[0] || (p[0] = (g) => e.sortable ? l("sort") : void 0)
    }), [
      f("div", Fo, [
        P(s.$slots, "default"),
        e.sortable ? (r(), a("span", qo, [
          e.sortDirection === "asc" ? (r(), a("svg", Wo, [...p[1] || (p[1] = [
            f("path", {
              "fill-rule": "evenodd",
              d: "M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z",
              "clip-rule": "evenodd"
            }, null, -1)
          ])])) : e.sortDirection === "desc" ? (r(), a("svg", Ko, [...p[2] || (p[2] = [
            f("path", {
              "fill-rule": "evenodd",
              d: "M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z",
              "clip-rule": "evenodd"
            }, null, -1)
          ])])) : (r(), a("svg", Go, [...p[3] || (p[3] = [
            f("path", { d: "M5 10a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z" }, null, -1),
            f("path", {
              "fill-rule": "evenodd",
              d: "M10 3a1 1 0 01.707.293l3 3a1 1 0 01-1.414 1.414L10 5.414 7.707 7.707a1 1 0 01-1.414-1.414l3-3A1 1 0 0110 3zm-3.707 9.293a1 1 0 011.414 0L10 14.586l2.293-2.293a1 1 0 011.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z",
              "clip-rule": "evenodd"
            }, null, -1)
          ])]))
        ])) : v("", !0)
      ])
    ], 16));
  }
}), Xo = /* @__PURE__ */ ze({
  inheritAttrs: !1,
  __name: "Td",
  props: {
    align: {},
    muted: { type: Boolean },
    mono: { type: Boolean }
  },
  setup(e) {
    const n = e, t = i(() => ({
      left: "text-left",
      center: "text-center",
      right: "text-right"
    })[n.align ?? "left"]);
    return (l, o) => (r(), a("td", Se({
      class: ["px-4 py-3 align-middle", [
        t.value,
        e.muted ? "ui-text-secondary text-xs" : "",
        e.mono ? "font-mono text-xs" : ""
      ]]
    }, l.$attrs), [
      P(l.$slots, "default")
    ], 16));
  }
}), Jo = ["colspan"], Qo = { class: "flex flex-col items-center gap-2 ui-text-secondary" }, Zo = {
  key: 0,
  class: "w-8 h-8 opacity-40",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "1.5",
  viewBox: "0 0 24 24"
}, _o = { class: "text-sm" }, es = /* @__PURE__ */ ze({
  __name: "TableEmpty",
  props: {
    colspan: {},
    message: {},
    icon: {}
  },
  setup(e) {
    return (n, t) => (r(), a("tr", null, [
      f("td", {
        colspan: e.colspan ?? 99,
        class: "px-4 py-12 text-center"
      }, [
        f("div", Qo, [
          n.$slots.icon ? v("", !0) : (r(), a("svg", Zo, [...t[0] || (t[0] = [
            f("path", {
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              d: "M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-7.5A1.125 1.125 0 0112 18.375m9.75-12.75c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125m19.5 0v1.5c0 .621-.504 1.125-1.125 1.125M2.25 5.625v1.5c0 .621.504 1.125 1.125 1.125m0 0h17.25m-17.25 0h7.5c.621 0 1.125.504 1.125 1.125M3.375 8.25c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m17.25-3.75h-7.5c-.621 0-1.125.504-1.125 1.125m8.625-1.125c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-1.5-3.75c-.621 0-1.125.504-1.125 1.125"
            }, null, -1)
          ])])),
          P(n.$slots, "icon"),
          f("span", _o, I(e.message ?? "No results found."), 1),
          P(n.$slots, "default")
        ])
      ], 8, Jo)
    ]));
  }
}), ts = /* @__PURE__ */ ze({
  __name: "TableSkeleton",
  props: {
    cols: {},
    rows: {}
  },
  setup(e) {
    return (n, t) => (r(!0), a(ie, null, me(e.rows ?? 5, (l) => (r(), a("tr", {
      key: l,
      class: "border-b border-color-3 animate-pulse"
    }, [
      (r(!0), a(ie, null, me(e.cols ?? 4, (o) => (r(), a("td", {
        key: o,
        class: "px-4 py-3"
      }, [
        f("div", {
          class: "h-4 rounded bg-color-2",
          style: se({ width: `${55 + Math.floor((l * 7 + o * 3) % 5 * 10)}%` })
        }, null, 4)
      ]))), 128))
    ]))), 128));
  }
}), ls = ["dir"], ns = {
  key: 0,
  class: "text-red-500"
}, rs = { class: "flex items-center w-full gap-2 min-w-0" }, as = {
  key: 0,
  class: "flex-shrink-0"
}, os = { class: "flex-1 w-full min-w-0" }, ss = { class: "flex items-center gap-2 flex-shrink-0" }, is = {
  key: 1,
  class: ""
}, Ue = {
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
    size: { type: String, default: () => $e("Base", "size") },
    id: { type: String, default: "" },
    width: { type: String, default: "w-full" },
    border: { type: String, default: "border-color-2" },
    textColor: { type: String, default: "ui-text-secondary " },
    margin: { type: String, default: "" },
    bg: { type: String, default: "bg-color-1" },
    hover: { type: String, default: "hover:border-color-3" },
    focus: { type: String, default: "focus:border-color-4" },
    rounded: { type: String, default: () => $e("Base", "rounded") },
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
    const { language: t } = ye("i18n", { language: M("en"), t: (k) => k, setLanguage: () => {
    } }), l = ot(), o = n, s = e, p = ye("formContext", null), w = Yt()?.uid, z = M(!1), h = M(!1), m = M([]), d = M(!1), y = i(() => s.focused !== void 0 ? s.focused : z.value), c = i(() => {
      if (s.error === !0 || s.errorMessages && Array.isArray(s.errorMessages) && s.errorMessages.length > 0) return !0;
      if (s.errorMessage && s.errorMessage !== "") {
        if (Array.isArray(s.errorMessage))
          return s.errorMessage.length > 0;
        if (typeof s.errorMessage == "string")
          return s.errorMessage.trim() !== "";
      }
      return !!(d.value && m.value && m.value.length > 0);
    }), C = i(() => s.required ? !0 : Array.isArray(s.rules) && s.rules.includes(mt.required)), S = i(() => s.modelValue === null || s.modelValue === void 0 || s.modelValue === "" ? !1 : Array.isArray(s.modelValue) ? s.modelValue.length > 0 : (typeof s.modelValue == "boolean", !0)), x = i(() => {
      const k = [];
      return s.errorMessages && Array.isArray(s.errorMessages) && s.errorMessages.length > 0 && k.push(...s.errorMessages), s.errorMessage && (Array.isArray(s.errorMessage) && s.errorMessage.length > 0 ? k.push(...s.errorMessage) : typeof s.errorMessage == "string" && s.errorMessage.trim() !== "" && k.push(s.errorMessage)), d.value && m.value && m.value.length > 0 && k.push(...m.value), k;
    });
    function $() {
      if (m.value = [], !s.rules || s.rules.length === 0) return !0;
      for (const k of s.rules) {
        const b = k(s.modelValue);
        b !== !0 && m.value.push(b);
      }
      return m.value.length === 0;
    }
    const R = i(() => {
      let k = "";
      return s.dir == "rtl" || s.lang == "dv" ? k = "rtl" : s.dir == "ltr" || s.lang == "en" ? k = "ltr" : k = "", k;
    }), A = i(() => {
      let k = "";
      return s.lang != "" ? k = s.lang : s.dir == "rtl" ? k = "dv" : s.dir == "ltr" ? k = "en" : k = t.value, k === "dv" ? "dv" : "en";
    }), T = i(() => A.value == "dv" ? "faruma" : ""), G = i(() => {
      let k = _e(s.label, A.value, "");
      return typeof k == "object" && k !== null && "label" in k ? k : null;
    }), J = i(() => {
      const k = {
        disabled: s.disabled,
        readonly: s.readonly,
        value: s.modelValue,
        required: C.value,
        "aria-invalid": c.value,
        dir: R.value
      };
      return s.id && (k.id = s.id), k;
    }), V = {
      input: (k) => H(k.target ? k.target.value : k),
      focus: ee,
      blur: L,
      change: (k) => o("change", k.target ? k.target.value : k)
    }, X = i(() => y.value || S.value || s.isOpen ? "-top-[1px]" : "top-[48%]"), re = i(() => {
      let k = "", b = "";
      return s.size === "xs" ? (b = "text-xs", k = s.prepend || l.prepend ? "inset-4" : "inset-3") : s.size === "sm" ? (b = "text-sm", k = s.prepend || l.prepend ? "inset-8" : "inset-3") : s.size === "md" ? (b = "text-md", k = s.prepend || l.prepend ? "inset-10" : "inset-3") : s.size === "lg" ? (b = "text-lg", k = s.prepend || l.prepend ? "inset-12" : "inset-3") : s.size === "xl" ? (b = "text-lg", k = s.prepend || l.prepend ? "inset-14" : "inset-3") : (b = "text-sm", k = s.prepend || l.prepend ? "inset-8" : "inset-3"), (y.value || S.value || s.isOpen) && (A.value === "dv" ? k = "right-8" : k = "left-8", b = "text-xs"), k + " " + b;
    }), N = i(() => {
      const k = ["absolute flex gap-1 px-2 items-center transition-all pointer-events-none h-[1px]", re.value, X.value];
      return y.value || S.value || s.isOpen ? k.push("bg-inherit") : k.push("bg-transparent"), c.value ? k.push("text-error") : y.value ? k.push("border-input-focus-border") : k.push("text-input-text"), k;
    }), U = i(() => {
      if (s.hideDetails) return [];
      if (c.value) return x.value;
      if (s.messages) {
        if (Array.isArray(s.messages))
          return s.messages.filter((k) => k && k.trim && k.trim() !== "");
        if (typeof s.messages == "string" && s.messages.trim() !== "")
          return [s.messages];
      }
      return s.hint && s.hint.trim() !== "" && (s.persistentHint || y.value) ? [s.hint] : [];
    });
    function ee(k) {
      z.value = !0, o("focus", k);
    }
    function L(k) {
      if (z.value = !1, d.value = !0, p?.validateOn?.value) {
        const b = p.validateOn.value;
        if (b === "blur" || Array.isArray(b) && b.includes("blur")) {
          const j = $();
          p.validate && p.validate(w, j, m.value);
        }
      } else
        $();
      o("blur", k);
    }
    function H(k) {
      o("update:modelValue", k);
    }
    function ae() {
      m.value = [], h.value = !1, d.value = !1;
    }
    const q = () => {
      const k = s.multiple ? [] : "";
      o("update:modelValue", k), o("change", k), o("click:clear");
    };
    return Le(() => {
      p && p.register(w, {
        validate: () => {
          const k = $(), b = k ? [] : m.value;
          return p.validate && p.validate(w, k, b), k;
        },
        reset: () => {
          o("update:modelValue", s.multiple ? [] : ""), ae();
        },
        resetValidation: () => {
          m.value = [], h.value = !1;
        }
      });
    }), pe(
      () => s.isOpen,
      (k, b) => {
        if (b === !0 && k === !1) {
          d.value = !0;
          const D = $();
          p?.validate && p.validate(w, D, m.value);
        }
      }
    ), Te(() => {
      p && p.unregister(w);
    }), (k, b) => {
      const D = be("Icon");
      return r(), a("div", {
        dir: R.value !== "" ? R.value : "",
        class: u([T.value, e.margin, e.width, "group/select overflow-visible "])
      }, [
        f("div", {
          class: u([
            "relative border focus:outline-none transition cursor-pointer flex items-center justify-between gap-2 ",
            e.width,
            s.height || K(Zt)[e.size],
            K(ht)[e.size],
            c.value ? "border-red-500" : ` ${e.border}`,
            e.disabled ? "bg-color-2 cursor-not-allowed" : `${e.bg} ${e.hover} ${e.focus}`,
            e.isOpen && !c.value ? "border-color-4" : "",
            !e.isOpen && !c.value ? "border-color-2" : "",
            e.rounded ? K(Ce)[e.rounded] : "",
            e.textColor
          ])
        }, [
          e.label ? (r(), a("div", {
            key: 0,
            class: u(N.value),
            "aria-hidden": "true"
          }, [
            ve(I(G.value ? G.value.label : e.label) + " ", 1),
            C.value ? (r(), a("span", ns, "*")) : v("", !0)
          ], 2)) : v("", !0),
          f("div", rs, [
            k.$slots.prepend || e.prepend ? (r(), a("div", as, [
              P(k.$slots, "prepend", {}, () => [
                W(D, {
                  size: K(je)[e.size],
                  name: e.prepend,
                  type: e.iconType == "outline" ? "outline" : "solid",
                  color: e.iconColor
                }, null, 8, ["size", "name", "type", "color"])
              ])
            ])) : v("", !0),
            f("div", os, [
              P(k.$slots, "control", {
                attrs: J.value,
                events: V
              })
            ])
          ]),
          f("div", ss, [
            e.clearable && S.value && !e.disabled ? (r(), a("button", {
              key: 0,
              class: "hover:text-input-focus-border text-input-text flex items-center invisible group-hover/select:visible transition-all cursor-pointer",
              title: "Clear selection",
              type: "button",
              onClick: ne(q, ["stop"])
            }, [...b[0] || (b[0] = [
              f("svg", {
                xmlns: "http://www.w3.org/2000/svg",
                fill: "none",
                viewBox: "0 0 24 24",
                "stroke-width": "1.5",
                stroke: "currentColor",
                class: "size-4"
              }, [
                f("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  d: "M6 18 18 6M6 6l12 12"
                })
              ], -1)
            ])])) : v("", !0),
            k.$slots.append || e.append ? (r(), a("div", is, [
              P(k.$slots, "append", {}, () => [
                W(D, {
                  size: K(je)[e.size],
                  name: e.append,
                  type: e.iconType == "outline" ? "outline" : "solid",
                  color: e.iconColor
                }, null, 8, ["size", "name", "type", "color"])
              ])
            ])) : v("", !0)
          ])
        ], 2),
        U.value.length ? (r(), a("div", {
          key: 0,
          class: u(["mt-1 text-xs", A.value === "dv" ? "text-right" : "text-left", "ui-text-secondary"])
        }, [
          (r(!0), a(ie, null, me(U.value, (j, B) => (r(), a("div", {
            key: B,
            class: u(c.value ? "text-red-500" : "")
          }, I(K(_e)(j, A.value, "")), 3))), 128))
        ], 2)) : v("", !0)
      ], 10, ls);
    };
  }
}, us = {
  key: 0,
  class: "flex flex-col"
}, ds = {
  key: 0,
  class: "text-red-500 ml-0.5"
}, cs = {
  key: 0,
  class: "mt-1 text-sm text-red-500"
}, fs = {
  key: 1,
  class: "mt-1 text-sm ui-text-secondary"
}, gs = {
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
      let y;
      if (Array.isArray(t.modelValue)) {
        y = [...t.modelValue];
        const c = y.indexOf(t.value);
        c === -1 ? y.push(t.value) : y.splice(c, 1);
      } else
        y = t.modelValue === t.trueValue ? t.falseValue : t.trueValue;
      l("update:modelValue", y), l("change", y);
    }, p = i(() => {
      const y = {
        xs: "w-3.5 h-3.5",
        sm: "w-4 h-4",
        md: "w-5 h-5",
        lg: "w-6 h-6",
        xl: "w-7 h-7"
      };
      return y[t.size] || y.md;
    }), g = i(() => {
      const y = {
        xs: "w-2.5 h-2.5",
        sm: "w-3 h-3",
        md: "w-3.5 h-3.5",
        lg: "w-4 h-4",
        xl: "w-5 h-5"
      };
      return y[t.size] || y.md;
    }), w = i(() => {
      const y = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg"
      };
      return y[t.size] || y.md;
    }), z = i(() => {
      const y = {
        xs: "text-xs",
        sm: "text-xs",
        md: "text-xs",
        lg: "text-sm",
        xl: "text-base"
      };
      return y[t.size] || y.md;
    }), h = i(() => {
      const y = {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded",
        lg: "rounded-lg",
        full: "rounded-full"
      };
      return y[t.rounded] || y.md;
    }), m = i(() => {
      const y = {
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
      return y[t.color] || y.primary;
    }), d = i(() => t.error ? o.value || t.indeterminate ? "bg-red-500 border-red-500" : "border-red-500 hover:border-red-600" : o.value || t.indeterminate ? m.value.checked : t.disabled ? "border-color-3 bg-color-2" : m.value.unchecked);
    return (y, c) => (r(), a("div", {
      class: u(["relative", e.margin])
    }, [
      f("label", {
        class: u([
          "inline-flex items-start gap-3 cursor-pointer select-none",
          e.disabled ? "opacity-50 cursor-not-allowed" : "",
          e.labelPosition === "left" ? "flex-row-reverse" : ""
        ]),
        onClick: ne(s, ["prevent"])
      }, [
        f("div", {
          class: u([
            "flex-shrink-0 flex items-center justify-center border-2 transition-all duration-200",
            p.value,
            h.value,
            d.value,
            e.disabled ? "cursor-not-allowed" : "cursor-pointer"
          ])
        }, [
          W(we, { name: "scale" }, {
            default: le(() => [
              o.value && !e.indeterminate ? (r(), a("svg", {
                key: 0,
                class: u(["text-white", g.value]),
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [...c[0] || (c[0] = [
                f("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "3",
                  d: "M5 13l4 4L19 7"
                }, null, -1)
              ])], 2)) : v("", !0)
            ]),
            _: 1
          }),
          W(we, { name: "scale" }, {
            default: le(() => [
              e.indeterminate ? (r(), a("svg", {
                key: 0,
                class: u(["text-white", g.value]),
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [...c[1] || (c[1] = [
                f("path", {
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
        e.label || e.description || y.$slots.default ? (r(), a("div", us, [
          e.label || y.$slots.default ? (r(), a("span", {
            key: 0,
            class: u([
              "ui-text-color leading-tight",
              w.value
            ])
          }, [
            P(y.$slots, "default", {}, () => [
              ve(I(e.label), 1)
            ], !0),
            e.required ? (r(), a("span", ds, "*")) : v("", !0)
          ], 2)) : v("", !0),
          e.description ? (r(), a("span", {
            key: 1,
            class: u([
              "ui-text-secondary mt-0.5",
              z.value
            ])
          }, I(e.description), 3)) : v("", !0)
        ])) : v("", !0)
      ], 2),
      e.error ? (r(), a("p", cs, I(typeof e.error == "string" ? e.error : ""), 1)) : v("", !0),
      e.hint && !e.error ? (r(), a("p", fs, I(e.hint), 1)) : v("", !0)
    ], 2));
  }
}, jt = /* @__PURE__ */ fe(gs, [["__scopeId", "data-v-2c11cca3"]]), ms = ["tabindex", "onKeydown"], vs = {
  key: 0,
  class: "flex items-center"
}, ys = ["src", "alt"], ps = { class: "flex items-center gap-1 min-w-0" }, hs = {
  key: 1,
  class: "flex items-center"
}, bs = ["disabled", "onKeydown"], xs = {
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
      const c = {
        small: "px-2 py-1 text-xs min-h-6",
        default: "px-3 py-1.5 text-sm min-h-8",
        large: "px-4 py-2 text-base min-h-10"
      };
      return c[t.size] ? c[t.size] : t.size || c.default;
    }), s = i(() => t.rounded === "none" ? "rounded-none" : t.rounded === "sm" ? "rounded-sm" : t.rounded === "md" ? "rounded-md" : t.rounded === "lg" ? "rounded-lg" : t.rounded === "xl" ? "rounded-xl" : "rounded-full"), p = i(() => {
      if (t.bgColor || t.textColor || t.borderColor) {
        const S = t.bgColor || "bg-gray-100", x = t.textColor || "text-gray-800", $ = t.borderColor ? `border ${t.borderColor}` : "";
        return t.variant === "outlined" ? `bg-transparent ${x} border ${$ || "border-gray-300"}` : `${S} ${x} ${$}`;
      }
      const c = {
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
      }, C = c[t.color];
      return C && C[t.variant] ? C[t.variant] : t.color ? t.color : c.primary.default;
    }), g = i(() => {
      const c = "font-medium";
      return t.textClass ? `${c} ${t.textClass}` : c;
    }), w = i(() => {
      const c = {
        small: "w-3 h-3",
        default: "w-4 h-4",
        large: "w-5 h-5"
      };
      return c[t.size] || c.default;
    }), z = i(() => {
      const c = {
        small: "w-4 h-4",
        default: "w-5 h-5",
        large: "w-6 h-6"
      };
      return `${c[t.size] || c.default} rounded-full object-cover`;
    }), h = i(() => {
      const c = {
        small: "w-4 h-4",
        default: "w-5 h-5",
        large: "w-6 h-6"
      };
      return c[t.size] || c.default;
    }), m = i(() => {
      const c = {
        small: "w-2.5 h-2.5",
        default: "w-3 h-3",
        large: "w-3.5 h-3.5"
      };
      return c[t.size] || c.default;
    }), d = () => {
      !t.disabled && t.clickable && l("click");
    }, y = () => {
      t.disabled || l("close");
    };
    return (c, C) => (r(), a("div", {
      class: u([
        "inline-flex items-center gap-2 transition-all duration-200 ease-in-out select-none",
        o.value,
        p.value,
        s.value,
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
        xe(d, ["enter"]),
        xe(ne(d, ["prevent"]), ["space"])
      ]
    }, [
      c.$slots.prepend || e.avatar || e.prependIcon ? (r(), a("div", vs, [
        P(c.$slots, "prepend", {}, () => [
          e.avatar ? (r(), a("img", {
            key: 0,
            src: e.avatar,
            alt: e.avatarAlt,
            class: u(z.value)
          }, null, 10, ys)) : e.prependIcon ? (r(), _(Fe(e.prependIcon), {
            key: 1,
            class: u(w.value)
          }, null, 8, ["class"])) : (r(), a("svg", {
            key: 2,
            class: u(w.value),
            fill: "none",
            stroke: "currentColor",
            viewBox: "0 0 24 24"
          }, [...C[0] || (C[0] = [
            f("circle", {
              cx: "12",
              cy: "12",
              r: "10"
            }, null, -1),
            f("path", { d: "M12 6v6l4 2" }, null, -1)
          ])], 2))
        ], !0)
      ])) : v("", !0),
      f("div", ps, [
        f("span", {
          class: u(["truncate", g.value])
        }, [
          P(c.$slots, "default", {}, () => [
            ve(I(e.label), 1)
          ], !0)
        ], 2)
      ]),
      c.$slots.append || e.appendIcon || e.closable ? (r(), a("div", hs, [
        P(c.$slots, "append", {}, () => [
          e.closable ? (r(), a("button", {
            key: 0,
            type: "button",
            class: u([
              "inline-flex items-center justify-center rounded-full transition-colors duration-200 hover:bg-black/10 focus:outline-none focus:ring-2 focus:ring-offset-1",
              h.value
            ]),
            disabled: e.disabled,
            onClick: ne(y, ["stop"]),
            onKeydown: [
              xe(ne(y, ["stop"]), ["enter"]),
              xe(ne(y, ["stop", "prevent"]), ["space"])
            ]
          }, [
            (r(), a("svg", {
              class: u(m.value),
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24"
            }, [...C[1] || (C[1] = [
              f("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "2",
                d: "M6 18L18 6M6 6l12 12"
              }, null, -1)
            ])], 2))
          ], 42, bs)) : e.appendIcon ? (r(), _(Fe(e.appendIcon), {
            key: 1,
            class: u(w.value)
          }, null, 8, ["class"])) : v("", !0)
        ], !0)
      ])) : v("", !0)
    ], 42, ms));
  }
}, Nt = /* @__PURE__ */ fe(xs, [["__scopeId", "data-v-87c674ac"]]), ws = ["aria-label"], ks = {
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
      const h = {
        none: "gap-0",
        sm: "gap-1",
        md: "gap-2",
        lg: "gap-3",
        xl: "gap-4"
      };
      return h[t.gap] || h.md;
    }), s = i(() => {
      const h = {
        start: "justify-start",
        center: "justify-center",
        end: "justify-end",
        between: "justify-between",
        around: "justify-around",
        evenly: "justify-evenly"
      };
      return h[t.justify] || h.start;
    }), p = (h, m) => typeof h == "object" && h[t.itemKey] ? h[t.itemKey] : typeof h == "object" && h.id ? h.id : m, g = (h) => typeof h == "string" ? h : typeof h == "object" ? h[t.itemText] || h.text || h.label || h.name || "" : String(h), w = (h, m) => {
      l("chip-click", { groupName: t.groupName, chip: h, index: m });
    }, z = (h, m) => {
      const d = [...t.chips];
      d.splice(m, 1), l("chip-close", { chip: h, index: m }), l("update:chips", d);
    };
    return (h, m) => (r(), a("div", {
      class: u([
        "flex flex-wrap",
        o.value,
        s.value,
        e.containerClass
      ]),
      role: "group",
      "aria-label": e.ariaLabel
    }, [
      (r(!0), a(ie, null, me(e.chips, (d, y) => (r(), _(K(Nt), {
        key: p(d, y),
        label: g(d),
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
        onClick: (c) => w(d, y),
        onClose: (c) => z(d, y)
      }, Ye({ _: 2 }, [
        h.$slots.chip ? {
          name: "default",
          fn: le((c) => [
            P(h.$slots, "chip", Se({ ref_for: !0 }, { ...c, chip: d, index: y }), void 0, !0)
          ]),
          key: "0"
        } : void 0,
        h.$slots.prepend ? {
          name: "prepend",
          fn: le((c) => [
            P(h.$slots, "prepend", Se({ ref_for: !0 }, { ...c, chip: d, index: y }), void 0, !0)
          ]),
          key: "1"
        } : void 0,
        h.$slots.append ? {
          name: "append",
          fn: le((c) => [
            P(h.$slots, "append", Se({ ref_for: !0 }, { ...c, chip: d, index: y }), void 0, !0)
          ]),
          key: "2"
        } : void 0
      ]), 1032, ["label", "variant", "color", "size", "rounded", "clickable", "closable", "disabled", "avatar", "avatar-alt", "prepend-icon", "append-icon", "chip-class", "text-class", "bg-color", "text-color", "border-color", "onClick", "onClose"]))), 128))
    ], 10, ws));
  }
}, Rt = /* @__PURE__ */ fe(ks, [["__scopeId", "data-v-045fbbbb"]]), Ss = {
  class: /* @__PURE__ */ u(["flex-1", "flex", "items-center", "gap-2", "justify-between", "w-full", "h-full"])
}, Cs = ["placeholder", "disabled", "readonly", "onBlur"], $s = {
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
    rounded: { type: String, default: () => $e("DatePicker", "rounded") },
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
    const l = t, o = e, s = ye("parentDir", ""), p = ye("parentLang", "");
    ye("formContext", null);
    const g = i(() => o.dir || s), w = i(() => o.lang || p), z = i(() => o.enableTimePicker !== void 0 ? o.enableTimePicker : o.type === "datetime" || o.type === "datetime-local"), h = /^\d{4}-\d{2}-\d{2}$/, m = (B) => {
      if (B instanceof Date) return isNaN(B.getTime()) ? null : B;
      if (B == null || B === "") return null;
      if (typeof B == "string" && h.test(B)) {
        const [Z, ge, he] = B.split("-").map(Number);
        return new Date(Z, ge - 1, he);
      }
      const F = new Date(B);
      return isNaN(F.getTime()) ? null : F;
    }, d = (B) => {
      const F = m(B);
      if (!F) return null;
      const Z = (ge) => String(ge).padStart(2, "0");
      return `${F.getFullYear()}-${Z(F.getMonth() + 1)}-${Z(F.getDate())}`;
    }, y = (B) => z.value ? B : d(B), c = i(() => {
      const B = ["modelValue", "label", "dir", "placeholder", "prepend", "append", "disabled", "readonly", "required", "clearable", "errorMessages", "rounded", "size", "border", "textColor", "bg", "width", "hint", "lang", "rules", "error", "errorMessage", "messages", "hideDetails", "id", "height", "margin", "hover", "focus", "bgColorVariant", "borderColorVariant", "textColorVariant", "labelTextSize", "iconType", "labelTextColor"], F = {};
      return B.forEach((Z) => {
        Z in o && (F[Z] = o[Z]);
      }), F;
    }), C = M(!1), S = M(o.modelValue), x = M(""), $ = M(null), R = M(null), A = M(null), T = M(!1), G = M(!1), J = M({ position: "fixed", zIndex: 9999 }), V = () => {
      if (!R.value) return;
      const B = R.value.getBoundingClientRect();
      J.value = {
        position: "fixed",
        top: `${B.bottom + 4}px`,
        left: `${B.left}px`,
        zIndex: 9999
      };
    }, X = () => {
      C.value || (V(), C.value = !0, l("open"));
    }, re = (B, F) => {
      if (!B) return "";
      const Z = m(B);
      if (!Z) return "";
      const ge = Z.getFullYear(), he = String(Z.getMonth() + 1).padStart(2, "0"), Ie = String(Z.getDate()).padStart(2, "0"), Ee = String(Z.getHours()).padStart(2, "0"), ke = String(Z.getMinutes()).padStart(2, "0");
      String(Z.getSeconds()).padStart(2, "0");
      let O = F.replace("yyyy", ge).replace("MM", he).replace("dd", Ie);
      return z.value && (O += ` ${Ee}:${ke}`), O;
    }, N = (B, F) => {
      if (!B) return null;
      const Z = B.split(" "), ge = Z[0], he = Z[1];
      let Ie = null;
      const Ee = F.includes("/") ? "/" : F.includes("-") ? "-" : "/", ke = ge.split(Ee);
      if (F.startsWith("dd") ? ke.length >= 3 && (Ie = new Date(ke[2], ke[1] - 1, ke[0])) : F.startsWith("MM") ? ke.length >= 3 && (Ie = new Date(ke[2], ke[0] - 1, ke[1])) : F.startsWith("yyyy") && ke.length >= 3 && (Ie = new Date(ke[0], ke[1] - 1, ke[2])), Ie && he && z.value) {
        const O = he.split(":");
        O.length >= 2 && (Ie.setHours(parseInt(O[0], 10) || 0), Ie.setMinutes(parseInt(O[1], 10) || 0), O.length === 3 && Ie.setSeconds(parseInt(O[2], 10) || 0));
      }
      return Ie;
    }, U = i(() => {
      if (!o.modelValue) return "";
      if (o.range) {
        if (!Array.isArray(o.modelValue)) return "";
        const [B, F] = o.modelValue;
        return !B || !F ? "" : `${re(B, o.format)} - ${re(F, o.format)}`;
      }
      return re(o.modelValue, o.format);
    });
    pe(() => o.modelValue, (B) => {
      S.value = Array.isArray(B) ? B.map(m) : m(B), x.value = U.value;
    }, { immediate: !0 }), pe(S, (B) => {
      B && m(B) && !T.value && Pe(() => {
        x.value = re(B, o.format);
      });
    });
    const ee = (B) => {
    }, L = (B) => {
      T.value = !0, x.value = B.target.value;
      const F = o.format.includes("/") ? "/" : o.format.includes("-") ? "-" : "/", Z = x.value.split(" ")[0].split(F);
      if (Z.length === 3 && Z.every((ge) => ge.length > 0)) {
        let ge;
        if (o.format.startsWith("dd") || o.format.startsWith("MM") ? ge = Z[2] : o.format.startsWith("yyyy") && (ge = Z[0]), ge && ge.length === 4) {
          const he = N(x.value, o.format);
          he && !isNaN(he.getTime()) && (S.value = new Date(he.getTime()));
        }
      }
    }, H = () => {
      G.value = !0, X();
    }, ae = () => {
      G.value = !1;
      const B = T.value;
      if (T.value = !1, !B) {
        x.value = U.value;
        return;
      }
      if (!x.value) {
        j();
        return;
      }
      const F = N(x.value, o.format);
      F && !isNaN(F.getTime()) ? (x.value = re(F, o.format), l("update:modelValue", y(F)), l("change", y(F)), S.value = F) : x.value = U.value;
    }, q = (B) => {
      S.value = B;
      const F = o.range && Array.isArray(B) ? B.map(y) : y(B);
      l("update:modelValue", F), l("change", F), o.range ? Array.isArray(B) && B[0] && B[1] && (x.value = `${re(B[0], o.format)} - ${re(B[1], o.format)}`, o.closeOnSelect && k()) : (x.value = re(B, o.format), o.closeOnSelect && k());
    }, k = () => {
      C.value && (C.value = !1, l("close"));
    }, b = (B) => {
      const F = A.value;
      return !F || !B ? !1 : typeof B.composedPath == "function" ? B.composedPath().includes(F) : B.target instanceof Node && F.contains(B.target);
    }, D = (B) => {
      b(B) || k();
    }, j = () => {
      S.value = null, x.value = "", T.value = !1, l("update:modelValue", null), l("change", null), l("clear");
    };
    return n({
      close: k,
      open: X,
      clear: j
    }), (B, F) => Me((r(), a("div", {
      ref_key: "containerRef",
      ref: R,
      class: u(["relative", e.width, e.margin])
    }, [
      W(K(Ue), Se(c.value, {
        "model-value": U.value,
        "onUpdate:modelValue": ee,
        "onClick:clear": j,
        dir: g.value,
        lang: w.value,
        label: e.label,
        prepend: e.prepend || "calendar",
        append: e.append,
        isOpen: C.value,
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
        control: le(({ attrs: Z, events: ge }) => [
          f("div", Ss, [
            Me(f("input", {
              ref_key: "inputRef",
              ref: $,
              "onUpdate:modelValue": F[0] || (F[0] = (he) => x.value = he),
              type: "text",
              placeholder: G.value ? e.placeholder : "",
              disabled: e.disabled,
              readonly: e.range,
              class: u([
                "w-full bg-transparent outline-none border-none",
                "placeholder:text-gray-400",
                "focus:outline-none",
                "cursor-text"
              ]),
              onClick: F[1] || (F[1] = ne(() => {
              }, ["stop"])),
              onInput: L,
              onFocus: H,
              onBlur: (he) => {
                ae(), ge.blur(he);
              }
            }, null, 40, Cs), [
              [yt, x.value]
            ])
          ])
        ]),
        prepend: le(() => [...F[3] || (F[3] = [])]),
        _: 1
      }, 16, ["model-value", "dir", "lang", "label", "prepend", "append", "isOpen", "size", "disabled", "required", "bg", "border", "text-color", "rounded", "width", "hint", "persistent-hint", "rules"]),
      (r(), _(Ge, { to: "body" }, [
        W(we, { name: "fade" }, {
          default: le(() => [
            C.value ? (r(), a("div", {
              key: 0,
              ref_key: "panelRef",
              ref: A,
              class: u([
                "w-fit",
                e.menuClass
              ]),
              style: se({ ...J.value, ...e.menuStyle })
            }, [
              W(K(Xt), {
                modelValue: S.value,
                "onUpdate:modelValue": [
                  F[2] || (F[2] = (Z) => S.value = Z),
                  q
                ],
                inline: "",
                placeholder: e.placeholder,
                range: e.range,
                "auto-apply": e.range ? !1 : e.autoApply,
                "multi-calendars": e.multiCalendars,
                "enable-time-picker": z.value,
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
      [K(Lt), D]
    ]);
  }
}, Tt = /* @__PURE__ */ fe($s, [["__scopeId", "data-v-70ec1351"]]), zs = ["aria-disabled", "onKeydown"], Bs = ["id", "accept", "multiple", "disabled", "readonly", "required"], Is = { class: "w-full flex items-center gap-2 sm:gap-3 flex-wrap" }, Vs = { class: "" }, Ts = { class: "text-xs text-input-text mt-1 hidden sm:block" }, Ms = {
  key: 0,
  class: "mt-2 space-y-2"
}, Ls = {
  key: 0,
  class: "w-10 h-10 overflow-hidden rounded-md border border-color-2 flex-shrink-0"
}, As = ["src"], Ps = { class: "min-w-0" }, Ds = { class: "text-sm text-input-text truncate" }, Os = { class: "text-xs text-input-text opacity-80" }, Es = ["onClick"], js = {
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
    const t = e, l = n, o = M(null), s = M(!0), p = M(""), g = M([]), w = M([]), z = i(() => {
      const N = Array.isArray(t.errorMessages) ? t.errorMessages : [], U = Array.isArray(w.value) ? w.value : [];
      return [...N, ...U];
    });
    pe(
      () => t.modelValue,
      (N) => {
        g.value = h(N);
      },
      { immediate: !0 }
    );
    function h(N) {
      return (Array.isArray(N) ? N : []).map((ee) => ({ file: ee.file ?? ee, preview: ee.preview ?? null, _id: m() }));
    }
    function m() {
      return Math.random().toString(36).slice(2);
    }
    const d = i(() => [
      "w-full h-full flex items-center justify-between",
      "gap-2 sm:gap-3 px-2 sm:px-3",
      "cursor-pointer select-none transition",
      "bg-input-background"
    ]), y = i(() => {
      const N = t.accept && t.accept.length ? t.accept : "any file";
      return `${t.multiple ? "Upload multiple " : "Upload "}(${N}) • Max ${t.maxSizeMB}MB each`;
    });
    function c() {
      t.disabled || t.readonly || o.value?.click();
    }
    function C(N) {
      if (!N.target.files) return;
      const U = Array.from(N.target.files);
      A(U), N.target.value = "";
    }
    function S() {
      t.disabled || (s.value = !0);
    }
    function x() {
      t.disabled || (s.value = !0);
    }
    function $() {
      s.value = !1;
    }
    function R(N) {
      if (s.value = !1, t.disabled) return;
      const U = N.dataTransfer, ee = U ? Array.from(U.files || []) : [];
      l("drop", ee), A(ee);
    }
    function A(N) {
      w.value = [];
      const U = [], ee = t.maxSizeMB * 1024 * 1024, L = V(t.accept);
      for (const q of N) {
        if (q.size > ee) {
          w.value.push(`${q.name} exceeds ${t.maxSizeMB}MB`), l("error", { type: "size", file: q });
          continue;
        }
        if (L.size && !X(q, L)) {
          w.value.push(`${q.name} type not allowed`), l("error", { type: "type", file: q });
          continue;
        }
        U.push(q);
      }
      if (!U.length) return;
      const H = U.map((q) => ({ file: q, preview: T(q), _id: m() })), ae = t.multiple ? g.value.concat(H) : H.slice(0, 1);
      g.value = ae, l("select", U), l("update:modelValue", ae.map((q) => ({ file: q.file, preview: q.preview }))), l("change", ae.map((q) => q.file));
    }
    function T(N) {
      if (!G(N)) return null;
      try {
        return URL.createObjectURL(N);
      } catch {
        return null;
      }
    }
    function G(N) {
      return /^image\//.test(N.type);
    }
    function J(N) {
      const U = g.value.splice(N, 1);
      l("remove", U[0]?.file), l("update:modelValue", g.value.map((ee) => ({ file: ee.file, preview: ee.preview }))), l("change", g.value.map((ee) => ee.file));
    }
    function V(N) {
      const U = /* @__PURE__ */ new Set();
      return N && N.split(",").map((ee) => ee.trim()).filter(Boolean).forEach((ee) => U.add(ee.toLowerCase())), U;
    }
    function X(N, U) {
      if (!U || !U.size) return !0;
      const ee = N.type.toLowerCase(), L = N.name.toLowerCase().split(".").pop();
      for (const H of U)
        if (H.includes("/")) {
          const [ae, q] = H.split("/"), [k, b] = ee.split("/");
          if (q === "*") {
            if (ae === k) return !0;
          } else if (H === ee)
            return !0;
        } else if (H.startsWith(".") && L && H.slice(1) === L)
          return !0;
      return !1;
    }
    function re(N) {
      if (N < 1024) return `${N} B`;
      const U = N / 1024;
      return U < 1024 ? `${U.toFixed(1)} KB` : `${(U / 1024).toFixed(2)} MB`;
    }
    return (N, U) => {
      const ee = be("Icon"), L = be("Button");
      return r(), a("div", {
        class: u([p.value, e.width])
      }, [
        W(K(Ue), Se(N.$props, {
          "persistent-hint": !!e.hint,
          error: z.value.length > 0,
          "is-open": s.value,
          clearable: !1
        }), {
          control: le(({ attrs: H }) => [
            f("div", {
              class: u(d.value),
              "aria-disabled": e.disabled,
              role: "button",
              tabindex: "0",
              onClick: c,
              onKeydown: [
                xe(ne(c, ["prevent"]), ["enter"]),
                xe(ne(c, ["prevent"]), ["space"])
              ],
              onDragenter: ne(S, ["prevent"]),
              onDragover: ne(x, ["prevent"]),
              onDragleave: ne($, ["prevent"]),
              onDrop: ne(R, ["prevent"])
            }, [
              f("input", {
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
                onChange: C
              }, null, 40, Bs),
              f("div", Is, [
                W(ee, {
                  name: "arrow-up-tray",
                  size: "16"
                }),
                f("div", Vs, [
                  U[0] || (U[0] = f("div", { class: "text-sm text-input-text truncate" }, [
                    f("span", { class: "font-medium" }, "Click to upload"),
                    ve(" or drag and drop ")
                  ], -1)),
                  f("div", Ts, I(y.value), 1)
                ])
              ]),
              W(L, {
                type: "button",
                size: "xs",
                disabled: e.disabled,
                rounded: e.rounded,
                class: "px-3 py-1.5 text-sm text-primaryText"
              }, {
                default: le(() => [...U[1] || (U[1] = [
                  ve(" Browse ", -1)
                ])]),
                _: 1
              }, 8, ["disabled", "rounded"])
            ], 42, zs)
          ]),
          _: 1
        }, 16, ["persistent-hint", "error", "is-open"]),
        g.value.length ? (r(), a("div", Ms, [
          (r(!0), a(ie, null, me(g.value, (H, ae) => (r(), a("div", {
            key: H._id,
            class: u(["flex items-center gap-3 p-2 border bg-color-1 ", e.border, e.rounded ? K(Ce)[e.rounded] : "rounded-md"])
          }, [
            e.showPreview && G(H.file) ? (r(), a("div", Ls, [
              f("img", {
                src: H.preview,
                alt: "preview",
                class: "w-full h-full object-cover",
                loading: "lazy"
              }, null, 8, As)
            ])) : v("", !0),
            f("div", Ps, [
              f("div", Ds, I(H.file.name), 1),
              f("div", Os, I(re(H.file.size)), 1)
            ]),
            f("button", {
              type: "button",
              class: "text-input-text hover:text-input-focus",
              onClick: (q) => J(ae)
            }, [...U[2] || (U[2] = [
              f("svg", {
                xmlns: "http://www.w3.org/2000/svg",
                fill: "none",
                viewBox: "0 0 24 24",
                "stroke-width": "1.5",
                stroke: "currentColor",
                class: "size-5"
              }, [
                f("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  d: "M6 18 18 6M6 6l12 12"
                })
              ], -1)
            ])], 8, Es)
          ], 2))), 128))
        ])) : v("", !0)
      ], 2);
    };
  }
}, Ns = ["disabled"], Rs = ["disabled"], Us = { class: "flex items-center w-full h-full" }, Hs = {
  key: 0,
  class: "flex flex-col border-r border-color-3 h-full"
}, Fs = ["disabled"], qs = ["disabled"], Ws = ["value", "placeholder", "disabled", "readonly", "onBlur", "onFocus"], Ks = {
  key: 3,
  class: "flex flex-col border-l border-color-3 h-full"
}, Gs = ["disabled"], Ys = ["disabled"], Xs = {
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
    rounded: { type: String, default: () => $e("InputNumber", "rounded") },
    size: { type: String, default: () => $e("InputNumber", "size") },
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
      default: "left",
      validator: (e) => ["left", "center", "right"].includes(e)
    },
    mouseWheel: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "change", "blur", "focus"],
  setup(e, { expose: n, emit: t }) {
    const l = t, o = e, s = ye("parentDir", ""), p = ye("parentLang", ""), g = i(() => o.dir || s), w = i(() => o.lang || p), z = i(() => {
      const b = ["modelValue", "label", "dir", "placeholder", "prepend", "append", "disabled", "readonly", "required", "clearable", "errorMessages", "rounded", "size", "border", "textColor", "bg", "width", "hint", "lang", "rules", "error", "errorMessage", "messages", "hideDetails", "id", "height", "margin", "hover", "focus", "bgColorVariant", "borderColorVariant", "textColorVariant", "labelTextSize", "iconType", "labelTextColor"], D = {};
      return b.forEach((j) => {
        j in o && (D[j] = o[j]);
      }), D;
    }), h = M(null), m = M(!1), d = M(null), y = M(null), c = i(() => {
      if (o.modelValue === null || o.modelValue === "" || o.modelValue === void 0)
        return null;
      const b = parseFloat(o.modelValue);
      return isNaN(b) ? null : b;
    }), C = i(() => c.value !== null && c.value <= o.min), S = i(() => c.value !== null && c.value >= o.max), x = i(() => ({
      left: "text-left",
      center: "text-center",
      right: "text-right"
    })[o.align] || "text-left"), $ = i(() => {
      const b = {
        xs: { button: "w-6 h-6", icon: "12", stackedButton: "px-1.5", stackedIcon: "10", affix: "text-xs px-1" },
        sm: { button: "w-7 h-7", icon: "14", stackedButton: "px-2", stackedIcon: "12", affix: "text-sm px-1.5" },
        md: { button: "w-8 h-8", icon: "16", stackedButton: "px-2.5", stackedIcon: "14", affix: "text-sm px-2" },
        lg: { button: "w-9 h-9", icon: "18", stackedButton: "px-3", stackedIcon: "16", affix: "text-base px-2" },
        xl: { button: "w-10 h-10", icon: "20", stackedButton: "px-3.5", stackedIcon: "18", affix: "text-lg px-2.5" }
      };
      return b[o.size] || b.md;
    }), R = i(() => {
      if (c.value === null) return "";
      let b = c.value;
      if (o.precision !== void 0 ? b = b.toFixed(o.precision) : b = String(b), o.thousandSeparator) {
        const D = o.thousandSeparator === !0 ? "," : o.thousandSeparator, j = b.split(".");
        j[0] = j[0].replace(/\B(?=(\d{3})+(?!\d))/g, D), b = j.join(o.decimalSeparator);
      } else o.decimalSeparator !== "." && (b = b.replace(".", o.decimalSeparator));
      return b;
    }), A = i(() => o.label && (!m.value || R.value) ? "" : o.placeholder), T = (b) => {
      if (b === "" || b === null || b === void 0) return null;
      let D = String(b);
      if (o.thousandSeparator) {
        const B = o.thousandSeparator === !0 ? "," : o.thousandSeparator;
        D = D.split(B).join("");
      }
      o.decimalSeparator !== "." && (D = D.replace(o.decimalSeparator, "."));
      const j = parseFloat(D);
      return isNaN(j) ? null : j;
    }, G = (b) => b === null ? null : Math.min(Math.max(b, o.min), o.max), J = (b) => b === null || o.precision === void 0 ? b : parseFloat(b.toFixed(o.precision)), V = (b) => {
      if (b === "-" || b === o.decimalSeparator || b === "-" + o.decimalSeparator)
        return;
      const D = T(b);
      m.value || ee(D);
    }, X = (b) => {
      m.value = !1;
      const D = b.target.value;
      let j = T(D);
      j !== null && (j = G(j), j = J(j)), l("update:modelValue", j), l("blur", b), l("change", j);
    }, re = (b) => {
      m.value = !0, l("focus", b);
    }, N = (b) => {
      if (o.disabled || o.readonly) return;
      b.key === "ArrowUp" ? (b.preventDefault(), L()) : b.key === "ArrowDown" ? (b.preventDefault(), H()) : b.key === "Enter" && X(b);
      const D = ["Backspace", "Delete", "Tab", "Escape", "Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"], j = /^[0-9]$/.test(b.key), B = b.key === o.decimalSeparator || b.key === ".", F = b.key === "-" && o.allowNegative, Z = b.ctrlKey || b.metaKey;
      !D.includes(b.key) && !j && !B && !F && !Z && b.preventDefault();
    }, U = (b) => {
      !o.mouseWheel || o.disabled || o.readonly || !m.value || (b.preventDefault(), b.deltaY < 0 ? L() : H());
    }, ee = (b) => {
      b !== null && (b = G(b), b = J(b)), l("update:modelValue", b), l("change", b);
    }, L = () => {
      if (o.disabled || o.readonly || S.value) return;
      let b = (c.value ?? 0) + o.step;
      b = G(b), b = J(b), l("update:modelValue", b), l("change", b);
    }, H = () => {
      if (o.disabled || o.readonly || C.value) return;
      let b = (c.value ?? 0) - o.step;
      b = G(b), b = J(b), l("update:modelValue", b), l("change", b);
    }, ae = (b) => {
      o.disabled || o.readonly || (y.value = setTimeout(() => {
        d.value = setInterval(() => {
          b === "increment" ? L() : H();
        }, 75);
      }, 400));
    }, q = () => {
      y.value && (clearTimeout(y.value), y.value = null), d.value && (clearInterval(d.value), d.value = null);
    }, k = () => {
      l("update:modelValue", null), l("change", null);
    };
    return n({
      focus: () => h.value?.focus(),
      blur: () => h.value?.blur(),
      select: () => h.value?.select(),
      increment: L,
      decrement: H
    }), (b, D) => {
      const j = be("Icon");
      return r(), _(K(Ue), Se(z.value, {
        "model-value": R.value,
        "onUpdate:modelValue": V,
        "onClick:clear": k,
        dir: g.value,
        lang: w.value,
        readonly: e.readonly,
        disabled: e.disabled,
        clearable: e.clearable,
        focused: m.value
      }), Ye({
        control: le(({ attrs: B, events: F }) => [
          f("div", Us, [
            e.showControls && e.controlsPosition === "stacked-left" ? (r(), a("div", Hs, [
              f("button", {
                type: "button",
                disabled: e.disabled || S.value,
                class: u([
                  "flex-1 flex items-center justify-center transition-colors",
                  "hover:bg-color-3 border-b border-color-3",
                  $.value.stackedButton,
                  e.disabled || S.value ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                ]),
                onClick: L,
                onMousedown: D[4] || (D[4] = (Z) => ae("increment")),
                onMouseup: q,
                onMouseleave: q
              }, [
                W(j, {
                  name: "chevron-up",
                  size: $.value.stackedIcon
                }, null, 8, ["size"])
              ], 42, Fs),
              f("button", {
                type: "button",
                disabled: e.disabled || C.value,
                class: u([
                  "flex-1 flex items-center justify-center transition-colors",
                  "hover:bg-color-3",
                  $.value.stackedButton,
                  e.disabled || C.value ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                ]),
                onClick: H,
                onMousedown: D[5] || (D[5] = (Z) => ae("decrement")),
                onMouseup: q,
                onMouseleave: q
              }, [
                W(j, {
                  name: "chevron-down",
                  size: $.value.stackedIcon
                }, null, 8, ["size"])
              ], 42, qs)
            ])) : v("", !0),
            e.prefix ? (r(), a("span", {
              key: 1,
              class: u(["ui-text-secondary select-none", $.value.affix])
            }, I(e.prefix), 3)) : v("", !0),
            f("input", {
              ref_key: "inputRef",
              ref: h,
              value: R.value,
              type: "text",
              inputmode: "decimal",
              placeholder: A.value,
              disabled: e.disabled,
              readonly: e.readonly,
              class: u([
                "flex-1 w-full bg-transparent outline-none border-none",
                "placeholder:text-gray-400",
                x.value,
                e.disabled ? "cursor-not-allowed" : "",
                e.readonly ? "cursor-default" : ""
              ]),
              onInput: D[6] || (D[6] = (Z) => V(Z.target.value)),
              onBlur: (Z) => {
                X(Z), F.blur?.(Z);
              },
              onFocus: (Z) => {
                re(Z), F.focus?.(Z);
              },
              onKeydown: N,
              onWheel: U
            }, null, 42, Ws),
            e.suffix ? (r(), a("span", {
              key: 2,
              class: u(["ui-text-secondary select-none", $.value.affix])
            }, I(e.suffix), 3)) : v("", !0),
            e.showControls && e.controlsPosition === "stacked-right" ? (r(), a("div", Ks, [
              f("button", {
                type: "button",
                disabled: e.disabled || S.value,
                class: u([
                  "flex-1 flex items-center justify-center transition-colors",
                  "hover:bg-color-3 border-b border-color-3",
                  $.value.stackedButton,
                  e.disabled || S.value ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                ]),
                onClick: L,
                onMousedown: D[7] || (D[7] = (Z) => ae("increment")),
                onMouseup: q,
                onMouseleave: q
              }, [
                W(j, {
                  name: "chevron-up",
                  size: $.value.stackedIcon
                }, null, 8, ["size"])
              ], 42, Gs),
              f("button", {
                type: "button",
                disabled: e.disabled || C.value,
                class: u([
                  "flex-1 flex items-center justify-center transition-colors",
                  "hover:bg-color-3",
                  $.value.stackedButton,
                  e.disabled || C.value ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                ]),
                onClick: H,
                onMousedown: D[8] || (D[8] = (Z) => ae("decrement")),
                onMouseup: q,
                onMouseleave: q
              }, [
                W(j, {
                  name: "chevron-down",
                  size: $.value.stackedIcon
                }, null, 8, ["size"])
              ], 42, Ys)
            ])) : v("", !0)
          ])
        ]),
        _: 2
      }, [
        e.showControls && e.controlsPosition === "sides" ? {
          name: "prepend",
          fn: le(() => [
            f("button", {
              type: "button",
              disabled: e.disabled || C.value,
              class: u([
                "flex items-center justify-center transition-colors",
                "hover:bg-color-3 rounded-l",
                $.value.button,
                e.disabled || C.value ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
              ]),
              onClick: H,
              onMousedown: D[0] || (D[0] = (B) => ae("decrement")),
              onMouseup: q,
              onMouseleave: q,
              onTouchstart: D[1] || (D[1] = ne((B) => ae("decrement"), ["prevent"])),
              onTouchend: q
            }, [
              W(j, {
                name: "minus",
                size: $.value.icon
              }, null, 8, ["size"])
            ], 42, Ns)
          ]),
          key: "0"
        } : void 0,
        e.showControls && e.controlsPosition === "sides" ? {
          name: "append",
          fn: le(() => [
            f("button", {
              type: "button",
              disabled: e.disabled || S.value,
              class: u([
                "flex items-center justify-center transition-colors",
                "hover:bg-color-3 rounded-r",
                $.value.button,
                e.disabled || S.value ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
              ]),
              onClick: L,
              onMousedown: D[2] || (D[2] = (B) => ae("increment")),
              onMouseup: q,
              onMouseleave: q,
              onTouchstart: D[3] || (D[3] = ne((B) => ae("increment"), ["prevent"])),
              onTouchend: q
            }, [
              W(j, {
                name: "plus",
                size: $.value.icon
              }, null, 8, ["size"])
            ], 42, Rs)
          ]),
          key: "1"
        } : void 0
      ]), 1040, ["model-value", "dir", "lang", "readonly", "disabled", "clearable", "focused"]);
    };
  }
}, Js = { class: "flex items-center w-full gap-0" }, Qs = {
  key: 0,
  class: "text-sm ui-text-secondary whitespace-nowrap px-2"
}, Zs = ["type", "value", "placeholder"], _s = {
  key: 1,
  class: "text-sm ui-text-secondary whitespace-nowrap px-2"
}, ei = {
  key: 2,
  class: "animate-spin h-4 w-4",
  fill: "none",
  viewBox: "0 0 24 24"
}, bt = {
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
    const l = e, o = ye("parentDir", ""), s = ye("parentLang", ""), p = i(() => l.dir || o), g = i(() => l.lang || s), w = M(!1), z = i(() => w.value ? "text" : "password"), h = i(() => {
      const J = ["label", "hint", "persistentHint", "disabled", "readonly", "required", "error", "errorMessages", "clearable", "size", "id", "prepend", "append", "isOpen", "bg", "border", "textColor", "rounded", "dir", "lang", "width", "rules", "errorMessage", "messages", "hideDetails", "height", "margin", "hover", "focus", "bgColorVariant", "borderColorVariant", "textColorVariant", "labelTextSize", "iconType", "labelTextColor"], V = {};
      return J.forEach((X) => {
        X in l && (V[X] = l[X]);
      }), V;
    }), m = t, d = M(null), y = M(null), c = M(!1), C = i(() => l.id || `input-${Math.random().toString(36).substr(2, 9)}`), S = i(() => [
      "w-full bg-transparent outline-none border-none",
      "placeholder:text-gray-400",
      "focus:outline-none"
    ]), x = (J) => {
      const V = J.target.value;
      m("update:modelValue", V);
    }, $ = (J) => {
      c.value = !0, m("focus", J);
    }, R = (J) => {
      c.value = !1, m("blur", J);
    }, A = (J) => {
      m("enter", l.modelValue);
    }, T = () => {
      m("update:modelValue", ""), m("clear"), d.value?.focus();
    };
    return n({ focus: () => {
      d.value?.focus();
    }, clear: T }), (J, V) => {
      const X = be("Icon");
      return r(), a("div", {
        ref_key: "containerRef",
        ref: y,
        class: u(["relative", e.containerClass, e.width])
      }, [
        W(K(Ue), Se(h.value, {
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
          id: C.value,
          prepend: e.prepend,
          append: e.append,
          "is-open": c.value,
          "onClick:clear": T,
          bg: e.bg,
          border: e.border,
          "text-color": e.textColor,
          rounded: e.rounded,
          dir: p.value,
          lang: g.value,
          width: e.width,
          rules: e.rules
        }), Ye({
          control: le(({ attrs: re, events: N }) => [
            f("div", Js, [
              e.prefix ? (r(), a("span", Qs, I(e.prefix), 1)) : v("", !0),
              f("input", Se({
                ref_key: "inputRef",
                ref: d
              }, re, pt(N, !0), {
                type: e.type === "password" ? z.value : e.type,
                value: e.modelValue,
                placeholder: c.value && !e.modelValue ? e.placeholder : "",
                class: S.value,
                onInput: x,
                onKeydown: xe(A, ["enter"]),
                onFocus: $,
                onBlur: R
              }), null, 16, Zs),
              e.suffix ? (r(), a("span", _s, I(e.suffix), 1)) : v("", !0)
            ])
          ]),
          _: 2
        }, [
          e.loading || e.type === "password" ? {
            name: "append",
            fn: le(() => [
              e.type === "password" && w.value ? (r(), _(X, {
                key: 0,
                onClick: V[0] || (V[0] = (re) => w.value = !1),
                size: K(je)[e.size],
                name: "eye",
                type: e.iconType == "outline" ? "outline" : "solid"
              }, null, 8, ["size", "type"])) : v("", !0),
              e.type === "password" && !w.value ? (r(), _(X, {
                key: 1,
                onClick: V[1] || (V[1] = (re) => w.value = !0),
                size: K(je)[e.size],
                name: "eye-slash",
                type: e.iconType == "outline" ? "outline" : "solid"
              }, null, 8, ["size", "type"])) : v("", !0),
              e.loading ? (r(), a("svg", ei, [...V[2] || (V[2] = [
                f("circle", {
                  class: "opacity-25",
                  cx: "12",
                  cy: "12",
                  r: "10",
                  stroke: "currentColor",
                  "stroke-width": "4"
                }, null, -1),
                f("path", {
                  class: "opacity-75",
                  fill: "currentColor",
                  d: "M4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 0 1 4 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                }, null, -1)
              ])])) : v("", !0)
            ]),
            key: "0"
          } : void 0
        ]), 1040, ["model-value", "label", "hint", "persistent-hint", "disabled", "readonly", "required", "error", "error-messages", "clearable", "size", "id", "prepend", "append", "is-open", "bg", "border", "text-color", "rounded", "dir", "lang", "width", "rules"])
      ], 2);
    };
  }
}, ti = ["value", "placeholder"], li = {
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
    const l = e, o = ye("parentDir", ""), s = ye("parentLang", ""), p = i(() => l.dir || o), g = i(() => l.lang || s), w = t, z = M(null), h = M(null), m = M(!1);
    let d = null;
    const y = i(() => l.id || `search-${Math.random().toString(36).substr(2, 9)}`), c = i(() => [
      "w-full bg-transparent outline-none border-none",
      "placeholder:text-gray-400",
      "focus:outline-none"
    ]), C = (T) => {
      const G = T.target.value;
      w("update:modelValue", G), clearTimeout(d), d = setTimeout(() => {
        w("input", G), w("search", G);
      }, l.debounce);
    }, S = (T) => {
      m.value = !0, w("focus", T);
    }, x = (T) => {
      m.value = !1, w("blur", T);
    }, $ = (T) => {
      w("enter", l.modelValue), w("search", l.modelValue);
    }, R = () => {
      w("update:modelValue", ""), w("clear"), z.value?.focus();
    }, A = () => {
      z.value?.focus();
    };
    return Te(() => {
      clearTimeout(d);
    }), n({ focus: A, clear: R }), (T, G) => (r(), a("div", {
      ref_key: "containerRef",
      ref: h,
      class: u(["relative", e.containerClass, e.width])
    }, [
      W(K(Ue), {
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
        id: y.value,
        prepend: e.prepend,
        append: e.append,
        "is-open": m.value,
        "onClick:clear": R,
        bg: e.bg,
        border: e.border,
        "text-color": e.textColor,
        rounded: e.rounded,
        dir: p.value,
        lang: g.value,
        width: e.width,
        rules: e.rules
      }, Ye({
        control: le(({ attrs: J, events: V }) => [
          f("input", Se({
            ref_key: "inputRef",
            ref: z
          }, J, pt(V, !0), {
            type: "search",
            value: e.modelValue,
            placeholder: m.value && !e.modelValue || !e.label && !e.modelValue ? e.placeholder : "",
            class: c.value,
            onInput: C,
            onKeydown: xe($, ["enter"]),
            onFocus: S,
            onBlur: x
          }), null, 16, ti)
        ]),
        _: 2
      }, [
        e.loading ? {
          name: "append",
          fn: le(() => [
            G[0] || (G[0] = f("svg", {
              class: "animate-spin h-4 w-4",
              fill: "none",
              viewBox: "0 0 24 24"
            }, [
              f("circle", {
                class: "opacity-25",
                cx: "12",
                cy: "12",
                r: "10",
                stroke: "currentColor",
                "stroke-width": "4"
              }),
              f("path", {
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
}, ni = /* @__PURE__ */ fe(li, [["__scopeId", "data-v-d672028c"]]), ri = {
  class: /* @__PURE__ */ u(["flex", "items-center", "gap-2", "justify-between", "w-full", "h-full"])
}, ai = ["id", "disabled", "required", "dir", "placeholder"], oi = {
  key: 0,
  class: /* @__PURE__ */ u(["absolute left-0 right-8 px-3 truncate pointer-events-none text-gray-400"])
}, si = {
  key: 1,
  class: /* @__PURE__ */ u(["absolute left-0 right-8 px-3 truncate pointer-events-none"])
}, ii = {
  key: 2,
  class: "absolute inset-y-0 left-3 right-14 flex items-center gap-1 overflow-hidden"
}, ui = { class: "truncate max-w-[100px]" }, di = { class: "p-1.5" }, ci = {
  key: 0,
  class: /* @__PURE__ */ u(["px-2.5 py-1.5 ui-text-secondary text-center text-sm rounded-lg"])
}, fi = ["onMousedown"], gi = { class: "flex items-center gap-2 w-full" }, mi = {
  key: 1,
  class: "flex-1"
}, vi = {
  key: 2,
  xmlns: "http://www.w3.org/2000/svg",
  fill: "none",
  viewBox: "0 0 24 24",
  "stroke-width": "2",
  stroke: "text-input-text",
  class: "w-4 h-4"
}, yi = {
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
    rounded: { type: String, default: () => $e("Select", "rounded") },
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
    const l = t, o = M(""), s = M(null), p = M(null), g = M(null), w = M({ position: "fixed" });
    M("");
    const z = M(!1), h = M(!1), m = M(null), d = M([]);
    M([]);
    const y = e, c = ye("parentDir", ""), C = ye("parentLang", ""), S = ye("formContext", null), x = ye("api", null), $ = i(() => y.dir || c), R = i(() => y.lang || C), A = i(() => {
      const O = ["modelValue", "label", "dir", "placeholder", "prepend", "append", "disabled", "readonly", "required", "clearable", "multiple", "errorMessages", "rounded", "size", "border", "textColor", "bg", "width", "hint", "lang", "rules", "error", "errorMessage", "messages", "hideDetails", "id", "height", "margin", "hover", "focus", "bgColorVariant", "borderColorVariant", "textColorVariant", "labelTextSize", "iconType", "labelTextColor"], Q = {};
      return O.forEach((de) => {
        de in y && (Q[de] = y[de]);
      }), Q;
    }), T = M(!1), G = i(() => y.url && d.value.length > 0 ? d.value : y.items), J = async () => {
      if (y.url && !(y.cacheItems && d.value.length > 0)) {
        h.value = !0, m.value = null;
        try {
          let O;
          if (x)
            O = await x.get(y.url);
          else {
            const ce = await fetch(y.url);
            if (!ce.ok) throw new Error(`HTTP error! status: ${ce.status}`);
            O = { data: await ce.json() };
          }
          const Q = O.data;
          let de = null;
          if (Array.isArray(Q))
            de = Q;
          else if (Q.data && Array.isArray(Q.data))
            de = Q.data;
          else if (Q.items && Array.isArray(Q.items))
            de = Q.items;
          else if (Q.results && Array.isArray(Q.results))
            de = Q.results;
          else
            for (const ce in Q)
              if (Array.isArray(Q[ce])) {
                de = Q[ce];
                break;
              }
          if (!de)
            throw new Error("No array found in response");
          d.value = de;
        } catch (O) {
          console.error("Error fetching items:", O), m.value = O.message || "Failed to load items";
        } finally {
          h.value = !1;
        }
      }
    };
    Le(() => {
      y.eager && y.url && J();
    });
    const V = (O) => {
      z.value = !0, l("focus", O);
    }, X = (O) => {
      z.value = !1, l("blur", O);
    }, re = (O) => {
      l("update:modelValue", O);
    }, N = (O) => {
      l("enter", y.modelValue), l("search", y.modelValue);
    }, U = () => {
      Z(), s.value?.focus();
    }, ee = i(() => [
      "bg-transparent outline-none border-none flex-1 min-w-0 max-w-auto",
      "placeholder:text-neutral-300",
      "focus:outline-none",
      // For multiple select with badges, make input flexible to fit remaining space
      y.multiple && L.value.length > 0 ? "flex-1 min-w-0" : "w-full",
      !y.multiple && H.value && !o.value ? "text-transparent" : "",
      y.searchable ? "cursor-text" : "no-caret invisible cursor-pointer"
    ]), L = i(() => y.multiple ? Array.isArray(y.modelValue) ? y.modelValue : [] : y.modelValue !== null && y.modelValue !== void 0 ? [y.modelValue] : []), H = i(() => {
      const O = G.value.find((Q) => String(k(Q)) === String(y.modelValue));
      return O ? q(O) : "";
    });
    i(() => y.multiple ? L.value.length > 0 ? `${L.value.length} selected` : "" : H.value);
    const ae = i(() => o.value ? G.value.filter((O) => q(O).toLowerCase().includes(o.value.toLowerCase())) : G.value), q = (O) => O ? typeof O == "string" || typeof O == "number" ? O.toString() : typeof y.itemTitle == "function" ? y.itemTitle(O) : O[y.itemTitle] || "" : "", k = (O) => {
      if (!O) return "";
      if (typeof O == "string" || typeof O == "number") return O;
      if (typeof y.itemValue == "function") return y.itemValue(O);
      const Q = O[y.itemValue];
      return Q !== void 0 ? Q : O;
    }, b = (O) => {
      const Q = G.value.find((de) => String(k(de)) === String(O));
      return Q ? q(Q) : O.toString();
    }, D = (O) => L.value.some((Q) => String(Q) === String(O)), j = (O) => {
      const Q = y.returnObject ? O : k(O);
      if (y.multiple) {
        let de = [...L.value];
        const ce = k(O), Ae = de.findIndex((Be) => String(Be) === String(ce));
        Ae > -1 ? de.splice(Ae, 1) : de.push(ce), l("update:modelValue", de);
      } else
        l("update:modelValue", Q), l("change", Q), l("select", O), T.value = !1, o.value = "";
    }, B = (O) => {
      if (!y.multiple) {
        Ee();
        return;
      }
      Ee();
    }, F = (O) => {
      if (y.multiple) {
        const Q = L.value.filter((de) => String(de) !== String(O));
        l("update:modelValue", Q), l("change", Q);
      }
    }, Z = () => {
      const O = y.multiple ? [] : "";
      l("update:modelValue", O), l("change", O), l("clear");
    }, ge = async () => {
      y.disabled || T.value || (T.value = !0, y.url && !y.eager && await J(), l("open"), y.searchable && Pe(() => {
        s.value?.focus();
      }));
    }, he = async () => {
      y.disabled || (T.value ? (T.value = !1, l("close"), o.value = "") : await ge());
    }, Ie = () => {
      y.searchable && !T.value && ge();
    }, Ee = () => {
      if (T.value = !1, o.value = "", S?.validateOn?.value) {
        const O = S.validateOn.value;
        (O === "blur" || Array.isArray(O) && O.includes("blur")) && Pe(() => {
        });
      }
      l("close");
    };
    pe(T, async (O) => {
      if (!O) {
        o.value = "";
        return;
      }
      await Pe(), ke();
    });
    function ke() {
      if (!p.value) return;
      const O = p.value.getBoundingClientRect(), Q = 4, de = window.innerHeight - O.bottom - Q, ce = O.top - Q, Ae = 80, Be = de < Ae && ce > de;
      w.value = {
        position: "fixed",
        left: `${O.left}px`,
        width: y.dropdownWidth || `${O.width}px`,
        zIndex: 9999,
        overflowY: "auto",
        ...Be ? {
          bottom: `${window.innerHeight - O.top + Q}px`,
          maxHeight: `${Math.min(ce, 240)}px`
        } : {
          top: `${O.bottom + Q}px`,
          maxHeight: `${Math.max(Math.min(de, 240), Ae)}px`
        }
      };
    }
    return n({
      close: Ee,
      open: () => he(),
      clear: Z,
      refresh: J,
      focus: () => {
        y.searchable && T.value && s.value?.focus();
      }
    }), (O, Q) => {
      const de = be("Icon");
      return Me((r(), a("div", {
        ref_key: "triggerRef",
        ref: p,
        class: u(["relative group", e.width, e.margin])
      }, [
        W(K(Ue), Se(A.value, {
          "model-value": e.modelValue,
          "onUpdate:modelValue": re,
          dir: $.value,
          lang: R.value,
          label: e.label,
          prepend: e.prepend,
          append: e.append,
          isOpen: T.value,
          focused: z.value,
          size: e.size,
          onClick: he,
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
          "onClick:clear": U
        }), {
          control: le(({ attrs: ce, events: Ae }) => [
            f("div", ri, [
              Me(f("input", {
                ref_key: "searchInputRef",
                ref: s,
                "onUpdate:modelValue": Q[0] || (Q[0] = (Be) => o.value = Be),
                id: ce.id,
                disabled: ce.disabled,
                required: ce.required,
                dir: ce.dir,
                type: "text",
                size: "1",
                placeholder: z.value && !o.value && !H.value || !o.value && !e.label ? e.placeholder : "",
                class: u(ee.value),
                onClick: ne(ge, ["stop"]),
                onInput: Ie,
                onFocus: V,
                onBlur: X,
                onKeydown: xe(N, ["enter"])
              }, null, 42, ai), [
                [yt, o.value]
              ]),
              !H.value && !e.multiple && !o.value && !e.label ? (r(), a("div", oi, I(e.placeholder), 1)) : v("", !0),
              H.value && !e.multiple && !o.value ? (r(), a("div", si, I(H.value), 1)) : v("", !0),
              e.multiple && L.value.length > 0 ? (r(), a("div", ii, [
                L.value.length < 2 ? (r(!0), a(ie, { key: 0 }, me(L.value, (Be) => (r(), a("div", { key: Be }, [
                  f("div", {
                    class: u(["px-2 py-0.5 text-xs flex items-center gap-1 border border-dashed whitespace-nowrap", e.textColor, e.border, e.rounded ? K(Ce)[e.rounded] : ""])
                  }, [
                    f("div", ui, I(b(Be)), 1),
                    W(de, {
                      onClick: ne((qe) => F(Be), ["stop"]),
                      name: "x-mark",
                      type: "outline",
                      size: "10",
                      color: "text-current"
                    }, null, 8, ["onClick"])
                  ], 2)
                ]))), 128)) : (r(), a("div", {
                  key: 1,
                  class: u(["px-2 py-0.5 text-xs flex items-center gap-1 border border-dashed whitespace-nowrap flex-shrink-0", e.textColor, e.border, e.rounded ? K(Ce)[e.rounded] : ""])
                }, [
                  f("div", null, I(L.value.length) + " selected", 1)
                ], 2))
              ])) : v("", !0)
            ])
          ]),
          append: le(() => [
            e.append ? (r(), _(de, {
              key: 1,
              name: e.append,
              type: "outline",
              size: "16",
              color: "text-input-border"
            }, null, 8, ["name"])) : (r(), _(de, {
              key: 0,
              name: "chevron-down",
              type: "outline",
              size: "16",
              color: "text-input-border",
              class: u(["transition-transform duration-200", T.value ? "rotate-180" : ""])
            }, null, 8, ["class"]))
          ]),
          _: 1
        }, 16, ["model-value", "dir", "lang", "label", "prepend", "append", "isOpen", "focused", "size", "disabled", "readonly", "required", "bg", "border", "text-color", "rounded", "width", "hint", "persistent-hint", "rules"]),
        (r(), _(Ge, { to: "body" }, [
          W(we, { name: "fade" }, {
            default: le(() => [
              T.value ? (r(), a("div", {
                key: 0,
                ref_key: "dropdownRef",
                ref: g,
                class: u([
                  "shadow-lg z-[9999] overflow-hidden",
                  e.bg ?? "ui-bg-color",
                  e.border ? "border " + e.border : "border border-color",
                  e.rounded ? K(Ce)[e.rounded] : "rounded-lg",
                  e.menuClass
                ]),
                style: se({ ...w.value, ...e.menuStyle })
              }, [
                f("ul", di, [
                  ae.value.length === 0 ? (r(), a("li", ci, [
                    P(O.$slots, "no-data", {}, () => [
                      Q[2] || (Q[2] = ve("No items found", -1))
                    ], !0)
                  ])) : v("", !0),
                  (r(!0), a(ie, null, me(ae.value, (ce, Ae) => (r(), a("li", {
                    key: k(ce),
                    onMousedown: (Be) => {
                      Be.preventDefault(), j(ce);
                    },
                    class: u([
                      "px-2.5 py-1.5 cursor-pointer transition flex items-center text-sm rounded-lg ui-text-color",
                      D(k(ce)) ? e.selectedItemClass || "bg-primary/10 text-primary font-medium" : e.itemClass || "hover:bg-color-1",
                      e.itemHoverClass
                    ])
                  }, [
                    P(O.$slots, "item", {
                      item: ce,
                      index: Ae,
                      selected: D(k(ce))
                    }, () => [
                      f("div", gi, [
                        e.multiple ? (r(), _(K(jt), {
                          key: 0,
                          "model-value": D(k(ce)),
                          value: Ae,
                          label: q(ce),
                          required: !1,
                          error: !1,
                          onClick: Q[1] || (Q[1] = ne(() => {
                          }, ["stop"]))
                        }, null, 8, ["model-value", "value", "label"])) : v("", !0),
                        e.multiple ? v("", !0) : (r(), a("span", mi, I(q(ce)), 1)),
                        !e.multiple && D(k(ce)) ? (r(), a("svg", vi, [...Q[3] || (Q[3] = [
                          f("path", {
                            "stroke-linecap": "round",
                            "stroke-linejoin": "round",
                            d: "M4.5 12.75l6 6 9-13.5"
                          }, null, -1)
                        ])])) : v("", !0)
                      ])
                    ], !0)
                  ], 42, fi))), 128))
                ])
              ], 6)) : v("", !0)
            ]),
            _: 3
          })
        ]))
      ], 2)), [
        [K(Lt), [B, { ignore: [g.value] }]]
      ]);
    };
  }
}, pi = /* @__PURE__ */ fe(yi, [["__scopeId", "data-v-d5cc3458"]]), hi = ["value", "placeholder", "rows", "maxlength"], bi = {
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
    const l = e, o = ye("parentDir", ""), s = ye("parentLang", ""), p = i(() => l.dir || o), g = i(() => l.lang || s), w = t, z = M(null), h = M(null), m = M(!1), d = i(() => l.id || `input-${Math.random().toString(36).substr(2, 9)}`), y = i(() => [
      "w-full bg-transparent outline-none border-none",
      "placeholder:text-gray-400",
      "focus:outline-none"
    ]), c = (A) => {
      const T = A.target.value;
      w("update:modelValue", T);
    }, C = (A) => {
      m.value = !0, w("focus", A);
    }, S = (A) => {
      m.value = !1, w("blur", A);
    }, x = (A) => {
      w("enter", l.modelValue);
    }, $ = () => {
      w("update:modelValue", ""), w("clear"), z.value?.focus();
    };
    return n({ focus: () => {
      z.value?.focus();
    }, clear: $ }), (A, T) => (r(), a("div", {
      ref_key: "containerRef",
      ref: h,
      class: u(["relative", e.containerClass, e.width])
    }, [
      W(K(Ue), Se(A.$props, {
        "model-value": e.modelValue,
        error: !!e.error || e.errorMessages.length > 0,
        clearable: e.clearable && !e.loading,
        id: d.value,
        "is-open": m.value,
        "onClick:clear": $,
        dir: p.value,
        lang: g.value,
        rules: e.rules
      }), Ye({
        control: le(({ attrs: G, events: J }) => [
          f("textarea", Se({
            ref_key: "inputRef",
            ref: z
          }, G, pt(J, !0), {
            type: "text",
            value: e.modelValue,
            placeholder: m.value && !e.modelValue ? e.placeholder : "",
            class: y.value,
            rows: e.rows,
            maxlength: e.maxlength,
            onInput: c,
            onKeydown: xe(x, ["enter"]),
            onFocus: C,
            onBlur: S
          }), null, 16, hi)
        ]),
        _: 2
      }, [
        e.loading ? {
          name: "append",
          fn: le(() => [
            T[0] || (T[0] = f("svg", {
              class: "animate-spin h-4 w-4",
              fill: "none",
              viewBox: "0 0 24 24"
            }, [
              f("circle", {
                class: "opacity-25",
                cx: "12",
                cy: "12",
                r: "10",
                stroke: "currentColor",
                "stroke-width": "4"
              }),
              f("path", {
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
}, xi = /* @__PURE__ */ fe(bi, [["__scopeId", "data-v-f4b34525"]]), wi = {
  UiButton: yl,
  UiRadio: $l,
  UiRadioGroup: Tl,
  UiRadioItem: Pl,
  UiSwitch: Ul,
  UiAppBar: Ql,
  UiAvatar: Dt,
  UiBadge: _l,
  UiBanner: un,
  UiBreadcrumbs: hn,
  UiCard: wn,
  UiConfirmDialog: Bn,
  UiDivider: Tn,
  UiDrawer: En,
  UiDropdown: Rn,
  UiDropdownItem: Wn,
  UiExpansion: ar,
  UiFooter: zr,
  UiForm: Br,
  UiGroupCard: Tr,
  UiLayout: Ar,
  UiSplitLayout: Pr,
  UiNavBar: Gr,
  UiOverlay: Yr,
  UiPagination: da,
  UiProgress: ya,
  UiProgressCircular: Ot,
  UiSideBar: Ua,
  UiSideBarItem: Et,
  UiSkeleton: Ya,
  UiSnackbar: eo,
  UiSpinner: no,
  UiThemeToggle: Do,
  UiTimeline: yo,
  UiTimelineItem: ko,
  UiTab: Vo,
  UiToolbar: Oo,
  UiTable: jo,
  UiTableHead: No,
  UiTableBody: Ro,
  UiTableRow: Ho,
  UiTh: Yo,
  UiTd: Xo,
  UiTableEmpty: es,
  UiTableSkeleton: ts,
  UiBase: Ue,
  UiCheckbox: jt,
  UiChip: Nt,
  UiChipGroup: Rt,
  UiDatepicker: Tt,
  UiDatePicker: Tt,
  UiFile: js,
  UiInputNumber: Xs,
  UiInputText: bt,
  UiSearchInput: ni,
  UiSelect: pi,
  UiTextarea: xi,
  UiIcon: Qe
}, ki = {
  install(e) {
    for (const [n, t] of Object.entries(wi)) {
      e.component(n, t);
      const l = n.replace(/^Ui/, "");
      e.component(l, t);
    }
  }
};
function Ii(e) {
  const n = i(
    () => typeof e == "boolean" ? e : Oe.value
  ), t = i(() => n.value ? "rtl" : "ltr");
  return { isRtl: n, rtlClass: t };
}
const Mt = ol(), Vi = {
  install(e, n = {}) {
    il(n), e.provide("snackbar", Mt), e.config.globalProperties.$snackbar = Mt, e.use(ki), e.use(Jt), e.use(Qt), e.directive("tooltip", rl);
  }
};
export {
  Ql as AppBar,
  Dt as Avatar,
  _l as Badge,
  un as Banner,
  Ue as Base,
  hn as Breadcrumbs,
  yl as Button,
  wn as Card,
  jt as Checkbox,
  Nt as Chip,
  Rt as ChipGroup,
  Bn as ConfirmDialog,
  Tt as DatePicker,
  Tt as Datepicker,
  Tn as Divider,
  En as Drawer,
  Rn as Dropdown,
  Wn as DropdownItem,
  ar as Expansion,
  js as File,
  zr as Footer,
  Br as Form,
  Tr as GroupCard,
  Qe as Icon,
  Xs as InputNumber,
  bt as InputText,
  Ar as Layout,
  Gr as NavBar,
  Yr as Overlay,
  da as Pagination,
  ya as Progress,
  Ot as ProgressCircular,
  $l as Radio,
  Tl as RadioGroup,
  Pl as RadioItem,
  ni as SearchInput,
  pi as Select,
  Ua as SideBar,
  Et as SideBarItem,
  Ya as Skeleton,
  eo as Snackbar,
  no as Spinner,
  Pr as SplitLayout,
  Ul as Switch,
  Vo as Tab,
  jo as Table,
  Ro as TableBody,
  es as TableEmpty,
  No as TableHead,
  Ho as TableRow,
  ts as TableSkeleton,
  Xo as Td,
  xi as Textarea,
  Yo as Th,
  Do as ThemeToggle,
  yo as Timeline,
  ko as TimelineItem,
  Oo as Toolbar,
  Vi as default,
  zi as defineUiConfig,
  $e as getDefault,
  kn as useConfirm,
  tt as useI18n,
  Ii as useRtl,
  ol as useSnackbar,
  Bi as useUiConfig
};
//# sourceMappingURL=index.js.map
