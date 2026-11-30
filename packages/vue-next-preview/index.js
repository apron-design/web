import { defineComponent as T, useSlots as ce, ref as L, computed as f, openBlock as l, createElementBlock as r, normalizeClass as R, createElementVNode as g, createCommentVNode as V, unref as K, renderSlot as O, Fragment as G, h as k, createBlock as D, resolveDynamicComponent as U, mergeProps as Z, createTextVNode as Y, toDisplayString as E, watch as X, renderList as ae, onUnmounted as ee, createStaticVNode as Ae, useId as ke, provide as fe, withCtx as ne, inject as ue, normalizeStyle as Q, createVNode as te, onMounted as se, useTemplateRef as Ve, nextTick as pe, Teleport as ge, reactive as Be, watchEffect as Fe, useAttrs as Pe, createApp as Se, withModifiers as je, useModel as Te, mergeModels as xe, createSlots as Le } from "vue";
const Oe = ["disabled"], Ie = {
  key: 0,
  class: "apron-button__spinner"
}, De = {
  key: 1,
  class: "apron-button__icon apron-button__icon--left"
}, Ne = {
  key: 2,
  class: "apron-button__content"
}, ze = {
  key: 3,
  class: "apron-button__icon apron-button__icon--right"
}, ie = /* @__PURE__ */ T({
  __name: "Button",
  props: {
    /** 按钮变体 */
    variant: {
      type: String,
      default: "primary"
    },
    /** 按钮尺寸 */
    size: {
      type: String,
      default: "md"
    },
    /** 是否为虚线边框 */
    dashed: {
      type: Boolean,
      default: !1
    },
    /** 是否为危险按钮（红色） */
    danger: {
      type: Boolean,
      default: !1
    },
    /** 是否为加载状态 */
    loading: {
      type: Boolean,
      default: !1
    },
    /** 是否为块级按钮（宽度100%） */
    block: {
      type: Boolean,
      default: !1
    },
    /** 是否禁用 */
    disabled: {
      type: Boolean,
      default: !1
    },
    /** 是否禁用涟漪效果 */
    disableRipple: {
      type: Boolean,
      default: !1
    },
    /** 自定义类名 */
    class: {
      type: String,
      default: ""
    }
  },
  emits: ["click"],
  setup(e, { emit: n }) {
    const a = e, t = n, o = ce(), s = L(null), i = f(() => [
      "apron-button",
      `apron-button--${a.variant}`,
      `apron-button--${a.size}`,
      a.dashed && "apron-button--dashed",
      a.danger && "apron-button--danger",
      a.block && "apron-button--block",
      a.loading && "apron-button--loading",
      a.class
    ].filter(Boolean).join(" ")), h = (v) => {
      const c = s.value;
      if (!c || a.disableRipple || a.disabled || a.loading) return;
      const d = c.getBoundingClientRect(), C = Math.max(d.width, d.height), w = v.clientX - d.left - C / 2, m = v.clientY - d.top - C / 2, y = document.createElement("span");
      y.className = "apron-button__ripple", y.style.width = y.style.height = `${C}px`, y.style.left = `${w}px`, y.style.top = `${m}px`, c.appendChild(y), y.addEventListener("animationend", () => {
        y.remove();
      });
    }, p = (v) => {
      h(v), t("click", v);
    };
    return (v, c) => (l(), r("button", {
      ref_key: "buttonRef",
      ref: s,
      class: R(i.value),
      disabled: e.disabled || e.loading,
      onClick: p
    }, [
      e.loading ? (l(), r("span", Ie, [...c[0] || (c[0] = [
        g("svg", {
          viewBox: "0 0 24 24",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg"
        }, [
          g("circle", {
            cx: "12",
            cy: "12",
            r: "10",
            stroke: "currentColor",
            "stroke-width": "3",
            "stroke-linecap": "round",
            "stroke-dasharray": "31.4 31.4"
          })
        ], -1)
      ])])) : V("", !0),
      !e.loading && K(o).iconLeft ? (l(), r("span", De, [
        O(v.$slots, "iconLeft")
      ])) : V("", !0),
      K(o).default ? (l(), r("span", Ne, [
        O(v.$slots, "default")
      ])) : V("", !0),
      !e.loading && K(o).iconRight ? (l(), r("span", ze, [
        O(v.$slots, "iconRight")
      ])) : V("", !0)
    ], 10, Oe));
  }
}), qe = {
  key: 0,
  class: "apron-divider__line"
}, He = { class: "apron-divider__text" }, gl = /* @__PURE__ */ T({
  __name: "Divider",
  props: {
    /** 是否为虚线 */
    dashed: {
      type: Boolean,
      default: !1
    },
    /** 文字对齐方式 */
    align: {
      type: String,
      default: "left"
    },
    /** 自定义类名 */
    class: {
      type: String,
      default: ""
    }
  },
  setup(e) {
    const n = e, a = ce(), t = L(null), o = f(() => [
      "apron-divider",
      n.dashed && "apron-divider--dashed",
      a.default && "apron-divider--with-text",
      a.default && `apron-divider--${n.align}`,
      n.class
    ].filter(Boolean).join(" "));
    return (s, i) => (l(), r("div", {
      ref_key: "dividerRef",
      ref: t,
      class: R(o.value),
      role: "separator"
    }, [
      K(a).default ? (l(), r(G, { key: 1 }, [
        i[0] || (i[0] = g("span", { class: "apron-divider__line apron-divider__line--left" }, null, -1)),
        g("span", He, [
          O(s.$slots, "default")
        ]),
        i[1] || (i[1] = g("span", { class: "apron-divider__line apron-divider__line--right" }, null, -1))
      ], 64)) : (l(), r("span", qe))
    ], 2));
  }
}), Ke = {
  name: "InfoIcon",
  setup() {
    return () => k("svg", {
      width: "24",
      height: "24",
      viewBox: "0 0 24 24",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg"
    }, [
      k("circle", {
        cx: "12",
        cy: "12",
        r: "10",
        fill: "#4C9EEA"
      }),
      k("text", {
        x: "12",
        y: "16",
        "text-anchor": "middle",
        fill: "white",
        "font-size": "14",
        "font-weight": "600"
      }, "i")
    ]);
  }
}, Ze = {
  name: "SuccessIcon",
  setup() {
    return () => k("svg", {
      width: "24",
      height: "24",
      viewBox: "0 0 24 24",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg"
    }, [
      k("circle", {
        cx: "12",
        cy: "12",
        r: "10",
        fill: "#22c55e"
      }),
      k("path", {
        d: "M8 12L11 15L16 9",
        stroke: "white",
        "stroke-width": "2",
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
      })
    ]);
  }
}, Ge = {
  name: "WarningIcon",
  setup() {
    return () => k("svg", {
      width: "24",
      height: "24",
      viewBox: "0 0 24 24",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg"
    }, [
      k("circle", {
        cx: "12",
        cy: "12",
        r: "10",
        fill: "#f59e0b"
      }),
      k("path", {
        d: "M12 8V13",
        stroke: "white",
        "stroke-width": "2",
        "stroke-linecap": "round"
      }),
      k("circle", {
        cx: "12",
        cy: "16",
        r: "1",
        fill: "white"
      })
    ]);
  }
}, We = {
  name: "ErrorIcon",
  setup() {
    return () => k("svg", {
      width: "24",
      height: "24",
      viewBox: "0 0 24 24",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg"
    }, [
      k("circle", {
        cx: "12",
        cy: "12",
        r: "10",
        fill: "#ef4444"
      }),
      k("path", {
        d: "M9 9L15 15M15 9L9 15",
        stroke: "white",
        "stroke-width": "2",
        "stroke-linecap": "round"
      })
    ]);
  }
}, Re = {
  info: Ke,
  success: Ze,
  warning: Ge,
  error: We
}, Ye = { class: "apron-alert__icon" }, Ue = { class: "apron-alert__message" }, bl = /* @__PURE__ */ T({
  __name: "Alert",
  props: {
    /** 提示类型 */
    type: {
      type: String,
      default: "info"
    },
    /** 自定义类名 */
    class: {
      type: String,
      default: ""
    }
  },
  setup(e) {
    const n = e, a = f(() => Re[n.type]), t = f(() => [
      "apron-alert",
      `apron-alert--${n.type}`,
      "apron-alert--static",
      n.class
    ].filter(Boolean).join(" "));
    return (o, s) => (l(), r("div", {
      class: R(t.value)
    }, [
      g("span", Ye, [
        (l(), D(U(a.value)))
      ]),
      g("span", Ue, [
        O(o.$slots, "default")
      ])
    ], 2));
  }
}), Xe = ["src", "alt"], Je = {
  key: 1,
  class: "apron-avatar__content"
}, yl = /* @__PURE__ */ T({
  __name: "Avatar",
  props: {
    square: { type: Boolean, default: !1 },
    size: { default: "middle" },
    src: {},
    alt: { default: "" },
    imgProps: {},
    class: {}
  },
  setup(e) {
    const n = e, a = f(() => [
      "apron-avatar",
      `apron-avatar--${n.size}`,
      n.square && "apron-avatar--square",
      n.class
    ].filter(Boolean).join(" "));
    return (t, o) => (l(), r("span", Z({ class: a.value }, t.$attrs), [
      e.src ? (l(), r("img", Z({
        key: 0,
        src: e.src,
        alt: e.alt,
        class: "apron-avatar__image"
      }, e.imgProps), null, 16, Xe)) : (l(), r("span", Je, [
        O(t.$slots, "default")
      ]))
    ], 16));
  }
}), Cl = /* @__PURE__ */ T({
  __name: "AvatarGroup",
  props: {
    class: {}
  },
  setup(e) {
    const n = e, a = f(() => [
      "apron-avatar-group",
      n.class
    ].filter(Boolean).join(" "));
    return (t, o) => (l(), r("div", Z({ class: a.value }, t.$attrs), [
      O(t.$slots, "default")
    ], 16));
  }
}), wl = /* @__PURE__ */ T({
  __name: "Badge",
  props: {
    dot: { type: Boolean, default: !1 },
    count: {},
    overflowCount: { default: 99 },
    content: {},
    class: {}
  },
  setup(e) {
    const n = e, a = f(() => [
      "apron-badge",
      n.class
    ].filter(Boolean).join(" ")), t = f(() => {
      if (n.dot)
        return () => k("sup", { class: "apron-badge__dot" });
      if (n.content !== void 0)
        return () => k("sup", { class: "apron-badge__content" }, n.content);
      if (n.count !== void 0 && n.count > 0) {
        const o = n.count > n.overflowCount ? `${n.overflowCount}+` : n.count, s = String(o).length > 1;
        return () => k(
          "sup",
          {
            class: [
              "apron-badge__count",
              s && "apron-badge__count--multi"
            ].filter(Boolean).join(" ")
          },
          o
        );
      }
      return () => null;
    });
    return (o, s) => (l(), r("span", Z({ class: a.value }, o.$attrs), [
      O(o.$slots, "default"),
      (l(), D(U(t.value)))
    ], 16));
  }
}), Qe = { class: "apron-tag__content" }, _l = /* @__PURE__ */ T({
  __name: "Tag",
  props: {
    variant: { default: "default" },
    closable: { type: Boolean, default: !1 },
    class: {}
  },
  emits: ["close"],
  setup(e, { emit: n }) {
    const a = e, t = n, o = f(() => [
      "apron-tag",
      `apron-tag--${a.variant}`,
      a.closable && "apron-tag--closable",
      a.class
    ].filter(Boolean).join(" ")), s = (i) => {
      i.stopPropagation(), t("close");
    };
    return (i, h) => (l(), r("span", Z({ class: o.value }, i.$attrs), [
      g("span", Qe, [
        O(i.$slots, "default")
      ]),
      e.closable ? (l(), r("button", {
        key: 0,
        type: "button",
        class: "apron-tag__close",
        "aria-label": "关闭",
        onClick: s
      }, [...h[0] || (h[0] = [
        g("svg", {
          width: "14",
          height: "14",
          viewBox: "0 0 14 14",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg"
        }, [
          g("g", { clipPath: "url(#clip0_tag_close)" }, [
            g("path", {
              d: "M10.1445 2.04844L6.99709 5.19586L3.85229 2.05105C3.73422 1.93259 3.59397 1.83856 3.43954 1.77434C3.28511 1.71013 3.11954 1.67698 2.95229 1.6768C2.78504 1.67661 2.6194 1.7094 2.46483 1.77328C2.31027 1.83716 2.16981 1.93089 2.05149 2.04909C1.93327 2.16742 1.83955 2.3079 1.77568 2.46248C1.71182 2.61707 1.67906 2.78273 1.67928 2.94999C1.6795 3.11725 1.7127 3.28282 1.77698 3.43724C1.84126 3.59165 1.93536 3.73188 2.05388 3.84989L5.20065 6.99666L2.0517 10.1456C1.81245 10.3847 1.67797 10.7091 1.67785 11.0474C1.67773 11.3857 1.81197 11.7101 2.05105 11.9495C2.16943 12.0685 2.3101 12.163 2.46503 12.2276C2.61996 12.2922 2.7861 12.3256 2.95396 12.326C3.12146 12.3269 3.28748 12.2946 3.44247 12.231C3.59747 12.1675 3.73837 12.074 3.85708 11.9558L7.00843 8.80443L10.1508 11.9468C10.3998 12.1958 10.7241 12.3225 11.0498 12.3221C11.2171 12.3225 11.3827 12.2898 11.5373 12.2259C11.6918 12.162 11.8322 12.0681 11.9503 11.9497C12.0686 11.8314 12.1624 11.6909 12.2263 11.5363C12.2903 11.3817 12.3232 11.2161 12.3231 11.0488C12.323 10.8815 12.29 10.7158 12.2259 10.5613C12.1618 10.4068 12.0678 10.2664 11.9495 10.1482L8.80683 7.0056L11.9543 3.85818C12.452 3.36039 12.4485 2.54971 11.9505 2.05214C11.4528 1.55479 10.6419 1.55109 10.1445 2.04844Z",
              fill: "currentColor"
            })
          ]),
          g("defs", null, [
            g("clipPath", { id: "clip0_tag_close" }, [
              g("rect", {
                width: "14",
                height: "14",
                fill: "white"
              })
            ])
          ])
        ], -1)
      ])])) : V("", !0)
    ], 16));
  }
}), et = { class: "apron-empty__icon" }, tt = { class: "apron-empty__text" }, kl = /* @__PURE__ */ T({
  __name: "Empty",
  props: {
    text: { default: "暂无数据" },
    class: {}
  },
  setup(e) {
    const n = e, a = f(() => [
      "apron-empty",
      n.class
    ].filter(Boolean).join(" "));
    return (t, o) => (l(), r("div", Z({ class: a.value }, t.$attrs), [
      g("span", et, [
        O(t.$slots, "icon", {}, () => [
          o[0] || (o[0] = g("svg", {
            width: "40",
            height: "40",
            viewBox: "0 0 40 40",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
          }, [
            g("g", { clipPath: "url(#clip0_empty_icon)" }, [
              g("path", {
                d: "M33.4219 16.6875H6.58203C6.08594 16.6875 5.62891 16.957 5.38672 17.3906L0.171875 26.7461C0.0585938 26.9492 0 27.1797 0 27.4141V38.6289C0 39.3867 0.613281 40 1.37109 40H38.6328C39.3906 40 40.0039 39.3867 40.0039 38.6289V27.4141C40.0039 27.1797 39.9453 26.9531 39.832 26.7461L34.6172 17.3906C34.375 16.957 33.918 16.6875 33.4219 16.6875ZM26.3047 27.1719C25.6602 27.1719 25.1016 27.6211 24.9648 28.2539C24.4688 30.5391 22.4336 32.25 19.9961 32.25C17.5586 32.25 15.5234 30.5391 15.0273 28.2539C14.8906 27.625 14.332 27.1719 13.6875 27.1719H4.64844C3.61719 27.1719 2.95703 26.0781 3.43359 25.1641L6.625 19.0781C6.86328 18.625 7.32812 18.3438 7.83984 18.3438H32.1523C32.6602 18.3438 33.1289 18.625 33.3672 19.0781L36.5586 25.1641C37.0352 26.0781 36.375 27.1719 35.3438 27.1719H26.3047ZM32.0273 8.18359C31.9883 8.11328 31.9453 8.03906 31.9023 7.96875C31.5195 7.32031 30.6875 7.10156 30.0352 7.47656L25.332 10.1953C24.668 10.5781 24.4453 11.4297 24.8398 12.0859C24.875 12.1406 24.9062 12.1992 24.9375 12.2578C25.3086 12.9219 26.1563 13.1484 26.8125 12.7656L31.5234 10.0508C32.1758 9.67187 32.3984 8.83984 32.0273 8.18359ZM14.6641 10.1992L9.96094 7.48438C9.30859 7.10938 8.47656 7.32812 8.09375 7.97656C8.05078 8.04687 8.01172 8.11719 7.96875 8.19141C7.59766 8.84766 7.82031 9.67969 8.47266 10.0586L13.1758 12.7734C13.8359 13.1523 14.6836 12.9297 15.0508 12.2617C15.082 12.2031 15.1172 12.1484 15.1484 12.0898C15.5469 11.4336 15.3242 10.582 14.6641 10.1992ZM20 9.34766H20.0977C20.8594 9.35938 21.4844 8.74219 21.4844 7.97656V2.54688C21.4844 1.79297 20.875 1.18359 20.125 1.17578H19.875C19.125 1.18359 18.5156 1.79687 18.5156 2.54688V7.97656C18.5156 8.73828 19.1367 9.35938 19.9023 9.34766H20Z",
                fill: "currentColor"
              })
            ]),
            g("defs", null, [
              g("clipPath", { id: "clip0_empty_icon" }, [
                g("rect", {
                  width: "40",
                  height: "40",
                  fill: "white"
                })
              ])
            ])
          ], -1))
        ])
      ]),
      g("span", tt, [
        O(t.$slots, "default", {}, () => [
          Y(E(e.text), 1)
        ])
      ])
    ], 16));
  }
}), $l = /* @__PURE__ */ T({
  __name: "Card",
  props: {
    class: {}
  },
  setup(e) {
    const n = e, a = f(() => [
      "apron-card",
      n.class
    ].filter(Boolean).join(" "));
    return (t, o) => (l(), r("div", Z({ class: a.value }, t.$attrs), [
      O(t.$slots, "default")
    ], 16));
  }
}), at = {
  key: 0,
  class: "apron-card__header-title"
}, nt = {
  key: 1,
  class: "apron-card__header-extra"
}, xl = /* @__PURE__ */ T({
  __name: "CardHeader",
  props: {
    title: {},
    extra: {},
    class: {}
  },
  setup(e) {
    const n = ce(), a = e, t = f(() => [
      "apron-card__header",
      a.class
    ].filter(Boolean).join(" "));
    return (o, s) => (l(), r("div", Z({ class: t.value }, o.$attrs), [
      e.title || K(n).title ? (l(), r("div", at, [
        O(o.$slots, "title", {}, () => [
          Y(E(e.title), 1)
        ])
      ])) : V("", !0),
      O(o.$slots, "default"),
      e.extra || K(n).extra ? (l(), r("div", nt, [
        O(o.$slots, "extra", {}, () => [
          Y(E(e.extra), 1)
        ])
      ])) : V("", !0)
    ], 16));
  }
}), Bl = /* @__PURE__ */ T({
  __name: "CardBody",
  props: {
    class: {}
  },
  setup(e) {
    const n = e, a = f(() => [
      "apron-card__body",
      n.class
    ].filter(Boolean).join(" "));
    return (t, o) => (l(), r("div", Z({ class: a.value }, t.$attrs), [
      O(t.$slots, "default")
    ], 16));
  }
}), Ll = /* @__PURE__ */ T({
  __name: "CardFooter",
  props: {
    class: {}
  },
  setup(e) {
    const n = e, a = f(() => [
      "apron-card__footer",
      n.class
    ].filter(Boolean).join(" "));
    return (t, o) => (l(), r("div", Z({ class: a.value }, t.$attrs), [
      O(t.$slots, "default")
    ], 16));
  }
}), lt = { class: "apron-calendar__header" }, ot = {
  class: "apron-calendar__month",
  "aria-live": "polite"
}, st = ["aria-label"], it = ["data-calendar-date", "disabled", "aria-disabled", "aria-pressed", "aria-label", "title", "onClick"], rt = { class: "apron-calendar__day-label" }, ct = {
  key: 0,
  class: "apron-calendar__day-reason"
}, Ml = /* @__PURE__ */ T({
  __name: "Calendar",
  props: {
    month: {},
    selectionMode: { default: "none" },
    value: {},
    defaultValue: { default: null },
    availableDates: {},
    disabledDates: { default: () => [] },
    showToday: { type: Boolean, default: !1 },
    fullWidth: { type: Boolean, default: !1 },
    class: {}
  },
  emits: ["change", "monthChange"],
  setup(e, { emit: n }) {
    const a = e, t = n, o = ["日", "一", "二", "三", "四", "五", "六"], s = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()), i = (x) => new Date(x.getFullYear(), x.getMonth(), 1), h = (x, I) => s(x).getTime() === s(I).getTime(), p = L(i(a.month ?? /* @__PURE__ */ new Date())), v = L(a.defaultValue), c = L(null);
    X(() => a.month, (x) => {
      x && (p.value = i(x));
    }), X(() => a.defaultValue, (x) => {
      a.value === void 0 && (v.value = x);
    });
    const d = f(() => p.value.getFullYear()), C = f(() => p.value.getMonth()), w = f(() => Math.ceil((new Date(d.value, C.value, 1).getDay() + new Date(d.value, C.value + 1, 0).getDate()) / 7)), m = f(() => {
      const x = new Date(d.value, C.value, 1), I = new Date(x.getFullYear(), x.getMonth(), 1 - x.getDay());
      return Array.from({ length: w.value * 7 }, (N, J) => new Date(I.getFullYear(), I.getMonth(), I.getDate() + J));
    }), y = f(() => a.value === void 0 ? v.value : a.value), S = f(() => ["apron-calendar", a.fullWidth && "apron-calendar--full-width", a.class].filter(Boolean));
    function j(x) {
      const I = new Date(d.value, C.value + x, 1);
      p.value = I, t("monthChange", I);
    }
    function z(x) {
      return x instanceof Date ? [s(x), s(x)] : [s(x.start), s(x.end)];
    }
    function q(x, I) {
      const [N, J] = z(I);
      return s(x) >= N && s(x) <= J;
    }
    function A(x) {
      return a.disabledDates.find((I) => q(x, I));
    }
    function M(x) {
      const I = A(x);
      if (I) return I instanceof Date ? "此日期不可选" : I.reason || "此日期不可选";
      if (a.availableDates && !a.availableDates.some((N) => q(x, N))) return "此日期不在可选范围内";
    }
    function H(x) {
      return !!M(x);
    }
    function P(x) {
      return !!(x && !(x instanceof Date));
    }
    function u(x) {
      const I = y.value;
      if (!P(I)) return !1;
      const N = s(x).getTime();
      return N > s(I.start).getTime() && N < s(I.end).getTime();
    }
    function B(x) {
      const I = y.value;
      return !!(I && (I instanceof Date ? h(I, x) : h(I.start, x) || h(I.end, x) || u(x)));
    }
    function b(x) {
      const I = x.getMonth() === C.value, N = A(x), J = B(x), oe = y.value, he = P(oe) && s(x) >= s(oe.start) && s(x) <= s(oe.end) && !h(oe.start, oe.end);
      return [
        "apron-calendar__day",
        !I && "apron-calendar__day--outside",
        a.showToday && h(x, /* @__PURE__ */ new Date()) && "apron-calendar__day--today",
        J && "apron-calendar__day--selected",
        u(x) && "apron-calendar__day--in-range",
        he && "apron-calendar__day--range-segment",
        he && P(oe) && h(x, oe.start) && "apron-calendar__day--range-start",
        he && P(oe) && h(x, oe.end) && "apron-calendar__day--range-end",
        H(x) && "apron-calendar__day--disabled",
        N && "apron-calendar__day--unavailable",
        N && !(N instanceof Date) && N.active && "apron-calendar__day--unavailable-active",
        a.selectionMode === "none" && I && "apron-calendar__day--display-current",
        a.selectionMode === "none" && !I && "apron-calendar__day--display-outside"
      ].filter(Boolean);
    }
    function $(x) {
      return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
    }
    function _(x) {
      const I = M(x);
      return `${x.getFullYear()}年${x.getMonth() + 1}月${x.getDate()}日${I ? `，${I}` : ""}`;
    }
    function F(x) {
      a.value === void 0 && (v.value = x), t("change", x);
    }
    function W(x) {
      if (a.selectionMode === "none" || H(x)) return;
      if (a.selectionMode === "single") {
        F(x);
        return;
      }
      if (!c.value) {
        c.value = x, F({ start: x, end: x });
        return;
      }
      const I = x < c.value ? x : c.value, N = x < c.value ? c.value : x;
      for (let J = s(I); J <= N; J = new Date(J.getFullYear(), J.getMonth(), J.getDate() + 1)) if (H(J)) return;
      F({ start: I, end: N }), c.value = null;
    }
    return (x, I) => (l(), r("div", {
      class: R(S.value)
    }, [
      g("div", lt, [
        g("button", {
          type: "button",
          class: "apron-calendar__nav",
          "aria-label": "上个月",
          onClick: I[0] || (I[0] = (N) => j(-1))
        }, [...I[2] || (I[2] = [
          g("svg", {
            viewBox: "0 0 20 20",
            "aria-hidden": "true"
          }, [
            g("path", { d: "m12.5 4.5-5.5 5.5 5.5 5.5" })
          ], -1)
        ])]),
        g("div", ot, E(d.value) + "年 " + E(C.value + 1) + "月", 1),
        g("button", {
          type: "button",
          class: "apron-calendar__nav",
          "aria-label": "下个月",
          onClick: I[1] || (I[1] = (N) => j(1))
        }, [...I[3] || (I[3] = [
          g("svg", {
            viewBox: "0 0 20 20",
            "aria-hidden": "true"
          }, [
            g("path", { d: "m7.5 4.5 5.5 5.5-5.5 5.5" })
          ], -1)
        ])])
      ]),
      g("div", {
        class: "apron-calendar__grid",
        role: "grid",
        "aria-label": `${d.value}年${C.value + 1}月`
      }, [
        (l(), r(G, null, ae(o, (N) => g("div", {
          key: N,
          class: "apron-calendar__weekday",
          role: "columnheader"
        }, E(N), 1)), 64)),
        (l(!0), r(G, null, ae(m.value, (N) => {
          var J, oe;
          return l(), r("button", {
            key: N.getTime(),
            type: "button",
            role: "gridcell",
            "data-calendar-date": $(N),
            class: R(b(N)),
            disabled: H(N),
            "aria-disabled": e.selectionMode === "none" || H(N),
            "aria-pressed": B(N),
            "aria-label": _(N),
            title: M(N),
            onClick: (he) => W(N)
          }, [
            g("span", rt, E(N.getDate()), 1),
            (J = A(N)) != null && J.reason ? (l(), r("span", ct, E((oe = A(N)) == null ? void 0 : oe.reason), 1)) : V("", !0)
          ], 10, it);
        }), 128))
      ], 8, st)
    ], 2));
  }
}), ut = ["tabindex", "aria-expanded", "aria-disabled"], dt = { class: "apron-cascader__suffix" }, pt = {
  key: 0,
  width: "20",
  height: "20",
  viewBox: "0 0 20 20",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg",
  class: "apron-cascader__loading-icon"
}, vt = {
  key: 0,
  class: "apron-cascader__dropdown",
  role: "listbox"
}, ft = { class: "apron-cascader__columns" }, ht = { class: "apron-cascader__options" }, mt = ["aria-selected", "aria-disabled", "onClick"], gt = { class: "apron-cascader__option-label" }, Al = /* @__PURE__ */ T({
  __name: "Cascader",
  props: {
    value: {},
    defaultValue: {},
    options: { default: () => [] },
    placeholder: { default: "Placeholder goes here" },
    disabled: { type: Boolean },
    loading: { type: Boolean },
    inflow: { type: Boolean },
    onChange: {},
    className: {},
    onOpenChange: {},
    separator: { default: " / " },
    changeOnSelect: { type: Boolean, default: !1 }
  },
  emits: ["update:value", "change", "openChange"],
  setup(e, { expose: n, emit: a }) {
    const t = e, o = a, s = L(null), i = L(!1), h = L(t.defaultValue || []), p = L([]), v = f(() => t.value !== void 0), c = f(() => v.value ? t.value : h.value), d = f(() => c.value.length > 0), C = f(() => i.value || d.value), w = f(() => [
      "apron-cascader",
      C.value && "apron-cascader--active",
      i.value && "apron-cascader--open",
      t.disabled && "apron-cascader--disabled",
      t.loading && "apron-cascader--loading",
      t.inflow && "apron-cascader--inflow",
      t.className
    ].filter(Boolean).join(" ")), m = (u, B) => {
      const b = [];
      let $ = u;
      for (const _ of B) {
        const F = $.find((W) => W.value === _);
        if (F)
          b.push(F), $ = F.children || [];
        else
          break;
      }
      return b;
    }, y = (u, B) => {
      const b = [u];
      let $ = u;
      for (const _ of B) {
        const F = $.find((W) => W.value === _);
        if (F != null && F.children && F.children.length > 0)
          b.push(F.children), $ = F.children;
        else
          break;
      }
      return b;
    }, S = f(
      () => m(t.options || [], c.value)
    ), j = f(() => S.value.length === 0 ? "" : S.value.map((u) => u.label).join(t.separator)), z = f(
      () => y(t.options || [], p.value)
    ), q = () => {
      var B;
      if (t.disabled || t.loading) return;
      const u = !i.value;
      i.value = u, (B = t.onOpenChange) == null || B.call(t, u), o("openChange", u);
    }, A = (u, B) => {
      var F, W;
      if (u.disabled) return;
      const b = [...p.value.slice(0, B), u.value];
      p.value = b;
      const $ = m(t.options || [], b), _ = u.children && u.children.length > 0;
      (!_ || t.changeOnSelect) && (v.value || (h.value = b), o("update:value", b), o("change", b, $), (F = t.onChange) == null || F.call(t, b, $), _ || (i.value = !1, (W = t.onOpenChange) == null || W.call(t, !1), o("openChange", !1)));
    }, M = (u, B) => c.value[B] === u.value && B === c.value.length - 1, H = (u) => {
      var B, b, $;
      if (!(t.disabled || t.loading))
        switch (u.key) {
          case "Enter":
          case " ":
            u.preventDefault(), q();
            break;
          case "Escape":
            i.value = !1, (B = t.onOpenChange) == null || B.call(t, !1), o("openChange", !1);
            break;
          case "ArrowDown":
            u.preventDefault(), i.value || (i.value = !0, (b = t.onOpenChange) == null || b.call(t, !0), o("openChange", !0));
            break;
          case "ArrowUp":
            u.preventDefault(), i.value && (i.value = !1, ($ = t.onOpenChange) == null || $.call(t, !1), o("openChange", !1));
            break;
        }
    }, P = (u) => {
      var B;
      s.value && !s.value.contains(u.target) && (i.value = !1, (B = t.onOpenChange) == null || B.call(t, !1), o("openChange", !1));
    };
    return X(i, (u) => {
      u ? (p.value = c.value, document.addEventListener("mousedown", P)) : document.removeEventListener("mousedown", P);
    }), ee(() => {
      document.removeEventListener("mousedown", P);
    }), n({
      close: () => {
        var u;
        i.value = !1, (u = t.onOpenChange) == null || u.call(t, !1), o("openChange", !1);
      }
    }), (u, B) => (l(), r("div", Z({
      class: w.value,
      ref_key: "containerRef",
      ref: s
    }, u.$attrs, {
      tabindex: e.disabled || e.loading ? -1 : 0,
      role: "combobox",
      "aria-expanded": i.value,
      "aria-haspopup": "listbox",
      "aria-disabled": e.disabled,
      onKeydown: H
    }), [
      g("div", {
        class: "apron-cascader__trigger",
        onClick: q
      }, [
        g("span", {
          class: R([
            "apron-cascader__value",
            { "apron-cascader__value--placeholder": !d.value }
          ])
        }, E(j.value || e.placeholder), 3),
        g("span", dt, [
          e.loading ? (l(), r("svg", pt, [...B[0] || (B[0] = [
            Ae('<path d="M10 2V5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path><path d="M10 15V18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.3"></path><path d="M4.34 4.34L6.46 6.46" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.9"></path><path d="M13.54 13.54L15.66 15.66" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.4"></path><path d="M2 10H5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.8"></path><path d="M15 10H18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.5"></path><path d="M4.34 15.66L6.46 13.54" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.7"></path><path d="M13.54 6.46L15.66 4.34" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.6"></path>', 8)
          ])])) : (l(), r("svg", {
            key: 1,
            width: "20",
            height: "20",
            viewBox: "0 0 20 20",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            class: R(["apron-cascader__arrow", { "apron-cascader__arrow--open": i.value }])
          }, [...B[1] || (B[1] = [
            g("path", {
              d: "M5 7.5L10 12.5L15 7.5",
              stroke: "currentColor",
              "stroke-width": "1.5",
              "stroke-linecap": "round",
              "stroke-linejoin": "round"
            }, null, -1)
          ])], 2))
        ])
      ]),
      i.value && !e.loading ? (l(), r("div", vt, [
        g("div", ft, [
          (l(!0), r(G, null, ae(z.value, (b, $) => (l(), r("div", {
            key: $,
            class: "apron-cascader__column"
          }, [
            g("div", ht, [
              (l(!0), r(G, null, ae(b, (_) => (l(), r("div", {
                key: _.value,
                class: R([
                  "apron-cascader__option",
                  {
                    "apron-cascader__option--expanded": p.value[$] === _.value,
                    "apron-cascader__option--selected": M(_, $),
                    "apron-cascader__option--disabled": _.disabled
                  }
                ]),
                role: "option",
                "aria-selected": p.value[$] === _.value,
                "aria-disabled": _.disabled,
                onClick: (F) => A(_, $)
              }, [
                g("span", gt, E(_.label), 1)
              ], 10, mt))), 128))
            ])
          ]))), 128))
        ])
      ])) : V("", !0)
    ], 16, ut));
  }
}), bt = { class: "apron-checkbox__input-wrapper" }, yt = ["checked", "disabled", "value"], Ct = { class: "apron-checkbox__box" }, wt = {
  key: 0,
  class: "apron-checkbox__icon apron-checkbox__icon--indeterminate",
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, _t = {
  key: 1,
  class: "apron-checkbox__icon apron-checkbox__icon--check",
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, kt = /* @__PURE__ */ T({
  inheritAttrs: !1,
  __name: "Checkbox",
  props: {
    checked: { type: Boolean },
    defaultChecked: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    indeterminate: { type: Boolean, default: !1 },
    value: {},
    label: {},
    labelClickable: { type: Boolean, default: !1 },
    class: {}
  },
  emits: ["update:checked", "change"],
  setup(e, { expose: n, emit: a }) {
    const t = e, o = a, s = L(null), h = `apron-checkbox-${ke()}`, p = L(t.defaultChecked), v = f(() => t.checked !== void 0), c = f(() => v.value ? t.checked : p.value), d = f(() => [
      "apron-checkbox",
      t.disabled && "apron-checkbox--disabled",
      c.value && "apron-checkbox--checked",
      t.indeterminate && "apron-checkbox--indeterminate",
      !t.labelClickable && "apron-checkbox--label-not-clickable",
      t.class
    ].filter(Boolean).join(" ")), C = (m) => {
      const y = m.target;
      t.disabled || (v.value || (p.value = y.checked), o("update:checked", y.checked), o("change", y.checked, m));
    }, w = (m) => {
      if (!t.labelClickable) {
        const y = m.target;
        y.tagName === "A" || y.closest("a") ? m.stopPropagation() : m.preventDefault();
      }
    };
    return n({
      focus: () => {
        var m;
        return (m = s.value) == null ? void 0 : m.focus();
      },
      blur: () => {
        var m;
        return (m = s.value) == null ? void 0 : m.blur();
      },
      checked: c
    }), (m, y) => (l(), r("label", {
      class: R(d.value),
      for: h
    }, [
      g("span", bt, [
        g("input", Z({
          ref_key: "inputRef",
          ref: s,
          type: "checkbox",
          id: h,
          class: "apron-checkbox__input",
          checked: c.value,
          disabled: e.disabled,
          value: e.value,
          onChange: C
        }, m.$attrs), null, 16, yt),
        g("span", Ct, [
          e.indeterminate ? (l(), r("svg", wt, [...y[0] || (y[0] = [
            g("line", {
              x1: "6",
              y1: "12",
              x2: "18",
              y2: "12",
              stroke: "currentColor",
              "stroke-width": "3",
              "stroke-linecap": "round"
            }, null, -1)
          ])])) : (l(), r("svg", _t, [...y[1] || (y[1] = [
            g("path", {
              d: "M5 12.5L10 17.5L19 6.5",
              stroke: "currentColor",
              "stroke-width": "3",
              "stroke-linecap": "round",
              "stroke-linejoin": "round"
            }, null, -1)
          ])]))
        ])
      ]),
      m.$slots.default ? (l(), r("span", {
        key: 0,
        class: "apron-checkbox__label",
        onClick: w
      }, [
        O(m.$slots, "default")
      ])) : V("", !0)
    ], 2));
  }
}), Vl = /* @__PURE__ */ T({
  __name: "CheckboxGroup",
  props: {
    value: {},
    defaultValue: { default: () => [] },
    options: {},
    disabled: { type: Boolean, default: !1 },
    direction: { default: "horizontal" },
    onChange: {},
    class: {},
    labelClickable: { type: Boolean, default: !0 }
  },
  emits: ["update:value", "change"],
  setup(e, { emit: n }) {
    const a = e, t = n, o = L(a.defaultValue || []), s = f(() => a.value !== void 0), i = f(
      () => s.value ? a.value : o.value
    ), h = f(() => [
      "apron-checkbox-group",
      `apron-checkbox-group--${a.direction}`,
      a.class
    ].filter(Boolean).join(" ")), p = f(() => a.options ? a.options.map((c) => typeof c == "string" || typeof c == "number" ? { label: String(c), value: c } : c) : []), v = (c, d) => {
      var w;
      let C;
      d ? C = [...i.value, c] : C = i.value.filter((m) => m !== c), s.value || (o.value = C), t("update:value", C), t("change", C), (w = a.onChange) == null || w.call(a, C);
    };
    return fe("checkboxGroup", {
      value: i,
      disabled: f(() => a.disabled),
      labelClickable: f(() => a.labelClickable),
      onChange: v
    }), (c, d) => (l(), r("div", {
      class: R(h.value),
      role: "group"
    }, [
      e.options ? (l(!0), r(G, { key: 0 }, ae(p.value, (C) => (l(), D(kt, {
        key: String(C.value),
        value: C.value,
        checked: i.value.includes(C.value),
        disabled: e.disabled || C.disabled,
        "label-clickable": e.labelClickable,
        onChange: (w) => v(C.value, w)
      }, {
        default: ne(() => [
          Y(E(C.label), 1)
        ]),
        _: 2
      }, 1032, ["value", "checked", "disabled", "label-clickable", "onChange"]))), 128)) : O(c.$slots, "default", {}, void 0, void 0, 1)
    ], 2));
  }
}), Sl = /* @__PURE__ */ T({
  __name: "Collapse",
  props: {
    accordion: { type: Boolean, default: !1 },
    defaultActiveKeys: { default: () => [] },
    class: {}
  },
  setup(e, { expose: n }) {
    const a = e, t = L(a.defaultActiveKeys), o = (i) => {
      t.value = a.accordion ? t.value.includes(i) ? [] : [i] : t.value.includes(i) ? t.value.filter((h) => h !== i) : [...t.value, i];
    }, s = f(() => [
      "apron-collapse",
      a.class
    ].filter(Boolean).join(" "));
    return fe("collapseContext", {
      activeKeys: t,
      toggleItem: o
    }), n({
      activeKeys: t,
      toggleItem: o
    }), (i, h) => (l(), r("div", Z({ class: s.value }, i.$attrs), [
      O(i.$slots, "default")
    ], 16));
  }
}), $t = ["tabindex", "aria-expanded", "aria-disabled"], xt = { class: "apron-collapse-item__title" }, Bt = { class: "apron-collapse-item__content" }, Lt = { class: "apron-collapse-item__body" }, Tl = /* @__PURE__ */ T({
  __name: "CollapseItem",
  props: {
    itemKey: {},
    title: {},
    disabled: { type: Boolean, default: !1 },
    class: {}
  },
  setup(e, { expose: n }) {
    const a = e, t = ue("collapseContext");
    if (!t)
      throw new Error("CollapseItem must be used within a Collapse component");
    const { activeKeys: o, toggleItem: s } = t, i = f(() => o.value.includes(a.itemKey)), h = f(() => [
      "apron-collapse-item",
      i.value && "apron-collapse-item--active",
      a.disabled && "apron-collapse-item--disabled",
      a.class
    ].filter(Boolean).join(" ")), p = () => {
      a.disabled || s(a.itemKey);
    }, v = (c) => {
      (c.key === "Enter" || c.key === " ") && (c.preventDefault(), p());
    };
    return n({
      itemKey: a.itemKey,
      isActive: i
    }), (c, d) => (l(), r("div", Z({ class: h.value }, c.$attrs), [
      g("div", {
        class: "apron-collapse-item__header",
        onClick: p,
        tabindex: e.disabled ? -1 : 0,
        "aria-expanded": i.value,
        "aria-disabled": e.disabled,
        onKeydown: v
      }, [
        d[0] || (d[0] = g("span", { class: "apron-collapse-item__arrow" }, [
          g("svg", {
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2",
            "stroke-linecap": "round",
            "stroke-linejoin": "round"
          }, [
            g("polyline", { points: "9 18 15 12 9 6" })
          ])
        ], -1)),
        g("span", xt, [
          O(c.$slots, "title", {}, () => [
            Y(E(e.title), 1)
          ])
        ])
      ], 40, $t),
      g("div", Bt, [
        g("div", Lt, [
          O(c.$slots, "default")
        ])
      ])
    ], 16));
  }
}), Mt = ["aria-expanded", "aria-disabled"], At = { class: "apron-datepicker__suffix" }, Vt = {
  key: 0,
  width: "20",
  height: "20",
  viewBox: "0 0 20 20",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg",
  class: "apron-datepicker__loading-icon"
}, St = {
  key: 0,
  class: "apron-datepicker__dropdown",
  role: "listbox"
}, Tt = { class: "apron-datepicker__options" }, Rt = ["aria-selected", "onClick"], Et = ["aria-selected", "aria-disabled", "onClick"], Ft = ["aria-selected", "aria-disabled", "onClick"], Pt = { class: "apron-datepicker__tabs" }, Rl = /* @__PURE__ */ T({
  __name: "DatePicker",
  props: {
    value: {},
    defaultValue: { default: () => ({}) },
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    inflow: { type: Boolean, default: !1 },
    onChange: {},
    className: {},
    onOpenChange: {},
    yearStart: { default: 2020 },
    yearEnd: { default: 2030 },
    yearLabel: { default: "年" },
    monthLabel: { default: "月" },
    dayLabel: { default: "日" },
    monthLabels: { default: () => ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"] }
  },
  emits: ["update:value", "change", "open-change"],
  setup(e, { expose: n, emit: a }) {
    const t = e, o = a, s = L(null), i = L(!1), h = L("year"), p = L(t.defaultValue), v = f(() => t.value !== void 0), c = f(() => v.value ? t.value : p.value), d = f(
      () => c.value.year !== void 0 || c.value.month !== void 0 || c.value.day !== void 0
    ), C = f(() => [
      "apron-datepicker",
      m.value && "apron-datepicker--active",
      i.value && "apron-datepicker--open",
      t.disabled && "apron-datepicker--disabled",
      t.loading && "apron-datepicker--loading",
      t.inflow && "apron-datepicker--inflow",
      t.className
    ].filter(Boolean).join(" ")), w = f(() => {
      const b = c.value.year ? String(c.value.year) : "----", $ = c.value.month ? String(c.value.month).padStart(2, "0") : "--", _ = c.value.day ? String(c.value.day).padStart(2, "0") : "--";
      return `${b} / ${$} / ${_}`;
    }), m = f(() => i.value || d.value), y = f(() => {
      const b = [];
      for (let $ = t.yearStart; $ <= t.yearEnd; $++)
        b.push($);
      return b;
    }), S = f(() => Array.from({ length: 12 }, (b, $) => $ + 1)), j = (b, $) => new Date(b, $, 0).getDate(), z = f(() => {
      const b = c.value.year || (/* @__PURE__ */ new Date()).getFullYear(), $ = c.value.month || 1, _ = j(b, $);
      return Array.from({ length: _ }, (F, W) => W + 1);
    }), q = () => {
      var $;
      if (t.disabled || t.loading) return;
      const b = !i.value;
      i.value = b, ($ = t.onOpenChange) == null || $.call(t, b), o("open-change", b);
    }, A = (b) => {
      h.value = b;
    }, M = (b) => {
      var _;
      const $ = { ...c.value, year: b };
      v.value || (p.value = $), o("update:value", $), o("change", $), (_ = t.onChange) == null || _.call(t, $), h.value = "month";
    }, H = (b) => {
      var _;
      const $ = { ...c.value, month: b };
      v.value || (p.value = $), o("update:value", $), o("change", $), (_ = t.onChange) == null || _.call(t, $), h.value = "day";
    }, P = (b) => {
      var _, F;
      const $ = { ...c.value, day: b };
      v.value || (p.value = $), o("update:value", $), o("change", $), (_ = t.onChange) == null || _.call(t, $), i.value = !1, (F = t.onOpenChange) == null || F.call(t, !1), o("open-change", !1);
    }, u = (b) => {
      var $, _, F;
      if (!(t.disabled || t.loading))
        switch (b.key) {
          case "Enter":
          case " ":
            b.preventDefault(), q();
            break;
          case "Escape":
            i.value = !1, ($ = t.onOpenChange) == null || $.call(t, !1), o("open-change", !1);
            break;
          case "ArrowDown":
            b.preventDefault(), i.value || (i.value = !0, (_ = t.onOpenChange) == null || _.call(t, !0), o("open-change", !0));
            break;
          case "ArrowUp":
            b.preventDefault(), i.value && (i.value = !1, (F = t.onOpenChange) == null || F.call(t, !1), o("open-change", !1));
            break;
        }
    }, B = (b) => {
      var $;
      s.value && !s.value.contains(b.target) && (i.value = !1, ($ = t.onOpenChange) == null || $.call(t, !1), o("open-change", !1));
    };
    return X(i, (b) => {
      b ? (c.value.year ? c.value.month ? c.value.day ? h.value = "year" : h.value = "day" : h.value = "month" : h.value = "year", document.addEventListener("mousedown", B)) : document.removeEventListener("mousedown", B);
    }), ee(() => {
      document.removeEventListener("mousedown", B);
    }), n({
      close: () => {
        var b;
        i.value = !1, (b = t.onOpenChange) == null || b.call(t, !1), o("open-change", !1);
      }
    }), (b, $) => (l(), r("div", Z({
      class: C.value,
      ref_key: "containerRef",
      ref: s
    }, b.$attrs, {
      tabindex: "0",
      role: "combobox",
      "aria-expanded": i.value,
      "aria-haspopup": "listbox",
      "aria-disabled": e.disabled,
      onKeydown: u
    }), [
      g("div", {
        class: "apron-datepicker__trigger",
        onClick: q
      }, [
        g("span", {
          class: R([
            "apron-datepicker__value",
            { "apron-datepicker__value--placeholder": !d.value }
          ])
        }, E(w.value), 3),
        g("span", At, [
          e.loading ? (l(), r("svg", Vt, [...$[3] || ($[3] = [
            Ae('<path d="M10 2V5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path><path d="M10 15V18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.3"></path><path d="M4.34 4.34L6.46 6.46" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.9"></path><path d="M13.54 13.54L15.66 15.66" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.4"></path><path d="M2 10H5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.8"></path><path d="M15 10H18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.5"></path><path d="M4.34 15.66L6.46 13.54" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.7"></path><path d="M13.54 6.46L15.66 4.34" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.6"></path>', 8)
          ])])) : (l(), r("svg", {
            key: 1,
            width: "20",
            height: "20",
            viewBox: "0 0 20 20",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            class: R(["apron-datepicker__arrow", { "apron-datepicker__arrow--open": i.value }])
          }, [...$[4] || ($[4] = [
            g("path", {
              d: "M5 7.5L10 12.5L15 7.5",
              stroke: "currentColor",
              "stroke-width": "1.5",
              "stroke-linecap": "round",
              "stroke-linejoin": "round"
            }, null, -1)
          ])], 2))
        ])
      ]),
      i.value && !e.loading ? (l(), r("div", St, [
        g("div", Tt, [
          h.value === "year" ? (l(!0), r(G, { key: 0 }, ae(y.value, (_) => (l(), r("div", {
            key: _,
            class: R([
              "apron-datepicker__option",
              {
                "apron-datepicker__option--selected": c.value.year === _
              }
            ]),
            role: "option",
            "aria-selected": c.value.year === _,
            onClick: (F) => M(_)
          }, E(_), 11, Rt))), 128)) : h.value === "month" ? (l(!0), r(G, { key: 1 }, ae(S.value, (_, F) => (l(), r("div", {
            key: _,
            class: R([
              "apron-datepicker__option",
              {
                "apron-datepicker__option--selected": c.value.month === _,
                "apron-datepicker__option--disabled": !c.value.year
              }
            ]),
            role: "option",
            "aria-selected": c.value.month === _,
            "aria-disabled": !c.value.year,
            onClick: (W) => c.value.year ? H(_) : void 0
          }, E(e.monthLabels[F]), 11, Et))), 128)) : h.value === "day" ? (l(!0), r(G, { key: 2 }, ae(z.value, (_) => (l(), r("div", {
            key: _,
            class: R([
              "apron-datepicker__option",
              {
                "apron-datepicker__option--selected": c.value.day === _,
                "apron-datepicker__option--disabled": !c.value.year || !c.value.month
              }
            ]),
            role: "option",
            "aria-selected": c.value.day === _,
            "aria-disabled": !c.value.year || !c.value.month,
            onClick: (F) => !c.value.year || !c.value.month ? void 0 : P(_)
          }, E(_), 11, Ft))), 128)) : V("", !0)
        ]),
        g("div", Pt, [
          g("button", {
            type: "button",
            class: R(["apron-datepicker__tab", { "apron-datepicker__tab--active": h.value === "year" }]),
            onClick: $[0] || ($[0] = (_) => A("year"))
          }, E(e.yearLabel), 3),
          g("button", {
            type: "button",
            class: R(["apron-datepicker__tab", { "apron-datepicker__tab--active": h.value === "month" }]),
            onClick: $[1] || ($[1] = (_) => A("month"))
          }, E(e.monthLabel), 3),
          g("button", {
            type: "button",
            class: R(["apron-datepicker__tab", { "apron-datepicker__tab--active": h.value === "day" }]),
            onClick: $[2] || ($[2] = (_) => A("day"))
          }, E(e.dayLabel), 3)
        ])
      ])) : V("", !0)
    ], 16, Mt));
  }
}), El = /* @__PURE__ */ T({
  __name: "Space",
  props: {
    align: {},
    orientation: { default: "horizontal" },
    size: { default: "middle" },
    wrap: { type: Boolean, default: !1 },
    class: {}
  },
  setup(e) {
    const n = e, a = {
      small: 8,
      middle: 16,
      large: 24
    }, t = f(() => [
      "apron-space",
      `apron-space--${n.orientation}`,
      n.align && `apron-space--align-${n.align}`,
      n.wrap && n.orientation === "horizontal" && "apron-space--wrap",
      n.class
    ].filter(Boolean).join(" ")), o = f(() => typeof n.size == "number" ? n.size : a[n.size]), s = f(() => ({
      "--apron-space-gap": `${o.value}px`
    }));
    return (i, h) => (l(), r("div", Z({
      class: t.value,
      style: s.value
    }, i.$attrs), [
      O(i.$slots, "default")
    ], 16));
  }
}), jt = /* @__PURE__ */ T({
  __name: "SkeletonAvatar",
  props: {
    size: { default: "md" },
    shape: { default: "circle" },
    animated: { type: Boolean, default: !0 },
    class: {}
  },
  setup(e) {
    const n = e, a = {
      sm: 32,
      md: 40,
      lg: 48
    }, t = f(() => typeof n.size == "number" ? n.size : a[n.size]), o = f(() => [
      "apron-skeleton__avatar",
      `apron-skeleton__avatar--${n.shape}`,
      n.animated && "apron-skeleton__element--animated",
      n.class
    ].filter(Boolean).join(" "));
    return (s, i) => (l(), r("div", {
      class: R(o.value),
      style: Q({ width: t.value + "px", height: t.value + "px" })
    }, null, 6));
  }
}), be = (e, n) => {
  const a = e.__vccOpts || e;
  for (const [t, o] of n)
    a[t] = o;
  return a;
}, Ot = /* @__PURE__ */ be(jt, [["__scopeId", "data-v-5eec106c"]]), It = /* @__PURE__ */ T({
  __name: "SkeletonTitle",
  props: {
    width: { default: "40%" },
    animated: { type: Boolean, default: !0 },
    class: {}
  },
  setup(e) {
    const n = e, a = f(() => [
      "apron-skeleton__title",
      n.animated && "apron-skeleton__element--animated",
      n.class
    ].filter(Boolean).join(" "));
    return (t, o) => (l(), r("div", {
      class: R(a.value),
      style: Q({ width: typeof e.width == "number" ? e.width + "px" : e.width })
    }, null, 6));
  }
}), Dt = /* @__PURE__ */ be(It, [["__scopeId", "data-v-b96a9a53"]]), Nt = /* @__PURE__ */ T({
  __name: "SkeletonParagraph",
  props: {
    rows: { default: 3 },
    width: {},
    animated: { type: Boolean, default: !0 },
    class: {}
  },
  setup(e) {
    const n = e, a = (s) => Array.isArray(n.width) ? n.width[s] ?? "100%" : s === n.rows - 1 ? n.width ?? "60%" : "100%", t = f(() => [
      "apron-skeleton__paragraph",
      n.class
    ].filter(Boolean).join(" ")), o = f(() => [
      "apron-skeleton__row",
      n.animated && "apron-skeleton__element--animated"
    ].filter(Boolean).join(" "));
    return (s, i) => (l(), r("div", {
      class: R(t.value)
    }, [
      (l(!0), r(G, null, ae(Array.from({ length: e.rows }), (h, p) => (l(), r("div", {
        key: p,
        class: R(o.value),
        style: Q({
          width: typeof a(p) == "number" ? a(p) + "px" : a(p)
        })
      }, null, 6))), 128))
    ], 2));
  }
}), zt = /* @__PURE__ */ be(Nt, [["__scopeId", "data-v-2fc2e1e8"]]), qt = { class: "apron-skeleton__content" }, Ht = { class: "apron-skeleton__info" }, Kt = { key: 1 }, Fl = /* @__PURE__ */ T({
  __name: "Skeleton",
  props: {
    loading: { type: Boolean, default: !0 },
    animated: { type: Boolean, default: !0 },
    class: {}
  },
  setup(e) {
    const n = e, a = f(() => [
      "apron-skeleton",
      n.class
    ].filter(Boolean).join(" "));
    return (t, o) => e.loading ? (l(), r("div", {
      key: 0,
      class: R(a.value)
    }, [
      g("div", qt, [
        te(Ot, { animated: e.animated }, null, 8, ["animated"]),
        g("div", Ht, [
          te(Dt, { animated: e.animated }, null, 8, ["animated"]),
          te(zt, {
            animated: e.animated,
            rows: 3
          }, null, 8, ["animated"])
        ])
      ])
    ], 2)) : (l(), r("div", Kt, [
      O(t.$slots, "default")
    ]));
  }
}), Zt = /* @__PURE__ */ T({
  __name: "SkeletonElement",
  props: {
    variant: { default: "text" },
    width: {},
    height: {},
    animated: { type: Boolean, default: !0 },
    class: {},
    style: {}
  },
  setup(e) {
    const n = e, a = f(() => [
      "apron-skeleton__element",
      `apron-skeleton__element--${n.variant}`,
      n.animated && "apron-skeleton__element--animated",
      n.class
    ].filter(Boolean).join(" ")), t = f(() => ({
      width: typeof n.width == "number" ? `${n.width}px` : n.width,
      height: typeof n.height == "number" ? `${n.height}px` : n.height,
      ...n.style
    }));
    return (o, s) => (l(), r("div", {
      class: R(a.value),
      style: Q(t.value)
    }, null, 6));
  }
}), Pl = /* @__PURE__ */ be(Zt, [["__scopeId", "data-v-ff080778"]]), Gt = /* @__PURE__ */ T({
  __name: "SkeletonButton",
  props: {
    size: { default: "md" },
    shape: { default: "default" },
    block: { type: Boolean, default: !1 },
    animated: { type: Boolean, default: !0 },
    class: {}
  },
  setup(e) {
    const n = e, a = f(() => [
      "apron-skeleton__button",
      `apron-skeleton__button--${n.size}`,
      `apron-skeleton__button--${n.shape}`,
      n.block && "apron-skeleton__button--block",
      n.animated && "apron-skeleton__element--animated",
      n.class
    ].filter(Boolean).join(" "));
    return (t, o) => (l(), r("div", {
      class: R(a.value)
    }, null, 2));
  }
}), jl = /* @__PURE__ */ be(Gt, [["__scopeId", "data-v-ec9fd94a"]]), Wt = /* @__PURE__ */ T({
  __name: "SkeletonImage",
  props: {
    width: { default: 200 },
    height: { default: 200 },
    animated: { type: Boolean, default: !0 },
    class: {}
  },
  setup(e) {
    const n = e, a = f(() => [
      "apron-skeleton__image",
      n.animated && "apron-skeleton__element--animated",
      n.class
    ].filter(Boolean).join(" "));
    return (t, o) => (l(), r("div", {
      class: R(a.value),
      style: Q({
        width: typeof e.width == "number" ? e.width + "px" : e.width,
        height: typeof e.height == "number" ? e.height + "px" : e.height
      })
    }, [...o[0] || (o[0] = [
      g("svg", {
        viewBox: "0 0 1024 1024",
        fill: "currentColor",
        width: "48",
        height: "48",
        opacity: "0.3"
      }, [
        g("path", { d: "M928 160H96c-17.7 0-32 14.3-32 32v640c0 17.7 14.3 32 32 32h832c17.7 0 32-14.3 32-32V192c0-17.7-14.3-32-32-32zM338 304c35.3 0 64 28.7 64 64s-28.7 64-64 64-64-28.7-64-64 28.7-64 64-64zm513.9 437.1a8.11 8.11 0 0 1-5.2 1.9H177.2c-4.4 0-8-3.6-8-8 0-1.9.7-3.7 1.9-5.2l170.3-202c2.8-3.4 7.9-3.8 11.3-1 .3.3.7.6 1 1l99.4 118 158.1-187.5c2.8-3.4 7.9-3.8 11.3-1 .3.3.7.6 1 1l게 227.1z" })
      ], -1)
    ])], 6));
  }
}), Ol = /* @__PURE__ */ be(Wt, [["__scopeId", "data-v-ab2febe7"]]), Yt = { class: "apron-radio__input-wrapper" }, Ut = ["name", "checked", "disabled", "value"], Ee = /* @__PURE__ */ T({
  inheritAttrs: !1,
  __name: "Radio",
  props: {
    checked: { type: Boolean },
    defaultChecked: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    value: {},
    label: {},
    labelClickable: { type: Boolean, default: !1 },
    name: {},
    class: {}
  },
  emits: ["update:checked", "change"],
  setup(e, { expose: n, emit: a }) {
    const t = e, o = a, s = L(null), h = `apron-radio-${ke()}`, p = L(t.defaultChecked), v = f(() => t.checked !== void 0), c = f(() => v.value ? t.checked : p.value), d = f(() => [
      "apron-radio",
      t.disabled && "apron-radio--disabled",
      c.value && "apron-radio--checked",
      !t.labelClickable && "apron-radio--label-not-clickable",
      t.class
    ].filter(Boolean).join(" ")), C = (m) => {
      const y = m.target;
      t.disabled || (v.value || (p.value = y.checked), o("update:checked", y.checked), o("change", y.checked, m));
    }, w = (m) => {
      if (!t.labelClickable) {
        const y = m.target;
        y.tagName === "A" || y.closest("a") ? m.stopPropagation() : m.preventDefault();
      }
    };
    return n({
      focus: () => {
        var m;
        return (m = s.value) == null ? void 0 : m.focus();
      },
      blur: () => {
        var m;
        return (m = s.value) == null ? void 0 : m.blur();
      },
      checked: c
    }), (m, y) => (l(), r("label", {
      class: R(d.value),
      for: h
    }, [
      g("span", Yt, [
        g("input", Z({
          ref_key: "inputRef",
          ref: s,
          type: "radio",
          id: h,
          name: e.name,
          class: "apron-radio__input",
          checked: c.value,
          disabled: e.disabled,
          value: e.value,
          onChange: C
        }, m.$attrs), null, 16, Ut),
        y[0] || (y[0] = g("span", { class: "apron-radio__circle" }, [
          g("span", { class: "apron-radio__dot" })
        ], -1))
      ]),
      m.$slots.default ? (l(), r("span", {
        key: 0,
        class: "apron-radio__label",
        onClick: w
      }, [
        O(m.$slots, "default")
      ])) : V("", !0)
    ], 2));
  }
}), Il = /* @__PURE__ */ T({
  __name: "RadioGroup",
  props: {
    value: {},
    defaultValue: {},
    options: {},
    disabled: { type: Boolean, default: !1 },
    direction: { default: "horizontal" },
    name: {},
    labelClickable: { type: Boolean, default: !0 },
    class: {}
  },
  emits: ["update:value", "change"],
  setup(e, { expose: n, emit: a }) {
    const t = e, o = a, s = ke(), i = t.name || `apron-radio-group-${s}`, h = L(t.defaultValue), p = f(() => t.value !== void 0 ? t.value : h.value), v = (w) => {
      t.value === void 0 && (h.value = w), o("update:value", w), o("change", w);
    }, c = f(() => [
      "apron-radio-group",
      `apron-radio-group--${t.direction}`,
      t.class
    ].filter(Boolean).join(" ")), d = f(() => t.options ? t.options.map((w) => typeof w == "string" || typeof w == "number" ? { label: w.toString(), value: w } : w) : []), C = {
      value: p,
      disabled: t.disabled,
      labelClickable: t.labelClickable,
      name: i,
      onChange: v
    };
    return fe("radioGroupContext", C), n({
      value: p
    }), (w, m) => (l(), r("div", {
      class: R(c.value),
      role: "radiogroup"
    }, [
      e.options ? (l(!0), r(G, { key: 1 }, ae(d.value, (y) => (l(), D(Ee, {
        key: y.value.toString(),
        value: y.value,
        name: e.name,
        checked: p.value === y.value,
        disabled: e.disabled || y.disabled,
        "label-clickable": e.labelClickable,
        onChange: () => v(y.value)
      }, {
        default: ne(() => [
          Y(E(y.label), 1)
        ]),
        _: 2
      }, 1032, ["value", "name", "checked", "disabled", "label-clickable", "onChange"]))), 128)) : O(w.$slots, "default", {}, void 0, void 0, 0)
    ], 2));
  }
}), Dl = /* @__PURE__ */ T({
  __name: "RadioGroupItem",
  props: {
    value: {},
    disabled: { type: Boolean }
  },
  setup(e) {
    const n = e, a = ue("radioGroupContext", null);
    se(() => {
      a || console.warn("RadioGroupItem must be used within a RadioGroup");
    });
    const t = f(() => (a == null ? void 0 : a.value) === n.value), o = f(() => n.disabled || (a == null ? void 0 : a.disabled) || !1), s = (i) => {
      i && a && a.onChange(n.value);
    };
    return (i, h) => {
      var p, v;
      return l(), D(Ee, {
        value: e.value,
        disabled: o.value,
        "label-clickable": ((p = K(a)) == null ? void 0 : p.labelClickable) ?? !0,
        checked: t.value,
        name: (v = K(a)) == null ? void 0 : v.name,
        onChange: s
      }, {
        default: ne(() => [
          O(i.$slots, "default")
        ]),
        _: 3
      }, 8, ["value", "disabled", "label-clickable", "checked", "name"]);
    };
  }
}), Xt = {
  key: 0,
  class: "apron-input__prepend"
}, Jt = ["type", "value", "disabled"], Qt = {
  key: 1,
  class: "apron-input__append"
}, ea = {
  key: 2,
  class: "apron-input__suffix"
}, ta = {
  key: 0,
  width: "20",
  height: "20",
  viewBox: "0 0 20 20",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, aa = {
  key: 1,
  width: "20",
  height: "20",
  viewBox: "0 0 20 20",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, Nl = /* @__PURE__ */ T({
  inheritAttrs: !1,
  __name: "Input",
  props: {
    type: { default: "text" },
    value: {},
    defaultValue: {},
    clearable: { type: Boolean, default: !1 },
    prepend: {},
    append: {},
    disabled: { type: Boolean, default: !1 },
    class: {}
  },
  emits: ["update:value", "change", "focus", "blur", "clear"],
  setup(e, { expose: n, emit: a }) {
    const t = e, o = a, s = ce(), i = Ve("input"), h = L(!1), p = L(t.defaultValue ?? ""), v = L(!1), c = f(() => t.value !== void 0), d = f(() => c.value ? t.value : p.value), C = f(() => String(d.value).length > 0), w = f(() => h.value || C.value), m = f(() => t.type === "password"), y = f(() => m.value && v.value ? "text" : t.type), S = f(() => t.clearable && C.value && !t.disabled), j = f(() => m.value && !t.disabled), z = f(() => {
      const u = [
        "apron-input",
        w.value && "apron-input--active",
        t.disabled && "apron-input--disabled",
        t.class
      ];
      return (t.prepend || "prepend" in s) && u.push("apron-input--has-prepend"), (t.append || "append" in s) && u.push("apron-input--has-append"), u.filter(Boolean).join(" ");
    }), q = (u) => {
      const B = u.target;
      c.value || (p.value = B.value), o("update:value", B.value), o("change", u);
    }, A = (u) => {
      h.value = !0, o("focus", u);
    }, M = (u) => {
      h.value = !1, o("blur", u);
    }, H = () => {
      if (c.value || (p.value = ""), o("update:value", ""), o("clear"), i.value) {
        const u = new Event("input", { bubbles: !0 });
        i.value.dispatchEvent(u), i.value.focus();
      }
    }, P = () => {
      v.value = !v.value;
    };
    return n({
      focus: () => {
        var u;
        return (u = i.value) == null ? void 0 : u.focus();
      },
      blur: () => {
        var u;
        return (u = i.value) == null ? void 0 : u.blur();
      },
      select: () => {
        var u;
        return (u = i.value) == null ? void 0 : u.select();
      }
    }), (u, B) => (l(), r("div", {
      class: R(z.value)
    }, [
      u.$slots.prepend || e.prepend ? (l(), r("span", Xt, [
        O(u.$slots, "prepend", {}, () => [
          Y(E(e.prepend), 1)
        ])
      ])) : V("", !0),
      g("input", Z({
        ref_key: "inputRef",
        ref: i,
        type: y.value,
        class: "apron-input__inner",
        value: d.value,
        disabled: e.disabled,
        onInput: q,
        onFocus: A,
        onBlur: M
      }, u.$attrs), null, 16, Jt),
      u.$slots.append || e.append ? (l(), r("span", Qt, [
        O(u.$slots, "append", {}, () => [
          Y(E(e.append), 1)
        ])
      ])) : V("", !0),
      S.value || j.value ? (l(), r("span", ea, [
        j.value ? (l(), r("button", {
          key: 0,
          type: "button",
          class: "apron-input__icon-btn",
          onClick: P,
          tabindex: "-1"
        }, [
          v.value ? (l(), r("svg", ta, [...B[0] || (B[0] = [
            g("path", {
              d: "M9.99979 12.4455C6.64524 12.4455 3.29524 11.4227 0.908882 9.38184C0.771451 9.26128 0.687539 9.09107 0.675605 8.90865C0.663671 8.72623 0.724692 8.54654 0.845245 8.40911C0.965798 8.27168 1.13601 8.18777 1.31843 8.17583C1.50085 8.1639 1.68054 8.22492 1.81797 8.34547C6.02706 11.9818 13.9907 11.9818 18.1816 8.34547C18.319 8.22492 18.4987 8.1639 18.6812 8.17583C18.8636 8.18777 19.0338 8.27168 19.1543 8.40911C19.2749 8.54654 19.3359 8.72623 19.324 8.90865C19.312 9.09107 19.2281 9.26128 19.0907 9.38184C16.7043 11.4227 13.3543 12.4455 9.99979 12.4455Z",
              fill: "currentColor"
            }, null, -1),
            g("path", {
              d: "M7.50893 15.4546C7.46815 15.4591 7.42699 15.4591 7.3862 15.4546C7.29301 15.4418 7.2035 15.4098 7.12336 15.3605C7.04323 15.3112 6.97424 15.2458 6.92079 15.1684C6.86734 15.091 6.83059 15.0033 6.8129 14.9109C6.79521 14.8186 6.79695 14.7235 6.81802 14.6318L7.27257 11.95C7.28809 11.8605 7.32109 11.7749 7.36969 11.6981C7.4183 11.6213 7.48155 11.5548 7.55583 11.5025C7.63012 11.4502 7.71399 11.413 7.80265 11.393C7.89131 11.3731 7.98303 11.3709 8.07257 11.3864C8.1621 11.4019 8.24771 11.4349 8.32449 11.4835C8.40127 11.5321 8.46773 11.5954 8.52007 11.6696C8.57241 11.7439 8.6096 11.8278 8.62953 11.9165C8.64946 12.0051 8.65172 12.0968 8.6362 12.1864L8.18166 14.8682C8.15871 15.0305 8.07809 15.179 7.95455 15.2867C7.83101 15.3944 7.67281 15.454 7.50893 15.4546ZM17.7271 14.0909C17.6372 14.0907 17.5482 14.0726 17.4655 14.0374C17.3827 14.0023 17.3079 13.9509 17.2453 13.8864L15.0044 11.6136C14.9335 11.552 14.8761 11.4764 14.8358 11.3915C14.7955 11.3066 14.7732 11.2144 14.7702 11.1204C14.7673 11.0265 14.7838 10.933 14.8187 10.8458C14.8536 10.7586 14.9061 10.6795 14.973 10.6135C15.0399 10.5476 15.1197 10.4962 15.2074 10.4625C15.2952 10.4289 15.3889 10.4137 15.4827 10.418C15.5766 10.4222 15.6686 10.4459 15.7528 10.4874C15.8371 10.5289 15.9119 10.5873 15.9726 10.6591L18.2135 12.9318C18.3412 13.0597 18.4129 13.233 18.4129 13.4136C18.4129 13.5943 18.3412 13.7676 18.2135 13.8955C18.0823 14.0203 17.9082 14.0903 17.7271 14.0909ZM2.27257 14.0909C2.1025 14.0825 1.94115 14.0131 1.81802 13.8955C1.69034 13.7676 1.61862 13.5943 1.61862 13.4136C1.61862 13.233 1.69034 13.0597 1.81802 12.9318L4.05893 10.6591C4.1161 10.5768 4.1907 10.5082 4.27741 10.458C4.36413 10.4079 4.46083 10.3775 4.56064 10.3689C4.66045 10.3604 4.76091 10.3739 4.85489 10.4086C4.94886 10.4433 5.03404 10.4983 5.10436 10.5696C5.17469 10.6409 5.22842 10.7269 5.26176 10.8214C5.29509 10.9158 5.30719 11.0165 5.29722 11.1162C5.28724 11.2158 5.25542 11.3121 5.20402 11.3981C5.15262 11.4841 5.08291 11.5577 4.99984 11.6136L2.75893 13.8864C2.69583 13.9515 2.62022 14.0032 2.53664 14.0383C2.45306 14.0735 2.36324 14.0914 2.27257 14.0909ZM12.5226 15.4546C12.3628 15.4538 12.2084 15.3969 12.0863 15.2939C11.9641 15.1909 11.8821 15.0483 11.8544 14.8909L11.3998 12.2091C11.3692 12.1171 11.3585 12.0197 11.3685 11.9233C11.3785 11.8268 11.4089 11.7337 11.4578 11.6499C11.5066 11.5662 11.5728 11.4939 11.6518 11.4377C11.7308 11.3816 11.8209 11.3429 11.9161 11.3243C12.0112 11.3058 12.1092 11.3077 12.2035 11.33C12.2979 11.3523 12.3864 11.3945 12.4631 11.4537C12.5399 11.5129 12.6031 11.5878 12.6487 11.6734C12.6942 11.759 12.7209 11.8533 12.7271 11.95L13.1817 14.6318C13.198 14.7199 13.1967 14.8104 13.1779 14.898C13.159 14.9856 13.123 15.0686 13.0718 15.1421C13.0206 15.2157 12.9554 15.2784 12.8799 15.3265C12.8043 15.3747 12.7199 15.4074 12.6317 15.4227C12.5965 15.437 12.5599 15.4477 12.5226 15.4546Z",
              fill: "currentColor"
            }, null, -1)
          ])])) : (l(), r("svg", aa, [...B[1] || (B[1] = [
            g("path", {
              d: "M10 3.99998C14.7448 3.99998 19.2 7.00559 19.2 9.99999C19.2 12.9944 14.7448 16 10 16C5.2552 16 0.800003 12.9944 0.800003 9.99999C0.800003 7.00559 5.2552 3.99998 10 3.99998ZM10 5.19999C5.8408 5.19999 2 7.79119 2 9.99999C2 12.2088 5.8408 14.8 10 14.8C14.1592 14.8 18 12.2088 18 9.99999C18 7.79119 14.1592 5.19999 10 5.19999ZM10 6.59999C10.4465 6.59999 10.8886 6.68793 11.3011 6.8588C11.7136 7.02966 12.0884 7.2801 12.4042 7.59582C12.7199 7.91154 12.9703 8.28636 13.1412 8.69886C13.3121 9.11137 13.4 9.55349 13.4 9.99999C13.4 10.4465 13.3121 10.8886 13.1412 11.3011C12.9703 11.7136 12.7199 12.0884 12.4042 12.4042C12.0884 12.7199 11.7136 12.9703 11.3011 13.1412C10.8886 13.312 10.4465 13.4 10 13.4C9.09827 13.4 8.23346 13.0418 7.59584 12.4042C6.95822 11.7665 6.6 10.9017 6.6 9.99999C6.6 9.09825 6.95822 8.23345 7.59584 7.59582C8.23346 6.9582 9.09827 6.59999 10 6.59999ZM10 7.79999C9.41653 7.79999 8.85695 8.03177 8.44437 8.44435C8.03179 8.85693 7.8 9.41651 7.8 9.99999C7.8 10.5835 8.03179 11.143 8.44437 11.5556C8.85695 11.9682 9.41653 12.2 10 12.2C10.5835 12.2 11.1431 11.9682 11.5556 11.5556C11.9682 11.143 12.2 10.5835 12.2 9.99999C12.2 9.41651 11.9682 8.85693 11.5556 8.44435C11.1431 8.03177 10.5835 7.79999 10 7.79999Z",
              fill: "currentColor"
            }, null, -1)
          ])]))
        ])) : V("", !0),
        S.value ? (l(), r("button", {
          key: 1,
          type: "button",
          class: "apron-input__icon-btn apron-input__clear-btn",
          onClick: H,
          tabindex: "-1"
        }, [...B[2] || (B[2] = [
          g("svg", {
            width: "20",
            height: "20",
            viewBox: "0 0 20 20",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
          }, [
            g("path", {
              d: "M10 18.75C5.175 18.75 1.25 14.825 1.25 10C1.25 5.175 5.175 1.25 10 1.25C14.825 1.25 18.75 5.175 18.75 10C18.75 14.825 14.825 18.75 10 18.75ZM10 2.50562C5.8675 2.50562 2.50562 5.8675 2.50562 10C2.50562 14.1319 5.8675 17.4944 10 17.4944C14.1319 17.4944 17.4944 14.1319 17.4944 10C17.4944 5.8675 14.1319 2.50562 10 2.50562Z",
              fill: "currentColor"
            }),
            g("path", {
              d: "M10.8799 10.0269L13.5824 7.35376C13.828 7.11126 13.8299 6.71563 13.5874 6.47001C13.3449 6.22438 12.9486 6.22251 12.7036 6.46501L9.99739 9.14125L7.33238 6.46813C7.08801 6.22376 6.69301 6.22251 6.44863 6.46688C6.20426 6.71063 6.20363 7.10626 6.44738 7.35063L9.10864 10.02L6.42551 12.6744C6.17988 12.9175 6.17801 13.3125 6.42051 13.5581C6.54301 13.6819 6.70363 13.7437 6.86488 13.7437C7.02363 13.7437 7.18238 13.6831 7.30426 13.5631L9.99114 10.9056L12.6999 13.6231C12.8218 13.7456 12.9818 13.8069 13.1424 13.8069C13.3024 13.8069 13.4618 13.7456 13.5836 13.6244C13.828 13.3806 13.8286 12.9856 13.5849 12.7406L10.8799 10.0269Z",
              fill: "currentColor"
            })
          ], -1)
        ])])) : V("", !0)
      ])) : V("", !0)
    ], 2));
  }
}), na = { class: "apron-textarea__wrapper" }, la = ["rows", "value", "disabled", "maxlength"], oa = {
  key: 0,
  class: "apron-textarea__footer"
}, sa = {
  key: 0,
  class: "apron-textarea__count"
}, zl = /* @__PURE__ */ T({
  inheritAttrs: !1,
  __name: "Textarea",
  props: {
    rows: { default: 3 },
    clearable: { type: Boolean, default: !1 },
    onClear: {},
    disabled: { type: Boolean, default: !1 },
    max: {},
    value: {},
    defaultValue: {},
    class: {}
  },
  emits: ["update:value", "change", "focus", "blur", "clear"],
  setup(e, { expose: n, emit: a }) {
    const t = e, o = a, s = Ve("textarea"), i = L(!1), h = L(t.defaultValue ?? ""), p = f(() => t.value !== void 0), v = f(() => p.value ? t.value : h.value), c = f(() => String(v.value).length > 0), d = f(() => i.value || c.value), C = f(() => String(v.value).length), w = f(() => [
      "apron-textarea",
      d.value && "apron-textarea--active",
      t.disabled && "apron-textarea--disabled",
      t.class
    ].filter(Boolean).join(" ")), m = f(() => t.clearable && c.value && !t.disabled), y = f(() => m.value || t.max !== void 0), S = (A) => {
      const M = A.target;
      p.value || (h.value = M.value), o("update:value", M.value), o("change", A);
    }, j = (A) => {
      i.value = !0, o("focus", A);
    }, z = (A) => {
      i.value = !1, o("blur", A);
    }, q = () => {
      var A, M;
      if (p.value || (h.value = ""), s.value) {
        const H = (A = Object.getOwnPropertyDescriptor(
          window.HTMLTextAreaElement.prototype,
          "value"
        )) == null ? void 0 : A.set;
        H == null || H.call(s.value, "");
        const P = new Event("input", { bubbles: !0 });
        s.value.dispatchEvent(P);
      }
      o("update:value", ""), o("clear"), (M = s.value) == null || M.focus();
    };
    return n({
      focus: () => {
        var A;
        return (A = s.value) == null ? void 0 : A.focus();
      },
      blur: () => {
        var A;
        return (A = s.value) == null ? void 0 : A.blur();
      }
    }), (A, M) => (l(), r("div", {
      class: R(w.value)
    }, [
      g("div", na, [
        g("textarea", Z({
          ref_key: "textareaRef",
          ref: s,
          class: "apron-textarea__inner",
          rows: e.rows,
          value: v.value,
          disabled: e.disabled,
          maxlength: e.max,
          onInput: S,
          onFocus: j,
          onBlur: z
        }, A.$attrs), null, 16, la)
      ]),
      y.value ? (l(), r("div", oa, [
        e.max !== void 0 ? (l(), r("span", sa, E(C.value) + "/" + E(e.max), 1)) : V("", !0),
        m.value ? (l(), r("button", {
          key: 1,
          type: "button",
          class: "apron-textarea__clear-btn",
          onClick: q,
          tabindex: "-1"
        }, [...M[0] || (M[0] = [
          g("svg", {
            width: "20",
            height: "20",
            viewBox: "0 0 20 20",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
          }, [
            g("path", {
              d: "M10 18.75C5.175 18.75 1.25 14.825 1.25 10C1.25 5.175 5.175 1.25 10 1.25C14.825 1.25 18.75 5.175 18.75 10C18.75 14.825 14.825 18.75 10 18.75ZM10 2.50562C5.8675 2.50562 2.50562 5.8675 2.50562 10C2.50562 14.1319 5.8675 17.4944 10 17.4944C14.1319 17.4944 17.4944 14.1319 17.4944 10C17.4944 5.8675 14.1319 2.50562 10 2.50562Z",
              fill: "currentColor"
            }),
            g("path", {
              d: "M10.8799 10.0269L13.5824 7.35376C13.828 7.11126 13.8299 6.71563 13.5874 6.47001C13.3449 6.22438 12.9486 6.22251 12.7036 6.46501L9.99739 9.14125L7.33238 6.46813C7.08801 6.22376 6.69301 6.22251 6.44863 6.46688C6.20426 6.71063 6.20363 7.10626 6.44738 7.35063L9.10864 10.02L6.42551 12.6744C6.17988 12.9175 6.17801 13.3125 6.42051 13.5581C6.54301 13.6819 6.70363 13.7437 6.86488 13.7437C7.02363 13.7437 7.18238 13.6831 7.30426 13.5631L9.99114 10.9056L12.6999 13.6231C12.8218 13.7456 12.9818 13.8069 13.1424 13.8069C13.3024 13.8069 13.4618 13.7456 13.5836 13.6244C13.828 13.3806 13.8286 12.9856 13.5849 12.7406L10.8799 10.0269Z",
              fill: "currentColor"
            })
          ], -1)
        ])])) : V("", !0)
      ])) : V("", !0)
    ], 2));
  }
}), ql = /* @__PURE__ */ T({
  inheritAttrs: !1,
  __name: "Link",
  props: {
    variant: { default: "secondary" },
    underline: { default: "never" },
    danger: { type: Boolean, default: !1 },
    children: {},
    class: {}
  },
  setup(e) {
    const n = e, a = f(() => [
      "apron-link",
      `apron-link--${n.variant}`,
      `apron-link--underline-${n.underline}`,
      n.danger && "apron-link--danger",
      n.class
    ].filter(Boolean).join(" "));
    return (t, o) => (l(), r("a", Z({ class: a.value }, t.$attrs), [
      O(t.$slots, "default", {}, () => [
        Y(E(e.children), 1)
      ])
    ], 16));
  }
}), ia = ["aria-labelledby", "aria-describedby"], ra = { class: "apron-drawer__header apron-drawer__header--mobile" }, ca = { class: "apron-drawer__header-left" }, ua = {
  id: "drawer-title",
  class: "apron-drawer__title"
}, da = { class: "apron-drawer__header-right" }, pa = { class: "apron-drawer__body" }, va = {
  key: 0,
  class: "apron-drawer__footer apron-drawer__footer--mobile"
}, fa = {
  key: 1,
  class: "apron-drawer__header"
}, ha = {
  id: "drawer-title",
  class: "apron-drawer__title"
}, ma = { class: "apron-drawer__body" }, ga = /* @__PURE__ */ T({
  __name: "Drawer",
  props: {
    open: { type: Boolean, default: !1 },
    title: {},
    placement: { default: "right" },
    closable: { type: Boolean, default: !0 },
    closeByOverlay: { type: Boolean, default: !0 },
    width: { default: 378 },
    height: { default: 378 },
    footer: {},
    showFooter: { type: Boolean, default: !0 },
    okText: { default: "确定" },
    cancelText: { default: "取消" },
    okButtonProps: {},
    cancelButtonProps: {},
    showCancel: { type: Boolean, default: !0 },
    isMobile: { type: Boolean, default: !1 },
    class: {}
  },
  emits: ["update:open", "close", "ok", "afterOpenChange"],
  setup(e, { expose: n, emit: a }) {
    const t = e, o = a, s = {
      name: "CloseIcon",
      setup() {
        return () => k("svg", {
          width: "20",
          height: "20",
          viewBox: "0 0 20 20",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg"
        }, [
          k("path", {
            d: "M5 5L15 15M15 5L5 15",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linecap": "round"
          })
        ]);
      }
    }, i = L(null), h = L(!1), p = L(!1), v = f(() => {
      const S = {};
      return t.placement === "left" || t.placement === "right" ? S.width = typeof t.width == "number" ? `${t.width}px` : t.width : S.height = typeof t.height == "number" ? `${t.height}px` : t.height, S;
    });
    X(() => t.open, () => {
      t.open ? (h.value = !0, p.value = !0, document.body.style.overflow = "hidden", pe(() => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            p.value = !1, o("afterOpenChange", !0);
          });
        });
      })) : h.value && (p.value = !0, setTimeout(() => {
        h.value = !1, p.value = !1, document.body.style.overflow = "", o("afterOpenChange", !1);
      }, 300));
    }, { immediate: !0 });
    let d = null;
    X(() => t.open, (S) => {
      d && (document.removeEventListener("keydown", d), d = null), S && t.closable && (d = (j) => {
        j.key === "Escape" && C();
      }, document.addEventListener("keydown", d));
    }), ee(() => {
      d && (document.removeEventListener("keydown", d), d = null);
    }), ee(() => {
      document.body.style.overflow = "";
    }), X([h, p], ([S, j], [z]) => {
      S !== z && pe(() => {
        o("afterOpenChange", S);
      });
    });
    const C = () => {
      o("update:open", !1), o("close");
    }, w = () => {
      o("ok");
    }, m = () => {
      C();
    }, y = () => {
      t.closeByOverlay && C();
    };
    return n({
      drawerRef: i
    }), (S, j) => (l(), D(ge, { to: "body" }, [
      h.value ? (l(), r("div", {
        key: 0,
        class: R(["apron-drawer-root", [
          { "apron-drawer-root--mobile": e.isMobile },
          t.open && !p.value && "apron-drawer-root--open",
          p.value && (t.open ? "apron-drawer-root--entering" : "apron-drawer-root--leaving")
        ]])
      }, [
        g("div", {
          class: "apron-drawer__overlay",
          onClick: y
        }),
        g("div", {
          ref_key: "drawerRef",
          ref: i,
          class: R(["apron-drawer", [
            `apron-drawer--${e.placement}`,
            h.value && "apron-drawer--visible",
            p.value && "apron-drawer--animating",
            e.isMobile && "apron-drawer--mobile"
          ]]),
          style: Q(v.value),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": e.title ? "drawer-title" : void 0,
          "aria-describedby": e.title ? "drawer-description" : void 0
        }, [
          e.isMobile && (e.placement === "bottom" || e.placement === "top") ? (l(), r(G, { key: 0 }, [
            g("div", ra, [
              g("div", ca, [
                e.showFooter && e.footer === null && e.showCancel ? (l(), D(K(ie), Z({
                  key: 0,
                  variant: "default",
                  size: "sm"
                }, e.cancelButtonProps, { onClick: m }), {
                  default: ne(() => [
                    Y(E(e.cancelText), 1)
                  ]),
                  _: 1
                }, 16)) : V("", !0)
              ]),
              g("div", ua, E(e.title), 1),
              g("div", da, [
                e.showFooter && e.footer === null ? (l(), D(K(ie), Z({
                  key: 0,
                  variant: "primary",
                  size: "sm"
                }, e.okButtonProps, { onClick: w }), {
                  default: ne(() => [
                    Y(E(e.okText), 1)
                  ]),
                  _: 1
                }, 16)) : e.closable ? (l(), r("button", {
                  key: 1,
                  type: "button",
                  class: "apron-drawer__close apron-drawer__close--inline",
                  onClick: C,
                  "aria-label": "关闭"
                }, [
                  te(s)
                ])) : V("", !0)
              ])
            ]),
            g("div", pa, [
              O(S.$slots, "default")
            ]),
            e.showFooter && e.footer !== null && e.footer !== void 0 ? (l(), r("div", va, [
              O(S.$slots, "footer")
            ])) : V("", !0)
          ], 64)) : (l(), r(G, { key: 1 }, [
            e.closable ? (l(), r("button", {
              key: 0,
              type: "button",
              class: "apron-drawer__close",
              onClick: C,
              "aria-label": "关闭"
            }, [
              te(s)
            ])) : V("", !0),
            e.title ? (l(), r("div", fa, [
              g("div", ha, E(e.title), 1)
            ])) : V("", !0),
            g("div", ma, [
              O(S.$slots, "default")
            ]),
            e.showFooter && e.footer !== null ? (l(), r("div", {
              key: 2,
              class: R(`apron-drawer__footer apron-drawer__footer--${e.placement}`)
            }, [
              e.footer !== void 0 ? O(S.$slots, "footer", {}, void 0, void 0, 0) : (l(), r(G, { key: 1 }, [
                e.placement === "right" ? (l(), r(G, { key: 0 }, [
                  te(K(ie), Z({ variant: "primary" }, e.okButtonProps, { onClick: w }), {
                    default: ne(() => [
                      Y(E(e.okText), 1)
                    ]),
                    _: 1
                  }, 16),
                  e.showCancel ? (l(), D(K(ie), Z({
                    key: 0,
                    variant: "default"
                  }, e.cancelButtonProps, { onClick: m }), {
                    default: ne(() => [
                      Y(E(e.cancelText), 1)
                    ]),
                    _: 1
                  }, 16)) : V("", !0)
                ], 64)) : (l(), r(G, { key: 1 }, [
                  e.showCancel ? (l(), D(K(ie), Z({
                    key: 0,
                    variant: "default"
                  }, e.cancelButtonProps, { onClick: m }), {
                    default: ne(() => [
                      Y(E(e.cancelText), 1)
                    ]),
                    _: 1
                  }, 16)) : V("", !0),
                  te(K(ie), Z({ variant: "primary" }, e.okButtonProps, { onClick: w }), {
                    default: ne(() => [
                      Y(E(e.okText), 1)
                    ]),
                    _: 1
                  }, 16)
                ], 64))
              ], 64))
            ], 2)) : V("", !0)
          ], 64))
        ], 14, ia)
      ], 2)) : V("", !0)
    ]));
  }
}), Hl = /* @__PURE__ */ T({
  __name: "Form",
  props: {
    form: {},
    initialValues: { default: () => ({}) },
    layout: { default: "vertical" },
    floatingLabel: { type: Boolean, default: !1 },
    labelWidth: {},
    labelAlign: { default: "right" },
    disabled: { type: Boolean, default: !1 },
    class: {}
  },
  emits: ["finish", "finishFailed", "valuesChange"],
  setup(e, { emit: n }) {
    const a = e, t = n, o = L({ ...a.initialValues }), s = Be({}), i = Be({}), h = Be({}), p = L({}), v = async (u, B) => {
      for (const b of B) {
        if (b.required && (u == null || u === ""))
          return b.message || "此字段为必填项";
        if (!(u == null || u === "")) {
          if (b.min !== void 0 && typeof u == "string" && u.length < b.min)
            return b.message || `最少需要 ${b.min} 个字符`;
          if (b.max !== void 0 && typeof u == "string" && u.length > b.max)
            return b.message || `最多允许 ${b.max} 个字符`;
          if (b.pattern && typeof u == "string" && !b.pattern.test(u))
            return b.message || "格式不正确";
          if (b.type)
            switch (b.type) {
              case "email":
                if (typeof u == "string" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(u))
                  return b.message || "请输入有效的邮箱地址";
                break;
              case "url":
                if (typeof u == "string")
                  try {
                    new URL(u);
                  } catch {
                    return b.message || "请输入有效的 URL";
                  }
                break;
              case "number":
                if (isNaN(Number(u)))
                  return b.message || "请输入数字";
                break;
            }
          if (b.validator)
            try {
              await b.validator(u);
            } catch ($) {
              return b.message || ($ instanceof Error ? $.message : "验证失败");
            }
        }
      }
    }, c = (u) => o.value[u], d = (u, B) => {
      const b = { ...o.value, [u]: B };
      o.value = b, t("valuesChange", { [u]: B }, b);
    }, C = (u) => s[u], w = (u, B) => {
      s[u] = B;
    }, m = (u, B) => {
      i[u] = B;
    }, y = (u, B) => {
      h[u] = B;
    }, S = (u, B) => {
      p.value[u] = B || [];
    }, j = (u) => {
      delete p.value[u], delete o.value[u], delete s[u], delete i[u], delete h[u];
    }, z = async (u) => {
      const B = p.value[u] || [];
      if (B.length === 0) return o.value[u];
      y(u, !0);
      const b = await v(o.value[u], B);
      if (w(u, b), y(u, !1), b)
        throw new Error(b);
      return o.value[u];
    }, q = async () => {
      const u = Object.keys(p.value), B = {};
      let b = !1;
      for (const $ of u) {
        const _ = p.value[$] || [];
        if (_.length > 0) {
          y($, !0);
          const F = await v(o.value[$], _);
          B[$] = F, y($, !1), F && (b = !0);
        }
      }
      if (Object.assign(s, B), b)
        throw B;
      return o.value;
    }, A = () => {
      o.value = { ...a.initialValues }, Object.keys(s).forEach((u) => delete s[u]), Object.keys(i).forEach((u) => delete i[u]);
    }, M = async (u) => {
      u.preventDefault();
      try {
        const B = await q();
        t("finish", B);
      } catch (B) {
        t("finishFailed", B);
      }
    }, H = f(() => ({
      layout: a.layout,
      floatingLabel: a.floatingLabel,
      labelWidth: a.labelWidth,
      labelAlign: a.labelAlign,
      disabled: a.disabled,
      values: o.value,
      errors: s,
      touched: i,
      validating: h,
      getFieldValue: c,
      setFieldValue: d,
      getFieldError: C,
      setFieldError: w,
      setFieldTouched: m,
      setFieldValidating: y,
      registerField: S,
      unregisterField: j,
      validateField: z
    }));
    fe("formContext", H), Fe(() => {
      a.form && Object.assign(a.form, {
        getFieldValue: c,
        getFieldsValue: () => o.value,
        setFieldValue: d,
        setFieldsValue: (u) => {
          o.value = { ...o.value, ...u };
        },
        resetFields: A,
        validateFields: q,
        validateField: z,
        getFieldError: C,
        getFieldsError: () => s,
        isFieldTouched: (u) => i[u] || !1,
        isFieldValidating: (u) => h[u] || !1,
        submit: () => M(new Event("submit"))
      });
    });
    const P = f(() => [
      "apron-form",
      `apron-form--${a.layout}`,
      a.floatingLabel && "apron-form--floating-label",
      a.disabled && "apron-form--disabled",
      a.class
    ].filter(Boolean).join(" "));
    return (u, B) => (l(), r("form", {
      class: R(P.value),
      onSubmit: M
    }, [
      O(u.$slots, "default")
    ], 34));
  }
}), ba = ["for"], ya = {
  key: 0,
  class: "apron-form-item__required"
}, Ca = { class: "apron-form-item__control" }, wa = ["for"], _a = {
  key: 0,
  class: "apron-form-item__required"
}, ka = { class: "apron-form-item__content" }, $a = {
  key: 1,
  class: "apron-form-item__error"
}, xa = {
  key: 2,
  class: "apron-form-item__help"
}, Ba = {
  key: 3,
  class: "apron-form-item__extra"
}, Kl = /* @__PURE__ */ T({
  __name: "FormItem",
  props: {
    name: {},
    label: {},
    required: { type: Boolean },
    rules: { default: () => [] },
    floatingLabel: { type: Boolean },
    help: {},
    extra: {},
    noLabel: { type: Boolean },
    class: {},
    labelWidth: {},
    valuePropName: { default: "value" },
    trigger: { default: "onChange" },
    validateTrigger: { default: "onBlur" }
  },
  setup(e, { expose: n }) {
    const a = e, t = ue("formContext");
    if (!t)
      throw new Error("FormItem must be used within a Form");
    const o = L(`form-item-${Math.random().toString(36).substr(2, 9)}`), s = L(!1), i = f(() => a.floatingLabel ?? t.floatingLabel), h = f(() => a.labelWidth ?? t.labelWidth), p = f(() => a.required && !a.rules.some((j) => j.required) ? [{ required: !0, message: `${a.label || a.name} 是必填项` }, ...a.rules] : a.rules), v = f(() => a.required || p.value.some((j) => j.required));
    se(() => {
      a.name && t.registerField(a.name, p.value);
    }), ee(() => {
      a.name && t.unregisterField(a.name);
    });
    const c = f(() => a.name ? t.getFieldValue(a.name) : void 0), d = f(() => a.name ? t.getFieldError(a.name) : void 0), C = f(() => c.value !== void 0 && c.value !== null && c.value !== ""), w = () => {
      s.value = !1, a.name && (t.setFieldTouched(a.name, !0), (Array.isArray(a.validateTrigger) ? a.validateTrigger : [a.validateTrigger]).includes("onBlur") && t.validateField(a.name).catch(() => {
      }));
    }, m = () => {
      s.value = !0;
    }, y = f(() => [
      "apron-form-item",
      `apron-form-item--${t.layout}`,
      i.value && "apron-form-item--floating-label",
      i.value && (s.value || C.value) && "apron-form-item--floating-active",
      d.value && "apron-form-item--error",
      v.value && "apron-form-item--required",
      t.disabled && "apron-form-item--disabled",
      a.class
    ].filter(Boolean).join(" ")), S = f(() => {
      const j = {};
      return h.value && t.layout === "horizontal" && (j.width = typeof h.value == "number" ? `${h.value}px` : String(h.value), j.textAlign = t.labelAlign), j;
    });
    return n({
      focus: m,
      blur: w,
      validate: () => a.name ? t.validateField(a.name) : Promise.resolve()
    }), (j, z) => (l(), r("div", {
      class: R(y.value)
    }, [
      !e.noLabel && e.label && !i.value ? (l(), r("label", {
        key: 0,
        for: o.value,
        class: "apron-form-item__label",
        style: Q(S.value)
      }, [
        Y(E(e.label) + " ", 1),
        v.value ? (l(), r("span", ya, "*")) : V("", !0)
      ], 12, ba)) : V("", !0),
      g("div", Ca, [
        i.value && e.label ? (l(), r("label", {
          key: 0,
          for: o.value,
          class: "apron-form-item__floating-label"
        }, [
          Y(E(e.label) + " ", 1),
          v.value ? (l(), r("span", _a, "*")) : V("", !0)
        ], 8, wa)) : V("", !0),
        g("div", ka, [
          O(j.$slots, "default")
        ]),
        d.value ? (l(), r("div", $a, E(d.value), 1)) : e.help ? (l(), r("div", xa, E(e.help), 1)) : V("", !0),
        e.extra ? (l(), r("div", Ba, E(e.extra), 1)) : V("", !0)
      ])
    ], 2));
  }
}), Zl = /* @__PURE__ */ T({
  __name: "Row",
  props: {
    gutter: { default: 0 },
    justify: { default: "start" },
    align: { default: "top" },
    wrap: { type: Boolean, default: !0 },
    class: {},
    style: {}
  },
  setup(e) {
    const n = e, a = L(null), t = (v) => v === void 0 ? [0, 0] : typeof v == "number" ? [v, 0] : v;
    let o = [0, 0];
    if (typeof n.gutter == "object" && !Array.isArray(n.gutter)) {
      const v = n.gutter;
      o = t(
        v.xs || v.sm || v.md || v.lg || v.xl || v.xxl
      );
    } else
      o = t(n.gutter);
    const [s, i] = o, h = f(() => [
      "apron-row",
      n.justify !== "start" && `apron-row--justify-${n.justify}`,
      n.align !== "top" && `apron-row--align-${n.align}`,
      !n.wrap && "apron-row--no-wrap",
      n.class
    ].filter(Boolean).join(" ")), p = f(() => {
      const v = { ...n.style };
      return s > 0 && (v.marginLeft = -s / 2, v.marginRight = -s / 2), i > 0 && (v.rowGap = i), v;
    });
    return fe("rowContext", {
      gutter: o
    }), (v, c) => (l(), r("div", {
      ref_key: "rowRef",
      ref: a,
      class: R(h.value),
      style: Q(p.value)
    }, [
      O(v.$slots, "default")
    ], 6));
  }
}), Gl = /* @__PURE__ */ T({
  __name: "Col",
  props: {
    span: { default: void 0 },
    offset: { default: void 0 },
    order: { default: void 0 },
    push: { default: void 0 },
    pull: { default: void 0 },
    flex: { default: void 0 },
    xs: {},
    sm: {},
    md: {},
    lg: {},
    xl: {},
    xxl: {},
    class: {},
    style: {}
  },
  setup(e) {
    const n = e, a = L(null), t = ue("rowContext", { gutter: [0, 0] }), [o] = t.gutter, s = (v) => typeof v == "number" ? `${v} ${v} auto` : /^\d+(\.\d+)?(px|em|rem|%|vw|vh)?$/.test(v) ? `0 0 ${v}` : v, i = f(() => {
      const v = [], c = { xs: n.xs, sm: n.sm, md: n.md, lg: n.lg, xl: n.xl, xxl: n.xxl };
      return Object.entries(c).forEach(([d, C]) => {
        if (C !== void 0) {
          if (typeof C == "number" || typeof C == "string")
            Number(C) > 0 ? v.push(`apron-col-${d}-${C}`) : Number(C) === 0 && v.push(`apron-col-${d}-0`);
          else if (typeof C == "object") {
            const w = C;
            w.span !== void 0 && v.push(`apron-col-${d}-${w.span}`), w.offset !== void 0 && v.push(`apron-col-${d}-offset-${w.offset}`), w.order !== void 0 && v.push(`apron-col-${d}-order-${w.order}`), w.push !== void 0 && v.push(`apron-col-${d}-push-${w.push}`), w.pull !== void 0 && v.push(`apron-col-${d}-pull-${w.pull}`);
          }
        }
      }), v;
    }), h = f(() => [
      "apron-col",
      n.span !== void 0 && `apron-col-${n.span}`,
      n.offset !== void 0 && `apron-col-offset-${n.offset}`,
      n.order !== void 0 && `apron-col-order-${n.order}`,
      n.push !== void 0 && `apron-col-push-${n.push}`,
      n.pull !== void 0 && `apron-col-pull-${n.pull}`,
      ...i.value,
      n.class
    ].filter(Boolean).join(" ")), p = f(() => {
      const v = { ...n.style };
      return o > 0 && (v.paddingLeft = o / 2, v.paddingRight = o / 2), n.flex && (v.flex = s(n.flex)), v;
    });
    return (v, c) => (l(), r("div", {
      ref_key: "colRef",
      ref: a,
      class: R(h.value),
      style: Q(p.value)
    }, [
      O(v.$slots, "default")
    ], 6));
  }
}), La = {
  key: 0,
  class: "apron-image__placeholder"
}, Ma = { class: "apron-image__icon" }, Aa = {
  key: 1,
  class: "apron-image__placeholder"
}, Va = { class: "apron-image__icon" }, Sa = { class: "apron-image__text" }, Ta = ["src", "alt"], Wl = /* @__PURE__ */ T({
  inheritAttrs: !1,
  __name: "Image",
  props: {
    src: {},
    alt: {},
    objectFit: { default: "cover" },
    class: {},
    style: {}
  },
  emits: ["load", "error"],
  setup(e, { emit: n }) {
    const a = e, t = n, o = L(null), s = L(a.src ? "loading" : "idle");
    X(() => a.src, (d) => {
      d ? s.value = "loading" : s.value = "idle";
    });
    const i = (d) => {
      s.value = "loaded", t("load", d);
    }, h = (d) => {
      s.value = "error", t("error", d);
    }, p = f(() => [
      "apron-image",
      s.value !== "loaded" && "apron-image--placeholder",
      a.class
    ].filter(Boolean).join(" ")), v = {
      name: "PlaceholderIcon",
      setup() {
        return () => k("svg", {
          width: "40",
          height: "40",
          viewBox: "0 0 40 40",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg"
        }, [
          k("path", {
            d: "M36.6667 21.6375V30C36.6667 32.5312 34.6146 34.5833 32.0833 34.5833H7.91666C5.38541 34.5833 3.33333 32.5312 3.33333 30V9.99999C3.33333 7.46874 5.38541 5.41666 7.91666 5.41666H32.0833C34.6146 5.41666 36.6667 7.46874 36.6667 9.99999V21.6375ZM34.1667 18.7225V9.99999C34.1667 9.7264 34.1128 9.45549 34.0081 9.20273C33.9034 8.94997 33.7499 8.72031 33.5565 8.52685C33.363 8.3334 33.1333 8.17994 32.8806 8.07524C32.6278 7.97054 32.3569 7.91666 32.0833 7.91666H7.91666C7.64307 7.91666 7.37217 7.97054 7.1194 8.07524C6.86664 8.17994 6.63698 8.3334 6.44352 8.52685C6.25007 8.72031 6.09661 8.94997 5.99191 9.20273C5.88722 9.45549 5.83333 9.7264 5.83333 9.99999V23.4562C6.3851 23.3743 6.94217 23.3332 7.49999 23.3333C10.1136 23.3295 12.6463 24.2393 14.66 25.9054C16.6808 20.64 21.7542 17.0833 27.5 17.0833C30.0667 17.0833 32.4608 17.7387 34.1667 18.7225ZM34.1667 21.935C33.9583 21.61 33.3412 21.0892 32.4617 20.6492C31.1237 19.98 29.4158 19.5833 27.5 19.5833C22.7433 19.5833 18.5496 22.5625 16.9362 26.9542C16.8296 27.245 16.6471 27.7479 16.3896 28.4612C16.0896 29.2933 15.0437 29.5592 14.3829 28.9712C13.7408 28.3996 13.2675 27.9921 12.9712 27.7546C11.4206 26.5078 9.4897 25.8298 7.49999 25.8333C6.93499 25.8333 6.37791 25.8867 5.83333 25.9917V30C5.83333 30.2736 5.88722 30.5445 5.99191 30.7972C6.09661 31.05 6.25007 31.2797 6.44352 31.4731C6.63698 31.6666 6.86664 31.82 7.1194 31.9247C7.37217 32.0294 7.64307 32.0833 7.91666 32.0833H32.0833C32.3569 32.0833 32.6278 32.0294 32.8806 31.9247C33.1333 31.82 33.363 31.6666 33.5565 31.4731C33.7499 31.2797 33.9034 31.05 34.0081 30.7972C34.1128 30.5445 34.1667 30.2736 34.1667 30V21.9346V21.935ZM12.5 18.75C11.5054 18.75 10.5516 18.3549 9.84834 17.6516C9.14508 16.9484 8.74999 15.9946 8.74999 15C8.74999 14.0054 9.14508 13.0516 9.84834 12.3483C10.5516 11.6451 11.5054 11.25 12.5 11.25C13.4946 11.25 14.4484 11.6451 15.1516 12.3483C15.8549 13.0516 16.25 14.0054 16.25 15C16.25 15.9946 15.8549 16.9484 15.1516 17.6516C14.4484 18.3549 13.4946 18.75 12.5 18.75ZM12.5 16.25C12.8315 16.25 13.1495 16.1183 13.3839 15.8839C13.6183 15.6495 13.75 15.3315 13.75 15C13.75 14.6685 13.6183 14.3505 13.3839 14.1161C13.1495 13.8817 12.8315 13.75 12.5 13.75C12.1685 13.75 11.8505 13.8817 11.6161 14.1161C11.3817 13.8817 11.25 14.6685 11.25 15C11.25 15.3315 11.3817 15.6495 11.6161 15.8839C11.8505 16.1183 12.1685 16.25 12.5 16.25Z",
            fill: "currentColor"
          })
        ]);
      }
    }, c = {
      name: "ErrorIcon",
      setup() {
        return () => k("svg", {
          width: "40",
          height: "40",
          viewBox: "0 0 40 40",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg"
        }, [
          k("path", {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M9.84833 17.6515C10.5516 18.3548 11.5054 18.7498 12.5 18.7498C13.4945 18.7498 14.4484 18.3548 15.1516 17.6515C15.8549 16.9482 16.25 15.9944 16.25 14.9998C16.25 14.0053 15.8549 13.0514 15.1516 12.3482C14.4484 11.6449 13.4945 11.2498 12.5 11.2498C11.5054 11.2498 10.5516 11.6449 9.84833 12.3482C9.14507 13.0514 8.74998 14.0053 8.74998 14.9998C8.74998 15.9944 9.14507 16.9482 9.84833 17.6515ZM13.3839 15.8837C13.1494 16.1181 12.8315 16.2498 12.5 16.2498C12.1685 16.2498 11.8505 16.1181 11.6161 15.8837C11.3817 15.6493 11.25 15.3314 11.25 14.9998C11.25 14.6683 11.3817 14.3504 11.6161 14.116C11.8505 13.8815 12.1685 13.7498 12.5 13.7498C12.8315 13.7498 13.1494 13.8815 13.3839 14.116C13.6183 14.3504 13.75 14.6683 13.75 14.9998C13.75 15.3314 13.6183 15.6493 13.3839 15.8837Z",
            fill: "currentColor"
          }),
          k("path", {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M35.4166 25C36.107 25 36.6666 24.4404 36.6666 23.75V9.99984C36.6666 7.46859 34.6146 5.4165 32.0833 5.4165H7.91665C5.3854 5.4165 3.33331 7.46859 3.33331 9.99984V29.9998C3.33331 32.5311 5.3854 34.5832 7.91665 34.5832H24.75C25.4403 34.5832 26 34.0235 26 33.3332C26 32.6428 25.4403 32.0832 24.75 32.0832H7.91665C7.64306 32.0832 7.37215 32.0293 7.11939 31.9246C6.86663 31.8199 6.63696 31.6664 6.44351 31.473C6.25005 31.2795 6.09659 31.0499 5.9919 30.7971C5.8872 30.5443 5.83331 30.2734 5.83331 29.9998V25.9915C6.3779 25.8865 6.93498 25.8332 7.49998 25.8332C9.48968 25.8296 11.4206 26.5077 12.9712 27.7544C13.2675 27.9919 13.7408 28.3994 14.3829 28.9711C15.0437 29.559 16.0896 29.2932 16.3896 28.4611C16.6471 27.7478 16.8296 27.2448 16.9362 26.954C18.5496 22.5623 22.7433 19.5832 27.5 19.5832C29.4158 19.5832 31.1237 19.9798 32.4616 20.649C33.3412 21.089 33.9583 21.6098 34.1666 21.9348V23.75C34.1666 24.4404 34.7263 25 35.4166 25ZM34.1666 9.99984V18.7223C32.4608 17.7386 30.0666 17.0832 27.5 17.0832C21.7541 17.0832 16.6808 20.6398 14.66 25.9053C12.6463 24.2392 10.1136 23.3294 7.49998 23.3332C6.94216 23.3331 6.38509 23.3741 5.83331 23.4561V9.99984C5.83331 9.72625 5.8872 9.45534 5.9919 9.20258C6.09659 8.94982 6.25005 8.72015 6.44351 8.5267C6.63696 8.33324 6.86663 8.17979 7.11939 8.07509C7.37215 7.97039 7.64306 7.9165 7.91665 7.9165H32.0833C32.3569 7.9165 32.6278 7.97039 32.8806 8.07509C33.1333 8.17979 33.363 8.33324 33.5565 8.5267C33.7499 8.72015 33.9034 8.94982 34.0081 9.20258C34.1128 9.45534 34.1666 9.72625 34.1666 9.99984Z",
            fill: "currentColor"
          }),
          k("path", {
            d: "M34.7382 26.073L32.147 28.6642L29.558 26.0751C29.4608 25.9776 29.3454 25.9002 29.2182 25.8473C29.0911 25.7945 28.9548 25.7672 28.8171 25.767C28.6794 25.7669 28.543 25.7939 28.4158 25.8465C28.2885 25.8991 28.1729 25.9762 28.0755 26.0735C27.9782 26.1709 27.901 26.2866 27.8484 26.4139C27.7958 26.5411 27.7689 26.6775 27.7691 26.8152C27.7692 26.9529 27.7966 27.0892 27.8495 27.2163C27.9024 27.3435 27.9799 27.4589 28.0775 27.5561L30.6681 30.1467L28.0757 32.7391C27.8787 32.936 27.768 33.203 27.7679 33.4815C27.7678 33.76 27.8783 34.0271 28.0751 34.2242C28.1726 34.3221 28.2884 34.3999 28.4159 34.4531C28.5435 34.5063 28.6803 34.5339 28.8185 34.5342C28.9564 34.5349 29.093 34.5083 29.2206 34.456C29.3482 34.4037 29.4642 34.3267 29.562 34.2294L32.1564 31.635L34.7434 34.222C34.9484 34.427 35.2153 34.5313 35.4835 34.5309C35.6212 34.5313 35.7576 34.5044 35.8848 34.4517C36.0121 34.3991 36.1276 34.3218 36.2249 34.2243C36.3222 34.1269 36.3995 34.0113 36.4521 33.884C36.5048 33.7568 36.5318 33.6204 36.5318 33.4827C36.5317 33.3449 36.5045 33.2086 36.4517 33.0814C36.3989 32.9541 36.3216 32.8386 36.2242 32.7413L33.6369 30.154L36.2281 27.5629C36.6379 27.1531 36.635 26.4857 36.225 26.076C35.8152 25.6666 35.1477 25.6635 34.7382 26.073Z",
            fill: "currentColor"
          })
        ]);
      }
    };
    return (d, C) => (l(), r("div", {
      class: R(p.value),
      style: Q(e.style)
    }, [
      e.src ? s.value !== "loaded" ? (l(), r("div", Aa, [
        g("span", Va, [
          s.value === "error" ? (l(), D(c, { key: 0 })) : (l(), D(v, { key: 1 }))
        ]),
        g("span", Sa, E(s.value === "loading" ? "图片加载中" : "图片加载失败"), 1)
      ])) : V("", !0) : (l(), r("div", La, [
        g("span", Ma, [
          te(v)
        ])
      ])),
      e.src ? (l(), r("img", Z({
        key: 2,
        ref_key: "imgRef",
        ref: o,
        src: e.src,
        alt: e.alt,
        class: "apron-image__img",
        style: { objectFit: e.objectFit, opacity: s.value === "loaded" ? 1 : 0 },
        onLoad: i,
        onError: h
      }, d.$attrs), null, 16, Ta)) : V("", !0)
    ], 6));
  }
}), Ra = ["type", "inputmode", "pattern", "value", "disabled"], Ea = { class: "apron-input-otp__display" }, Fa = {
  key: 0,
  class: "apron-input-otp__separator"
}, Pa = {
  key: 0,
  class: "apron-input-otp__cursor"
}, Yl = /* @__PURE__ */ T({
  __name: "InputOtp",
  props: {
    format: { default: "******" },
    size: { default: "default" },
    square: { type: Boolean, default: !1 },
    type: { default: "number" },
    value: {},
    defaultValue: { default: "" },
    status: { default: "default" },
    onChange: {},
    onFinish: {},
    onComplete: {},
    onStatusReset: {},
    disabled: { type: Boolean, default: !1 },
    autoFocus: { type: Boolean, default: !1 },
    class: {}
  },
  emits: ["update:value", "change", "finish", "complete", "status-reset"],
  setup(e, { expose: n, emit: a }) {
    const t = e, o = a, s = Pe(), i = L(null), h = L(!1), p = L(t.defaultValue), v = f(() => {
      const { type: b, size: $, onChange: _, class: F, ...W } = s;
      return W;
    });
    n({
      $el: i,
      focus: () => {
        var b;
        return (b = i.value) == null ? void 0 : b.focus();
      },
      blur: () => {
        var b;
        return (b = i.value) == null ? void 0 : b.blur();
      }
    }), se(() => {
      t.autoFocus && i.value && i.value.focus();
    });
    const c = f(() => t.value !== void 0), d = f(() => c.value ? t.value || "" : p.value || ""), C = f(() => {
      const b = [];
      let $ = 0;
      for (const _ of t.format)
        _ === "*" ? (b.push({ type: "input", index: $ }), $++) : b.push({ type: "separator", char: _ });
      return {
        slots: b,
        inputCount: $
      };
    }), w = f(() => t.type === "number" ? "tel" : "text"), m = f(() => t.type === "number" ? "numeric" : "text"), y = f(() => t.type === "number" ? "[0-9]*" : void 0), S = (b) => {
      var F, W, x;
      let _ = b.target.value;
      t.type === "number" && (_ = _.replace(/\D/g, "")), _ = _.slice(0, C.value.inputCount), c.value || (p.value = _), o("update:value", _), o("change", _), (F = t.onChange) == null || F.call(t, _), _.length === C.value.inputCount && (o("finish", _), o("complete", _), (W = t.onFinish) == null || W.call(t, _), (x = t.onComplete) == null || x.call(t, _));
    }, j = (b) => {
      var $, _;
      if (t.status === "error" && b.key === "Backspace") {
        b.preventDefault();
        const F = "";
        c.value || (p.value = F), o("update:value", F), o("change", F), ($ = t.onChange) == null || $.call(t, F), o("status-reset"), (_ = t.onStatusReset) == null || _.call(t);
      }
    }, z = () => {
      h.value = !0;
    }, q = () => {
      h.value = !1;
    }, A = () => {
      !t.disabled && i.value && i.value.focus();
    }, M = f(() => Math.min(d.value.length, C.value.inputCount - 1)), H = (b) => h.value && b === M.value, P = (b) => !!d.value[b], u = (b) => d.value[b] || "", B = f(() => [
      "apron-input-otp",
      `apron-input-otp--${t.size}`,
      t.square && "apron-input-otp--square",
      h.value && "apron-input-otp--focused",
      t.disabled && "apron-input-otp--disabled",
      t.status !== "default" && `apron-input-otp--${t.status}`,
      t.class
    ].filter(Boolean).join(" "));
    return (b, $) => (l(), r("div", {
      class: R(B.value),
      onClick: A
    }, [
      g("input", Z({
        ref_key: "inputRef",
        ref: i,
        type: w.value,
        inputmode: m.value,
        pattern: y.value,
        class: "apron-input-otp__hidden-input",
        value: d.value,
        onInput: S,
        onKeydown: j,
        onFocus: z,
        onBlur: q,
        disabled: e.disabled,
        autocomplete: "one-time-code"
      }, v.value), null, 16, Ra),
      g("div", Ea, [
        (l(!0), r(G, null, ae(C.value.slots, (_, F) => (l(), r(G, { key: F }, [
          _.type === "separator" ? (l(), r("span", Fa, E(_.char), 1)) : (l(), r("span", {
            key: 1,
            class: R([
              "apron-input-otp__slot",
              H(_.index) && "apron-input-otp__slot--active",
              P(_.index) && "apron-input-otp__slot--filled"
            ])
          }, [
            Y(E(u(_.index)) + " ", 1),
            H(_.index) && !P(_.index) ? (l(), r("span", Pa)) : V("", !0)
          ], 2))
        ], 64))), 128))
      ])
    ], 2));
  }
}), ja = { class: "apron-alert__icon" }, Oa = { class: "apron-alert__message" }, Ia = /* @__PURE__ */ T({
  __name: "Message",
  props: {
    type: { default: "info" },
    message: {},
    duration: { default: 5e3 },
    leaving: { type: Boolean, default: !1 }
  },
  emits: ["close"],
  setup(e, { expose: n, emit: a }) {
    const t = e, o = a, s = L(!1), i = L(!1), h = L(!1), p = L(null), v = f(() => Re[t.type]), c = f(() => t.message), d = f(() => [
      "apron-alert",
      `apron-alert--${t.type}`,
      h.value && !i.value && "apron-alert--visible",
      i.value && "apron-alert--leaving"
    ].filter(Boolean).join(" "));
    X(() => t.leaving, (m) => {
      m && w();
    });
    const C = () => {
      s.value = !0, i.value = !1, requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          h.value = !0;
        });
      }), t.duration > 0 && (p.value = setTimeout(() => {
        w();
      }, t.duration));
    }, w = () => {
      p.value && (clearTimeout(p.value), p.value = null), i.value = !0, h.value = !1, setTimeout(() => {
        s.value = !1, o("close");
      }, 300);
    };
    return n({
      show: C,
      close: w
    }), se(() => {
      C();
    }), ee(() => {
      p.value && clearTimeout(p.value);
    }), (m, y) => c.value ? (l(), r("div", {
      key: 0,
      class: R(d.value)
    }, [
      g("span", ja, [
        (l(), D(U(v.value)))
      ]),
      g("span", Oa, E(c.value), 1)
    ], 2)) : V("", !0);
  }
}), Da = { class: "apron-alert-root" }, Na = {
  key: 0,
  class: "apron-alert-container"
}, za = /* @__PURE__ */ T({
  __name: "MessageManager",
  setup(e, { expose: n }) {
    const a = L([]), t = /* @__PURE__ */ new Map(), o = (p, v, c = 5e3) => {
      const d = `apron-message-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`, C = {
        id: d,
        type: p,
        message: v,
        visible: !0,
        leaving: !1
      };
      if (a.value.push(C), c > 0) {
        const w = setTimeout(() => {
          s(d);
        }, c);
        t.set(d, w);
      }
      return d;
    }, s = (p) => {
      const v = a.value.findIndex((c) => c.id === p);
      if (v !== -1) {
        const c = t.get(p);
        c && (clearTimeout(c), t.delete(p)), a.value[v].leaving = !0;
      }
    }, i = (p) => {
      const v = a.value.findIndex((c) => c.id === p);
      v !== -1 && a.value.splice(v, 1);
    };
    return n({
      addMessage: o,
      handleClose: i,
      clearAll: () => {
        a.value.forEach((p) => {
          p.leaving = !0;
        }), t.forEach((p) => clearTimeout(p)), t.clear();
      }
    }), (p, v) => (l(), D(ge, { to: "body" }, [
      g("div", Da, [
        a.value.length > 0 ? (l(), r("div", Na, [
          (l(!0), r(G, null, ae(a.value, (c) => (l(), D(Ia, {
            key: c.id,
            type: c.type,
            message: c.message,
            duration: 0,
            leaving: c.leaving,
            onClose: (d) => i(c.id)
          }, null, 8, ["type", "message", "leaving", "onClose"]))), 128))
        ])) : V("", !0)
      ])
    ]));
  }
});
let ve = null, ye = null;
const qa = typeof window < "u" && typeof document < "u", Ha = () => {
  qa && (ye || (ye = document.createElement("div"), ye.className = "apron-alert-root", document.body.appendChild(ye), ve = Se(za).mount(ye)));
}, Ce = (e, n, a = 5e3) => (Ha(), ve ? ve.addMessage(e, n, a) : ""), Ka = (e) => {
  ve && ve.handleClose(e);
}, Za = () => {
  ve && ve.clearAll();
}, Ga = {
  show: (e, n, a) => Ce(e, n, a),
  info: (e, n) => Ce("info", e, n),
  success: (e, n) => Ce("success", e, n),
  warning: (e, n) => Ce("warning", e, n),
  error: (e, n) => Ce("error", e, n),
  remove: Ka,
  clear: Za
}, Ul = Ga, Wa = ["aria-labelledby"], Ya = {
  key: 1,
  class: "apron-modal__header"
}, Ua = {
  id: "modal-title",
  class: "apron-modal__title"
}, Xa = { key: 2 }, Ja = { class: "apron-modal__body" }, Qa = {
  key: 2,
  class: "apron-modal__footer"
}, en = /* @__PURE__ */ T({
  __name: "Modal",
  props: {
    open: { type: Boolean, default: !1 },
    title: {},
    closable: { type: Boolean, default: !0 },
    closeByOverlay: { type: Boolean, default: !0 },
    width: { default: 520 },
    footer: {},
    showFooter: { type: Boolean, default: !0 },
    okText: { default: "确定" },
    cancelText: { default: "取消" },
    okButtonProps: {},
    cancelButtonProps: {},
    showCancel: { type: Boolean, default: !0 },
    class: {},
    centered: { type: Boolean, default: !0 }
  },
  emits: ["update:open", "close", "ok", "afterOpenChange"],
  setup(e, { emit: n }) {
    const a = {
      name: "CloseIcon",
      setup() {
        return () => k("svg", {
          width: "20",
          height: "20",
          viewBox: "0 0 20 20",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg"
        }, [
          k("path", {
            d: "M5 5L15 15M15 5L5 15",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linecap": "round"
          })
        ]);
      }
    }, t = e, o = n, s = L(null), i = L(!1), h = L(!1);
    X(() => t.open, (y) => {
      y ? (i.value = !0, h.value = !0, document.body.style.overflow = "hidden", pe(() => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            h.value = !1;
          });
        });
      })) : i.value && (h.value = !0, setTimeout(() => {
        i.value = !1, h.value = !1, document.body.style.overflow = "", o("afterOpenChange", !1);
      }, 300));
    }, { immediate: !0 }), X([() => t.open, h, i], ([y, S, j]) => {
      y && !S && j && o("afterOpenChange", !0);
    });
    const p = (y) => {
      y.key === "Escape" && t.open && t.closable && c();
    };
    X(() => t.open, (y) => {
      y ? document.addEventListener("keydown", p) : document.removeEventListener("keydown", p);
    }, { immediate: !0 }), ee(() => {
      document.removeEventListener("keydown", p), document.body.style.overflow = "";
    });
    const v = (y) => {
      y.target === y.currentTarget && t.closeByOverlay && t.closable && c();
    }, c = () => {
      o("update:open", !1), o("close");
    }, d = () => {
      o("ok");
    }, C = f(() => ({
      width: typeof t.width == "number" ? `${t.width}px` : t.width
    })), w = f(() => [
      "apron-modal-root",
      t.open && !h.value && "apron-modal-root--open",
      h.value && (t.open ? "apron-modal-root--entering" : "apron-modal-root--leaving"),
      t.class
    ].filter(Boolean).join(" ")), m = f(() => [
      "apron-modal",
      t.centered && "apron-modal--centered"
    ].filter(Boolean).join(" "));
    return (y, S) => (l(), D(ge, { to: "body" }, [
      i.value ? (l(), r("div", {
        key: 0,
        class: R(w.value)
      }, [
        g("div", {
          class: "apron-modal__overlay",
          onClick: v
        }),
        g("div", {
          class: "apron-modal__wrapper",
          onClick: v
        }, [
          g("div", {
            ref_key: "modalRef",
            ref: s,
            class: R(m.value),
            style: Q(C.value),
            role: "dialog",
            "aria-modal": "true",
            "aria-labelledby": e.title ? "modal-title" : void 0,
            onClick: S[0] || (S[0] = je(() => {
            }, ["stop"]))
          }, [
            e.closable ? (l(), r("button", {
              key: 0,
              type: "button",
              class: "apron-modal__close",
              onClick: c,
              "aria-label": "关闭"
            }, [
              te(a)
            ])) : V("", !0),
            e.title ? (l(), r("div", Ya, [
              g("div", Ua, [
                typeof e.title == "function" ? (l(), D(U(e.title), { key: 0 })) : typeof e.title == "object" ? (l(), D(U(() => e.title), { key: 1 })) : (l(), r("span", Xa, E(e.title), 1))
              ])
            ])) : V("", !0),
            g("div", Ja, [
              O(y.$slots, "default")
            ]),
            e.showFooter && e.footer !== null ? (l(), r("div", Qa, [
              e.footer !== void 0 ? (l(), r(G, { key: 0 }, [
                typeof e.footer == "function" ? (l(), D(U(e.footer), { key: 0 })) : typeof e.footer == "object" ? (l(), D(U(() => e.footer), { key: 1 })) : O(y.$slots, "footer", {}, void 0, void 0, 2)
              ], 64)) : (l(), r(G, { key: 1 }, [
                e.showCancel ? (l(), D(K(ie), Z({
                  key: 0,
                  variant: "default"
                }, e.cancelButtonProps, { onClick: c }), {
                  default: ne(() => [
                    Y(E(e.cancelText), 1)
                  ]),
                  _: 1
                }, 16)) : V("", !0),
                te(K(ie), Z({ variant: "primary" }, e.okButtonProps, { onClick: d }), {
                  default: ne(() => [
                    Y(E(e.okText), 1)
                  ]),
                  _: 1
                }, 16)
              ], 64))
            ])) : V("", !0)
          ], 14, Wa)
        ])
      ], 2)) : V("", !0)
    ]));
  }
}), tn = ["disabled"], an = {
  key: 0,
  class: "apron-pagination__item apron-pagination__ellipsis"
}, nn = ["onClick", "disabled", "aria-current"], ln = ["disabled"], Xl = /* @__PURE__ */ T({
  __name: "Pagination",
  props: {
    count: {},
    pageSize: { default: 10 },
    current: {},
    defaultCurrent: { default: 1 },
    size: { default: "default" },
    disabled: { type: Boolean, default: !1 },
    class: {}
  },
  emits: ["update:current", "change"],
  setup(e, { emit: n }) {
    const a = e, t = n, o = L(a.defaultCurrent), s = f(() => a.current ?? o.value), i = f(() => Math.ceil(a.count / a.pageSize)), h = (m) => {
      a.disabled || m < 1 || m > i.value || m !== s.value && (a.current === void 0 && (o.value = m), t("update:current", m), t("change", m));
    }, p = f(() => {
      const m = [];
      if (i.value <= 0) return m;
      if (i.value <= 7)
        for (let y = 1; y <= i.value; y++)
          m.push(y);
      else {
        const y = s.value > 4, S = s.value < i.value - 3;
        if (!y && S) {
          for (let j = 1; j <= 5; j++)
            m.push(j);
          m.push("ellipsis-right"), m.push(i.value);
        } else if (y && !S) {
          m.push(1), m.push("ellipsis-left");
          for (let j = i.value - 4; j <= i.value; j++)
            m.push(j);
        } else if (y && S) {
          m.push(1), m.push("ellipsis-left");
          for (let j = s.value - 1; j <= s.value + 1; j++)
            m.push(j);
          m.push("ellipsis-right"), m.push(i.value);
        }
      }
      return m;
    }), v = (m, y) => m === "ellipsis-left" || m === "ellipsis-right" ? `${m}-${y}` : m, c = f(() => [
      "apron-pagination",
      `apron-pagination--${a.size}`,
      a.disabled && "apron-pagination--disabled",
      a.class
    ].filter(Boolean).join(" ")), d = {
      name: "LeftArrowIcon",
      setup() {
        return () => k("svg", {
          width: "12",
          height: "12",
          viewBox: "0 0 12 12",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg"
        }, [
          k("path", {
            d: "M7.5 9L4.5 6L7.5 3",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linecap": "round",
            "stroke-linejoin": "round"
          })
        ]);
      }
    }, C = {
      name: "RightArrowIcon",
      setup() {
        return () => k("svg", {
          width: "12",
          height: "12",
          viewBox: "0 0 12 12",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg"
        }, [
          k("path", {
            d: "M4.5 3L7.5 6L4.5 9",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linecap": "round",
            "stroke-linejoin": "round"
          })
        ]);
      }
    }, w = {
      name: "EllipsisIcon",
      setup() {
        return () => k("svg", {
          width: "12",
          height: "12",
          viewBox: "0 0 12 12",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg"
        }, [
          k("circle", {
            cx: "2",
            cy: "6",
            r: "1",
            fill: "currentColor"
          }),
          k("circle", {
            cx: "6",
            cy: "6",
            r: "1",
            fill: "currentColor"
          }),
          k("circle", {
            cx: "10",
            cy: "6",
            r: "1",
            fill: "currentColor"
          })
        ]);
      }
    };
    return (m, y) => i.value > 0 ? (l(), r("nav", {
      key: 0,
      class: R(c.value),
      "aria-label": "分页导航"
    }, [
      g("button", {
        type: "button",
        class: R([
          "apron-pagination__item",
          "apron-pagination__arrow",
          s.value === 1 || e.disabled ? "apron-pagination__item--disabled" : ""
        ]),
        onClick: y[0] || (y[0] = (S) => h(s.value - 1)),
        disabled: e.disabled || s.value === 1,
        "aria-label": "上一页"
      }, [
        te(d)
      ], 10, tn),
      (l(!0), r(G, null, ae(p.value, (S, j) => (l(), r(G, {
        key: v(S, j)
      }, [
        S === "ellipsis-left" || S === "ellipsis-right" ? (l(), r("span", an, [
          te(w)
        ])) : (l(), r("button", {
          key: 1,
          type: "button",
          class: R([
            "apron-pagination__item",
            S === s.value ? "apron-pagination__item--active" : ""
          ]),
          onClick: (z) => h(S),
          disabled: e.disabled,
          "aria-current": S === s.value ? "page" : void 0
        }, E(S), 11, nn))
      ], 64))), 128)),
      g("button", {
        type: "button",
        class: R([
          "apron-pagination__item",
          "apron-pagination__arrow",
          s.value === i.value || e.disabled ? "apron-pagination__item--disabled" : ""
        ]),
        onClick: y[1] || (y[1] = (S) => h(s.value + 1)),
        disabled: e.disabled || s.value === i.value,
        "aria-label": "下一页"
      }, [
        te(C)
      ], 10, ln)
    ], 2)) : V("", !0);
  }
}), on = ["data-popover-trigger"], sn = ["data-popover-bridge"], rn = { class: "apron-popover__content" }, cn = {
  key: 0,
  class: "apron-popover__title"
}, un = { key: 2 }, dn = {
  key: 1,
  class: "apron-popover__body"
}, pn = { key: 2 }, Jl = /* @__PURE__ */ T({
  __name: "Popover",
  props: /* @__PURE__ */ xe({
    mode: { default: "click" },
    title: { type: [String, Object, Function], default: void 0 },
    content: { type: [String, Object, Function], default: void 0 },
    class: { default: "" }
  }, {
    visible: { type: Boolean, default: !1 },
    visibleModifiers: {}
  }),
  emits: /* @__PURE__ */ xe(["update:visible", "open", "close"], ["update:visible"]),
  setup(e, { emit: n }) {
    const a = /* @__PURE__ */ new Map(), t = (_, F) => {
      a.set(_, F);
    }, o = (_) => {
      a.delete(_);
    }, s = (_) => {
      a.forEach((F, W) => {
        W !== _ && F();
      });
    };
    let i = 0;
    const h = () => `popover-${++i}`, p = e, v = n, c = Te(e, "visible"), d = L(null), C = L(null), w = h(), m = L(null), y = L({ top: 0, left: 0 }), S = f(() => [
      "apron-popover",
      p.class
    ].filter(Boolean).join(" ")), j = f(() => {
      if (p.mode !== "hover" || !c.value) return { display: "none" };
      const _ = q();
      if (!_ || !d.value) return { display: "none" };
      const F = _.getBoundingClientRect(), W = d.value.getBoundingClientRect(), x = 4, I = F.top - x + window.scrollY, N = x, J = Math.min(F.left, W.left) + window.scrollX, he = Math.max(F.right, W.right) + window.scrollX - J;
      return {
        position: "absolute",
        top: `${I}px`,
        left: `${J}px`,
        width: `${he}px`,
        height: `${N}px`,
        zIndex: "9999",
        pointerEvents: "auto"
      };
    }), z = () => {
      const _ = q();
      if (!_ || !d.value) return;
      const F = _.getBoundingClientRect(), W = d.value.getBoundingClientRect(), I = F.top - W.height - 4 + window.scrollY;
      let N = F.left + F.width / 2 - W.width / 2 + window.scrollX;
      N < 8 && (N = 8), N + W.width > window.innerWidth - 8 && (N = window.innerWidth - W.width - 8), y.value = { top: I, left: N };
    }, q = () => C.value ? C.value : document.querySelector(`[data-popover-trigger="${w}"]`), A = () => {
      s(w), c.value = !0, v("open");
    }, M = () => {
      c.value = !1, v("close");
    };
    se(() => {
      t(w, M);
    }), ee(() => {
      o(w), m.value && window.clearTimeout(m.value);
    }), X(c, (_) => {
      _ ? pe(() => {
        z(), window.addEventListener("resize", z), window.addEventListener("scroll", z, !0);
      }) : (window.removeEventListener("resize", z), window.removeEventListener("scroll", z, !0));
    });
    const H = (_) => {
      if (c.value) {
        const F = q(), W = F && !F.contains(_.target), x = d.value && !d.value.contains(_.target), I = document.querySelector(`[data-popover-bridge="${w}"]`), N = !I || !I.contains(_.target);
        W && x && N && (p.mode === "hover" && m.value && (window.clearTimeout(m.value), m.value = null), M());
      }
    };
    se(() => {
      document.addEventListener("mousedown", H);
    }), ee(() => {
      document.removeEventListener("mousedown", H);
    });
    const P = () => {
      p.mode === "click" && (c.value ? M() : A());
    }, u = () => {
      p.mode === "hover" && (m.value && (window.clearTimeout(m.value), m.value = null), A());
    }, B = () => {
      p.mode === "hover" && (m.value = window.setTimeout(() => {
        M(), m.value = null;
      }, 300));
    }, b = () => {
      p.mode === "hover" && m.value && (window.clearTimeout(m.value), m.value = null);
    }, $ = () => {
      p.mode === "hover" && (m.value = window.setTimeout(() => {
        M(), m.value = null;
      }, 300));
    };
    return (_, F) => (l(), r(G, null, [
      g("div", {
        ref: (W) => {
          W && (C.value = W.firstElementChild);
        },
        "data-popover-trigger": K(w)
      }, [
        O(_.$slots, "trigger", {
          open: A,
          close: M,
          visible: c.value,
          triggerRef: C.value,
          handleClick: P,
          handleMouseEnter: u,
          handleMouseLeave: B
        })
      ], 8, on),
      (l(), D(ge, { to: "body" }, [
        c.value && p.mode === "hover" ? (l(), r("div", {
          key: 0,
          "data-popover-bridge": K(w),
          class: "apron-popover__bridge",
          style: Q(j.value),
          onMouseenter: b
        }, null, 44, sn)) : V("", !0),
        c.value ? (l(), r("div", {
          key: 1,
          ref_key: "popoverRef",
          ref: d,
          class: R(S.value),
          style: Q({ top: y.value.top + "px", left: y.value.left + "px" }),
          onMouseenter: b,
          onMouseleave: $
        }, [
          F[0] || (F[0] = g("div", { class: "apron-popover__arrow" }, null, -1)),
          g("div", rn, [
            e.title ? (l(), r("div", cn, [
              typeof e.title == "function" ? (l(), D(U(e.title), { key: 0 })) : typeof e.title == "object" ? (l(), D(U(() => e.title), { key: 1 })) : (l(), r("span", un, E(e.title), 1))
            ])) : V("", !0),
            e.content || _.$slots.default ? (l(), r("div", dn, [
              O(_.$slots, "default", {}, () => [
                typeof e.content == "function" ? (l(), D(U(e.content), { key: 0 })) : typeof e.content == "object" ? (l(), D(U(() => e.content), { key: 1 })) : (l(), r("span", pn, E(e.content), 1))
              ])
            ])) : V("", !0)
          ])
        ], 38)) : V("", !0)
      ]))
    ], 64));
  }
}), vn = ["data-popover-trigger"], fn = { class: "apron-popover__content" }, hn = {
  key: 0,
  class: "apron-popover__title"
}, mn = { key: 2 }, gn = {
  key: 1,
  class: "apron-popover__body"
}, bn = { key: 2 }, yn = { class: "apron-popover__footer" }, Ql = /* @__PURE__ */ T({
  __name: "PopoverConfirm",
  props: /* @__PURE__ */ xe({
    title: { type: [String, Object, Function], default: void 0 },
    content: { type: [String, Object, Function], default: void 0 },
    cancelText: { default: "取消" },
    confirmText: { default: "确定" },
    cancelVariant: { default: "default" },
    confirmVariant: { default: "primary" },
    onCancel: { type: Function, default: void 0 },
    onConfirm: { type: Function, default: void 0 },
    class: { default: "" }
  }, {
    visible: { type: Boolean, default: !1 },
    visibleModifiers: {}
  }),
  emits: /* @__PURE__ */ xe(["update:visible", "open", "close", "cancel", "confirm"], ["update:visible"]),
  setup(e, { emit: n }) {
    const a = /* @__PURE__ */ new Map(), t = (u, B) => {
      a.set(u, B);
    }, o = (u) => {
      a.delete(u);
    }, s = (u) => {
      a.forEach((B, b) => {
        b !== u && B();
      });
    };
    let i = 0;
    const h = () => `popover-confirm-${++i}`, p = e, v = n, c = Te(e, "visible"), d = L(null), C = L(null), w = h(), m = L({ top: 0, left: 0 }), y = f(() => [
      "apron-popover",
      "apron-popover--confirm",
      p.class
    ].filter(Boolean).join(" ")), S = () => {
      const u = j();
      if (!u || !d.value) return;
      const B = u.getBoundingClientRect(), b = d.value.getBoundingClientRect(), _ = B.top - b.height - 4 + window.scrollY;
      let F = B.left + B.width / 2 - b.width / 2 + window.scrollX;
      F < 8 && (F = 8), F + b.width > window.innerWidth - 8 && (F = window.innerWidth - b.width - 8), m.value = { top: _, left: F };
    }, j = () => C.value ? C.value : document.querySelector(`[data-popover-trigger="${w}"]`), z = () => {
      c.value ? A() : q();
    }, q = () => {
      s(w), c.value = !0, v("open");
    }, A = () => {
      c.value = !1, v("close");
    }, M = () => {
      var u;
      A(), v("cancel"), (u = p.onCancel) == null || u.call(p);
    }, H = () => {
      var u;
      A(), v("confirm"), (u = p.onConfirm) == null || u.call(p);
    };
    se(() => {
      t(w, A);
    }), ee(() => {
      o(w);
    }), X(c, (u) => {
      u ? pe(() => {
        S(), window.addEventListener("resize", S), window.addEventListener("scroll", S, !0);
      }) : (window.removeEventListener("resize", S), window.removeEventListener("scroll", S, !0));
    });
    const P = (u) => {
      if (c.value) {
        const B = j(), b = B && !B.contains(u.target), $ = d.value && !d.value.contains(u.target);
        b && $ && A();
      }
    };
    return se(() => {
      document.addEventListener("mousedown", P);
    }), ee(() => {
      document.removeEventListener("mousedown", P);
    }), (u, B) => (l(), r(G, null, [
      g("div", {
        ref: (b) => {
          b && (C.value = b.firstElementChild);
        },
        "data-popover-trigger": K(w)
      }, [
        O(u.$slots, "trigger", {
          open: q,
          close: A,
          visible: c.value,
          triggerRef: C.value,
          handleClick: z
        })
      ], 8, vn),
      (l(), D(ge, { to: "body" }, [
        c.value ? (l(), r("div", {
          key: 0,
          ref_key: "popoverRef",
          ref: d,
          class: R(y.value),
          style: Q({ top: m.value.top + "px", left: m.value.left + "px" })
        }, [
          B[0] || (B[0] = g("div", { class: "apron-popover__arrow" }, null, -1)),
          g("div", fn, [
            e.title ? (l(), r("div", hn, [
              typeof e.title == "function" ? (l(), D(U(e.title), { key: 0 })) : typeof e.title == "object" ? (l(), D(U(() => e.title), { key: 1 })) : (l(), r("span", mn, E(e.title), 1))
            ])) : V("", !0),
            e.content || u.$slots.default ? (l(), r("div", gn, [
              O(u.$slots, "default", {}, () => [
                typeof e.content == "function" ? (l(), D(U(e.content), { key: 0 })) : typeof e.content == "object" ? (l(), D(U(() => e.content), { key: 1 })) : (l(), r("span", bn, E(e.content), 1))
              ])
            ])) : V("", !0),
            g("div", yn, [
              g("button", {
                class: R(["apron-popover__btn", `apron-popover__btn--${e.cancelVariant}`]),
                onClick: M
              }, E(e.cancelText), 3),
              g("button", {
                class: R(["apron-popover__btn", `apron-popover__btn--${e.confirmVariant}`]),
                onClick: H
              }, E(e.confirmText), 3)
            ])
          ])
        ], 6)) : V("", !0)
      ]))
    ], 64));
  }
}), Cn = { class: "apron-rate__stars" }, wn = ["onMousemove", "onClick"], _n = { class: "apron-rate__star-bg" }, kn = {
  key: 0,
  class: "apron-rate__value"
}, eo = /* @__PURE__ */ T({
  __name: "Rate",
  props: {
    value: {},
    defaultValue: { default: 0 },
    count: { default: 5 },
    allowControl: { type: Boolean, default: !1 },
    allowHalf: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    showValue: { type: Boolean, default: !1 },
    class: { default: "" }
  },
  emits: ["update:value", "change"],
  setup(e, { emit: n }) {
    const a = {
      name: "StarFull",
      setup() {
        return () => k("svg", {
          width: "20",
          height: "20",
          viewBox: "0 0 22 22",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg"
        }, [
          k("g", {
            clipPath: "url(#clip-star-full)"
          }, [
            k("path", {
              d: "M12.0684 1.42766L14.3166 6.1909C14.4912 6.55826 14.8262 6.81354 15.2155 6.87259L20.245 7.6362C21.2216 7.7848 21.6133 9.04077 20.9055 9.76132L17.2655 13.4697C16.9847 13.755 16.8573 14.1678 16.9234 14.5713L17.7821 19.8074C17.9495 20.824 16.9269 21.6011 16.0528 21.1212L11.5542 18.6494C11.2075 18.4583 10.7922 18.4583 10.4456 18.6494L5.94682 21.1212C5.07274 21.6011 4.05012 20.824 4.21763 19.8074L5.07633 14.5713C5.14291 14.1678 5.01437 13.7551 4.73364 13.4697L1.09473 9.76132C0.387072 9.04077 0.777494 7.7847 1.75524 7.6362L6.78418 6.87259C7.17226 6.81364 7.50782 6.55828 7.68179 6.1909L9.93048 1.42766C10.3682 0.501896 11.6319 0.501896 12.0684 1.42766Z",
              fill: "#EFBB47"
            })
          ]),
          k("defs", [
            k("clipPath", {
              id: "clip-star-full"
            }, [
              k("rect", {
                width: "22",
                height: "22",
                fill: "white"
              })
            ])
          ])
        ]);
      }
    }, t = {
      name: "StarEmpty",
      setup() {
        return () => k("svg", {
          width: "20",
          height: "20",
          viewBox: "0 0 22 22",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg"
        }, [
          k("g", {
            clipPath: "url(#clip-star-empty)"
          }, [
            k("path", {
              d: "M20.0181 7.45378L14.8627 6.65753C14.716 6.65753 14.6083 6.58078 14.5717 6.46806L12.3193 1.57781C12.175 1.27561 11.9573 1.04777 11.6663 0.896674C10.94 0.517733 10.067 0.819926 9.70498 1.57781L7.41828 6.42728C7.34496 6.50403 7.23727 6.61675 7.12729 6.61675L1.97189 7.41301C1.64653 7.48976 1.35553 7.64085 1.13786 7.8687C0.592535 8.47548 0.592535 9.46121 1.17452 10.0296L4.84058 13.819C4.9139 13.8934 4.98722 14.0469 4.95056 14.1596L4.07987 19.5031C4.00655 19.8053 4.07987 20.1483 4.22423 20.4505C4.58854 21.2084 5.45923 21.4746 6.18557 21.0956L10.7956 18.5558C10.9033 18.5174 11.05 18.5174 11.1577 18.5558L15.77 21.0956C16.0244 21.2467 16.3497 21.2851 16.6774 21.2467C17.477 21.0956 18.0201 20.3378 17.8757 19.5031L17.005 14.1596C17.005 14.0469 17.0417 13.8958 17.115 13.819L20.8177 10.0296C21.0721 9.80417 21.2164 9.49958 21.2531 9.15901C21.3608 8.32438 20.8177 7.5665 20.0181 7.45378ZM15.8433 12.6822C15.4607 13.0827 15.2499 13.6967 15.3553 14.2795L16.1893 19.3976L11.774 16.9681C11.2883 16.6779 10.6605 16.6779 10.177 16.9729L5.76168 19.4024L6.56134 14.2843C6.66445 13.7039 6.49031 13.0875 6.07329 12.687L2.52638 9.05828L7.46411 8.25963C8.05526 8.18528 8.54101 7.82313 8.78618 7.2787L10.9766 2.63308L13.1327 7.30988C13.4123 7.82073 13.8957 8.21646 14.4548 8.29081L19.3925 9.05348L15.8433 12.6822Z",
              fill: "#F3F3F3"
            })
          ]),
          k("defs", [
            k("clipPath", {
              id: "clip-star-empty"
            }, [
              k("rect", {
                width: "22",
                height: "22",
                fill: "white"
              })
            ])
          ])
        ]);
      }
    }, o = {
      name: "StarGray",
      setup() {
        return () => k("svg", {
          width: "20",
          height: "20",
          viewBox: "0 0 20 20",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg"
        }, [
          k("g", {
            clipPath: "url(#clip-star-gray)"
          }, [
            k("path", {
              d: "M10.9713 1.29786L13.0151 5.62808C13.1738 5.96204 13.4784 6.19411 13.8323 6.2478L18.4045 6.94198C19.2924 7.07708 19.6484 8.21887 19.005 8.87391L15.6959 12.2452C15.4407 12.5046 15.3248 12.8798 15.3849 13.2466L16.1656 18.0067C16.3178 18.9309 15.3881 19.6374 14.5935 19.2011L10.5038 16.954C10.1887 16.7803 9.81114 16.7803 9.49597 16.954L5.4062 19.2011C4.61158 19.6374 3.68194 18.9309 3.83421 18.0067L4.61485 13.2466C4.67538 12.8798 4.55853 12.5046 4.30331 12.2452L0.995217 8.87391C0.351888 8.21887 0.706817 7.07699 1.59568 6.94198L6.16744 6.2478C6.52024 6.1942 6.8253 5.96206 6.98345 5.62808L9.02771 1.29786C9.42563 0.456255 10.5745 0.456255 10.9713 1.29786Z",
              fill: "#F3F3F3"
            })
          ]),
          k("defs", [
            k("clipPath", {
              id: "clip-star-gray"
            }, [
              k("rect", {
                width: "20",
                height: "20",
                fill: "white"
              })
            ])
          ])
        ]);
      }
    }, s = e, i = n, h = L(s.defaultValue), p = L(null), v = f(() => s.value !== void 0), c = f(() => v.value ? s.value : h.value), d = f(() => (p.value !== null ? p.value : c.value) ?? 0), C = f(() => d.value.toFixed(1)), w = f(() => [
      "apron-rate",
      s.allowControl && "apron-rate--interactive",
      s.disabled && "apron-rate--disabled",
      s.class
    ].filter(Boolean).join(" ")), m = (A, M) => s.allowHalf && M ? A + 0.5 : A + 1, y = (A) => {
      const M = A + 1, H = A + 0.5;
      let P = 0;
      const u = d.value;
      return u >= M ? P = 100 : u >= H && (P = (u - A) / 1 * 100), P;
    }, S = (A) => [
      "apron-rate__star",
      y(A) > 0 ? "apron-rate__star--active" : "",
      s.allowControl && !s.disabled ? "apron-rate__star--interactive" : ""
    ].filter(Boolean).join(" "), j = (A, M) => {
      if (!s.allowControl || s.disabled) return;
      const P = A.currentTarget.getBoundingClientRect(), u = A.clientX - P.left, B = s.allowHalf && u < P.width / 2;
      p.value = m(M, B);
    }, z = () => {
      !s.allowControl || s.disabled || (p.value = null);
    }, q = (A, M) => {
      if (!s.allowControl || s.disabled) return;
      const P = A.currentTarget.getBoundingClientRect(), u = A.clientX - P.left, B = s.allowHalf && u < P.width / 2, b = m(M, B);
      v.value || (h.value = b), i("update:value", b), i("change", b);
    };
    return (A, M) => (l(), r("div", {
      class: R(w.value),
      onMouseleave: z
    }, [
      g("div", Cn, [
        (l(!0), r(G, null, ae(e.count, (H, P) => (l(), r("span", {
          key: P,
          class: R(S(P)),
          onMousemove: (u) => j(u, P),
          onClick: (u) => q(u, P)
        }, [
          g("span", _n, [
            e.allowControl ? (l(), D(o, { key: 0 })) : (l(), D(t, { key: 1 }))
          ]),
          y(P) > 0 ? (l(), r("span", {
            key: 0,
            class: "apron-rate__star-fg",
            style: Q({
              clipPath: y(P) > 0 && y(P) < 100 ? `inset(0 ${100 - y(P)}% 0 0)` : void 0
            })
          }, [
            te(a)
          ], 4)) : V("", !0)
        ], 42, wn))), 128))
      ]),
      e.showValue ? (l(), r("span", kn, E(C.value), 1)) : V("", !0)
    ], 34));
  }
}), to = /* @__PURE__ */ T({
  __name: "ResponsiveModal",
  props: {
    open: { type: Boolean, default: !1 },
    title: { type: [String, Object, Function], default: void 0 },
    closable: { type: Boolean, default: !0 },
    closeByOverlay: { type: Boolean, default: !0 },
    width: { default: 520 },
    height: { default: "auto" },
    footer: { type: [Object, Function, null], default: void 0 },
    showFooter: { type: Boolean, default: !0 },
    okText: { default: "确定" },
    cancelText: { default: "取消" },
    okButtonProps: { default: () => ({}) },
    cancelButtonProps: { default: () => ({}) },
    showCancel: { type: Boolean, default: !0 },
    class: { default: "" },
    breakpoint: { default: 1024 },
    drawerPlacement: { default: "bottom" }
  },
  emits: ["update:open", "close", "ok", "afterOpenChange"],
  setup(e, { emit: n }) {
    const a = e, t = n, o = L(!1), s = f({
      get: () => a.open,
      set: (d) => t("update:open", d)
    }), i = () => {
      o.value = window.innerWidth < a.breakpoint;
    }, h = () => {
      t("close"), t("update:open", !1);
    }, p = () => {
      t("ok");
    }, v = (d) => {
      t("afterOpenChange", d);
    }, c = f(() => ({
      title: a.title,
      closable: a.closable,
      closeByOverlay: a.closeByOverlay,
      footer: a.footer,
      showFooter: a.showFooter,
      okText: a.okText,
      cancelText: a.cancelText,
      okButtonProps: a.okButtonProps,
      cancelButtonProps: a.cancelButtonProps,
      showCancel: a.showCancel,
      class: a.class
    }));
    return se(() => {
      i(), window.addEventListener("resize", i);
    }), ee(() => {
      window.removeEventListener("resize", i);
    }), (d, C) => o.value ? (l(), D(K(ga), Z({
      key: 0,
      open: s.value,
      "onUpdate:open": C[0] || (C[0] = (w) => s.value = w)
    }, c.value, {
      placement: e.drawerPlacement,
      height: e.height,
      "is-mobile": !0,
      onClose: h,
      onOk: p,
      onAfterOpenChange: v
    }), Le({ _: 2 }, [
      d.$slots.default ? {
        name: "default",
        fn: ne(() => [
          O(d.$slots, "default")
        ]),
        key: "0"
      } : void 0,
      d.$slots.footer ? {
        name: "footer",
        fn: ne(() => [
          O(d.$slots, "footer")
        ]),
        key: "1"
      } : void 0
    ]), 1040, ["open", "placement", "height"])) : (l(), D(K(en), Z({
      key: 1,
      open: s.value,
      "onUpdate:open": C[1] || (C[1] = (w) => s.value = w)
    }, c.value, {
      width: e.width,
      onClose: h,
      onOk: p,
      onAfterOpenChange: v
    }), Le({ _: 2 }, [
      d.$slots.default ? {
        name: "default",
        fn: ne(() => [
          O(d.$slots, "default")
        ]),
        key: "0"
      } : void 0,
      d.$slots.footer ? {
        name: "footer",
        fn: ne(() => [
          O(d.$slots, "footer")
        ]),
        key: "1"
      } : void 0
    ]), 1040, ["open", "width"]));
  }
}), $n = ["tabindex", "aria-expanded", "aria-disabled", "aria-controls"], xn = { key: 2 }, Bn = { key: 1 }, Ln = { class: "apron-select__suffix" }, Mn = ["id"], An = { class: "apron-select__options" }, Vn = ["aria-selected", "aria-disabled", "onClick"], Sn = { key: 2 }, ao = /* @__PURE__ */ T({
  __name: "Select",
  props: {
    modelValue: { default: void 0 },
    defaultValue: { default: void 0 },
    options: { default: () => [] },
    placeholder: { default: "Placeholder goes here" },
    disabled: { type: Boolean, default: !1 },
    loading: { type: Boolean, default: !1 },
    inflow: { type: Boolean, default: !1 },
    class: { default: "" }
  },
  emits: ["update:modelValue", "change", "open-change"],
  setup(e, { emit: n }) {
    const a = {
      name: "ArrowIcon",
      props: {
        isOpen: {
          type: Boolean,
          default: !1
        }
      },
      setup(M) {
        return () => k("svg", {
          width: "20",
          height: "20",
          viewBox: "0 0 20 20",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          class: `apron-select__arrow ${M.isOpen ? "apron-select__arrow--open" : ""}`
        }, [
          k("path", {
            d: "M5 7.5L10 12.5L15 7.5",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linecap": "round",
            "stroke-linejoin": "round"
          })
        ]);
      }
    }, t = {
      name: "LoadingIcon",
      setup() {
        return () => k("svg", {
          width: "20",
          height: "20",
          viewBox: "0 0 20 20",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          class: "apron-select__loading-icon"
        }, [
          k("path", {
            d: "M10 2V5",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linecap": "round"
          }),
          k("path", {
            d: "M10 15V18",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linecap": "round",
            opacity: "0.3"
          }),
          k("path", {
            d: "M4.34 4.34L6.46 6.46",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linecap": "round",
            opacity: "0.9"
          }),
          k("path", {
            d: "M13.54 13.54L15.66 15.66",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linecap": "round",
            opacity: "0.4"
          }),
          k("path", {
            d: "M2 10H5",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linecap": "round",
            opacity: "0.8"
          }),
          k("path", {
            d: "M15 10H18",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linecap": "round",
            opacity: "0.5"
          }),
          k("path", {
            d: "M4.34 15.66L6.46 13.54",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linecap": "round",
            opacity: "0.7"
          }),
          k("path", {
            d: "M13.54 6.46L15.66 4.34",
            stroke: "currentColor",
            "stroke-width": "1.5",
            "stroke-linecap": "round",
            opacity: "0.6"
          })
        ]);
      }
    }, o = e, s = n, i = L(null), h = L(!1), p = L(o.defaultValue), v = ke(), c = f(() => o.modelValue !== void 0), d = f(() => c.value ? o.modelValue : p.value), C = f(() => o.options.find((M) => M.value === d.value)), w = f(() => d.value !== void 0), m = f(() => h.value || w.value), y = f(() => [
      "apron-select",
      m.value && "apron-select--active",
      h.value && "apron-select--open",
      o.disabled && "apron-select--disabled",
      o.loading && "apron-select--loading",
      o.inflow && "apron-select--inflow",
      o.class
    ].filter(Boolean).join(" ")), S = (M) => [
      "apron-select__option",
      M.value === d.value && "apron-select__option--selected",
      M.disabled && "apron-select__option--disabled"
    ].filter(Boolean).join(" "), j = () => {
      if (o.disabled || o.loading) return;
      const M = !h.value;
      h.value = M, s("open-change", M);
    }, z = (M) => {
      M.disabled || (c.value || (p.value = M.value), s("update:modelValue", M.value), s("change", M.value, M), h.value = !1, s("open-change", !1));
    }, q = (M) => {
      if (!(o.disabled || o.loading))
        switch (M.key) {
          case "Enter":
          case " ":
            M.preventDefault(), j();
            break;
          case "Escape":
            h.value = !1, s("open-change", !1);
            break;
          case "ArrowDown":
            M.preventDefault(), h.value || (h.value = !0, s("open-change", !0));
            break;
          case "ArrowUp":
            M.preventDefault(), h.value && (h.value = !1, s("open-change", !1));
            break;
        }
    }, A = (M) => {
      i.value && !i.value.contains(M.target) && (h.value = !1, s("open-change", !1));
    };
    return X(h, (M) => {
      M ? document.addEventListener("mousedown", A) : document.removeEventListener("mousedown", A);
    }), ee(() => {
      document.removeEventListener("mousedown", A);
    }), X(() => o.modelValue, (M) => {
      M !== void 0 && (p.value = M);
    }), (M, H) => (l(), r("div", {
      ref_key: "containerRef",
      ref: i,
      class: R(y.value),
      tabindex: e.disabled || e.loading ? -1 : 0,
      role: "combobox",
      "aria-expanded": h.value,
      "aria-haspopup": "listbox",
      "aria-disabled": e.disabled,
      "aria-controls": `${K(v)}-listbox`,
      onKeydown: q
    }, [
      g("div", {
        class: "apron-select__trigger",
        onClick: j
      }, [
        g("span", {
          class: R([
            "apron-select__value",
            w.value ? "" : "apron-select__value--placeholder"
          ])
        }, [
          C.value ? (l(), r(G, { key: 0 }, [
            typeof C.value.label == "function" ? (l(), D(U(C.value.label), { key: 0 })) : typeof C.value.label == "object" && C.value.label !== null ? (l(), D(U(() => C.value.label), { key: 1 })) : (l(), r("span", xn, E(C.value.label), 1))
          ], 64)) : (l(), r("span", Bn, E(e.placeholder), 1))
        ], 2),
        g("span", Ln, [
          e.loading ? (l(), D(t, { key: 0 })) : (l(), D(a, {
            key: 1,
            "is-open": h.value
          }, null, 8, ["is-open"]))
        ])
      ]),
      h.value && !e.loading ? (l(), r("div", {
        key: 0,
        id: `${K(v)}-listbox`,
        class: "apron-select__dropdown",
        role: "listbox"
      }, [
        g("div", An, [
          (l(!0), r(G, null, ae(e.options, (P) => (l(), r("div", {
            key: P.value,
            class: R(S(P)),
            role: "option",
            "aria-selected": P.value === d.value,
            "aria-disabled": P.disabled,
            onClick: (u) => z(P)
          }, [
            typeof P.label == "function" ? (l(), D(U(P.label), { key: 0 })) : typeof P.label == "object" && P.label !== null ? (l(), D(U(() => P.label), { key: 1 })) : (l(), r("span", Sn, E(P.label), 1))
          ], 10, Vn))), 128))
        ])
      ], 8, Mn)) : V("", !0)
    ], 42, $n));
  }
}), Tn = {
  key: 0,
  class: "apron-spin__overlay apron-spin__overlay--visible"
}, no = /* @__PURE__ */ T({
  __name: "Spin",
  props: {
    loading: { type: Boolean, default: !0 },
    icon: {},
    text: { default: "加载中" },
    placement: { default: "center" },
    className: { default: "" },
    fullscreen: { type: Boolean, default: !1 }
  },
  setup(e, { expose: n }) {
    const a = e, t = T({
      name: "DefaultSpinIcon",
      setup() {
        return () => k(
          "svg",
          {
            class: "apron-spin__icon-svg",
            width: "32",
            height: "32",
            viewBox: "0 0 32 32",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
          },
          [
            k("circle", {
              cx: "16",
              cy: "16",
              r: "14",
              stroke: "currentColor",
              "stroke-width": "3",
              "stroke-linecap": "round",
              opacity: "0.25"
            }),
            k("path", {
              d: "M16 2C8.268 2 2 8.268 2 16",
              stroke: "currentColor",
              "stroke-width": "3",
              "stroke-linecap": "round"
            })
          ]
        );
      }
    }), o = T({
      name: "SpinContent",
      props: {
        icon: [Object, Function],
        text: {
          type: String,
          default: ""
        },
        placement: {
          type: String,
          default: "center"
        },
        inOverlay: {
          type: Boolean,
          default: !1
        }
      },
      setup(d) {
        const C = d.placement === "center";
        return () => {
          const w = [
            "apron-spin__content",
            {
              "apron-spin__content--vertical": C,
              "apron-spin__content--horizontal": !C
            }
          ];
          return d.inOverlay && w.push(`apron-spin__content--${d.placement}`), k(
            "div",
            {
              class: w
            },
            [
              k("span", { class: "apron-spin__icon" }, [
                d.icon ? typeof d.icon == "function" ? d.icon() : d.icon : k(t)
              ]),
              d.text && k("span", { class: "apron-spin__text" }, d.text)
            ].filter(Boolean)
          );
        };
      }
    }), s = T({
      name: "SpinOverlay",
      props: {
        visible: {
          type: Boolean,
          required: !0
        },
        icon: [Object, Function],
        text: String,
        placement: {
          type: String,
          default: "center"
        }
      },
      setup(d) {
        const C = L(!1), w = L(!1);
        let m = null;
        return X(() => d.visible, () => {
          d.visible ? (C.value = !0, w.value = !0, requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              w.value = !1;
            });
          })) : (w.value = !0, m && clearTimeout(m), m = window.setTimeout(() => {
            C.value = !1, w.value = !1;
          }, 300));
        }, { immediate: !0 }), ee(() => {
          m && clearTimeout(m);
        }), () => {
          if (!C.value) return null;
          const S = [
            "apron-spin__overlay",
            d.visible && !w.value && "apron-spin__overlay--visible",
            w.value && (d.visible ? "apron-spin__overlay--entering" : "apron-spin__overlay--leaving")
          ].filter(Boolean).join(" ");
          return k(
            "div",
            { class: S },
            k(o, {
              icon: d.icon,
              text: d.text,
              placement: d.placement,
              inOverlay: !0
            })
          );
        };
      }
    });
    let i = null;
    const h = T({
      name: "FullscreenSpin",
      props: {
        visible: {
          type: Boolean,
          required: !0
        },
        options: {
          type: Object,
          default: () => ({})
        }
      },
      setup(d) {
        const C = L(!1), w = L(!1);
        let m = null;
        return X(() => d.visible, () => {
          d.visible ? (C.value = !0, w.value = !0, document.body.style.overflow = "hidden", requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              w.value = !1;
            });
          })) : (w.value = !0, m && clearTimeout(m), m = window.setTimeout(() => {
            C.value = !1, w.value = !1, document.body.style.overflow = "";
          }, 300));
        }, { immediate: !0 }), ee(() => {
          m && clearTimeout(m), document.body.style.overflow = "";
        }), () => {
          var z, q, A, M;
          if (!C.value) return null;
          const S = [
            "apron-spin",
            "apron-spin--fullscreen",
            d.visible && !w.value && "apron-spin--visible",
            w.value && (d.visible ? "apron-spin--entering" : "apron-spin--leaving"),
            (z = d.options) == null ? void 0 : z.className
          ].filter(Boolean).join(" "), j = [
            "apron-spin__overlay",
            d.visible && !w.value && "apron-spin__overlay--visible",
            w.value && (d.visible ? "apron-spin__overlay--entering" : "apron-spin__overlay--leaving")
          ].filter(Boolean).join(" ");
          return k(
            "div",
            { class: S },
            k(
              "div",
              { class: j },
              k(o, {
                icon: (q = d.options) == null ? void 0 : q.icon,
                text: (A = d.options) == null ? void 0 : A.text,
                placement: (M = d.options) == null ? void 0 : M.placement,
                inOverlay: !0
              })
            )
          );
        };
      }
    }), p = () => {
      if (!i) {
        i = document.createElement("div"), i.className = "apron-spin-root", document.body.appendChild(i);
        const { createApp: d } = require("vue");
        d({
          setup() {
            const w = L(!1), m = L({});
            return window.__APRON_SPIN__ = {
              setVisible: (y) => {
                w.value = y;
              },
              setOptions: (y) => {
                m.value = y;
              }
            }, () => k(h, {
              visible: w.value,
              options: m.value
            });
          }
        }).mount(i);
      }
    };
    return n({
      show: (d = {}) => {
        p(), setTimeout(() => {
          window.__APRON_SPIN__ && (window.__APRON_SPIN__.setOptions(d), window.__APRON_SPIN__.setVisible(!0));
        }, 0);
      },
      close: () => {
        window.__APRON_SPIN__ && window.__APRON_SPIN__.setVisible(!1);
      }
    }), (d, C) => d.$slots.default ? (l(), r("div", {
      key: 0,
      class: R(["apron-spin-wrapper", a.className])
    }, [
      O(d.$slots, "default"),
      te(K(s), {
        visible: a.loading,
        icon: a.icon,
        text: a.text,
        placement: a.placement
      }, null, 8, ["visible", "icon", "text", "placement"])
    ], 2)) : a.loading ? (l(), r("div", {
      key: 1,
      class: R(["apron-spin", [a.className, { "apron-spin--fullscreen": a.fullscreen }]])
    }, [
      a.fullscreen ? (l(), r("div", Tn, [
        te(K(o), {
          icon: a.icon,
          text: a.text,
          placement: a.placement,
          "in-overlay": !0
        }, null, 8, ["icon", "text", "placement"])
      ])) : (l(), D(K(o), {
        key: 1,
        icon: a.icon,
        text: a.text,
        placement: a.placement,
        "in-overlay": !1
      }, null, 8, ["icon", "text", "placement"]))
    ], 2)) : V("", !0);
  }
}), Rn = {
  key: 0,
  class: "apron-step__label apron-step__label--top"
}, En = { class: "apron-step__content" }, Fn = { class: "apron-step__icon" }, Pn = {
  key: 1,
  class: "apron-step__label apron-step__label--bottom"
}, jn = /* @__PURE__ */ T({
  __name: "Step",
  props: {
    item: {},
    status: {},
    isFirst: { type: Boolean },
    isLast: { type: Boolean },
    nextStatus: {},
    labelPlacement: {}
  },
  setup(e) {
    const n = e, a = f(() => [
      "apron-step",
      `apron-step--${n.status}`
    ].filter(Boolean).join(" ")), t = f(() => n.item.width ? {
      width: typeof n.item.width == "number" ? `${n.item.width}px` : n.item.width,
      flex: "none"
    } : {}), o = T({
      name: "CompletedIcon",
      setup() {
        return () => k(
          "svg",
          {
            width: "20",
            height: "20",
            viewBox: "0 0 20 20",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
          },
          [
            k("circle", {
              cx: "10",
              cy: "10",
              r: "10",
              fill: "currentColor"
            }),
            k("path", {
              d: "M6 10L9 13L14 7",
              stroke: "white",
              "stroke-width": "2",
              "stroke-linecap": "round",
              "stroke-linejoin": "round"
            })
          ]
        );
      }
    }), s = T({
      name: "CurrentIcon",
      setup() {
        return () => k(
          "svg",
          {
            width: "24",
            height: "24",
            viewBox: "0 0 24 24",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
          },
          [
            k("circle", {
              cx: "12",
              cy: "12",
              r: "10",
              stroke: "currentColor",
              "stroke-width": "2",
              fill: "white"
            }),
            k("circle", {
              cx: "12",
              cy: "12",
              r: "4",
              fill: "currentColor"
            }),
            k("circle", {
              cx: "12",
              cy: "6",
              r: "1.5",
              fill: "currentColor"
            }),
            k("circle", {
              cx: "12",
              cy: "18",
              r: "1.5",
              fill: "currentColor"
            }),
            k("circle", {
              cx: "6",
              cy: "12",
              r: "1.5",
              fill: "currentColor"
            }),
            k("circle", {
              cx: "18",
              cy: "12",
              r: "1.5",
              fill: "currentColor"
            })
          ]
        );
      }
    }), i = T({
      name: "PendingIcon",
      setup() {
        return () => k(
          "svg",
          {
            width: "24",
            height: "24",
            viewBox: "0 0 24 24",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg"
          },
          [
            k("circle", {
              cx: "12",
              cy: "12",
              r: "10",
              stroke: "currentColor",
              "stroke-width": "2",
              fill: "white"
            }),
            k("circle", {
              cx: "12",
              cy: "12",
              r: "5",
              fill: "currentColor"
            })
          ]
        );
      }
    }), h = f(() => {
      switch (n.status) {
        case "completed":
          return o;
        case "current":
          return s;
        case "pending":
        default:
          return i;
      }
    }), p = f(() => n.status === "completed" && n.nextStatus === "completed" ? "apron-step__line--completed" : n.status === "completed" && n.nextStatus === "current" ? "apron-step__line--completed-to-current" : n.status === "current" && n.nextStatus === "pending" ? "apron-step__line--current-to-pending" : "apron-step__line--pending"), v = (c) => n.labelPlacement === "both" ? c === "top" ? n.item.title : n.item.subtitle || "" : n.labelPlacement === c ? n.item.title : null;
    return (c, d) => (l(), r("div", {
      class: R(a.value),
      style: Q(t.value)
    }, [
      e.labelPlacement === "top" || e.labelPlacement === "both" ? (l(), r("div", Rn, E(v("top")), 1)) : V("", !0),
      g("div", En, [
        g("div", Fn, [
          (l(), D(U(h.value)))
        ]),
        e.isLast ? V("", !0) : (l(), r("div", {
          key: 0,
          class: R(["apron-step__line", p.value])
        }, null, 2))
      ]),
      e.labelPlacement === "bottom" || e.labelPlacement === "both" ? (l(), r("div", Pn, E(v("bottom")), 1)) : V("", !0)
    ], 6));
  }
}), lo = /* @__PURE__ */ T({
  __name: "Steps",
  props: {
    items: {},
    current: { default: 0 },
    labelPlacement: { default: "bottom" },
    className: { default: "" }
  },
  setup(e) {
    const n = e, a = (o) => n.items[o].status ? n.items[o].status : o < n.current ? "completed" : o === n.current ? "current" : "pending", t = f(() => [
      "apron-steps",
      `apron-steps--label-${n.labelPlacement}`,
      n.className
    ].filter(Boolean).join(" "));
    return (o, s) => (l(), r("div", {
      class: R(t.value)
    }, [
      (l(!0), r(G, null, ae(e.items, (i, h) => (l(), D(jn, {
        key: h,
        item: i,
        status: a(h),
        "is-first": h === 0,
        "is-last": h === e.items.length - 1,
        "next-status": h < e.items.length - 1 ? a(h + 1) : void 0,
        "label-placement": e.labelPlacement
      }, null, 8, ["item", "status", "is-first", "is-last", "next-status", "label-placement"]))), 128))
    ], 2));
  }
}), On = ["for"], In = ["id", "checked", "disabled", "aria-checked"], oo = /* @__PURE__ */ T({
  inheritAttrs: !1,
  __name: "Switch",
  props: {
    checked: { type: Boolean },
    defaultChecked: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    size: { default: "default" },
    variant: { default: "default" },
    checkedColor: {},
    uncheckedColor: {},
    className: { default: "" },
    id: {},
    modelValue: { type: Boolean }
  },
  emits: ["update:modelValue", "update:checked", "change"],
  setup(e, { expose: n, emit: a }) {
    const t = e, o = a, s = L(null), i = ke(), h = t.id || `apron-switch-${i}`, p = L(t.defaultChecked), v = f(() => t.modelValue !== void 0 || t.checked !== void 0), c = f(() => t.modelValue !== void 0 ? t.modelValue : t.checked !== void 0 ? t.checked : p.value), d = (m) => {
      const y = m.target;
      t.disabled || (v.value || (p.value = y.checked), o("update:modelValue", y.checked), o("update:checked", y.checked), o("change", y.checked, m));
    }, C = f(() => [
      "apron-switch",
      `apron-switch--${t.size}`,
      `apron-switch--${t.variant}`,
      t.disabled && "apron-switch--disabled",
      c.value && "apron-switch--checked",
      t.className
    ].filter(Boolean).join(" ")), w = f(() => {
      const m = {};
      return t.checkedColor && c.value && (m["--apron-switch-checked-bg"] = t.checkedColor), t.uncheckedColor && !c.value && (m["--apron-switch-unchecked-bg"] = t.uncheckedColor), Object.keys(m).length > 0 ? m : void 0;
    });
    return n({
      focus: () => {
        var m;
        return (m = s.value) == null ? void 0 : m.focus();
      },
      blur: () => {
        var m;
        return (m = s.value) == null ? void 0 : m.blur();
      }
    }), (m, y) => (l(), r("label", {
      class: R(C.value),
      for: K(h),
      style: Q(w.value)
    }, [
      g("input", Z({
        ref_key: "inputRef",
        ref: s,
        type: "checkbox",
        role: "switch",
        id: K(h),
        class: "apron-switch__input",
        checked: c.value,
        disabled: e.disabled,
        onChange: d,
        "aria-checked": c.value
      }, m.$attrs), null, 16, In),
      y[0] || (y[0] = g("span", { class: "apron-switch__track" }, [
        g("span", { class: "apron-switch__thumb" })
      ], -1))
    ], 14, On));
  }
}), so = /* @__PURE__ */ T({
  __name: "Tabs",
  props: {
    defaultActiveKey: { default: "" },
    capsule: { type: Boolean, default: !1 },
    extra: { default: void 0 },
    className: { default: "" }
  },
  emits: ["update:activeKey"],
  setup(e, { expose: n, emit: a }) {
    const t = e, o = a, s = L(t.defaultActiveKey), i = L(null), h = ce(), p = f(() => [
      "apron-tabs",
      t.capsule && "apron-tabs--capsule",
      t.className
    ].filter(Boolean).join(" ")), v = (c) => {
      s.value = c, o("update:activeKey", c);
    };
    return fe("tabsContext", {
      activeKey: f(() => s.value),
      setActiveKey: v,
      capsule: t.capsule,
      extra: t.extra || h.extra
    }), n({
      tabsRef: i
    }), (c, d) => (l(), r("div", {
      ref_key: "tabsRef",
      ref: i,
      class: R(p.value)
    }, [
      O(c.$slots, "default")
    ], 2));
  }
}), Dn = { class: "apron-tabs__list-items" }, Nn = {
  key: 0,
  class: "apron-tabs__list-extra"
}, io = /* @__PURE__ */ T({
  __name: "TabList",
  props: {
    extra: {},
    className: { default: "" }
  },
  setup(e, { expose: n }) {
    const a = e, t = L(null), o = ce(), s = ue("tabsContext");
    if (!s)
      throw new Error("TabList must be used within a Tabs component");
    s != null && s.capsule;
    const i = s == null ? void 0 : s.extra, h = f(() => !!o.extra || !!i), p = f(() => [
      "apron-tabs__list",
      a.className
    ].filter(Boolean).join(" "));
    return n({
      tabListRef: t
    }), (v, c) => (l(), r("div", {
      ref_key: "tabListRef",
      ref: t,
      class: R(p.value),
      role: "tablist"
    }, [
      g("div", Dn, [
        O(v.$slots, "default")
      ]),
      h.value ? (l(), r("div", Nn, [
        O(v.$slots, "extra", {}, () => [
          K(i) ? (l(), D(U(K(i)), { key: 0 })) : V("", !0)
        ])
      ])) : V("", !0)
    ], 2));
  }
}), zn = ["aria-selected", "aria-disabled", "tabindex"], ro = /* @__PURE__ */ T({
  __name: "Tab",
  props: {
    tabKey: {},
    disabled: { type: Boolean, default: !1 },
    className: { default: "" }
  },
  setup(e, { expose: n }) {
    const a = e, t = L(null), o = ue("tabsContext");
    if (!o)
      throw new Error("Tab must be used within a Tabs component");
    const { activeKey: s, setActiveKey: i } = o, h = f(() => s.value === a.tabKey), p = () => {
      a.disabled || i(a.tabKey);
    }, v = f(() => [
      "apron-tabs__tab",
      h.value && "apron-tabs__tab--active",
      a.disabled && "apron-tabs__tab--disabled",
      a.className
    ].filter(Boolean).join(" "));
    return n({
      tabRef: t
    }), (c, d) => (l(), r("button", {
      ref_key: "tabRef",
      ref: t,
      class: R(v.value),
      role: "tab",
      "aria-selected": h.value,
      "aria-disabled": e.disabled,
      tabindex: e.disabled ? -1 : 0,
      onClick: p
    }, [
      O(c.$slots, "default")
    ], 10, zn));
  }
}), qn = ["aria-hidden"], co = /* @__PURE__ */ T({
  __name: "TabPanel",
  props: {
    tabKey: {},
    className: { default: "" }
  },
  setup(e, { expose: n }) {
    const a = e, t = L(null), o = ue("tabsContext");
    if (!o)
      throw new Error("TabPanel must be used within a Tabs component");
    const { activeKey: s } = o, i = f(() => s.value === a.tabKey), h = f(() => [
      "apron-tabs__panel",
      a.className
    ].filter(Boolean).join(" "));
    return n({
      tabPanelRef: t
    }), (p, v) => i.value ? (l(), r("div", {
      key: 0,
      ref_key: "tabPanelRef",
      ref: t,
      class: R(h.value),
      role: "tabpanel",
      "aria-hidden": !i.value
    }, [
      O(p.$slots, "default")
    ], 10, qn)) : V("", !0);
  }
}), uo = /* @__PURE__ */ T({
  __name: "Timeline",
  props: {
    side: { default: "right" },
    className: { default: "" }
  },
  setup(e, { expose: n }) {
    const a = e, t = L(null), o = f(() => [
      "apron-timeline",
      `apron-timeline--${a.side}`,
      a.className
    ].filter(Boolean).join(" "));
    return fe("timelineContext", {
      side: a.side
    }), n({
      timelineRef: t
    }), (s, i) => (l(), r("div", {
      ref_key: "timelineRef",
      ref: t,
      class: R(o.value)
    }, [
      O(s.$slots, "default")
    ], 2));
  }
}), Hn = { class: "apron-timeline-item__left" }, Kn = { class: "apron-timeline-item__content" }, Zn = {
  key: 0,
  class: "apron-timeline-item__title"
}, Gn = {
  key: 1,
  class: "apron-timeline-item__text"
}, Wn = {
  key: 2,
  class: "apron-timeline-item__date"
}, Yn = { class: "apron-timeline-item__right" }, Un = { class: "apron-timeline-item__content" }, Xn = {
  key: 0,
  class: "apron-timeline-item__title"
}, Jn = {
  key: 1,
  class: "apron-timeline-item__text"
}, Qn = {
  key: 2,
  class: "apron-timeline-item__date"
}, el = { class: "apron-timeline-item__content" }, tl = {
  key: 0,
  class: "apron-timeline-item__title"
}, al = {
  key: 1,
  class: "apron-timeline-item__text"
}, nl = {
  key: 2,
  class: "apron-timeline-item__date"
}, po = /* @__PURE__ */ T({
  __name: "TimelineItem",
  props: {
    title: {},
    content: {},
    date: {},
    dotColor: { default: "default" }
  },
  setup(e, { expose: n }) {
    const a = e, t = ce(), o = L(null), s = ue("timelineContext"), i = (s == null ? void 0 : s.side) || "right", h = f(() => [
      "apron-timeline-item",
      `apron-timeline-item--dot-${a.dotColor}`,
      a.className
    ].filter(Boolean).join(" "));
    return n({
      timelineItemRef: o
    }), (p, v) => (l(), r("div", {
      ref_key: "timelineItemRef",
      ref: o,
      class: R(h.value)
    }, [
      K(i) === "both" ? (l(), r(G, { key: 0 }, [
        g("div", Hn, [
          g("div", Kn, [
            e.title ? (l(), r("div", Zn, E(e.title), 1)) : V("", !0),
            e.content || K(t).default ? (l(), r("div", Gn, [
              O(p.$slots, "default", {}, () => [
                Y(E(e.content), 1)
              ])
            ])) : V("", !0),
            e.date ? (l(), r("div", Wn, E(e.date), 1)) : V("", !0)
          ])
        ]),
        v[0] || (v[0] = g("div", { class: "apron-timeline-item__dot" }, null, -1)),
        g("div", Yn, [
          g("div", Un, [
            e.title ? (l(), r("div", Xn, E(e.title), 1)) : V("", !0),
            e.content || K(t).default ? (l(), r("div", Jn, [
              O(p.$slots, "default", {}, () => [
                Y(E(e.content), 1)
              ])
            ])) : V("", !0),
            e.date ? (l(), r("div", Qn, E(e.date), 1)) : V("", !0)
          ])
        ])
      ], 64)) : (l(), r(G, { key: 1 }, [
        v[1] || (v[1] = g("div", { class: "apron-timeline-item__dot" }, null, -1)),
        g("div", el, [
          e.title ? (l(), r("div", tl, E(e.title), 1)) : V("", !0),
          e.content || K(t).default ? (l(), r("div", al, [
            O(p.$slots, "default", {}, () => [
              Y(E(e.content), 1)
            ])
          ])) : V("", !0),
          e.date ? (l(), r("div", nl, E(e.date), 1)) : V("", !0)
        ])
      ], 64))
    ], 2));
  }
}), ll = () => k("svg", {
  width: "64",
  height: "64",
  viewBox: "0 0 64 64",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, [
  k("circle", {
    cx: "32",
    cy: "32",
    r: "30",
    fill: "#22c55e"
  }),
  k("path", {
    d: "M20 32L28 40L44 24",
    stroke: "white",
    "stroke-width": "4",
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
  })
]), ol = () => k("svg", {
  width: "64",
  height: "64",
  viewBox: "0 0 64 64",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, [
  k("circle", {
    cx: "32",
    cy: "32",
    r: "30",
    fill: "#dc2626"
  }),
  k("path", {
    d: "M22 22L42 42M42 22L22 42",
    stroke: "white",
    "stroke-width": "4",
    "stroke-linecap": "round"
  })
]), sl = () => k("svg", {
  width: "64",
  height: "64",
  viewBox: "0 0 64 64",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, [
  k("path", {
    d: "M32 6L60 56H4L32 6Z",
    fill: "#eab308",
    stroke: "#eab308",
    "stroke-width": "2",
    "stroke-linejoin": "round"
  }),
  k("path", {
    d: "M32 26V38",
    stroke: "white",
    "stroke-width": "4",
    "stroke-linecap": "round"
  }),
  k("circle", {
    cx: "32",
    cy: "46",
    r: "2.5",
    fill: "white"
  })
]), il = () => k("svg", {
  width: "64",
  height: "64",
  viewBox: "0 0 64 64",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg",
  class: "apron-toast__loading-icon"
}, [
  k("path", {
    d: "M32 8C18.745 8 8 18.745 8 32",
    stroke: "#1d4ed8",
    "stroke-width": "6",
    "stroke-linecap": "round"
  })
]), rl = {
  success: ll,
  fail: ol,
  danger: sl,
  loading: il
}, cl = T({
  props: {
    type: {
      type: String,
      required: !0
    },
    text: String,
    icon: null
  },
  setup(e) {
    return () => {
      const n = rl[e.type];
      return k("div", { class: "apron-toast__content" }, [
        k("div", { class: "apron-toast__icon" }, [
          e.icon || k(n)
        ]),
        e.text && k("div", { class: "apron-toast__text" }, e.text)
      ]);
    };
  }
}), ul = T({
  props: {
    visible: Boolean,
    options: Object
  },
  setup(e) {
    const n = L(!1), a = L(!1);
    let t = null;
    return X(() => e.visible, (o) => {
      t && (clearTimeout(t), t = null), o ? (n.value = !0, a.value = !0, requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          a.value = !1;
        });
      })) : n.value && (a.value = !0, t = setTimeout(() => {
        n.value = !1, a.value = !1, t = null;
      }, 300));
    }, { immediate: !0 }), () => {
      var s, i, h;
      if (!n.value) return null;
      const o = [
        "apron-toast",
        e.visible && !a.value && "apron-toast--visible",
        a.value && (e.visible ? "apron-toast--entering" : "apron-toast--leaving")
      ].filter(Boolean).join(" ");
      return k("div", { class: "apron-toast__overlay" }, [
        k("div", { class: o }, [
          k(cl, {
            type: ((s = e.options) == null ? void 0 : s.type) || "success",
            text: (i = e.options) == null ? void 0 : i.text,
            icon: (h = e.options) == null ? void 0 : h.icon
          })
        ])
      ]);
    };
  }
});
let we = null, Me = null, le = null, me = null, re = null;
const dl = T({
  setup() {
    const e = L(!1), n = L({});
    return se(() => {
      le = (a) => {
        e.value = a;
      }, me = (a) => {
        n.value = a;
      };
    }), ee(() => {
      le = null, me = null;
    }), () => k(ul, {
      visible: e.value,
      options: n.value
    });
  }
}), pl = typeof window < "u" && typeof document < "u", vl = () => {
  pl && (we || (we = document.createElement("div"), we.className = "apron-toast-root", document.body.appendChild(we), Me = Se(dl), Me.mount(we)));
};
let de = !1;
const _e = (e) => {
  if (vl(), re && (clearTimeout(re), re = null), me && me(e), de && le)
    le(!1), de = !1, setTimeout(() => {
      me && me(e), le && (le(!0), de = !0);
      const n = e.duration ?? (e.type === "loading" ? 0 : 2e3);
      n > 0 && (re = setTimeout(() => {
        le && (le(!1), de = !1);
      }, n));
    }, 350);
  else {
    le && (le(!0), de = !0);
    const n = e.duration ?? (e.type === "loading" ? 0 : 2e3);
    n > 0 && (re = setTimeout(() => {
      le && (le(!1), de = !1);
    }, n));
  }
}, fl = () => {
  re && (clearTimeout(re), re = null), le && (le(!1), de = !1);
}, $e = (e, n) => typeof e == "string" ? { text: e, type: n } : { ...e, type: (e == null ? void 0 : e.type) ?? n }, vo = {
  show: (e) => _e(e),
  close: fl,
  success: (e) => _e($e(e, "success")),
  fail: (e) => _e($e(e, "fail")),
  danger: (e) => _e($e(e, "danger")),
  loading: (e) => _e($e(e, "loading"))
}, hl = { class: "apron-tooltip__content" }, fo = /* @__PURE__ */ T({
  __name: "Tooltip",
  props: {
    content: { default: "" },
    className: { default: "" }
  },
  emits: ["update:visible"],
  setup(e, { expose: n, emit: a }) {
    const t = e, o = ce(), s = f(() => !!t.content || !!o.content), i = L(null), h = L(null), p = L(null), v = L(!1), c = L({ top: 0, left: 0 }), d = () => {
      if (!i.value || !h.value) return;
      const A = i.value.getBoundingClientRect(), M = h.value.getBoundingClientRect(), H = A.top - M.height - 8 + window.scrollY;
      let P = A.left + A.width / 2 - M.width / 2 + window.scrollX;
      P < 8 && (P = 8), P + M.width > window.innerWidth - 8 && (P = window.innerWidth - M.width - 8), c.value = { top: H, left: P };
    }, C = () => {
      s.value && (p.value && (clearTimeout(p.value), p.value = null), v.value = !0, pe(() => {
        requestAnimationFrame(() => {
          d();
        });
      }));
    }, w = () => {
      p.value = setTimeout(() => {
        v.value = !1;
      }, 100);
    }, m = () => {
      C();
    }, y = () => {
      w();
    }, S = () => {
      p.value && (clearTimeout(p.value), p.value = null);
    }, j = () => {
      w();
    }, z = () => {
      v.value && d();
    }, q = () => {
      v.value && d();
    };
    return X(v, (A) => {
      A && pe(() => {
        requestAnimationFrame(() => {
          d();
        });
      });
    }), se(() => {
      window.addEventListener("resize", z), window.addEventListener("scroll", q, !0);
    }), ee(() => {
      window.removeEventListener("resize", z), window.removeEventListener("scroll", q, !0), p.value && clearTimeout(p.value);
    }), n({
      open: C,
      close: w
    }), (A, M) => (l(), r(G, null, [
      g("span", {
        ref_key: "wrapperRef",
        ref: i,
        onMouseenter: m,
        onMouseleave: y,
        style: { display: "inline-block" }
      }, [
        O(A.$slots, "default")
      ], 544),
      v.value && s.value ? (l(), D(ge, {
        key: 0,
        to: "body"
      }, [
        g("div", {
          ref_key: "tooltipRef",
          ref: h,
          class: R(["apron-tooltip", t.className]),
          style: Q({ top: c.value.top + "px", left: c.value.left + "px" }),
          onMouseenter: S,
          onMouseleave: j,
          role: "tooltip"
        }, [
          M[0] || (M[0] = g("div", { class: "apron-tooltip__arrow" }, null, -1)),
          g("div", hl, [
            O(A.$slots, "content", {}, () => [
              Y(E(e.content), 1)
            ])
          ])
        ], 38)
      ])) : V("", !0)
    ], 64));
  }
});
export {
  bl as AdAlert,
  yl as AdAvatar,
  Cl as AdAvatarGroup,
  wl as AdBadge,
  ie as AdButton,
  Ml as AdCalendar,
  $l as AdCard,
  Bl as AdCardBody,
  Ll as AdCardFooter,
  xl as AdCardHeader,
  Al as AdCascader,
  kt as AdCheckbox,
  Vl as AdCheckboxGroup,
  Gl as AdCol,
  Sl as AdCollapse,
  Tl as AdCollapseItem,
  Rl as AdDatePicker,
  gl as AdDivider,
  ga as AdDrawer,
  kl as AdEmpty,
  Hl as AdForm,
  Kl as AdFormItem,
  Wl as AdImage,
  Nl as AdInput,
  Yl as AdInputOtp,
  ql as AdLink,
  Ga as AdMessage,
  en as AdModal,
  Xl as AdPagination,
  Jl as AdPopover,
  Ql as AdPopoverConfirm,
  Ee as AdRadio,
  Il as AdRadioGroup,
  Dl as AdRadioGroupItem,
  eo as AdRate,
  to as AdResponsiveModal,
  Zl as AdRow,
  ao as AdSelect,
  Fl as AdSkeleton,
  Ot as AdSkeletonAvatar,
  jl as AdSkeletonButton,
  Pl as AdSkeletonElement,
  Ol as AdSkeletonImage,
  zt as AdSkeletonParagraph,
  Dt as AdSkeletonTitle,
  El as AdSpace,
  no as AdSpin,
  lo as AdSteps,
  oo as AdSwitch,
  ro as AdTab,
  io as AdTabList,
  co as AdTabPanel,
  so as AdTabs,
  _l as AdTag,
  zl as AdTextarea,
  uo as AdTimeline,
  po as AdTimelineItem,
  vo as AdToast,
  fo as AdTooltip,
  Ul as message
};
