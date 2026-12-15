import { computed as i, ref as V, watch as pe, shallowRef as Yt, triggerRef as kt, readonly as Xt, reactive as st, inject as be, createElementBlock as a, openBlock as r, normalizeClass as c, createCommentVNode as p, createElementVNode as m, renderSlot as M, createBlock as _, unref as H, toDisplayString as I, createTextVNode as he, Fragment as ue, renderList as ve, withModifiers as ae, createVNode as Y, Transition as $e, withCtx as ne, provide as et, toRef as ot, resolveComponent as Se, normalizeStyle as ce, onMounted as Me, onBeforeUnmount as Pe, withDirectives as Ee, vShow as Fe, defineComponent as Ve, useSlots as it, useAttrs as Jt, defineAsyncComponent as ft, normalizeProps as Qt, guardReactiveProps as Zt, resolveDynamicComponent as qe, getCurrentInstance as Pt, toValue as Dt, nextTick as Oe, Teleport as Ye, mergeProps as we, withKeys as Ce, vModelText as ht, createSlots as Xe, onUpdated as _t, isRef as St, createStaticVNode as el, toHandlers as bt } from "vue";
import { vOnClickOutside as Et } from "@vueuse/components";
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
}, gt = V(localStorage.getItem("language") || "en"), nt = () => {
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
}, De = V(!1);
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
}, Re = {
  xs: 14,
  sm: 16,
  md: 18,
  lg: 20,
  xl: 24
}, Be = {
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
    contained: "bg-primary text-white transition-colors hover:bg-primary/60 border border-primary shadow-sm shadow-primary/10",
    outlined: "border border-primary/50 text-primary bg-white transition-colors hover:bg-primary/10 shadow-sm shadow-primary/10",
    text: "text-primary bg-transparent transition-colors hover:text-primary/80",
    tonal: "bg-primary/10 text-primary transition-colors hover:bg-primary/20 shadow-sm shadow-primary/10"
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
function Ot(e) {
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
  document.body.appendChild(n), e.tooltipEl = n, Ot(e);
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
    const u = n.arrowEl;
    switch (u.style.width = "8px", u.style.height = "8px", g) {
      case "top":
        u.style.bottom = "-4px", u.style.left = "50%", u.style.top = "", u.style.right = "", u.style.transform = "translateX(-50%) rotate(225deg)";
        break;
      case "bottom":
        u.style.top = "-4px", u.style.left = "50%", u.style.bottom = "", u.style.right = "", u.style.transform = "translateX(-50%) rotate(45deg)";
        break;
      case "left":
        u.style.right = "-4px", u.style.top = "50%", u.style.left = "", u.style.bottom = "", u.style.transform = "translateY(-50%) rotate(135deg)";
        break;
      case "right":
        u.style.left = "-4px", u.style.top = "50%", u.style.right = "", u.style.bottom = "", u.style.transform = "translateY(-50%) rotate(315deg)";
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
function ul(e, n) {
  e.removeEventListener("mouseover", n.handlers.mouseover), e.removeEventListener("mouseout", n.handlers.mouseout), e.removeEventListener("focusin", n.handlers.focusin), e.removeEventListener("focusout", n.handlers.focusout), e.removeEventListener("click", n.handlers.click), document.removeEventListener("click", n.handlers.docClick), document.removeEventListener("keydown", n.handlers.keydown), n.unwatchLanguage && n.unwatchLanguage(), n.tooltipEl && n.tooltipEl.parentNode && n.tooltipEl.parentNode.removeChild(n.tooltipEl), n.showTimer && window.clearTimeout(n.showTimer), n.hideTimer && window.clearTimeout(n.hideTimer), e.__tooltipState = void 0;
}
const dl = {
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
    ), t.classModifiers = Vt(n.modifiers), Tt(t), Ot(t), t.open && pt(e, t));
  },
  unmounted(e) {
    const n = e.__tooltipState;
    n && ul(e, n);
  }
}, Ke = Yt([]);
let cl = 0, vt = null;
function fl() {
  if (vt)
    return vt;
  const e = (h) => {
    const g = ++cl, k = V(!0), $ = () => {
      k.value = !1, setTimeout(() => {
        const b = Ke.value.findIndex((f) => f.id === g);
        b > -1 && (Ke.value.splice(b, 1), kt(Ke));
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
    return Ke.value.push(y), kt(Ke), y.options.timeout > 0 && setTimeout(() => {
      $();
    }, y.options.timeout), y;
  }, s = {
    snackbars: Ke,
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
function Ie(e, n) {
  const t = lt.components[e];
  return t && t[n] !== void 0 ? t[n] : lt.defaults[n];
}
function Ei() {
  return Xt(lt);
}
const ge = (e, n) => {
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
      default: () => Ie("Button", "variant")
    },
    color: {
      type: String,
      default: () => Ie("Button", "color")
    },
    size: {
      type: String,
      default: () => Ie("Button", "size")
    },
    rounded: {
      type: String,
      default: () => Ie("Button", "rounded")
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
    const { t, setLanguage: l } = be("i18n", { t: (d) => d, setLanguage: () => {
    } }), o = n, s = be("parentLang", ""), h = i(() => g.lang ? g.lang : s), g = e, k = {
      xs: "p-2",
      sm: "p-1.5",
      md: "p-2",
      lg: "p-2.5",
      xl: "p-3"
    }, $ = i(() => Ze[g.color] ? Ze[g.color][g.variant] : Ze.primary[g.variant]), y = i(() => [
      "inline-flex items-center justify-center font-medium transition-all select-none",
      g.padding ? k[g.size] : g.icon ? "" : xt[g.size],
      Be[g.rounded],
      $.value,
      g.block ? "w-full" : "",
      h.value === "dv" ? "dhivehi" : "",
      g.disabled || g.loading ? "opacity-90 cursor-not-allowed" : "cursor-pointer"
    ]), b = (d) => {
      !g.disabled && !g.loading && o("click", d);
    }, f = i(() => {
      if (!g.label)
        return t("buttons.submit", h.value);
      if (g.label.startsWith("buttons.")) {
        const d = t(g.label, h.value);
        if (d !== g.label)
          return d;
      }
      return g.label;
    });
    return (d, u) => (r(), a("button", {
      class: c(y.value),
      disabled: e.disabled || e.loading,
      onClick: b
    }, [
      d.$slots.prepend || e.prependIcon || e.loading ? (r(), a("span", yl, [
        e.loading ? (r(), a("span", pl)) : p("", !0),
        e.loading ? p("", !0) : M(d.$slots, "prepend", { key: 1 }, () => [
          e.prependIcon ? (r(), _(H(_e), {
            key: 0,
            name: e.prependIcon,
            type: "outline",
            size: H(Re)[g.size],
            color: "text-current",
            strokeWidth: e.strokeWidth,
            class: c(e.iconClass)
          }, null, 8, ["name", "size", "strokeWidth", "class"])) : p("", !0)
        ], !0)
      ])) : p("", !0),
      m("span", hl, [
        M(d.$slots, "default", {}, () => [
          e.icon ? (r(), _(H(_e), {
            key: 0,
            name: e.icon,
            type: e.strokeWidth !== "" && e.strokeWidth != null ? "outline" : "mini",
            size: H(Re)[g.size],
            color: "text-current",
            strokeWidth: e.strokeWidth,
            class: c(e.iconClass)
          }, null, 8, ["name", "type", "size", "strokeWidth", "class"])) : p("", !0),
          e.icon ? p("", !0) : (r(), a("div", bl, I(f.value), 1))
        ], !0)
      ]),
      d.$slots.append || e.appendIcon ? (r(), a("span", xl, [
        M(d.$slots, "append", {}, () => [
          e.appendIcon ? (r(), _(H(_e), {
            key: 0,
            name: e.appendIcon,
            type: "outline",
            size: H(Re)[g.size],
            class: c(e.iconClass),
            stroke: "currentColor",
            color: "text-current",
            strokeWidth: e.strokeWidth
          }, null, 8, ["name", "size", "class", "strokeWidth"])) : p("", !0)
        ], !0)
      ])) : p("", !0)
    ], 10, vl));
  }
}, kl = /* @__PURE__ */ ge(wl, [["__scopeId", "data-v-8d7ce2a7"]]), Sl = {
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
    const t = e, l = n, o = V(null), s = i(() => t.items.map((w) => typeof w != "object" || w === null ? {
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
    }), d = i(() => {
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
    }), u = (w, z) => {
      const x = z || t.disabled;
      return t.error ? h(w) ? "border-red-500 text-red-500" : "border-red-500 hover:border-red-600" : x ? h(w) ? "border-gray-400 text-gray-400 cursor-not-allowed" : "border-gray-300 bg-gray-100 dark:bg-gray-800 cursor-not-allowed" : h(w) ? d.value.selected : d.value.unselected;
    }, C = (w) => {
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
        he(I(e.groupLabel) + " ", 1),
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
        (r(!0), a(ue, null, ve(s.value, (x, O) => (r(), a("label", {
          key: x.value,
          class: c([
            "inline-flex items-start gap-3 cursor-pointer select-none group",
            x.disabled || e.disabled ? "opacity-50 cursor-not-allowed" : "",
            e.labelPosition === "left" ? "flex-row-reverse" : ""
          ]),
          onClick: ae((D) => !x.disabled && !e.disabled && g(x.value), ["prevent"])
        }, [
          m("div", {
            class: c([
              "relative flex-shrink-0 flex items-center justify-center rounded-full border-2 transition-all duration-200",
              k.value,
              u(x.value, x.disabled)
            ])
          }, [
            Y($e, { name: "scale" }, {
              default: ne(() => [
                h(x.value) ? (r(), a("div", {
                  key: 0,
                  class: c([
                    "rounded-full bg-current transition-all duration-200",
                    $.value,
                    C(x.disabled)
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
            }, I(x.label), 3)) : p("", !0),
            x.description ? (r(), a("span", {
              key: 1,
              class: c([
                "ui-text-secondary mt-0.5",
                f.value
              ])
            }, I(x.description), 3)) : p("", !0)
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
        he(" " + I(typeof e.error == "string" ? e.error : "Please select an option"), 1)
      ])) : p("", !0),
      e.hint && !e.error ? (r(), a("p", Vl, I(e.hint), 1)) : p("", !0)
    ], 2));
  }
}, Ml = /* @__PURE__ */ ge(Tl, [["__scopeId", "data-v-5aa3c31e"]]), Ll = ["aria-label"], Al = {
  key: 0,
  class: "text-red-500 ml-0.5"
}, Pl = {
  key: 1,
  class: "mt-2 text-sm text-red-500 flex items-center gap-1"
}, Dl = {
  key: 2,
  class: "mt-2 text-sm ui-text-secondary"
}, El = {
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
        he(I(e.label) + " ", 1),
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
        he(" " + I(typeof e.error == "string" ? e.error : "Please select an option"), 1)
      ])) : p("", !0),
      e.hint && !e.error ? (r(), a("p", Dl, I(e.hint), 1)) : p("", !0)
    ], 10, Ll));
  }
}, Ol = {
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
      const u = {
        xs: "w-3.5 h-3.5",
        sm: "w-4 h-4",
        md: "w-5 h-5",
        lg: "w-6 h-6",
        xl: "w-7 h-7"
      };
      return u[t.size] || u.md;
    }), k = i(() => {
      const u = {
        xs: "w-1.5 h-1.5",
        sm: "w-2 h-2",
        md: "w-2.5 h-2.5",
        lg: "w-3 h-3",
        xl: "w-3.5 h-3.5"
      };
      return u[t.size] || u.md;
    }), $ = i(() => {
      const u = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg"
      };
      return u[t.size] || u.md;
    }), y = i(() => {
      const u = {
        xs: "text-xs",
        sm: "text-xs",
        md: "text-xs",
        lg: "text-sm",
        xl: "text-base"
      };
      return u[t.size] || u.md;
    }), b = i(() => {
      const u = {
        primary: { selected: "border-primary", unselected: "border-color-3 hover:border-primary" },
        success: { selected: "border-green-500", unselected: "border-color-3 hover:border-green-500" },
        warning: { selected: "border-yellow-500", unselected: "border-color-3 hover:border-yellow-500" },
        danger: { selected: "border-red-500", unselected: "border-color-3 hover:border-red-500" },
        info: { selected: "border-blue-500", unselected: "border-color-3 hover:border-blue-500" }
      };
      return u[t.color] || u.primary;
    }), f = i(() => {
      const u = {
        primary: "bg-primary",
        success: "bg-green-500",
        warning: "bg-yellow-500",
        danger: "bg-red-500",
        info: "bg-blue-500"
      };
      return u[t.color] || u.primary;
    }), d = i(() => t.disabled ? s.value ? "border-gray-400 cursor-not-allowed" : "border-gray-300 bg-gray-100 dark:bg-gray-800 cursor-not-allowed" : s.value ? b.value.selected : b.value.unselected);
    return (u, C) => (r(), a("label", {
      class: c([
        "inline-flex items-start gap-3 cursor-pointer select-none group",
        e.disabled ? "opacity-50 cursor-not-allowed" : "",
        e.labelPosition === "left" ? "flex-row-reverse" : "",
        e.margin
      ]),
      onClick: C[0] || (C[0] = ae((w) => !e.disabled && h(), ["prevent"]))
    }, [
      m("div", {
        class: c([
          "relative flex-shrink-0 flex items-center justify-center rounded-full border-2 transition-all duration-200",
          g.value,
          d.value
        ])
      }, [
        Y($e, { name: "scale" }, {
          default: ne(() => [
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
      e.label || e.description || u.$slots.default ? (r(), a("div", Ol, [
        e.label || u.$slots.default ? (r(), a("span", {
          key: 0,
          class: c([
            "ui-text-primary leading-tight transition-colors",
            $.value,
            e.disabled ? "" : "group-hover:text-primary"
          ])
        }, [
          M(u.$slots, "default", {}, () => [
            he(I(e.label), 1)
          ], !0),
          e.required ? (r(), a("span", jl, "*")) : p("", !0)
        ], 2)) : p("", !0),
        e.description ? (r(), a("span", {
          key: 1,
          class: c([
            "ui-text-secondary mt-0.5",
            y.value
          ])
        }, I(e.description), 3)) : p("", !0)
      ])) : p("", !0)
    ], 2));
  }
}, Rl = /* @__PURE__ */ ge(Nl, [["__scopeId", "data-v-d7324604"]]), Ul = {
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
    }), d = i(() => {
      const w = {
        primary: "bg-primary",
        success: "bg-green-500",
        warning: "bg-yellow-500",
        danger: "bg-red-500",
        info: "bg-blue-500"
      };
      return w[t.color] || w.primary;
    }), u = i(() => {
      const w = {
        primary: "text-primary",
        success: "text-green-500",
        warning: "text-yellow-500",
        danger: "text-red-500",
        info: "text-blue-500"
      };
      return w[t.color] || w.primary;
    }), C = i(() => t.error ? o.value ? "bg-red-500" : "bg-red-200 dark:bg-red-900/30" : t.disabled || t.loading ? o.value ? "bg-gray-400 dark:bg-gray-600" : "bg-gray-200 dark:bg-gray-700" : o.value ? d.value : "bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600");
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
        onClick: ae(s, ["prevent"])
      }, [
        m("div", {
          class: c([
            "relative inline-flex flex-shrink-0 transition-colors duration-200 ease-in-out rounded-full",
            h.value,
            C.value,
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
            Y($e, { name: "fade" }, {
              default: ne(() => [
                o.value && !e.loading && e.showIcons ? (r(), a("svg", {
                  key: 0,
                  class: c([$.value, u.value]),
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
            Y($e, { name: "fade" }, {
              default: ne(() => [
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
              he(I(e.label), 1)
            ], !0),
            e.required ? (r(), a("span", Wl, "*")) : p("", !0)
          ], 2)) : p("", !0),
          e.description ? (r(), a("span", {
            key: 1,
            class: c([
              "ui-text-secondary mt-0.5",
              f.value
            ])
          }, I(e.description), 3)) : p("", !0)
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
        he(" " + I(typeof e.error == "string" ? e.error : ""), 1)
      ])) : p("", !0),
      e.hint && !e.error ? (r(), a("p", ql, I(e.hint), 1)) : p("", !0)
    ], 2));
  }
}, Gl = /* @__PURE__ */ ge(Kl, [["__scopeId", "data-v-838475f5"]]), Yl = ["src", "alt"], Xl = { key: 0 }, Jl = {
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
    const t = e, l = n, o = V(!1), s = i(() => {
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
        const O = {
          xs: "w-4 h-4 min-w-[16px]",
          sm: "w-5 h-5 min-w-[20px]",
          md: "w-6 h-6 min-w-[24px]",
          lg: "w-7 h-7 min-w-[28px]",
          xl: "w-8 h-8 min-w-[32px]",
          "2xl": "w-9 h-9 min-w-[36px]"
        };
        return O[t.size] || O.md;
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
    }), d = i(() => {
      const x = {
        success: "bg-success",
        error: "bg-error",
        warning: "bg-warning",
        info: "bg-info",
        primary: "bg-primary",
        secondary: "bg-secondary"
      };
      return x[t.dotColor] || x.success;
    }), u = i(() => ({
      border: "2px solid var(--bg-color)"
    })), C = i(() => {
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
    return (x, O) => {
      const D = Se("Icon");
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
        }, null, 42, Yl)) : e.icon ? (r(), _(D, {
          key: 1,
          name: e.icon,
          size: g[t.size],
          color: "text-current"
        }, null, 8, ["name", "size"])) : e.initials || e.name ? (r(), a("span", {
          key: 2,
          class: c(["uppercase font-semibold", h.value])
        }, I(C.value), 3)) : (r(), _(D, {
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
            d.value,
            e.badge && "flex items-center justify-center text-xs font-bold text-white"
          ]),
          style: ce(u.value)
        }, [
          e.badge ? (r(), a("span", Xl, I(e.badge), 1)) : p("", !0)
        ], 6)) : p("", !0),
        M(x.$slots, "default", {}, void 0, !0)
      ], 6);
    };
  }
}, Nt = /* @__PURE__ */ ge(Jl, [["__scopeId", "data-v-a1aef5d2"]]), Ql = ["dir"], Zl = {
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
    const n = e, t = be("layout", null), l = V(null), o = V(0);
    function s() {
      l.value && (o.value = l.value.getBoundingClientRect().height, t && t.register("appBar", n.id, {
        height: o.value,
        dense: n.dense
      }));
    }
    Me(() => {
      s();
      const S = new ResizeObserver(s);
      l.value && S.observe(l.value), n.collapseOnScroll && window.addEventListener("scroll", k, { passive: !0 }), Pe(() => {
        S.disconnect(), n.collapseOnScroll && window.removeEventListener("scroll", k), t && t.unregister("appBar", n.id);
      });
    });
    let h = 0;
    const g = V("");
    function k() {
      const S = window.scrollY, F = S - h;
      h = S, S > 0 && F > 0 ? g.value = "-translate-y-12 opacity-95" : g.value = "";
    }
    const $ = i(() => n.rtl ? ["actions", "nav", "prepend"] : ["prepend", "nav", "actions"]), y = i(() => n.rtl ? "flex-row-reverse" : "flex-row"), b = i(() => n.rtl ? "mr-2" : ""), f = i(() => n.rtl ? "mr-2" : "ml-2"), d = i(() => {
      const S = n.titleAlign;
      return n.rtl ? {
        center: "justify-center text-center w-full",
        left: "justify-end text-right w-full",
        right: ""
      }[S] : {
        center: "justify-center text-center w-full",
        right: "justify-end text-right w-full",
        left: ""
      }[S];
    }), u = i(
      () => n.rtl ? "hidden md:flex md:mr-6 md:space-x-4 items-center" : "hidden md:flex md:ml-6 md:space-x-4 items-center"
    ), C = i(() => n.rtl ? "space-x-2 space-x-reverse" : "space-x-2"), w = i(() => n.rtl ? "left-0" : "right-0"), z = V(!1), x = () => z.value = !z.value, O = i(() => n.shadow ? n.shadow : n.elevation ? `shadow-${n.elevation}` : ""), D = i(() => typeof n.zIndex == "string" && n.zIndex.startsWith("z-") ? n.zIndex : "z-30"), N = i(() => typeof n.zIndex == "number" ? { zIndex: n.zIndex } : void 0), re = i(() => n.dense ? "py-1" : ""), ee = V(!1);
    return (S, F) => {
      const oe = Se("Icon");
      return r(), a("header", {
        ref_key: "el",
        ref: l,
        "data-component": "appbar",
        dir: e.rtl ? "rtl" : "ltr",
        class: c([
          "w-full flex flex-col transition-transform duration-300 bg-color-1",
          D.value,
          e.fixed ? "fixed top-0 left-0" : e.floating ? "absolute top-0 left-1/2 -translate-x-1/2 rounded-xl shadow-lg" : "relative",
          O.value,
          e.hidden ? "hidden" : "",
          e.color,
          e.bd,
          e.p,
          e.m,
          e.customClass,
          re.value,
          g.value
        ]),
        style: ce([e.customStyle, N.value])
      }, [
        m("div", {
          class: c(["w-full flex items-center justify-between", y.value, e.dense ? "h-12" : "h-16"])
        }, [
          (r(!0), a(ue, null, ve($.value, (E) => (r(), a(ue, { key: E }, [
            E === "prepend" ? (r(), a("div", {
              key: 0,
              class: c(["flex items-center", b.value])
            }, [
              M(S.$slots, "prepend"),
              e.drawer || e.menu ? (r(), a("button", {
                key: 0,
                onClick: F[0] || (F[0] = (j) => S.$emit("toggle-drawer")),
                class: "inline-flex items-center justify-center .vts-pa-2 rounded-md"
              }, [
                M(S.$slots, "drawer-icon", {}, () => [
                  Y(oe, {
                    name: "bars-3",
                    size: "24",
                    color: "text-gray-600"
                  })
                ])
              ])) : p("", !0),
              m("div", {
                class: c(["flex-shrink-0 flex items-center", f.value, d.value])
              }, [
                M(S.$slots, "title", {}, () => [
                  m("span", {
                    class: c(["font-semibold", e.titleClass])
                  }, I(e.title), 3)
                ])
              ], 2)
            ], 2)) : p("", !0),
            E === "nav" ? (r(), a("nav", {
              key: 1,
              class: c(u.value)
            }, [
              M(S.$slots, "nav")
            ], 2)) : p("", !0),
            E === "actions" ? (r(), a("div", {
              key: 2,
              class: c(["flex items-center", C.value])
            }, [
              M(S.$slots, "actions"),
              e.overflowActions.length ? (r(), a("div", Zl, [
                m("button", {
                  onClick: x,
                  class: "p-2 rounded-md hover:bg-black/5 dark:hover:bg-white/10"
                }, [
                  Y(oe, {
                    name: "ellipsis-vertical",
                    size: "20"
                  })
                ]),
                z.value ? (r(), a("div", {
                  key: 0,
                  class: c(["absolute vts-mt-2 w-40 rounded shadow-lg z-50 bg-color-1", w.value])
                }, [
                  m("ul", null, [
                    (r(!0), a(ue, null, ve(e.overflowActions, (j, Q) => (r(), a("li", { key: Q }, [
                      m("button", {
                        onClick: j.onClick,
                        class: "w-full flex gap-2 text-left px-4 py-2 hover:bg-color-2"
                      }, [
                        j.icon ? (r(), a("span", en, [
                          Y(oe, {
                            name: j.icon
                          }, null, 8, ["name"])
                        ])) : p("", !0),
                        he(" " + I(j.label), 1)
                      ], 8, _l)
                    ]))), 128))
                  ])
                ], 2)) : p("", !0)
              ])) : p("", !0),
              M(S.$slots, "append")
            ], 2)) : p("", !0)
          ], 64))), 128))
        ], 2),
        Ee(m("div", tn, [
          m("div", ln, [
            M(S.$slots, "mobile-nav")
          ])
        ], 512), [
          [Fe, ee.value]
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
    }), h = i(() => {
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
    }), k = i(() => {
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
    }), $ = i(() => {
      const C = {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        full: "rounded-full",
        pill: "rounded-full"
      };
      return C[t.rounded] || C.md;
    }), y = i(() => {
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
    }), b = i(() => t.dotColor && {
      primary: "bg-primary",
      secondary: "bg-secondary",
      success: "bg-success",
      error: "bg-error",
      warning: "bg-warning",
      info: "bg-info"
    }[t.dotColor] || "bg-current"), f = i(() => t.uppercase ? "uppercase" : ""), d = (C) => {
      t.clickable && l("click", C);
    }, u = (C) => {
      l("close", C);
    };
    return (C, w) => {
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
        onClick: d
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
        e.content || C.$slots.default ? (r(), a("span", {
          key: 2,
          class: c(f.value)
        }, [
          M(C.$slots, "default", {}, () => [
            he(I(e.content), 1)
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
          onClick: ae(u, ["stop"]),
          class: c([
            "ms-1 flex-shrink-0 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors",
            g.value
          ]),
          "aria-label": "Remove badge"
        }, [
          Y(z, {
            name: "x-mark",
            type: e.iconType,
            size: s.value
          }, null, 8, ["type", "size"])
        ], 2)) : p("", !0)
      ], 6);
    };
  }
}, an = /* @__PURE__ */ ge(rn, [["__scopeId", "data-v-06308207"]]), on = {
  key: 0,
  class: "flex-shrink-0"
}, sn = {
  key: 0,
  fill: "currentColor",
  viewBox: "0 0 20 20",
  class: "h-5 w-5"
}, un = {
  key: 1,
  fill: "currentColor",
  viewBox: "0 0 20 20",
  class: "h-5 w-5"
}, dn = {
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
    rounded: { type: String, default: () => Ie("Banner", "rounded") },
    // none | sm | md | lg
    elevation: { type: Boolean, default: !0 },
    outlined: { type: Boolean, default: !1 },
    dense: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "close", "dismiss"],
  setup(e, { expose: n, emit: t }) {
    const l = e, o = t, s = V(l.modelValue), h = V(100);
    let g = null, k = null;
    pe(() => l.modelValue, (D) => {
      s.value = D, D && l.timeout && x();
    });
    const $ = i(() => l.icon), y = i(() => {
      const D = [
        "w-full relative overflow-hidden",
        l.sticky ? "sticky z-50" : "relative"
      ];
      l.sticky && D.push(l.position === "bottom" ? "bottom-0" : "top-0");
      const N = {
        default: "bg-background border-border text-foreground",
        // Dark mode: a faint tint of the colour on the dark surface, with light text
        info: "bg-blue-50 border-blue-200 text-blue-900 dark:bg-blue-500/10 dark:border-blue-500/30 dark:text-blue-200",
        success: "bg-green-50 border-green-200 text-green-900 dark:bg-green-500/10 dark:border-green-500/30 dark:text-green-200",
        warning: "bg-yellow-50 border-yellow-200 text-yellow-600 dark:bg-yellow-500/10 dark:border-yellow-500/30 dark:text-yellow-200",
        error: "bg-red-50 border-red-200 text-red-900 dark:bg-red-500/10 dark:border-red-500/30 dark:text-red-200"
      };
      return D.push(N[l.variant]), l.outlined ? D.push("border-t-4") : D.push("border-t"), l.elevation && D.push("shadow-md"), D.push(Be[l.rounded]), D;
    }), b = i(() => [
      "flex items-start gap-3",
      l.dense ? "p-3" : "p-4"
    ]), f = i(() => [
      "font-semibold",
      l.dense ? "text-sm" : "text-base"
    ]), d = i(() => [
      l.dense ? "text-xs" : "text-sm",
      "mt-1"
    ]), u = i(() => [
      "flex-shrink-0 rounded-md p-1.5",
      "hover:bg-black/5 dark:hover:bg-white/10",
      "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
      "transition-colors"
    ]), C = i(() => [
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
      s.value = !1, o("update:modelValue", !1), o("close"), O();
    }, x = () => {
      if (!l.timeout) return;
      O();
      const D = Date.now(), N = l.timeout;
      l.showProgress && (k = setInterval(() => {
        const re = Date.now() - D;
        h.value = Math.max(0, 100 - re / N * 100);
      }, 10)), g = setTimeout(() => {
        z(), o("dismiss");
      }, l.timeout);
    }, O = () => {
      g && (clearTimeout(g), g = null), k && (clearInterval(k), k = null), h.value = 100;
    };
    return Me(() => {
      s.value && l.timeout && x();
    }), Pe(() => {
      O();
    }), n({ close: z }), (D, N) => (r(), _($e, {
      "enter-active-class": "transition ease-out duration-300",
      "enter-from-class": "transform translate-y-[-100%] opacity-0",
      "enter-to-class": "transform translate-y-0 opacity-100",
      "leave-active-class": "transition ease-in duration-200",
      "leave-from-class": "transform translate-y-0 opacity-100",
      "leave-to-class": "transform translate-y-[-100%] opacity-0"
    }, {
      default: ne(() => [
        s.value ? (r(), a("div", {
          key: 0,
          class: c(y.value),
          role: "alert"
        }, [
          m("div", {
            class: c(b.value)
          }, [
            D.$slots.prepend || $.value ? (r(), a("div", on, [
              M(D.$slots, "prepend", {}, () => [
                $.value === "info" ? (r(), a("svg", sn, [...N[0] || (N[0] = [
                  m("path", {
                    "fill-rule": "evenodd",
                    d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z",
                    "clip-rule": "evenodd"
                  }, null, -1)
                ])])) : $.value === "success" ? (r(), a("svg", un, [...N[1] || (N[1] = [
                  m("path", {
                    "fill-rule": "evenodd",
                    d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z",
                    "clip-rule": "evenodd"
                  }, null, -1)
                ])])) : $.value === "warning" ? (r(), a("svg", dn, [...N[2] || (N[2] = [
                  m("path", {
                    "fill-rule": "evenodd",
                    d: "M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z",
                    "clip-rule": "evenodd"
                  }, null, -1)
                ])])) : $.value === "error" ? (r(), a("svg", cn, [...N[3] || (N[3] = [
                  m("path", {
                    "fill-rule": "evenodd",
                    d: "M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z",
                    "clip-rule": "evenodd"
                  }, null, -1)
                ])])) : p("", !0)
              ], !0)
            ])) : p("", !0),
            m("div", fn, [
              e.title || D.$slots.title ? (r(), a("div", {
                key: 0,
                class: c(f.value)
              }, [
                M(D.$slots, "title", {}, () => [
                  he(I(e.title), 1)
                ], !0)
              ], 2)) : p("", !0),
              e.message || D.$slots.default ? (r(), a("div", {
                key: 1,
                class: c(d.value)
              }, [
                M(D.$slots, "default", {}, () => [
                  he(I(e.message), 1)
                ], !0)
              ], 2)) : p("", !0)
            ]),
            D.$slots.actions || e.closeable ? (r(), a("div", gn, [
              M(D.$slots, "actions", {}, void 0, !0),
              e.closeable ? (r(), a("button", {
                key: 0,
                onClick: z,
                class: c(u.value),
                "aria-label": "Close banner"
              }, [...N[4] || (N[4] = [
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
            class: c(C.value),
            style: ce(w.value)
          }, null, 6)) : p("", !0)
        ], 2)) : p("", !0)
      ]),
      _: 3
    }));
  }
}, vn = /* @__PURE__ */ ge(mn, [["__scopeId", "data-v-97be5f7f"]]), yn = ["aria-label"], pn = {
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
              onClick: b[0] || (b[0] = ae((d) => $({ label: "Home", href: e.homeHref, icon: e.homeIcon }, 0), ["prevent"])),
              class: c([
                "inline-flex items-center transition-colors",
                h.value,
                "hover:text-primary"
              ])
            }, [
              Y(f, {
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
              }, null, 8, ["name"])) : (r(), a("span", bn, I(e.separator), 1))
            ], 2)
          ])) : p("", !0),
          (r(!0), a(ue, null, ve(e.items, (d, u) => (r(), a("li", {
            key: u,
            class: "flex items-center"
          }, [
            M(y.$slots, "item", {
              item: d,
              index: u,
              isLast: u === e.items.length - 1
            }, () => [
              u !== e.items.length - 1 && !d.disabled ? (r(), a("a", {
                key: 0,
                href: d.href || "#",
                onClick: ae((C) => $(d, u), ["prevent"]),
                class: c([
                  "inline-flex items-center gap-2 transition-colors",
                  h.value,
                  "hover:text-primary",
                  d.class
                ])
              }, [
                d.icon ? (r(), _(f, {
                  key: 0,
                  name: d.icon,
                  size: 14,
                  color: "text-current"
                }, null, 8, ["name"])) : p("", !0),
                m("span", null, I(d.label), 1)
              ], 10, xn)) : (r(), a("span", {
                key: 1,
                class: c([
                  "inline-flex items-center gap-2",
                  g.value,
                  d.disabled && "opacity-50 cursor-not-allowed",
                  d.class
                ]),
                "aria-current": u === e.items.length - 1 ? "page" : void 0
              }, [
                d.icon ? (r(), _(f, {
                  key: 0,
                  name: d.icon,
                  size: 14,
                  color: "text-current"
                }, null, 8, ["name"])) : p("", !0),
                m("span", {
                  class: c(e.truncate && "truncate max-w-[200px]")
                }, I(d.label), 3)
              ], 10, wn))
            ], !0),
            u !== e.items.length - 1 ? (r(), a("span", {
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
                }, null, 8, ["name"])) : (r(), a("span", kn, I(e.separator), 1))
              ], !0)
            ], 2)) : p("", !0)
          ]))), 128))
        ], 2)
      ], 14, yn);
    };
  }
}, Cn = /* @__PURE__ */ ge(Sn, [["__scopeId", "data-v-e2ab866e"]]), $n = ["dir"], zn = {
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
    rounded: { type: String, default: () => Ie("Card", "rounded") },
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
    const { language: n } = be("i18n", { language: V("en"), t: (k) => k, setLanguage: () => {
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
      class: c([h.value, e.margin, e.border, H(Be)[e.rounded], e.shadow, e.cardClass, e.width, e.bg, "relative"])
    }, [
      k.$slots.header || e.title || e.labels && (e.labels.en.title !== "" || e.labels.dv.title !== "") ? (r(), a("div", zn, [
        M(k.$slots, "header", {}, () => [
          m("div", {
            class: c([e.headerClass, e.headerBg, e.headerPadding, H(al)[e.rounded], e.headerBd, e.headerText, "overflow-hidden"])
          }, [
            m("h3", {
              class: c([e.titleClass, e.headerTextSize])
            }, I(g.value.title ? g.value.title : t.title), 3)
          ], 2)
        ])
      ])) : p("", !0),
      m("div", {
        class: c([e.bodyClass, e.padding, e.textColor, e.textSize])
      }, [
        M(k.$slots, "default", { attrs: s.value }, () => [
          he(I(g.value.body ? g.value.body : ""), 1)
        ])
      ], 2),
      k.$slots.footer ? (r(), a("div", {
        key: 1,
        class: c([e.footerClass, e.footerBg, e.footerText, e.footerTextSize, e.footerBd, e.footerMargin, e.footerPadding, H(ol)[e.rounded]])
      }, [
        M(k.$slots, "footer", {}, () => [
          he(I(g.value.footer ? g.value.footer : ""), 1)
        ])
      ], 2)) : p("", !0)
    ], 10, $n));
  }
}, Ge = V(null);
function In() {
  function e(l) {
    const o = typeof l == "string" ? { message: l } : l;
    return new Promise((s) => {
      Ge.value = { options: o, resolve: s };
    });
  }
  function n() {
    Ge.value?.resolve(!0), Ge.value = null;
  }
  function t() {
    Ge.value?.resolve(!1), Ge.value = null;
  }
  return { pending: Ge, confirm: e, accept: n, dismiss: t };
}
const Vn = { class: "px-3 pt-6 pb-2 flex flex-col items-center text-center gap-3" }, Tn = {
  key: 0,
  class: "text-base font-semibold leading-snug"
}, Mn = { class: "text-sm ui-text-secondary leading-relaxed" }, Ln = { class: "flex justify-end gap-2 px-3 py-4" }, An = /* @__PURE__ */ Ve({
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
      const f = Se("Icon"), d = Se("Button"), u = Se("Overlay");
      return r(), _(u, {
        "model-value": o.value,
        persistent: !1,
        width: "md:w-[420px] w-[90vw]",
        "z-index": "z-[200]",
        "onUpdate:modelValue": H(l)
      }, {
        footer: ne(() => [
          m("div", Ln, [
            Y(d, {
              label: H(n)?.options.cancelLabel ?? "Cancel",
              variant: "outlined",
              color: "gray",
              "prepend-icon": "x-mark",
              size: "sm",
              onClick: H(l)
            }, null, 8, ["label", "onClick"]),
            Y(d, {
              label: H(n)?.options.confirmLabel ?? "Confirm",
              color: $.value,
              "prepend-icon": "check",
              size: "sm",
              onClick: H(t)
            }, null, 8, ["label", "color", "onClick"])
          ])
        ]),
        default: ne(() => [
          m("div", Vn, [
            m("div", {
              class: c(["flex items-center justify-center w-14 h-14 rounded-full flex-shrink-0", k.value])
            }, [
              Y(f, {
                name: h.value,
                size: 28,
                color: g.value
              }, null, 8, ["name", "color"])
            ], 2),
            H(n)?.options.title ? (r(), a("h3", Tn, I(H(n).options.title), 1)) : p("", !0),
            m("p", Mn, I(H(n)?.options.message), 1)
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
        const d = n.orientation === "vertical" ? "border-l" : "border-t";
        return `${f} ${d}`;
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
          he(I(e.text), 1)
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
          he(I(e.text), 1)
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
          he(I(e.text), 1)
        ], !0)
      ], 2)) : p("", !0)
    ], 14, Pn));
  }
}, En = /* @__PURE__ */ ge(Dn, [["__scopeId", "data-v-3b94e81d"]]), _e = /* @__PURE__ */ Ve({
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
    const n = e, t = Jt(), l = (f) => f.replace(/-([a-z])/g, (d, u) => u.toUpperCase()).replace(/(?:^|_|\s|-)(\w)/g, (d, u) => u.toUpperCase()).replace(/Icon$/, "") + "Icon", o = i(() => l(n.name)), s = i(() => {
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
            const d = (await g(f))[o.value];
            if (d) return d;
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
        const d = Number(n.strokeWidth);
        if (Number.isFinite(d) && d > 0) return d;
      }
      if (n.type !== "outline") return null;
      const f = s.value;
      return f === null || f >= 20 ? null : +(1.25 * 24 / f).toFixed(3);
    }), y = (f) => f ? /(?:^|\s)(?:text-|fill-|stroke-|bg-|ring-|border-)/.test(f) : !1, b = i(() => {
      const f = /^\d+(\.\d+)?$/.test(String(n.size)) ? `${n.size}px` : String(n.size), u = ["hero-icon", y(n.color) ? n.color : "", t.class].filter(Boolean), C = typeof t.style == "object" && t.style ? t.style : {}, { class: w, style: z, ...x } = t;
      return {
        ...x,
        class: u,
        style: {
          ...C,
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
    return (f, d) => (r(), a("span", Qt(Zt(b.value)), [
      (r(), _(qe(k.value)))
    ], 16));
  }
});
function rt(e, n = () => ({})) {
  const t = V(De.value ? "rtl" : "ltr"), l = V("");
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
const On = ["aria-hidden"], jn = ["aria-modal", "aria-labelledby"], Nn = { class: "min-w-0 flex-1" }, Rn = {
  key: 0,
  class: "mt-0.5 text-sm ui-text-secondary"
}, Un = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])', Hn = /* @__PURE__ */ Ve({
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
      set: (S) => l("update:modelValue", S)
    }), s = V(t.modelValue), { sync: h, isRtl: g, teleportAttrs: k } = rt(Rt(), () => ({ dir: t.dir, lang: t.lang })), $ = V(), y = V(!1), b = `ui-drawer-title-${Math.random().toString(36).slice(2, 9)}`;
    let f = null, d = "";
    const u = i(
      () => t.location === "start" ? g.value ? "right" : "left" : t.location === "end" ? g.value ? "left" : "right" : t.location
    ), C = i(() => u.value === "left" || u.value === "right"), w = i(() => typeof t.size == "number" ? `${t.size}px` : t.size), z = i(
      () => C.value ? { width: `min(${w.value}, 100vw)` } : { height: `min(${w.value}, 100dvh)` }
    ), x = i(() => ({
      right: "inset-y-0 right-0",
      left: "inset-y-0 left-0",
      top: "inset-x-0 top-0",
      bottom: "inset-x-0 bottom-0 rounded-t-2xl"
    })[u.value]), O = i(() => ({
      right: "border-l border-color-3",
      left: "border-r border-color-3",
      top: "border-b border-color-3",
      bottom: "border-t border-color-3"
    })[u.value]);
    function D() {
      o.value = !1;
    }
    function N() {
      if (t.persistent) {
        y.value = !0, setTimeout(() => y.value = !1, 400);
        return;
      }
      D();
    }
    function re(S) {
      if (S.key === "Escape") {
        S.stopPropagation(), N();
        return;
      }
      if (S.key === "Tab" && $.value) {
        const F = Array.from($.value.querySelectorAll(Un)).filter((j) => j.offsetParent !== null);
        if (!F.length) {
          S.preventDefault();
          return;
        }
        const oe = F[0], E = F[F.length - 1];
        S.shiftKey && document.activeElement === oe ? (S.preventDefault(), E.focus()) : !S.shiftKey && document.activeElement === E && (S.preventDefault(), oe.focus());
      }
    }
    function ee(S) {
      !t.lockScroll || typeof document > "u" || (S ? (d = document.body.style.overflow, document.body.style.overflow = "hidden") : document.body.style.overflow = d);
    }
    return pe(
      () => t.modelValue,
      async (S) => {
        S ? (h(), s.value = !0, f = document.activeElement, ee(!0), l("open"), await Oe(), $.value?.focus()) : (ee(!1), l("close"), f?.focus?.());
      },
      { immediate: !1 }
    ), t.modelValue && typeof document < "u" && ee(!0), Me(() => {
      t.modelValue && h();
    }), Pe(() => {
      t.modelValue && ee(!1);
    }), (S, F) => (r(), _(Ye, {
      to: "body",
      disabled: !e.teleport
    }, [
      s.value ? (r(), a("div", we({ key: 0 }, H(k), {
        class: ["fixed inset-0", [e.zIndex, !e.scrim && "pointer-events-none"]],
        "aria-hidden": !o.value
      }), [
        Y($e, {
          name: "ui-drawer-fade",
          appear: ""
        }, {
          default: ne(() => [
            o.value && e.scrim ? (r(), a("div", {
              key: 0,
              class: "absolute inset-0 bg-black/30 backdrop-blur-[1px]",
              onClick: N
            })) : p("", !0)
          ]),
          _: 1
        }),
        Y($e, {
          name: `ui-drawer-${u.value}`,
          appear: "",
          onAfterLeave: F[0] || (F[0] = (oe) => s.value = !1)
        }, {
          default: ne(() => [
            o.value ? (r(), a("aside", {
              key: 0,
              ref_key: "panel",
              ref: $,
              role: "dialog",
              "aria-modal": e.scrim ? "true" : void 0,
              "aria-labelledby": e.title ? b : void 0,
              tabindex: "-1",
              class: c(["pointer-events-auto absolute flex flex-col ui-bg-color ui-text-color shadow-2xl outline-none", [x.value, O.value, y.value && "animate-shake", e.panelClass]]),
              style: ce(z.value),
              onKeydown: re
            }, [
              e.title || S.$slots.header || e.closebutton ? (r(), a("header", {
                key: 0,
                class: c(["flex shrink-0 items-center gap-3 border-b border-color-3 px-5 py-4", e.headerClass])
              }, [
                m("div", Nn, [
                  M(S.$slots, "header", {}, () => [
                    m("h2", {
                      id: b,
                      class: "truncate text-lg font-semibold"
                    }, I(e.title), 1),
                    e.subtitle ? (r(), a("p", Rn, I(e.subtitle), 1)) : p("", !0)
                  ], !0)
                ]),
                e.closebutton ? (r(), a("button", {
                  key: 0,
                  type: "button",
                  class: "-me-1 grid h-8 w-8 shrink-0 place-items-center rounded-md ui-text-secondary transition-colors hover:bg-black/5 dark:hover:bg-white/10",
                  "aria-label": "Close",
                  onClick: D
                }, [
                  Y(_e, {
                    name: "x-mark",
                    type: "outline",
                    size: 20
                  })
                ])) : p("", !0)
              ], 2)) : p("", !0),
              m("div", {
                class: c(["min-h-0 flex-1 overflow-y-auto px-5 py-4", e.contentClass])
              }, [
                M(S.$slots, "default", { close: D }, void 0, !0)
              ], 2),
              S.$slots.footer ? (r(), a("footer", {
                key: 1,
                class: c(["flex shrink-0 items-center justify-end gap-2 border-t border-color-3 px-5 py-3", e.footerClass])
              }, [
                M(S.$slots, "footer", { close: D }, void 0, !0)
              ], 2)) : p("", !0)
            ], 46, jn)) : p("", !0)
          ]),
          _: 3
        }, 8, ["name"])
      ], 16, On)) : p("", !0)
    ], 8, ["disabled"]));
  }
}), Wn = /* @__PURE__ */ ge(Hn, [["__scopeId", "data-v-49204874"]]), Fn = ["onClick"], qn = {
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
    rounded: { type: String, default: () => Ie("Dropdown", "rounded") },
    // none | sm | md | lg | xl
    dense: { type: Boolean, default: !1 },
    color: { type: String, default: () => Ie("Dropdown", "color") },
    variant: { type: String, default: "contained" },
    // contained | outlined | text | tonal | plain
    size: { type: String, default: () => Ie("Dropdown", "size") },
    // xs | sm | md | lg | xl
    icon: { type: String, default: "" }
  },
  emits: ["update:modelValue", "select", "opened", "closed"],
  setup(e, { expose: n, emit: t }) {
    const l = e, o = t, s = V(l.modelValue), h = V(null), g = V(null), k = V({}), { sync: $, isRtl: y, teleportAttrs: b } = rt(h);
    pe(s, (S) => {
      S && $();
    }, { flush: "sync" });
    const f = i(() => {
      const S = Ze[l.color] || Ze.gray;
      return S[l.variant] || S.contained;
    }), d = i(() => [
      "inline-flex items-center justify-center font-medium transition-all cursor-pointer select-none",
      l.icon ? "" : xt[l.size],
      Be[l.rounded],
      "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
      "disabled:pointer-events-none disabled:opacity-50",
      f.value,
      l.disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
    ]), u = i(() => [
      "fixed z-50 ui-bg-color",
      "border border-color shadow-lg",
      Be[l.rounded],
      "p-1.5",
      "overflow-auto"
    ]), C = i(() => [
      "relative flex cursor-pointer select-none items-center",
      Be[l.rounded],
      "px-2.5 py-1.5 text-sm outline-none transition-colors",
      "hover:bg-color-1 ui-text-color",
      "focus:bg-color-2",
      "data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
    ]);
    pe(() => l.modelValue, (S) => {
      s.value = S, S && Oe(() => D());
    });
    const w = () => {
      l.disabled || (s.value = !s.value, o("update:modelValue", s.value), s.value ? (o("opened"), Oe(() => D())) : o("closed"));
    }, z = () => {
      l.disabled || s.value || (s.value = !0, o("update:modelValue", !0), o("opened"), Oe(() => D()));
    }, x = () => {
      s.value && (s.value = !1, o("update:modelValue", !1), o("closed"));
    }, O = (S) => {
      o("select", S), l.closeOnContentClick && x();
    }, D = () => {
      if (!h.value || !g.value) return;
      const S = h.value.getBoundingClientRect(), F = g.value.getBoundingClientRect(), oe = {
        width: window.innerWidth,
        height: window.innerHeight
      };
      let E = S.bottom + l.offsetY, j = S.left + l.offsetX;
      const Q = E + F.height > oe.height, A = j + F.width > oe.width;
      Q && (E = S.top - F.height - l.offsetY);
      const U = y.value ? { left: "right", right: "left" }[l.align] ?? l.align : l.align;
      U === "right" ? j = S.right - F.width + l.offsetX : U === "center" && (j = S.left + S.width / 2 - F.width / 2 + l.offsetX), A && (j = oe.width - F.width - 8), j < 8 && (j = 8);
      const Z = l.width === "auto" ? `${Math.max(S.width, parseInt(l.minWidth))}px` : typeof l.width == "number" ? `${l.width}px` : l.width;
      k.value = {
        position: "fixed",
        top: `${E}px`,
        left: `${j}px`,
        width: Z,
        minWidth: `${l.minWidth}px`,
        maxHeight: `${l.maxHeight}px`,
        zIndex: 50 + l.elevation
      };
    }, N = (S) => {
      h.value && !h.value.contains(S.target) && g.value && !g.value.contains(S.target) && x();
    }, re = () => {
      l.openOnHover && z();
    }, ee = () => {
      l.openOnHover && x();
    };
    return Me(() => {
      document.addEventListener("click", N), window.addEventListener("scroll", D, !0), window.addEventListener("resize", D), l.openOnHover && h.value && (h.value.addEventListener("mouseenter", re), h.value.addEventListener("mouseleave", ee));
    }), Pe(() => {
      document.removeEventListener("click", N), window.removeEventListener("scroll", D, !0), window.removeEventListener("resize", D), l.openOnHover && h.value && (h.value.removeEventListener("mouseenter", re), h.value.removeEventListener("mouseleave", ee));
    }), n({ open: z, close: x, toggle: w }), (S, F) => (r(), a(ue, null, [
      m("div", {
        ref_key: "triggerRef",
        ref: h,
        onClick: w,
        class: "inline-block"
      }, [
        M(S.$slots, "trigger", {}, () => [
          m("button", {
            class: c(d.value)
          }, [
            M(S.$slots, "label", {}, () => [
              he(I(e.label), 1)
            ], !0),
            (r(), a("svg", {
              class: c(["ms-2 h-4 w-4 transition-transform", { "rotate-180": s.value }]),
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24"
            }, [...F[0] || (F[0] = [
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
      (r(), _(Ye, { to: "body" }, [
        Y($e, {
          "enter-active-class": "transition ease-out duration-100",
          "enter-from-class": "transform opacity-0 scale-95",
          "enter-to-class": "transform opacity-100 scale-100",
          "leave-active-class": "transition ease-in duration-75",
          "leave-from-class": "transform opacity-100 scale-100",
          "leave-to-class": "transform opacity-0 scale-95"
        }, {
          default: ne(() => [
            s.value ? (r(), a("div", we({
              key: 0,
              ref_key: "menuRef",
              ref: g
            }, H(b), {
              style: k.value,
              class: u.value
            }), [
              M(S.$slots, "default", {}, () => [
                (r(!0), a(ue, null, ve(e.items, (oe, E) => (r(), a("div", {
                  key: E,
                  onClick: (j) => O(oe),
                  class: c(C.value)
                }, I(oe.label || oe), 11, Fn))), 128))
              ], !0)
            ], 16)) : p("", !0)
          ]),
          _: 3
        })
      ]))
    ], 64));
  }
}, Kn = /* @__PURE__ */ ge(qn, [["__scopeId", "data-v-0d17d1c3"]]), Gn = ["tabindex"], Yn = {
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
    const { language: t } = be("i18n", { language: V("en"), t: (y) => y, setLanguage: () => {
    } }), l = {
      xs: "text-xs  px-2   py-1",
      sm: "text-xs  px-2.5 py-1.5",
      md: "text-sm  px-2.5 py-1.5",
      lg: "text-sm  px-3   py-2",
      xl: "text-base px-3  py-2.5"
    }, o = e, s = n, h = i(() => [
      "relative flex cursor-pointer select-none items-center gap-2",
      "outline-none transition-colors",
      Be[o.rounded],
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
              size: H(Re)[o.size],
              color: "text-current"
            }, null, 8, ["name", "size"])) : p("", !0)
          ])
        ])) : p("", !0),
        m("span", Xn, [
          M(y.$slots, "default", {}, () => [
            he(I($.value), 1)
          ])
        ]),
        y.$slots.append || e.appendIcon ? (r(), a("span", Jn, [
          M(y.$slots, "append", {}, () => [
            e.appendIcon ? (r(), _(f, {
              key: 0,
              name: e.appendIcon,
              type: "outline",
              size: H(Re)[o.size],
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
}, ur = ["onClick"], dr = {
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
    rounded: { type: String, default: () => Ie("Expansion", "rounded") }
  },
  emits: ["update:modelValue", "change", "action-click"],
  setup(e, { emit: n }) {
    const t = e, l = n;
    it();
    const o = V(t.modelValue), s = i({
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
          const f = Array.isArray(s.value) ? [...s.value] : [], d = f.indexOf(b);
          d > -1 ? f.splice(d, 1) : f.push(b), s.value = f;
        }
        l("change", {
          index: b,
          item: t.items[b],
          active: s.value === b
        });
      }
    }
    function g(b, f, d) {
      l("action-click", {
        action: b.id || b.label,
        item: f,
        index: d
      }), b.callback && b.callback(f, d);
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
      const d = Se("Icon");
      return r(), a("div", {
        class: c([
          "border overflow-hidden transition-all duration-300",
          e.border,
          e.rounded ? H(Be)[e.rounded] : "",
          e.containerClass
        ]),
        style: ce(e.containerStyle)
      }, [
        (r(!0), a(ue, null, ve(e.items, (u, C) => (r(), a("div", {
          key: u.id ?? C,
          class: c([
            "border-b ui-border-color last:border-b-0 transition-all",
            s.value === C && "bg-color-1"
          ])
        }, [
          m("button", {
            onClick: (w) => h(C),
            onKeydown: [
              Ce(ae((w) => h(C), ["prevent"]), ["enter"]),
              Ce(ae((w) => h(C), ["prevent"]), ["space"])
            ],
            "aria-expanded": s.value === C,
            "aria-controls": `panel-${C}`,
            class: c(["w-full flex items-center justify-between px-6 py-4 text-start transition-all hover:bg-color-1", [
              s.value === C ? "bg-color-1" : "bg-color-2",
              e.clickable && "cursor-pointer"
            ]])
          }, [
            e.hasLeftIcon ? (r(), a("div", _n, [
              M(b.$slots, "left-icon", {
                item: u,
                index: C
              }, () => [
                m("div", er, I(C + 1), 1)
              ], !0)
            ])) : p("", !0),
            m("div", tr, [
              m("h3", lr, I(u.title), 1),
              u.subtitle ? (r(), a("p", nr, I(u.subtitle), 1)) : p("", !0)
            ]),
            u.badge || u.rightIcon ? (r(), a("div", rr, [
              u.badge ? (r(), _(H(Gt), {
                key: 0,
                chips: u.badge,
                size: "small",
                class: "px-2 py-1 text-xs font-medium rounded-full"
              }, null, 8, ["chips"])) : p("", !0),
              u.rightIcon ? (r(), a("div", ar, [
                m("i", {
                  class: c(["text-lg", u.rightIcon])
                }, null, 2)
              ])) : p("", !0)
            ])) : p("", !0),
            Y(d, {
              name: "chevron-down",
              type: "outline",
              size: "16",
              color: "text-input-border",
              class: c(["transition-transform duration-200", s.value === C ? "rotate-180" : ""])
            }, null, 8, ["class"])
          ], 42, Zn),
          Y($e, {
            name: "expand",
            onEnter: $,
            onLeave: y
          }, {
            default: ne(() => [
              s.value === C ? (r(), a("div", {
                key: 0,
                id: `panel-${C}`,
                class: "overflow-hidden"
              }, [
                m("div", sr, [
                  M(b.$slots, "content", {
                    item: u,
                    index: C
                  }, () => [
                    he(I(u.content), 1)
                  ], !0),
                  u.actions || b.$slots.actions ? (r(), a("div", ir, [
                    M(b.$slots, "actions", {
                      item: u,
                      index: C
                    }, () => [
                      (r(!0), a(ue, null, ve(u.actions, (w) => (r(), a("button", {
                        key: w.label,
                        onClick: (z) => g(w, u, C),
                        class: c([
                          "px-4 py-2 text-sm font-medium rounded-md transition-all",
                          k(w.variant)
                        ])
                      }, I(w.label), 11, ur))), 128))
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
}, cr = /* @__PURE__ */ ge(dr, [["__scopeId", "data-v-93bedb18"]]), fr = { class: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16" }, gr = {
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
    const t = e, l = n, o = V(""), s = V(""), h = V(!1), g = i(() => document.documentElement.classList.contains("dark")), k = i(() => t.sections && t.sections.length > 0);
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
      const d = Se("Icon");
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
            (r(!0), a(ue, null, ve(e.sections, (u) => (r(), a("div", {
              key: u.title,
              class: "space-y-4"
            }, [
              u.title ? (r(), a("h3", mr, I(u.title), 1)) : p("", !0),
              m("ul", vr, [
                (r(!0), a(ue, null, ve(u.links, (C) => (r(), a("li", {
                  key: C.label
                }, [
                  m("a", {
                    href: C.href,
                    target: C.target,
                    rel: C.rel,
                    class: "text-sm text-ui-text-secondary hover:text-primary transition-colors duration-200"
                  }, I(C.label), 9, yr)
                ]))), 128))
              ]),
              u.social ? (r(), a("div", pr, [
                (r(!0), a(ue, null, ve(u.social, (C) => (r(), a("a", {
                  key: C.icon,
                  href: C.href,
                  title: C.label,
                  target: C.target,
                  rel: "noopener noreferrer",
                  class: "inline-flex items-center justify-center w-8 h-8 rounded-full bg-color-3 text-ui-text-color hover:bg-primary hover:text-white transition-all duration-200"
                }, [
                  Y(d, {
                    name: C.icon,
                    size: 16,
                    color: "text-current"
                  }, null, 8, ["name"])
                ], 8, hr))), 128))
              ])) : p("", !0)
            ]))), 128))
          ])) : p("", !0),
          e.newsletter ? (r(), a("div", br, [
            m("div", xr, [
              m("h3", wr, I(e.newsletter.title || "Subscribe to our newsletter"), 1),
              m("p", kr, I(e.newsletter.description || "Get updates delivered to your inbox."), 1),
              m("form", {
                onSubmit: ae($, ["prevent"]),
                class: "flex gap-2"
              }, [
                Ee(m("input", {
                  "onUpdate:modelValue": f[0] || (f[0] = (u) => o.value = u),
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
              }, I(s.value), 3)) : p("", !0)
            ])
          ])) : p("", !0),
          f[2] || (f[2] = m("div", { class: "border-t border-color" }, null, -1))
        ]),
        m("div", Sr, [
          m("div", Cr, [
            m("div", $r, [
              m("p", zr, I(e.copyright || `© ${(/* @__PURE__ */ new Date()).getFullYear()} All rights reserved.`), 1),
              e.bottomLinks ? (r(), a("div", Br, [
                (r(!0), a(ue, null, ve(e.bottomLinks, (u) => (r(), a("a", {
                  key: u.label,
                  href: u.href,
                  class: "text-xs text-ui-text-secondary hover:text-primary transition-colors duration-200"
                }, I(u.label), 9, Ir))), 128))
              ])) : p("", !0),
              e.showThemeSwitcher ? (r(), a("div", Vr, [
                m("button", {
                  onClick: y,
                  class: "p-2 rounded-md hover:bg-color-2 transition-colors",
                  title: g.value ? "Light mode" : "Dark mode"
                }, [
                  Y(d, {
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
}, Lr = /* @__PURE__ */ ge(Mr, [["__scopeId", "data-v-7a2ba9e6"]]), Ar = {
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
      s.delete(z), delete h[z], delete g[z], C();
    }, y = async () => {
      let z = !0;
      Object.keys(h).forEach((x) => delete h[x]);
      for (const [x, O] of s.entries())
        O?.validate && (g[x] = !0, await O.validate() || (z = !1));
      return C(), { valid: z, errors: { ...h } };
    }, b = () => {
      for (const [z, x] of s.entries())
        x?.reset && x.reset();
      f();
    }, f = () => {
      for (const [z, x] of s.entries())
        x?.resetValidation && x.resetValidation();
      Object.keys(h).forEach((z) => delete h[z]), Object.keys(g).forEach((z) => g[z] = !1), C();
    }, d = (z, x, O) => {
      g[z] = !0, x ? delete h[z] : h[z] = O, C();
    }, u = i(() => Array.from(s.keys()).every((x) => g[x] === !0) && Object.keys(h).length === 0), C = () => {
      Oe(() => {
        l.modelValue !== null && o("update:modelValue", u.value);
      });
    }, w = async () => {
      const z = await y();
      o("submit", z);
    };
    return et("formContext", {
      register: k,
      unregister: $,
      validate: d,
      validateOn: i(() => l.validateOn)
    }), n({
      validate: y,
      reset: b,
      resetValidation: f,
      isValid: u
    }), (z, x) => (r(), a("form", {
      onSubmit: ae(w, ["prevent"])
    }, [
      M(z.$slots, "default", {
        isValid: u.value,
        validate: y,
        reset: b,
        resetValidation: f
      })
    ], 32));
  }
}, Pr = {
  key: 0,
  class: "absolute flex px-2 items-center pointer-events-none h-[1px] -top-[1px] left-4 bg-inherit"
}, Dr = { class: "text-xs font-medium text-ui-text-secondary" }, Er = {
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
        m("span", Dr, I(e.title), 1)
      ])) : p("", !0),
      M(n.$slots, "default")
    ], 2));
  }
}, Or = { class: "min-h-screen w-full bg-bg-color" }, jr = { class: "w-full px-6 py-5" }, Nr = {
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
    return (l, o) => (r(), a("div", Or, [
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
}, Rr = /* @__PURE__ */ Ve({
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
    })), l = typeof n.leftWidth == "number" ? n.leftWidth : parseInt(n.leftWidth) || 320, o = V(l), s = V(!1), h = V(null), g = i(() => ({
      width: `${o.value}px`,
      minWidth: `${o.value}px`
    }));
    function k(b) {
      s.value = !0, b.preventDefault();
    }
    function $(b) {
      if (!h.value) return;
      const f = h.value.getBoundingClientRect(), d = b.clientX - f.left;
      o.value = Math.max(n.minWidth, Math.min(d, Math.min(n.maxWidth, f.width - 300)));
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
          (r(), a(ue, null, ve(4, (d) => m("span", {
            key: d,
            class: "w-[3px] h-[3px] rounded-full bg-primary block"
          })), 64))
        ], 2)
      ], 32),
      m("div", {
        class: c(["flex-1 min-w-0 flex flex-col overflow-hidden", e.rightClass])
      }, [
        M(b.$slots, "right")
      ], 2),
      (r(), _(Ye, { to: "body" }, [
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
    rounded: { type: String, default: () => Ie("NavBar", "rounded") },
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
    const l = e, o = t, s = V(null), h = V(""), g = V([]), k = V(!1), $ = i({
      get: () => l.railExpanded,
      set: (A) => o("update:railExpanded", A)
    }), y = i({
      get: () => l.modelValue,
      set: (A) => o("update:modelValue", A)
    }), b = i(() => l.permanent || l.rail ? !0 : y.value), f = i(() => !l.rail || l.expandOnHover && k.value ? !1 : !$.value);
    pe(f, (A) => {
      o("update:collapsed", A);
    });
    const d = i(() => f.value ? typeof l.railWidth == "number" ? `${l.railWidth}px` : l.railWidth : typeof l.width == "number" ? `${l.width}px` : l.width);
    pe(d, (A) => {
      o("update:width", A);
    }, { immediate: !0 }), et("navWidth", d);
    const u = i(() => {
      const A = {
        width: d.value
      };
      if (l.appBarOffset) {
        const U = typeof l.appBarOffset == "number" ? `${l.appBarOffset}px` : l.appBarOffset;
        A.top = U, A.height = `calc(100vh - ${U})`;
      }
      return A;
    }), C = i(() => {
      const A = [
        "fixed bottom-0 z-40 flex flex-col",
        "bg-color-1 ui-text-secondary"
      ];
      return l.location === "right" ? A.push("right-0") : A.push("left-0"), l.bordered && (A.push(l.location === "right" ? "border-l" : "border-r"), A.push("border-color-3")), (l.elevated || l.temporary) && A.push("shadow-lg"), l.floating && A.push("m-4 rounded-lg"), l.color && A.push(l.color), A;
    }), w = i(() => l.location === "right" ? "slide-right" : "slide-left"), z = i(() => {
      let A = l.items;
      if (h.value) {
        const U = h.value.toLowerCase();
        A = l.items.filter((Z) => {
          const q = Z.label?.toLowerCase().includes(U), T = Z.children?.some(
            (v) => v.label?.toLowerCase().includes(U)
          );
          return q || T;
        });
      }
      if (l.groupBy) {
        const U = {};
        return A.forEach((Z) => {
          const q = Z[l.groupBy] || "Other";
          U[q] || (U[q] = { title: q, items: [] }), U[q].items.push(Z);
        }), Object.values(U);
      }
      return [{ title: null, items: A }];
    }), x = () => {
      y.value = !0, o("open");
    }, O = () => {
      l.permanent || (y.value = !1, o("close"));
    }, D = () => {
      y.value ? O() : x();
    }, N = () => {
      o("update:railExpanded", !$.value);
    };
    let re = null, ee = null;
    const S = () => {
      re && (clearTimeout(re), re = null), ee && (clearTimeout(ee), ee = null);
    }, F = () => {
      if (l.expandOnHover && l.rail) {
        S();
        const A = Number(l.hoverDelay) || 0;
        re = setTimeout(() => {
          k.value = !0;
        }, A);
      }
    }, oe = () => {
      if (l.expandOnHover && l.rail) {
        S();
        const A = Number(l.hoverDelay) || 0;
        ee = setTimeout(() => {
          k.value = !1;
        }, A);
      }
    }, E = (A) => {
      if (o("item-click", A), A.children) {
        const U = g.value.indexOf(A.id);
        U > -1 ? g.value.splice(U, 1) : g.value.push(A.id);
        return;
      }
      (l.closeOnClick || l.temporary) && O();
    }, j = (A) => {
      A.key === "Escape" && (l.temporary || l.persistent) && O();
    };
    function Q() {
      if (l.items)
        for (const A of l.items)
          A.children && A.children.some((U) => U.active) && (g.value.includes(A.id) || g.value.push(A.id));
    }
    return pe(() => l.items, Q, { deep: !0 }), Me(() => {
      Q(), document.addEventListener("keydown", j);
    }), Pe(() => {
      S(), document.removeEventListener("keydown", j);
    }), n({ open: x, close: O, toggle: D, isCollapsed: f }), (A, U) => {
      const Z = Se("Icon");
      return r(), a("div", Ur, [
        Y($e, { name: "fade" }, {
          default: ne(() => [
            y.value && e.temporary ? (r(), a("div", {
              key: 0,
              class: "fixed inset-0 z-40 bg-black/50 backdrop-blur-sm",
              onClick: O
            })) : p("", !0)
          ]),
          _: 1
        }),
        Y($e, { name: w.value }, {
          default: ne(() => [
            Ee(m("nav", {
              ref_key: "navRef",
              ref: s,
              class: c(C.value),
              style: ce({ ...u.value, transition: "width 300ms ease-in-out" }),
              onMouseenter: F,
              onMouseleave: oe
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
                    e.avatarName && !f.value ? (r(), a("span", Hr, I(e.avatarName), 1)) : p("", !0)
                  ], 2)
                ], !0),
                e.rail && !e.temporary && !f.value ? (r(), a("button", {
                  key: 0,
                  onClick: N,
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
                  }, [...U[1] || (U[1] = [
                    m("path", {
                      "fill-rule": "nonzero",
                      d: "M0 0h275.1v50.04H0V0zm361.79 115.14 54.44 54.44H0v50.04h416.2l-54.41 54.41 35.39 35.39L512 194.6v-.03l-35.39-35.36-79.43-79.46-35.39 35.39zM0 339.2h275.1v50.04H0V339.2z"
                    }, null, -1)
                  ])], 2))
                ])) : p("", !0),
                !e.permanent && !e.rail ? (r(), a("button", {
                  key: 1,
                  onClick: O,
                  class: "flex-shrink-0 p-1.5 rounded-md hover:bg-color-2 ui-text-secondary hover:text-foreground transition-colors",
                  "aria-label": "Close navigation"
                }, [
                  Y(Z, {
                    name: "x-mark",
                    size: "18"
                  })
                ])) : p("", !0)
              ], 2)) : p("", !0),
              e.filterable && !f.value ? (r(), a("div", Wr, [
                m("div", Fr, [
                  Y(H(wt), {
                    modelValue: h.value,
                    "onUpdate:modelValue": U[0] || (U[0] = (q) => h.value = q),
                    type: "text",
                    placeholder: e.searchPlaceholder,
                    prepend: "magnifying-glass"
                  }, null, 8, ["modelValue", "placeholder"])
                ])
              ])) : p("", !0),
              m("div", qr, [
                e.items && e.items.length ? (r(!0), a(ue, { key: 0 }, ve(z.value, (q, T) => (r(), a(ue, { key: T }, [
                  q.title ? (r(), a("div", {
                    key: 0,
                    class: c([
                      "flex items-center gap-2 px-3 py-2",
                      f.value ? "justify-center" : ""
                    ])
                  }, [
                    f.value ? (r(), a("div", Gr)) : (r(), a("span", Kr, I(q.title), 1))
                  ], 2)) : p("", !0),
                  m("ul", Yr, [
                    (r(!0), a(ue, null, ve(q.items, (v) => (r(), a("li", {
                      key: v.id || v.label
                    }, [
                      (r(), _(qe(v.href ? "a" : "div"), {
                        href: v.href,
                        onClick: ae((B) => E(v), ["prevent"]),
                        class: c([
                          "group flex items-center gap-3 w-full text-sm font-medium transition-colors",
                          f.value ? "justify-center px-2 py-2.5" : "px-3 py-2",
                          v.active ? "bg-color-4 ui-text-secondary" : "ui-text-secondary hover:bg-color-1",
                          H(Be)[e.rounded],
                          v.disabled ? "opacity-50 pointer-events-none" : "cursor-pointer"
                        ]),
                        title: f.value ? v.label : void 0
                      }, {
                        default: ne(() => [
                          v.icon ? (r(), a("span", Xr, [
                            Y(Z, {
                              name: v.icon,
                              size: "20"
                            }, null, 8, ["name"])
                          ])) : p("", !0),
                          Ee(m("span", { class: "truncate" }, I(v.label), 513), [
                            [Fe, !f.value]
                          ]),
                          Ee(m("span", { class: "ml-auto flex items-center justify-center px-2 py-0.5 text-xs font-medium rounded-full bg-red-100 text-red-600" }, I(v.badge), 513), [
                            [Fe, v.badge && !f.value]
                          ]),
                          Ee(Y(Z, {
                            name: "chevron-right",
                            size: "16",
                            class: c(["ml-auto transition-transform", g.value.includes(v.id) ? "rotate-90" : ""])
                          }, null, 8, ["class"]), [
                            [Fe, v.children && !f.value]
                          ])
                        ]),
                        _: 2
                      }, 1032, ["href", "onClick", "class", "title"])),
                      Y($e, { name: "collapse" }, {
                        default: ne(() => [
                          v.children && g.value.includes(v.id) && !f.value ? (r(), a("ul", {
                            key: 0,
                            class: c([e.location === "left" ? "mt-1 ml-4 pl-3 border-l border-color-3 space-y-1" : "mt-1 mr-4 pr-3 border-r border-color-3 space-y-1"])
                          }, [
                            (r(!0), a(ue, null, ve(v.children, (B) => (r(), a("li", {
                              key: B.id || B.label
                            }, [
                              (r(), _(qe(B.href ? "a" : "div"), {
                                href: B.href,
                                onClick: ae((W) => E(B), ["prevent"]),
                                class: c([
                                  "flex items-center gap-3 w-full px-3 py-2 text-sm transition-colors",
                                  B.active ? "bg-color-3 ui-text-secondary" : "ui-text-secondary hover:bg-color-1",
                                  H(Be)[e.rounded],
                                  B.disabled ? "opacity-50 pointer-events-none" : "cursor-pointer"
                                ])
                              }, {
                                default: ne(() => [
                                  B.icon ? (r(), _(Z, {
                                    key: 0,
                                    name: B.icon,
                                    size: "18"
                                  }, null, 8, ["name"])) : p("", !0),
                                  m("span", Jr, I(B.label), 1)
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
              [Fe, b.value]
            ])
          ]),
          _: 3
        }, 8, ["name"])
      ]);
    };
  }
}, _r = /* @__PURE__ */ ge(Zr, [["__scopeId", "data-v-bf734b18"]]), ea = {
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
      set: (d) => l("update:modelValue", d)
    }), s = V(!1), { sync: h, teleportAttrs: g } = rt(Rt(), () => ({ dir: t.dir, lang: t.lang }));
    pe(() => t.modelValue, (d) => {
      d && h();
    }, { flush: "sync" }), Me(() => {
      t.modelValue && h();
    });
    function k() {
      if (t.persistent) {
        s.value = !0, setTimeout(() => s.value = !1, 400);
        return;
      }
      o.value = !1;
    }
    function $(d) {
      d.key === "Escape" && o.value && !t.persistent && k();
    }
    Me(() => {
      document.addEventListener("keydown", $);
    }), Pe(() => {
      document.removeEventListener("keydown", $);
    });
    const y = i(() => `${t.transition ?? "center"}`), b = i(() => t.fullscreen ? "h-screen rounded-none" : t.mobileFull ? "!h-screen !rounded-none !mx-0 sm:!h-auto sm:!max-h-[90vh] sm:!rounded-xl sm:!mx-4" : "mx-4 max-h-screen"), f = i(() => t.fullscreen ? "w-full" : t.mobileFull ? `max-sm:!w-full ${t.width}` : t.width);
    return (d, u) => {
      const C = Se("Card");
      return r(), _(Ye, { to: "body" }, [
        Y($e, { name: y.value }, {
          default: ne(() => [
            o.value ? (r(), a("div", we({ key: 0 }, H(g), {
              class: ["fixed inset-0 flex items-center justify-center", e.zIndex]
            }), [
              m("div", {
                class: c(["absolute inset-0 transition-opacity duration-300 bg-black/30 backdrop-blur-sm", e.overlayClass]),
                onClick: k
              }, null, 2),
              Y($e, { name: y.value }, {
                default: ne(() => [
                  o.value ? (r(), _(C, {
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
                    onClick: u[1] || (u[1] = ae(() => {
                    }, ["stop"]))
                  }, Xe({
                    default: ne(() => [
                      m("div", {
                        class: c(["flex-1 pt-2", e.contentClass]),
                        style: { "overflow-x": "clip" }
                      }, [
                        e.closebutton ? (r(), a("button", {
                          key: 0,
                          type: "button",
                          class: "absolute top-3 end-4 z-10 text-ui-text-secondary hover:text-ui-text-primary transition-colors",
                          onClick: u[0] || (u[0] = (w) => o.value = !1)
                        }, [...u[2] || (u[2] = [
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
                        M(d.$slots, "default")
                      ], 2)
                    ]),
                    _: 2
                  }, [
                    d.$slots.header ? {
                      name: "header",
                      fn: ne(() => [
                        M(d.$slots, "header")
                      ]),
                      key: "0"
                    } : void 0,
                    d.$slots.footer ? {
                      name: "footer",
                      fn: ne(() => [
                        M(d.$slots, "footer")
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
}, ta = ["aria-label"], la = { key: 0 }, na = ["disabled", "aria-label"], ra = { key: 1 }, aa = { key: 1 }, oa = ["disabled", "aria-label"], sa = { key: 1 }, ia = ["disabled", "onClick", "aria-label", "aria-current"], ua = { key: 2 }, da = ["disabled", "aria-label"], ca = { key: 1 }, fa = { key: 3 }, ga = ["disabled", "aria-label"], ma = { key: 1 }, va = {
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
      set: (S) => o("update:modelValue", S)
    }), h = i(() => {
      const S = {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base"
      };
      return S[l.size] || S.md;
    }), g = i(() => {
      const S = {
        sm: "w-8 h-8 min-w-[32px]",
        md: "w-10 h-10 min-w-[40px]",
        lg: "w-12 h-12 min-w-[48px]"
      };
      return S[l.size] || S.md;
    }), k = i(() => {
      const S = {
        sm: 14,
        md: 16,
        lg: 20
      };
      return S[l.size] || S.md;
    }), $ = i(() => {
      const S = {
        sm: "gap-1",
        md: "gap-1.5",
        lg: "gap-2"
      };
      return S[l.size] || S.md;
    }), y = i(() => {
      const S = {
        sm: "rounded",
        md: "rounded-md",
        lg: "rounded-lg"
      };
      return S[l.size] || S.md;
    }), b = i(() => "border focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"), f = i(() => {
      const S = {
        default: "bg-primary text-white border-primary",
        primary: "bg-primary text-white border-primary",
        outline: "bg-primary text-white border-primary"
      };
      return S[l.variant] || S.default;
    }), d = i(() => {
      const S = {
        default: "bg-color-2 text-ui-text-color border-color",
        primary: "bg-transparent text-ui-text-color border-color",
        outline: "bg-transparent text-ui-text-color border-color"
      };
      return S[l.variant] || S.default;
    }), u = i(() => "hover:bg-color-3 hover:border-color-3"), C = i(() => "opacity-50 cursor-not-allowed"), w = i(() => {
      const S = [], F = l.totalPages, oe = s.value, E = l.maxVisiblePages;
      if (F <= E)
        for (let j = 1; j <= F; j++)
          S.push(j);
      else {
        S.push(1);
        const j = Math.floor(E / 2);
        let Q = oe - j, A = oe + j;
        Q < 2 && (Q = 2, A = E - 1), A > F - 1 && (A = F - 1, Q = F - E + 2), Q > 2 && S.push("...");
        for (let U = Q; U <= A; U++)
          S.push(U);
        A < F - 1 && S.push("..."), S.push(F);
      }
      return S;
    }), z = i(() => (s.value - 1) * l.perPage + 1), x = i(() => {
      const S = s.value * l.perPage;
      return S > l.totalItems ? l.totalItems : S;
    }), O = (S) => {
      S === s.value || S < 1 || S > l.totalPages || l.disabled || (s.value = S, o("change", S), o("page-change", S));
    }, D = () => {
      s.value > 1 && O(s.value - 1);
    }, N = () => {
      s.value < l.totalPages && O(s.value + 1);
    };
    return n({
      goToPage: O,
      previousPage: D,
      nextPage: N,
      firstPage: () => {
        O(1);
      },
      lastPage: () => {
        O(l.totalPages);
      }
    }), (S, F) => {
      const oe = Se("Icon");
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
              onClick: F[0] || (F[0] = (E) => O(1)),
              class: c([
                "inline-flex items-center justify-center transition-all",
                g.value,
                b.value,
                s.value === 1 || e.disabled ? C.value : u.value,
                e.rounded && y.value
              ]),
              "aria-label": e.firstText || "First page"
            }, [
              e.firstText ? (r(), a("span", ra, I(e.firstText), 1)) : (r(), _(oe, {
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
              onClick: D,
              class: c([
                "inline-flex items-center justify-center transition-all",
                g.value,
                b.value,
                s.value === 1 || e.disabled ? C.value : u.value,
                e.rounded && y.value
              ]),
              "aria-label": e.prevText || "Previous page"
            }, [
              e.prevText ? (r(), a("span", sa, I(e.prevText), 1)) : (r(), _(oe, {
                key: 0,
                name: "chevron-left",
                class: "rtl:-scale-x-100",
                size: k.value,
                type: e.iconType
              }, null, 8, ["size", "type"]))
            ], 10, oa)
          ])) : p("", !0),
          (r(!0), a(ue, null, ve(w.value, (E) => (r(), a("li", { key: E }, [
            E === "..." ? (r(), a("span", {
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
              onClick: (j) => O(E),
              class: c([
                "inline-flex items-center justify-center transition-all font-medium",
                g.value,
                b.value,
                E === s.value ? f.value : d.value,
                e.rounded && y.value,
                !e.disabled && E !== s.value && u.value
              ]),
              "aria-label": `Page ${E}`,
              "aria-current": E === s.value ? "page" : void 0
            }, I(E), 11, ia))
          ]))), 128)),
          e.showPrevNext ? (r(), a("li", ua, [
            m("button", {
              type: "button",
              disabled: s.value === e.totalPages || e.disabled,
              onClick: N,
              class: c([
                "inline-flex items-center justify-center transition-all",
                g.value,
                b.value,
                s.value === e.totalPages || e.disabled ? C.value : u.value,
                e.rounded && y.value
              ]),
              "aria-label": e.nextText || "Next page"
            }, [
              e.nextText ? (r(), a("span", ca, I(e.nextText), 1)) : (r(), _(oe, {
                key: 0,
                name: "chevron-right",
                class: "rtl:-scale-x-100",
                size: k.value,
                type: e.iconType
              }, null, 8, ["size", "type"]))
            ], 10, da)
          ])) : p("", !0),
          e.showFirstLast ? (r(), a("li", fa, [
            m("button", {
              type: "button",
              disabled: s.value === e.totalPages || e.disabled,
              onClick: F[1] || (F[1] = (E) => O(e.totalPages)),
              class: c([
                "inline-flex items-center justify-center transition-all",
                g.value,
                b.value,
                s.value === e.totalPages || e.disabled ? C.value : u.value,
                e.rounded && y.value
              ]),
              "aria-label": e.lastText || "Last page"
            }, [
              e.lastText ? (r(), a("span", ma, I(e.lastText), 1)) : (r(), _(oe, {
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
        }, " Page " + I(s.value) + " of " + I(e.totalPages), 3)) : p("", !0),
        e.showTotalInfo && e.totalItems ? (r(), a("div", {
          key: 1,
          class: c([
            "ml-4 text-ui-text-secondary",
            h.value
          ])
        }, I(z.value) + "-" + I(x.value) + " of " + I(e.totalItems), 3)) : p("", !0)
      ], 14, ta);
    };
  }
}, ya = /* @__PURE__ */ ge(va, [["__scopeId", "data-v-0a934a46"]]), pa = {
  key: 0,
  class: "mb-1.5 flex items-center justify-between gap-3 text-sm"
}, ha = {
  key: 0,
  class: "ui-text-color font-medium"
}, ba = {
  key: 1,
  class: "ml-auto ui-text-secondary tabular-nums"
}, xa = ["aria-label", "aria-valuemax", "aria-valuenow", "aria-valuetext"], wa = /* @__PURE__ */ Ve({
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
    ), s = i(() => ({ xs: "h-1", sm: "h-1.5", md: "h-2.5", lg: "h-4" })[n.size]), h = i(() => Be[n.rounded] ?? "rounded-full"), g = i(() => ({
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
        e.label ? (r(), a("span", ha, I(e.label), 1)) : p("", !0),
        e.showValue && !e.indeterminate ? (r(), a("span", ba, I(o.value), 1)) : p("", !0)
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
}), ka = /* @__PURE__ */ ge(wa, [["__scopeId", "data-v-e27df012"]]), Sa = ["aria-label", "aria-valuemin", "aria-valuemax", "aria-valuenow"], Ca = ["viewBox"], $a = ["cx", "cy", "r", "stroke-width"], za = ["cx", "cy", "r", "stroke-width", "stroke-dasharray", "stroke-dashoffset"], He = 48, Ba = /* @__PURE__ */ Ve({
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
    ), l = i(() => n.width ? n.width / t.value * He : t.value <= 20 ? 6 : 4.5), o = i(() => (He - l.value) / 2), s = i(() => 2 * Math.PI * o.value), h = i(() => Math.min(Math.max(n.modelValue, 0), n.max)), g = i(() => n.max > 0 ? h.value / n.max * 100 : 0), k = i(() => s.value * (1 - g.value / 100)), $ = i(() => ({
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
        viewBox: `0 0 ${He} ${He}`,
        class: c(["absolute inset-0 h-full w-full", e.indeterminate ? "ui-pc-rotate" : "-rotate-90"]),
        "aria-hidden": "true"
      }, [
        m("circle", {
          cx: He / 2,
          cy: He / 2,
          r: o.value,
          fill: "none",
          stroke: "currentColor",
          "stroke-width": l.value,
          class: "opacity-15"
        }, null, 8, $a),
        m("circle", {
          cx: He / 2,
          cy: He / 2,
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
          he(I(Math.round(g.value)) + "%", 1)
        ], !0)
      ], 4)) : p("", !0)
    ], 14, Sa));
  }
}), Ut = /* @__PURE__ */ ge(Ba, [["__scopeId", "data-v-9bd0bfed"]]), Ia = { class: "relative" }, Va = ["aria-hidden"], Ta = {
  class: "flex h-full flex-col",
  style: { minHeight: "100vh" }
}, Ma = { class: "flex items-center justify-between px-4 py-3" }, La = { class: "flex items-center gap-2" }, Aa = {
  key: 0,
  class: /* @__PURE__ */ c(["pa-2"]),
  "aria-label": "Toggle drawer"
}, Pa = { class: "flex-1 overflow-auto" }, Da = { key: 0 }, Ea = {
  key: 0,
  class: "px-3 py-2"
}, Oa = ["tabindex", "onClick", "onKeydown", "aria-expanded"], ja = { class: "flex items-center gap-2" }, Na = {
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
      const P = t.location === "left";
      return t.rail && !t.modelValue && !A.value || t.rail && t.modelValue && !A.value ? P ? "chevron-right" : "chevron-left" : P ? "chevron-left" : "chevron-right";
    });
    const l = n, o = V(!!t.modelValue), s = V(null), h = V(t.items ? [...t.items] : []), g = V("");
    pe(
      () => t.items,
      (P) => {
        h.value = t.items ? [...t.items] : [];
      }
    ), pe(
      () => t.overlayAppBar,
      (P) => {
        Ne();
      }
    );
    const k = i(() => {
      if (!t.items) return [];
      if (!g.value || g.value.trim().length === 0) return h.value;
      const P = g.value.toLowerCase();
      return h.value.filter((te) => String(te.label || te.name || "").toLowerCase().includes(P) || te.tags && String(te.tags).toLowerCase().includes(P));
    }), $ = i(() => {
      if (!t.items) return [];
      if (!t.groupBy) return [{ group: null, items: k.value }];
      const P = {}, te = typeof t.groupBy == "function" ? t.groupBy : (se) => se[t.groupBy];
      return k.value.forEach((se) => {
        const J = te(se) || "Ungrouped";
        P[J] || (P[J] = []), P[J].push(se);
      }), Object.keys(P).map((se) => ({ group: se, items: P[se] }));
    }), y = V({});
    pe($, (P) => {
      P.forEach((te) => {
        const se = String(te.group || "Ungrouped");
        y.value[se] === void 0 && (y.value[se] = !!t.groupDefaultOpen);
      });
    });
    function b(P) {
      if (!t.collapsibleGroups) return !0;
      const te = String(P || "Ungrouped");
      return !!y.value[te];
    }
    function f(P) {
      if (!t.collapsibleGroups) return;
      const te = String(P || "Ungrouped");
      y.value[te] = !y.value[te], l("group-toggle", { group: P, open: y.value[te] });
    }
    function d(P, te) {
      const se = t.groupParents && te ? t.groupParents[te] : void 0;
      (!se || !se.href) && (P.preventDefault(), f(te));
    }
    function u(P, te) {
      if (!te) return;
      const se = t.groupParents && te ? t.groupParents[te] : void 0;
      (P.key === "Enter" || P.key === " ") && (!se || !se.href) && (P.preventDefault(), P.stopPropagation(), f(te));
    }
    function C() {
      const P = s.value;
      if (!P) return;
      P.querySelectorAll("li").forEach((J) => {
        const de = J.querySelector("svg");
        de && !de.classList.contains("rail-icon") && de.classList.add("rail-icon"), Array.from(J.childNodes).forEach((je) => {
          if (je.nodeType === Node.TEXT_NODE) {
            const Ue = je.textContent?.trim();
            if (Ue && Ue.length) {
              const at = document.createElement("span");
              at.className = "rail-label", at.textContent = Ue, J.replaceChild(at, je);
            }
          } else if (je.nodeType === Node.ELEMENT_NODE) {
            const Ue = je;
            if (Ue.classList.contains("rail-label") || Ue.classList.contains("rail-icon")) return;
            Array.from(Ue.childNodes).forEach((ut) => {
              if (ut.nodeType === Node.TEXT_NODE) {
                const dt = ut.textContent?.trim();
                if (dt && dt.length) {
                  const ct = document.createElement("span");
                  ct.className = "rail-label", ct.textContent = dt, Ue.replaceChild(ct, ut);
                }
              }
            });
          }
        });
      }), P.querySelectorAll(":scope > a, :scope > button").forEach((J) => {
        J.classList.contains("nav-drawer-link") || J.classList.add("nav-drawer-link");
        const de = J.parentElement;
        if (de && de.tagName.toLowerCase() !== "li") {
          const Ae = document.createElement("li");
          Ae.className = "nav-drawer-item", de.replaceChild(Ae, J), Ae.appendChild(J);
        }
      });
    }
    let w = null, z = null, x = null;
    function O(P, te = h.value) {
      return P == null ? -1 : te.findIndex((se) => String(se.id) === String(P));
    }
    function D(P) {
      w = P.id;
    }
    function N(P) {
      if (z = P.id, P.event && P.event.clientY !== void 0) {
        const te = document.querySelector(`[data-drawer-item-id='${P.id}']`);
        if (te) {
          const se = te.getBoundingClientRect(), J = se.top + se.height / 2;
          x = P.event.clientY < J ? "before" : "after";
        }
      } else
        x = "after";
    }
    function re(P) {
      if (!t.items || !t.draggable) return;
      const te = P.sourceId !== void 0 ? P.sourceId : w, se = P.id;
      if (!te || !se || String(te) === String(se)) return;
      const J = O(te), de = O(se);
      if (J === -1 || de === -1) return;
      const Ae = [...h.value], [je] = Ae.splice(J, 1);
      Ae.splice(de, 0, je), h.value = Ae, l("update:items", Ae), l("reorder", { items: Ae }), w = null, z = null, x = null;
    }
    function ee(P) {
      s.value && (s.value.contains(P.target) || T());
    }
    pe(
      () => t.modelValue,
      (P) => {
        o.value = !!P, Je();
      }
    ), pe(
      () => t.permanent,
      (P) => {
        Je();
      }
    ), pe(o, (P) => {
      l("update:modelValue", P), l(P ? "open" : "close");
    });
    const S = i(() => t.permanent ? !0 : o.value), F = () => {
      t.permanent || (o.value = !1);
    }, oe = () => {
      t.closeOnScrimClick && F();
    }, E = (P) => {
      P.key === "Escape" && (t.temporary || t.persistent) && F();
    };
    Me(() => {
      document.addEventListener("keydown", E), document.addEventListener("click", ee), C();
    }), _t(() => {
      C();
    }), Pe(() => {
      document.removeEventListener("keydown", E), document.removeEventListener("click", ee), window.removeEventListener("resize", K);
    });
    let j = null;
    function Q(P) {
      return Array.from(P.querySelectorAll('a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'));
    }
    pe(S, (P) => {
      if (P && (t.temporary || t.persistent)) {
        const te = s.value;
        if (!te) return;
        const se = Q(te);
        se.length ? se[0].focus() : (te.setAttribute("tabindex", "-1"), te.focus()), j = (J) => {
          if (J.key !== "Tab") return;
          const de = Q(te);
          if (!de.length) return;
          const Ae = de[0], je = de[de.length - 1];
          J.shiftKey && document.activeElement === Ae ? (J.preventDefault(), je.focus()) : !J.shiftKey && document.activeElement === je && (J.preventDefault(), Ae.focus());
        }, document.addEventListener("keydown", j);
      } else
        j && (document.removeEventListener("keydown", j), j = null);
      C();
    });
    const A = V(!1), U = i(() => t.rail ? !0 : !!(t.hoverExpand || t.expandOnHover));
    let Z;
    const q = () => {
      U.value && (Z && window.clearTimeout(Z), A.value = !0);
    }, T = () => {
      U.value && (Z = window.setTimeout(() => {
        A.value = !1;
      }, 150));
    }, v = i(() => t.rail && !A.value), B = i(() => t.location === "right" ? "right-0" : "left-0"), W = i(() => v.value ? typeof t.railWidth == "number" ? `w-[${t.railWidth}px]` : String(t.railWidth) : typeof t.width == "number" ? `w-[${t.width}px]` : String(t.width)), G = i(() => {
      const P = ["fixed", "h-full", "overflow-hidden", "flex", "flex-col"];
      return t.isStuck && P.push("top-0"), t.location === "right" ? P.push("right-0") : P.push("left-0"), t.rail && P.push("transition-all"), pe(
        () => t.rail,
        (te) => {
          C();
        }
      ), P.join(" ");
    }), le = i(() => t.rail ? "drawer-rail" : ""), ye = i(() => t.rail && !v.value ? "drawer-expanded" : ""), R = i(() => !(t.rail && v.value)), X = i(() => t.location === "right" ? "translate-x-full" : "-translate-x-full"), ie = i(() => t.zIndex !== void 0 && typeof t.zIndex == "string" && t.zIndex.startsWith("z-") ? t.zIndex : t.overlayAppBar ? "z-50" : "z-10"), ke = i(() => {
      if (t.zIndex !== void 0 && typeof t.zIndex == "number")
        return { zIndex: t.zIndex };
    }), ze = i(() => {
      if (t.zIndex !== void 0 && typeof t.zIndex == "number")
        return { zIndex: t.zIndex - 1 };
    }), xe = V(0), Ne = () => {
      if (!t.appBarOffset && t.overlayAppBar) {
        xe.value = 0;
        return;
      }
      if (t.appBarHeight !== void 0 && t.appBarHeight !== null) {
        if (typeof t.appBarHeight == "number") xe.value = t.appBarHeight;
        else if (typeof t.appBarHeight == "string") {
          const P = Number(String(t.appBarHeight).replace(/px$/i, ""));
          xe.value = Number.isFinite(P) ? P : 0;
        }
        console.log("Using provided appBarHeight for top padding:", xe.value);
        return;
      }
      if (typeof document < "u") {
        const P = document.querySelector('[data-component="appbar"]');
        if (!P) {
          xe.value = 0;
          return;
        }
        const te = P.getBoundingClientRect();
        xe.value = Math.round(te.height), console.log("Computed top padding for drawer:", xe.value);
      }
    };
    Ne();
    let L;
    const K = () => {
      L && window.clearTimeout(L), L = window.setTimeout(() => {
        Ne();
      }, 100);
    };
    Me(() => {
      window.addEventListener("resize", K);
    }), Pe(() => {
      window.removeEventListener("resize", K);
    });
    const me = i(() => t.zIndex !== void 0 && typeof t.zIndex == "number" ? "" : t.overlayAppBar ? "z-40" : "z-0"), fe = be("layout", null), Te = V(null), Le = V(0);
    function Je() {
      Te.value && (Le.value = Te.value.getBoundingClientRect().width, fe && !t.rail && fe.register("drawer", t.id, {
        mode: t.modelValue || t.permanent ? "permanent" : "rail",
        right: t.location === "right",
        width: Le.value
      }));
    }
    return Me(() => {
      Te.value = s.value, Je();
      const P = new ResizeObserver(Je);
      Te.value && P.observe(Te.value), Pe(() => {
        P.disconnect(), fe && fe.unregister("drawer", t.id);
      });
    }), (P, te) => {
      const se = Se("Icon");
      return r(), a("div", Ia, [
        S.value && e.temporary ? (r(), a("div", {
          key: 0,
          class: c(["fixed inset-0", me.value]),
          style: ce([ze.value]),
          onClick: oe
        }, null, 6)) : p("", !0),
        m("nav", {
          ref_key: "navRef",
          ref: s,
          class: c([
            ie.value,
            t.location === "right" ? "border-l" : "border",
            "border-color-2 transform transition-transform duration-200 ease-in-out",
            G.value,
            B.value,
            le.value,
            ye.value,
            e.color,
            W.value,
            !S.value && !e.permanent ? X.value : "translate-x-0"
          ]),
          style: ce([ke.value, xe.value ? { paddingTop: xe.value + "px" } : void 0]),
          "aria-hidden": !S.value && !e.permanent,
          onClick: q
        }, [
          m("div", Ta, [
            m("div", Ma, [
              R.value ? M(P.$slots, "prepend", { key: 0 }, () => [
                te[1] || (te[1] = m("span", { class: "font-semibold" }, "Menu", -1))
              ], !0) : p("", !0),
              m("div", La, [
                M(P.$slots, "append", {}, void 0, !0),
                !e.permanent && !e.temporary ? (r(), a("button", Aa, [
                  e.location === "left" && !H(De) && v.value && !e.rail ? (r(), _(se, {
                    key: 0,
                    name: "chevron-right",
                    color: "fill-color-4",
                    size: "20"
                  })) : p("", !0),
                  e.location === "left" && !H(De) && !e.rail && !v.value ? (r(), _(se, {
                    key: 1,
                    name: "chevron-left",
                    color: "fill-color-4",
                    size: "20"
                  })) : p("", !0),
                  e.location === "right" && H(De) && !e.rail && v.value ? (r(), _(se, {
                    key: 2,
                    name: "chevron-left",
                    color: "fill-color-4",
                    size: "20"
                  })) : p("", !0),
                  e.location === "right" && H(De) && !e.rail && !v.value ? (r(), _(se, {
                    key: 3,
                    name: "chevron-right",
                    color: "fill-color-4",
                    size: "20"
                  })) : p("", !0)
                ])) : p("", !0),
                e.temporary ? (r(), a("button", {
                  key: 1,
                  onClick: F,
                  class: c(["ml-2 rounded p-2"]),
                  "aria-label": "Close drawer"
                }, [
                  Y(se, {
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
                t.filterable && !(t.rail && v.value) ? (r(), a("div", Ea, [
                  Y(H(wt), {
                    prepend: "magnifying-glass",
                    label: "Search",
                    modelValue: g.value,
                    "onUpdate:modelValue": te[0] || (te[0] = (J) => g.value = J),
                    placeholder: t.searchPlaceholder
                  }, null, 8, ["modelValue", "placeholder"])
                ])) : p("", !0),
                (r(!0), a(ue, null, ve($.value, (J) => (r(), a("div", {
                  key: J.group,
                  class: c(["py-2", v.value ? "py-1" : ""])
                }, [
                  J.group ? (r(), a("div", {
                    key: 0,
                    class: c(["group-header px-3 pt-3 pb-1 text-lg uppercase flex items-center justify-between", P.groupHeaderStyles, v.value ? "pt-1 pb-0 px-1" : ""]),
                    role: "button",
                    tabindex: t.collapsibleGroups ? 0 : -1,
                    onClick: ae((de) => f(J.group), ["prevent"]),
                    onKeydown: [
                      Ce(ae((de) => f(J.group), ["prevent"]), ["enter"]),
                      Ce(ae((de) => f(J.group), ["prevent"]), ["space"])
                    ],
                    "aria-expanded": b(J.group)
                  }, [
                    m("span", ja, [
                      t.renderGroupParent ? (r(), _(qe(t.groupParents && t.groupParents[J.group] && t.groupParents[J.group].href ? "a" : "button"), {
                        key: 0,
                        href: t.groupParents && t.groupParents[J.group] && t.groupParents[J.group].href || void 0,
                        class: "group-parent flex items-center gap-3 px-0 py-0 w-full text-left",
                        onClick: ae((de) => d(de, J.group), ["stop"]),
                        onKeydown: (de) => u(de, J.group)
                      }, {
                        default: ne(() => [
                          t.groupParents && t.groupParents[J.group] && t.groupParents[J.group].icon ? (r(), a("span", Na, [
                            Y(se, {
                              name: t.groupParents[J.group].icon,
                              size: "18"
                            }, null, 8, ["name"])
                          ])) : t.groupIcons && t.groupIcons[J.group] ? (r(), a("span", Ra, [
                            Y(se, {
                              name: t.groupIcons[J.group],
                              size: "18"
                            }, null, 8, ["name"])
                          ])) : p("", !0),
                          !t.rail || !v.value ? (r(), a("span", {
                            key: 2,
                            class: c(["text-lg uppercase", P.groupHeaderStyles])
                          }, I(t.groupParents && t.groupParents[J.group] && t.groupParents[J.group].label || J.group), 3)) : p("", !0)
                        ]),
                        _: 2
                      }, 1064, ["href", "onClick", "onKeydown"])) : (r(), a(ue, { key: 1 }, [
                        t.groupIcons && t.groupIcons[J.group] ? (r(), a("span", Ua, [
                          Y(se, {
                            name: t.groupIcons[J.group],
                            size: "18"
                          }, null, 8, ["name"])
                        ])) : p("", !0),
                        !t.rail || !v.value ? (r(), a("span", {
                          key: 1,
                          class: c(["text-lg uppercase", P.groupHeaderStyles])
                        }, I(J.group), 3)) : p("", !0)
                      ], 64))
                    ]),
                    t.collapsibleGroups && (!t.rail || !v.value) ? (r(), a("button", {
                      key: 0,
                      onClick: ae((de) => f(J.group), ["stop", "prevent"]),
                      onKeydown: [
                        Ce(ae((de) => f(J.group), ["stop", "prevent"]), ["enter"]),
                        Ce(ae((de) => f(J.group), ["stop", "prevent"]), ["space"])
                      ],
                      class: c(["px-2 py-1 rounded focus:outline-none", P.groupHeaderStyles]),
                      style: { opacity: 0.7 },
                      "aria-expanded": b(J.group)
                    }, [
                      Y(se, {
                        name: "chevron-down",
                        size: "16",
                        class: c({ "rotate-180": b(J.group) })
                      }, null, 8, ["class"])
                    ], 42, Ha)) : p("", !0)
                  ], 42, Oa)) : p("", !0),
                  Ee(m("ul", {
                    class: c(["py-1", v.value ? "py-0" : ""])
                  }, [
                    (r(!0), a(ue, null, ve(J.items, (de) => (r(), _(H(Ht), {
                      key: de.id,
                      id: de.id,
                      href: de.href,
                      draggable: t.draggable && !de.disabled,
                      dragging: String(H(w)) === String(de.id),
                      "is-drag-over": String(H(z)) === String(de.id),
                      "drag-pos": H(x),
                      onDragstart: D,
                      onDragover: N,
                      onDragleave: (Ae) => {
                        String(H(z)) === String(de.id) && (St(z) ? z.value = null : z = null, St(x) ? x.value = null : x = null);
                      },
                      onDrop: re
                    }, {
                      default: ne(() => [
                        de.icon ? (r(), _(se, {
                          key: 0,
                          name: de.icon,
                          size: "20",
                          class: "rail-icon mr-2"
                        }, null, 8, ["name"])) : p("", !0),
                        m("span", Wa, I(de.label), 1)
                      ]),
                      _: 2
                    }, 1032, ["id", "href", "draggable", "dragging", "is-drag-over", "drag-pos", "onDragleave"]))), 128))
                  ], 2), [
                    [Fe, b(J.group)]
                  ])
                ], 2))), 128))
              ])) : (r(), a("div", Fa, [
                M(P.$slots, "default", {}, void 0, !0)
              ]))
            ]),
            m("div", qa, [
              M(P.$slots, "footer", {}, void 0, !0)
            ])
          ])
        ], 14, Va)
      ]);
    };
  }
}, Ga = /* @__PURE__ */ ge(Ka, [["__scopeId", "data-v-177419db"]]), Ya = ["data-drawer-item-id", "draggable"], Xa = ["href"], Ja = {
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
      onDragover: ae(s, ["prevent"]),
      onDragleave: h,
      onDrop: ae(g, ["prevent"]),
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
}, Ht = /* @__PURE__ */ ge(Ja, [["__scopeId", "data-v-464014e1"]]), Qa = "h-3.5", Za = "gap-2.5", _a = /* @__PURE__ */ Ve({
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
      () => n.rounded ? Be[n.rounded] : n.variant === "rect" ? "rounded-lg" : "rounded"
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
      (r(!0), a(ue, null, ve(e.lines, ($) => (r(), a("div", {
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
}), eo = /* @__PURE__ */ ge(_a, [["__scopeId", "data-v-48b9f9b2"]]), to = {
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
    const t = e, l = n, o = V(100);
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
      return r(), _($e, {
        "enter-active-class": "transition-all duration-300",
        "enter-from-class": "translate-x-full opacity-0",
        "enter-to-class": "translate-x-0 opacity-100",
        "leave-active-class": "transition-all duration-200",
        "leave-from-class": "translate-x-0 opacity-100",
        "leave-to-class": "translate-x-full opacity-0"
      }, {
        default: ne(() => [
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
              Y(f, {
                name: g.value,
                size: 20,
                color: "text-current"
              }, null, 8, ["name"])
            ])) : p("", !0),
            m("div", lo, [
              e.title ? (r(), a("h3", no, I(e.title), 1)) : p("", !0),
              m("p", {
                class: c(["text-sm", e.multiline ? "" : "truncate"])
              }, I(e.message), 3)
            ]),
            e.action ? (r(), a("button", {
              key: 1,
              onClick: $,
              class: "flex-shrink-0 px-3 py-1 text-sm font-medium rounded hover:bg-black/10 transition-colors"
            }, I(e.action), 1)) : p("", !0),
            e.closeable ? (r(), a("button", {
              key: 2,
              onClick: k,
              class: "flex-shrink-0 p-1 rounded hover:bg-black/10 transition-colors"
            }, [
              Y(f, {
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
}, oo = /* @__PURE__ */ ge(ao, [["__scopeId", "data-v-5076a311"]]), so = {
  class: "inline-flex items-center gap-2 align-middle",
  role: "status"
}, io = {
  key: 0,
  class: "text-sm ui-text-secondary"
}, uo = /* @__PURE__ */ Ve({
  __name: "Spinner",
  props: {
    size: { default: "sm" },
    width: {},
    color: { default: "primary" },
    label: {}
  },
  setup(e) {
    return (n, t) => (r(), a("span", so, [
      Y(Ut, {
        indeterminate: "",
        size: e.size,
        width: e.width,
        color: e.color,
        "aria-label": e.label || "Loading"
      }, null, 8, ["size", "width", "color", "aria-label"]),
      e.label ? (r(), a("span", io, I(e.label), 1)) : p("", !0)
    ]));
  }
}), Wt = V(0);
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
  const t = V(!1);
  return Me(() => {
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
    const { language: t } = be("i18n", { language: V("en"), t: (w) => w, setLanguage: () => {
    } }), l = e, o = V(null), s = Ft(o, () => l.rtl), h = it(), g = i(() => !!h.item), k = i(() => !!h.default), $ = i(() => !!h.dot), y = i(() => {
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
    function d(w) {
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
    function u(w) {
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
    const C = n;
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
          ...e.direction === "vertical" && e.side === "one" ? H(s) ? { right: `${y.value / 2 - 1}px` } : { left: `${y.value / 2 - 1}px` } : {}
        })
      }, null, 6)),
      e.direction === "vertical" ? (r(), a("div", fo, [
        (r(!0), a(ue, null, ve(e.items, (x, O) => (r(), a("div", {
          key: x.id ?? O,
          class: c([
            "relative clear-both",
            e.condensed ? "mb-3" : "mb-6"
          ])
        }, [
          e.segmented && O < e.items.length - 1 ? (r(), a("div", {
            key: 0,
            class: c(["absolute w-0.5", x.lineClass || "bg-color-3"]),
            style: ce({
              // From the bottom of this dot to the top of the next one: the next
              // dot sits 0.5rem below its item's top, past the gap between items.
              top: `calc(0.5rem + ${y.value}px)`,
              bottom: `calc(-${e.condensed ? 12 : 24}px - 0.5rem)`,
              ...e.side === "one" ? H(s) ? { right: `${y.value / 2 - 1}px` } : { left: `${y.value / 2 - 1}px` } : { left: "50%", transform: "translateX(-50%)" }
            })
          }, null, 6)) : p("", !0),
          $.value ? (r(), a("div", {
            key: 1,
            class: c([
              "absolute z-10 flex items-center justify-center",
              e.side === "one" ? H(s) ? "right-0" : "left-0" : "left-1/2 -translate-x-1/2"
            ]),
            style: { top: "0.5rem" }
          }, [
            M(w.$slots, "dot", {
              item: x,
              index: O
            }, void 0, !0)
          ], 2)) : (r(), a("div", {
            key: 2,
            class: c([
              "absolute rounded-full border border-solid shadow-sm",
              u(x),
              e.side === "one" ? H(s) ? "right-0" : "left-0" : "left-1/2 -translate-x-1/2"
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
              ...d(O),
              ...x.cardStyle || {}
            }),
            role: "group",
            tabindex: "0",
            onClick: (D) => C("item-click", { item: x, index: O }),
            onKeydown: [
              Ce(ae((D) => C("item-click", { item: x, index: O }), ["prevent"]), ["enter"]),
              Ce(ae((D) => C("item-click", { item: x, index: O }), ["prevent"]), ["space"])
            ]
          }, [
            g.value ? M(w.$slots, "item", {
              key: 0,
              item: x,
              index: O
            }, void 0, !0) : k.value ? M(w.$slots, "default", {
              key: 1,
              item: x,
              index: O
            }, void 0, !0) : (r(), a(ue, { key: 2 }, [
              x.title ? (r(), a("div", mo, I(x.title), 1)) : p("", !0),
              x.time ? (r(), a("div", vo, I(x.time), 1)) : p("", !0),
              x.content ? (r(), a("div", yo, I(x.content), 1)) : p("", !0)
            ], 64))
          ], 46, go)
        ], 2))), 128))
      ])) : (r(), a("div", {
        key: 2,
        class: c(["flex gap-6 items-start justify-between relative", [e.equalizeCards ? "items-stretch" : ""]])
      }, [
        (r(!0), a(ue, null, ve(e.items, (x, O) => (r(), a("div", {
          key: x.id ?? O,
          class: "relative flex flex-col flex-1 pt-6"
        }, [
          $.value ? (r(), a("div", po, [
            M(w.$slots, "dot", {
              item: x,
              index: O
            }, void 0, !0)
          ])) : (r(), a("div", {
            key: 1,
            class: c([
              "absolute rounded-full border border-solid shadow-sm left-1/2 -translate-x-1/2 top-0",
              u(x)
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
            onClick: (D) => C("item-click", { item: x, index: O }),
            onKeydown: [
              Ce(ae((D) => C("item-click", { item: x, index: O }), ["prevent"]), ["enter"]),
              Ce(ae((D) => C("item-click", { item: x, index: O }), ["prevent"]), ["space"])
            ]
          }, [
            g.value ? M(w.$slots, "item", {
              key: 0,
              item: x,
              index: O
            }, void 0, !0) : k.value ? M(w.$slots, "default", {
              key: 1,
              item: x,
              index: O
            }, void 0, !0) : (r(), a(ue, { key: 2 }, [
              x.title ? (r(), a("div", bo, I(x.title), 1)) : p("", !0),
              x.time ? (r(), a("div", xo, I(x.time), 1)) : p("", !0),
              x.content ? (r(), a("div", wo, I(x.content), 1)) : p("", !0)
            ], 64))
          ], 46, ho)
        ]))), 128))
      ], 2))
    ], 2));
  }
}, So = /* @__PURE__ */ ge(ko, [["__scopeId", "data-v-077de07b"]]), Co = { class: "v-timeline-item" }, $o = { class: "v-timeline-item__opposite py-2 px-4" }, zo = {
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
          e.icon ? (r(), a("span", zo, I(e.icon), 1)) : p("", !0)
        ], !0)
      ], 4)),
      m("div", Bo, [
        M(t.$slots, "default", {}, void 0, !0)
      ])
    ]));
  }
}, Vo = /* @__PURE__ */ ge(Io, [["__scopeId", "data-v-6b3c0fc8"]]), To = ["id", "dir"], Mo = ["aria-orientation", "aria-label"], Lo = ["id", "aria-selected", "aria-controls", "tabindex", "disabled", "onClick", "onKeydown"], Ao = ["aria-label", "onClick"], Po = {
  key: 0,
  class: "absolute top-1/2 -translate-y-1/2 right-0 flex items-center gap-1 bg-gradient-to-l from-color-1 via-color-1 to-transparent pl-6 pr-1"
}, Do = ["id", "aria-labelledby"], Eo = {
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
    )), s = V(`tabs-${Math.random().toString(36).substr(2, 9)}`), h = V(t.modelValue), g = V(null), k = V(!1), $ = V(!1), y = V(null), b = Ft(y), f = i(() => t.scrollable), d = i(() => f.value ? t.vertical ? "overflow-y-auto" : "overflow-x-auto" : "overflow-visible"), u = ["default", "pills"], C = i(() => ({ left: "self-start", center: "self-center", right: "self-end" })[t.align] || "self-start"), w = i(() => ({ left: "justify-start", center: "justify-center", right: "justify-end" })[t.align] || "justify-start"), z = i(() => t.vertical || t.fullWidth ? "" : u.includes(t.variant) ? C.value : w.value), x = i(() => {
      const v = [];
      return t.variant === "default" ? t.vertical ? v.push("inline-flex flex-col h-auto items-stretch rounded-lg bg-color-2 p-1 ui-text-secondary") : v.push("inline-flex h-10 items-center rounded-lg bg-color-2 p-1 ui-text-secondary") : t.variant === "outline" ? t.vertical ? v.push("flex flex-col space-y-1 border-r border-color-3 pr-4") : v.push("flex border-b border-color-3") : t.variant === "pills" ? (v.push("flex gap-2"), t.vertical && v.push("flex-col")) : t.variant === "underline" && (t.vertical ? v.push("flex flex-col space-y-1 border-r-2 border-color-3 pr-4") : v.push("flex border-b-2 border-color-3")), t.fullWidth && !t.vertical && v.push("w-full"), z.value && v.push(z.value), v.join(" ");
    }), O = i(() => t.variant === "default" ? t.fullWidth ? "w-full" : "" : t.variant === "outline" || t.variant === "underline" ? t.vertical ? "" : t.fullWidth ? "w-full" : "inline-flex" : ""), D = i(() => f.value && t.contentHeight ? "flex-1 min-w-0 min-h-0 overflow-auto" : "flex-1 min-w-0"), N = i(() => {
      const v = {
        sm: "text-xs px-2.5 py-1.5",
        default: "text-sm px-3 py-2",
        lg: "text-base px-4 py-2.5"
      };
      return v[t.size] || v.default;
    }), re = i(() => {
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
    }), S = (v) => {
      const B = h.value === v, G = o.value[v]?.disabled || t.disabled;
      let le = "font-medium ";
      return t.fullWidth && !t.vertical && (le += "flex-1 "), t.vertical && (le += "w-full justify-start "), t.variant === "default" ? (le += "rounded-md ", B ? le += "bg-color-1 ui-text-color shadow-sm " : G || (le += "hover:bg-color-3 hover:ui-text-color ")) : t.variant === "outline" ? t.vertical ? (le += "rounded-md border border-transparent ", B ? le += "border-color-3 bg-color-1 ui-text-color shadow-sm " : G || (le += "ui-text-secondary hover:ui-text-color hover:bg-color-2 ")) : (le += "border-b-2 -mb-[2px] rounded-none ", B ? le += "border-primary ui-text-color " : G || (le += "border-transparent ui-text-secondary hover:ui-text-color hover:border-color-4 ")) : t.variant === "pills" ? (le += "rounded-full ", B ? le += "bg-primary text-white shadow-sm " : G || (le += "ui-text-secondary hover:ui-text-color hover:bg-color-2 ")) : t.variant === "underline" && (t.vertical ? (le += "border-r-2 -mr-[2px] rounded-none pr-4 ", B ? le += "border-primary ui-text-color " : G || (le += "border-transparent ui-text-secondary hover:ui-text-color hover:border-color-4 ")) : (le += "border-b-2 -mb-[2px] rounded-none ", B ? le += "border-primary ui-text-color " : G || (le += "border-transparent ui-text-secondary hover:ui-text-color "))), le;
    }, F = (v) => {
      const B = String(v?.badgeVariant || "").toLowerCase();
      return B.includes("error") || B.includes("danger") || B.includes("red") ? "bg-red-500 text-white" : B.includes("success") || B.includes("green") ? "bg-green-500 text-white" : B.includes("warning") || B.includes("yellow") ? "bg-yellow-500 text-white" : B.includes("info") || B.includes("blue") ? "bg-blue-500 text-white" : B.includes("secondary") ? "bg-color-3 ui-text-color" : "bg-primary text-white";
    }, oe = i(() => {
      const v = {
        sm: "mt-3",
        default: "mt-4",
        lg: "mt-6"
      };
      return t.vertical ? "pl-0" : v[t.size] || v.default;
    }), E = (v) => {
      o.value[v]?.disabled || t.disabled || (h.value = v, l("update:modelValue", v), l("change", v), f.value && Oe(() => {
        const W = document.getElementById(`tab-${s.value}-${v}`), G = g.value;
        if (W && G) {
          const le = W.offsetLeft, ye = le + W.offsetWidth, R = G.scrollLeft, X = R + G.clientWidth;
          le < R ? G.scrollTo({ left: le - 8, behavior: "smooth" }) : ye > X && G.scrollTo({ left: ye - G.clientWidth + 8, behavior: "smooth" });
        }
      }));
    }, j = (v) => {
      l("close", v);
    }, Q = (v, B) => {
      l("keydown", v, B);
      const W = o.value.length;
      let G = B;
      const le = (ye, R) => {
        let X = ye;
        for (let ie = 0; ie < W; ie++)
          if (X = (X + R + W) % W, !o.value[X]?.disabled)
            return X;
        return ye;
      };
      switch (v.key) {
        case "ArrowDown":
          t.vertical && (v.preventDefault(), G = le(B, 1));
          break;
        case "ArrowUp":
          t.vertical && (v.preventDefault(), G = le(B, -1));
          break;
        case "ArrowRight":
          t.vertical || (v.preventDefault(), G = le(B, b.value ? -1 : 1));
          break;
        case "ArrowLeft":
          t.vertical || (v.preventDefault(), G = le(B, b.value ? 1 : -1));
          break;
        case "Home":
          v.preventDefault(), G = le(-1, 1);
          break;
        case "End":
          v.preventDefault(), G = le(W, -1);
          break;
      }
      G !== B && (E(G), document.getElementById(`tab-${s.value}-${G}`)?.focus());
    }, A = (v) => {
      if (!g.value || !f.value) return;
      const B = Math.max(200, g.value.clientWidth * 0.5);
      g.value.scrollBy({ left: v * B, behavior: "smooth" });
    }, U = () => {
      if (!g.value || !f.value) {
        k.value = !1, $.value = !1;
        return;
      }
      const { scrollLeft: v, scrollWidth: B, clientWidth: W } = g.value;
      k.value = v > 0, $.value = v < B - W - 10;
    };
    pe(
      () => t.modelValue,
      (v) => {
        h.value = v;
      }
    );
    let Z = null;
    const q = () => {
      !g.value || !f.value || (Oe(U), g.value.addEventListener("scroll", U), typeof ResizeObserver < "u" && (Z = new ResizeObserver(U), Z.observe(g.value)));
    }, T = () => {
      g.value && g.value.removeEventListener("scroll", U), Z && (Z.disconnect(), Z = null);
    };
    return pe(f, (v) => {
      T(), v && q();
    }), Me(() => {
      f.value && q();
    }), Pe(() => {
      T();
    }), (v, B) => (r(), a("div", {
      ref_key: "tabRoot",
      ref: y,
      id: s.value,
      dir: H(b) ? "rtl" : "ltr",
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
          d.value,
          x.value
        ])
      }, [
        m("div", {
          class: c([
            "flex",
            e.vertical ? "flex-col space-y-1" : e.scrollable ? "flex-row whitespace-nowrap" : "flex-row flex-wrap",
            O.value
          ])
        }, [
          (r(!0), a(ue, null, ve(o.value, (W, G) => (r(), a("button", {
            id: `tab-${s.value}-${G}`,
            key: G,
            role: "tab",
            type: "button",
            "aria-selected": h.value === G,
            "aria-controls": `panel-${s.value}-${G}`,
            tabindex: h.value === G ? 0 : -1,
            disabled: W.disabled || e.disabled,
            class: c([
              "relative inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
              "disabled:pointer-events-none disabled:opacity-50",
              N.value,
              S(G)
            ]),
            onClick: (le) => E(G),
            onKeydown: (le) => Q(le, G)
          }, [
            W.icon ? (r(), _(qe(W.icon), {
              key: 0,
              class: c(re.value)
            }, null, 8, ["class"])) : p("", !0),
            m("span", null, I(W.label), 1),
            W.badge ? (r(), a("span", {
              key: 1,
              class: c([
                "inline-flex items-center justify-center rounded-full text-xs font-medium",
                ee.value,
                F(W)
              ])
            }, I(W.badge), 3)) : p("", !0),
            e.closable && !W.disabled ? (r(), a("button", {
              key: 2,
              type: "button",
              "aria-label": `Close ${W.label}`,
              class: "ml-1 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
              onClick: ae((le) => j(G), ["stop"])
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
            ])], 8, Ao)) : p("", !0)
          ], 42, Lo))), 128))
        ], 2),
        !e.vertical && e.scrollable && e.showScrollButtons && (k.value || $.value) ? (r(), a("div", Po, [
          k.value ? (r(), a("button", {
            key: 0,
            type: "button",
            class: "inline-flex items-center justify-center rounded-md h-7 w-7 ui-text-secondary hover:ui-text-primary hover:bg-color-3 transition-colors",
            onClick: B[0] || (B[0] = (W) => A(-1))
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
          ])])) : p("", !0),
          $.value ? (r(), a("button", {
            key: 1,
            type: "button",
            class: "inline-flex items-center justify-center rounded-md h-7 w-7 ui-text-secondary hover:ui-text-primary hover:bg-color-3 transition-colors",
            onClick: B[1] || (B[1] = (W) => A(1))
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
          ])])) : p("", !0)
        ])) : p("", !0)
      ], 10, Mo),
      m("div", {
        class: c(D.value)
      }, [
        (r(!0), a(ue, null, ve(o.value, (W, G) => (r(), a(ue, { key: G }, [
          !e.lazy || h.value === G ? Ee((r(), a("div", {
            key: 0,
            id: `panel-${s.value}-${G}`,
            role: "tabpanel",
            "aria-labelledby": `tab-${s.value}-${G}`,
            tabindex: 0,
            class: c(["focus-visible:outline-none", oe.value])
          }, [
            M(v.$slots, `content-${G}`, { tab: W }, () => [
              he(I(W.content), 1)
            ])
          ], 10, Do)), [
            [Fe, h.value === G]
          ]) : p("", !0)
        ], 64))), 128))
      ], 2)
    ], 10, To));
  }
}, Oo = ["title"], jo = {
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
}, Ro = { class: "sr-only" }, Uo = /* @__PURE__ */ Ve({
  __name: "ThemeToggle",
  setup(e) {
    const n = V(!1);
    Me(() => {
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
      m("span", Ro, I(n.value ? "Switch to light mode" : "Switch to dark mode"), 1)
    ], 8, Oo));
  }
}), Ho = /* @__PURE__ */ ge(Uo, [["__scopeId", "data-v-8069750e"]]), Wo = {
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
      class: c(["flex items-center justify-between gap-4", e.bg, e.border, H(Be)[e.rounded], e.padding, e.margin, e.width, e.height, e.elevation])
    }, [
      M(n.$slots, "title", {}, () => [
        e.title ? (r(), a("h1", {
          key: 0,
          class: c([n.textClass ?? "text-2xl font-semibold md:text-nowrap md:whitespace-nowrap"])
        }, I(e.title), 3)) : p("", !0)
      ]),
      M(n.$slots, "default")
    ], 2));
  }
}, Fo = { class: "relative w-full overflow-auto rounded-lg border border-color-3" }, qo = /* @__PURE__ */ Ve({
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
}), Ko = /* @__PURE__ */ Ve({
  inheritAttrs: !1,
  __name: "TableHead",
  setup(e) {
    return (n, t) => (r(), a("thead", we({ class: "bg-color-1 [&_tr]:border-b [&_tr]:border-color-3" }, n.$attrs), [
      M(n.$slots, "default")
    ], 16));
  }
}), Go = /* @__PURE__ */ Ve({
  inheritAttrs: !1,
  __name: "TableBody",
  setup(e) {
    return (n, t) => (r(), a("tbody", we({ class: "[&_tr:last-child]:border-0 divide-y divide-color-3" }, n.$attrs), [
      M(n.$slots, "default")
    ], 16));
  }
}), Yo = ["data-state"], Xo = /* @__PURE__ */ Ve({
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
}, ts = /* @__PURE__ */ Ve({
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
}), ls = /* @__PURE__ */ Ve({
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
}, os = { class: "text-sm" }, ss = /* @__PURE__ */ Ve({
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
          m("span", os, I(e.message ?? "No results found."), 1),
          M(n.$slots, "default")
        ])
      ], 8, ns)
    ]));
  }
}), is = /* @__PURE__ */ Ve({
  __name: "TableSkeleton",
  props: {
    cols: {},
    rows: {}
  },
  setup(e) {
    return (n, t) => (r(!0), a(ue, null, ve(e.rows ?? 5, (l) => (r(), a("tr", {
      key: l,
      class: "border-b border-color-3 animate-pulse"
    }, [
      (r(!0), a(ue, null, ve(e.cols ?? 4, (o) => (r(), a("td", {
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
}), us = ["dir"], ds = {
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
}, We = {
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
    size: { type: String, default: () => Ie("Base", "size") },
    id: { type: String, default: "" },
    width: { type: String, default: "w-full" },
    border: { type: String, default: "border-color-2" },
    textColor: { type: String, default: "ui-text-secondary " },
    margin: { type: String, default: "" },
    bg: { type: String, default: "bg-color-1" },
    hover: { type: String, default: "hover:border-color-3" },
    focus: { type: String, default: "focus:border-color-4" },
    rounded: { type: String, default: () => Ie("Base", "rounded") },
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
    const { language: t } = be("i18n", { language: V("en"), t: (T) => T, setLanguage: () => {
    } }), l = it(), o = n, s = e, h = be("formContext", null), k = Pt()?.uid, $ = V(!1), y = V(!1), b = V([]), f = V(!1), d = i(() => s.focused !== void 0 ? s.focused : $.value), u = i(() => {
      if (s.error === !0 || s.errorMessages && Array.isArray(s.errorMessages) && s.errorMessages.length > 0) return !0;
      if (s.errorMessage && s.errorMessage !== "") {
        if (Array.isArray(s.errorMessage))
          return s.errorMessage.length > 0;
        if (typeof s.errorMessage == "string")
          return s.errorMessage.trim() !== "";
      }
      return !!(f.value && b.value && b.value.length > 0);
    }), C = i(() => s.required ? !0 : Array.isArray(s.rules) && s.rules.includes(yt.required)), w = i(() => s.modelValue === null || s.modelValue === void 0 || s.modelValue === "" ? !1 : Array.isArray(s.modelValue) ? s.modelValue.length > 0 : (typeof s.modelValue == "boolean", !0)), z = i(() => {
      const T = [];
      return s.errorMessages && Array.isArray(s.errorMessages) && s.errorMessages.length > 0 && T.push(...s.errorMessages), s.errorMessage && (Array.isArray(s.errorMessage) && s.errorMessage.length > 0 ? T.push(...s.errorMessage) : typeof s.errorMessage == "string" && s.errorMessage.trim() !== "" && T.push(s.errorMessage)), f.value && b.value && b.value.length > 0 && T.push(...b.value), T;
    });
    function x() {
      if (b.value = [], !s.rules || s.rules.length === 0) return !0;
      for (const T of s.rules) {
        const v = T(s.modelValue);
        v !== !0 && b.value.push(v);
      }
      return b.value.length === 0;
    }
    const O = i(() => {
      let T = "";
      return s.dir == "rtl" || s.lang == "dv" ? T = "rtl" : s.dir == "ltr" || s.lang == "en" ? T = "ltr" : T = "", T;
    }), D = i(() => {
      let T = "";
      return s.lang != "" ? T = s.lang : s.dir == "rtl" ? T = "dv" : s.dir == "ltr" ? T = "en" : T = t.value, T === "dv" ? "dv" : "en";
    }), N = i(() => D.value == "dv" ? "dhivehi" : ""), re = i(() => {
      let T = tt(s.label, D.value, "");
      return typeof T == "object" && T !== null && "label" in T ? T : null;
    }), ee = i(() => {
      const T = {
        disabled: s.disabled,
        readonly: s.readonly,
        value: s.modelValue,
        required: C.value,
        "aria-invalid": u.value,
        dir: O.value
      };
      return s.id && (T.id = s.id), T;
    }), S = {
      input: (T) => U(T.target ? T.target.value : T),
      focus: Q,
      blur: A,
      change: (T) => o("change", T.target ? T.target.value : T)
    }, F = i(() => d.value || w.value || s.isOpen ? "-top-[1px]" : "top-[48%]"), oe = i(() => {
      let T = "", v = "";
      return s.size === "xs" ? (v = "text-xs", T = s.prepend || l.prepend ? "inset-4" : "inset-3") : s.size === "sm" ? (v = "text-sm", T = s.prepend || l.prepend ? "inset-8" : "inset-3") : s.size === "md" ? (v = "text-md", T = s.prepend || l.prepend ? "inset-10" : "inset-3") : s.size === "lg" ? (v = "text-lg", T = s.prepend || l.prepend ? "inset-12" : "inset-3") : s.size === "xl" ? (v = "text-lg", T = s.prepend || l.prepend ? "inset-14" : "inset-3") : (v = "text-sm", T = s.prepend || l.prepend ? "inset-8" : "inset-3"), (d.value || w.value || s.isOpen) && (D.value, T = "start-8", v = "text-xs"), T + " " + v;
    }), E = i(() => {
      const T = ["absolute flex gap-1 px-2 items-center transition-all pointer-events-none h-[1px]", oe.value, F.value];
      return d.value || w.value || s.isOpen ? T.push("bg-inherit") : T.push("bg-transparent"), u.value ? T.push("text-error") : d.value ? T.push("border-input-focus-border") : T.push("text-input-text"), T;
    }), j = i(() => {
      if (s.hideDetails) return [];
      if (u.value) return z.value;
      if (s.messages) {
        if (Array.isArray(s.messages))
          return s.messages.filter((T) => T && T.trim && T.trim() !== "");
        if (typeof s.messages == "string" && s.messages.trim() !== "")
          return [s.messages];
      }
      return s.hint && s.hint.trim() !== "" && (s.persistentHint || d.value) ? [s.hint] : [];
    });
    function Q(T) {
      $.value = !0, o("focus", T);
    }
    function A(T) {
      if ($.value = !1, f.value = !0, h?.validateOn?.value) {
        const v = h.validateOn.value;
        if (v === "blur" || Array.isArray(v) && v.includes("blur")) {
          const W = x();
          h.validate && h.validate(k, W, b.value);
        }
      } else
        x();
      o("blur", T);
    }
    function U(T) {
      o("update:modelValue", T);
    }
    function Z() {
      b.value = [], y.value = !1, f.value = !1;
    }
    const q = () => {
      const T = s.multiple ? [] : "";
      o("update:modelValue", T), o("change", T), o("click:clear");
    };
    return Me(() => {
      h && h.register(k, {
        validate: () => {
          const T = x(), v = T ? [] : b.value;
          return h.validate && h.validate(k, T, v), T;
        },
        reset: () => {
          o("update:modelValue", s.multiple ? [] : ""), Z();
        },
        resetValidation: () => {
          b.value = [], y.value = !1;
        }
      });
    }), pe(
      () => s.isOpen,
      (T, v) => {
        if (v === !0 && T === !1) {
          f.value = !0;
          const B = x();
          h?.validate && h.validate(k, B, b.value);
        }
      }
    ), Pe(() => {
      h && h.unregister(k);
    }), (T, v) => {
      const B = Se("Icon");
      return r(), a("div", {
        dir: O.value !== "" ? O.value : "",
        class: c([N.value, e.margin, e.width, "group/select overflow-visible "])
      }, [
        m("div", {
          class: c([
            "relative border focus:outline-none transition cursor-pointer flex items-center justify-between gap-2 ",
            e.width,
            s.height || H(rl)[e.size],
            H(xt)[e.size],
            u.value ? "border-red-500" : ` ${e.border}`,
            e.disabled ? "bg-color-2 cursor-not-allowed" : `${e.bg} ${e.hover} ${e.focus}`,
            e.isOpen && !u.value ? "border-color-4" : "",
            !e.isOpen && !u.value ? "border-color-2" : "",
            e.rounded ? H(Be)[e.rounded] : "",
            e.textColor
          ])
        }, [
          e.label ? (r(), a("div", {
            key: 0,
            class: c(E.value),
            "aria-hidden": "true"
          }, [
            he(I(re.value ? re.value.label : e.label) + " ", 1),
            C.value ? (r(), a("span", ds, "*")) : p("", !0)
          ], 2)) : p("", !0),
          m("div", cs, [
            T.$slots.prepend || e.prepend ? (r(), a("div", fs, [
              M(T.$slots, "prepend", {}, () => [
                Y(B, {
                  size: H(Re)[e.size],
                  name: e.prepend,
                  type: e.iconType == "outline" ? "outline" : "solid",
                  color: e.iconColor
                }, null, 8, ["size", "name", "type", "color"])
              ])
            ])) : p("", !0),
            m("div", gs, [
              M(T.$slots, "control", {
                attrs: ee.value,
                events: S
              })
            ])
          ]),
          m("div", ms, [
            e.clearable && w.value && !e.disabled ? (r(), a("button", {
              key: 0,
              class: "hover:text-input-focus-border text-input-text flex items-center invisible group-hover/select:visible transition-all cursor-pointer",
              title: "Clear selection",
              type: "button",
              onClick: ae(q, ["stop"])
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
            T.$slots.append || e.append ? (r(), a("div", vs, [
              M(T.$slots, "append", {}, () => [
                Y(B, {
                  size: H(Re)[e.size],
                  name: e.append,
                  type: e.iconType == "outline" ? "outline" : "solid",
                  color: e.iconColor
                }, null, 8, ["size", "name", "type", "color"])
              ])
            ])) : p("", !0)
          ])
        ], 2),
        j.value.length ? (r(), a("div", ys, [
          (r(!0), a(ue, null, ve(j.value, (W, G) => (r(), a("div", {
            key: G,
            class: c(u.value ? "text-red-500" : "")
          }, I(H(tt)(W, D.value, "")), 3))), 128))
        ])) : p("", !0)
      ], 10, us);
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
      let d;
      if (Array.isArray(t.modelValue)) {
        d = [...t.modelValue];
        const u = d.indexOf(t.value);
        u === -1 ? d.push(t.value) : d.splice(u, 1);
      } else
        d = t.modelValue === t.trueValue ? t.falseValue : t.trueValue;
      l("update:modelValue", d), l("change", d);
    }, h = i(() => {
      const d = {
        xs: "w-3.5 h-3.5",
        sm: "w-4 h-4",
        md: "w-5 h-5",
        lg: "w-6 h-6",
        xl: "w-7 h-7"
      };
      return d[t.size] || d.md;
    }), g = i(() => {
      const d = {
        xs: "w-2.5 h-2.5",
        sm: "w-3 h-3",
        md: "w-3.5 h-3.5",
        lg: "w-4 h-4",
        xl: "w-5 h-5"
      };
      return d[t.size] || d.md;
    }), k = i(() => {
      const d = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg"
      };
      return d[t.size] || d.md;
    }), $ = i(() => {
      const d = {
        xs: "text-xs",
        sm: "text-xs",
        md: "text-xs",
        lg: "text-sm",
        xl: "text-base"
      };
      return d[t.size] || d.md;
    }), y = i(() => {
      const d = {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded",
        lg: "rounded-lg",
        full: "rounded-full"
      };
      return d[t.rounded] || d.md;
    }), b = i(() => {
      const d = {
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
      return d[t.color] || d.primary;
    }), f = i(() => t.error ? o.value || t.indeterminate ? "bg-red-500 border-red-500" : "border-red-500 hover:border-red-600" : o.value || t.indeterminate ? b.value.checked : t.disabled ? "border-color-3 bg-color-2" : b.value.unchecked);
    return (d, u) => (r(), a("div", {
      class: c(["relative", e.margin])
    }, [
      m("label", {
        class: c([
          "inline-flex items-start gap-3 cursor-pointer select-none",
          e.disabled ? "opacity-50 cursor-not-allowed" : "",
          e.labelPosition === "left" ? "flex-row-reverse" : ""
        ]),
        onClick: ae(s, ["prevent"])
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
          Y($e, { name: "scale" }, {
            default: ne(() => [
              o.value && !e.indeterminate ? (r(), a("svg", {
                key: 0,
                class: c(["text-white", g.value]),
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [...u[0] || (u[0] = [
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
          Y($e, { name: "scale" }, {
            default: ne(() => [
              e.indeterminate ? (r(), a("svg", {
                key: 0,
                class: c(["text-white", g.value]),
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [...u[1] || (u[1] = [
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
        e.label || e.description || d.$slots.default ? (r(), a("div", ps, [
          e.label || d.$slots.default ? (r(), a("span", {
            key: 0,
            class: c([
              "ui-text-color leading-tight",
              k.value
            ])
          }, [
            M(d.$slots, "default", {}, () => [
              he(I(e.label), 1)
            ], !0),
            e.required ? (r(), a("span", hs, "*")) : p("", !0)
          ], 2)) : p("", !0),
          e.description ? (r(), a("span", {
            key: 1,
            class: c([
              "ui-text-secondary mt-0.5",
              $.value
            ])
          }, I(e.description), 3)) : p("", !0)
        ])) : p("", !0)
      ], 2),
      e.error ? (r(), a("p", bs, I(typeof e.error == "string" ? e.error : ""), 1)) : p("", !0),
      e.hint && !e.error ? (r(), a("p", xs, I(e.hint), 1)) : p("", !0)
    ], 2));
  }
}, qt = /* @__PURE__ */ ge(ws, [["__scopeId", "data-v-744adbdb"]]), ks = ["tabindex", "onKeydown"], Ss = {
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
      const u = {
        small: "px-2 py-1 text-xs min-h-6",
        default: "px-3 py-1.5 text-sm min-h-8",
        large: "px-4 py-2 text-base min-h-10"
      };
      return u[t.size] ? u[t.size] : t.size || u.default;
    }), s = i(() => t.rounded === "none" ? "rounded-none" : t.rounded === "sm" ? "rounded-sm" : t.rounded === "md" ? "rounded-md" : t.rounded === "lg" ? "rounded-lg" : t.rounded === "xl" ? "rounded-xl" : "rounded-full"), h = i(() => {
      if (t.bgColor || t.textColor || t.borderColor) {
        const w = t.bgColor || "bg-gray-100", z = t.textColor || "text-gray-800", x = t.borderColor ? `border ${t.borderColor}` : "";
        return t.variant === "outlined" ? `bg-transparent ${z} border ${x || "border-gray-300"}` : `${w} ${z} ${x}`;
      }
      const u = {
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
      }, C = u[t.color];
      return C && C[t.variant] ? C[t.variant] : t.color ? t.color : u.primary.default;
    }), g = i(() => {
      const u = "font-medium";
      return t.textClass ? `${u} ${t.textClass}` : u;
    }), k = i(() => {
      const u = {
        small: "w-3 h-3",
        default: "w-4 h-4",
        large: "w-5 h-5"
      };
      return u[t.size] || u.default;
    }), $ = i(() => {
      const u = {
        small: "w-4 h-4",
        default: "w-5 h-5",
        large: "w-6 h-6"
      };
      return `${u[t.size] || u.default} rounded-full object-cover`;
    }), y = i(() => {
      const u = {
        small: "w-4 h-4",
        default: "w-5 h-5",
        large: "w-6 h-6"
      };
      return u[t.size] || u.default;
    }), b = i(() => {
      const u = {
        small: "w-2.5 h-2.5",
        default: "w-3 h-3",
        large: "w-3.5 h-3.5"
      };
      return u[t.size] || u.default;
    }), f = () => {
      !t.disabled && t.clickable && l("click");
    }, d = () => {
      t.disabled || l("close");
    };
    return (u, C) => (r(), a("div", {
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
        Ce(f, ["enter"]),
        Ce(ae(f, ["prevent"]), ["space"])
      ]
    }, [
      u.$slots.prepend || e.avatar || e.prependIcon ? (r(), a("div", Ss, [
        M(u.$slots, "prepend", {}, () => [
          e.avatar ? (r(), a("img", {
            key: 0,
            src: e.avatar,
            alt: e.avatarAlt,
            class: c($.value)
          }, null, 10, Cs)) : e.prependIcon ? (r(), _(qe(e.prependIcon), {
            key: 1,
            class: c(k.value)
          }, null, 8, ["class"])) : (r(), a("svg", {
            key: 2,
            class: c(k.value),
            fill: "none",
            stroke: "currentColor",
            viewBox: "0 0 24 24"
          }, [...C[0] || (C[0] = [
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
          M(u.$slots, "default", {}, () => [
            he(I(e.label), 1)
          ], !0)
        ], 2)
      ]),
      u.$slots.append || e.appendIcon || e.closable ? (r(), a("div", zs, [
        M(u.$slots, "append", {}, () => [
          e.closable ? (r(), a("button", {
            key: 0,
            type: "button",
            class: c([
              "inline-flex items-center justify-center rounded-full transition-colors duration-200 hover:bg-black/10 focus:outline-none focus:ring-2 focus:ring-offset-1",
              y.value
            ]),
            disabled: e.disabled,
            onClick: ae(d, ["stop"]),
            onKeydown: [
              Ce(ae(d, ["stop"]), ["enter"]),
              Ce(ae(d, ["stop", "prevent"]), ["space"])
            ]
          }, [
            (r(), a("svg", {
              class: c(b.value),
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24"
            }, [...C[1] || (C[1] = [
              m("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "2",
                d: "M6 18L18 6M6 6l12 12"
              }, null, -1)
            ])], 2))
          ], 42, Bs)) : e.appendIcon ? (r(), _(qe(e.appendIcon), {
            key: 1,
            class: c(k.value)
          }, null, 8, ["class"])) : p("", !0)
        ], !0)
      ])) : p("", !0)
    ], 42, ks));
  }
}, Kt = /* @__PURE__ */ ge(Is, [["__scopeId", "data-v-87c674ac"]]), Vs = ["aria-label"], Ts = {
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
      (r(!0), a(ue, null, ve(e.chips, (f, d) => (r(), _(H(Kt), {
        key: h(f, d),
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
        onClick: (u) => k(f, d),
        onClose: (u) => $(f, d)
      }, Xe({ _: 2 }, [
        y.$slots.chip ? {
          name: "default",
          fn: ne((u) => [
            M(y.$slots, "chip", we({ ref_for: !0 }, { ...u, chip: f, index: d }), void 0, !0)
          ]),
          key: "0"
        } : void 0,
        y.$slots.prepend ? {
          name: "prepend",
          fn: ne((u) => [
            M(y.$slots, "prepend", we({ ref_for: !0 }, { ...u, chip: f, index: d }), void 0, !0)
          ]),
          key: "1"
        } : void 0,
        y.$slots.append ? {
          name: "append",
          fn: ne((u) => [
            M(y.$slots, "append", we({ ref_for: !0 }, { ...u, chip: f, index: d }), void 0, !0)
          ]),
          key: "2"
        } : void 0
      ]), 1032, ["label", "variant", "color", "size", "rounded", "clickable", "closable", "disabled", "avatar", "avatar-alt", "prepend-icon", "append-icon", "chip-class", "text-class", "bg-color", "text-color", "border-color", "onClick", "onClose"]))), 128))
    ], 10, Vs));
  }
}, Gt = /* @__PURE__ */ ge(Ts, [["__scopeId", "data-v-045fbbbb"]]), Ms = {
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
    rounded: { type: String, default: () => Ie("DatePicker", "rounded") },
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
    const g = i(() => o.dir || s), k = i(() => o.lang || h), $ = i(() => o.enableTimePicker !== void 0 ? o.enableTimePicker : o.type === "datetime" || o.type === "datetime-local"), y = /^\d{4}-\d{2}-\d{2}$/, b = (R) => {
      if (R instanceof Date) return isNaN(R.getTime()) ? null : R;
      if (R == null || R === "") return null;
      if (typeof R == "string" && y.test(R)) {
        const [ie, ke, ze] = R.split("-").map(Number);
        return new Date(ie, ke - 1, ze);
      }
      const X = new Date(R);
      return isNaN(X.getTime()) ? null : X;
    }, f = (R) => {
      const X = b(R);
      if (!X) return null;
      const ie = (ke) => String(ke).padStart(2, "0");
      return `${X.getFullYear()}-${ie(X.getMonth() + 1)}-${ie(X.getDate())}`;
    }, d = (R) => $.value ? R : f(R), u = i(() => {
      const R = ["modelValue", "label", "dir", "placeholder", "prepend", "append", "disabled", "readonly", "required", "clearable", "errorMessages", "rounded", "size", "border", "textColor", "bg", "width", "hint", "lang", "rules", "error", "errorMessage", "messages", "hideDetails", "id", "height", "margin", "hover", "focus", "bgColorVariant", "borderColorVariant", "textColorVariant", "labelTextSize", "iconType", "labelTextColor"], X = {};
      return R.forEach((ie) => {
        ie in o && (X[ie] = o[ie]);
      }), X;
    }), C = V(!1), w = V(o.modelValue), z = V(""), x = V(null), O = V(null), D = V(null), N = V(!1), re = V(!1), ee = V({ position: "fixed", zIndex: 9999 }), { sync: S, isRtl: F, teleportAttrs: oe } = rt(O, () => ({ dir: g.value, lang: k.value })), E = () => {
      if (!O.value) return;
      S();
      const R = O.value.getBoundingClientRect();
      ee.value = {
        position: "fixed",
        top: `${R.bottom + 4}px`,
        ...F.value ? { right: `${document.documentElement.clientWidth - R.right}px` } : { left: `${R.left}px` },
        zIndex: 9999
      };
    }, j = () => {
      C.value || (E(), C.value = !0, l("open"));
    }, Q = (R, X) => {
      if (!R) return "";
      const ie = b(R);
      if (!ie) return "";
      const ke = ie.getFullYear(), ze = String(ie.getMonth() + 1).padStart(2, "0"), xe = String(ie.getDate()).padStart(2, "0"), Ne = String(ie.getHours()).padStart(2, "0"), L = String(ie.getMinutes()).padStart(2, "0");
      String(ie.getSeconds()).padStart(2, "0");
      let K = X.replace("yyyy", ke).replace("MM", ze).replace("dd", xe);
      return $.value && (K += ` ${Ne}:${L}`), K;
    }, A = (R, X) => {
      if (!R) return null;
      const ie = R.split(" "), ke = ie[0], ze = ie[1];
      let xe = null;
      const Ne = X.includes("/") ? "/" : X.includes("-") ? "-" : "/", L = ke.split(Ne);
      if (X.startsWith("dd") ? L.length >= 3 && (xe = new Date(L[2], L[1] - 1, L[0])) : X.startsWith("MM") ? L.length >= 3 && (xe = new Date(L[2], L[0] - 1, L[1])) : X.startsWith("yyyy") && L.length >= 3 && (xe = new Date(L[0], L[1] - 1, L[2])), xe && ze && $.value) {
        const K = ze.split(":");
        K.length >= 2 && (xe.setHours(parseInt(K[0], 10) || 0), xe.setMinutes(parseInt(K[1], 10) || 0), K.length === 3 && xe.setSeconds(parseInt(K[2], 10) || 0));
      }
      return xe;
    }, U = i(() => {
      if (!o.modelValue) return "";
      if (o.range) {
        if (!Array.isArray(o.modelValue)) return "";
        const [R, X] = o.modelValue;
        return !R || !X ? "" : `${Q(R, o.format)} - ${Q(X, o.format)}`;
      }
      return Q(o.modelValue, o.format);
    });
    pe(() => o.modelValue, (R) => {
      w.value = Array.isArray(R) ? R.map(b) : b(R), z.value = U.value;
    }, { immediate: !0 }), pe(w, (R) => {
      R && b(R) && !N.value && Oe(() => {
        z.value = Q(R, o.format);
      });
    });
    const Z = (R) => {
    }, q = (R) => {
      N.value = !0, z.value = R.target.value;
      const X = o.format.includes("/") ? "/" : o.format.includes("-") ? "-" : "/", ie = z.value.split(" ")[0].split(X);
      if (ie.length === 3 && ie.every((ke) => ke.length > 0)) {
        let ke;
        if (o.format.startsWith("dd") || o.format.startsWith("MM") ? ke = ie[2] : o.format.startsWith("yyyy") && (ke = ie[0]), ke && ke.length === 4) {
          const ze = A(z.value, o.format);
          ze && !isNaN(ze.getTime()) && (w.value = new Date(ze.getTime()));
        }
      }
    }, T = () => {
      re.value = !0, j();
    }, v = () => {
      re.value = !1;
      const R = N.value;
      if (N.value = !1, !R) {
        z.value = U.value;
        return;
      }
      if (!z.value) {
        ye();
        return;
      }
      const X = A(z.value, o.format);
      X && !isNaN(X.getTime()) ? (z.value = Q(X, o.format), l("update:modelValue", d(X)), l("change", d(X)), w.value = X) : z.value = U.value;
    }, B = (R) => {
      w.value = R;
      const X = o.range && Array.isArray(R) ? R.map(d) : d(R);
      l("update:modelValue", X), l("change", X), o.range ? Array.isArray(R) && R[0] && R[1] && (z.value = `${Q(R[0], o.format)} - ${Q(R[1], o.format)}`, o.closeOnSelect && W()) : (z.value = Q(R, o.format), o.closeOnSelect && W());
    }, W = () => {
      C.value && (C.value = !1, l("close"));
    }, G = (R) => {
      const X = D.value;
      return !X || !R ? !1 : typeof R.composedPath == "function" ? R.composedPath().includes(X) : R.target instanceof Node && X.contains(R.target);
    }, le = (R) => {
      G(R) || W();
    }, ye = () => {
      w.value = null, z.value = "", N.value = !1, l("update:modelValue", null), l("change", null), l("clear");
    };
    return n({
      close: W,
      open: j,
      clear: ye
    }), (R, X) => Ee((r(), a("div", {
      ref_key: "containerRef",
      ref: O,
      class: c(["relative", e.width, e.margin])
    }, [
      Y(H(We), we(u.value, {
        "model-value": U.value,
        "onUpdate:modelValue": Z,
        "onClick:clear": ye,
        dir: g.value,
        lang: k.value,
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
        control: ne(({ attrs: ie, events: ke }) => [
          m("div", Ms, [
            Ee(m("input", {
              ref_key: "inputRef",
              ref: x,
              "onUpdate:modelValue": X[0] || (X[0] = (ze) => z.value = ze),
              type: "text",
              placeholder: re.value ? e.placeholder : "",
              disabled: e.disabled,
              readonly: e.range,
              class: c([
                "w-full bg-transparent outline-none border-none",
                "placeholder:text-gray-400",
                "focus:outline-none",
                "cursor-text"
              ]),
              onClick: X[1] || (X[1] = ae(() => {
              }, ["stop"])),
              onInput: q,
              onFocus: T,
              onBlur: (ze) => {
                v(), ke.blur(ze);
              }
            }, null, 40, Ls), [
              [ht, z.value]
            ])
          ])
        ]),
        prepend: ne(() => [...X[3] || (X[3] = [])]),
        _: 1
      }, 16, ["model-value", "dir", "lang", "label", "prepend", "append", "isOpen", "size", "disabled", "required", "bg", "border", "text-color", "rounded", "width", "hint", "persistent-hint", "rules"]),
      (r(), _(Ye, { to: "body" }, [
        Y($e, { name: "fade" }, {
          default: ne(() => [
            C.value ? (r(), a("div", we({
              key: 0,
              ref_key: "panelRef",
              ref: D
            }, H(oe), {
              class: [
                "w-fit",
                e.menuClass
              ],
              style: { ...ee.value, ...e.menuStyle }
            }), [
              m("div", As, [
                Y(H(tl), {
                  modelValue: w.value,
                  "onUpdate:modelValue": [
                    X[2] || (X[2] = (ie) => w.value = ie),
                    B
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
      [H(Et), le]
    ]);
  }
}, Lt = /* @__PURE__ */ ge(Ps, [["__scopeId", "data-v-092b6f2d"]]), Ds = ["aria-disabled", "onKeydown"], Es = ["id", "accept", "multiple", "disabled", "readonly", "required"], Os = { class: "w-full flex items-center gap-2 sm:gap-3 flex-wrap" }, js = { class: "" }, Ns = { class: "text-xs text-input-text mt-1 hidden sm:block" }, Rs = {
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
    const t = e, l = n, o = V(null), s = V(!0), h = V(""), g = V([]), k = V([]), $ = i(() => {
      const E = Array.isArray(t.errorMessages) ? t.errorMessages : [], j = Array.isArray(k.value) ? k.value : [];
      return [...E, ...j];
    });
    pe(
      () => t.modelValue,
      (E) => {
        g.value = y(E);
      },
      { immediate: !0 }
    );
    function y(E) {
      return (Array.isArray(E) ? E : []).map((Q) => ({ file: Q.file ?? Q, preview: Q.preview ?? null, _id: b() }));
    }
    function b() {
      return Math.random().toString(36).slice(2);
    }
    const f = i(() => [
      "w-full h-full flex items-center justify-between",
      "gap-2 sm:gap-3 px-2 sm:px-3",
      "cursor-pointer select-none transition",
      "bg-input-background"
    ]), d = i(() => {
      const E = t.accept && t.accept.length ? t.accept : "any file";
      return `${t.multiple ? "Upload multiple " : "Upload "}(${E}) • Max ${t.maxSizeMB}MB each`;
    });
    function u() {
      t.disabled || t.readonly || o.value?.click();
    }
    function C(E) {
      if (!E.target.files) return;
      const j = Array.from(E.target.files);
      D(j), E.target.value = "";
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
    function O(E) {
      if (s.value = !1, t.disabled) return;
      const j = E.dataTransfer, Q = j ? Array.from(j.files || []) : [];
      l("drop", Q), D(Q);
    }
    function D(E) {
      k.value = [];
      const j = [], Q = t.maxSizeMB * 1024 * 1024, A = S(t.accept);
      for (const q of E) {
        if (q.size > Q) {
          k.value.push(`${q.name} exceeds ${t.maxSizeMB}MB`), l("error", { type: "size", file: q });
          continue;
        }
        if (A.size && !F(q, A)) {
          k.value.push(`${q.name} type not allowed`), l("error", { type: "type", file: q });
          continue;
        }
        j.push(q);
      }
      if (!j.length) return;
      const U = j.map((q) => ({ file: q, preview: N(q), _id: b() })), Z = t.multiple ? g.value.concat(U) : U.slice(0, 1);
      g.value = Z, l("select", j), l("update:modelValue", Z.map((q) => ({ file: q.file, preview: q.preview }))), l("change", Z.map((q) => q.file));
    }
    function N(E) {
      if (!re(E)) return null;
      try {
        return URL.createObjectURL(E);
      } catch {
        return null;
      }
    }
    function re(E) {
      return /^image\//.test(E.type);
    }
    function ee(E) {
      const j = g.value.splice(E, 1);
      l("remove", j[0]?.file), l("update:modelValue", g.value.map((Q) => ({ file: Q.file, preview: Q.preview }))), l("change", g.value.map((Q) => Q.file));
    }
    function S(E) {
      const j = /* @__PURE__ */ new Set();
      return E && E.split(",").map((Q) => Q.trim()).filter(Boolean).forEach((Q) => j.add(Q.toLowerCase())), j;
    }
    function F(E, j) {
      if (!j || !j.size) return !0;
      const Q = E.type.toLowerCase(), A = E.name.toLowerCase().split(".").pop();
      for (const U of j)
        if (U.includes("/")) {
          const [Z, q] = U.split("/"), [T, v] = Q.split("/");
          if (q === "*") {
            if (Z === T) return !0;
          } else if (U === Q)
            return !0;
        } else if (U.startsWith(".") && A && U.slice(1) === A)
          return !0;
      return !1;
    }
    function oe(E) {
      if (E < 1024) return `${E} B`;
      const j = E / 1024;
      return j < 1024 ? `${j.toFixed(1)} KB` : `${(j / 1024).toFixed(2)} MB`;
    }
    return (E, j) => {
      const Q = Se("Icon"), A = Se("Button");
      return r(), a("div", {
        class: c([h.value, e.width])
      }, [
        Y(H(We), we(E.$props, {
          "persistent-hint": !!e.hint,
          error: $.value.length > 0,
          "is-open": s.value,
          clearable: !1
        }), {
          control: ne(({ attrs: U }) => [
            m("div", {
              class: c(f.value),
              "aria-disabled": e.disabled,
              role: "button",
              tabindex: "0",
              onClick: u,
              onKeydown: [
                Ce(ae(u, ["prevent"]), ["enter"]),
                Ce(ae(u, ["prevent"]), ["space"])
              ],
              onDragenter: ae(w, ["prevent"]),
              onDragover: ae(z, ["prevent"]),
              onDragleave: ae(x, ["prevent"]),
              onDrop: ae(O, ["prevent"])
            }, [
              m("input", {
                id: U.id,
                ref_key: "inputRef",
                ref: o,
                type: "file",
                accept: e.accept,
                multiple: e.multiple,
                class: "hidden",
                disabled: e.disabled,
                readonly: U.readonly,
                required: U.required,
                onChange: C
              }, null, 40, Es),
              m("div", Os, [
                Y(Q, {
                  name: "arrow-up-tray",
                  size: "16"
                }),
                m("div", js, [
                  j[0] || (j[0] = m("div", { class: "text-sm text-input-text truncate" }, [
                    m("span", { class: "font-medium" }, "Click to upload"),
                    he(" or drag and drop ")
                  ], -1)),
                  m("div", Ns, I(d.value), 1)
                ])
              ]),
              Y(A, {
                type: "button",
                size: "xs",
                disabled: e.disabled,
                rounded: e.rounded,
                class: "px-3 py-1.5 text-sm text-primaryText"
              }, {
                default: ne(() => [...j[1] || (j[1] = [
                  he(" Browse ", -1)
                ])]),
                _: 1
              }, 8, ["disabled", "rounded"])
            ], 42, Ds)
          ]),
          _: 1
        }, 16, ["persistent-hint", "error", "is-open"]),
        g.value.length ? (r(), a("div", Rs, [
          (r(!0), a(ue, null, ve(g.value, (U, Z) => (r(), a("div", {
            key: U._id,
            class: c(["flex items-center gap-3 p-2 border bg-color-1 ", e.border, e.rounded ? H(Be)[e.rounded] : "rounded-md"])
          }, [
            e.showPreview && re(U.file) ? (r(), a("div", Us, [
              m("img", {
                src: U.preview,
                alt: "preview",
                class: "w-full h-full object-cover",
                loading: "lazy"
              }, null, 8, Hs)
            ])) : p("", !0),
            m("div", Ws, [
              m("div", Fs, I(U.file.name), 1),
              m("div", qs, I(oe(U.file.size)), 1)
            ]),
            m("button", {
              type: "button",
              class: "text-input-text hover:text-input-focus",
              onClick: (q) => ee(Z)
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
    rounded: { type: String, default: () => Ie("InputNumber", "rounded") },
    size: { type: String, default: () => Ie("InputNumber", "size") },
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
      const v = ["modelValue", "label", "dir", "placeholder", "prepend", "append", "disabled", "readonly", "required", "clearable", "errorMessages", "rounded", "size", "border", "textColor", "bg", "width", "hint", "lang", "rules", "error", "errorMessage", "messages", "hideDetails", "id", "height", "margin", "hover", "focus", "bgColorVariant", "borderColorVariant", "textColorVariant", "labelTextSize", "iconType", "labelTextColor"], B = {};
      return v.forEach((W) => {
        W in o && (B[W] = o[W]);
      }), B;
    }), y = V(null), b = V(!1), f = V(null), d = V(null), u = i(() => {
      if (o.modelValue === null || o.modelValue === "" || o.modelValue === void 0)
        return null;
      const v = parseFloat(o.modelValue);
      return isNaN(v) ? null : v;
    }), C = i(() => u.value !== null && u.value <= o.min), w = i(() => u.value !== null && u.value >= o.max), z = i(() => ({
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
    }), O = i(() => {
      if (u.value === null) return "";
      let v = u.value;
      if (o.precision !== void 0 ? v = v.toFixed(o.precision) : v = String(v), o.thousandSeparator) {
        const B = o.thousandSeparator === !0 ? "," : o.thousandSeparator, W = v.split(".");
        W[0] = W[0].replace(/\B(?=(\d{3})+(?!\d))/g, B), v = W.join(o.decimalSeparator);
      } else o.decimalSeparator !== "." && (v = v.replace(".", o.decimalSeparator));
      return v;
    }), D = i(() => o.label && (!b.value || O.value) ? "" : o.placeholder), N = (v) => {
      if (v === "" || v === null || v === void 0) return null;
      let B = String(v);
      if (o.thousandSeparator) {
        const G = o.thousandSeparator === !0 ? "," : o.thousandSeparator;
        B = B.split(G).join("");
      }
      o.decimalSeparator !== "." && (B = B.replace(o.decimalSeparator, "."));
      const W = parseFloat(B);
      return isNaN(W) ? null : W;
    }, re = (v) => v === null ? null : Math.min(Math.max(v, o.min), o.max), ee = (v) => v === null || o.precision === void 0 ? v : parseFloat(v.toFixed(o.precision)), S = (v) => {
      if (v === "-" || v === o.decimalSeparator || v === "-" + o.decimalSeparator)
        return;
      const B = N(v);
      b.value || Q(B);
    }, F = (v) => {
      b.value = !1;
      const B = v.target.value;
      let W = N(B);
      W !== null && (W = re(W), W = ee(W)), l("update:modelValue", W), l("blur", v), l("change", W);
    }, oe = (v) => {
      b.value = !0, l("focus", v);
    }, E = (v) => {
      if (o.disabled || o.readonly) return;
      v.key === "ArrowUp" ? (v.preventDefault(), A()) : v.key === "ArrowDown" ? (v.preventDefault(), U()) : v.key === "Enter" && F(v);
      const B = ["Backspace", "Delete", "Tab", "Escape", "Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"], W = /^[0-9]$/.test(v.key), G = v.key === o.decimalSeparator || v.key === ".", le = v.key === "-" && o.allowNegative, ye = v.ctrlKey || v.metaKey;
      !B.includes(v.key) && !W && !G && !le && !ye && v.preventDefault();
    }, j = (v) => {
      !o.mouseWheel || o.disabled || o.readonly || !b.value || (v.preventDefault(), v.deltaY < 0 ? A() : U());
    }, Q = (v) => {
      v !== null && (v = re(v), v = ee(v)), l("update:modelValue", v), l("change", v);
    }, A = () => {
      if (o.disabled || o.readonly || w.value) return;
      let v = (u.value ?? 0) + o.step;
      v = re(v), v = ee(v), l("update:modelValue", v), l("change", v);
    }, U = () => {
      if (o.disabled || o.readonly || C.value) return;
      let v = (u.value ?? 0) - o.step;
      v = re(v), v = ee(v), l("update:modelValue", v), l("change", v);
    }, Z = (v) => {
      o.disabled || o.readonly || (d.value = setTimeout(() => {
        f.value = setInterval(() => {
          v === "increment" ? A() : U();
        }, 75);
      }, 400));
    }, q = () => {
      d.value && (clearTimeout(d.value), d.value = null), f.value && (clearInterval(f.value), f.value = null);
    }, T = () => {
      l("update:modelValue", null), l("change", null);
    };
    return n({
      focus: () => y.value?.focus(),
      blur: () => y.value?.blur(),
      select: () => y.value?.select(),
      increment: A,
      decrement: U
    }), (v, B) => {
      const W = Se("Icon");
      return r(), _(H(We), we($.value, {
        "model-value": O.value,
        "onUpdate:modelValue": S,
        "onClick:clear": T,
        dir: g.value,
        lang: k.value,
        readonly: e.readonly,
        disabled: e.disabled,
        clearable: e.clearable,
        focused: b.value
      }), Xe({
        control: ne(({ attrs: G, events: le }) => [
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
                onMousedown: B[4] || (B[4] = (ye) => Z("increment")),
                onMouseup: q,
                onMouseleave: q
              }, [
                Y(W, {
                  name: "chevron-up",
                  size: x.value.stackedIcon
                }, null, 8, ["size"])
              ], 42, Zs),
              m("button", {
                type: "button",
                disabled: e.disabled || C.value,
                class: c([
                  "flex-1 flex items-center justify-center transition-colors",
                  "hover:bg-color-3",
                  x.value.stackedButton,
                  e.disabled || C.value ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                ]),
                onClick: U,
                onMousedown: B[5] || (B[5] = (ye) => Z("decrement")),
                onMouseup: q,
                onMouseleave: q
              }, [
                Y(W, {
                  name: "chevron-down",
                  size: x.value.stackedIcon
                }, null, 8, ["size"])
              ], 42, _s)
            ])) : p("", !0),
            e.prefix ? (r(), a("span", {
              key: 1,
              class: c(["ui-text-secondary select-none", x.value.affix])
            }, I(e.prefix), 3)) : p("", !0),
            m("input", {
              ref_key: "inputRef",
              ref: y,
              value: O.value,
              type: "text",
              inputmode: "decimal",
              placeholder: D.value,
              disabled: e.disabled,
              readonly: e.readonly,
              class: c([
                "flex-1 w-full bg-transparent outline-none border-none",
                "placeholder:text-gray-400",
                z.value,
                e.disabled ? "cursor-not-allowed" : "",
                e.readonly ? "cursor-default" : ""
              ]),
              onInput: B[6] || (B[6] = (ye) => S(ye.target.value)),
              onBlur: (ye) => {
                F(ye), le.blur?.(ye);
              },
              onFocus: (ye) => {
                oe(ye), le.focus?.(ye);
              },
              onKeydown: E,
              onWheel: j
            }, null, 42, ei),
            e.suffix ? (r(), a("span", {
              key: 2,
              class: c(["ui-text-secondary select-none", x.value.affix])
            }, I(e.suffix), 3)) : p("", !0),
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
                onMousedown: B[7] || (B[7] = (ye) => Z("increment")),
                onMouseup: q,
                onMouseleave: q
              }, [
                Y(W, {
                  name: "chevron-up",
                  size: x.value.stackedIcon
                }, null, 8, ["size"])
              ], 42, li),
              m("button", {
                type: "button",
                disabled: e.disabled || C.value,
                class: c([
                  "flex-1 flex items-center justify-center transition-colors",
                  "hover:bg-color-3",
                  x.value.stackedButton,
                  e.disabled || C.value ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                ]),
                onClick: U,
                onMousedown: B[8] || (B[8] = (ye) => Z("decrement")),
                onMouseup: q,
                onMouseleave: q
              }, [
                Y(W, {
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
          fn: ne(() => [
            m("button", {
              type: "button",
              disabled: e.disabled || C.value,
              class: c([
                "flex items-center justify-center transition-colors",
                "hover:bg-color-3 rounded-l",
                x.value.button,
                e.disabled || C.value ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
              ]),
              onClick: U,
              onMousedown: B[0] || (B[0] = (G) => Z("decrement")),
              onMouseup: q,
              onMouseleave: q,
              onTouchstart: B[1] || (B[1] = ae((G) => Z("decrement"), ["prevent"])),
              onTouchend: q
            }, [
              Y(W, {
                name: "minus",
                size: x.value.icon
              }, null, 8, ["size"])
            ], 42, Ys)
          ]),
          key: "0"
        } : void 0,
        e.showControls && e.controlsPosition === "sides" ? {
          name: "append",
          fn: ne(() => [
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
              onMousedown: B[2] || (B[2] = (G) => Z("increment")),
              onMouseup: q,
              onMouseleave: q,
              onTouchstart: B[3] || (B[3] = ae((G) => Z("increment"), ["prevent"])),
              onTouchend: q
            }, [
              Y(W, {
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
}, ui = {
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
    const l = e, o = be("parentDir", ""), s = be("parentLang", ""), h = i(() => l.dir || o), g = i(() => l.lang || s), k = V(!1), $ = i(() => k.value ? "text" : "password"), y = i(() => {
      const ee = ["label", "hint", "persistentHint", "disabled", "readonly", "required", "error", "errorMessages", "clearable", "size", "id", "prepend", "append", "isOpen", "bg", "border", "textColor", "rounded", "dir", "lang", "width", "rules", "errorMessage", "messages", "hideDetails", "height", "margin", "hover", "focus", "bgColorVariant", "borderColorVariant", "textColorVariant", "labelTextSize", "iconType", "labelTextColor"], S = {};
      return ee.forEach((F) => {
        F in l && (S[F] = l[F]);
      }), S;
    }), b = t, f = V(null), d = V(null), u = V(!1), C = i(() => l.id || `input-${Math.random().toString(36).substr(2, 9)}`), w = i(() => [
      "w-full bg-transparent outline-none border-none",
      "placeholder:text-gray-400",
      "focus:outline-none"
    ]), z = (ee) => {
      const S = ee.target.value;
      b("update:modelValue", S);
    }, x = (ee) => {
      u.value = !0, b("focus", ee);
    }, O = (ee) => {
      u.value = !1, b("blur", ee);
    }, D = (ee) => {
      b("enter", l.modelValue);
    }, N = () => {
      b("update:modelValue", ""), b("clear"), f.value?.focus();
    };
    return n({ focus: () => {
      f.value?.focus();
    }, clear: N }), (ee, S) => {
      const F = Se("Icon");
      return r(), a("div", {
        ref_key: "containerRef",
        ref: d,
        class: c(["relative", e.containerClass, e.width])
      }, [
        Y(H(We), we(y.value, {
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
          "is-open": u.value,
          "onClick:clear": N,
          bg: e.bg,
          border: e.border,
          "text-color": e.textColor,
          rounded: e.rounded,
          dir: h.value,
          lang: g.value,
          width: e.width,
          rules: e.rules
        }), Xe({
          control: ne(({ attrs: oe, events: E }) => [
            m("div", ai, [
              e.prefix ? (r(), a("span", oi, I(e.prefix), 1)) : p("", !0),
              m("input", we({
                ref_key: "inputRef",
                ref: f
              }, oe, bt(E, !0), {
                type: e.type === "password" ? $.value : e.type,
                value: e.modelValue,
                placeholder: u.value && !e.modelValue ? e.placeholder : "",
                class: w.value,
                onInput: z,
                onKeydown: Ce(D, ["enter"]),
                onFocus: x,
                onBlur: O
              }), null, 16, si),
              e.suffix ? (r(), a("span", ii, I(e.suffix), 1)) : p("", !0)
            ])
          ]),
          _: 2
        }, [
          e.loading || e.type === "password" ? {
            name: "append",
            fn: ne(() => [
              e.type === "password" && k.value ? (r(), _(F, {
                key: 0,
                onClick: S[0] || (S[0] = (oe) => k.value = !1),
                size: H(Re)[e.size],
                name: "eye",
                type: e.iconType == "outline" ? "outline" : "solid"
              }, null, 8, ["size", "type"])) : p("", !0),
              e.type === "password" && !k.value ? (r(), _(F, {
                key: 1,
                onClick: S[1] || (S[1] = (oe) => k.value = !0),
                size: H(Re)[e.size],
                name: "eye-slash",
                type: e.iconType == "outline" ? "outline" : "solid"
              }, null, 8, ["size", "type"])) : p("", !0),
              e.loading ? (r(), a("svg", ui, [...S[2] || (S[2] = [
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
}, di = ["value", "placeholder"], ci = {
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
    const l = e, o = be("parentDir", ""), s = be("parentLang", ""), h = i(() => l.dir || o), g = i(() => l.lang || s), k = t, $ = V(null), y = V(null), b = V(!1);
    let f = null;
    const d = i(() => l.id || `search-${Math.random().toString(36).substr(2, 9)}`), u = i(() => [
      "w-full bg-transparent outline-none border-none",
      "placeholder:text-gray-400",
      "focus:outline-none"
    ]), C = (N) => {
      const re = N.target.value;
      k("update:modelValue", re), clearTimeout(f), f = setTimeout(() => {
        k("input", re), k("search", re);
      }, l.debounce);
    }, w = (N) => {
      b.value = !0, k("focus", N);
    }, z = (N) => {
      b.value = !1, k("blur", N);
    }, x = (N) => {
      k("enter", l.modelValue), k("search", l.modelValue);
    }, O = () => {
      k("update:modelValue", ""), k("clear"), $.value?.focus();
    }, D = () => {
      $.value?.focus();
    };
    return Pe(() => {
      clearTimeout(f);
    }), n({ focus: D, clear: O }), (N, re) => (r(), a("div", {
      ref_key: "containerRef",
      ref: y,
      class: c(["relative", e.containerClass, e.width])
    }, [
      Y(H(We), {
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
        id: d.value,
        prepend: e.prepend,
        append: e.append,
        "is-open": b.value,
        "onClick:clear": O,
        bg: e.bg,
        border: e.border,
        "text-color": e.textColor,
        rounded: e.rounded,
        dir: h.value,
        lang: g.value,
        width: e.width,
        rules: e.rules
      }, Xe({
        control: ne(({ attrs: ee, events: S }) => [
          m("input", we({
            ref_key: "inputRef",
            ref: $
          }, ee, bt(S, !0), {
            type: "search",
            value: e.modelValue,
            placeholder: b.value && !e.modelValue || !e.label && !e.modelValue ? e.placeholder : "",
            class: u.value,
            onInput: C,
            onKeydown: Ce(x, ["enter"]),
            onFocus: w,
            onBlur: z
          }), null, 16, di)
        ]),
        _: 2
      }, [
        e.loading ? {
          name: "append",
          fn: ne(() => [
            re[0] || (re[0] = m("svg", {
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
}, fi = /* @__PURE__ */ ge(ci, [["__scopeId", "data-v-d672028c"]]), gi = {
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
    rounded: { type: String, default: () => Ie("Select", "rounded") },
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
    const l = t, o = V(""), s = V(null), h = V(null), g = V(null), k = V({ position: "fixed" });
    V("");
    const $ = V(!1), y = V(!1), b = V(null), f = V([]);
    V([]);
    const d = e, u = be("parentDir", ""), C = be("parentLang", ""), w = be("formContext", null), z = be("api", null), x = i(() => d.dir || u), O = i(() => d.lang || C), D = i(() => {
      const L = ["modelValue", "label", "dir", "placeholder", "prepend", "append", "disabled", "readonly", "required", "clearable", "multiple", "errorMessages", "rounded", "size", "border", "textColor", "bg", "width", "hint", "lang", "rules", "error", "errorMessage", "messages", "hideDetails", "id", "height", "margin", "hover", "focus", "bgColorVariant", "borderColorVariant", "textColorVariant", "labelTextSize", "iconType", "labelTextColor"], K = {};
      return L.forEach((me) => {
        me in d && (K[me] = d[me]);
      }), K;
    }), N = V(!1), { sync: re, teleportAttrs: ee } = rt(h, () => ({ dir: x.value, lang: O.value }));
    pe(N, (L) => {
      L && re();
    }, { flush: "sync" });
    const S = i(() => d.url && f.value.length > 0 ? f.value : d.items), F = async () => {
      if (d.url && !(d.cacheItems && f.value.length > 0)) {
        y.value = !0, b.value = null;
        try {
          let L;
          if (z)
            L = await z.get(d.url);
          else {
            const fe = await fetch(d.url);
            if (!fe.ok) throw new Error(`HTTP error! status: ${fe.status}`);
            L = { data: await fe.json() };
          }
          const K = L.data;
          let me = null;
          if (Array.isArray(K))
            me = K;
          else if (K.data && Array.isArray(K.data))
            me = K.data;
          else if (K.items && Array.isArray(K.items))
            me = K.items;
          else if (K.results && Array.isArray(K.results))
            me = K.results;
          else
            for (const fe in K)
              if (Array.isArray(K[fe])) {
                me = K[fe];
                break;
              }
          if (!me)
            throw new Error("No array found in response");
          f.value = me;
        } catch (L) {
          console.error("Error fetching items:", L), b.value = L.message || "Failed to load items";
        } finally {
          y.value = !1;
        }
      }
    };
    Me(() => {
      d.eager && d.url && F();
    });
    const oe = (L) => {
      $.value = !0, l("focus", L);
    }, E = (L) => {
      $.value = !1, l("blur", L);
    }, j = (L) => {
      l("update:modelValue", L);
    }, Q = (L) => {
      l("enter", d.modelValue), l("search", d.modelValue);
    }, A = () => {
      X(), s.value?.focus();
    }, U = i(() => [
      "bg-transparent outline-none border-none flex-1 min-w-0 max-w-auto",
      "placeholder:text-neutral-300",
      "focus:outline-none",
      // For multiple select with badges, make input flexible to fit remaining space
      d.multiple && Z.value.length > 0 ? "flex-1 min-w-0" : "w-full",
      !d.multiple && q.value && !o.value ? "text-transparent" : "",
      d.searchable ? "cursor-text" : "no-caret invisible cursor-pointer"
    ]), Z = i(() => d.multiple ? Array.isArray(d.modelValue) ? d.modelValue : [] : d.modelValue !== null && d.modelValue !== void 0 ? [d.modelValue] : []), q = i(() => {
      const L = S.value.find((K) => String(B(K)) === String(d.modelValue));
      return L ? v(L) : "";
    });
    i(() => d.multiple ? Z.value.length > 0 ? `${Z.value.length} selected` : "" : q.value);
    const T = i(() => o.value ? S.value.filter((L) => v(L).toLowerCase().includes(o.value.toLowerCase())) : S.value), v = (L) => L ? typeof L == "string" || typeof L == "number" ? L.toString() : typeof d.itemTitle == "function" ? d.itemTitle(L) : L[d.itemTitle] || "" : "", B = (L) => {
      if (!L) return "";
      if (typeof L == "string" || typeof L == "number") return L;
      if (typeof d.itemValue == "function") return d.itemValue(L);
      const K = L[d.itemValue];
      return K !== void 0 ? K : L;
    }, W = (L) => {
      const K = S.value.find((me) => String(B(me)) === String(L));
      return K ? v(K) : L.toString();
    }, G = (L) => Z.value.some((K) => String(K) === String(L)), le = (L) => {
      const K = d.returnObject ? L : B(L);
      if (d.multiple) {
        let me = [...Z.value];
        const fe = B(L), Te = me.findIndex((Le) => String(Le) === String(fe));
        Te > -1 ? me.splice(Te, 1) : me.push(fe), l("update:modelValue", me);
      } else
        l("update:modelValue", K), l("change", K), l("select", L), N.value = !1, o.value = "";
    }, ye = (L) => {
      if (!d.multiple) {
        xe();
        return;
      }
      xe();
    }, R = (L) => {
      if (d.multiple) {
        const K = Z.value.filter((me) => String(me) !== String(L));
        l("update:modelValue", K), l("change", K);
      }
    }, X = () => {
      const L = d.multiple ? [] : "";
      l("update:modelValue", L), l("change", L), l("clear");
    }, ie = async () => {
      d.disabled || N.value || (N.value = !0, d.url && !d.eager && await F(), l("open"), d.searchable && Oe(() => {
        s.value?.focus();
      }));
    }, ke = async () => {
      d.disabled || (N.value ? (N.value = !1, l("close"), o.value = "") : await ie());
    }, ze = () => {
      d.searchable && !N.value && ie();
    }, xe = () => {
      if (N.value = !1, o.value = "", w?.validateOn?.value) {
        const L = w.validateOn.value;
        (L === "blur" || Array.isArray(L) && L.includes("blur")) && Oe(() => {
        });
      }
      l("close");
    };
    pe(N, async (L) => {
      if (!L) {
        o.value = "";
        return;
      }
      await Oe(), Ne();
    });
    function Ne() {
      if (!h.value) return;
      const L = h.value.getBoundingClientRect(), K = 4, me = window.innerHeight - L.bottom - K, fe = L.top - K, Te = 80, Le = me < Te && fe > me;
      k.value = {
        position: "fixed",
        left: `${L.left}px`,
        width: d.dropdownWidth || `${L.width}px`,
        zIndex: 9999,
        overflowY: "auto",
        ...Le ? {
          bottom: `${window.innerHeight - L.top + K}px`,
          maxHeight: `${Math.min(fe, 240)}px`
        } : {
          top: `${L.bottom + K}px`,
          maxHeight: `${Math.max(Math.min(me, 240), Te)}px`
        }
      };
    }
    return n({
      close: xe,
      open: () => ke(),
      clear: X,
      refresh: F,
      focus: () => {
        d.searchable && N.value && s.value?.focus();
      }
    }), (L, K) => {
      const me = Se("Icon");
      return Ee((r(), a("div", {
        ref_key: "triggerRef",
        ref: h,
        class: c(["relative group", e.width, e.margin])
      }, [
        Y(H(We), we(D.value, {
          "model-value": e.modelValue,
          "onUpdate:modelValue": j,
          dir: x.value,
          lang: O.value,
          label: e.label,
          prepend: e.prepend,
          append: e.append,
          isOpen: N.value,
          focused: $.value,
          size: e.size,
          onClick: ke,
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
          "onClick:clear": A
        }), {
          control: ne(({ attrs: fe, events: Te }) => [
            m("div", gi, [
              Ee(m("input", {
                ref_key: "searchInputRef",
                ref: s,
                "onUpdate:modelValue": K[0] || (K[0] = (Le) => o.value = Le),
                id: fe.id,
                disabled: fe.disabled,
                required: fe.required,
                dir: fe.dir,
                type: "text",
                size: "1",
                placeholder: $.value && !o.value && !q.value || !o.value && !e.label ? e.placeholder : "",
                class: c(U.value),
                onClick: ae(ie, ["stop"]),
                onInput: ze,
                onFocus: oe,
                onBlur: E,
                onKeydown: Ce(Q, ["enter"])
              }, null, 42, mi), [
                [ht, o.value]
              ]),
              !q.value && !e.multiple && !o.value && !e.label ? (r(), a("div", vi, I(e.placeholder), 1)) : p("", !0),
              q.value && !e.multiple && !o.value ? (r(), a("div", yi, I(q.value), 1)) : p("", !0),
              e.multiple && Z.value.length > 0 ? (r(), a("div", pi, [
                Z.value.length < 2 ? (r(!0), a(ue, { key: 0 }, ve(Z.value, (Le) => (r(), a("div", { key: Le }, [
                  m("div", {
                    class: c(["px-2 py-0.5 text-xs flex items-center gap-1 border border-dashed whitespace-nowrap", e.textColor, e.border, e.rounded ? H(Be)[e.rounded] : ""])
                  }, [
                    m("div", hi, I(W(Le)), 1),
                    Y(me, {
                      onClick: ae((Je) => R(Le), ["stop"]),
                      name: "x-mark",
                      type: "outline",
                      size: "10",
                      color: "text-current"
                    }, null, 8, ["onClick"])
                  ], 2)
                ]))), 128)) : (r(), a("div", {
                  key: 1,
                  class: c(["px-2 py-0.5 text-xs flex items-center gap-1 border border-dashed whitespace-nowrap flex-shrink-0", e.textColor, e.border, e.rounded ? H(Be)[e.rounded] : ""])
                }, [
                  m("div", null, I(Z.value.length) + " selected", 1)
                ], 2))
              ])) : p("", !0)
            ])
          ]),
          append: ne(() => [
            e.append ? (r(), _(me, {
              key: 1,
              name: e.append,
              type: "outline",
              size: "16",
              color: "text-input-border"
            }, null, 8, ["name"])) : (r(), _(me, {
              key: 0,
              name: "chevron-down",
              type: "outline",
              size: "16",
              color: "text-input-border",
              class: c(["transition-transform duration-200", N.value ? "rotate-180" : ""])
            }, null, 8, ["class"]))
          ]),
          _: 1
        }, 16, ["model-value", "dir", "lang", "label", "prepend", "append", "isOpen", "focused", "size", "disabled", "readonly", "required", "bg", "border", "text-color", "rounded", "width", "hint", "persistent-hint", "rules"]),
        (r(), _(Ye, { to: "body" }, [
          Y($e, { name: "fade" }, {
            default: ne(() => [
              N.value ? (r(), a("div", we({
                key: 0,
                ref_key: "dropdownRef",
                ref: g
              }, H(ee), {
                class: [
                  "shadow-lg z-[9999] overflow-hidden",
                  e.bg ?? "ui-bg-color",
                  e.border ? "border " + e.border : "border border-color",
                  e.rounded ? H(Be)[e.rounded] : "rounded-lg",
                  e.menuClass
                ],
                style: { ...k.value, ...e.menuStyle }
              }), [
                m("ul", bi, [
                  T.value.length === 0 ? (r(), a("li", xi, [
                    M(L.$slots, "no-data", {}, () => [
                      K[2] || (K[2] = he("No items found", -1))
                    ], !0)
                  ])) : p("", !0),
                  (r(!0), a(ue, null, ve(T.value, (fe, Te) => (r(), a("li", {
                    key: B(fe),
                    onMousedown: (Le) => {
                      Le.preventDefault(), le(fe);
                    },
                    class: c([
                      "px-2.5 py-1.5 cursor-pointer transition flex items-center text-sm rounded-lg ui-text-color",
                      G(B(fe)) ? e.selectedItemClass || "bg-primary/10 text-primary font-medium" : e.itemClass || "hover:bg-color-1",
                      e.itemHoverClass
                    ])
                  }, [
                    M(L.$slots, "item", {
                      item: fe,
                      index: Te,
                      selected: G(B(fe))
                    }, () => [
                      m("div", ki, [
                        e.multiple ? (r(), _(H(qt), {
                          key: 0,
                          "model-value": G(B(fe)),
                          value: Te,
                          label: v(fe),
                          required: !1,
                          error: !1,
                          onClick: K[1] || (K[1] = ae(() => {
                          }, ["stop"]))
                        }, null, 8, ["model-value", "value", "label"])) : p("", !0),
                        e.multiple ? p("", !0) : (r(), a("span", Si, I(v(fe)), 1)),
                        !e.multiple && G(B(fe)) ? (r(), a("svg", Ci, [...K[3] || (K[3] = [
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
        [H(Et), [ye, { ignore: [g.value] }]]
      ]);
    };
  }
}, zi = /* @__PURE__ */ ge($i, [["__scopeId", "data-v-36ac696a"]]), Bi = ["value", "placeholder", "rows", "maxlength"], Ii = {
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
    const l = e, o = be("parentDir", ""), s = be("parentLang", ""), h = i(() => l.dir || o), g = i(() => l.lang || s), k = t, $ = V(null), y = V(null), b = V(!1), f = i(() => l.id || `input-${Math.random().toString(36).substr(2, 9)}`), d = i(() => [
      "w-full bg-transparent outline-none border-none",
      "placeholder:text-gray-400",
      "focus:outline-none"
    ]), u = (D) => {
      const N = D.target.value;
      k("update:modelValue", N);
    }, C = (D) => {
      b.value = !0, k("focus", D);
    }, w = (D) => {
      b.value = !1, k("blur", D);
    }, z = (D) => {
      k("enter", l.modelValue);
    }, x = () => {
      k("update:modelValue", ""), k("clear"), $.value?.focus();
    };
    return n({ focus: () => {
      $.value?.focus();
    }, clear: x }), (D, N) => (r(), a("div", {
      ref_key: "containerRef",
      ref: y,
      class: c(["relative", e.containerClass, e.width])
    }, [
      Y(H(We), we(D.$props, {
        "model-value": e.modelValue,
        error: !!e.error || e.errorMessages.length > 0,
        clearable: e.clearable && !e.loading,
        id: f.value,
        "is-open": b.value,
        "onClick:clear": x,
        dir: h.value,
        lang: g.value,
        rules: e.rules
      }), Xe({
        control: ne(({ attrs: re, events: ee }) => [
          m("textarea", we({
            ref_key: "inputRef",
            ref: $
          }, re, bt(ee, !0), {
            type: "text",
            value: e.modelValue,
            placeholder: b.value && !e.modelValue ? e.placeholder : "",
            class: d.value,
            rows: e.rows,
            maxlength: e.maxlength,
            onInput: u,
            onKeydown: Ce(z, ["enter"]),
            onFocus: C,
            onBlur: w
          }), null, 16, Bi)
        ]),
        _: 2
      }, [
        e.loading ? {
          name: "append",
          fn: ne(() => [
            N[0] || (N[0] = m("svg", {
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
}, Vi = /* @__PURE__ */ ge(Ii, [["__scopeId", "data-v-f4b34525"]]), Ti = {
  UiButton: kl,
  UiRadio: Ml,
  UiRadioGroup: El,
  UiRadioItem: Rl,
  UiSwitch: Gl,
  UiAppBar: nn,
  UiAvatar: Nt,
  UiBadge: an,
  UiBanner: vn,
  UiBreadcrumbs: Cn,
  UiCard: Bn,
  UiConfirmDialog: An,
  UiDivider: En,
  UiDrawer: Wn,
  UiDropdown: Kn,
  UiDropdownItem: Qn,
  UiExpansion: cr,
  UiFooter: Lr,
  UiForm: Ar,
  UiGroupCard: Er,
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
  UiTab: Eo,
  UiToolbar: Wo,
  UiTable: qo,
  UiTableHead: Ko,
  UiTableBody: Go,
  UiTableRow: Xo,
  UiTh: ts,
  UiTd: ls,
  UiTableEmpty: ss,
  UiTableSkeleton: is,
  UiBase: We,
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
function Oi(e) {
  const n = i(
    () => typeof e == "boolean" ? e : De.value
  ), t = i(() => n.value ? "rtl" : "ltr");
  return { isRtl: n, rtlClass: t };
}
const At = fl(), ji = {
  install(e, n = {}) {
    ml(n), e.provide("snackbar", At), e.config.globalProperties.$snackbar = At, e.use(Mi), e.use(ll), e.use(nl), e.directive("tooltip", dl);
  }
};
export {
  nn as AppBar,
  Nt as Avatar,
  an as Badge,
  vn as Banner,
  We as Base,
  Cn as Breadcrumbs,
  kl as Button,
  Bn as Card,
  qt as Checkbox,
  Kt as Chip,
  Gt as ChipGroup,
  An as ConfirmDialog,
  Lt as DatePicker,
  Lt as Datepicker,
  En as Divider,
  Wn as Drawer,
  Kn as Dropdown,
  Qn as DropdownItem,
  cr as Expansion,
  Gs as File,
  Lr as Footer,
  Ar as Form,
  Er as GroupCard,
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
  El as RadioGroup,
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
  Eo as Tab,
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
  Ie as getDefault,
  $t as setRtl,
  In as useConfirm,
  nt as useI18n,
  Oi as useRtl,
  fl as useSnackbar,
  rt as useTeleportDir,
  Ei as useUiConfig
};
//# sourceMappingURL=index.js.map
