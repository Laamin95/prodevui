import { computed as i, ref as M, watch as ve, shallowRef as Nt, triggerRef as xt, readonly as Rt, reactive as nt, inject as pe, createElementBlock as a, openBlock as r, normalizeClass as m, createCommentVNode as y, createElementVNode as c, renderSlot as O, createBlock as _, unref as W, toDisplayString as I, createTextVNode as ye, Fragment as ie, renderList as fe, withModifiers as le, createVNode as G, Transition as Ce, withCtx as ne, provide as Xe, toRef as lt, resolveComponent as he, normalizeStyle as ge, onMounted as Me, onBeforeUnmount as Ve, withDirectives as Te, vShow as He, defineComponent as Le, useSlots as at, nextTick as Oe, Teleport as Ze, withKeys as xe, vModelText as pt, resolveDynamicComponent as Ue, createSlots as Ke, onUpdated as Ht, isRef as wt, createStaticVNode as Ut, mergeProps as ke, getCurrentInstance as Ft, toHandlers as yt, useAttrs as qt, defineAsyncComponent as ut, normalizeProps as Wt, guardReactiveProps as Kt } from "vue";
import { vOnClickOutside as Mt } from "@vueuse/components";
import { VueDatePicker as Gt } from "@vuepic/vue-datepicker";
const gt = {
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
}, Yt = {
  install(e) {
    e.config.globalProperties.$rules = gt, e.provide("validationRules", gt);
  }
}, kt = {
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
}, dt = M(localStorage.getItem("language") || "en"), _e = () => {
  const e = (l, o = "") => {
    const s = o || dt.value, h = l.split(".");
    let v = kt[s];
    for (const k of h)
      v = v?.[k];
    return v || l;
  }, n = (l) => {
    kt[l] && (dt.value = l, localStorage.setItem("language", l), document.documentElement.lang = l);
  }, t = i(() => dt.value);
  return {
    t: e,
    setLanguage: n,
    language: t
  };
}, De = M(!1);
function St(e) {
  De.value = e, localStorage.setItem("rtlSetting", JSON.stringify(e)), typeof document < "u" && (document.documentElement.setAttribute("dir", e ? "rtl" : "ltr"), document.documentElement.setAttribute("lang", e == !0 ? "dv" : "en"), e ? document.documentElement.classList.add("rtl-font") : document.documentElement.classList.remove("rtl-font"));
}
const Xt = {
  install(e) {
    const { t: n, setLanguage: t, language: l } = _e();
    ve(l, (o) => {
      St(o === "dv");
    }), e.provide("i18n", {
      t: n,
      setLanguage: t,
      language: l
    }), e.config.globalProperties.$t = n, e.config.globalProperties.$setLanguage = t, e.config.globalProperties.$language = l;
  }
}, vt = {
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
}, ze = {
  none: "rounded-none",
  d: "rounded-default",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  "2xl": "rounded-2xl",
  "3xl": "rounded-3xl",
  full: "rounded-full"
}, Ye = {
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
}, Jt = {
  none: "",
  xs: "h-6",
  sm: "h-8",
  md: "h-10",
  lg: "h-12",
  xl: "h-14"
}, Qt = {
  sm: "rounded-t-sm",
  md: "rounded-t-md",
  lg: "rounded-t-lg",
  xl: "rounded-t-xl",
  "2xl": "rounded-t-2xl",
  "3xl": "rounded-t-3xl",
  full: "rounded-t-full",
  default: "rounded-t-lg"
}, Zt = {
  sm: "rounded-b-sm",
  md: "rounded-b-md",
  lg: "rounded-b-lg",
  xl: "rounded-b-xl",
  "2xl": "rounded-b-2xl",
  "3xl": "rounded-b-3xl",
  full: "rounded-b-full",
  default: "rounded-b-lg"
}, Je = (e, n, t = null) => {
  const { language: l } = _e(), o = i(() => {
    let h = "";
    return n != "" ? h = n : h = l.value, h === "dv" ? "dv" : "en";
  });
  if (typeof e == "string" && e !== "")
    return e;
  if (!e) return "";
  const s = o.value === "dv" ? "dv" : "en";
  return t ? e[s][t] : e[s];
};
function Ct(e) {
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
function $t(e, n) {
  return !(n?.hover || n?.click || n?.focus) ? e : {
    ...e,
    openOnHover: !!n.hover,
    openOnClick: !!n.click,
    openOnFocus: !!n.focus
  };
}
function zt(e, n) {
  if (!n) return e;
  const l = ["top", "bottom", "left", "right"].find((o) => n[o]);
  return l ? { ...e, placement: l } : e;
}
function Bt(e) {
  const n = ["faruma"], t = [];
  if (!e) return t;
  for (const l of n)
    e[l] && t.push(l);
  return t;
}
function Lt(e) {
  if (!e.tooltipEl) return;
  const n = ["faruma"];
  for (const t of n)
    e.classModifiers.includes(t) ? e.tooltipEl.classList.add(t) : e.tooltipEl.classList.remove(t);
}
function _t(e) {
  return !De.value ? e : e === "left" ? "right" : e === "right" ? "left" : e;
}
function At(e) {
  return e && Je(e, "") || "empty-tooltip";
}
function el(e) {
  if (e.tooltipEl) return;
  const n = document.createElement("div");
  n.className = "vts-tooltip", n.setAttribute("role", "tooltip"), n.style.position = "absolute", n.style.top = "-9999px", n.style.left = "-9999px", n.style.visibility = "hidden", n.style.zIndex = "var(--vts-z-tooltip, 1000)";
  const t = document.createElement("div");
  t.className = "vts-tooltip-content";
  const { language: l } = _e();
  if ((l.value === "dv" || e.classModifiers.includes("faruma")) && t.classList.add("faruma"), t.textContent = At(e.options.text), n.appendChild(t), e.options.arrow) {
    const o = document.createElement("div");
    o.className = "vts-tooltip-arrow", n.appendChild(o), e.arrowEl = o;
  }
  document.body.appendChild(n), e.tooltipEl = n, Lt(e);
}
function It(e) {
  if (!e.tooltipEl) return;
  const n = e.tooltipEl.querySelector(".vts-tooltip-content");
  if (n) {
    n.textContent = At(e.options.text);
    const { language: t } = _e();
    t.value === "dv" || e.classModifiers.includes("faruma") ? n.classList.add("faruma") : n.classList.remove("faruma");
  }
}
function mt(e, n) {
  if (!n.tooltipEl) return;
  const t = n.tooltipEl, l = e.getBoundingClientRect(), o = t.getBoundingClientRect(), s = window.scrollX || window.pageXOffset, h = window.scrollY || window.pageYOffset, v = _t(n.options.placement || "top"), k = n.options.offset?.x ?? 0, z = n.options.offset?.y ?? 0, b = n.options.arrow ? 8 : 0;
  let g = 0, d = 0;
  switch (v) {
    case "top":
      g = l.top + h - o.height - b - z, d = l.left + s + l.width / 2 - o.width / 2 + k;
      break;
    case "bottom":
      g = l.bottom + h + b + z, d = l.left + s + l.width / 2 - o.width / 2 + k;
      break;
    case "left":
      g = l.top + h + l.height / 2 - o.height / 2 + z, d = l.left + s - o.width - b - k;
      break;
    case "right":
      g = l.top + h + l.height / 2 - o.height / 2 + z, d = l.right + s + b + k;
      break;
  }
  if (t.style.top = `${g}px`, t.style.left = `${d}px`, t.style.visibility = "", n.options.arrow && n.arrowEl) {
    const u = n.arrowEl;
    switch (u.style.width = "8px", u.style.height = "8px", v) {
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
function ct(e, n, t = null) {
  n.options.disabled || (n.showTimer && window.clearTimeout(n.showTimer), n.hideTimer && window.clearTimeout(n.hideTimer), n.showTimer = window.setTimeout(() => {
    n.lastTrigger = t, el(n), n.open = !0, mt(e, n);
  }, n.options.showDelay ?? 80));
}
function Ge(e) {
  e.showTimer && window.clearTimeout(e.showTimer), e.hideTimer && window.clearTimeout(e.hideTimer), e.hideTimer = window.setTimeout(() => {
    e.open = !1, e.tooltipEl && (e.tooltipEl.style.visibility = "hidden"), e.lastTrigger = null;
  }, e.options.hideDelay ?? 80);
}
function tl(e, n) {
  e.removeEventListener("mouseover", n.handlers.mouseover), e.removeEventListener("mouseout", n.handlers.mouseout), e.removeEventListener("focusin", n.handlers.focusin), e.removeEventListener("focusout", n.handlers.focusout), e.removeEventListener("click", n.handlers.click), document.removeEventListener("click", n.handlers.docClick), document.removeEventListener("keydown", n.handlers.keydown), n.unwatchLanguage && n.unwatchLanguage(), n.tooltipEl && n.tooltipEl.parentNode && n.tooltipEl.parentNode.removeChild(n.tooltipEl), n.showTimer && window.clearTimeout(n.showTimer), n.hideTimer && window.clearTimeout(n.hideTimer), e.__tooltipState = void 0;
}
const ll = {
  mounted(e, n) {
    const l = {
      options: zt(
        $t(Ct(n), n.modifiers || {}),
        n.modifiers || {}
      ),
      tooltipEl: null,
      arrowEl: null,
      showTimer: null,
      hideTimer: null,
      open: !1,
      handlers: {},
      lastTrigger: null,
      classModifiers: Bt(n.modifiers)
    }, { language: o } = _e(), s = ve(o, () => {
      It(l), l.open && mt(e, l);
    });
    l.unwatchLanguage = s, l.handlers.mouseover = (h) => {
      l.options.openOnHover && ct(e, l, "hover");
    }, l.handlers.mouseout = (h) => {
      if (!l.options.openOnHover) return;
      const v = h.relatedTarget;
      v && e.contains(v) || Ge(l);
    }, l.handlers.focusin = () => l.options.openOnFocus && ct(e, l, "focus"), l.handlers.focusout = () => l.options.openOnFocus && Ge(l), l.handlers.click = () => {
      l.options.openOnClick && (l.open ? Ge(l) : ct(e, l, "click"));
    }, l.handlers.docClick = (h) => {
      if (!l.open) return;
      const v = h.target;
      l.tooltipEl && l.tooltipEl.contains(v) || e.contains(v) || Ge(l);
    }, l.handlers.keydown = (h) => {
      h.key === "Escape" && Ge(l);
    }, e.addEventListener("mouseover", l.handlers.mouseover), e.addEventListener("mouseout", l.handlers.mouseout), e.addEventListener("focusin", l.handlers.focusin), e.addEventListener("focusout", l.handlers.focusout), e.addEventListener("click", l.handlers.click), document.addEventListener("click", l.handlers.docClick, { passive: !0 }), document.addEventListener("keydown", l.handlers.keydown), e.__tooltipState = l;
  },
  updated(e, n) {
    const t = e.__tooltipState;
    t && (t.options = zt(
      $t(Ct(n), n.modifiers || {}),
      n.modifiers || {}
    ), t.classModifiers = Bt(n.modifiers), It(t), Lt(t), t.open && mt(e, t));
  },
  unmounted(e) {
    const n = e.__tooltipState;
    n && tl(e, n);
  }
}, qe = Nt([]);
let nl = 0, ft = null;
function rl() {
  if (ft)
    return ft;
  const e = (h) => {
    const v = ++nl, k = M(!0), z = () => {
      k.value = !1, setTimeout(() => {
        const g = qe.value.findIndex((d) => d.id === v);
        g > -1 && (qe.value.splice(g, 1), xt(qe));
      }, 300);
    }, b = {
      id: v,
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
      close: z
    };
    return qe.value.push(b), xt(qe), b.options.timeout > 0 && setTimeout(() => {
      z();
    }, b.options.timeout), b;
  }, s = {
    snackbars: qe,
    show: e,
    success: (h, v = {}) => e({ message: h, variant: "success", icon: "success", ...v }),
    error: (h, v = {}) => e({ message: h, variant: "error", icon: "error", ...v }),
    warning: (h, v = {}) => e({ message: h, variant: "warning", icon: "warning", ...v }),
    info: (h, v = {}) => e({ message: h, variant: "info", icon: "info", ...v })
  };
  return ft = s, s;
}
const al = {
  rounded: "d",
  size: "md",
  color: "primary",
  variant: "contained"
}, Qe = nt({
  defaults: { ...al },
  components: {}
});
function Zs(e = {}) {
  return e;
}
function ol(e) {
  e.defaults && Object.assign(Qe.defaults, e.defaults), e.components && Object.assign(Qe.components, e.components);
}
function Se(e, n) {
  const t = Qe.components[e];
  return t && t[n] !== void 0 ? t[n] : Qe.defaults[n];
}
function _s() {
  return Rt(Qe);
}
const me = (e, n) => {
  const t = e.__vccOpts || e;
  for (const [l, o] of n)
    t[l] = o;
  return t;
}, sl = ["disabled"], il = {
  key: 0,
  class: "mr-2"
}, ul = {
  key: 0,
  class: "loader"
}, dl = { class: "whitespace-nowrap" }, cl = { key: 1 }, fl = {
  key: 1,
  class: "ml-2"
}, gl = {
  __name: "Button",
  props: {
    variant: {
      type: String,
      default: () => Se("Button", "variant")
    },
    color: {
      type: String,
      default: () => Se("Button", "color")
    },
    size: {
      type: String,
      default: () => Se("Button", "size")
    },
    rounded: {
      type: String,
      default: () => Se("Button", "rounded")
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
    const { t, setLanguage: l } = pe("i18n", { t: (f) => f, setLanguage: () => {
    } }), o = n, s = pe("parentLang", ""), h = i(() => v.lang ? v.lang : s), v = e, k = {
      xs: "p-2",
      sm: "p-1.5",
      md: "p-2",
      lg: "p-2.5",
      xl: "p-3"
    }, z = i(() => Ye[v.color] ? Ye[v.color][v.variant] : Ye.primary[v.variant]), b = i(() => [
      "inline-flex items-center justify-center font-medium transition-all select-none",
      v.padding ? k[v.size] : v.icon ? "" : vt[v.size],
      ze[v.rounded],
      z.value,
      v.block ? "w-full" : "",
      h.value === "dv" ? "faruma" : "",
      v.disabled || v.loading ? "opacity-90 cursor-not-allowed" : "cursor-pointer"
    ]), g = (f) => {
      !v.disabled && !v.loading && o("click", f);
    }, d = i(() => {
      if (!v.label)
        return t("buttons.submit", h.value);
      if (v.label.startsWith("buttons.")) {
        const f = t(v.label, h.value);
        if (f !== v.label)
          return f;
      }
      return v.label;
    });
    return (f, u) => (r(), a("button", {
      class: m(b.value),
      disabled: e.disabled || e.loading,
      onClick: g
    }, [
      f.$slots.prepend || e.prependIcon || e.loading ? (r(), a("span", il, [
        e.loading ? (r(), a("span", ul)) : y("", !0),
        e.loading ? y("", !0) : O(f.$slots, "prepend", { key: 1 }, () => [
          e.prependIcon ? (r(), _(W(rt), {
            key: 0,
            name: e.prependIcon,
            type: "outline",
            size: W(je)[v.size],
            color: "text-current",
            class: m(e.iconClass)
          }, null, 8, ["name", "size", "class"])) : y("", !0)
        ], !0)
      ])) : y("", !0),
      c("span", dl, [
        O(f.$slots, "default", {}, () => [
          e.icon ? (r(), _(W(rt), {
            key: 0,
            name: e.icon,
            type: "mini",
            size: W(je)[v.size],
            color: "text-current",
            class: m(e.iconClass)
          }, null, 8, ["name", "size", "class"])) : y("", !0),
          e.icon ? y("", !0) : (r(), a("div", cl, I(d.value), 1))
        ], !0)
      ]),
      f.$slots.append || e.appendIcon ? (r(), a("span", fl, [
        O(f.$slots, "append", {}, () => [
          e.appendIcon ? (r(), _(W(rt), {
            key: 0,
            name: e.appendIcon,
            type: "outline",
            size: W(je)[v.size],
            class: m(e.iconClass),
            stroke: "currentColor",
            color: "text-current"
          }, null, 8, ["name", "size", "class"])) : y("", !0)
        ], !0)
      ])) : y("", !0)
    ], 10, sl));
  }
}, ml = /* @__PURE__ */ me(gl, [["__scopeId", "data-v-a9606ff7"]]), pl = {
  key: 0,
  class: "text-red-500 ml-0.5"
}, yl = ["aria-label"], vl = ["onClick"], bl = {
  key: 0,
  class: "absolute inset-0 rounded-full ring-2 ring-primary/30 ring-offset-2 ring-offset-transparent"
}, hl = {
  key: 0,
  class: "flex flex-col"
}, xl = {
  key: 1,
  class: "mt-2 text-sm text-red-500 flex items-center gap-1"
}, wl = {
  key: 2,
  class: "mt-2 text-sm ui-text-secondary"
}, kl = {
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
    const t = e, l = n, o = M(null), s = i(() => t.items.map((x) => typeof x != "object" || x === null ? {
      label: String(x),
      value: x,
      description: "",
      disabled: !1
    } : {
      label: x[t.itemLabel] || "",
      value: x[t.itemValue] ?? x,
      description: x[t.itemDescription] || "",
      disabled: x[t.itemDisabled] || !1
    })), h = (x) => t.modelValue === null || t.modelValue === void 0 ? !1 : typeof x == "object" && typeof t.modelValue == "object" ? JSON.stringify(x) === JSON.stringify(t.modelValue) : t.modelValue === x, v = (x) => {
      t.readonly || (l("update:modelValue", x), l("change", x));
    }, k = i(() => {
      const x = {
        xs: "w-3.5 h-3.5",
        sm: "w-4 h-4",
        md: "w-5 h-5",
        lg: "w-6 h-6",
        xl: "w-7 h-7"
      };
      return x[t.size] || x.md;
    }), z = i(() => {
      const x = {
        xs: "w-1.5 h-1.5",
        sm: "w-2 h-2",
        md: "w-2.5 h-2.5",
        lg: "w-3 h-3",
        xl: "w-3.5 h-3.5"
      };
      return x[t.size] || x.md;
    }), b = i(() => {
      const x = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg"
      };
      return x[t.size] || x.md;
    }), g = i(() => {
      const x = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg"
      };
      return x[t.size] || x.md;
    }), d = i(() => {
      const x = {
        xs: "text-xs",
        sm: "text-xs",
        md: "text-xs",
        lg: "text-sm",
        xl: "text-base"
      };
      return x[t.size] || x.md;
    }), f = i(() => {
      const x = {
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
      return x[t.color] || x.primary;
    }), u = (x, C) => {
      const $ = C || t.disabled;
      return t.error ? h(x) ? "border-red-500 text-red-500" : "border-red-500 hover:border-red-600" : $ ? h(x) ? "border-gray-400 text-gray-400 cursor-not-allowed" : "border-gray-300 bg-gray-100 dark:bg-gray-800 cursor-not-allowed" : h(x) ? f.value.selected : f.value.unselected;
    }, S = (x) => {
      if (t.error) return "bg-red-500";
      if (x || t.disabled) return "bg-gray-400";
      const C = {
        primary: "bg-primary",
        success: "bg-green-500",
        warning: "bg-yellow-500",
        danger: "bg-red-500",
        info: "bg-blue-500"
      };
      return C[t.color] || C.primary;
    };
    return (x, C) => (r(), a("div", {
      class: m(["relative", e.margin])
    }, [
      e.groupLabel ? (r(), a("label", {
        key: 0,
        class: m([
          "block mb-2 font-medium ui-text-primary",
          g.value
        ])
      }, [
        ye(I(e.groupLabel) + " ", 1),
        e.required ? (r(), a("span", pl, "*")) : y("", !0)
      ], 2)) : y("", !0),
      c("div", {
        class: m([
          "flex",
          e.inline ? "flex-row flex-wrap gap-x-6 gap-y-2" : "flex-col gap-2"
        ]),
        role: "radiogroup",
        "aria-label": e.groupLabel
      }, [
        (r(!0), a(ie, null, fe(s.value, ($, F) => (r(), a("label", {
          key: $.value,
          class: m([
            "inline-flex items-start gap-3 cursor-pointer select-none group",
            $.disabled || e.disabled ? "opacity-50 cursor-not-allowed" : "",
            e.labelPosition === "left" ? "flex-row-reverse" : ""
          ]),
          onClick: le((H) => !$.disabled && !e.disabled && v($.value), ["prevent"])
        }, [
          c("div", {
            class: m([
              "relative flex-shrink-0 flex items-center justify-center rounded-full border-2 transition-all duration-200",
              k.value,
              u($.value, $.disabled)
            ])
          }, [
            G(Ce, { name: "scale" }, {
              default: ne(() => [
                h($.value) ? (r(), a("div", {
                  key: 0,
                  class: m([
                    "rounded-full bg-current transition-all duration-200",
                    z.value,
                    S($.disabled)
                  ])
                }, null, 2)) : y("", !0)
              ]),
              _: 2
            }, 1024),
            o.value === $.value ? (r(), a("div", bl)) : y("", !0)
          ], 2),
          $.label || $.description ? (r(), a("div", hl, [
            $.label ? (r(), a("span", {
              key: 0,
              class: m([
                "ui-text-primary leading-tight transition-colors",
                b.value,
                !$.disabled && !e.disabled ? "group-hover:text-primary" : ""
              ])
            }, I($.label), 3)) : y("", !0),
            $.description ? (r(), a("span", {
              key: 1,
              class: m([
                "ui-text-secondary mt-0.5",
                d.value
              ])
            }, I($.description), 3)) : y("", !0)
          ])) : y("", !0)
        ], 10, vl))), 128))
      ], 10, yl),
      e.error ? (r(), a("p", xl, [
        C[0] || (C[0] = c("svg", {
          class: "w-4 h-4",
          fill: "none",
          stroke: "currentColor",
          viewBox: "0 0 24 24"
        }, [
          c("path", {
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "stroke-width": "2",
            d: "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          })
        ], -1)),
        ye(" " + I(typeof e.error == "string" ? e.error : "Please select an option"), 1)
      ])) : y("", !0),
      e.hint && !e.error ? (r(), a("p", wl, I(e.hint), 1)) : y("", !0)
    ], 2));
  }
}, Sl = /* @__PURE__ */ me(kl, [["__scopeId", "data-v-5aa3c31e"]]), Cl = ["aria-label"], $l = {
  key: 0,
  class: "text-red-500 ml-0.5"
}, zl = {
  key: 1,
  class: "mt-2 text-sm text-red-500 flex items-center gap-1"
}, Bl = {
  key: 2,
  class: "mt-2 text-sm ui-text-secondary"
}, Il = {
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
    Xe("radioGroup", {
      modelValue: lt(t, "modelValue"),
      disabled: lt(t, "disabled"),
      size: lt(t, "size"),
      color: lt(t, "color"),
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
      class: m(["relative", e.margin]),
      role: "radiogroup",
      "aria-label": e.label
    }, [
      e.label ? (r(), a("label", {
        key: 0,
        class: m([
          "block mb-2 font-medium ui-text-primary",
          o.value
        ])
      }, [
        ye(I(e.label) + " ", 1),
        e.required ? (r(), a("span", $l, "*")) : y("", !0)
      ], 2)) : y("", !0),
      c("div", {
        class: m([
          "flex",
          e.inline ? "flex-row flex-wrap gap-x-6 gap-y-2" : "flex-col gap-2"
        ])
      }, [
        O(s.$slots, "default")
      ], 2),
      e.error ? (r(), a("p", zl, [
        h[0] || (h[0] = c("svg", {
          class: "w-4 h-4",
          fill: "none",
          stroke: "currentColor",
          viewBox: "0 0 24 24"
        }, [
          c("path", {
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "stroke-width": "2",
            d: "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          })
        ], -1)),
        ye(" " + I(typeof e.error == "string" ? e.error : "Please select an option"), 1)
      ])) : y("", !0),
      e.hint && !e.error ? (r(), a("p", Bl, I(e.hint), 1)) : y("", !0)
    ], 10, Cl));
  }
}, Vl = {
  key: 0,
  class: "flex flex-col"
}, Tl = {
  key: 0,
  class: "text-red-500 ml-0.5"
}, Ml = {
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
    const t = e, l = pe("radioGroup", null), o = n, s = i(() => l ? l.modelValue.value === t.value : !1), h = () => {
      l && l.select(t.value), o("update:modelValue", t.value), o("change", t.value);
    }, v = i(() => {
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
    }), z = i(() => {
      const u = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg"
      };
      return u[t.size] || u.md;
    }), b = i(() => {
      const u = {
        xs: "text-xs",
        sm: "text-xs",
        md: "text-xs",
        lg: "text-sm",
        xl: "text-base"
      };
      return u[t.size] || u.md;
    }), g = i(() => {
      const u = {
        primary: { selected: "border-primary", unselected: "border-color-3 hover:border-primary" },
        success: { selected: "border-green-500", unselected: "border-color-3 hover:border-green-500" },
        warning: { selected: "border-yellow-500", unselected: "border-color-3 hover:border-yellow-500" },
        danger: { selected: "border-red-500", unselected: "border-color-3 hover:border-red-500" },
        info: { selected: "border-blue-500", unselected: "border-color-3 hover:border-blue-500" }
      };
      return u[t.color] || u.primary;
    }), d = i(() => {
      const u = {
        primary: "bg-primary",
        success: "bg-green-500",
        warning: "bg-yellow-500",
        danger: "bg-red-500",
        info: "bg-blue-500"
      };
      return u[t.color] || u.primary;
    }), f = i(() => t.disabled ? s.value ? "border-gray-400 cursor-not-allowed" : "border-gray-300 bg-gray-100 dark:bg-gray-800 cursor-not-allowed" : s.value ? g.value.selected : g.value.unselected);
    return (u, S) => (r(), a("label", {
      class: m([
        "inline-flex items-start gap-3 cursor-pointer select-none group",
        e.disabled ? "opacity-50 cursor-not-allowed" : "",
        e.labelPosition === "left" ? "flex-row-reverse" : "",
        e.margin
      ]),
      onClick: S[0] || (S[0] = le((x) => !e.disabled && h(), ["prevent"]))
    }, [
      c("div", {
        class: m([
          "relative flex-shrink-0 flex items-center justify-center rounded-full border-2 transition-all duration-200",
          v.value,
          f.value
        ])
      }, [
        G(Ce, { name: "scale" }, {
          default: ne(() => [
            s.value ? (r(), a("div", {
              key: 0,
              class: m([
                "rounded-full transition-all duration-200",
                k.value,
                d.value
              ])
            }, null, 2)) : y("", !0)
          ]),
          _: 1
        })
      ], 2),
      e.label || e.description || u.$slots.default ? (r(), a("div", Vl, [
        e.label || u.$slots.default ? (r(), a("span", {
          key: 0,
          class: m([
            "ui-text-primary leading-tight transition-colors",
            z.value,
            e.disabled ? "" : "group-hover:text-primary"
          ])
        }, [
          O(u.$slots, "default", {}, () => [
            ye(I(e.label), 1)
          ], !0),
          e.required ? (r(), a("span", Tl, "*")) : y("", !0)
        ], 2)) : y("", !0),
        e.description ? (r(), a("span", {
          key: 1,
          class: m([
            "ui-text-secondary mt-0.5",
            b.value
          ])
        }, I(e.description), 3)) : y("", !0)
      ])) : y("", !0)
    ], 2));
  }
}, Ll = /* @__PURE__ */ me(Ml, [["__scopeId", "data-v-d7324604"]]), Al = {
  key: 0,
  class: "flex items-center justify-between w-full h-full px-1"
}, Pl = {
  key: 0,
  class: "flex flex-col"
}, Dl = {
  key: 0,
  class: "text-red-500 ml-0.5"
}, Ol = {
  key: 0,
  class: "mt-1.5 text-sm text-red-500 flex items-center gap-1"
}, El = {
  key: 1,
  class: "mt-1.5 text-sm ui-text-secondary"
}, jl = {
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
      const x = o.value ? t.falseValue : t.trueValue;
      l("update:modelValue", x), l("change", x);
    }, h = i(() => {
      if (t.inset) {
        const C = {
          xs: "w-8 h-4",
          sm: "w-10 h-5",
          md: "w-12 h-6",
          lg: "w-14 h-7",
          xl: "w-16 h-8"
        };
        return C[t.size] || C.md;
      }
      const x = {
        xs: "w-7 h-4",
        sm: "w-9 h-5",
        md: "w-11 h-6",
        lg: "w-13 h-7",
        xl: "w-15 h-8"
      };
      return x[t.size] || x.md;
    }), v = i(() => {
      const x = {
        xs: "w-3 h-3",
        sm: "w-4 h-4",
        md: "w-5 h-5",
        lg: "w-6 h-6",
        xl: "w-7 h-7"
      };
      return x[t.size] || x.md;
    }), k = i(() => {
      const x = {
        xs: o.value ? "translate-x-3.5" : "translate-x-0.5",
        sm: o.value ? "translate-x-4.5" : "translate-x-0.5",
        md: o.value ? "translate-x-5.5" : "translate-x-0.5",
        lg: o.value ? "translate-x-6.5" : "translate-x-0.5",
        xl: o.value ? "translate-x-7.5" : "translate-x-0.5"
      }, C = {
        xs: "top-0.5",
        sm: "top-0.5",
        md: "top-0.5",
        lg: "top-0.5",
        xl: "top-0.5"
      };
      return `${x[t.size] || x.md} ${C[t.size] || C.md}`;
    }), z = i(() => {
      const x = {
        xs: "w-2 h-2",
        sm: "w-2.5 h-2.5",
        md: "w-3 h-3",
        lg: "w-3.5 h-3.5",
        xl: "w-4 h-4"
      };
      return x[t.size] || x.md;
    }), b = i(() => {
      const x = {
        xs: "w-2 h-2",
        sm: "w-2.5 h-2.5",
        md: "w-3 h-3",
        lg: "w-3.5 h-3.5",
        xl: "w-4 h-4"
      };
      return x[t.size] || x.md;
    }), g = i(() => {
      const x = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg"
      };
      return x[t.size] || x.md;
    }), d = i(() => {
      const x = {
        xs: "text-xs",
        sm: "text-xs",
        md: "text-xs",
        lg: "text-sm",
        xl: "text-base"
      };
      return x[t.size] || x.md;
    }), f = i(() => {
      const x = {
        primary: "bg-primary",
        success: "bg-green-500",
        warning: "bg-yellow-500",
        danger: "bg-red-500",
        info: "bg-blue-500"
      };
      return x[t.color] || x.primary;
    }), u = i(() => {
      const x = {
        primary: "text-primary",
        success: "text-green-500",
        warning: "text-yellow-500",
        danger: "text-red-500",
        info: "text-blue-500"
      };
      return x[t.color] || x.primary;
    }), S = i(() => t.error ? o.value ? "bg-red-500" : "bg-red-200 dark:bg-red-900/30" : t.disabled || t.loading ? o.value ? "bg-gray-400 dark:bg-gray-600" : "bg-gray-200 dark:bg-gray-700" : o.value ? f.value : "bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600");
    return (x, C) => (r(), a("div", {
      class: m(["relative", e.margin])
    }, [
      c("label", {
        class: m([
          "inline-flex items-center gap-3 cursor-pointer select-none group",
          e.disabled || e.loading ? "opacity-50 cursor-not-allowed" : "",
          e.labelPosition === "left" ? "flex-row-reverse" : "",
          e.reverse ? "justify-between w-full" : ""
        ]),
        onClick: le(s, ["prevent"])
      }, [
        c("div", {
          class: m([
            "relative inline-flex flex-shrink-0 transition-colors duration-200 ease-in-out rounded-full",
            h.value,
            S.value,
            !e.disabled && !e.loading ? "cursor-pointer" : "cursor-not-allowed"
          ])
        }, [
          c("span", {
            class: m([
              "absolute inline-flex items-center justify-center bg-white rounded-full shadow-md transition-all duration-200 ease-in-out",
              v.value,
              k.value
            ])
          }, [
            e.loading ? (r(), a("svg", {
              key: 0,
              class: m(["animate-spin text-gray-400", z.value]),
              xmlns: "http://www.w3.org/2000/svg",
              fill: "none",
              viewBox: "0 0 24 24"
            }, [...C[0] || (C[0] = [
              c("circle", {
                class: "opacity-25",
                cx: "12",
                cy: "12",
                r: "10",
                stroke: "currentColor",
                "stroke-width": "4"
              }, null, -1),
              c("path", {
                class: "opacity-75",
                fill: "currentColor",
                d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              }, null, -1)
            ])], 2)) : y("", !0),
            G(Ce, { name: "fade" }, {
              default: ne(() => [
                o.value && !e.loading && e.showIcons ? (r(), a("svg", {
                  key: 0,
                  class: m([z.value, u.value]),
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24"
                }, [...C[1] || (C[1] = [
                  c("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "3",
                    d: "M5 13l4 4L19 7"
                  }, null, -1)
                ])], 2)) : y("", !0)
              ]),
              _: 1
            }),
            G(Ce, { name: "fade" }, {
              default: ne(() => [
                !o.value && !e.loading && e.showIcons ? (r(), a("svg", {
                  key: 0,
                  class: m([z.value, "text-gray-400"]),
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24"
                }, [...C[2] || (C[2] = [
                  c("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "3",
                    d: "M6 18L18 6M6 6l12 12"
                  }, null, -1)
                ])], 2)) : y("", !0)
              ]),
              _: 1
            })
          ], 2),
          e.inset ? (r(), a("span", Al, [
            c("span", {
              class: m(["transition-opacity duration-200", o.value ? "opacity-100" : "opacity-0"])
            }, [
              (r(), a("svg", {
                class: m([b.value, "text-white"]),
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [...C[3] || (C[3] = [
                c("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "3",
                  d: "M5 13l4 4L19 7"
                }, null, -1)
              ])], 2))
            ], 2),
            c("span", {
              class: m(["transition-opacity duration-200", o.value ? "opacity-0" : "opacity-100"])
            }, [
              (r(), a("svg", {
                class: m([b.value, "text-gray-400"]),
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [...C[4] || (C[4] = [
                c("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "3",
                  d: "M6 18L18 6M6 6l12 12"
                }, null, -1)
              ])], 2))
            ], 2)
          ])) : y("", !0)
        ], 2),
        e.label || e.description || x.$slots.default ? (r(), a("div", Pl, [
          e.label || x.$slots.default ? (r(), a("span", {
            key: 0,
            class: m([
              "ui-text-primary leading-tight transition-colors",
              g.value,
              !e.disabled && !e.loading ? "group-hover:text-primary" : ""
            ])
          }, [
            O(x.$slots, "default", {}, () => [
              ye(I(e.label), 1)
            ], !0),
            e.required ? (r(), a("span", Dl, "*")) : y("", !0)
          ], 2)) : y("", !0),
          e.description ? (r(), a("span", {
            key: 1,
            class: m([
              "ui-text-secondary mt-0.5",
              d.value
            ])
          }, I(e.description), 3)) : y("", !0)
        ])) : y("", !0)
      ], 2),
      e.error ? (r(), a("p", Ol, [
        C[5] || (C[5] = c("svg", {
          class: "w-4 h-4 flex-shrink-0",
          fill: "none",
          stroke: "currentColor",
          viewBox: "0 0 24 24"
        }, [
          c("path", {
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "stroke-width": "2",
            d: "M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          })
        ], -1)),
        ye(" " + I(typeof e.error == "string" ? e.error : ""), 1)
      ])) : y("", !0),
      e.hint && !e.error ? (r(), a("p", El, I(e.hint), 1)) : y("", !0)
    ], 2));
  }
}, Nl = /* @__PURE__ */ me(jl, [["__scopeId", "data-v-cc32aa31"]]), Rl = ["src", "alt"], Hl = { key: 0 }, Ul = {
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
    }), h = i(() => {
      const $ = {
        xs: "text-[10px]",
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg",
        "2xl": "text-xl"
      };
      return $[t.size] || $.md;
    }), v = {
      xs: 14,
      sm: 16,
      md: 20,
      lg: 24,
      xl: 30,
      "2xl": 36
    }, k = i(() => {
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
    }), b = i(() => {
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
    }), g = i(() => {
      const $ = {
        xs: "w-2 h-2",
        sm: "w-2.5 h-2.5",
        md: "w-3 h-3",
        lg: "w-3.5 h-3.5",
        xl: "w-4 h-4",
        "2xl": "w-5 h-5"
      };
      if (t.badge) {
        const F = {
          xs: "w-4 h-4 min-w-[16px]",
          sm: "w-5 h-5 min-w-[20px]",
          md: "w-6 h-6 min-w-[24px]",
          lg: "w-7 h-7 min-w-[28px]",
          xl: "w-8 h-8 min-w-[32px]",
          "2xl": "w-9 h-9 min-w-[36px]"
        };
        return F[t.size] || F.md;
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
    }), f = i(() => {
      const $ = {
        success: "bg-success",
        error: "bg-error",
        warning: "bg-warning",
        info: "bg-info",
        primary: "bg-primary",
        secondary: "bg-secondary"
      };
      return $[t.dotColor] || $.success;
    }), u = i(() => ({
      border: "2px solid var(--bg-color)"
    })), S = i(() => {
      if (t.initials) return t.initials.slice(0, 2);
      if (t.name) {
        const $ = t.name.trim().split(" ");
        return $.length >= 2 ? ($[0][0] + $[$.length - 1][0]).toUpperCase() : $[0].slice(0, 2).toUpperCase();
      }
      return "";
    }), x = ($) => {
      o.value = !0, l("image-error", $);
    }, C = ($) => {
      t.clickable && l("click", $);
    };
    return ($, F) => {
      const H = he("Icon");
      return r(), a("div", {
        class: m([
          "inline-flex items-center justify-center flex-shrink-0 relative",
          "font-medium select-none overflow-hidden",
          s.value,
          k.value,
          z.value,
          e.bordered && "ring-2 ring-offset-2",
          b.value,
          e.clickable && "cursor-pointer hover:opacity-80 transition-opacity",
          e.containerClass
        ]),
        style: ge(e.containerStyle),
        onClick: C
      }, [
        e.src && !o.value ? (r(), a("img", {
          key: 0,
          src: e.src,
          alt: e.alt,
          class: m(["w-full h-full object-cover", e.imageClass]),
          onError: x
        }, null, 42, Rl)) : e.icon ? (r(), _(H, {
          key: 1,
          name: e.icon,
          size: v[t.size],
          color: "text-current"
        }, null, 8, ["name", "size"])) : e.initials || e.name ? (r(), a("span", {
          key: 2,
          class: m(["uppercase font-semibold", h.value])
        }, I(S.value), 3)) : (r(), _(H, {
          key: 3,
          name: "user",
          size: v[t.size],
          color: "text-current"
        }, null, 8, ["size"])),
        e.dot || e.badge ? (r(), a("span", {
          key: 4,
          class: m([
            "absolute rounded-full",
            d.value,
            g.value,
            f.value,
            e.badge && "flex items-center justify-center text-xs font-bold text-white"
          ]),
          style: ge(u.value)
        }, [
          e.badge ? (r(), a("span", Hl, I(e.badge), 1)) : y("", !0)
        ], 6)) : y("", !0),
        O($.$slots, "default", {}, void 0, !0)
      ], 6);
    };
  }
}, Pt = /* @__PURE__ */ me(Ul, [["__scopeId", "data-v-a1aef5d2"]]), Fl = ["dir"], ql = {
  key: 0,
  class: "relative"
}, Wl = ["onClick"], Kl = {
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
    rtl: { type: Boolean, default: De.value },
    dense: Boolean,
    collapseOnScroll: Boolean
  },
  setup(e) {
    const n = e, t = pe("layout", null), l = M(null), o = M(0);
    function s() {
      l.value && (o.value = l.value.getBoundingClientRect().height, t && t.register("appBar", n.id, {
        height: o.value,
        dense: n.dense
      }));
    }
    Me(() => {
      s();
      const V = new ResizeObserver(s);
      l.value && V.observe(l.value), n.collapseOnScroll && window.addEventListener("scroll", k, { passive: !0 }), Ve(() => {
        V.disconnect(), n.collapseOnScroll && window.removeEventListener("scroll", k), t && t.unregister("appBar", n.id);
      });
    });
    let h = 0;
    const v = M("");
    function k() {
      const V = window.scrollY, Y = V - h;
      h = V, V > 0 && Y > 0 ? v.value = "-translate-y-12 opacity-95" : v.value = "";
    }
    const z = i(() => n.rtl ? ["actions", "nav", "prepend"] : ["prepend", "nav", "actions"]), b = i(() => n.rtl ? "flex-row-reverse" : "flex-row"), g = i(() => n.rtl ? "mr-2" : ""), d = i(() => n.rtl ? "mr-2" : "ml-2"), f = i(() => {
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
    }), u = i(
      () => n.rtl ? "hidden md:flex md:mr-6 md:space-x-4 items-center" : "hidden md:flex md:ml-6 md:space-x-4 items-center"
    ), S = i(() => n.rtl ? "space-x-2 space-x-reverse" : "space-x-2"), x = i(() => n.rtl ? "left-0" : "right-0"), C = M(!1), $ = () => C.value = !C.value, F = i(() => n.shadow ? n.shadow : n.elevation ? `shadow-${n.elevation}` : ""), H = i(() => typeof n.zIndex == "string" && n.zIndex.startsWith("z-") ? n.zIndex : "z-30"), L = i(() => typeof n.zIndex == "number" ? { zIndex: n.zIndex } : void 0), X = i(() => n.dense ? "py-1" : ""), Z = M(!1);
    return (V, Y) => {
      const re = he("Icon");
      return r(), a("header", {
        ref_key: "el",
        ref: l,
        "data-component": "appbar",
        dir: e.rtl ? "rtl" : "ltr",
        class: m([
          "w-full flex flex-col transition-transform duration-300 bg-color-1",
          H.value,
          e.fixed ? "fixed top-0 left-0" : e.floating ? "absolute top-0 left-1/2 -translate-x-1/2 rounded-xl shadow-lg" : "relative",
          F.value,
          e.hidden ? "hidden" : "",
          e.color,
          e.bd,
          e.p,
          e.m,
          e.customClass,
          X.value,
          v.value
        ]),
        style: ge([e.customStyle, L.value])
      }, [
        c("div", {
          class: m(["w-full flex items-center justify-between", b.value, e.dense ? "h-12" : "h-16"])
        }, [
          (r(!0), a(ie, null, fe(z.value, (j) => (r(), a(ie, { key: j }, [
            j === "prepend" ? (r(), a("div", {
              key: 0,
              class: m(["flex items-center", g.value])
            }, [
              O(V.$slots, "prepend"),
              e.drawer || e.menu ? (r(), a("button", {
                key: 0,
                onClick: Y[0] || (Y[0] = (N) => V.$emit("toggle-drawer")),
                class: "inline-flex items-center justify-center .vts-pa-2 rounded-md"
              }, [
                O(V.$slots, "drawer-icon", {}, () => [
                  G(re, {
                    name: "bars-3",
                    size: "24",
                    color: "text-gray-600"
                  })
                ])
              ])) : y("", !0),
              c("div", {
                class: m(["flex-shrink-0 flex items-center", d.value, f.value])
              }, [
                O(V.$slots, "title", {}, () => [
                  c("span", {
                    class: m(["font-semibold", e.titleClass])
                  }, I(e.title), 3)
                ])
              ], 2)
            ], 2)) : y("", !0),
            j === "nav" ? (r(), a("nav", {
              key: 1,
              class: m(u.value)
            }, [
              O(V.$slots, "nav")
            ], 2)) : y("", !0),
            j === "actions" ? (r(), a("div", {
              key: 2,
              class: m(["flex items-center", S.value])
            }, [
              O(V.$slots, "actions"),
              e.overflowActions.length ? (r(), a("div", ql, [
                c("button", {
                  onClick: $,
                  class: "p-2 rounded-md hover:bg-black/5 dark:hover:bg-white/10"
                }, [
                  G(re, {
                    name: "ellipsis-vertical",
                    size: "20"
                  })
                ]),
                C.value ? (r(), a("div", {
                  key: 0,
                  class: m(["absolute vts-mt-2 w-40 rounded shadow-lg z-50 bg-color-1", x.value])
                }, [
                  c("ul", null, [
                    (r(!0), a(ie, null, fe(e.overflowActions, (N, ee) => (r(), a("li", { key: ee }, [
                      c("button", {
                        onClick: N.onClick,
                        class: "w-full flex gap-2 text-left px-4 py-2 hover:bg-color-2"
                      }, [
                        N.icon ? (r(), a("span", Kl, [
                          G(re, {
                            name: N.icon
                          }, null, 8, ["name"])
                        ])) : y("", !0),
                        ye(" " + I(N.label), 1)
                      ], 8, Wl)
                    ]))), 128))
                  ])
                ], 2)) : y("", !0)
              ])) : y("", !0),
              O(V.$slots, "append")
            ], 2)) : y("", !0)
          ], 64))), 128))
        ], 2),
        Te(c("div", Gl, [
          c("div", Yl, [
            O(V.$slots, "mobile-nav")
          ])
        ], 512), [
          [He, Z.value]
        ])
      ], 14, Fl);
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
  setup(e, { emit: n }) {
    const t = e, l = n, o = i(() => {
      if (t.rounded === "full") {
        const x = {
          xs: "w-[18px] h-[18px] text-[10px] p-0",
          sm: "w-[20px] h-[20px] text-[10px] p-0",
          md: "w-[24px] h-[24px] text-xs p-0",
          lg: "w-[28px] h-[28px] text-sm p-0",
          xl: "w-[32px] h-[32px] text-base p-0"
        };
        return x[t.size] || x.md;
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
    }), v = i(() => {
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
    }), z = i(() => {
      const S = {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        full: "rounded-full",
        pill: "rounded-full"
      };
      return S[t.rounded] || S.md;
    }), b = i(() => {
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
    }), g = i(() => t.dotColor && {
      primary: "bg-primary",
      secondary: "bg-secondary",
      success: "bg-success",
      error: "bg-error",
      warning: "bg-warning",
      info: "bg-info"
    }[t.dotColor] || "bg-current"), d = i(() => t.uppercase ? "uppercase" : ""), f = (S) => {
      t.clickable && l("click", S);
    }, u = (S) => {
      l("close", S);
    };
    return (S, x) => {
      const C = he("Icon");
      return r(), a("span", {
        class: m([
          "inline-flex items-center justify-center font-medium transition-all",
          o.value,
          k.value,
          z.value,
          e.bordered && "ring-1 ring-offset-1",
          b.value,
          e.clickable && "cursor-pointer hover:opacity-80",
          e.dot && "pl-1.5",
          e.containerClass
        ]),
        style: ge(e.containerStyle),
        onClick: f
      }, [
        e.dot ? (r(), a("span", {
          key: 0,
          class: m([
            "rounded-full mr-1.5",
            h.value,
            g.value
          ])
        }, null, 2)) : y("", !0),
        e.icon && e.iconPosition === "left" ? (r(), _(C, {
          key: 1,
          name: e.icon,
          type: e.iconType,
          size: s.value,
          class: m(["flex-shrink-0", e.content && "mr-1"])
        }, null, 8, ["name", "type", "size", "class"])) : y("", !0),
        e.content || S.$slots.default ? (r(), a("span", {
          key: 2,
          class: m(d.value)
        }, [
          O(S.$slots, "default", {}, () => [
            ye(I(e.content), 1)
          ], !0)
        ], 2)) : y("", !0),
        e.icon && e.iconPosition === "right" ? (r(), _(C, {
          key: 3,
          name: e.icon,
          type: e.iconType,
          size: s.value,
          class: m(["flex-shrink-0", e.content && "ml-1"])
        }, null, 8, ["name", "type", "size", "class"])) : y("", !0),
        e.closeable ? (r(), a("button", {
          key: 4,
          type: "button",
          onClick: le(u, ["stop"]),
          class: m([
            "ml-1 flex-shrink-0 rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors",
            v.value
          ]),
          "aria-label": "Remove badge"
        }, [
          G(C, {
            name: "x-mark",
            type: e.iconType,
            size: s.value
          }, null, 8, ["type", "size"])
        ], 2)) : y("", !0)
      ], 6);
    };
  }
}, Ql = /* @__PURE__ */ me(Jl, [["__scopeId", "data-v-6732e204"]]), Zl = {
  key: 0,
  class: "flex-shrink-0"
}, _l = {
  key: 0,
  fill: "currentColor",
  viewBox: "0 0 20 20",
  class: "h-5 w-5"
}, en = {
  key: 1,
  fill: "currentColor",
  viewBox: "0 0 20 20",
  class: "h-5 w-5"
}, tn = {
  key: 2,
  fill: "currentColor",
  viewBox: "0 0 20 20",
  class: "h-5 w-5"
}, ln = {
  key: 3,
  fill: "currentColor",
  viewBox: "0 0 20 20",
  class: "h-5 w-5"
}, nn = { class: "flex-1 min-w-0" }, rn = {
  key: 1,
  class: "flex items-center gap-2"
}, an = {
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
    rounded: { type: String, default: () => Se("Banner", "rounded") },
    // none | sm | md | lg
    elevation: { type: Boolean, default: !0 },
    outlined: { type: Boolean, default: !1 },
    dense: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "close", "dismiss"],
  setup(e, { expose: n, emit: t }) {
    const l = e, o = t, s = M(l.modelValue), h = M(100);
    let v = null, k = null;
    ve(() => l.modelValue, (H) => {
      s.value = H, H && l.timeout && $();
    });
    const z = i(() => l.icon), b = i(() => {
      const H = [
        "w-full relative overflow-hidden",
        l.sticky ? "sticky z-50" : "relative"
      ];
      l.sticky && H.push(l.position === "bottom" ? "bottom-0" : "top-0");
      const L = {
        default: "bg-background border-border text-foreground",
        info: "bg-blue-50 border-blue-200 text-blue-900",
        success: "bg-green-50 border-green-200 text-green-900",
        warning: "bg-yellow-50 border-yellow-200 text-yellow-900",
        error: "bg-red-50 border-red-200 text-red-900"
      };
      return H.push(L[l.variant]), l.outlined ? H.push("border-t-4") : H.push("border-t"), l.elevation && H.push("shadow-md"), H.push(ze[l.rounded]), H;
    }), g = i(() => [
      "flex items-start gap-3",
      l.dense ? "p-3" : "p-4"
    ]), d = i(() => [
      "font-semibold",
      l.dense ? "text-sm" : "text-base"
    ]), f = i(() => [
      l.dense ? "text-xs" : "text-sm",
      "mt-1"
    ]), u = i(() => [
      "flex-shrink-0 rounded-md p-1.5",
      "hover:bg-black/5 dark:hover:bg-white/10",
      "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
      "transition-colors"
    ]), S = i(() => [
      "absolute bottom-0 left-0 h-1 transition-all duration-100",
      {
        default: "bg-gray-400",
        info: "bg-blue-400",
        success: "bg-green-400",
        warning: "bg-yellow-400",
        error: "bg-red-400"
      }[l.variant]
    ]), x = i(() => ({
      width: `${h.value}%`
    })), C = () => {
      s.value = !1, o("update:modelValue", !1), o("close"), F();
    }, $ = () => {
      if (!l.timeout) return;
      F();
      const H = Date.now(), L = l.timeout;
      l.showProgress && (k = setInterval(() => {
        const X = Date.now() - H;
        h.value = Math.max(0, 100 - X / L * 100);
      }, 10)), v = setTimeout(() => {
        C(), o("dismiss");
      }, l.timeout);
    }, F = () => {
      v && (clearTimeout(v), v = null), k && (clearInterval(k), k = null), h.value = 100;
    };
    return Me(() => {
      s.value && l.timeout && $();
    }), Ve(() => {
      F();
    }), n({ close: C }), (H, L) => (r(), _(Ce, {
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
          class: m(b.value),
          role: "alert"
        }, [
          c("div", {
            class: m(g.value)
          }, [
            H.$slots.prepend || z.value ? (r(), a("div", Zl, [
              O(H.$slots, "prepend", {}, () => [
                z.value === "info" ? (r(), a("svg", _l, [...L[0] || (L[0] = [
                  c("path", {
                    "fill-rule": "evenodd",
                    d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z",
                    "clip-rule": "evenodd"
                  }, null, -1)
                ])])) : z.value === "success" ? (r(), a("svg", en, [...L[1] || (L[1] = [
                  c("path", {
                    "fill-rule": "evenodd",
                    d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z",
                    "clip-rule": "evenodd"
                  }, null, -1)
                ])])) : z.value === "warning" ? (r(), a("svg", tn, [...L[2] || (L[2] = [
                  c("path", {
                    "fill-rule": "evenodd",
                    d: "M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z",
                    "clip-rule": "evenodd"
                  }, null, -1)
                ])])) : z.value === "error" ? (r(), a("svg", ln, [...L[3] || (L[3] = [
                  c("path", {
                    "fill-rule": "evenodd",
                    d: "M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z",
                    "clip-rule": "evenodd"
                  }, null, -1)
                ])])) : y("", !0)
              ], !0)
            ])) : y("", !0),
            c("div", nn, [
              e.title || H.$slots.title ? (r(), a("div", {
                key: 0,
                class: m(d.value)
              }, [
                O(H.$slots, "title", {}, () => [
                  ye(I(e.title), 1)
                ], !0)
              ], 2)) : y("", !0),
              e.message || H.$slots.default ? (r(), a("div", {
                key: 1,
                class: m(f.value)
              }, [
                O(H.$slots, "default", {}, () => [
                  ye(I(e.message), 1)
                ], !0)
              ], 2)) : y("", !0)
            ]),
            H.$slots.actions || e.closeable ? (r(), a("div", rn, [
              O(H.$slots, "actions", {}, void 0, !0),
              e.closeable ? (r(), a("button", {
                key: 0,
                onClick: C,
                class: m(u.value),
                "aria-label": "Close banner"
              }, [...L[4] || (L[4] = [
                c("svg", {
                  class: "h-4 w-4",
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24"
                }, [
                  c("path", {
                    "stroke-linecap": "round",
                    "stroke-linejoin": "round",
                    "stroke-width": "2",
                    d: "M6 18L18 6M6 6l12 12"
                  })
                ], -1)
              ])], 2)) : y("", !0)
            ])) : y("", !0)
          ], 2),
          e.timeout && e.showProgress ? (r(), a("div", {
            key: 0,
            class: m(S.value),
            style: ge(x.value)
          }, null, 6)) : y("", !0)
        ], 2)) : y("", !0)
      ]),
      _: 3
    }));
  }
}, on = /* @__PURE__ */ me(an, [["__scopeId", "data-v-3396a451"]]), sn = ["aria-label"], un = {
  key: 0,
  class: "flex items-center"
}, dn = ["href"], cn = { key: 1 }, fn = ["href", "onClick"], gn = ["aria-current"], mn = { key: 1 }, pn = {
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
      const b = {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base"
      };
      return b[t.size] || b.md;
    }), s = i(() => {
      const b = {
        sm: "gap-1",
        md: "gap-2",
        lg: "gap-3"
      };
      return b[t.size] || b.md;
    }), h = i(() => {
      const b = {
        default: "text-ui-text-secondary hover:underline",
        muted: "text-ui-text-secondary/70 hover:text-ui-text-secondary hover:underline",
        bold: "text-ui-text-color font-medium hover:underline"
      };
      return b[t.variant] || b.default;
    }), v = i(() => {
      const b = {
        default: "text-ui-text-color font-medium",
        muted: "text-ui-text-secondary",
        bold: "text-ui-text-color font-semibold"
      };
      return b[t.variant] || b.default;
    }), k = i(() => "text-ui-text-secondary/50"), z = (b, g) => {
      b.disabled || (l("item-click", { item: b, index: g }), l("click", { item: b, index: g }));
    };
    return (b, g) => {
      const d = he("Icon");
      return r(), a("nav", {
        "aria-label": e.ariaLabel,
        class: m([
          "flex items-center",
          e.containerClass
        ]),
        style: ge(e.containerStyle)
      }, [
        c("ol", {
          class: m([
            "flex items-center flex-wrap",
            o.value,
            s.value
          ])
        }, [
          e.showHome ? (r(), a("li", un, [
            c("a", {
              href: e.homeHref,
              onClick: g[0] || (g[0] = le((f) => z({ label: "Home", href: e.homeHref, icon: e.homeIcon }, 0), ["prevent"])),
              class: m([
                "inline-flex items-center transition-colors",
                h.value,
                "hover:text-primary"
              ])
            }, [
              G(d, {
                name: e.homeIcon,
                size: 16,
                color: "text-current"
              }, null, 8, ["name"])
            ], 10, dn),
            c("span", {
              class: m(["mx-2", k.value])
            }, [
              e.separatorIcon ? (r(), _(d, {
                key: 0,
                name: e.separatorIcon,
                size: 12,
                color: "text-current"
              }, null, 8, ["name"])) : (r(), a("span", cn, I(e.separator), 1))
            ], 2)
          ])) : y("", !0),
          (r(!0), a(ie, null, fe(e.items, (f, u) => (r(), a("li", {
            key: u,
            class: "flex items-center"
          }, [
            O(b.$slots, "item", {
              item: f,
              index: u,
              isLast: u === e.items.length - 1
            }, () => [
              u !== e.items.length - 1 && !f.disabled ? (r(), a("a", {
                key: 0,
                href: f.href || "#",
                onClick: le((S) => z(f, u), ["prevent"]),
                class: m([
                  "inline-flex items-center gap-2 transition-colors",
                  h.value,
                  "hover:text-primary",
                  f.class
                ])
              }, [
                f.icon ? (r(), _(d, {
                  key: 0,
                  name: f.icon,
                  size: 14,
                  color: "text-current"
                }, null, 8, ["name"])) : y("", !0),
                c("span", null, I(f.label), 1)
              ], 10, fn)) : (r(), a("span", {
                key: 1,
                class: m([
                  "inline-flex items-center gap-2",
                  v.value,
                  f.disabled && "opacity-50 cursor-not-allowed",
                  f.class
                ]),
                "aria-current": u === e.items.length - 1 ? "page" : void 0
              }, [
                f.icon ? (r(), _(d, {
                  key: 0,
                  name: f.icon,
                  size: 14,
                  color: "text-current"
                }, null, 8, ["name"])) : y("", !0),
                c("span", {
                  class: m(e.truncate && "truncate max-w-[200px]")
                }, I(f.label), 3)
              ], 10, gn))
            ], !0),
            u !== e.items.length - 1 ? (r(), a("span", {
              key: 0,
              class: m(["mx-2", k.value]),
              "aria-hidden": "true"
            }, [
              O(b.$slots, "separator", {}, () => [
                e.separatorIcon ? (r(), _(d, {
                  key: 0,
                  name: e.separatorIcon,
                  size: 12,
                  color: "text-current"
                }, null, 8, ["name"])) : (r(), a("span", mn, I(e.separator), 1))
              ], !0)
            ], 2)) : y("", !0)
          ]))), 128))
        ], 2)
      ], 14, sn);
    };
  }
}, yn = /* @__PURE__ */ me(pn, [["__scopeId", "data-v-cf675483"]]), vn = ["dir"], bn = {
  key: 0,
  class: "rr"
}, hn = {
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
    rounded: { type: String, default: () => Se("Card", "rounded") },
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
    const { language: n } = pe("i18n", { language: M("en"), t: (k) => k, setLanguage: () => {
    } }), t = e, l = i(() => {
      let k = "";
      return t.dir == "rtl" || t.lang == "dv" ? k = "rtl" : t.dir == "ltr" || t.lang == "en" ? k = "ltr" : k = "", k;
    }), o = i(() => {
      let k = "";
      return t.lang != "" ? k = t.lang : t.dir == "rtl" ? k = "dv" : t.dir == "ltr" ? k = "en" : k = n.value, console.log("selectLanguage in Card222:", k), k === "dv" ? "dv" : "en";
    });
    Xe("parentDir", l.value), Xe("parentLang", o.value);
    const s = i(() => ({
      id: t.id,
      dir: l.value,
      lang: o.value
    })), h = i(() => o.value == "dv" ? "faruma" : ""), v = i(() => Je(t.labels, o.value, ""));
    return (k, z) => (r(), a("div", {
      dir: l.value !== "" ? l.value : "",
      class: m([h.value, e.margin, e.border, W(ze)[e.rounded], e.shadow, e.cardClass, e.width, e.bg, "relative"])
    }, [
      k.$slots.header || e.title || e.labels && (e.labels.en.title !== "" || e.labels.dv.title !== "") ? (r(), a("div", bn, [
        O(k.$slots, "header", {}, () => [
          c("div", {
            class: m([e.headerClass, e.headerBg, e.headerPadding, W(Qt)[e.rounded], e.headerBd, e.headerText, "overflow-hidden"])
          }, [
            c("h3", {
              class: m([e.titleClass, e.headerTextSize])
            }, I(v.value.title ? v.value.title : t.title), 3)
          ], 2)
        ])
      ])) : y("", !0),
      c("div", {
        class: m([e.bodyClass, e.padding, e.textColor, e.textSize])
      }, [
        O(k.$slots, "default", { attrs: s.value }, () => [
          ye(I(v.value.body ? v.value.body : ""), 1)
        ])
      ], 2),
      k.$slots.footer ? (r(), a("div", {
        key: 1,
        class: m([e.footerClass, e.footerBg, e.footerText, e.footerTextSize, e.footerBd, e.footerMargin, e.footerPadding, W(Zt)[e.rounded]])
      }, [
        O(k.$slots, "footer", {}, () => [
          ye(I(v.value.footer ? v.value.footer : ""), 1)
        ])
      ], 2)) : y("", !0)
    ], 10, vn));
  }
}, We = M(null);
function xn() {
  function e(l) {
    const o = typeof l == "string" ? { message: l } : l;
    return new Promise((s) => {
      We.value = { options: o, resolve: s };
    });
  }
  function n() {
    We.value?.resolve(!0), We.value = null;
  }
  function t() {
    We.value?.resolve(!1), We.value = null;
  }
  return { pending: We, confirm: e, accept: n, dismiss: t };
}
const wn = { class: "px-3 pt-6 pb-2 flex flex-col items-center text-center gap-3" }, kn = {
  key: 0,
  class: "text-base font-semibold leading-snug"
}, Sn = { class: "text-sm ui-text-secondary leading-relaxed" }, Cn = { class: "flex justify-end gap-2 px-3 py-4" }, $n = /* @__PURE__ */ Le({
  __name: "ConfirmDialog",
  setup(e) {
    const { pending: n, accept: t, dismiss: l } = xn(), o = i(() => !!n.value), s = i(() => n.value?.options.variant ?? "danger"), h = i(() => ({
      danger: "trash",
      warning: "exclamation-triangle",
      info: "information-circle"
    })[s.value] ?? "trash"), v = i(() => ({
      danger: "text-red-500",
      warning: "text-yellow-500",
      info: "text-blue-500"
    })[s.value] ?? "text-red-500"), k = i(() => {
      const b = {
        danger: "bg-red-100 dark:bg-red-900/30",
        warning: "bg-yellow-100 dark:bg-yellow-900/30",
        info: "bg-blue-100 dark:bg-blue-900/30"
      };
      return b[s.value] ?? b.danger;
    }), z = i(() => ({ danger: "danger", warning: "warning", info: "primary" })[s.value] ?? "danger");
    return (b, g) => {
      const d = he("Icon"), f = he("Button"), u = he("Overlay");
      return r(), _(u, {
        "model-value": o.value,
        persistent: !1,
        width: "md:w-[420px] w-[90vw]",
        "z-index": "z-[200]",
        "onUpdate:modelValue": W(l)
      }, {
        footer: ne(() => [
          c("div", Cn, [
            G(f, {
              label: W(n)?.options.cancelLabel ?? "Cancel",
              variant: "outlined",
              color: "gray",
              "prepend-icon": "x-mark",
              size: "sm",
              onClick: W(l)
            }, null, 8, ["label", "onClick"]),
            G(f, {
              label: W(n)?.options.confirmLabel ?? "Confirm",
              color: z.value,
              "prepend-icon": "check",
              size: "sm",
              onClick: W(t)
            }, null, 8, ["label", "color", "onClick"])
          ])
        ]),
        default: ne(() => [
          c("div", wn, [
            c("div", {
              class: m(["flex items-center justify-center w-14 h-14 rounded-full flex-shrink-0", k.value])
            }, [
              G(d, {
                name: h.value,
                size: 28,
                color: v.value
              }, null, 8, ["name", "color"])
            ], 2),
            W(n)?.options.title ? (r(), a("h3", kn, I(W(n).options.title), 1)) : y("", !0),
            c("p", Sn, I(W(n)?.options.message), 1)
          ])
        ]),
        _: 1
      }, 8, ["model-value", "onUpdate:modelValue"]);
    };
  }
}), zn = ["aria-orientation"], Bn = {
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
    const n = e, t = at(), l = i(() => !!(n.text || t.default)), o = i(() => n.orientation === "vertical" ? "flex-col h-full" : "flex-row w-full"), s = i(() => {
      if (n.orientation === "vertical") {
        const g = {
          none: "",
          xs: "mx-1",
          sm: "mx-2",
          md: "mx-4",
          lg: "mx-6",
          xl: "mx-8"
        };
        return g[n.spacing] || g.md;
      } else {
        const g = {
          none: "",
          xs: "my-1",
          sm: "my-2",
          md: "my-4",
          lg: "my-6",
          xl: "my-8"
        };
        return g[n.spacing] || g.md;
      }
    }), h = i(() => `${n.inset ? n.orientation === "vertical" ? "my-4" : "mx-4" : ""}`), v = i(() => {
      if (n.orientation === "vertical") {
        const g = {
          thin: "w-px",
          medium: "w-0.5",
          thick: "w-1"
        };
        return g[n.thickness] || g.thin;
      } else {
        const g = {
          thin: "h-px",
          medium: "h-0.5",
          thick: "h-1"
        };
        return g[n.thickness] || g.thin;
      }
    }), k = i(() => {
      const g = {
        default: "bg-color-3 border-color-3",
        dashed: "border-color-3 border-dashed",
        dotted: "border-color-3 border-dotted",
        thick: "bg-color-3 border-color-3",
        gradient: "bg-gradient-to-r from-transparent via-color-3 to-transparent"
      }, d = g[n.variant] || g.default;
      if (n.variant === "dashed" || n.variant === "dotted") {
        const f = n.orientation === "vertical" ? "border-l" : "border-t";
        return `${d} ${f}`;
      }
      return d;
    }), z = i(() => n.color ? n.variant === "dashed" || n.variant === "dotted" ? { borderColor: n.color } : { backgroundColor: n.color } : {}), b = i(() => {
      const g = n.orientation === "vertical" ? "py-2" : "px-4", d = {
        xs: "text-xs",
        sm: "text-sm",
        base: "text-base",
        lg: "text-lg"
      };
      return `${g} ${d[n.textSize] || d.sm} text-ui-text-secondary font-medium`;
    });
    return (g, d) => (r(), a("div", {
      class: m([
        "flex items-center",
        o.value,
        s.value,
        e.containerClass
      ]),
      style: ge(e.containerStyle),
      role: "separator",
      "aria-orientation": e.orientation
    }, [
      l.value && e.orientation === "horizontal" && e.position === "left" ? (r(), a("div", {
        key: 0,
        class: m(["flex-shrink-0", b.value])
      }, [
        O(g.$slots, "default", {}, () => [
          ye(I(e.text), 1)
        ], !0)
      ], 2)) : y("", !0),
      c("div", {
        class: m([
          "flex-grow",
          h.value,
          v.value,
          k.value,
          e.orientation === "vertical" && "h-full"
        ]),
        style: ge(z.value)
      }, null, 6),
      l.value && e.orientation === "horizontal" && e.position === "center" ? (r(), a("div", {
        key: 1,
        class: m(["flex-shrink-0", b.value])
      }, [
        O(g.$slots, "default", {}, () => [
          ye(I(e.text), 1)
        ], !0)
      ], 2)) : y("", !0),
      l.value && e.orientation === "horizontal" ? (r(), a("div", {
        key: 2,
        class: m([
          "flex-grow",
          h.value,
          v.value,
          k.value
        ]),
        style: ge(z.value)
      }, null, 6)) : y("", !0),
      l.value && e.orientation === "horizontal" && e.position === "right" ? (r(), a("div", {
        key: 3,
        class: m(["flex-shrink-0", b.value])
      }, [
        O(g.$slots, "default", {}, () => [
          ye(I(e.text), 1)
        ], !0)
      ], 2)) : y("", !0)
    ], 14, zn));
  }
}, In = /* @__PURE__ */ me(Bn, [["__scopeId", "data-v-3b94e81d"]]), Vn = ["onClick"], Tn = {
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
    rounded: { type: String, default: () => Se("Dropdown", "rounded") },
    // none | sm | md | lg | xl
    dense: { type: Boolean, default: !1 },
    color: { type: String, default: () => Se("Dropdown", "color") },
    variant: { type: String, default: "contained" },
    // contained | outlined | text | tonal | plain
    size: { type: String, default: () => Se("Dropdown", "size") },
    // xs | sm | md | lg | xl
    icon: { type: String, default: "" }
  },
  emits: ["update:modelValue", "select", "opened", "closed"],
  setup(e, { expose: n, emit: t }) {
    const l = e, o = t, s = M(l.modelValue), h = M(null), v = M(null), k = M({}), z = i(() => {
      const L = Ye[l.color] || Ye.gray;
      return L[l.variant] || L.contained;
    }), b = i(() => [
      "inline-flex items-center justify-center font-medium transition-all cursor-pointer select-none",
      l.icon ? "" : vt[l.size],
      ze[l.rounded],
      "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
      "disabled:pointer-events-none disabled:opacity-50",
      z.value,
      l.disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
    ]), g = i(() => [
      "fixed z-50 ui-bg-color",
      "border border-color shadow-lg",
      ze[l.rounded],
      "p-1.5",
      "overflow-auto"
    ]), d = i(() => [
      "relative flex cursor-pointer select-none items-center",
      ze[l.rounded],
      "px-2.5 py-1.5 text-sm outline-none transition-colors",
      "hover:bg-color-1 ui-text-color",
      "focus:bg-color-2",
      "data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
    ]);
    ve(() => l.modelValue, (L) => {
      s.value = L, L && Oe(() => C());
    });
    const f = () => {
      l.disabled || (s.value = !s.value, o("update:modelValue", s.value), s.value ? (o("opened"), Oe(() => C())) : o("closed"));
    }, u = () => {
      l.disabled || s.value || (s.value = !0, o("update:modelValue", !0), o("opened"), Oe(() => C()));
    }, S = () => {
      s.value && (s.value = !1, o("update:modelValue", !1), o("closed"));
    }, x = (L) => {
      o("select", L), l.closeOnContentClick && S();
    }, C = () => {
      if (!h.value || !v.value) return;
      const L = h.value.getBoundingClientRect(), X = v.value.getBoundingClientRect(), Z = {
        width: window.innerWidth,
        height: window.innerHeight
      };
      let V = L.bottom + l.offsetY, Y = L.left + l.offsetX;
      const re = V + X.height > Z.height, j = Y + X.width > Z.width;
      re && (V = L.top - X.height - l.offsetY), l.align === "right" ? Y = L.right - X.width + l.offsetX : l.align === "center" && (Y = L.left + L.width / 2 - X.width / 2 + l.offsetX), j && (Y = Z.width - X.width - 8), Y < 8 && (Y = 8);
      const N = l.width === "auto" ? `${Math.max(L.width, parseInt(l.minWidth))}px` : typeof l.width == "number" ? `${l.width}px` : l.width;
      k.value = {
        position: "fixed",
        top: `${V}px`,
        left: `${Y}px`,
        width: N,
        minWidth: `${l.minWidth}px`,
        maxHeight: `${l.maxHeight}px`,
        zIndex: 50 + l.elevation
      };
    }, $ = (L) => {
      h.value && !h.value.contains(L.target) && v.value && !v.value.contains(L.target) && S();
    }, F = () => {
      l.openOnHover && u();
    }, H = () => {
      l.openOnHover && S();
    };
    return Me(() => {
      document.addEventListener("click", $), window.addEventListener("scroll", C, !0), window.addEventListener("resize", C), l.openOnHover && h.value && (h.value.addEventListener("mouseenter", F), h.value.addEventListener("mouseleave", H));
    }), Ve(() => {
      document.removeEventListener("click", $), window.removeEventListener("scroll", C, !0), window.removeEventListener("resize", C), l.openOnHover && h.value && (h.value.removeEventListener("mouseenter", F), h.value.removeEventListener("mouseleave", H));
    }), n({ open: u, close: S, toggle: f }), (L, X) => (r(), a(ie, null, [
      c("div", {
        ref_key: "triggerRef",
        ref: h,
        onClick: f,
        class: "inline-block"
      }, [
        O(L.$slots, "trigger", {}, () => [
          c("button", {
            class: m(b.value)
          }, [
            O(L.$slots, "label", {}, () => [
              ye(I(e.label), 1)
            ], !0),
            (r(), a("svg", {
              class: m(["ml-2 h-4 w-4 transition-transform", { "rotate-180": s.value }]),
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24"
            }, [...X[0] || (X[0] = [
              c("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "2",
                d: "M19 9l-7 7-7-7"
              }, null, -1)
            ])], 2))
          ], 2)
        ], !0)
      ], 512),
      (r(), _(Ze, { to: "body" }, [
        G(Ce, {
          "enter-active-class": "transition ease-out duration-100",
          "enter-from-class": "transform opacity-0 scale-95",
          "enter-to-class": "transform opacity-100 scale-100",
          "leave-active-class": "transition ease-in duration-75",
          "leave-from-class": "transform opacity-100 scale-100",
          "leave-to-class": "transform opacity-0 scale-95"
        }, {
          default: ne(() => [
            s.value ? (r(), a("div", {
              key: 0,
              ref_key: "menuRef",
              ref: v,
              style: ge(k.value),
              class: m(g.value)
            }, [
              O(L.$slots, "default", {}, () => [
                (r(!0), a(ie, null, fe(e.items, (Z, V) => (r(), a("div", {
                  key: V,
                  onClick: (Y) => x(Z),
                  class: m(d.value)
                }, I(Z.label || Z), 11, Vn))), 128))
              ], !0)
            ], 6)) : y("", !0)
          ]),
          _: 3
        })
      ]))
    ], 64));
  }
}, Mn = /* @__PURE__ */ me(Tn, [["__scopeId", "data-v-da7264aa"]]), Ln = ["tabindex"], An = {
  key: 0,
  class: "mr-2"
}, Pn = { class: "flex-1" }, Dn = {
  key: 1,
  class: "ml-2"
}, On = {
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
    const { language: t } = pe("i18n", { language: M("en"), t: (b) => b, setLanguage: () => {
    } }), l = {
      xs: "text-xs  px-2   py-1",
      sm: "text-xs  px-2.5 py-1.5",
      md: "text-sm  px-2.5 py-1.5",
      lg: "text-sm  px-3   py-2",
      xl: "text-base px-3  py-2.5"
    }, o = e, s = n, h = i(() => [
      "relative flex cursor-pointer select-none items-center gap-2",
      "outline-none transition-colors",
      ze[o.rounded],
      l[o.size] ?? l.md,
      o.disabled ? "pointer-events-none opacity-50" : "hover:bg-color-1 ui-text-color focus:bg-color-2",
      o.active ? "bg-color-2 ui-text-color" : ""
    ]), v = () => {
      o.disabled || s("select");
    }, k = i(() => {
      let b = "";
      return o.lang != "" ? b = o.lang : o.dir == "rtl" ? b = "dv" : o.dir == "ltr" ? b = "en" : b = t.value, console.log("selectLanguage in Card222:", b), b === "dv" ? "dv" : "en";
    });
    i(() => k.value == "dv" ? "faruma" : "");
    const z = i(() => Je(o.label, k.value, o.label));
    return (b, g) => {
      const d = he("Icon");
      return r(), a("div", {
        onClick: v,
        class: m(h.value),
        role: "menuitem",
        tabindex: e.disabled ? -1 : 0
      }, [
        b.$slots.prepend || e.prependIcon ? (r(), a("span", An, [
          O(b.$slots, "prepend", {}, () => [
            e.prependIcon ? (r(), _(d, {
              key: 0,
              name: e.prependIcon,
              type: "outline",
              size: W(je)[o.size],
              color: "text-current"
            }, null, 8, ["name", "size"])) : y("", !0)
          ])
        ])) : y("", !0),
        c("span", Pn, [
          O(b.$slots, "default", {}, () => [
            ye(I(z.value), 1)
          ])
        ]),
        b.$slots.append || e.appendIcon ? (r(), a("span", Dn, [
          O(b.$slots, "append", {}, () => [
            e.appendIcon ? (r(), _(d, {
              key: 0,
              name: e.appendIcon,
              type: "outline",
              size: W(je)[o.size],
              stroke: "currentColor",
              color: "text-current"
            }, null, 8, ["name", "size"])) : y("", !0)
          ])
        ])) : y("", !0)
      ], 10, Ln);
    };
  }
}, En = ["onClick", "onKeydown", "aria-expanded", "aria-controls"], jn = {
  key: 0,
  class: "flex-shrink-0 mr-3"
}, Nn = { class: "w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold" }, Rn = { class: "flex-1 min-w-0" }, Hn = { class: "font-semibold ui-text-color truncate" }, Un = {
  key: 0,
  class: "text-sm ui-text-secondary truncate mt-1"
}, Fn = {
  key: 1,
  class: "flex-shrink-0 ml-4 flex items-center gap-2"
}, qn = {
  key: 1,
  class: "text-ui-text-secondary"
}, Wn = ["id"], Kn = { class: "px-6 py-4 border-t border-color bg-color-2 text-ui-text-color" }, Gn = {
  key: 0,
  class: "flex gap-2 mt-4 pt-4 border-t border-color"
}, Yn = ["onClick"], Xn = {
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
    rounded: { type: String, default: () => Se("Expansion", "rounded") }
  },
  emits: ["update:modelValue", "change", "action-click"],
  setup(e, { emit: n }) {
    const t = e, l = n;
    at();
    const o = M(t.modelValue), s = i({
      get: () => t.exclusive ? o.value : t.modelValue,
      set: (g) => {
        o.value = g, l("update:modelValue", g);
      }
    });
    function h(g) {
      if (t.clickable) {
        if (t.exclusive)
          s.value = s.value === g ? -1 : g;
        else {
          const d = Array.isArray(s.value) ? [...s.value] : [], f = d.indexOf(g);
          f > -1 ? d.splice(f, 1) : d.push(g), s.value = d;
        }
        l("change", {
          index: g,
          item: t.items[g],
          active: s.value === g
        });
      }
    }
    function v(g, d, f) {
      l("action-click", {
        action: g.id || g.label,
        item: d,
        index: f
      }), g.callback && g.callback(d, f);
    }
    function k(g) {
      const d = {
        primary: "bg-primary text-white hover:bg-primary/90",
        secondary: "bg-color-3 text-ui-text-color hover:bg-color-4",
        outline: "border border-color text-ui-text-color hover:bg-color-1",
        ghost: "text-primary hover:bg-color-1",
        danger: "bg-error text-white hover:bg-error/90"
      };
      return d[g || "secondary"] || d.secondary;
    }
    function z(g) {
      g.style.height = "0", g.offsetHeight, g.style.height = g.scrollHeight + "px";
    }
    function b(g) {
      g.style.height = "0";
    }
    return (g, d) => {
      const f = he("Icon");
      return r(), a("div", {
        class: m([
          "border overflow-hidden transition-all duration-300",
          e.border,
          e.rounded ? W(ze)[e.rounded] : "",
          e.containerClass
        ]),
        style: ge(e.containerStyle)
      }, [
        (r(!0), a(ie, null, fe(e.items, (u, S) => (r(), a("div", {
          key: u.id ?? S,
          class: m([
            "border-b ui-border-color last:border-b-0 transition-all",
            s.value === S && "bg-color-1"
          ])
        }, [
          c("button", {
            onClick: (x) => h(S),
            onKeydown: [
              xe(le((x) => h(S), ["prevent"]), ["enter"]),
              xe(le((x) => h(S), ["prevent"]), ["space"])
            ],
            "aria-expanded": s.value === S,
            "aria-controls": `panel-${S}`,
            class: m(["w-full flex items-center justify-between px-6 py-4 text-left transition-all hover:bg-color-1", [
              s.value === S ? "bg-color-1" : "bg-color-2",
              e.clickable && "cursor-pointer"
            ]])
          }, [
            e.hasLeftIcon ? (r(), a("div", jn, [
              O(g.$slots, "left-icon", {
                item: u,
                index: S
              }, () => [
                c("div", Nn, I(S + 1), 1)
              ], !0)
            ])) : y("", !0),
            c("div", Rn, [
              c("h3", Hn, I(u.title), 1),
              u.subtitle ? (r(), a("p", Un, I(u.subtitle), 1)) : y("", !0)
            ]),
            u.badge || u.rightIcon ? (r(), a("div", Fn, [
              u.badge ? (r(), _(W(jt), {
                key: 0,
                chips: u.badge,
                size: "small",
                class: "px-2 py-1 text-xs font-medium rounded-full"
              }, null, 8, ["chips"])) : y("", !0),
              u.rightIcon ? (r(), a("div", qn, [
                c("i", {
                  class: m(["text-lg", u.rightIcon])
                }, null, 2)
              ])) : y("", !0)
            ])) : y("", !0),
            G(f, {
              name: "chevron-down",
              type: "outline",
              size: "16",
              color: "text-input-border",
              class: m(["transition-transform duration-200", s.value === S ? "rotate-180" : ""])
            }, null, 8, ["class"])
          ], 42, En),
          G(Ce, {
            name: "expand",
            onEnter: z,
            onLeave: b
          }, {
            default: ne(() => [
              s.value === S ? (r(), a("div", {
                key: 0,
                id: `panel-${S}`,
                class: "overflow-hidden"
              }, [
                c("div", Kn, [
                  O(g.$slots, "content", {
                    item: u,
                    index: S
                  }, () => [
                    ye(I(u.content), 1)
                  ], !0),
                  u.actions || g.$slots.actions ? (r(), a("div", Gn, [
                    O(g.$slots, "actions", {
                      item: u,
                      index: S
                    }, () => [
                      (r(!0), a(ie, null, fe(u.actions, (x) => (r(), a("button", {
                        key: x.label,
                        onClick: (C) => v(x, u, S),
                        class: m([
                          "px-4 py-2 text-sm font-medium rounded-md transition-all",
                          k(x.variant)
                        ])
                      }, I(x.label), 11, Yn))), 128))
                    ], !0)
                  ])) : y("", !0)
                ])
              ], 8, Wn)) : y("", !0)
            ]),
            _: 2
          }, 1024)
        ], 2))), 128))
      ], 6);
    };
  }
}, Jn = /* @__PURE__ */ me(Xn, [["__scopeId", "data-v-d73ef8ff"]]), Qn = { class: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16" }, Zn = {
  key: 0,
  class: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8"
}, _n = {
  key: 0,
  class: "text-sm font-semibold text-ui-text-color uppercase tracking-wider"
}, er = { class: "space-y-2" }, tr = ["href", "target", "rel"], lr = {
  key: 1,
  class: "flex gap-4 pt-2"
}, nr = ["href", "title", "target"], rr = {
  key: 1,
  class: "border-t border-color pt-8 mb-8"
}, ar = { class: "max-w-sm" }, or = { class: "text-sm font-semibold text-ui-text-color mb-2" }, sr = { class: "text-sm text-ui-text-secondary mb-4" }, ir = { class: "bg-color-1" }, ur = { class: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6" }, dr = { class: "flex flex-col sm:flex-row items-center justify-between gap-4" }, cr = { class: "text-xs text-ui-text-secondary" }, fr = {
  key: 0,
  class: "flex gap-4 flex-wrap justify-center"
}, gr = ["href"], mr = {
  key: 1,
  class: "flex gap-2"
}, pr = ["title"], yr = {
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
    const t = e, l = n, o = M(""), s = M(""), h = M(!1), v = i(() => document.documentElement.classList.contains("dark")), k = i(() => t.sections && t.sections.length > 0);
    function z() {
      o.value && (l("newsletter-submit", {
        email: o.value
      }), h.value = !1, s.value = "Thanks for subscribing!", o.value = "", setTimeout(() => {
        s.value = "";
      }, 3e3));
    }
    function b() {
      document.documentElement.classList.toggle("dark"), l("theme-toggle", v.value);
    }
    return (g, d) => {
      const f = he("Icon");
      return r(), a("footer", {
        class: m([
          "border-t border-color transition-colors duration-300",
          "bg-color-2 text-ui-text-color",
          e.containerClass
        ]),
        style: ge(e.containerStyle)
      }, [
        c("div", Qn, [
          k.value ? (r(), a("div", Zn, [
            (r(!0), a(ie, null, fe(e.sections, (u) => (r(), a("div", {
              key: u.title,
              class: "space-y-4"
            }, [
              u.title ? (r(), a("h3", _n, I(u.title), 1)) : y("", !0),
              c("ul", er, [
                (r(!0), a(ie, null, fe(u.links, (S) => (r(), a("li", {
                  key: S.label
                }, [
                  c("a", {
                    href: S.href,
                    target: S.target,
                    rel: S.rel,
                    class: "text-sm text-ui-text-secondary hover:text-primary transition-colors duration-200"
                  }, I(S.label), 9, tr)
                ]))), 128))
              ]),
              u.social ? (r(), a("div", lr, [
                (r(!0), a(ie, null, fe(u.social, (S) => (r(), a("a", {
                  key: S.icon,
                  href: S.href,
                  title: S.label,
                  target: S.target,
                  rel: "noopener noreferrer",
                  class: "inline-flex items-center justify-center w-8 h-8 rounded-full bg-color-3 text-ui-text-color hover:bg-primary hover:text-white transition-all duration-200"
                }, [
                  G(f, {
                    name: S.icon,
                    size: 16,
                    color: "text-current"
                  }, null, 8, ["name"])
                ], 8, nr))), 128))
              ])) : y("", !0)
            ]))), 128))
          ])) : y("", !0),
          e.newsletter ? (r(), a("div", rr, [
            c("div", ar, [
              c("h3", or, I(e.newsletter.title || "Subscribe to our newsletter"), 1),
              c("p", sr, I(e.newsletter.description || "Get updates delivered to your inbox."), 1),
              c("form", {
                onSubmit: le(z, ["prevent"]),
                class: "flex gap-2"
              }, [
                Te(c("input", {
                  "onUpdate:modelValue": d[0] || (d[0] = (u) => o.value = u),
                  type: "email",
                  placeholder: "Enter your email",
                  class: "flex-1 px-3 py-2 text-sm border border-color rounded-md bg-color-1 text-ui-text-color placeholder-ui-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all",
                  required: ""
                }, null, 512), [
                  [pt, o.value]
                ]),
                d[1] || (d[1] = c("button", {
                  type: "submit",
                  class: "px-4 py-2 text-sm font-medium bg-primary text-white rounded-md hover:bg-primary/90 transition-all duration-200"
                }, " Subscribe ", -1))
              ], 32),
              s.value ? (r(), a("p", {
                key: 0,
                class: m(["text-xs mt-2", h.value ? "text-error" : "text-success"])
              }, I(s.value), 3)) : y("", !0)
            ])
          ])) : y("", !0),
          d[2] || (d[2] = c("div", { class: "border-t border-color" }, null, -1))
        ]),
        c("div", ir, [
          c("div", ur, [
            c("div", dr, [
              c("p", cr, I(e.copyright || `© ${(/* @__PURE__ */ new Date()).getFullYear()} All rights reserved.`), 1),
              e.bottomLinks ? (r(), a("div", fr, [
                (r(!0), a(ie, null, fe(e.bottomLinks, (u) => (r(), a("a", {
                  key: u.label,
                  href: u.href,
                  class: "text-xs text-ui-text-secondary hover:text-primary transition-colors duration-200"
                }, I(u.label), 9, gr))), 128))
              ])) : y("", !0),
              e.showThemeSwitcher ? (r(), a("div", mr, [
                c("button", {
                  onClick: b,
                  class: "p-2 rounded-md hover:bg-color-2 transition-colors",
                  title: v.value ? "Light mode" : "Dark mode"
                }, [
                  G(f, {
                    name: v.value ? "sun" : "moon",
                    size: 18,
                    color: "text-current"
                  }, null, 8, ["name"])
                ], 8, pr)
              ])) : y("", !0)
            ])
          ])
        ])
      ], 6);
    };
  }
}, vr = /* @__PURE__ */ me(yr, [["__scopeId", "data-v-7a2ba9e6"]]), br = {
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
    const l = e, o = t, s = nt(/* @__PURE__ */ new Map()), h = nt({}), v = nt({}), k = (C, $) => {
      s.set(C, $), v[C] = !1;
    }, z = (C) => {
      s.delete(C), delete h[C], delete v[C], S();
    }, b = async () => {
      let C = !0;
      Object.keys(h).forEach(($) => delete h[$]);
      for (const [$, F] of s.entries())
        F?.validate && (v[$] = !0, await F.validate() || (C = !1));
      return S(), { valid: C, errors: { ...h } };
    }, g = () => {
      for (const [C, $] of s.entries())
        $?.reset && $.reset();
      d();
    }, d = () => {
      for (const [C, $] of s.entries())
        $?.resetValidation && $.resetValidation();
      Object.keys(h).forEach((C) => delete h[C]), Object.keys(v).forEach((C) => v[C] = !1), S();
    }, f = (C, $, F) => {
      v[C] = !0, $ ? delete h[C] : h[C] = F, S();
    }, u = i(() => Array.from(s.keys()).every(($) => v[$] === !0) && Object.keys(h).length === 0), S = () => {
      Oe(() => {
        l.modelValue !== null && o("update:modelValue", u.value);
      });
    }, x = async () => {
      const C = await b();
      o("submit", C);
    };
    return Xe("formContext", {
      register: k,
      unregister: z,
      validate: f,
      validateOn: i(() => l.validateOn)
    }), n({
      validate: b,
      reset: g,
      resetValidation: d,
      isValid: u
    }), (C, $) => (r(), a("form", {
      onSubmit: le(x, ["prevent"])
    }, [
      O(C.$slots, "default", {
        isValid: u.value,
        validate: b,
        reset: g,
        resetValidation: d
      })
    ], 32));
  }
}, hr = {
  key: 0,
  class: "absolute flex px-2 items-center pointer-events-none h-[1px] -top-[1px] left-4 bg-inherit"
}, xr = { class: "text-xs font-medium text-ui-text-secondary" }, wr = {
  __name: "GroupCard",
  props: {
    title: { type: String, default: "" },
    color: { type: String, default: "bg-white" }
  },
  setup(e) {
    return (n, t) => (r(), a("div", {
      class: m(`border border-color-3 rounded-lg ${e.color} w-full relative p-4`)
    }, [
      e.title ? (r(), a("div", hr, [
        c("span", xr, I(e.title), 1)
      ])) : y("", !0),
      O(n.$slots, "default")
    ], 2));
  }
}, kr = { class: "min-h-screen w-full bg-bg-color" }, Sr = { class: "w-full px-6 py-5" }, Cr = {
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
    return (l, o) => (r(), a("div", kr, [
      O(l.$slots, "sidebar"),
      O(l.$slots, "appbar"),
      c("main", {
        class: "",
        style: ge(t.value)
      }, [
        c("div", Sr, [
          O(l.$slots, "default")
        ])
      ], 4)
    ]));
  }
}, $r = /* @__PURE__ */ Le({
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
    })), l = typeof n.leftWidth == "number" ? n.leftWidth : parseInt(n.leftWidth) || 320, o = M(l), s = M(!1), h = M(null), v = i(() => ({
      width: `${o.value}px`,
      minWidth: `${o.value}px`
    }));
    function k(g) {
      s.value = !0, g.preventDefault();
    }
    function z(g) {
      if (!h.value) return;
      const d = h.value.getBoundingClientRect(), f = g.clientX - d.left;
      o.value = Math.max(n.minWidth, Math.min(f, Math.min(n.maxWidth, d.width - 300)));
    }
    function b() {
      s.value = !1;
    }
    return Ve(() => {
      s.value = !1;
    }), (g, d) => (r(), a("div", {
      ref_key: "containerRef",
      ref: h,
      class: m(["flex overflow-hidden", e.bleed ? "-mx-6 -my-5" : "", s.value ? "select-none" : ""]),
      style: ge(t.value)
    }, [
      c("div", {
        class: m(["flex-shrink-0 flex flex-col overflow-hidden", e.leftClass]),
        style: ge(v.value)
      }, [
        O(g.$slots, "left")
      ], 6),
      c("div", {
        class: "relative flex-shrink-0 w-[5px] cursor-col-resize group z-10",
        onMousedown: k
      }, [
        c("div", {
          class: m(["absolute inset-y-0 left-[2px] w-px bg-[var(--border-color)] transition-colors", s.value ? "!bg-primary !w-[2px] !left-[1.5px]" : "group-hover:!bg-primary"])
        }, null, 2),
        c("div", {
          class: m(["absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col gap-[3px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none", s.value ? "!opacity-100" : ""])
        }, [
          (r(), a(ie, null, fe(4, (f) => c("span", {
            key: f,
            class: "w-[3px] h-[3px] rounded-full bg-primary block"
          })), 64))
        ], 2)
      ], 32),
      c("div", {
        class: m(["flex-1 min-w-0 flex flex-col overflow-hidden", e.rightClass])
      }, [
        O(g.$slots, "right")
      ], 2),
      (r(), _(Ze, { to: "body" }, [
        s.value ? (r(), a("div", {
          key: 0,
          class: "fixed inset-0 z-[9999] cursor-col-resize",
          onMousemove: z,
          onMouseup: b
        }, null, 32)) : y("", !0)
      ]))
    ], 6));
  }
}), zr = { class: "relative" }, Br = {
  key: 1,
  class: "text-sm font-medium break-words min-w-0 flex-1"
}, Ir = {
  key: 1,
  class: "px-3 py-2"
}, Vr = { class: "relative" }, Tr = { class: "flex-1 overflow-y-auto py-2" }, Mr = {
  key: 0,
  class: "text-xs font-medium text-color-4 uppercase tracking-wider"
}, Lr = {
  key: 1,
  class: "w-6 h-px bg-border"
}, Ar = { class: "space-y-1 px-2" }, Pr = {
  key: 0,
  class: "flex-shrink-0 w-5 h-5 flex items-center justify-center",
  style: { "min-width": "20px", "max-width": "20px", "min-height": "20px", "max-height": "20px", overflow: "hidden" }
}, Dr = { class: "truncate" }, Or = {
  key: 2,
  class: "mt-auto border-t border-color-3 px-4 py-4"
}, Er = {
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
    rounded: { type: String, default: () => Se("NavBar", "rounded") },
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
    const l = e, o = t, s = M(null), h = M(""), v = M([]), k = M(!1), z = i({
      get: () => l.railExpanded,
      set: (T) => o("update:railExpanded", T)
    }), b = i({
      get: () => l.modelValue,
      set: (T) => o("update:modelValue", T)
    }), g = i(() => l.permanent || l.rail ? !0 : b.value), d = i(() => !l.rail || l.expandOnHover && k.value ? !1 : !z.value);
    ve(d, (T) => {
      o("update:collapsed", T);
    });
    const f = i(() => d.value ? typeof l.railWidth == "number" ? `${l.railWidth}px` : l.railWidth : typeof l.width == "number" ? `${l.width}px` : l.width);
    ve(f, (T) => {
      o("update:width", T);
    }, { immediate: !0 }), Xe("navWidth", f);
    const u = i(() => {
      const T = {
        width: f.value
      };
      if (l.appBarOffset) {
        const R = typeof l.appBarOffset == "number" ? `${l.appBarOffset}px` : l.appBarOffset;
        T.top = R, T.height = `calc(100vh - ${R})`;
      }
      return T;
    }), S = i(() => {
      const T = [
        "fixed bottom-0 z-40 flex flex-col",
        "bg-color-1 ui-text-secondary"
      ];
      return l.location === "right" ? T.push("right-0") : T.push("left-0"), l.bordered && (T.push(l.location === "right" ? "border-l" : "border-r"), T.push("border-color-3")), (l.elevated || l.temporary) && T.push("shadow-lg"), l.floating && T.push("m-4 rounded-lg"), l.color && T.push(l.color), T;
    }), x = i(() => l.location === "right" ? "slide-right" : "slide-left"), C = i(() => {
      let T = l.items;
      if (h.value) {
        const R = h.value.toLowerCase();
        T = l.items.filter((ae) => {
          const q = ae.label?.toLowerCase().includes(R), w = ae.children?.some(
            (p) => p.label?.toLowerCase().includes(R)
          );
          return q || w;
        });
      }
      if (l.groupBy) {
        const R = {};
        return T.forEach((ae) => {
          const q = ae[l.groupBy] || "Other";
          R[q] || (R[q] = { title: q, items: [] }), R[q].items.push(ae);
        }), Object.values(R);
      }
      return [{ title: null, items: T }];
    }), $ = () => {
      b.value = !0, o("open");
    }, F = () => {
      l.permanent || (b.value = !1, o("close"));
    }, H = () => {
      b.value ? F() : $();
    }, L = () => {
      o("update:railExpanded", !z.value);
    };
    let X = null, Z = null;
    const V = () => {
      X && (clearTimeout(X), X = null), Z && (clearTimeout(Z), Z = null);
    }, Y = () => {
      if (l.expandOnHover && l.rail) {
        V();
        const T = Number(l.hoverDelay) || 0;
        X = setTimeout(() => {
          k.value = !0;
        }, T);
      }
    }, re = () => {
      if (l.expandOnHover && l.rail) {
        V();
        const T = Number(l.hoverDelay) || 0;
        Z = setTimeout(() => {
          k.value = !1;
        }, T);
      }
    }, j = (T) => {
      if (o("item-click", T), T.children) {
        const R = v.value.indexOf(T.id);
        R > -1 ? v.value.splice(R, 1) : v.value.push(T.id);
        return;
      }
      (l.closeOnClick || l.temporary) && F();
    }, N = (T) => {
      T.key === "Escape" && (l.temporary || l.persistent) && F();
    };
    function ee() {
      if (l.items)
        for (const T of l.items)
          T.children && T.children.some((R) => R.active) && (v.value.includes(T.id) || v.value.push(T.id));
    }
    return ve(() => l.items, ee, { deep: !0 }), Me(() => {
      ee(), document.addEventListener("keydown", N);
    }), Ve(() => {
      V(), document.removeEventListener("keydown", N);
    }), n({ open: $, close: F, toggle: H, isCollapsed: d }), (T, R) => {
      const ae = he("Icon");
      return r(), a("div", zr, [
        G(Ce, { name: "fade" }, {
          default: ne(() => [
            b.value && e.temporary ? (r(), a("div", {
              key: 0,
              class: "fixed inset-0 z-40 bg-black/50 backdrop-blur-sm",
              onClick: F
            })) : y("", !0)
          ]),
          _: 1
        }),
        G(Ce, { name: x.value }, {
          default: ne(() => [
            Te(c("nav", {
              ref_key: "navRef",
              ref: s,
              class: m(S.value),
              style: ge({ ...u.value, transition: "width 300ms ease-in-out" }),
              onMouseenter: Y,
              onMouseleave: re
            }, [
              T.$slots.prepend || e.avatarName ? (r(), a("div", {
                key: 0,
                class: m(["flex items-center gap-2 border-b border-color-3 w-full min-w-0", d.value ? "justify-center px-2 py-4" : "px-4 py-4 overflow-hidden"])
              }, [
                O(T.$slots, "prepend", {}, () => [
                  c("div", {
                    class: m(["flex items-center gap-2 cursor-pointer px-2 py-1 rounded-md hover:bg-gray-100 dark:hover:bg-slate-700", d.value ? "" : "flex-1 min-w-0 overflow-hidden"])
                  }, [
                    e.avatarName ? (r(), _(Pt, {
                      key: 0,
                      name: e.avatarName || "",
                      size: "sm",
                      variant: "primary",
                      class: "flex-shrink-0"
                    }, null, 8, ["name"])) : y("", !0),
                    e.avatarName && !d.value ? (r(), a("span", Br, I(e.avatarName), 1)) : y("", !0)
                  ], 2)
                ], !0),
                e.rail && !e.temporary && !d.value ? (r(), a("button", {
                  key: 0,
                  onClick: L,
                  class: "flex-shrink-0 p-1.5 rounded-md hover:bg-color-2 transition-colors",
                  "aria-label": "Toggle navigation width"
                }, [
                  (r(), a("svg", {
                    class: m(["fill-gray-600 dark:fill-gray-200 w-3", e.location === "right" ? "rotate-180" : ""]),
                    xmlns: "http://www.w3.org/2000/svg",
                    "shape-rendering": "geometricPrecision",
                    "text-rendering": "geometricPrecision",
                    "image-rendering": "optimizeQuality",
                    "fill-rule": "evenodd",
                    "clip-rule": "evenodd",
                    viewBox: "0 0 512 389.24"
                  }, [...R[1] || (R[1] = [
                    c("path", {
                      "fill-rule": "nonzero",
                      d: "M0 0h275.1v50.04H0V0zm361.79 115.14 54.44 54.44H0v50.04h416.2l-54.41 54.41 35.39 35.39L512 194.6v-.03l-35.39-35.36-79.43-79.46-35.39 35.39zM0 339.2h275.1v50.04H0V339.2z"
                    }, null, -1)
                  ])], 2))
                ])) : y("", !0),
                !e.permanent && !e.rail ? (r(), a("button", {
                  key: 1,
                  onClick: F,
                  class: "flex-shrink-0 p-1.5 rounded-md hover:bg-color-2 ui-text-secondary hover:text-foreground transition-colors",
                  "aria-label": "Close navigation"
                }, [
                  G(ae, {
                    name: "x-mark",
                    size: "18"
                  })
                ])) : y("", !0)
              ], 2)) : y("", !0),
              e.filterable && !d.value ? (r(), a("div", Ir, [
                c("div", Vr, [
                  G(W(bt), {
                    modelValue: h.value,
                    "onUpdate:modelValue": R[0] || (R[0] = (q) => h.value = q),
                    type: "text",
                    placeholder: e.searchPlaceholder,
                    prepend: "magnifying-glass"
                  }, null, 8, ["modelValue", "placeholder"])
                ])
              ])) : y("", !0),
              c("div", Tr, [
                e.items && e.items.length ? (r(!0), a(ie, { key: 0 }, fe(C.value, (q, w) => (r(), a(ie, { key: w }, [
                  q.title ? (r(), a("div", {
                    key: 0,
                    class: m([
                      "flex items-center gap-2 px-3 py-2",
                      d.value ? "justify-center" : ""
                    ])
                  }, [
                    d.value ? (r(), a("div", Lr)) : (r(), a("span", Mr, I(q.title), 1))
                  ], 2)) : y("", !0),
                  c("ul", Ar, [
                    (r(!0), a(ie, null, fe(q.items, (p) => (r(), a("li", {
                      key: p.id || p.label
                    }, [
                      (r(), _(Ue(p.href ? "a" : "div"), {
                        href: p.href,
                        onClick: le((A) => j(p), ["prevent"]),
                        class: m([
                          "group flex items-center gap-3 w-full text-sm font-medium transition-colors",
                          d.value ? "justify-center px-2 py-2.5" : "px-3 py-2",
                          p.active ? "bg-color-4 ui-text-secondary" : "ui-text-secondary hover:bg-color-1",
                          W(ze)[e.rounded],
                          p.disabled ? "opacity-50 pointer-events-none" : "cursor-pointer"
                        ]),
                        title: d.value ? p.label : void 0
                      }, {
                        default: ne(() => [
                          p.icon ? (r(), a("span", Pr, [
                            G(ae, {
                              name: p.icon,
                              size: "20"
                            }, null, 8, ["name"])
                          ])) : y("", !0),
                          Te(c("span", { class: "truncate" }, I(p.label), 513), [
                            [He, !d.value]
                          ]),
                          Te(c("span", { class: "ml-auto flex items-center justify-center px-2 py-0.5 text-xs font-medium rounded-full bg-red-100 text-red-600" }, I(p.badge), 513), [
                            [He, p.badge && !d.value]
                          ]),
                          Te(G(ae, {
                            name: "chevron-right",
                            size: "16",
                            class: m(["ml-auto transition-transform", v.value.includes(p.id) ? "rotate-90" : ""])
                          }, null, 8, ["class"]), [
                            [He, p.children && !d.value]
                          ])
                        ]),
                        _: 2
                      }, 1032, ["href", "onClick", "class", "title"])),
                      G(Ce, { name: "collapse" }, {
                        default: ne(() => [
                          p.children && v.value.includes(p.id) && !d.value ? (r(), a("ul", {
                            key: 0,
                            class: m([e.location === "left" ? "mt-1 ml-4 pl-3 border-l border-color-3 space-y-1" : "mt-1 mr-4 pr-3 border-r border-color-3 space-y-1"])
                          }, [
                            (r(!0), a(ie, null, fe(p.children, (A) => (r(), a("li", {
                              key: A.id || A.label
                            }, [
                              (r(), _(Ue(A.href ? "a" : "div"), {
                                href: A.href,
                                onClick: le((E) => j(A), ["prevent"]),
                                class: m([
                                  "flex items-center gap-3 w-full px-3 py-2 text-sm transition-colors",
                                  A.active ? "bg-color-3 ui-text-secondary" : "ui-text-secondary hover:bg-color-1",
                                  W(ze)[e.rounded],
                                  A.disabled ? "opacity-50 pointer-events-none" : "cursor-pointer"
                                ])
                              }, {
                                default: ne(() => [
                                  A.icon ? (r(), _(ae, {
                                    key: 0,
                                    name: A.icon,
                                    size: "18"
                                  }, null, 8, ["name"])) : y("", !0),
                                  c("span", Dr, I(A.label), 1)
                                ]),
                                _: 2
                              }, 1032, ["href", "onClick", "class"]))
                            ]))), 128))
                          ], 2)) : y("", !0)
                        ]),
                        _: 2
                      }, 1024)
                    ]))), 128))
                  ])
                ], 64))), 128)) : O(T.$slots, "default", { key: 1 }, void 0, !0)
              ]),
              T.$slots.append ? (r(), a("div", Or, [
                O(T.$slots, "append", {}, void 0, !0)
              ])) : y("", !0)
            ], 38), [
              [He, g.value]
            ])
          ]),
          _: 3
        }, 8, ["name"])
      ]);
    };
  }
}, jr = /* @__PURE__ */ me(Er, [["__scopeId", "data-v-bf734b18"]]), Nr = {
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
      set: (g) => l("update:modelValue", g)
    }), s = M(!1);
    function h() {
      if (t.persistent) {
        s.value = !0, setTimeout(() => s.value = !1, 400);
        return;
      }
      o.value = !1;
    }
    function v(g) {
      g.key === "Escape" && o.value && !t.persistent && h();
    }
    Me(() => {
      document.addEventListener("keydown", v);
    }), Ve(() => {
      document.removeEventListener("keydown", v);
    });
    const k = i(() => `${t.transition ?? "center"}`), z = i(() => t.fullscreen ? "h-screen rounded-none" : t.mobileFull ? "!h-screen !rounded-none !mx-0 sm:!h-auto sm:!max-h-[90vh] sm:!rounded-xl sm:!mx-4" : "mx-4 max-h-screen"), b = i(() => t.fullscreen ? "w-full" : t.mobileFull ? `max-sm:!w-full ${t.width}` : t.width);
    return (g, d) => {
      const f = he("Card");
      return r(), _(Ze, { to: "body" }, [
        G(Ce, { name: k.value }, {
          default: ne(() => [
            o.value ? (r(), a("div", {
              key: 0,
              class: m(["fixed inset-0 flex items-center justify-center", e.zIndex])
            }, [
              c("div", {
                class: m(["absolute inset-0 transition-opacity duration-300 bg-black/30 backdrop-blur-sm", e.overlayClass]),
                onClick: h
              }, null, 2),
              G(Ce, { name: k.value }, {
                default: ne(() => [
                  o.value ? (r(), _(f, {
                    key: 0,
                    title: e.title,
                    "card-class": [z.value, e.modalClass, s.value && "animate-shake"],
                    bg: e.cardBg,
                    "text-color": e.bodyTextColor,
                    rounded: e.rounded,
                    border: e.border,
                    "header-class": e.headerClass,
                    "footer-class": e.footerClass,
                    width: b.value,
                    onClick: d[1] || (d[1] = le(() => {
                    }, ["stop"]))
                  }, Ke({
                    default: ne(() => [
                      c("div", {
                        class: m(["flex-1 pt-2", e.contentClass]),
                        style: { "overflow-x": "clip" }
                      }, [
                        e.closebutton ? (r(), a("button", {
                          key: 0,
                          type: "button",
                          class: "absolute top-3 right-4 z-10 text-ui-text-secondary hover:text-ui-text-primary transition-colors",
                          onClick: d[0] || (d[0] = (u) => o.value = !1)
                        }, [...d[2] || (d[2] = [
                          c("svg", {
                            xmlns: "http://www.w3.org/2000/svg",
                            fill: "none",
                            viewBox: "0 0 24 24",
                            "stroke-width": "1.5",
                            stroke: "currentColor",
                            class: "size-5"
                          }, [
                            c("path", {
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round",
                              d: "M6 18 18 6M6 6l12 12"
                            })
                          ], -1)
                        ])])) : y("", !0),
                        O(g.$slots, "default")
                      ], 2)
                    ]),
                    _: 2
                  }, [
                    g.$slots.header ? {
                      name: "header",
                      fn: ne(() => [
                        O(g.$slots, "header")
                      ]),
                      key: "0"
                    } : void 0,
                    g.$slots.footer ? {
                      name: "footer",
                      fn: ne(() => [
                        O(g.$slots, "footer")
                      ]),
                      key: "1"
                    } : void 0
                  ]), 1032, ["title", "card-class", "bg", "text-color", "rounded", "border", "header-class", "footer-class", "width"])) : y("", !0)
                ]),
                _: 3
              }, 8, ["name"])
            ], 2)) : y("", !0)
          ]),
          _: 3
        }, 8, ["name"])
      ]);
    };
  }
}, Rr = ["aria-label"], Hr = { key: 0 }, Ur = ["disabled", "aria-label"], Fr = { key: 1 }, qr = { key: 1 }, Wr = ["disabled", "aria-label"], Kr = { key: 1 }, Gr = ["disabled", "onClick", "aria-label", "aria-current"], Yr = { key: 2 }, Xr = ["disabled", "aria-label"], Jr = { key: 1 }, Qr = { key: 3 }, Zr = ["disabled", "aria-label"], _r = { key: 1 }, ea = {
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
    }), h = i(() => {
      const V = {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base"
      };
      return V[l.size] || V.md;
    }), v = i(() => {
      const V = {
        sm: "w-8 h-8 min-w-[32px]",
        md: "w-10 h-10 min-w-[40px]",
        lg: "w-12 h-12 min-w-[48px]"
      };
      return V[l.size] || V.md;
    }), k = i(() => {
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
    }), b = i(() => {
      const V = {
        sm: "rounded",
        md: "rounded-md",
        lg: "rounded-lg"
      };
      return V[l.size] || V.md;
    }), g = i(() => "border focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"), d = i(() => {
      const V = {
        default: "bg-primary text-white border-primary",
        primary: "bg-primary text-white border-primary",
        outline: "bg-primary text-white border-primary"
      };
      return V[l.variant] || V.default;
    }), f = i(() => {
      const V = {
        default: "bg-color-2 text-ui-text-color border-color",
        primary: "bg-transparent text-ui-text-color border-color",
        outline: "bg-transparent text-ui-text-color border-color"
      };
      return V[l.variant] || V.default;
    }), u = i(() => "hover:bg-color-3 hover:border-color-3"), S = i(() => "opacity-50 cursor-not-allowed"), x = i(() => {
      const V = [], Y = l.totalPages, re = s.value, j = l.maxVisiblePages;
      if (Y <= j)
        for (let N = 1; N <= Y; N++)
          V.push(N);
      else {
        V.push(1);
        const N = Math.floor(j / 2);
        let ee = re - N, T = re + N;
        ee < 2 && (ee = 2, T = j - 1), T > Y - 1 && (T = Y - 1, ee = Y - j + 2), ee > 2 && V.push("...");
        for (let R = ee; R <= T; R++)
          V.push(R);
        T < Y - 1 && V.push("..."), V.push(Y);
      }
      return V;
    }), C = i(() => (s.value - 1) * l.perPage + 1), $ = i(() => {
      const V = s.value * l.perPage;
      return V > l.totalItems ? l.totalItems : V;
    }), F = (V) => {
      V === s.value || V < 1 || V > l.totalPages || l.disabled || (s.value = V, o("change", V), o("page-change", V));
    }, H = () => {
      s.value > 1 && F(s.value - 1);
    }, L = () => {
      s.value < l.totalPages && F(s.value + 1);
    };
    return n({
      goToPage: F,
      previousPage: H,
      nextPage: L,
      firstPage: () => {
        F(1);
      },
      lastPage: () => {
        F(l.totalPages);
      }
    }), (V, Y) => {
      const re = he("Icon");
      return r(), a("nav", {
        "aria-label": e.ariaLabel,
        class: m([
          "flex items-center justify-center",
          e.containerClass
        ]),
        style: ge(e.containerStyle)
      }, [
        c("ul", {
          class: m([
            "flex items-center",
            h.value,
            z.value
          ])
        }, [
          e.showFirstLast ? (r(), a("li", Hr, [
            c("button", {
              type: "button",
              disabled: s.value === 1 || e.disabled,
              onClick: Y[0] || (Y[0] = (j) => F(1)),
              class: m([
                "inline-flex items-center justify-center transition-all",
                v.value,
                g.value,
                s.value === 1 || e.disabled ? S.value : u.value,
                e.rounded && b.value
              ]),
              "aria-label": e.firstText || "First page"
            }, [
              e.firstText ? (r(), a("span", Fr, I(e.firstText), 1)) : (r(), _(re, {
                key: 0,
                name: "chevron-double-left",
                size: k.value,
                type: e.iconType
              }, null, 8, ["size", "type"]))
            ], 10, Ur)
          ])) : y("", !0),
          e.showPrevNext ? (r(), a("li", qr, [
            c("button", {
              type: "button",
              disabled: s.value === 1 || e.disabled,
              onClick: H,
              class: m([
                "inline-flex items-center justify-center transition-all",
                v.value,
                g.value,
                s.value === 1 || e.disabled ? S.value : u.value,
                e.rounded && b.value
              ]),
              "aria-label": e.prevText || "Previous page"
            }, [
              e.prevText ? (r(), a("span", Kr, I(e.prevText), 1)) : (r(), _(re, {
                key: 0,
                name: "chevron-left",
                size: k.value,
                type: e.iconType
              }, null, 8, ["size", "type"]))
            ], 10, Wr)
          ])) : y("", !0),
          (r(!0), a(ie, null, fe(x.value, (j) => (r(), a("li", { key: j }, [
            j === "..." ? (r(), a("span", {
              key: 0,
              class: m([
                "inline-flex items-center justify-center",
                v.value,
                "text-ui-text-secondary"
              ])
            }, " ... ", 2)) : (r(), a("button", {
              key: 1,
              type: "button",
              disabled: e.disabled,
              onClick: (N) => F(j),
              class: m([
                "inline-flex items-center justify-center transition-all font-medium",
                v.value,
                g.value,
                j === s.value ? d.value : f.value,
                e.rounded && b.value,
                !e.disabled && j !== s.value && u.value
              ]),
              "aria-label": `Page ${j}`,
              "aria-current": j === s.value ? "page" : void 0
            }, I(j), 11, Gr))
          ]))), 128)),
          e.showPrevNext ? (r(), a("li", Yr, [
            c("button", {
              type: "button",
              disabled: s.value === e.totalPages || e.disabled,
              onClick: L,
              class: m([
                "inline-flex items-center justify-center transition-all",
                v.value,
                g.value,
                s.value === e.totalPages || e.disabled ? S.value : u.value,
                e.rounded && b.value
              ]),
              "aria-label": e.nextText || "Next page"
            }, [
              e.nextText ? (r(), a("span", Jr, I(e.nextText), 1)) : (r(), _(re, {
                key: 0,
                name: "chevron-right",
                size: k.value,
                type: e.iconType
              }, null, 8, ["size", "type"]))
            ], 10, Xr)
          ])) : y("", !0),
          e.showFirstLast ? (r(), a("li", Qr, [
            c("button", {
              type: "button",
              disabled: s.value === e.totalPages || e.disabled,
              onClick: Y[1] || (Y[1] = (j) => F(e.totalPages)),
              class: m([
                "inline-flex items-center justify-center transition-all",
                v.value,
                g.value,
                s.value === e.totalPages || e.disabled ? S.value : u.value,
                e.rounded && b.value
              ]),
              "aria-label": e.lastText || "Last page"
            }, [
              e.lastText ? (r(), a("span", _r, I(e.lastText), 1)) : (r(), _(re, {
                key: 0,
                name: "chevron-double-right",
                size: k.value,
                type: e.iconType
              }, null, 8, ["size", "type"]))
            ], 10, Zr)
          ])) : y("", !0)
        ], 2),
        e.showPageInfo ? (r(), a("div", {
          key: 0,
          class: m([
            "ml-4 text-ui-text-secondary",
            h.value
          ])
        }, " Page " + I(s.value) + " of " + I(e.totalPages), 3)) : y("", !0),
        e.showTotalInfo && e.totalItems ? (r(), a("div", {
          key: 1,
          class: m([
            "ml-4 text-ui-text-secondary",
            h.value
          ])
        }, I(C.value) + "-" + I($.value) + " of " + I(e.totalItems), 3)) : y("", !0)
      ], 14, Rr);
    };
  }
}, ta = /* @__PURE__ */ me(ea, [["__scopeId", "data-v-862a1617"]]), la = { class: "relative" }, na = ["aria-hidden"], ra = {
  class: "flex h-full flex-col",
  style: { minHeight: "100vh" }
}, aa = { class: "flex items-center justify-between px-4 py-3" }, oa = { class: "flex items-center gap-2" }, sa = {
  key: 0,
  class: /* @__PURE__ */ m(["pa-2"]),
  "aria-label": "Toggle drawer"
}, ia = { class: "flex-1 overflow-auto" }, ua = { key: 0 }, da = {
  key: 0,
  class: "px-3 py-2"
}, ca = ["tabindex", "onClick", "onKeydown", "aria-expanded"], fa = { class: "flex items-center gap-2" }, ga = {
  key: 0,
  class: "mr-2"
}, ma = {
  key: 1,
  class: "mr-2"
}, pa = {
  key: 0,
  class: "mr-2"
}, ya = ["onClick", "onKeydown", "aria-expanded"], va = { class: "rail-label" }, ba = { key: 1 }, ha = { class: "px-4 py-3" }, xa = {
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
      const D = t.location === "left";
      return t.rail && !t.modelValue && !T.value || t.rail && t.modelValue && !T.value ? D ? "chevron-right" : "chevron-left" : D ? "chevron-left" : "chevron-right";
    });
    const l = n, o = M(!!t.modelValue), s = M(null), h = M(t.items ? [...t.items] : []), v = M("");
    ve(
      () => t.items,
      (D) => {
        h.value = t.items ? [...t.items] : [];
      }
    ), ve(
      () => t.overlayAppBar,
      (D) => {
        J();
      }
    );
    const k = i(() => {
      if (!t.items) return [];
      if (!v.value || v.value.trim().length === 0) return h.value;
      const D = v.value.toLowerCase();
      return h.value.filter((te) => String(te.label || te.name || "").toLowerCase().includes(D) || te.tags && String(te.tags).toLowerCase().includes(D));
    }), z = i(() => {
      if (!t.items) return [];
      if (!t.groupBy) return [{ group: null, items: k.value }];
      const D = {}, te = typeof t.groupBy == "function" ? t.groupBy : (oe) => oe[t.groupBy];
      return k.value.forEach((oe) => {
        const K = te(oe) || "Ungrouped";
        D[K] || (D[K] = []), D[K].push(oe);
      }), Object.keys(D).map((oe) => ({ group: oe, items: D[oe] }));
    }), b = M({});
    ve(z, (D) => {
      D.forEach((te) => {
        const oe = String(te.group || "Ungrouped");
        b.value[oe] === void 0 && (b.value[oe] = !!t.groupDefaultOpen);
      });
    });
    function g(D) {
      if (!t.collapsibleGroups) return !0;
      const te = String(D || "Ungrouped");
      return !!b.value[te];
    }
    function d(D) {
      if (!t.collapsibleGroups) return;
      const te = String(D || "Ungrouped");
      b.value[te] = !b.value[te], l("group-toggle", { group: D, open: b.value[te] });
    }
    function f(D, te) {
      const oe = t.groupParents && te ? t.groupParents[te] : void 0;
      (!oe || !oe.href) && (D.preventDefault(), d(te));
    }
    function u(D, te) {
      if (!te) return;
      const oe = t.groupParents && te ? t.groupParents[te] : void 0;
      (D.key === "Enter" || D.key === " ") && (!oe || !oe.href) && (D.preventDefault(), D.stopPropagation(), d(te));
    }
    function S() {
      const D = s.value;
      if (!D) return;
      D.querySelectorAll("li").forEach((K) => {
        const se = K.querySelector("svg");
        se && !se.classList.contains("rail-icon") && se.classList.add("rail-icon"), Array.from(K.childNodes).forEach((Pe) => {
          if (Pe.nodeType === Node.TEXT_NODE) {
            const Ne = Pe.textContent?.trim();
            if (Ne && Ne.length) {
              const tt = document.createElement("span");
              tt.className = "rail-label", tt.textContent = Ne, K.replaceChild(tt, Pe);
            }
          } else if (Pe.nodeType === Node.ELEMENT_NODE) {
            const Ne = Pe;
            if (Ne.classList.contains("rail-label") || Ne.classList.contains("rail-icon")) return;
            Array.from(Ne.childNodes).forEach((ot) => {
              if (ot.nodeType === Node.TEXT_NODE) {
                const st = ot.textContent?.trim();
                if (st && st.length) {
                  const it = document.createElement("span");
                  it.className = "rail-label", it.textContent = st, Ne.replaceChild(it, ot);
                }
              }
            });
          }
        });
      }), D.querySelectorAll(":scope > a, :scope > button").forEach((K) => {
        K.classList.contains("nav-drawer-link") || K.classList.add("nav-drawer-link");
        const se = K.parentElement;
        if (se && se.tagName.toLowerCase() !== "li") {
          const Ie = document.createElement("li");
          Ie.className = "nav-drawer-item", se.replaceChild(Ie, K), Ie.appendChild(K);
        }
      });
    }
    let x = null, C = null, $ = null;
    function F(D, te = h.value) {
      return D == null ? -1 : te.findIndex((oe) => String(oe.id) === String(D));
    }
    function H(D) {
      x = D.id;
    }
    function L(D) {
      if (C = D.id, D.event && D.event.clientY !== void 0) {
        const te = document.querySelector(`[data-drawer-item-id='${D.id}']`);
        if (te) {
          const oe = te.getBoundingClientRect(), K = oe.top + oe.height / 2;
          $ = D.event.clientY < K ? "before" : "after";
        }
      } else
        $ = "after";
    }
    function X(D) {
      if (!t.items || !t.draggable) return;
      const te = D.sourceId !== void 0 ? D.sourceId : x, oe = D.id;
      if (!te || !oe || String(te) === String(oe)) return;
      const K = F(te), se = F(oe);
      if (K === -1 || se === -1) return;
      const Ie = [...h.value], [Pe] = Ie.splice(K, 1);
      Ie.splice(se, 0, Pe), h.value = Ie, l("update:items", Ie), l("reorder", { items: Ie }), x = null, C = null, $ = null;
    }
    function Z(D) {
      s.value && (s.value.contains(D.target) || w());
    }
    ve(
      () => t.modelValue,
      (D) => {
        o.value = !!D, et();
      }
    ), ve(
      () => t.permanent,
      (D) => {
        et();
      }
    ), ve(o, (D) => {
      l("update:modelValue", D), l(D ? "open" : "close");
    });
    const V = i(() => t.permanent ? !0 : o.value), Y = () => {
      t.permanent || (o.value = !1);
    }, re = () => {
      t.closeOnScrimClick && Y();
    }, j = (D) => {
      D.key === "Escape" && (t.temporary || t.persistent) && Y();
    };
    Me(() => {
      document.addEventListener("keydown", j), document.addEventListener("click", Z), S();
    }), Ht(() => {
      S();
    }), Ve(() => {
      document.removeEventListener("keydown", j), document.removeEventListener("click", Z), window.removeEventListener("resize", de);
    });
    let N = null;
    function ee(D) {
      return Array.from(D.querySelectorAll('a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'));
    }
    ve(V, (D) => {
      if (D && (t.temporary || t.persistent)) {
        const te = s.value;
        if (!te) return;
        const oe = ee(te);
        oe.length ? oe[0].focus() : (te.setAttribute("tabindex", "-1"), te.focus()), N = (K) => {
          if (K.key !== "Tab") return;
          const se = ee(te);
          if (!se.length) return;
          const Ie = se[0], Pe = se[se.length - 1];
          K.shiftKey && document.activeElement === Ie ? (K.preventDefault(), Pe.focus()) : !K.shiftKey && document.activeElement === Pe && (K.preventDefault(), Ie.focus());
        }, document.addEventListener("keydown", N);
      } else
        N && (document.removeEventListener("keydown", N), N = null);
      S();
    });
    const T = M(!1), R = i(() => t.rail ? !0 : !!(t.hoverExpand || t.expandOnHover));
    let ae;
    const q = () => {
      R.value && (ae && window.clearTimeout(ae), T.value = !0);
    }, w = () => {
      R.value && (ae = window.setTimeout(() => {
        T.value = !1;
      }, 150));
    }, p = i(() => t.rail && !T.value), A = i(() => t.location === "right" ? "right-0" : "left-0"), E = i(() => p.value ? typeof t.railWidth == "number" ? `w-[${t.railWidth}px]` : String(t.railWidth) : typeof t.width == "number" ? `w-[${t.width}px]` : String(t.width)), B = i(() => {
      const D = ["fixed", "h-full", "overflow-hidden", "flex", "flex-col"];
      return t.isStuck && D.push("top-0"), t.location === "right" ? D.push("right-0") : D.push("left-0"), t.rail && D.push("transition-all"), ve(
        () => t.rail,
        (te) => {
          S();
        }
      ), D.join(" ");
    }), U = i(() => t.rail ? "drawer-rail" : ""), Q = i(() => t.rail && !p.value ? "drawer-expanded" : ""), ce = i(() => !(t.rail && p.value)), be = i(() => t.location === "right" ? "translate-x-full" : "-translate-x-full"), Be = i(() => t.zIndex !== void 0 && typeof t.zIndex == "string" && t.zIndex.startsWith("z-") ? t.zIndex : t.overlayAppBar ? "z-50" : "z-10"), Ee = i(() => {
      if (t.zIndex !== void 0 && typeof t.zIndex == "number")
        return { zIndex: t.zIndex };
    }), we = i(() => {
      if (t.zIndex !== void 0 && typeof t.zIndex == "number")
        return { zIndex: t.zIndex - 1 };
    }), P = M(0), J = () => {
      if (!t.appBarOffset && t.overlayAppBar) {
        P.value = 0;
        return;
      }
      if (t.appBarHeight !== void 0 && t.appBarHeight !== null) {
        if (typeof t.appBarHeight == "number") P.value = t.appBarHeight;
        else if (typeof t.appBarHeight == "string") {
          const D = Number(String(t.appBarHeight).replace(/px$/i, ""));
          P.value = Number.isFinite(D) ? D : 0;
        }
        console.log("Using provided appBarHeight for top padding:", P.value);
        return;
      }
      if (typeof document < "u") {
        const D = document.querySelector('[data-component="appbar"]');
        if (!D) {
          P.value = 0;
          return;
        }
        const te = D.getBoundingClientRect();
        P.value = Math.round(te.height), console.log("Computed top padding for drawer:", P.value);
      }
    };
    J();
    let ue;
    const de = () => {
      ue && window.clearTimeout(ue), ue = window.setTimeout(() => {
        J();
      }, 100);
    };
    Me(() => {
      window.addEventListener("resize", de);
    }), Ve(() => {
      window.removeEventListener("resize", de);
    });
    const Ae = i(() => t.zIndex !== void 0 && typeof t.zIndex == "number" ? "" : t.overlayAppBar ? "z-40" : "z-0"), $e = pe("layout", null), Fe = M(null), ht = M(0);
    function et() {
      Fe.value && (ht.value = Fe.value.getBoundingClientRect().width, $e && !t.rail && $e.register("drawer", t.id, {
        mode: t.modelValue || t.permanent ? "permanent" : "rail",
        right: t.location === "right",
        width: ht.value
      }));
    }
    return Me(() => {
      Fe.value = s.value, et();
      const D = new ResizeObserver(et);
      Fe.value && D.observe(Fe.value), Ve(() => {
        D.disconnect(), $e && $e.unregister("drawer", t.id);
      });
    }), (D, te) => {
      const oe = he("Icon");
      return r(), a("div", la, [
        V.value && e.temporary ? (r(), a("div", {
          key: 0,
          class: m(["fixed inset-0", Ae.value]),
          style: ge([we.value]),
          onClick: re
        }, null, 6)) : y("", !0),
        c("nav", {
          ref_key: "navRef",
          ref: s,
          class: m([
            Be.value,
            t.location === "right" ? "border-l" : "border",
            "border-color-2 transform transition-transform duration-200 ease-in-out",
            B.value,
            A.value,
            U.value,
            Q.value,
            e.color,
            E.value,
            !V.value && !e.permanent ? be.value : "translate-x-0"
          ]),
          style: ge([Ee.value, P.value ? { paddingTop: P.value + "px" } : void 0]),
          "aria-hidden": !V.value && !e.permanent,
          onClick: q
        }, [
          c("div", ra, [
            c("div", aa, [
              ce.value ? O(D.$slots, "prepend", { key: 0 }, () => [
                te[1] || (te[1] = c("span", { class: "font-semibold" }, "Menu", -1))
              ], !0) : y("", !0),
              c("div", oa, [
                O(D.$slots, "append", {}, void 0, !0),
                !e.permanent && !e.temporary ? (r(), a("button", sa, [
                  e.location === "left" && !W(De) && p.value && !e.rail ? (r(), _(oe, {
                    key: 0,
                    name: "chevron-right",
                    color: "fill-color-4",
                    size: "20"
                  })) : y("", !0),
                  e.location === "left" && !W(De) && !e.rail && !p.value ? (r(), _(oe, {
                    key: 1,
                    name: "chevron-left",
                    color: "fill-color-4",
                    size: "20"
                  })) : y("", !0),
                  e.location === "right" && W(De) && !e.rail && p.value ? (r(), _(oe, {
                    key: 2,
                    name: "chevron-left",
                    color: "fill-color-4",
                    size: "20"
                  })) : y("", !0),
                  e.location === "right" && W(De) && !e.rail && !p.value ? (r(), _(oe, {
                    key: 3,
                    name: "chevron-right",
                    color: "fill-color-4",
                    size: "20"
                  })) : y("", !0)
                ])) : y("", !0),
                e.temporary ? (r(), a("button", {
                  key: 1,
                  onClick: Y,
                  class: m(["ml-2 rounded p-2"]),
                  "aria-label": "Close drawer"
                }, [
                  G(oe, {
                    name: "x-mark",
                    color: "fill-color-4",
                    class: "hover:fill-color-3",
                    size: "20"
                  })
                ])) : y("", !0)
              ])
            ]),
            c("div", ia, [
              t.items ? (r(), a("div", ua, [
                t.filterable && !(t.rail && p.value) ? (r(), a("div", da, [
                  G(W(bt), {
                    prepend: "magnifying-glass",
                    label: "Search",
                    modelValue: v.value,
                    "onUpdate:modelValue": te[0] || (te[0] = (K) => v.value = K),
                    placeholder: t.searchPlaceholder
                  }, null, 8, ["modelValue", "placeholder"])
                ])) : y("", !0),
                (r(!0), a(ie, null, fe(z.value, (K) => (r(), a("div", {
                  key: K.group,
                  class: m(["py-2", p.value ? "py-1" : ""])
                }, [
                  K.group ? (r(), a("div", {
                    key: 0,
                    class: m(["group-header px-3 pt-3 pb-1 text-lg uppercase flex items-center justify-between", D.groupHeaderStyles, p.value ? "pt-1 pb-0 px-1" : ""]),
                    role: "button",
                    tabindex: t.collapsibleGroups ? 0 : -1,
                    onClick: le((se) => d(K.group), ["prevent"]),
                    onKeydown: [
                      xe(le((se) => d(K.group), ["prevent"]), ["enter"]),
                      xe(le((se) => d(K.group), ["prevent"]), ["space"])
                    ],
                    "aria-expanded": g(K.group)
                  }, [
                    c("span", fa, [
                      t.renderGroupParent ? (r(), _(Ue(t.groupParents && t.groupParents[K.group] && t.groupParents[K.group].href ? "a" : "button"), {
                        key: 0,
                        href: t.groupParents && t.groupParents[K.group] && t.groupParents[K.group].href || void 0,
                        class: "group-parent flex items-center gap-3 px-0 py-0 w-full text-left",
                        onClick: le((se) => f(se, K.group), ["stop"]),
                        onKeydown: (se) => u(se, K.group)
                      }, {
                        default: ne(() => [
                          t.groupParents && t.groupParents[K.group] && t.groupParents[K.group].icon ? (r(), a("span", ga, [
                            G(oe, {
                              name: t.groupParents[K.group].icon,
                              size: "18"
                            }, null, 8, ["name"])
                          ])) : t.groupIcons && t.groupIcons[K.group] ? (r(), a("span", ma, [
                            G(oe, {
                              name: t.groupIcons[K.group],
                              size: "18"
                            }, null, 8, ["name"])
                          ])) : y("", !0),
                          !t.rail || !p.value ? (r(), a("span", {
                            key: 2,
                            class: m(["text-lg uppercase", D.groupHeaderStyles])
                          }, I(t.groupParents && t.groupParents[K.group] && t.groupParents[K.group].label || K.group), 3)) : y("", !0)
                        ]),
                        _: 2
                      }, 1064, ["href", "onClick", "onKeydown"])) : (r(), a(ie, { key: 1 }, [
                        t.groupIcons && t.groupIcons[K.group] ? (r(), a("span", pa, [
                          G(oe, {
                            name: t.groupIcons[K.group],
                            size: "18"
                          }, null, 8, ["name"])
                        ])) : y("", !0),
                        !t.rail || !p.value ? (r(), a("span", {
                          key: 1,
                          class: m(["text-lg uppercase", D.groupHeaderStyles])
                        }, I(K.group), 3)) : y("", !0)
                      ], 64))
                    ]),
                    t.collapsibleGroups && (!t.rail || !p.value) ? (r(), a("button", {
                      key: 0,
                      onClick: le((se) => d(K.group), ["stop", "prevent"]),
                      onKeydown: [
                        xe(le((se) => d(K.group), ["stop", "prevent"]), ["enter"]),
                        xe(le((se) => d(K.group), ["stop", "prevent"]), ["space"])
                      ],
                      class: m(["px-2 py-1 rounded focus:outline-none", D.groupHeaderStyles]),
                      style: { opacity: 0.7 },
                      "aria-expanded": g(K.group)
                    }, [
                      G(oe, {
                        name: "chevron-down",
                        size: "16",
                        class: m({ "rotate-180": g(K.group) })
                      }, null, 8, ["class"])
                    ], 42, ya)) : y("", !0)
                  ], 42, ca)) : y("", !0),
                  Te(c("ul", {
                    class: m(["py-1", p.value ? "py-0" : ""])
                  }, [
                    (r(!0), a(ie, null, fe(K.items, (se) => (r(), _(W(Dt), {
                      key: se.id,
                      id: se.id,
                      href: se.href,
                      draggable: t.draggable && !se.disabled,
                      dragging: String(W(x)) === String(se.id),
                      "is-drag-over": String(W(C)) === String(se.id),
                      "drag-pos": W($),
                      onDragstart: H,
                      onDragover: L,
                      onDragleave: (Ie) => {
                        String(W(C)) === String(se.id) && (wt(C) ? C.value = null : C = null, wt($) ? $.value = null : $ = null);
                      },
                      onDrop: X
                    }, {
                      default: ne(() => [
                        se.icon ? (r(), _(oe, {
                          key: 0,
                          name: se.icon,
                          size: "20",
                          class: "rail-icon mr-2"
                        }, null, 8, ["name"])) : y("", !0),
                        c("span", va, I(se.label), 1)
                      ]),
                      _: 2
                    }, 1032, ["id", "href", "draggable", "dragging", "is-drag-over", "drag-pos", "onDragleave"]))), 128))
                  ], 2), [
                    [He, g(K.group)]
                  ])
                ], 2))), 128))
              ])) : (r(), a("div", ba, [
                O(D.$slots, "default", {}, void 0, !0)
              ]))
            ]),
            c("div", ha, [
              O(D.$slots, "footer", {}, void 0, !0)
            ])
          ])
        ], 14, na)
      ]);
    };
  }
}, wa = /* @__PURE__ */ me(xa, [["__scopeId", "data-v-177419db"]]), ka = ["data-drawer-item-id", "draggable"], Sa = ["href"], Ca = {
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
    }, h = (z) => {
      l("dragleave", { id: t.id, event: z });
    }, v = (z) => {
      const b = z.dataTransfer.getData("text/plain");
      l("drop", { id: t.id, sourceId: b, event: z });
    }, k = (z) => {
      l("click", { id: t.id, event: z });
    };
    return (z, b) => (r(), a("li", {
      "data-drawer-item-id": e.id,
      draggable: e.draggable,
      class: m([
        "nav-drawer-item flex items-center px-3 py-2 rounded-md cursor-pointer transition-colors",
        "hover:bg-color-2",
        e.dragging ? "opacity-50" : "",
        e.isDragOver && e.dragPos === "before" ? "border-t-2 border-color-1" : "",
        e.isDragOver && e.dragPos === "after" ? "border-b-2 border-color-1" : ""
      ]),
      onDragstart: o,
      onDragover: le(s, ["prevent"]),
      onDragleave: h,
      onDrop: le(v, ["prevent"]),
      onClick: k
    }, [
      e.href ? (r(), a("a", {
        key: 0,
        href: e.href,
        class: "flex items-center w-full"
      }, [
        O(z.$slots, "default", {}, void 0, !0)
      ], 8, Sa)) : O(z.$slots, "default", { key: 1 }, void 0, !0)
    ], 42, ka));
  }
}, Dt = /* @__PURE__ */ me(Ca, [["__scopeId", "data-v-464014e1"]]), $a = {
  key: 0,
  class: "flex-shrink-0"
}, za = { class: "flex-1 min-w-0" }, Ba = {
  key: 0,
  class: "font-semibold text-sm mb-1"
}, Ia = {
  key: 3,
  class: "absolute bottom-0 left-0 right-0 h-1 bg-black/20 rounded-b overflow-hidden"
}, Va = {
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
    const h = i(() => {
      const b = {
        default: "bg-color-2 text-ui-text-color border-color",
        success: "bg-green-50 text-success border-green-400",
        error: "bg-red-50 text-error border-red-400",
        warning: "bg-yellow-50 text-warning border-yellow-400",
        info: "bg-blue-50 text-info border-blue-400"
      };
      return b[t.variant] || b.default;
    }), v = i(() => {
      if (t.icon && !["success", "error", "warning", "info"].includes(t.icon))
        return t.icon;
      const b = {
        success: "check-circle",
        error: "x-circle",
        warning: "exclamation-triangle",
        info: "information-circle",
        default: "bell"
      };
      return b[t.variant] || b.default;
    }), k = () => {
      l("update:modelValue", !1), l("close");
    }, z = () => {
      l("action"), t.onAction && t.onAction();
    };
    return ve(() => t.modelValue, (b) => {
      if (b && t.showProgress && t.timeout > 0) {
        o.value = 100;
        const g = 50, d = 100 / t.timeout * g;
        s = setInterval(() => {
          o.value -= d, o.value <= 0 && (clearInterval(s), o.value = 0);
        }, g);
      }
    }, { immediate: !0 }), Ve(() => {
      s && clearInterval(s);
    }), (b, g) => {
      const d = he("Icon");
      return r(), _(Ce, {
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
            class: m([
              "min-w-[300px] max-w-md rounded-lg shadow-lg border",
              "flex items-start gap-3 pointer-events-auto",
              h.value,
              e.multiline ? "flex-col p-4" : "items-center px-4 py-3"
            ]),
            role: "alert"
          }, [
            e.icon || e.variant !== "default" ? (r(), a("div", $a, [
              G(d, {
                name: v.value,
                size: 20,
                color: "text-current"
              }, null, 8, ["name"])
            ])) : y("", !0),
            c("div", za, [
              e.title ? (r(), a("h3", Ba, I(e.title), 1)) : y("", !0),
              c("p", {
                class: m(["text-sm", e.multiline ? "" : "truncate"])
              }, I(e.message), 3)
            ]),
            e.action ? (r(), a("button", {
              key: 1,
              onClick: z,
              class: "flex-shrink-0 px-3 py-1 text-sm font-medium rounded hover:bg-black/10 transition-colors"
            }, I(e.action), 1)) : y("", !0),
            e.closeable ? (r(), a("button", {
              key: 2,
              onClick: k,
              class: "flex-shrink-0 p-1 rounded hover:bg-black/10 transition-colors"
            }, [
              G(d, {
                name: "x-mark",
                size: 16,
                color: "text-current"
              })
            ])) : y("", !0),
            e.showProgress && e.timeout > 0 ? (r(), a("div", Ia, [
              c("div", {
                class: "h-full bg-current transition-all ease-linear",
                style: ge({ width: o.value + "%" })
              }, null, 4)
            ])) : y("", !0)
          ], 2)) : y("", !0)
        ]),
        _: 1
      });
    };
  }
}, Ta = /* @__PURE__ */ me(Va, [["__scopeId", "data-v-5076a311"]]), Ma = {
  key: 0,
  class: "block"
}, La = ["onClick", "onKeydown"], Aa = {
  key: 0,
  class: "font-semibold mb-1"
}, Pa = {
  key: 1,
  class: "text-secondary text-xs mb-2"
}, Da = {
  key: 2,
  class: "text-sm"
}, Oa = ["onClick", "onKeydown"], Ea = {
  key: 0,
  class: "font-semibold mb-1"
}, ja = {
  key: 1,
  class: "text-secondary text-xs mb-2"
}, Na = {
  key: 2,
  class: "text-sm"
}, Ra = {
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
    dotSize: {
      type: String,
      default: "lg"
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
    const { language: t } = pe("i18n", { language: M("en"), t: (u) => u, setLanguage: () => {
    } }), l = e, o = i(() => l.rtl ?? De.value), s = at(), h = i(() => !!s.item), v = i(() => !!s.default), k = i(() => l.dotSize === "sm" ? 10 : l.dotSize === "lg" ? 16 : 12), z = i(() => l.gap ?? 16);
    function b(u) {
      if (l.direction === "horizontal") return "bottom";
      if (l.side === "one")
        return o.value ? "right" : "left";
      const x = (l.alternate ? u % 2 === 0 : !0) ? "left" : "right";
      return o.value ? x === "left" ? "right" : "left" : x;
    }
    function g(u) {
      return l.direction === "horizontal" ? {} : l.side === "one" ? {
        maxWidth: "100%",
        marginLeft: "0",
        marginRight: "0",
        marginInlineStart: z.value + "px",
        marginInlineEnd: "0"
      } : b(u) === "left" ? {
        maxWidth: "50%",
        marginLeft: "0",
        marginRight: "calc(50% + 16px)"
      } : {
        maxWidth: "50%",
        marginRight: "0",
        marginLeft: "calc(50% + 16px)"
      };
    }
    function d(u) {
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
    const f = n;
    return (u, S) => (r(), a("div", {
      class: m(["relative ui-text-color", [
        e.direction === "vertical" ? "py-2" : "py-6 px-2"
      ]])
    }, [
      c("div", {
        class: m([
          "absolute top-0 bottom-0 w-0.5 bg-color-4",
          e.direction === "vertical" && e.side === "both" ? "left-1/2 -translate-x-1/2" : "",
          e.direction === "horizontal" ? "left-0 right-0 h-0.5 w-full" : "h-full",
          e.lineStyle === "dashed" ? "timeline-dashed-line" : ""
        ]),
        style: ge({
          top: e.direction === "horizontal" ? `calc(24px + (${k.value}px / 2))` : "0",
          ...e.direction === "vertical" && e.side === "one" ? o.value ? { right: `${k.value / 2 - 1}px` } : { left: `${k.value / 2 - 1}px` } : {}
        })
      }, null, 6),
      e.direction === "vertical" ? (r(), a("div", Ma, [
        (r(!0), a(ie, null, fe(e.items, (x, C) => (r(), a("div", {
          key: x.id ?? C,
          class: m([
            "relative clear-both",
            e.condensed ? "mb-3" : "mb-6"
          ])
        }, [
          c("div", {
            class: m([
              "absolute rounded-full border border-solid shadow-sm",
              d(x),
              e.side === "one" ? o.value ? "right-0" : "left-0" : "left-1/2 -translate-x-1/2"
            ]),
            style: ge({
              width: k.value + "px",
              height: k.value + "px",
              borderColor: "var(--color-1)",
              top: "0.5rem"
            })
          }, null, 6),
          c("div", {
            class: m([
              "border border-color-2 rounded-md py-3 px-4 transition-all",
              "align-" + e.align,
              e.clickable ? "cursor-pointer hover:shadow-md" : "",
              e.elevation === 0 ? "shadow-none" : e.elevation === 1 ? "shadow-sm" : e.elevation === 2 ? "shadow-md" : "shadow-lg"
            ]),
            style: ge({
              background: "var(--color-2)",
              ...g(C)
            }),
            role: "group",
            tabindex: "0",
            onClick: ($) => f("item-click", { item: x, index: C }),
            onKeydown: [
              xe(le(($) => f("item-click", { item: x, index: C }), ["prevent"]), ["enter"]),
              xe(le(($) => f("item-click", { item: x, index: C }), ["prevent"]), ["space"])
            ]
          }, [
            h.value ? O(u.$slots, "item", {
              key: 0,
              item: x,
              index: C
            }, void 0, !0) : v.value ? O(u.$slots, "default", {
              key: 1,
              item: x,
              index: C
            }, void 0, !0) : (r(), a(ie, { key: 2 }, [
              x.title ? (r(), a("div", Aa, I(x.title), 1)) : y("", !0),
              x.time ? (r(), a("div", Pa, I(x.time), 1)) : y("", !0),
              x.content ? (r(), a("div", Da, I(x.content), 1)) : y("", !0)
            ], 64))
          ], 46, La)
        ], 2))), 128))
      ])) : (r(), a("div", {
        key: 1,
        class: m(["flex gap-6 items-start justify-between relative", [e.equalizeCards ? "items-stretch" : ""]])
      }, [
        (r(!0), a(ie, null, fe(e.items, (x, C) => (r(), a("div", {
          key: x.id ?? C,
          class: "relative flex flex-col flex-1 pt-6"
        }, [
          c("div", {
            class: m([
              "absolute rounded-full border border-solid shadow-sm left-1/2 -translate-x-1/2 top-0",
              d(x)
            ]),
            style: ge({
              width: k.value + "px",
              height: k.value + "px",
              borderColor: "var(--color-1)"
            })
          }, null, 6),
          c("div", {
            class: m([
              "border border-solid border-color rounded-md py-3 px-4 mt-4 transition-all",
              "align-" + e.align,
              e.elevation === 0 ? "shadow-none" : e.elevation === 1 ? "shadow-sm" : e.elevation === 2 ? "shadow-md" : "shadow-lg",
              e.equalizeCards ? "flex-1" : ""
            ]),
            style: { background: "var(--color-2)" },
            role: "group",
            tabindex: "0",
            onClick: ($) => f("item-click", { item: x, index: C }),
            onKeydown: [
              xe(le(($) => f("item-click", { item: x, index: C }), ["prevent"]), ["enter"]),
              xe(le(($) => f("item-click", { item: x, index: C }), ["prevent"]), ["space"])
            ]
          }, [
            h.value ? O(u.$slots, "item", {
              key: 0,
              item: x,
              index: C
            }, void 0, !0) : v.value ? O(u.$slots, "default", {
              key: 1,
              item: x,
              index: C
            }, void 0, !0) : (r(), a(ie, { key: 2 }, [
              x.title ? (r(), a("div", Ea, I(x.title), 1)) : y("", !0),
              x.time ? (r(), a("div", ja, I(x.time), 1)) : y("", !0),
              x.content ? (r(), a("div", Na, I(x.content), 1)) : y("", !0)
            ], 64))
          ], 42, Oa)
        ]))), 128))
      ], 2))
    ], 2));
  }
}, Ha = /* @__PURE__ */ me(Ra, [["__scopeId", "data-v-0987c29e"]]), Ua = { class: "v-timeline-item" }, Fa = { class: "v-timeline-item__opposite py-2 px-4" }, qa = {
  key: 0,
  class: "v-timeline-item__icon"
}, Wa = { class: "v-timeline-item__content py-2 px-4 rounded-md" }, Ka = {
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
    const n = pe("timeline", null);
    return i(() => ({
      "v-timeline-item": !0,
      "v-timeline-item--alternate": n?.align === "alternate"
    })), (t, l) => (r(), a("div", Ua, [
      c("div", Fa, [
        O(t.$slots, "opposite", {}, void 0, !0)
      ]),
      e.hideDot ? y("", !0) : (r(), a("div", {
        key: 0,
        class: "v-timeline-item__dot rounded-full mt-3",
        style: ge({ background: e.color })
      }, [
        O(t.$slots, "icon", {}, () => [
          e.icon ? (r(), a("span", qa, I(e.icon), 1)) : y("", !0)
        ], !0)
      ], 4)),
      c("div", Wa, [
        O(t.$slots, "default", {}, void 0, !0)
      ])
    ]));
  }
}, Ga = /* @__PURE__ */ me(Ka, [["__scopeId", "data-v-6b3c0fc8"]]), Ya = ["id", "dir"], Xa = ["aria-orientation", "aria-label"], Ja = ["id", "aria-selected", "aria-controls", "tabindex", "disabled", "onClick", "onKeydown"], Qa = ["aria-label", "onClick"], Za = {
  key: 0,
  class: "absolute top-1/2 -translate-y-1/2 right-0 flex items-center gap-1 bg-gradient-to-l from-color-1 via-color-1 to-transparent pl-6 pr-1"
}, _a = ["id", "aria-labelledby"], eo = {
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
    )), s = M(`tabs-${Math.random().toString(36).substr(2, 9)}`), h = M(t.modelValue), v = M(null), k = M(!1), z = M(!1), b = i(() => De.value), g = i(() => t.scrollable), d = i(() => g.value ? t.vertical ? "overflow-y-auto" : "overflow-x-auto" : "overflow-visible"), f = ["default", "pills"], u = i(() => ({ left: "self-start", center: "self-center", right: "self-end" })[t.align] || "self-start"), S = i(() => ({ left: "justify-start", center: "justify-center", right: "justify-end" })[t.align] || "justify-start"), x = i(() => t.vertical || t.fullWidth ? "" : f.includes(t.variant) ? u.value : S.value), C = i(() => {
      const w = [];
      return t.variant === "default" ? t.vertical ? w.push("inline-flex flex-col h-auto items-stretch rounded-lg bg-color-2 p-1 ui-text-secondary") : w.push("inline-flex h-10 items-center rounded-lg bg-color-2 p-1 ui-text-secondary") : t.variant === "outline" ? t.vertical ? w.push("flex flex-col space-y-1 border-r border-color-3 pr-4") : w.push("flex border-b border-color-3") : t.variant === "pills" ? (w.push("flex gap-2"), t.vertical && w.push("flex-col")) : t.variant === "underline" && (t.vertical ? w.push("flex flex-col space-y-1 border-r-2 border-color-3 pr-4") : w.push("flex border-b-2 border-color-3")), t.fullWidth && !t.vertical && w.push("w-full"), x.value && w.push(x.value), w.join(" ");
    }), $ = i(() => t.variant === "default" ? t.fullWidth ? "w-full" : "" : t.variant === "outline" || t.variant === "underline" ? t.vertical ? "" : t.fullWidth ? "w-full" : "inline-flex" : ""), F = i(() => g.value && t.contentHeight ? "flex-1 min-w-0 min-h-0 overflow-auto" : "flex-1 min-w-0"), H = i(() => {
      const w = {
        sm: "text-xs px-2.5 py-1.5",
        default: "text-sm px-3 py-2",
        lg: "text-base px-4 py-2.5"
      };
      return w[t.size] || w.default;
    }), L = i(() => {
      const w = {
        sm: "h-3.5 w-3.5",
        default: "h-4 w-4",
        lg: "h-5 w-5"
      };
      return w[t.size] || w.default;
    }), X = i(() => {
      const w = {
        sm: "h-4 min-w-4 px-1 text-[10px]",
        default: "h-5 min-w-5 px-1.5 text-xs",
        lg: "h-6 min-w-6 px-2 text-xs"
      };
      return w[t.size] || w.default;
    }), Z = (w) => {
      const p = h.value === w, E = o.value[w]?.disabled || t.disabled;
      let B = "font-medium ";
      return t.fullWidth && !t.vertical && (B += "flex-1 "), t.vertical && (B += "w-full justify-start "), t.variant === "default" ? (B += "rounded-md ", p ? B += "bg-color-1 ui-text-color shadow-sm " : E || (B += "hover:bg-color-3 hover:ui-text-color ")) : t.variant === "outline" ? t.vertical ? (B += "rounded-md border border-transparent ", p ? B += "border-color-3 bg-color-1 ui-text-color shadow-sm " : E || (B += "ui-text-secondary hover:ui-text-color hover:bg-color-2 ")) : (B += "border-b-2 -mb-[2px] rounded-none ", p ? B += "border-primary ui-text-color " : E || (B += "border-transparent ui-text-secondary hover:ui-text-color hover:border-color-4 ")) : t.variant === "pills" ? (B += "rounded-full ", p ? B += "bg-primary text-white shadow-sm " : E || (B += "ui-text-secondary hover:ui-text-color hover:bg-color-2 ")) : t.variant === "underline" && (t.vertical ? (B += "border-r-2 -mr-[2px] rounded-none pr-4 ", p ? B += "border-primary ui-text-color " : E || (B += "border-transparent ui-text-secondary hover:ui-text-color hover:border-color-4 ")) : (B += "border-b-2 -mb-[2px] rounded-none ", p ? B += "border-primary ui-text-color " : E || (B += "border-transparent ui-text-secondary hover:ui-text-color "))), B;
    }, V = (w) => {
      const p = String(w?.badgeVariant || "").toLowerCase();
      return p.includes("error") || p.includes("danger") || p.includes("red") ? "bg-red-500 text-white" : p.includes("success") || p.includes("green") ? "bg-green-500 text-white" : p.includes("warning") || p.includes("yellow") ? "bg-yellow-500 text-white" : p.includes("info") || p.includes("blue") ? "bg-blue-500 text-white" : p.includes("secondary") ? "bg-color-3 ui-text-color" : "bg-primary text-white";
    }, Y = i(() => {
      const w = {
        sm: "mt-3",
        default: "mt-4",
        lg: "mt-6"
      };
      return t.vertical ? "pl-0" : w[t.size] || w.default;
    }), re = (w) => {
      o.value[w]?.disabled || t.disabled || (h.value = w, l("update:modelValue", w), l("change", w), g.value && Oe(() => {
        const A = document.getElementById(`tab-${s.value}-${w}`), E = v.value;
        if (A && E) {
          const B = A.offsetLeft, U = B + A.offsetWidth, Q = E.scrollLeft, ce = Q + E.clientWidth;
          B < Q ? E.scrollTo({ left: B - 8, behavior: "smooth" }) : U > ce && E.scrollTo({ left: U - E.clientWidth + 8, behavior: "smooth" });
        }
      }));
    }, j = (w) => {
      l("close", w);
    }, N = (w, p) => {
      l("keydown", w, p);
      const A = o.value.length;
      let E = p;
      const B = (U, Q) => {
        let ce = U;
        for (let be = 0; be < A; be++)
          if (ce = (ce + Q + A) % A, !o.value[ce]?.disabled)
            return ce;
        return U;
      };
      switch (w.key) {
        case "ArrowDown":
          t.vertical && (w.preventDefault(), E = B(p, 1));
          break;
        case "ArrowUp":
          t.vertical && (w.preventDefault(), E = B(p, -1));
          break;
        case "ArrowRight":
          t.vertical || (w.preventDefault(), E = B(p, b.value ? -1 : 1));
          break;
        case "ArrowLeft":
          t.vertical || (w.preventDefault(), E = B(p, b.value ? 1 : -1));
          break;
        case "Home":
          w.preventDefault(), E = B(-1, 1);
          break;
        case "End":
          w.preventDefault(), E = B(A, -1);
          break;
      }
      E !== p && (re(E), document.getElementById(`tab-${s.value}-${E}`)?.focus());
    }, ee = (w) => {
      if (!v.value || !g.value) return;
      const p = Math.max(200, v.value.clientWidth * 0.5);
      v.value.scrollBy({ left: w * p, behavior: "smooth" });
    }, T = () => {
      if (!v.value || !g.value) {
        k.value = !1, z.value = !1;
        return;
      }
      const { scrollLeft: w, scrollWidth: p, clientWidth: A } = v.value;
      k.value = w > 0, z.value = w < p - A - 10;
    };
    ve(
      () => t.modelValue,
      (w) => {
        h.value = w;
      }
    );
    let R = null;
    const ae = () => {
      !v.value || !g.value || (Oe(T), v.value.addEventListener("scroll", T), typeof ResizeObserver < "u" && (R = new ResizeObserver(T), R.observe(v.value)));
    }, q = () => {
      v.value && v.value.removeEventListener("scroll", T), R && (R.disconnect(), R = null);
    };
    return ve(g, (w) => {
      q(), w && ae();
    }), Me(() => {
      g.value && ae();
    }), Ve(() => {
      q();
    }), (w, p) => (r(), a("div", {
      id: s.value,
      dir: b.value ? "rtl" : "ltr",
      class: m([
        e.vertical ? "flex flex-row gap-6" : "flex flex-col",
        e.scrollable && e.contentHeight ? e.contentHeight : "",
        e.scrollable ? "" : "h-auto"
      ])
    }, [
      c("div", {
        ref_key: "scrollContainer",
        ref: v,
        role: "tablist",
        "aria-orientation": e.vertical ? "vertical" : "horizontal",
        "aria-label": e.ariaLabel,
        class: m([
          "relative flex-shrink-0",
          d.value,
          C.value
        ])
      }, [
        c("div", {
          class: m([
            "flex",
            e.vertical ? "flex-col space-y-1" : e.scrollable ? "flex-row whitespace-nowrap" : "flex-row flex-wrap",
            $.value
          ])
        }, [
          (r(!0), a(ie, null, fe(o.value, (A, E) => (r(), a("button", {
            id: `tab-${s.value}-${E}`,
            key: E,
            role: "tab",
            type: "button",
            "aria-selected": h.value === E,
            "aria-controls": `panel-${s.value}-${E}`,
            tabindex: h.value === E ? 0 : -1,
            disabled: A.disabled || e.disabled,
            class: m([
              "relative inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
              "disabled:pointer-events-none disabled:opacity-50",
              H.value,
              Z(E)
            ]),
            onClick: (B) => re(E),
            onKeydown: (B) => N(B, E)
          }, [
            A.icon ? (r(), _(Ue(A.icon), {
              key: 0,
              class: m(L.value)
            }, null, 8, ["class"])) : y("", !0),
            c("span", null, I(A.label), 1),
            A.badge ? (r(), a("span", {
              key: 1,
              class: m([
                "inline-flex items-center justify-center rounded-full text-xs font-medium",
                X.value,
                V(A)
              ])
            }, I(A.badge), 3)) : y("", !0),
            e.closable && !A.disabled ? (r(), a("button", {
              key: 2,
              type: "button",
              "aria-label": `Close ${A.label}`,
              class: "ml-1 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
              onClick: le((B) => j(E), ["stop"])
            }, [...p[2] || (p[2] = [
              c("svg", {
                class: "h-3.5 w-3.5",
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [
                c("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "2",
                  d: "M6 18L18 6M6 6l12 12"
                })
              ], -1)
            ])], 8, Qa)) : y("", !0)
          ], 42, Ja))), 128))
        ], 2),
        !e.vertical && e.scrollable && e.showScrollButtons && (k.value || z.value) ? (r(), a("div", Za, [
          k.value ? (r(), a("button", {
            key: 0,
            type: "button",
            class: "inline-flex items-center justify-center rounded-md h-7 w-7 ui-text-secondary hover:ui-text-primary hover:bg-color-3 transition-colors",
            onClick: p[0] || (p[0] = (A) => ee(-1))
          }, [...p[3] || (p[3] = [
            c("svg", {
              class: "h-4 w-4",
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24"
            }, [
              c("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "2",
                d: "M15 19l-7-7 7-7"
              })
            ], -1)
          ])])) : y("", !0),
          z.value ? (r(), a("button", {
            key: 1,
            type: "button",
            class: "inline-flex items-center justify-center rounded-md h-7 w-7 ui-text-secondary hover:ui-text-primary hover:bg-color-3 transition-colors",
            onClick: p[1] || (p[1] = (A) => ee(1))
          }, [...p[4] || (p[4] = [
            c("svg", {
              class: "h-4 w-4",
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24"
            }, [
              c("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "2",
                d: "M9 5l7 7-7 7"
              })
            ], -1)
          ])])) : y("", !0)
        ])) : y("", !0)
      ], 10, Xa),
      c("div", {
        class: m(F.value)
      }, [
        (r(!0), a(ie, null, fe(o.value, (A, E) => (r(), a(ie, { key: E }, [
          !e.lazy || h.value === E ? Te((r(), a("div", {
            key: 0,
            id: `panel-${s.value}-${E}`,
            role: "tabpanel",
            "aria-labelledby": `tab-${s.value}-${E}`,
            tabindex: 0,
            class: m(["focus-visible:outline-none", Y.value])
          }, [
            O(w.$slots, `content-${E}`, { tab: A }, () => [
              ye(I(A.content), 1)
            ])
          ], 10, _a)), [
            [He, h.value === E]
          ]) : y("", !0)
        ], 64))), 128))
      ], 2)
    ], 10, Ya));
  }
}, to = ["title"], lo = {
  key: 0,
  class: "w-5 h-5 transition-transform duration-300 ease-in-out hover:rotate-15",
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, no = {
  key: 1,
  class: "w-5 h-5 transition-transform duration-300 ease-in-out hover:rotate-15",
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, ro = { class: "sr-only" }, ao = /* @__PURE__ */ Le({
  __name: "ThemeToggle",
  setup(e) {
    const n = M(!1);
    Me(() => {
      const o = localStorage.getItem("theme");
      o ? n.value = o === "dark" : n.value = window.matchMedia("(prefers-color-scheme: dark)").matches, t();
    }), ve(n, () => {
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
      n.value ? (r(), a("svg", lo, [...s[0] || (s[0] = [
        Ut('<circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2" data-v-8069750e></circle><path d="m12 2 0 2" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path><path d="m12 20 0 2" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path><path d="m4.93 4.93 1.41 1.41" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path><path d="m17.66 17.66 1.41 1.41" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path><path d="m2 12 2 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path><path d="m20 12 2 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path><path d="m6.34 17.66-1.41 1.41" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path><path d="m19.07 4.93-1.41 1.41" stroke="currentColor" stroke-width="2" stroke-linecap="round" data-v-8069750e></path>', 9)
      ])])) : (r(), a("svg", no, [...s[1] || (s[1] = [
        c("path", {
          d: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z",
          stroke: "currentColor",
          "stroke-width": "2",
          fill: "currentColor"
        }, null, -1)
      ])])),
      c("span", ro, I(n.value ? "Switch to light mode" : "Switch to dark mode"), 1)
    ], 8, to));
  }
}), oo = /* @__PURE__ */ me(ao, [["__scopeId", "data-v-8069750e"]]), so = {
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
      class: m(["flex items-center justify-between gap-4", e.bg, e.border, W(ze)[e.rounded], e.padding, e.margin, e.width, e.height, e.elevation])
    }, [
      O(n.$slots, "title", {}, () => [
        e.title ? (r(), a("h1", {
          key: 0,
          class: m([n.textClass ?? "text-2xl font-semibold md:text-nowrap md:whitespace-nowrap"])
        }, I(e.title), 3)) : y("", !0)
      ]),
      O(n.$slots, "default")
    ], 2));
  }
}, io = { class: "relative w-full overflow-auto rounded-lg border border-color-3" }, uo = /* @__PURE__ */ Le({
  inheritAttrs: !1,
  __name: "Table",
  props: {
    class: {}
  },
  setup(e) {
    return (n, t) => (r(), a("div", io, [
      c("table", ke({ class: "w-full caption-bottom text-sm" }, n.$attrs), [
        O(n.$slots, "default")
      ], 16)
    ]));
  }
}), co = /* @__PURE__ */ Le({
  inheritAttrs: !1,
  __name: "TableHead",
  setup(e) {
    return (n, t) => (r(), a("thead", ke({ class: "bg-color-1 [&_tr]:border-b [&_tr]:border-color-3" }, n.$attrs), [
      O(n.$slots, "default")
    ], 16));
  }
}), fo = /* @__PURE__ */ Le({
  inheritAttrs: !1,
  __name: "TableBody",
  setup(e) {
    return (n, t) => (r(), a("tbody", ke({ class: "[&_tr:last-child]:border-0 divide-y divide-color-3" }, n.$attrs), [
      O(n.$slots, "default")
    ], 16));
  }
}), go = ["data-state"], mo = /* @__PURE__ */ Le({
  inheritAttrs: !1,
  __name: "TableRow",
  props: {
    selected: { type: Boolean }
  },
  setup(e) {
    return (n, t) => (r(), a("tr", ke({
      class: ["border-b border-color-3 transition-colors", [
        e.selected ? "bg-color-2" : "hover:bg-color-1/60"
      ]],
      "data-state": e.selected ? "selected" : void 0
    }, n.$attrs), [
      O(n.$slots, "default")
    ], 16, go));
  }
}), po = { class: "inline-flex items-center gap-1" }, yo = {
  key: 0,
  class: "ml-1 flex flex-col opacity-40 group-hover:opacity-100 transition-opacity"
}, vo = {
  key: 0,
  class: "w-3 h-3 opacity-100 text-primary",
  fill: "currentColor",
  viewBox: "0 0 20 20"
}, bo = {
  key: 1,
  class: "w-3 h-3 opacity-100 text-primary",
  fill: "currentColor",
  viewBox: "0 0 20 20"
}, ho = {
  key: 2,
  class: "w-3 h-3",
  fill: "currentColor",
  viewBox: "0 0 20 20"
}, xo = /* @__PURE__ */ Le({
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
    return (s, h) => (r(), a("th", ke({
      class: ["h-11 px-4 align-middle text-xs font-semibold uppercase tracking-wider ui-text-secondary whitespace-nowrap", [
        o.value,
        e.sortable ? "cursor-pointer select-none hover:text-foreground group" : ""
      ]]
    }, s.$attrs, {
      onClick: h[0] || (h[0] = (v) => e.sortable ? l("sort") : void 0)
    }), [
      c("div", po, [
        O(s.$slots, "default"),
        e.sortable ? (r(), a("span", yo, [
          e.sortDirection === "asc" ? (r(), a("svg", vo, [...h[1] || (h[1] = [
            c("path", {
              "fill-rule": "evenodd",
              d: "M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z",
              "clip-rule": "evenodd"
            }, null, -1)
          ])])) : e.sortDirection === "desc" ? (r(), a("svg", bo, [...h[2] || (h[2] = [
            c("path", {
              "fill-rule": "evenodd",
              d: "M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z",
              "clip-rule": "evenodd"
            }, null, -1)
          ])])) : (r(), a("svg", ho, [...h[3] || (h[3] = [
            c("path", { d: "M5 10a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z" }, null, -1),
            c("path", {
              "fill-rule": "evenodd",
              d: "M10 3a1 1 0 01.707.293l3 3a1 1 0 01-1.414 1.414L10 5.414 7.707 7.707a1 1 0 01-1.414-1.414l3-3A1 1 0 0110 3zm-3.707 9.293a1 1 0 011.414 0L10 14.586l2.293-2.293a1 1 0 011.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z",
              "clip-rule": "evenodd"
            }, null, -1)
          ])]))
        ])) : y("", !0)
      ])
    ], 16));
  }
}), wo = /* @__PURE__ */ Le({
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
    return (l, o) => (r(), a("td", ke({
      class: ["px-4 py-3 align-middle", [
        t.value,
        e.muted ? "ui-text-secondary text-xs" : "",
        e.mono ? "font-mono text-xs" : ""
      ]]
    }, l.$attrs), [
      O(l.$slots, "default")
    ], 16));
  }
}), ko = ["colspan"], So = { class: "flex flex-col items-center gap-2 ui-text-secondary" }, Co = {
  key: 0,
  class: "w-8 h-8 opacity-40",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": "1.5",
  viewBox: "0 0 24 24"
}, $o = { class: "text-sm" }, zo = /* @__PURE__ */ Le({
  __name: "TableEmpty",
  props: {
    colspan: {},
    message: {},
    icon: {}
  },
  setup(e) {
    return (n, t) => (r(), a("tr", null, [
      c("td", {
        colspan: e.colspan ?? 99,
        class: "px-4 py-12 text-center"
      }, [
        c("div", So, [
          n.$slots.icon ? y("", !0) : (r(), a("svg", Co, [...t[0] || (t[0] = [
            c("path", {
              "stroke-linecap": "round",
              "stroke-linejoin": "round",
              d: "M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 01-1.125-1.125M3.375 19.5h7.5c.621 0 1.125-.504 1.125-1.125m-9.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-7.5A1.125 1.125 0 0112 18.375m9.75-12.75c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125m19.5 0v1.5c0 .621-.504 1.125-1.125 1.125M2.25 5.625v1.5c0 .621.504 1.125 1.125 1.125m0 0h17.25m-17.25 0h7.5c.621 0 1.125.504 1.125 1.125M3.375 8.25c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m17.25-3.75h-7.5c-.621 0-1.125.504-1.125 1.125m8.625-1.125c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-1.5-3.75c-.621 0-1.125.504-1.125 1.125"
            }, null, -1)
          ])])),
          O(n.$slots, "icon"),
          c("span", $o, I(e.message ?? "No results found."), 1),
          O(n.$slots, "default")
        ])
      ], 8, ko)
    ]));
  }
}), Bo = /* @__PURE__ */ Le({
  __name: "TableSkeleton",
  props: {
    cols: {},
    rows: {}
  },
  setup(e) {
    return (n, t) => (r(!0), a(ie, null, fe(e.rows ?? 5, (l) => (r(), a("tr", {
      key: l,
      class: "border-b border-color-3 animate-pulse"
    }, [
      (r(!0), a(ie, null, fe(e.cols ?? 4, (o) => (r(), a("td", {
        key: o,
        class: "px-4 py-3"
      }, [
        c("div", {
          class: "h-4 rounded bg-color-2",
          style: ge({ width: `${55 + Math.floor((l * 7 + o * 3) % 5 * 10)}%` })
        }, null, 4)
      ]))), 128))
    ]))), 128));
  }
}), Io = ["dir"], Vo = {
  key: 0,
  class: "text-red-500"
}, To = { class: "flex items-center w-full gap-2 min-w-0" }, Mo = {
  key: 0,
  class: "flex-shrink-0"
}, Lo = { class: "flex-1 w-full min-w-0" }, Ao = { class: "flex items-center gap-2 flex-shrink-0" }, Po = {
  key: 1,
  class: ""
}, Re = {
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
    size: { type: String, default: () => Se("Base", "size") },
    id: { type: String, default: "" },
    width: { type: String, default: "w-full" },
    border: { type: String, default: "border-color-2" },
    textColor: { type: String, default: "ui-text-secondary " },
    margin: { type: String, default: "" },
    bg: { type: String, default: "bg-color-1" },
    hover: { type: String, default: "hover:border-color-3" },
    focus: { type: String, default: "focus:border-color-4" },
    rounded: { type: String, default: () => Se("Base", "rounded") },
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
    const { language: t } = pe("i18n", { language: M("en"), t: (w) => w, setLanguage: () => {
    } }), l = at(), o = n, s = e, h = pe("formContext", null), k = Ft()?.uid, z = M(!1), b = M(!1), g = M([]), d = M(!1), f = i(() => s.focused !== void 0 ? s.focused : z.value), u = i(() => {
      if (s.error === !0 || s.errorMessages && Array.isArray(s.errorMessages) && s.errorMessages.length > 0) return !0;
      if (s.errorMessage && s.errorMessage !== "") {
        if (Array.isArray(s.errorMessage))
          return s.errorMessage.length > 0;
        if (typeof s.errorMessage == "string")
          return s.errorMessage.trim() !== "";
      }
      return !!(d.value && g.value && g.value.length > 0);
    }), S = i(() => s.required ? !0 : Array.isArray(s.rules) && s.rules.includes(gt.required)), x = i(() => s.modelValue === null || s.modelValue === void 0 || s.modelValue === "" ? !1 : Array.isArray(s.modelValue) ? s.modelValue.length > 0 : (typeof s.modelValue == "boolean", !0)), C = i(() => {
      const w = [];
      return s.errorMessages && Array.isArray(s.errorMessages) && s.errorMessages.length > 0 && w.push(...s.errorMessages), s.errorMessage && (Array.isArray(s.errorMessage) && s.errorMessage.length > 0 ? w.push(...s.errorMessage) : typeof s.errorMessage == "string" && s.errorMessage.trim() !== "" && w.push(s.errorMessage)), d.value && g.value && g.value.length > 0 && w.push(...g.value), w;
    });
    function $() {
      if (g.value = [], !s.rules || s.rules.length === 0) return !0;
      for (const w of s.rules) {
        const p = w(s.modelValue);
        p !== !0 && g.value.push(p);
      }
      return g.value.length === 0;
    }
    const F = i(() => {
      let w = "";
      return s.dir == "rtl" || s.lang == "dv" ? w = "rtl" : s.dir == "ltr" || s.lang == "en" ? w = "ltr" : w = "", w;
    }), H = i(() => {
      let w = "";
      return s.lang != "" ? w = s.lang : s.dir == "rtl" ? w = "dv" : s.dir == "ltr" ? w = "en" : w = t.value, w === "dv" ? "dv" : "en";
    }), L = i(() => H.value == "dv" ? "faruma" : ""), X = i(() => {
      let w = Je(s.label, H.value, "");
      return typeof w == "object" && w !== null && "label" in w ? w : null;
    }), Z = i(() => {
      const w = {
        disabled: s.disabled,
        readonly: s.readonly,
        value: s.modelValue,
        required: S.value,
        "aria-invalid": u.value,
        dir: F.value
      };
      return s.id && (w.id = s.id), w;
    }), V = {
      input: (w) => R(w.target ? w.target.value : w),
      focus: ee,
      blur: T,
      change: (w) => o("change", w.target ? w.target.value : w)
    }, Y = i(() => f.value || x.value || s.isOpen ? "-top-[1px]" : "top-[48%]"), re = i(() => {
      let w = "", p = "";
      return s.size === "xs" ? (p = "text-xs", w = s.prepend || l.prepend ? "inset-4" : "inset-3") : s.size === "sm" ? (p = "text-sm", w = s.prepend || l.prepend ? "inset-8" : "inset-3") : s.size === "md" ? (p = "text-md", w = s.prepend || l.prepend ? "inset-10" : "inset-3") : s.size === "lg" ? (p = "text-lg", w = s.prepend || l.prepend ? "inset-12" : "inset-3") : s.size === "xl" ? (p = "text-lg", w = s.prepend || l.prepend ? "inset-14" : "inset-3") : (p = "text-sm", w = s.prepend || l.prepend ? "inset-8" : "inset-3"), (f.value || x.value || s.isOpen) && (H.value === "dv" ? w = "right-8" : w = "left-8", p = "text-xs"), w + " " + p;
    }), j = i(() => {
      const w = ["absolute flex gap-1 px-2 items-center transition-all pointer-events-none h-[1px]", re.value, Y.value];
      return f.value || x.value || s.isOpen ? w.push("bg-inherit") : w.push("bg-transparent"), u.value ? w.push("text-error") : f.value ? w.push("border-input-focus-border") : w.push("text-input-text"), w;
    }), N = i(() => {
      if (s.hideDetails) return [];
      if (u.value) return C.value;
      if (s.messages) {
        if (Array.isArray(s.messages))
          return s.messages.filter((w) => w && w.trim && w.trim() !== "");
        if (typeof s.messages == "string" && s.messages.trim() !== "")
          return [s.messages];
      }
      return s.hint && s.hint.trim() !== "" && (s.persistentHint || f.value) ? [s.hint] : [];
    });
    function ee(w) {
      z.value = !0, o("focus", w);
    }
    function T(w) {
      if (z.value = !1, d.value = !0, h?.validateOn?.value) {
        const p = h.validateOn.value;
        if (p === "blur" || Array.isArray(p) && p.includes("blur")) {
          const E = $();
          h.validate && h.validate(k, E, g.value);
        }
      } else
        $();
      o("blur", w);
    }
    function R(w) {
      o("update:modelValue", w);
    }
    function ae() {
      g.value = [], b.value = !1, d.value = !1;
    }
    const q = () => {
      const w = s.multiple ? [] : "";
      o("update:modelValue", w), o("change", w), o("click:clear");
    };
    return Me(() => {
      h && h.register(k, {
        validate: () => {
          const w = $(), p = w ? [] : g.value;
          return h.validate && h.validate(k, w, p), w;
        },
        reset: () => {
          o("update:modelValue", s.multiple ? [] : ""), ae();
        },
        resetValidation: () => {
          g.value = [], b.value = !1;
        }
      });
    }), ve(
      () => s.isOpen,
      (w, p) => {
        if (p === !0 && w === !1) {
          d.value = !0;
          const A = $();
          h?.validate && h.validate(k, A, g.value);
        }
      }
    ), Ve(() => {
      h && h.unregister(k);
    }), (w, p) => {
      const A = he("Icon");
      return r(), a("div", {
        dir: F.value !== "" ? F.value : "",
        class: m([L.value, e.margin, e.width, "group/select overflow-visible "])
      }, [
        c("div", {
          class: m([
            "relative border focus:outline-none transition cursor-pointer flex items-center justify-between gap-2 ",
            e.width,
            s.height || W(Jt)[e.size],
            W(vt)[e.size],
            u.value ? "border-red-500" : ` ${e.border}`,
            e.disabled ? "bg-color-2 cursor-not-allowed" : `${e.bg} ${e.hover} ${e.focus}`,
            e.isOpen && !u.value ? "border-color-4" : "",
            !e.isOpen && !u.value ? "border-color-2" : "",
            e.rounded ? W(ze)[e.rounded] : "",
            e.textColor
          ])
        }, [
          e.label ? (r(), a("div", {
            key: 0,
            class: m(j.value),
            "aria-hidden": "true"
          }, [
            ye(I(X.value ? X.value.label : e.label) + " ", 1),
            S.value ? (r(), a("span", Vo, "*")) : y("", !0)
          ], 2)) : y("", !0),
          c("div", To, [
            w.$slots.prepend || e.prepend ? (r(), a("div", Mo, [
              O(w.$slots, "prepend", {}, () => [
                G(A, {
                  size: W(je)[e.size],
                  name: e.prepend,
                  type: e.iconType == "outline" ? "outline" : "solid",
                  color: e.iconColor
                }, null, 8, ["size", "name", "type", "color"])
              ])
            ])) : y("", !0),
            c("div", Lo, [
              O(w.$slots, "control", {
                attrs: Z.value,
                events: V
              })
            ])
          ]),
          c("div", Ao, [
            e.clearable && x.value && !e.disabled ? (r(), a("button", {
              key: 0,
              class: "hover:text-input-focus-border text-input-text flex items-center invisible group-hover/select:visible transition-all cursor-pointer",
              title: "Clear selection",
              type: "button",
              onClick: le(q, ["stop"])
            }, [...p[0] || (p[0] = [
              c("svg", {
                xmlns: "http://www.w3.org/2000/svg",
                fill: "none",
                viewBox: "0 0 24 24",
                "stroke-width": "1.5",
                stroke: "currentColor",
                class: "size-4"
              }, [
                c("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  d: "M6 18 18 6M6 6l12 12"
                })
              ], -1)
            ])])) : y("", !0),
            w.$slots.append || e.append ? (r(), a("div", Po, [
              O(w.$slots, "append", {}, () => [
                G(A, {
                  size: W(je)[e.size],
                  name: e.append,
                  type: e.iconType == "outline" ? "outline" : "solid",
                  color: e.iconColor
                }, null, 8, ["size", "name", "type", "color"])
              ])
            ])) : y("", !0)
          ])
        ], 2),
        N.value.length ? (r(), a("div", {
          key: 0,
          class: m(["mt-1 text-xs", H.value === "dv" ? "text-right" : "text-left", "ui-text-secondary"])
        }, [
          (r(!0), a(ie, null, fe(N.value, (E, B) => (r(), a("div", {
            key: B,
            class: m(u.value ? "text-red-500" : "")
          }, I(W(Je)(E, H.value, "")), 3))), 128))
        ], 2)) : y("", !0)
      ], 10, Io);
    };
  }
}, Do = {
  key: 0,
  class: "flex flex-col"
}, Oo = {
  key: 0,
  class: "text-red-500 ml-0.5"
}, Eo = {
  key: 0,
  class: "mt-1 text-sm text-red-500"
}, jo = {
  key: 1,
  class: "mt-1 text-sm ui-text-secondary"
}, No = {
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
      let f;
      if (Array.isArray(t.modelValue)) {
        f = [...t.modelValue];
        const u = f.indexOf(t.value);
        u === -1 ? f.push(t.value) : f.splice(u, 1);
      } else
        f = t.modelValue === t.trueValue ? t.falseValue : t.trueValue;
      l("update:modelValue", f), l("change", f);
    }, h = i(() => {
      const f = {
        xs: "w-3.5 h-3.5",
        sm: "w-4 h-4",
        md: "w-5 h-5",
        lg: "w-6 h-6",
        xl: "w-7 h-7"
      };
      return f[t.size] || f.md;
    }), v = i(() => {
      const f = {
        xs: "w-2.5 h-2.5",
        sm: "w-3 h-3",
        md: "w-3.5 h-3.5",
        lg: "w-4 h-4",
        xl: "w-5 h-5"
      };
      return f[t.size] || f.md;
    }), k = i(() => {
      const f = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg"
      };
      return f[t.size] || f.md;
    }), z = i(() => {
      const f = {
        xs: "text-xs",
        sm: "text-xs",
        md: "text-xs",
        lg: "text-sm",
        xl: "text-base"
      };
      return f[t.size] || f.md;
    }), b = i(() => {
      const f = {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded",
        lg: "rounded-lg",
        full: "rounded-full"
      };
      return f[t.rounded] || f.md;
    }), g = i(() => {
      const f = {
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
      return f[t.color] || f.primary;
    }), d = i(() => t.error ? o.value || t.indeterminate ? "bg-red-500 border-red-500" : "border-red-500 hover:border-red-600" : o.value || t.indeterminate ? g.value.checked : t.disabled ? "border-color-3 bg-color-2" : g.value.unchecked);
    return (f, u) => (r(), a("div", {
      class: m(["relative", e.margin])
    }, [
      c("label", {
        class: m([
          "inline-flex items-start gap-3 cursor-pointer select-none",
          e.disabled ? "opacity-50 cursor-not-allowed" : "",
          e.labelPosition === "left" ? "flex-row-reverse" : ""
        ]),
        onClick: le(s, ["prevent"])
      }, [
        c("div", {
          class: m([
            "flex-shrink-0 flex items-center justify-center border-2 transition-all duration-200",
            h.value,
            b.value,
            d.value,
            e.disabled ? "cursor-not-allowed" : "cursor-pointer"
          ])
        }, [
          G(Ce, { name: "scale" }, {
            default: ne(() => [
              o.value && !e.indeterminate ? (r(), a("svg", {
                key: 0,
                class: m(["text-white", v.value]),
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [...u[0] || (u[0] = [
                c("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "3",
                  d: "M5 13l4 4L19 7"
                }, null, -1)
              ])], 2)) : y("", !0)
            ]),
            _: 1
          }),
          G(Ce, { name: "scale" }, {
            default: ne(() => [
              e.indeterminate ? (r(), a("svg", {
                key: 0,
                class: m(["text-white", v.value]),
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24"
              }, [...u[1] || (u[1] = [
                c("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "stroke-width": "3",
                  d: "M5 12h14"
                }, null, -1)
              ])], 2)) : y("", !0)
            ]),
            _: 1
          })
        ], 2),
        e.label || e.description || f.$slots.default ? (r(), a("div", Do, [
          e.label || f.$slots.default ? (r(), a("span", {
            key: 0,
            class: m([
              "ui-text-color leading-tight",
              k.value
            ])
          }, [
            O(f.$slots, "default", {}, () => [
              ye(I(e.label), 1)
            ], !0),
            e.required ? (r(), a("span", Oo, "*")) : y("", !0)
          ], 2)) : y("", !0),
          e.description ? (r(), a("span", {
            key: 1,
            class: m([
              "ui-text-secondary mt-0.5",
              z.value
            ])
          }, I(e.description), 3)) : y("", !0)
        ])) : y("", !0)
      ], 2),
      e.error ? (r(), a("p", Eo, I(typeof e.error == "string" ? e.error : ""), 1)) : y("", !0),
      e.hint && !e.error ? (r(), a("p", jo, I(e.hint), 1)) : y("", !0)
    ], 2));
  }
}, Ot = /* @__PURE__ */ me(No, [["__scopeId", "data-v-2c11cca3"]]), Ro = ["tabindex", "onKeydown"], Ho = {
  key: 0,
  class: "flex items-center"
}, Uo = ["src", "alt"], Fo = { class: "flex items-center gap-1 min-w-0" }, qo = {
  key: 1,
  class: "flex items-center"
}, Wo = ["disabled", "onKeydown"], Ko = {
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
        const x = t.bgColor || "bg-gray-100", C = t.textColor || "text-gray-800", $ = t.borderColor ? `border ${t.borderColor}` : "";
        return t.variant === "outlined" ? `bg-transparent ${C} border ${$ || "border-gray-300"}` : `${x} ${C} ${$}`;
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
      }, S = u[t.color];
      return S && S[t.variant] ? S[t.variant] : t.color ? t.color : u.primary.default;
    }), v = i(() => {
      const u = "font-medium";
      return t.textClass ? `${u} ${t.textClass}` : u;
    }), k = i(() => {
      const u = {
        small: "w-3 h-3",
        default: "w-4 h-4",
        large: "w-5 h-5"
      };
      return u[t.size] || u.default;
    }), z = i(() => {
      const u = {
        small: "w-4 h-4",
        default: "w-5 h-5",
        large: "w-6 h-6"
      };
      return `${u[t.size] || u.default} rounded-full object-cover`;
    }), b = i(() => {
      const u = {
        small: "w-4 h-4",
        default: "w-5 h-5",
        large: "w-6 h-6"
      };
      return u[t.size] || u.default;
    }), g = i(() => {
      const u = {
        small: "w-2.5 h-2.5",
        default: "w-3 h-3",
        large: "w-3.5 h-3.5"
      };
      return u[t.size] || u.default;
    }), d = () => {
      !t.disabled && t.clickable && l("click");
    }, f = () => {
      t.disabled || l("close");
    };
    return (u, S) => (r(), a("div", {
      class: m([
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
      onClick: d,
      onKeydown: [
        xe(d, ["enter"]),
        xe(le(d, ["prevent"]), ["space"])
      ]
    }, [
      u.$slots.prepend || e.avatar || e.prependIcon ? (r(), a("div", Ho, [
        O(u.$slots, "prepend", {}, () => [
          e.avatar ? (r(), a("img", {
            key: 0,
            src: e.avatar,
            alt: e.avatarAlt,
            class: m(z.value)
          }, null, 10, Uo)) : e.prependIcon ? (r(), _(Ue(e.prependIcon), {
            key: 1,
            class: m(k.value)
          }, null, 8, ["class"])) : (r(), a("svg", {
            key: 2,
            class: m(k.value),
            fill: "none",
            stroke: "currentColor",
            viewBox: "0 0 24 24"
          }, [...S[0] || (S[0] = [
            c("circle", {
              cx: "12",
              cy: "12",
              r: "10"
            }, null, -1),
            c("path", { d: "M12 6v6l4 2" }, null, -1)
          ])], 2))
        ], !0)
      ])) : y("", !0),
      c("div", Fo, [
        c("span", {
          class: m(["truncate", v.value])
        }, [
          O(u.$slots, "default", {}, () => [
            ye(I(e.label), 1)
          ], !0)
        ], 2)
      ]),
      u.$slots.append || e.appendIcon || e.closable ? (r(), a("div", qo, [
        O(u.$slots, "append", {}, () => [
          e.closable ? (r(), a("button", {
            key: 0,
            type: "button",
            class: m([
              "inline-flex items-center justify-center rounded-full transition-colors duration-200 hover:bg-black/10 focus:outline-none focus:ring-2 focus:ring-offset-1",
              b.value
            ]),
            disabled: e.disabled,
            onClick: le(f, ["stop"]),
            onKeydown: [
              xe(le(f, ["stop"]), ["enter"]),
              xe(le(f, ["stop", "prevent"]), ["space"])
            ]
          }, [
            (r(), a("svg", {
              class: m(g.value),
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24"
            }, [...S[1] || (S[1] = [
              c("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "2",
                d: "M6 18L18 6M6 6l12 12"
              }, null, -1)
            ])], 2))
          ], 42, Wo)) : e.appendIcon ? (r(), _(Ue(e.appendIcon), {
            key: 1,
            class: m(k.value)
          }, null, 8, ["class"])) : y("", !0)
        ], !0)
      ])) : y("", !0)
    ], 42, Ro));
  }
}, Et = /* @__PURE__ */ me(Ko, [["__scopeId", "data-v-87c674ac"]]), Go = ["aria-label"], Yo = {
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
      const b = {
        none: "gap-0",
        sm: "gap-1",
        md: "gap-2",
        lg: "gap-3",
        xl: "gap-4"
      };
      return b[t.gap] || b.md;
    }), s = i(() => {
      const b = {
        start: "justify-start",
        center: "justify-center",
        end: "justify-end",
        between: "justify-between",
        around: "justify-around",
        evenly: "justify-evenly"
      };
      return b[t.justify] || b.start;
    }), h = (b, g) => typeof b == "object" && b[t.itemKey] ? b[t.itemKey] : typeof b == "object" && b.id ? b.id : g, v = (b) => typeof b == "string" ? b : typeof b == "object" ? b[t.itemText] || b.text || b.label || b.name || "" : String(b), k = (b, g) => {
      l("chip-click", { groupName: t.groupName, chip: b, index: g });
    }, z = (b, g) => {
      const d = [...t.chips];
      d.splice(g, 1), l("chip-close", { chip: b, index: g }), l("update:chips", d);
    };
    return (b, g) => (r(), a("div", {
      class: m([
        "flex flex-wrap",
        o.value,
        s.value,
        e.containerClass
      ]),
      role: "group",
      "aria-label": e.ariaLabel
    }, [
      (r(!0), a(ie, null, fe(e.chips, (d, f) => (r(), _(W(Et), {
        key: h(d, f),
        label: v(d),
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
        onClick: (u) => k(d, f),
        onClose: (u) => z(d, f)
      }, Ke({ _: 2 }, [
        b.$slots.chip ? {
          name: "default",
          fn: ne((u) => [
            O(b.$slots, "chip", ke({ ref_for: !0 }, { ...u, chip: d, index: f }), void 0, !0)
          ]),
          key: "0"
        } : void 0,
        b.$slots.prepend ? {
          name: "prepend",
          fn: ne((u) => [
            O(b.$slots, "prepend", ke({ ref_for: !0 }, { ...u, chip: d, index: f }), void 0, !0)
          ]),
          key: "1"
        } : void 0,
        b.$slots.append ? {
          name: "append",
          fn: ne((u) => [
            O(b.$slots, "append", ke({ ref_for: !0 }, { ...u, chip: d, index: f }), void 0, !0)
          ]),
          key: "2"
        } : void 0
      ]), 1032, ["label", "variant", "color", "size", "rounded", "clickable", "closable", "disabled", "avatar", "avatar-alt", "prepend-icon", "append-icon", "chip-class", "text-class", "bg-color", "text-color", "border-color", "onClick", "onClose"]))), 128))
    ], 10, Go));
  }
}, jt = /* @__PURE__ */ me(Yo, [["__scopeId", "data-v-045fbbbb"]]), Xo = {
  class: /* @__PURE__ */ m(["flex-1", "flex", "items-center", "gap-2", "justify-between", "w-full", "h-full"])
}, Jo = ["placeholder", "disabled", "readonly", "onBlur"], Qo = {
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
    rounded: { type: String, default: () => Se("DatePicker", "rounded") },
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
    const l = t, o = e, s = pe("parentDir", ""), h = pe("parentLang", "");
    pe("formContext", null);
    const v = i(() => o.dir || s), k = i(() => o.lang || h), z = i(() => o.enableTimePicker !== void 0 ? o.enableTimePicker : o.type === "datetime" || o.type === "datetime-local"), b = /^\d{4}-\d{2}-\d{2}$/, g = (B) => {
      if (B instanceof Date) return isNaN(B.getTime()) ? null : B;
      if (B == null || B === "") return null;
      if (typeof B == "string" && b.test(B)) {
        const [Q, ce, be] = B.split("-").map(Number);
        return new Date(Q, ce - 1, be);
      }
      const U = new Date(B);
      return isNaN(U.getTime()) ? null : U;
    }, d = (B) => {
      const U = g(B);
      if (!U) return null;
      const Q = (ce) => String(ce).padStart(2, "0");
      return `${U.getFullYear()}-${Q(U.getMonth() + 1)}-${Q(U.getDate())}`;
    }, f = (B) => z.value ? B : d(B), u = i(() => {
      const B = ["modelValue", "label", "dir", "placeholder", "prepend", "append", "disabled", "readonly", "required", "clearable", "errorMessages", "rounded", "size", "border", "textColor", "bg", "width", "hint", "lang", "rules", "error", "errorMessage", "messages", "hideDetails", "id", "height", "margin", "hover", "focus", "bgColorVariant", "borderColorVariant", "textColorVariant", "labelTextSize", "iconType", "labelTextColor"], U = {};
      return B.forEach((Q) => {
        Q in o && (U[Q] = o[Q]);
      }), U;
    }), S = M(!1), x = M(o.modelValue), C = M(""), $ = M(null), F = M(null), H = M(null), L = M(!1), X = M(!1), Z = M({ position: "fixed", zIndex: 9999 }), V = () => {
      if (!F.value) return;
      const B = F.value.getBoundingClientRect();
      Z.value = {
        position: "fixed",
        top: `${B.bottom + 4}px`,
        left: `${B.left}px`,
        zIndex: 9999
      };
    }, Y = () => {
      S.value || (V(), S.value = !0, l("open"));
    }, re = (B, U) => {
      if (!B) return "";
      const Q = g(B);
      if (!Q) return "";
      const ce = Q.getFullYear(), be = String(Q.getMonth() + 1).padStart(2, "0"), Be = String(Q.getDate()).padStart(2, "0"), Ee = String(Q.getHours()).padStart(2, "0"), we = String(Q.getMinutes()).padStart(2, "0");
      String(Q.getSeconds()).padStart(2, "0");
      let P = U.replace("yyyy", ce).replace("MM", be).replace("dd", Be);
      return z.value && (P += ` ${Ee}:${we}`), P;
    }, j = (B, U) => {
      if (!B) return null;
      const Q = B.split(" "), ce = Q[0], be = Q[1];
      let Be = null;
      const Ee = U.includes("/") ? "/" : U.includes("-") ? "-" : "/", we = ce.split(Ee);
      if (U.startsWith("dd") ? we.length >= 3 && (Be = new Date(we[2], we[1] - 1, we[0])) : U.startsWith("MM") ? we.length >= 3 && (Be = new Date(we[2], we[0] - 1, we[1])) : U.startsWith("yyyy") && we.length >= 3 && (Be = new Date(we[0], we[1] - 1, we[2])), Be && be && z.value) {
        const P = be.split(":");
        P.length >= 2 && (Be.setHours(parseInt(P[0], 10) || 0), Be.setMinutes(parseInt(P[1], 10) || 0), P.length === 3 && Be.setSeconds(parseInt(P[2], 10) || 0));
      }
      return Be;
    }, N = i(() => {
      if (!o.modelValue) return "";
      if (o.range) {
        if (!Array.isArray(o.modelValue)) return "";
        const [B, U] = o.modelValue;
        return !B || !U ? "" : `${re(B, o.format)} - ${re(U, o.format)}`;
      }
      return re(o.modelValue, o.format);
    });
    ve(() => o.modelValue, (B) => {
      x.value = Array.isArray(B) ? B.map(g) : g(B), C.value = N.value;
    }, { immediate: !0 }), ve(x, (B) => {
      B && g(B) && !L.value && Oe(() => {
        C.value = re(B, o.format);
      });
    });
    const ee = (B) => {
    }, T = (B) => {
      L.value = !0, C.value = B.target.value;
      const U = o.format.includes("/") ? "/" : o.format.includes("-") ? "-" : "/", Q = C.value.split(" ")[0].split(U);
      if (Q.length === 3 && Q.every((ce) => ce.length > 0)) {
        let ce;
        if (o.format.startsWith("dd") || o.format.startsWith("MM") ? ce = Q[2] : o.format.startsWith("yyyy") && (ce = Q[0]), ce && ce.length === 4) {
          const be = j(C.value, o.format);
          be && !isNaN(be.getTime()) && (x.value = new Date(be.getTime()));
        }
      }
    }, R = () => {
      X.value = !0, Y();
    }, ae = () => {
      X.value = !1;
      const B = L.value;
      if (L.value = !1, !B) {
        C.value = N.value;
        return;
      }
      if (!C.value) {
        E();
        return;
      }
      const U = j(C.value, o.format);
      U && !isNaN(U.getTime()) ? (C.value = re(U, o.format), l("update:modelValue", f(U)), l("change", f(U)), x.value = U) : C.value = N.value;
    }, q = (B) => {
      x.value = B;
      const U = o.range && Array.isArray(B) ? B.map(f) : f(B);
      l("update:modelValue", U), l("change", U), o.range ? Array.isArray(B) && B[0] && B[1] && (C.value = `${re(B[0], o.format)} - ${re(B[1], o.format)}`, o.closeOnSelect && w()) : (C.value = re(B, o.format), o.closeOnSelect && w());
    }, w = () => {
      S.value && (S.value = !1, l("close"));
    }, p = (B) => {
      const U = H.value;
      return !U || !B ? !1 : typeof B.composedPath == "function" ? B.composedPath().includes(U) : B.target instanceof Node && U.contains(B.target);
    }, A = (B) => {
      p(B) || w();
    }, E = () => {
      x.value = null, C.value = "", L.value = !1, l("update:modelValue", null), l("change", null), l("clear");
    };
    return n({
      close: w,
      open: Y,
      clear: E
    }), (B, U) => Te((r(), a("div", {
      ref_key: "containerRef",
      ref: F,
      class: m(["relative", e.width, e.margin])
    }, [
      G(W(Re), ke(u.value, {
        "model-value": N.value,
        "onUpdate:modelValue": ee,
        "onClick:clear": E,
        dir: v.value,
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
        control: ne(({ attrs: Q, events: ce }) => [
          c("div", Xo, [
            Te(c("input", {
              ref_key: "inputRef",
              ref: $,
              "onUpdate:modelValue": U[0] || (U[0] = (be) => C.value = be),
              type: "text",
              placeholder: X.value ? e.placeholder : "",
              disabled: e.disabled,
              readonly: e.range,
              class: m([
                "w-full bg-transparent outline-none border-none",
                "placeholder:text-gray-400",
                "focus:outline-none",
                "cursor-text"
              ]),
              onClick: U[1] || (U[1] = le(() => {
              }, ["stop"])),
              onInput: T,
              onFocus: R,
              onBlur: (be) => {
                ae(), ce.blur(be);
              }
            }, null, 40, Jo), [
              [pt, C.value]
            ])
          ])
        ]),
        prepend: ne(() => [...U[3] || (U[3] = [])]),
        _: 1
      }, 16, ["model-value", "dir", "lang", "label", "prepend", "append", "isOpen", "size", "disabled", "required", "bg", "border", "text-color", "rounded", "width", "hint", "persistent-hint", "rules"]),
      (r(), _(Ze, { to: "body" }, [
        G(Ce, { name: "fade" }, {
          default: ne(() => [
            S.value ? (r(), a("div", {
              key: 0,
              ref_key: "panelRef",
              ref: H,
              class: m([
                "w-fit",
                e.menuClass
              ]),
              style: ge({ ...Z.value, ...e.menuStyle })
            }, [
              G(W(Gt), {
                modelValue: x.value,
                "onUpdate:modelValue": [
                  U[2] || (U[2] = (Q) => x.value = Q),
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
            ], 6)) : y("", !0)
          ]),
          _: 1
        })
      ]))
    ], 2)), [
      [W(Mt), A]
    ]);
  }
}, Vt = /* @__PURE__ */ me(Qo, [["__scopeId", "data-v-70ec1351"]]), Zo = ["aria-disabled", "onKeydown"], _o = ["id", "accept", "multiple", "disabled", "readonly", "required"], es = { class: "w-full flex items-center gap-2 sm:gap-3 flex-wrap" }, ts = { class: "" }, ls = { class: "text-xs text-input-text mt-1 hidden sm:block" }, ns = {
  key: 0,
  class: "mt-2 space-y-2"
}, rs = {
  key: 0,
  class: "w-10 h-10 overflow-hidden rounded-md border border-color-2 flex-shrink-0"
}, as = ["src"], os = { class: "min-w-0" }, ss = { class: "text-sm text-input-text truncate" }, is = { class: "text-xs text-input-text opacity-80" }, us = ["onClick"], ds = {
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
    const t = e, l = n, o = M(null), s = M(!0), h = M(""), v = M([]), k = M([]), z = i(() => {
      const j = Array.isArray(t.errorMessages) ? t.errorMessages : [], N = Array.isArray(k.value) ? k.value : [];
      return [...j, ...N];
    });
    ve(
      () => t.modelValue,
      (j) => {
        v.value = b(j);
      },
      { immediate: !0 }
    );
    function b(j) {
      return (Array.isArray(j) ? j : []).map((ee) => ({ file: ee.file ?? ee, preview: ee.preview ?? null, _id: g() }));
    }
    function g() {
      return Math.random().toString(36).slice(2);
    }
    const d = i(() => [
      "w-full h-full flex items-center justify-between",
      "gap-2 sm:gap-3 px-2 sm:px-3",
      "cursor-pointer select-none transition",
      "bg-input-background"
    ]), f = i(() => {
      const j = t.accept && t.accept.length ? t.accept : "any file";
      return `${t.multiple ? "Upload multiple " : "Upload "}(${j}) • Max ${t.maxSizeMB}MB each`;
    });
    function u() {
      t.disabled || t.readonly || o.value?.click();
    }
    function S(j) {
      if (!j.target.files) return;
      const N = Array.from(j.target.files);
      H(N), j.target.value = "";
    }
    function x() {
      t.disabled || (s.value = !0);
    }
    function C() {
      t.disabled || (s.value = !0);
    }
    function $() {
      s.value = !1;
    }
    function F(j) {
      if (s.value = !1, t.disabled) return;
      const N = j.dataTransfer, ee = N ? Array.from(N.files || []) : [];
      l("drop", ee), H(ee);
    }
    function H(j) {
      k.value = [];
      const N = [], ee = t.maxSizeMB * 1024 * 1024, T = V(t.accept);
      for (const q of j) {
        if (q.size > ee) {
          k.value.push(`${q.name} exceeds ${t.maxSizeMB}MB`), l("error", { type: "size", file: q });
          continue;
        }
        if (T.size && !Y(q, T)) {
          k.value.push(`${q.name} type not allowed`), l("error", { type: "type", file: q });
          continue;
        }
        N.push(q);
      }
      if (!N.length) return;
      const R = N.map((q) => ({ file: q, preview: L(q), _id: g() })), ae = t.multiple ? v.value.concat(R) : R.slice(0, 1);
      v.value = ae, l("select", N), l("update:modelValue", ae.map((q) => ({ file: q.file, preview: q.preview }))), l("change", ae.map((q) => q.file));
    }
    function L(j) {
      if (!X(j)) return null;
      try {
        return URL.createObjectURL(j);
      } catch {
        return null;
      }
    }
    function X(j) {
      return /^image\//.test(j.type);
    }
    function Z(j) {
      const N = v.value.splice(j, 1);
      l("remove", N[0]?.file), l("update:modelValue", v.value.map((ee) => ({ file: ee.file, preview: ee.preview }))), l("change", v.value.map((ee) => ee.file));
    }
    function V(j) {
      const N = /* @__PURE__ */ new Set();
      return j && j.split(",").map((ee) => ee.trim()).filter(Boolean).forEach((ee) => N.add(ee.toLowerCase())), N;
    }
    function Y(j, N) {
      if (!N || !N.size) return !0;
      const ee = j.type.toLowerCase(), T = j.name.toLowerCase().split(".").pop();
      for (const R of N)
        if (R.includes("/")) {
          const [ae, q] = R.split("/"), [w, p] = ee.split("/");
          if (q === "*") {
            if (ae === w) return !0;
          } else if (R === ee)
            return !0;
        } else if (R.startsWith(".") && T && R.slice(1) === T)
          return !0;
      return !1;
    }
    function re(j) {
      if (j < 1024) return `${j} B`;
      const N = j / 1024;
      return N < 1024 ? `${N.toFixed(1)} KB` : `${(N / 1024).toFixed(2)} MB`;
    }
    return (j, N) => {
      const ee = he("Icon"), T = he("Button");
      return r(), a("div", {
        class: m([h.value, e.width])
      }, [
        G(W(Re), ke(j.$props, {
          "persistent-hint": !!e.hint,
          error: z.value.length > 0,
          "is-open": s.value,
          clearable: !1
        }), {
          control: ne(({ attrs: R }) => [
            c("div", {
              class: m(d.value),
              "aria-disabled": e.disabled,
              role: "button",
              tabindex: "0",
              onClick: u,
              onKeydown: [
                xe(le(u, ["prevent"]), ["enter"]),
                xe(le(u, ["prevent"]), ["space"])
              ],
              onDragenter: le(x, ["prevent"]),
              onDragover: le(C, ["prevent"]),
              onDragleave: le($, ["prevent"]),
              onDrop: le(F, ["prevent"])
            }, [
              c("input", {
                id: R.id,
                ref_key: "inputRef",
                ref: o,
                type: "file",
                accept: e.accept,
                multiple: e.multiple,
                class: "hidden",
                disabled: e.disabled,
                readonly: R.readonly,
                required: R.required,
                onChange: S
              }, null, 40, _o),
              c("div", es, [
                G(ee, {
                  name: "arrow-up-tray",
                  size: "16"
                }),
                c("div", ts, [
                  N[0] || (N[0] = c("div", { class: "text-sm text-input-text truncate" }, [
                    c("span", { class: "font-medium" }, "Click to upload"),
                    ye(" or drag and drop ")
                  ], -1)),
                  c("div", ls, I(f.value), 1)
                ])
              ]),
              G(T, {
                type: "button",
                size: "xs",
                disabled: e.disabled,
                rounded: e.rounded,
                class: "px-3 py-1.5 text-sm text-primaryText"
              }, {
                default: ne(() => [...N[1] || (N[1] = [
                  ye(" Browse ", -1)
                ])]),
                _: 1
              }, 8, ["disabled", "rounded"])
            ], 42, Zo)
          ]),
          _: 1
        }, 16, ["persistent-hint", "error", "is-open"]),
        v.value.length ? (r(), a("div", ns, [
          (r(!0), a(ie, null, fe(v.value, (R, ae) => (r(), a("div", {
            key: R._id,
            class: m(["flex items-center gap-3 p-2 border bg-color-1 ", e.border, e.rounded ? W(ze)[e.rounded] : "rounded-md"])
          }, [
            e.showPreview && X(R.file) ? (r(), a("div", rs, [
              c("img", {
                src: R.preview,
                alt: "preview",
                class: "w-full h-full object-cover",
                loading: "lazy"
              }, null, 8, as)
            ])) : y("", !0),
            c("div", os, [
              c("div", ss, I(R.file.name), 1),
              c("div", is, I(re(R.file.size)), 1)
            ]),
            c("button", {
              type: "button",
              class: "text-input-text hover:text-input-focus",
              onClick: (q) => Z(ae)
            }, [...N[2] || (N[2] = [
              c("svg", {
                xmlns: "http://www.w3.org/2000/svg",
                fill: "none",
                viewBox: "0 0 24 24",
                "stroke-width": "1.5",
                stroke: "currentColor",
                class: "size-5"
              }, [
                c("path", {
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  d: "M6 18 18 6M6 6l12 12"
                })
              ], -1)
            ])], 8, us)
          ], 2))), 128))
        ])) : y("", !0)
      ], 2);
    };
  }
}, cs = ["disabled"], fs = ["disabled"], gs = { class: "flex items-center w-full h-full" }, ms = {
  key: 0,
  class: "flex flex-col border-r border-color-3 h-full"
}, ps = ["disabled"], ys = ["disabled"], vs = ["value", "placeholder", "disabled", "readonly", "onBlur", "onFocus"], bs = {
  key: 3,
  class: "flex flex-col border-l border-color-3 h-full"
}, hs = ["disabled"], xs = ["disabled"], ws = {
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
    rounded: { type: String, default: () => Se("InputNumber", "rounded") },
    size: { type: String, default: () => Se("InputNumber", "size") },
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
    const l = t, o = e, s = pe("parentDir", ""), h = pe("parentLang", ""), v = i(() => o.dir || s), k = i(() => o.lang || h), z = i(() => {
      const p = ["modelValue", "label", "dir", "placeholder", "prepend", "append", "disabled", "readonly", "required", "clearable", "errorMessages", "rounded", "size", "border", "textColor", "bg", "width", "hint", "lang", "rules", "error", "errorMessage", "messages", "hideDetails", "id", "height", "margin", "hover", "focus", "bgColorVariant", "borderColorVariant", "textColorVariant", "labelTextSize", "iconType", "labelTextColor"], A = {};
      return p.forEach((E) => {
        E in o && (A[E] = o[E]);
      }), A;
    }), b = M(null), g = M(!1), d = M(null), f = M(null), u = i(() => {
      if (o.modelValue === null || o.modelValue === "" || o.modelValue === void 0)
        return null;
      const p = parseFloat(o.modelValue);
      return isNaN(p) ? null : p;
    }), S = i(() => u.value !== null && u.value <= o.min), x = i(() => u.value !== null && u.value >= o.max), C = i(() => ({
      left: "text-left",
      center: "text-center",
      right: "text-right"
    })[o.align] || "text-left"), $ = i(() => {
      const p = {
        xs: { button: "w-6 h-6", icon: "12", stackedButton: "px-1.5", stackedIcon: "10", affix: "text-xs px-1" },
        sm: { button: "w-7 h-7", icon: "14", stackedButton: "px-2", stackedIcon: "12", affix: "text-sm px-1.5" },
        md: { button: "w-8 h-8", icon: "16", stackedButton: "px-2.5", stackedIcon: "14", affix: "text-sm px-2" },
        lg: { button: "w-9 h-9", icon: "18", stackedButton: "px-3", stackedIcon: "16", affix: "text-base px-2" },
        xl: { button: "w-10 h-10", icon: "20", stackedButton: "px-3.5", stackedIcon: "18", affix: "text-lg px-2.5" }
      };
      return p[o.size] || p.md;
    }), F = i(() => {
      if (u.value === null) return "";
      let p = u.value;
      if (o.precision !== void 0 ? p = p.toFixed(o.precision) : p = String(p), o.thousandSeparator) {
        const A = o.thousandSeparator === !0 ? "," : o.thousandSeparator, E = p.split(".");
        E[0] = E[0].replace(/\B(?=(\d{3})+(?!\d))/g, A), p = E.join(o.decimalSeparator);
      } else o.decimalSeparator !== "." && (p = p.replace(".", o.decimalSeparator));
      return p;
    }), H = i(() => o.label && (!g.value || F.value) ? "" : o.placeholder), L = (p) => {
      if (p === "" || p === null || p === void 0) return null;
      let A = String(p);
      if (o.thousandSeparator) {
        const B = o.thousandSeparator === !0 ? "," : o.thousandSeparator;
        A = A.split(B).join("");
      }
      o.decimalSeparator !== "." && (A = A.replace(o.decimalSeparator, "."));
      const E = parseFloat(A);
      return isNaN(E) ? null : E;
    }, X = (p) => p === null ? null : Math.min(Math.max(p, o.min), o.max), Z = (p) => p === null || o.precision === void 0 ? p : parseFloat(p.toFixed(o.precision)), V = (p) => {
      if (p === "-" || p === o.decimalSeparator || p === "-" + o.decimalSeparator)
        return;
      const A = L(p);
      g.value || ee(A);
    }, Y = (p) => {
      g.value = !1;
      const A = p.target.value;
      let E = L(A);
      E !== null && (E = X(E), E = Z(E)), l("update:modelValue", E), l("blur", p), l("change", E);
    }, re = (p) => {
      g.value = !0, l("focus", p);
    }, j = (p) => {
      if (o.disabled || o.readonly) return;
      p.key === "ArrowUp" ? (p.preventDefault(), T()) : p.key === "ArrowDown" ? (p.preventDefault(), R()) : p.key === "Enter" && Y(p);
      const A = ["Backspace", "Delete", "Tab", "Escape", "Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"], E = /^[0-9]$/.test(p.key), B = p.key === o.decimalSeparator || p.key === ".", U = p.key === "-" && o.allowNegative, Q = p.ctrlKey || p.metaKey;
      !A.includes(p.key) && !E && !B && !U && !Q && p.preventDefault();
    }, N = (p) => {
      !o.mouseWheel || o.disabled || o.readonly || !g.value || (p.preventDefault(), p.deltaY < 0 ? T() : R());
    }, ee = (p) => {
      p !== null && (p = X(p), p = Z(p)), l("update:modelValue", p), l("change", p);
    }, T = () => {
      if (o.disabled || o.readonly || x.value) return;
      let p = (u.value ?? 0) + o.step;
      p = X(p), p = Z(p), l("update:modelValue", p), l("change", p);
    }, R = () => {
      if (o.disabled || o.readonly || S.value) return;
      let p = (u.value ?? 0) - o.step;
      p = X(p), p = Z(p), l("update:modelValue", p), l("change", p);
    }, ae = (p) => {
      o.disabled || o.readonly || (f.value = setTimeout(() => {
        d.value = setInterval(() => {
          p === "increment" ? T() : R();
        }, 75);
      }, 400));
    }, q = () => {
      f.value && (clearTimeout(f.value), f.value = null), d.value && (clearInterval(d.value), d.value = null);
    }, w = () => {
      l("update:modelValue", null), l("change", null);
    };
    return n({
      focus: () => b.value?.focus(),
      blur: () => b.value?.blur(),
      select: () => b.value?.select(),
      increment: T,
      decrement: R
    }), (p, A) => {
      const E = he("Icon");
      return r(), _(W(Re), ke(z.value, {
        "model-value": F.value,
        "onUpdate:modelValue": V,
        "onClick:clear": w,
        dir: v.value,
        lang: k.value,
        readonly: e.readonly,
        disabled: e.disabled,
        clearable: e.clearable,
        focused: g.value
      }), Ke({
        control: ne(({ attrs: B, events: U }) => [
          c("div", gs, [
            e.showControls && e.controlsPosition === "stacked-left" ? (r(), a("div", ms, [
              c("button", {
                type: "button",
                disabled: e.disabled || x.value,
                class: m([
                  "flex-1 flex items-center justify-center transition-colors",
                  "hover:bg-color-3 border-b border-color-3",
                  $.value.stackedButton,
                  e.disabled || x.value ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                ]),
                onClick: T,
                onMousedown: A[4] || (A[4] = (Q) => ae("increment")),
                onMouseup: q,
                onMouseleave: q
              }, [
                G(E, {
                  name: "chevron-up",
                  size: $.value.stackedIcon
                }, null, 8, ["size"])
              ], 42, ps),
              c("button", {
                type: "button",
                disabled: e.disabled || S.value,
                class: m([
                  "flex-1 flex items-center justify-center transition-colors",
                  "hover:bg-color-3",
                  $.value.stackedButton,
                  e.disabled || S.value ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                ]),
                onClick: R,
                onMousedown: A[5] || (A[5] = (Q) => ae("decrement")),
                onMouseup: q,
                onMouseleave: q
              }, [
                G(E, {
                  name: "chevron-down",
                  size: $.value.stackedIcon
                }, null, 8, ["size"])
              ], 42, ys)
            ])) : y("", !0),
            e.prefix ? (r(), a("span", {
              key: 1,
              class: m(["ui-text-secondary select-none", $.value.affix])
            }, I(e.prefix), 3)) : y("", !0),
            c("input", {
              ref_key: "inputRef",
              ref: b,
              value: F.value,
              type: "text",
              inputmode: "decimal",
              placeholder: H.value,
              disabled: e.disabled,
              readonly: e.readonly,
              class: m([
                "flex-1 w-full bg-transparent outline-none border-none",
                "placeholder:text-gray-400",
                C.value,
                e.disabled ? "cursor-not-allowed" : "",
                e.readonly ? "cursor-default" : ""
              ]),
              onInput: A[6] || (A[6] = (Q) => V(Q.target.value)),
              onBlur: (Q) => {
                Y(Q), U.blur?.(Q);
              },
              onFocus: (Q) => {
                re(Q), U.focus?.(Q);
              },
              onKeydown: j,
              onWheel: N
            }, null, 42, vs),
            e.suffix ? (r(), a("span", {
              key: 2,
              class: m(["ui-text-secondary select-none", $.value.affix])
            }, I(e.suffix), 3)) : y("", !0),
            e.showControls && e.controlsPosition === "stacked-right" ? (r(), a("div", bs, [
              c("button", {
                type: "button",
                disabled: e.disabled || x.value,
                class: m([
                  "flex-1 flex items-center justify-center transition-colors",
                  "hover:bg-color-3 border-b border-color-3",
                  $.value.stackedButton,
                  e.disabled || x.value ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                ]),
                onClick: T,
                onMousedown: A[7] || (A[7] = (Q) => ae("increment")),
                onMouseup: q,
                onMouseleave: q
              }, [
                G(E, {
                  name: "chevron-up",
                  size: $.value.stackedIcon
                }, null, 8, ["size"])
              ], 42, hs),
              c("button", {
                type: "button",
                disabled: e.disabled || S.value,
                class: m([
                  "flex-1 flex items-center justify-center transition-colors",
                  "hover:bg-color-3",
                  $.value.stackedButton,
                  e.disabled || S.value ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                ]),
                onClick: R,
                onMousedown: A[8] || (A[8] = (Q) => ae("decrement")),
                onMouseup: q,
                onMouseleave: q
              }, [
                G(E, {
                  name: "chevron-down",
                  size: $.value.stackedIcon
                }, null, 8, ["size"])
              ], 42, xs)
            ])) : y("", !0)
          ])
        ]),
        _: 2
      }, [
        e.showControls && e.controlsPosition === "sides" ? {
          name: "prepend",
          fn: ne(() => [
            c("button", {
              type: "button",
              disabled: e.disabled || S.value,
              class: m([
                "flex items-center justify-center transition-colors",
                "hover:bg-color-3 rounded-l",
                $.value.button,
                e.disabled || S.value ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
              ]),
              onClick: R,
              onMousedown: A[0] || (A[0] = (B) => ae("decrement")),
              onMouseup: q,
              onMouseleave: q,
              onTouchstart: A[1] || (A[1] = le((B) => ae("decrement"), ["prevent"])),
              onTouchend: q
            }, [
              G(E, {
                name: "minus",
                size: $.value.icon
              }, null, 8, ["size"])
            ], 42, cs)
          ]),
          key: "0"
        } : void 0,
        e.showControls && e.controlsPosition === "sides" ? {
          name: "append",
          fn: ne(() => [
            c("button", {
              type: "button",
              disabled: e.disabled || x.value,
              class: m([
                "flex items-center justify-center transition-colors",
                "hover:bg-color-3 rounded-r",
                $.value.button,
                e.disabled || x.value ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
              ]),
              onClick: T,
              onMousedown: A[2] || (A[2] = (B) => ae("increment")),
              onMouseup: q,
              onMouseleave: q,
              onTouchstart: A[3] || (A[3] = le((B) => ae("increment"), ["prevent"])),
              onTouchend: q
            }, [
              G(E, {
                name: "plus",
                size: $.value.icon
              }, null, 8, ["size"])
            ], 42, fs)
          ]),
          key: "1"
        } : void 0
      ]), 1040, ["model-value", "dir", "lang", "readonly", "disabled", "clearable", "focused"]);
    };
  }
}, ks = { class: "flex items-center w-full gap-0" }, Ss = {
  key: 0,
  class: "text-sm ui-text-secondary whitespace-nowrap px-2"
}, Cs = ["type", "value", "placeholder"], $s = {
  key: 1,
  class: "text-sm ui-text-secondary whitespace-nowrap px-2"
}, zs = {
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
    const l = e, o = pe("parentDir", ""), s = pe("parentLang", ""), h = i(() => l.dir || o), v = i(() => l.lang || s), k = M(!1), z = i(() => k.value ? "text" : "password"), b = i(() => {
      const Z = ["label", "hint", "persistentHint", "disabled", "readonly", "required", "error", "errorMessages", "clearable", "size", "id", "prepend", "append", "isOpen", "bg", "border", "textColor", "rounded", "dir", "lang", "width", "rules", "errorMessage", "messages", "hideDetails", "height", "margin", "hover", "focus", "bgColorVariant", "borderColorVariant", "textColorVariant", "labelTextSize", "iconType", "labelTextColor"], V = {};
      return Z.forEach((Y) => {
        Y in l && (V[Y] = l[Y]);
      }), V;
    }), g = t, d = M(null), f = M(null), u = M(!1), S = i(() => l.id || `input-${Math.random().toString(36).substr(2, 9)}`), x = i(() => [
      "w-full bg-transparent outline-none border-none",
      "placeholder:text-gray-400",
      "focus:outline-none"
    ]), C = (Z) => {
      const V = Z.target.value;
      g("update:modelValue", V);
    }, $ = (Z) => {
      u.value = !0, g("focus", Z);
    }, F = (Z) => {
      u.value = !1, g("blur", Z);
    }, H = (Z) => {
      g("enter", l.modelValue);
    }, L = () => {
      g("update:modelValue", ""), g("clear"), d.value?.focus();
    };
    return n({ focus: () => {
      d.value?.focus();
    }, clear: L }), (Z, V) => {
      const Y = he("Icon");
      return r(), a("div", {
        ref_key: "containerRef",
        ref: f,
        class: m(["relative", e.containerClass, e.width])
      }, [
        G(W(Re), ke(b.value, {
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
          "is-open": u.value,
          "onClick:clear": L,
          bg: e.bg,
          border: e.border,
          "text-color": e.textColor,
          rounded: e.rounded,
          dir: h.value,
          lang: v.value,
          width: e.width,
          rules: e.rules
        }), Ke({
          control: ne(({ attrs: re, events: j }) => [
            c("div", ks, [
              e.prefix ? (r(), a("span", Ss, I(e.prefix), 1)) : y("", !0),
              c("input", ke({
                ref_key: "inputRef",
                ref: d
              }, re, yt(j, !0), {
                type: e.type === "password" ? z.value : e.type,
                value: e.modelValue,
                placeholder: u.value && !e.modelValue ? e.placeholder : "",
                class: x.value,
                onInput: C,
                onKeydown: xe(H, ["enter"]),
                onFocus: $,
                onBlur: F
              }), null, 16, Cs),
              e.suffix ? (r(), a("span", $s, I(e.suffix), 1)) : y("", !0)
            ])
          ]),
          _: 2
        }, [
          e.loading || e.type === "password" ? {
            name: "append",
            fn: ne(() => [
              e.type === "password" && k.value ? (r(), _(Y, {
                key: 0,
                onClick: V[0] || (V[0] = (re) => k.value = !1),
                size: W(je)[e.size],
                name: "eye",
                type: e.iconType == "outline" ? "outline" : "solid"
              }, null, 8, ["size", "type"])) : y("", !0),
              e.type === "password" && !k.value ? (r(), _(Y, {
                key: 1,
                onClick: V[1] || (V[1] = (re) => k.value = !0),
                size: W(je)[e.size],
                name: "eye-slash",
                type: e.iconType == "outline" ? "outline" : "solid"
              }, null, 8, ["size", "type"])) : y("", !0),
              e.loading ? (r(), a("svg", zs, [...V[2] || (V[2] = [
                c("circle", {
                  class: "opacity-25",
                  cx: "12",
                  cy: "12",
                  r: "10",
                  stroke: "currentColor",
                  "stroke-width": "4"
                }, null, -1),
                c("path", {
                  class: "opacity-75",
                  fill: "currentColor",
                  d: "M4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 0 1 4 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                }, null, -1)
              ])])) : y("", !0)
            ]),
            key: "0"
          } : void 0
        ]), 1040, ["model-value", "label", "hint", "persistent-hint", "disabled", "readonly", "required", "error", "error-messages", "clearable", "size", "id", "prepend", "append", "is-open", "bg", "border", "text-color", "rounded", "dir", "lang", "width", "rules"])
      ], 2);
    };
  }
}, Bs = ["value", "placeholder"], Is = {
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
    const l = e, o = pe("parentDir", ""), s = pe("parentLang", ""), h = i(() => l.dir || o), v = i(() => l.lang || s), k = t, z = M(null), b = M(null), g = M(!1);
    let d = null;
    const f = i(() => l.id || `search-${Math.random().toString(36).substr(2, 9)}`), u = i(() => [
      "w-full bg-transparent outline-none border-none",
      "placeholder:text-gray-400",
      "focus:outline-none"
    ]), S = (L) => {
      const X = L.target.value;
      k("update:modelValue", X), clearTimeout(d), d = setTimeout(() => {
        k("input", X), k("search", X);
      }, l.debounce);
    }, x = (L) => {
      g.value = !0, k("focus", L);
    }, C = (L) => {
      g.value = !1, k("blur", L);
    }, $ = (L) => {
      k("enter", l.modelValue), k("search", l.modelValue);
    }, F = () => {
      k("update:modelValue", ""), k("clear"), z.value?.focus();
    }, H = () => {
      z.value?.focus();
    };
    return Ve(() => {
      clearTimeout(d);
    }), n({ focus: H, clear: F }), (L, X) => (r(), a("div", {
      ref_key: "containerRef",
      ref: b,
      class: m(["relative", e.containerClass, e.width])
    }, [
      G(W(Re), {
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
        id: f.value,
        prepend: e.prepend,
        append: e.append,
        "is-open": g.value,
        "onClick:clear": F,
        bg: e.bg,
        border: e.border,
        "text-color": e.textColor,
        rounded: e.rounded,
        dir: h.value,
        lang: v.value,
        width: e.width,
        rules: e.rules
      }, Ke({
        control: ne(({ attrs: Z, events: V }) => [
          c("input", ke({
            ref_key: "inputRef",
            ref: z
          }, Z, yt(V, !0), {
            type: "search",
            value: e.modelValue,
            placeholder: g.value && !e.modelValue || !e.label && !e.modelValue ? e.placeholder : "",
            class: u.value,
            onInput: S,
            onKeydown: xe($, ["enter"]),
            onFocus: x,
            onBlur: C
          }), null, 16, Bs)
        ]),
        _: 2
      }, [
        e.loading ? {
          name: "append",
          fn: ne(() => [
            X[0] || (X[0] = c("svg", {
              class: "animate-spin h-4 w-4",
              fill: "none",
              viewBox: "0 0 24 24"
            }, [
              c("circle", {
                class: "opacity-25",
                cx: "12",
                cy: "12",
                r: "10",
                stroke: "currentColor",
                "stroke-width": "4"
              }),
              c("path", {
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
}, Vs = /* @__PURE__ */ me(Is, [["__scopeId", "data-v-d672028c"]]), Ts = {
  class: /* @__PURE__ */ m(["flex", "items-center", "gap-2", "justify-between", "w-full", "h-full"])
}, Ms = ["id", "disabled", "required", "dir", "placeholder"], Ls = {
  key: 0,
  class: /* @__PURE__ */ m(["absolute left-0 right-8 px-3 truncate pointer-events-none text-gray-400"])
}, As = {
  key: 1,
  class: /* @__PURE__ */ m(["absolute left-0 right-8 px-3 truncate pointer-events-none"])
}, Ps = {
  key: 2,
  class: "absolute inset-y-0 left-3 right-14 flex items-center gap-1 overflow-hidden"
}, Ds = { class: "truncate max-w-[100px]" }, Os = { class: "p-1.5" }, Es = {
  key: 0,
  class: /* @__PURE__ */ m(["px-2.5 py-1.5 ui-text-secondary text-center text-sm rounded-lg"])
}, js = ["onMousedown"], Ns = { class: "flex items-center gap-2 w-full" }, Rs = {
  key: 1,
  class: "flex-1"
}, Hs = {
  key: 2,
  xmlns: "http://www.w3.org/2000/svg",
  fill: "none",
  viewBox: "0 0 24 24",
  "stroke-width": "2",
  stroke: "text-input-text",
  class: "w-4 h-4"
}, Us = {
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
    rounded: { type: String, default: () => Se("Select", "rounded") },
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
    const l = t, o = M(""), s = M(null), h = M(null), v = M(null), k = M({ position: "fixed" });
    M("");
    const z = M(!1), b = M(!1), g = M(null), d = M([]);
    M([]);
    const f = e, u = pe("parentDir", ""), S = pe("parentLang", ""), x = pe("formContext", null), C = pe("api", null), $ = i(() => f.dir || u), F = i(() => f.lang || S), H = i(() => {
      const P = ["modelValue", "label", "dir", "placeholder", "prepend", "append", "disabled", "readonly", "required", "clearable", "multiple", "errorMessages", "rounded", "size", "border", "textColor", "bg", "width", "hint", "lang", "rules", "error", "errorMessage", "messages", "hideDetails", "id", "height", "margin", "hover", "focus", "bgColorVariant", "borderColorVariant", "textColorVariant", "labelTextSize", "iconType", "labelTextColor"], J = {};
      return P.forEach((ue) => {
        ue in f && (J[ue] = f[ue]);
      }), J;
    }), L = M(!1), X = i(() => f.url && d.value.length > 0 ? d.value : f.items), Z = async () => {
      if (f.url && !(f.cacheItems && d.value.length > 0)) {
        b.value = !0, g.value = null;
        try {
          let P;
          if (C)
            P = await C.get(f.url);
          else {
            const de = await fetch(f.url);
            if (!de.ok) throw new Error(`HTTP error! status: ${de.status}`);
            P = { data: await de.json() };
          }
          const J = P.data;
          let ue = null;
          if (Array.isArray(J))
            ue = J;
          else if (J.data && Array.isArray(J.data))
            ue = J.data;
          else if (J.items && Array.isArray(J.items))
            ue = J.items;
          else if (J.results && Array.isArray(J.results))
            ue = J.results;
          else
            for (const de in J)
              if (Array.isArray(J[de])) {
                ue = J[de];
                break;
              }
          if (!ue)
            throw new Error("No array found in response");
          d.value = ue;
        } catch (P) {
          console.error("Error fetching items:", P), g.value = P.message || "Failed to load items";
        } finally {
          b.value = !1;
        }
      }
    };
    Me(() => {
      f.eager && f.url && Z();
    });
    const V = (P) => {
      z.value = !0, l("focus", P);
    }, Y = (P) => {
      z.value = !1, l("blur", P);
    }, re = (P) => {
      l("update:modelValue", P);
    }, j = (P) => {
      l("enter", f.modelValue), l("search", f.modelValue);
    }, N = () => {
      Q(), s.value?.focus();
    }, ee = i(() => [
      "bg-transparent outline-none border-none flex-1 min-w-0 max-w-auto",
      "placeholder:text-neutral-300",
      "focus:outline-none",
      // For multiple select with badges, make input flexible to fit remaining space
      f.multiple && T.value.length > 0 ? "flex-1 min-w-0" : "w-full",
      !f.multiple && R.value && !o.value ? "text-transparent" : "",
      f.searchable ? "cursor-text" : "no-caret invisible cursor-pointer"
    ]), T = i(() => f.multiple ? Array.isArray(f.modelValue) ? f.modelValue : [] : f.modelValue !== null && f.modelValue !== void 0 ? [f.modelValue] : []), R = i(() => {
      const P = X.value.find((J) => String(w(J)) === String(f.modelValue));
      return P ? q(P) : "";
    });
    i(() => f.multiple ? T.value.length > 0 ? `${T.value.length} selected` : "" : R.value);
    const ae = i(() => o.value ? X.value.filter((P) => q(P).toLowerCase().includes(o.value.toLowerCase())) : X.value), q = (P) => P ? typeof P == "string" || typeof P == "number" ? P.toString() : typeof f.itemTitle == "function" ? f.itemTitle(P) : P[f.itemTitle] || "" : "", w = (P) => {
      if (!P) return "";
      if (typeof P == "string" || typeof P == "number") return P;
      if (typeof f.itemValue == "function") return f.itemValue(P);
      const J = P[f.itemValue];
      return J !== void 0 ? J : P;
    }, p = (P) => {
      const J = X.value.find((ue) => String(w(ue)) === String(P));
      return J ? q(J) : P.toString();
    }, A = (P) => T.value.some((J) => String(J) === String(P)), E = (P) => {
      const J = f.returnObject ? P : w(P);
      if (f.multiple) {
        let ue = [...T.value];
        const de = w(P), Ae = ue.findIndex(($e) => String($e) === String(de));
        Ae > -1 ? ue.splice(Ae, 1) : ue.push(de), l("update:modelValue", ue);
      } else
        l("update:modelValue", J), l("change", J), l("select", P), L.value = !1, o.value = "";
    }, B = (P) => {
      if (!f.multiple) {
        Ee();
        return;
      }
      Ee();
    }, U = (P) => {
      if (f.multiple) {
        const J = T.value.filter((ue) => String(ue) !== String(P));
        l("update:modelValue", J), l("change", J);
      }
    }, Q = () => {
      const P = f.multiple ? [] : "";
      l("update:modelValue", P), l("change", P), l("clear");
    }, ce = async () => {
      f.disabled || L.value || (L.value = !0, f.url && !f.eager && await Z(), l("open"), f.searchable && Oe(() => {
        s.value?.focus();
      }));
    }, be = async () => {
      f.disabled || (L.value ? (L.value = !1, l("close"), o.value = "") : await ce());
    }, Be = () => {
      f.searchable && !L.value && ce();
    }, Ee = () => {
      if (L.value = !1, o.value = "", x?.validateOn?.value) {
        const P = x.validateOn.value;
        (P === "blur" || Array.isArray(P) && P.includes("blur")) && Oe(() => {
        });
      }
      l("close");
    };
    ve(L, async (P) => {
      if (!P) {
        o.value = "";
        return;
      }
      await Oe(), we();
    });
    function we() {
      if (!h.value) return;
      const P = h.value.getBoundingClientRect(), J = 4, ue = window.innerHeight - P.bottom - J, de = P.top - J, Ae = 80, $e = ue < Ae && de > ue;
      k.value = {
        position: "fixed",
        left: `${P.left}px`,
        width: f.dropdownWidth || `${P.width}px`,
        zIndex: 9999,
        overflowY: "auto",
        ...$e ? {
          bottom: `${window.innerHeight - P.top + J}px`,
          maxHeight: `${Math.min(de, 240)}px`
        } : {
          top: `${P.bottom + J}px`,
          maxHeight: `${Math.max(Math.min(ue, 240), Ae)}px`
        }
      };
    }
    return n({
      close: Ee,
      open: () => be(),
      clear: Q,
      refresh: Z,
      focus: () => {
        f.searchable && L.value && s.value?.focus();
      }
    }), (P, J) => {
      const ue = he("Icon");
      return Te((r(), a("div", {
        ref_key: "triggerRef",
        ref: h,
        class: m(["relative group", e.width, e.margin])
      }, [
        G(W(Re), ke(H.value, {
          "model-value": e.modelValue,
          "onUpdate:modelValue": re,
          dir: $.value,
          lang: F.value,
          label: e.label,
          prepend: e.prepend,
          append: e.append,
          isOpen: L.value,
          focused: z.value,
          size: e.size,
          onClick: be,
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
          "onClick:clear": N
        }), {
          control: ne(({ attrs: de, events: Ae }) => [
            c("div", Ts, [
              Te(c("input", {
                ref_key: "searchInputRef",
                ref: s,
                "onUpdate:modelValue": J[0] || (J[0] = ($e) => o.value = $e),
                id: de.id,
                disabled: de.disabled,
                required: de.required,
                dir: de.dir,
                type: "text",
                size: "1",
                placeholder: z.value && !o.value && !R.value || !o.value && !e.label ? e.placeholder : "",
                class: m(ee.value),
                onClick: le(ce, ["stop"]),
                onInput: Be,
                onFocus: V,
                onBlur: Y,
                onKeydown: xe(j, ["enter"])
              }, null, 42, Ms), [
                [pt, o.value]
              ]),
              !R.value && !e.multiple && !o.value && !e.label ? (r(), a("div", Ls, I(e.placeholder), 1)) : y("", !0),
              R.value && !e.multiple && !o.value ? (r(), a("div", As, I(R.value), 1)) : y("", !0),
              e.multiple && T.value.length > 0 ? (r(), a("div", Ps, [
                T.value.length < 2 ? (r(!0), a(ie, { key: 0 }, fe(T.value, ($e) => (r(), a("div", { key: $e }, [
                  c("div", {
                    class: m(["px-2 py-0.5 text-xs flex items-center gap-1 border border-dashed whitespace-nowrap", e.textColor, e.border, e.rounded ? W(ze)[e.rounded] : ""])
                  }, [
                    c("div", Ds, I(p($e)), 1),
                    G(ue, {
                      onClick: le((Fe) => U($e), ["stop"]),
                      name: "x-mark",
                      type: "outline",
                      size: "10",
                      color: "text-current"
                    }, null, 8, ["onClick"])
                  ], 2)
                ]))), 128)) : (r(), a("div", {
                  key: 1,
                  class: m(["px-2 py-0.5 text-xs flex items-center gap-1 border border-dashed whitespace-nowrap flex-shrink-0", e.textColor, e.border, e.rounded ? W(ze)[e.rounded] : ""])
                }, [
                  c("div", null, I(T.value.length) + " selected", 1)
                ], 2))
              ])) : y("", !0)
            ])
          ]),
          append: ne(() => [
            e.append ? (r(), _(ue, {
              key: 1,
              name: e.append,
              type: "outline",
              size: "16",
              color: "text-input-border"
            }, null, 8, ["name"])) : (r(), _(ue, {
              key: 0,
              name: "chevron-down",
              type: "outline",
              size: "16",
              color: "text-input-border",
              class: m(["transition-transform duration-200", L.value ? "rotate-180" : ""])
            }, null, 8, ["class"]))
          ]),
          _: 1
        }, 16, ["model-value", "dir", "lang", "label", "prepend", "append", "isOpen", "focused", "size", "disabled", "readonly", "required", "bg", "border", "text-color", "rounded", "width", "hint", "persistent-hint", "rules"]),
        (r(), _(Ze, { to: "body" }, [
          G(Ce, { name: "fade" }, {
            default: ne(() => [
              L.value ? (r(), a("div", {
                key: 0,
                ref_key: "dropdownRef",
                ref: v,
                class: m([
                  "shadow-lg z-[9999] overflow-hidden",
                  e.bg ?? "ui-bg-color",
                  e.border ? "border " + e.border : "border border-color",
                  e.rounded ? W(ze)[e.rounded] : "rounded-lg",
                  e.menuClass
                ]),
                style: ge({ ...k.value, ...e.menuStyle })
              }, [
                c("ul", Os, [
                  ae.value.length === 0 ? (r(), a("li", Es, [
                    O(P.$slots, "no-data", {}, () => [
                      J[2] || (J[2] = ye("No items found", -1))
                    ], !0)
                  ])) : y("", !0),
                  (r(!0), a(ie, null, fe(ae.value, (de, Ae) => (r(), a("li", {
                    key: w(de),
                    onMousedown: ($e) => {
                      $e.preventDefault(), E(de);
                    },
                    class: m([
                      "px-2.5 py-1.5 cursor-pointer transition flex items-center text-sm rounded-lg ui-text-color",
                      A(w(de)) ? e.selectedItemClass || "bg-primary/10 text-primary font-medium" : e.itemClass || "hover:bg-color-1",
                      e.itemHoverClass
                    ])
                  }, [
                    O(P.$slots, "item", {
                      item: de,
                      index: Ae,
                      selected: A(w(de))
                    }, () => [
                      c("div", Ns, [
                        e.multiple ? (r(), _(W(Ot), {
                          key: 0,
                          "model-value": A(w(de)),
                          value: Ae,
                          label: q(de),
                          required: !1,
                          error: !1,
                          onClick: J[1] || (J[1] = le(() => {
                          }, ["stop"]))
                        }, null, 8, ["model-value", "value", "label"])) : y("", !0),
                        e.multiple ? y("", !0) : (r(), a("span", Rs, I(q(de)), 1)),
                        !e.multiple && A(w(de)) ? (r(), a("svg", Hs, [...J[3] || (J[3] = [
                          c("path", {
                            "stroke-linecap": "round",
                            "stroke-linejoin": "round",
                            d: "M4.5 12.75l6 6 9-13.5"
                          }, null, -1)
                        ])])) : y("", !0)
                      ])
                    ], !0)
                  ], 42, js))), 128))
                ])
              ], 6)) : y("", !0)
            ]),
            _: 3
          })
        ]))
      ], 2)), [
        [W(Mt), [B, { ignore: [v.value] }]]
      ]);
    };
  }
}, Fs = /* @__PURE__ */ me(Us, [["__scopeId", "data-v-d5cc3458"]]), qs = ["value", "placeholder", "rows", "maxlength"], Ws = {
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
    const l = e, o = pe("parentDir", ""), s = pe("parentLang", ""), h = i(() => l.dir || o), v = i(() => l.lang || s), k = t, z = M(null), b = M(null), g = M(!1), d = i(() => l.id || `input-${Math.random().toString(36).substr(2, 9)}`), f = i(() => [
      "w-full bg-transparent outline-none border-none",
      "placeholder:text-gray-400",
      "focus:outline-none"
    ]), u = (H) => {
      const L = H.target.value;
      k("update:modelValue", L);
    }, S = (H) => {
      g.value = !0, k("focus", H);
    }, x = (H) => {
      g.value = !1, k("blur", H);
    }, C = (H) => {
      k("enter", l.modelValue);
    }, $ = () => {
      k("update:modelValue", ""), k("clear"), z.value?.focus();
    };
    return n({ focus: () => {
      z.value?.focus();
    }, clear: $ }), (H, L) => (r(), a("div", {
      ref_key: "containerRef",
      ref: b,
      class: m(["relative", e.containerClass, e.width])
    }, [
      G(W(Re), ke(H.$props, {
        "model-value": e.modelValue,
        error: !!e.error || e.errorMessages.length > 0,
        clearable: e.clearable && !e.loading,
        id: d.value,
        "is-open": g.value,
        "onClick:clear": $,
        dir: h.value,
        lang: v.value,
        rules: e.rules
      }), Ke({
        control: ne(({ attrs: X, events: Z }) => [
          c("textarea", ke({
            ref_key: "inputRef",
            ref: z
          }, X, yt(Z, !0), {
            type: "text",
            value: e.modelValue,
            placeholder: g.value && !e.modelValue ? e.placeholder : "",
            class: f.value,
            rows: e.rows,
            maxlength: e.maxlength,
            onInput: u,
            onKeydown: xe(C, ["enter"]),
            onFocus: S,
            onBlur: x
          }), null, 16, qs)
        ]),
        _: 2
      }, [
        e.loading ? {
          name: "append",
          fn: ne(() => [
            L[0] || (L[0] = c("svg", {
              class: "animate-spin h-4 w-4",
              fill: "none",
              viewBox: "0 0 24 24"
            }, [
              c("circle", {
                class: "opacity-25",
                cx: "12",
                cy: "12",
                r: "10",
                stroke: "currentColor",
                "stroke-width": "4"
              }),
              c("path", {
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
}, Ks = /* @__PURE__ */ me(Ws, [["__scopeId", "data-v-f4b34525"]]), rt = /* @__PURE__ */ Le({
  inheritAttrs: !1,
  __name: "Icon",
  props: {
    name: {},
    type: { default: "solid" },
    size: { default: 24 },
    color: { default: "currentColor" }
  },
  setup(e) {
    const n = e, t = qt(), l = (d) => d.replace(/-([a-z])/g, (f, u) => u.toUpperCase()).replace(/(?:^|_|\s|-)(\w)/g, (f, u) => u.toUpperCase()).replace(/Icon$/, "") + "Icon", o = i(() => l(n.name)), s = i(() => {
      const d = Number(n.size);
      return Number.isFinite(d) && d > 0 ? d : null;
    }), h = i(() => {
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
    async function v(d) {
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
    const k = i(
      () => ut({
        loader: async () => {
          for (const d of h.value) {
            const f = (await v(d))[o.value];
            if (f) return f;
          }
          throw new Error(`Icon "${o.value}" not found in ${n.type} icons`);
        },
        loadingComponent: ut(
          async () => (await import("./index-CdjTVJ3l.js")).ArrowPathIcon
        ),
        errorComponent: ut(
          async () => (await import("./index-BeQxidt5.js")).ExclamationTriangleIcon
        ),
        delay: 200,
        timeout: 5e3
      })
    ), z = i(() => {
      if (n.type !== "outline") return null;
      const d = s.value;
      return d === null || d >= 20 ? null : +(1.25 * 24 / d).toFixed(3);
    }), b = (d) => d ? /(?:^|\s)(?:text-|fill-|stroke-|bg-|ring-|border-)/.test(d) : !1, g = i(() => {
      const d = /^\d+(\.\d+)?$/.test(String(n.size)) ? `${n.size}px` : String(n.size), u = ["hero-icon", b(n.color) ? n.color : "", t.class].filter(Boolean), S = typeof t.style == "object" && t.style ? t.style : {}, { class: x, style: C, ...$ } = t;
      return {
        ...$,
        class: u,
        style: {
          ...S,
          width: d,
          height: d,
          minWidth: d,
          maxWidth: d,
          minHeight: d,
          maxHeight: d,
          // Read by the .hero-icon > svg rule; overridable per instance.
          ...z.value !== null ? { "--hero-stroke": String(z.value) } : {},
          ...b(n.color) ? {} : { color: n.color }
        }
      };
    });
    return (d, f) => (r(), a("span", Wt(Kt(g.value)), [
      (r(), _(Ue(k.value)))
    ], 16));
  }
}), Gs = {
  UiButton: ml,
  UiRadio: Sl,
  UiRadioGroup: Il,
  UiRadioItem: Ll,
  UiSwitch: Nl,
  UiAppBar: Xl,
  UiAvatar: Pt,
  UiBadge: Ql,
  UiBanner: on,
  UiBreadcrumbs: yn,
  UiCard: hn,
  UiConfirmDialog: $n,
  UiDivider: In,
  UiDropdown: Mn,
  UiDropdownItem: On,
  UiExpansion: Jn,
  UiFooter: vr,
  UiForm: br,
  UiGroupCard: wr,
  UiLayout: Cr,
  UiSplitLayout: $r,
  UiNavBar: jr,
  UiOverlay: Nr,
  UiPagination: ta,
  UiSideBar: wa,
  UiSideBarItem: Dt,
  UiSnackbar: Ta,
  UiThemeToggle: oo,
  UiTimeline: Ha,
  UiTimelineItem: Ga,
  UiTab: eo,
  UiToolbar: so,
  UiTable: uo,
  UiTableHead: co,
  UiTableBody: fo,
  UiTableRow: mo,
  UiTh: xo,
  UiTd: wo,
  UiTableEmpty: zo,
  UiTableSkeleton: Bo,
  UiBase: Re,
  UiCheckbox: Ot,
  UiChip: Et,
  UiChipGroup: jt,
  UiDatepicker: Vt,
  UiDatePicker: Vt,
  UiFile: ds,
  UiInputNumber: ws,
  UiInputText: bt,
  UiSearchInput: Vs,
  UiSelect: Fs,
  UiTextarea: Ks,
  UiIcon: rt
}, Ys = {
  install(e) {
    for (const [n, t] of Object.entries(Gs)) {
      e.component(n, t);
      const l = n.replace(/^Ui/, "");
      e.component(l, t);
    }
  }
};
function ei(e) {
  const n = i(
    () => typeof e == "boolean" ? e : De.value
  ), t = i(() => n.value ? "rtl" : "ltr");
  return { isRtl: n, rtlClass: t };
}
const Tt = rl(), ti = {
  install(e, n = {}) {
    ol(n), e.provide("snackbar", Tt), e.config.globalProperties.$snackbar = Tt, e.use(Ys), e.use(Yt), e.use(Xt), e.directive("tooltip", ll);
  }
};
export {
  Xl as AppBar,
  Pt as Avatar,
  Ql as Badge,
  on as Banner,
  Re as Base,
  yn as Breadcrumbs,
  ml as Button,
  hn as Card,
  Ot as Checkbox,
  Et as Chip,
  jt as ChipGroup,
  $n as ConfirmDialog,
  Vt as DatePicker,
  Vt as Datepicker,
  In as Divider,
  Mn as Dropdown,
  On as DropdownItem,
  Jn as Expansion,
  ds as File,
  vr as Footer,
  br as Form,
  wr as GroupCard,
  rt as Icon,
  ws as InputNumber,
  bt as InputText,
  Cr as Layout,
  jr as NavBar,
  Nr as Overlay,
  ta as Pagination,
  Sl as Radio,
  Il as RadioGroup,
  Ll as RadioItem,
  Vs as SearchInput,
  Fs as Select,
  wa as SideBar,
  Dt as SideBarItem,
  Ta as Snackbar,
  $r as SplitLayout,
  Nl as Switch,
  eo as Tab,
  uo as Table,
  fo as TableBody,
  zo as TableEmpty,
  co as TableHead,
  mo as TableRow,
  Bo as TableSkeleton,
  wo as Td,
  Ks as Textarea,
  xo as Th,
  oo as ThemeToggle,
  Ha as Timeline,
  Ga as TimelineItem,
  so as Toolbar,
  ti as default,
  Zs as defineUiConfig,
  Se as getDefault,
  xn as useConfirm,
  _e as useI18n,
  ei as useRtl,
  rl as useSnackbar,
  _s as useUiConfig
};
//# sourceMappingURL=index.js.map
