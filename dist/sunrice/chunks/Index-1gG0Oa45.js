import { c as ue, d as B, j as e, _ as n, s as P, u as c, i as Ln, f as fn, e as Ee, A as bt, r as xt, a as Rn, b as me, g as Dn } from "./urls-CUfOG-1f.js";
import { T as Y } from "./trash-CQpbWN0w.js";
import { P as U } from "./plus-D5sj3zhC.js";
import { e as K, r as Fn, u as lt, n as hn, c as qn, w as Un, m as St, a as Nt, d as On, f as Vn, g as zn, D as Hn, p as Kn, h as Wn, i as Yn, j as Jn, k as Gn, l as Qn } from "./model-C2yH9PcU.js";
import { i as mn, n as fe, r as Tt, C as ot } from "./value-Dq652Q3n.js";
import { R as Xn } from "./rotate-ccw-Dg9UjxkI.js";
import { C as Zn, D as es } from "./download-i6Q6h3Tf.js";
const gn = {
  name: "circle-alert",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
  ],
  aliases: ["alert-circle"]
};
gn.node;
const ts = ue(gn);
const pn = {
  name: "external-link",
  size: 24,
  node: [
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
    ["path", { d: "M10 14 21 3", key: "gplh6r" }],
    ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
  ]
};
pn.node;
const bn = ue(pn);
const xn = {
  name: "eye",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
        key: "1nclc0"
      }
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
  ]
};
xn.node;
const ns = ue(xn);
const vn = {
  name: "redo-2",
  size: 24,
  node: [
    ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
    ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
  ]
};
vn.node;
const ss = ue(vn);
const yn = {
  name: "send",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
        key: "1ffxy3"
      }
    ],
    ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
  ]
};
yn.node;
const as = ue(yn);
const wn = {
  name: "undo-2",
  size: 24,
  node: [
    ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
    ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
  ]
};
wn.node;
const is = ue(wn), ee = B.createContext({ problems: [], readOnly: !1 });
function q({ children: t }) {
  return /* @__PURE__ */ e.jsx("fieldset", { disabled: B.useContext(ee).readOnly, className: "cf:contents", children: t });
}
function X(t, i = !1) {
  const a = B.useId(), s = B.useContext(ee).problems.filter((r) => t && (r.path === t || !i && r.path.startsWith(`${t}.`)));
  return s.length ? {
    field: { "aria-invalid": !0, "aria-describedby": a },
    error: /* @__PURE__ */ e.jsx("p", { id: a, role: "alert", "data-problem": s.map((r) => r.path).join(" "), className: "cf:text-sm cf:text-destructive", children: [...new Set(s.map((r) => r.text))].join(" ") })
  } : { field: {}, error: null };
}
function D({ path: t, exact: i, children: a }) {
  const { field: s, error: r } = X(t, i);
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    a?.(s),
    r
  ] });
}
function Et({ on: t }) {
  return B.useContext(ee).problems.some(t) ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(ts, { className: "cf:size-3.5 cf:shrink-0 cf:text-destructive", "aria-hidden": "true" }),
    /* @__PURE__ */ e.jsx("span", { className: "cf:sr-only", children: n("has a field to fix") })
  ] }) : null;
}
function rs(t) {
  const i = document.querySelector(`[data-problem~="${CSS.escape(t)}"]`);
  if (!i) return;
  for (let s = i.closest("details"); s; s = s.parentElement?.closest("details") ?? null) s.open = !0;
  const a = document.querySelector(`[aria-describedby~="${CSS.escape(i.id)}"]`) ?? i;
  a === i && (i.tabIndex = -1), a.focus({ preventScroll: !0 }), a.scrollIntoView({ block: "center" });
}
function ls(t, i, a) {
  const s = t.settings.purpose, r = !!s, [l, d] = B.useState([]), [h, u] = B.useState(!1);
  B.useEffect(() => {
    if (!r) return;
    const m = new AbortController();
    return u(!1), i.request(`admin/purpose-options?source=${t.id}`, "GET", void 0, m.signal).then(d).catch(() => {
      m.signal.aborted || u(!0);
    }), () => m.abort();
  }, [i, r, t.id]);
  const o = (m) => {
    const b = { ...t.settings };
    m ? b.purpose = m : delete b.purpose, a(b);
  }, f = s?.choices ?? [], p = (m) => s && o({ ...s, choices: m });
  return {
    enabled: r,
    purpose: s,
    title: n("Opening question"),
    toggle: n("Let visitors choose a form"),
    help: n("Each choice opens a published form in this chat. Visitors skip the questions on this form."),
    warning: h ? n("Could not load published forms.") : "",
    enable: (m) => o(m ? {
      question: n("How can we help?"),
      choices: [{ label: n("Request a quote"), formId: 0 }, { label: n("Get support"), formId: 0 }]
    } : void 0),
    question: (m) => s && o({ ...s, question: m }),
    add: () => p([...f, { label: "", formId: 0 }]),
    rows: f.map(({ label: m, formId: b }, v) => ({
      label: m,
      formId: b,
      name: P(n("Choice %d"), v + 1),
      destination: P(n("Form for choice %d"), v + 1),
      options: l.filter((k) => k.id === b || !f.some((j) => j.formId === k.id)).map((k) => ({ value: String(k.id), label: `${k.title} (#${k.id})` })),
      change: (k) => p(f.map((j, g) => g === v ? { ...j, ...k } : j)),
      remove: () => p(f.filter((k, j) => j !== v))
    }))
  };
}
function os({ form: t, api: i, onChange: a }) {
  const s = ls(t, i, (u) => a({ ...t, settings: u })), { purpose: r, rows: l } = s, { field: d, error: h } = X("settings.purpose");
  return /* @__PURE__ */ e.jsxs(c.CollapsibleCard, { title: s.title, titleClassName: "cf:text-base", hasErrors: !!h, storageKey: "chatflow:purpose", defaultOpen: !0, contentClassName: "cf:grid cf:gap-4", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between cf:gap-3", children: [
      /* @__PURE__ */ e.jsx(c.Label, { htmlFor: "purpose-enabled", children: s.toggle }),
      /* @__PURE__ */ e.jsx(c.Switch, { ...d, id: "purpose-enabled", checked: s.enabled, onCheckedChange: s.enable })
    ] }),
    h,
    r && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: s.help }),
      /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-1.5", children: [
        /* @__PURE__ */ e.jsx(c.Label, { htmlFor: "purpose-question", children: n("Question") }),
        /* @__PURE__ */ e.jsx(c.Input, { id: "purpose-question", maxLength: 300, value: r.question, onChange: (u) => s.question(u.target.value) })
      ] }),
      s.warning && /* @__PURE__ */ e.jsx("p", { role: "alert", children: s.warning }),
      l.map((u, o) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-end cf:gap-2", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:min-w-0 cf:flex-1 cf:gap-3 cf:sm:grid-cols-2", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-1.5", children: [
            /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `purpose-label-${o}`, children: u.name }),
            /* @__PURE__ */ e.jsx(c.Input, { id: `purpose-label-${o}`, maxLength: 100, value: u.label, onChange: (f) => u.change({ label: f.target.value }) })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:min-w-0 cf:gap-1.5", children: [
            /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `purpose-form-${o}`, children: u.destination }),
            /* @__PURE__ */ e.jsxs(c.Select, { value: u.options.some((f) => Number(f.value) === u.formId) ? String(u.formId) : "", onValueChange: (f) => u.change({ formId: Number(f) }), children: [
              /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: `purpose-form-${o}`, className: "cf:w-full", children: /* @__PURE__ */ e.jsx(c.SelectValue, { placeholder: u.formId ? n("Form unavailable") : n("Choose a form") }) }),
              /* @__PURE__ */ e.jsx(c.SelectContent, { children: u.options.map((f) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: f.value, children: f.label }, f.value)) })
            ] })
          ] })
        ] }),
        l.length > 2 && /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", "aria-label": P(n("Remove %s"), u.name), onClick: u.remove, children: /* @__PURE__ */ e.jsx(Y, {}) })
      ] }, o)),
      l.length < 10 && /* @__PURE__ */ e.jsxs(c.Button, { className: "cf:justify-self-start", variant: "outline", onClick: s.add, children: [
        /* @__PURE__ */ e.jsx(U, {}),
        n("Add choice")
      ] })
    ] })
  ] });
}
const ct = 1e12;
function Me(t) {
  if (!Number.isFinite(t) || Math.abs(t) > ct) throw new Error("Invalid calculation.");
  return t;
}
function cs(t, i = {}, a = {}, s = !1) {
  if (!t.length || t.length > 512 || /[^\t\n\r\f\v -~]/.test(t)) throw new Error("Invalid calculation.");
  const r = t.match(/(?:answer|variable)\.[a-z][a-z0-9_]{0,63}|[0-9]+(?:\.[0-9]+)?|[()+*/-]|[^\t\n\r\f\v ]/g) ?? [];
  if (r.length > 128) throw new Error("Invalid calculation.");
  let l = 0;
  const d = (u = 0, o = 0) => {
    if (o > 16) throw new Error("Invalid calculation.");
    const f = r[l++];
    let p;
    if (f === "+" || f === "-") p = (f === "-" ? -1 : 1) * d(3, o + 1);
    else if (f === "(") {
      if (p = d(0, o + 1), r[l++] !== ")") throw new Error("Invalid calculation.");
    } else if (f && /^(answer|variable)\.[a-z][a-z0-9_]{0,63}$/.test(f)) {
      const [m, b] = f.split("."), v = (m === "answer" ? i : a)[b];
      if (v != null && typeof v != "number") throw new Error("Invalid calculation.");
      p = v ?? 0;
    } else if (f && /^[0-9]+(?:\.[0-9]+)?$/.test(f)) p = Number(f);
    else throw new Error("Invalid calculation.");
    for (Me(p); l < r.length; ) {
      const m = r[l], b = m === "+" || m === "-" ? 1 : m === "*" || m === "/" ? 2 : 0;
      if (!b || b < u) break;
      l++;
      const v = d(b + 1, o + 1);
      p = s ? 1 : Me(m === "+" ? p + v : m === "-" ? p - v : m === "*" ? p * v : p / v);
    }
    return Me(p);
  }, h = d();
  if (l !== r.length) throw new Error("Invalid calculation.");
  return Math.floor(h * 1e6 + 0.5) / 1e6 || 0;
}
function ds(t) {
  const i = [...t.matchAll(/(answer|variable)\.([a-z][a-z0-9_]{0,63})/g)].map((r) => ({ source: r[1], key: r[2] })), a = {}, s = {};
  for (const r of i) (r.source === "answer" ? a : s)[r.key] = 1;
  return cs(t, a, s, !0), i;
}
function us(t, i) {
  const a = JSON.parse(JSON.stringify(t));
  delete a.experiments;
  for (const s of i.copy ?? []) {
    const r = a.steps.find((l) => l.id === s.stepId);
    if (!r) throw new Error("Invalid variant.");
    r.messages = [...s.messages];
  }
  if (i.stepOrder) {
    if (i.stepOrder.length !== a.steps.length || new Set(i.stepOrder).size !== a.steps.length) throw new Error("Invalid variant.");
    a.steps = i.stepOrder.map((s) => {
      const r = a.steps.find((l) => l.id === s);
      if (!r) throw new Error("Invalid variant.");
      return r;
    });
  }
  return a;
}
function fs(t) {
  const i = [], a = new Map(t.steps.map((o, f) => [o.key, { step: o, index: f }])), s = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set([...t.steps.map((o) => o.id), ...t.endings.map((o) => o.id)]), l = new Map((t.variables ?? []).map((o) => [o.key, o.type])), d = (o, f) => i.push(mn(o, "invalid_power", f));
  for (const [o, f] of (t.flowPositions ?? []).entries())
    (!r.has(f.id) || s.has(f.id)) && d(`/flowPositions/${o}`, "Graph positions must reference unique existing nodes."), s.add(f.id);
  for (const [o, f] of (t.variables ?? []).entries()) typeof f.default == "number" && Math.abs(f.default) > ct && d(`/variables/${o}`, "Numeric variables are limited to +/- 1e12.");
  t.steps.forEach((o, f) => {
    for (const p of [...o.logic ?? [], ...(o.options ?? []).flatMap((m) => m.logic ?? [])]) p.then.action === "set_variable" && typeof p.then.value == "number" && Math.abs(p.then.value) > ct && d(`/steps/${f}/logic`, "Numeric variables are limited to +/- 1e12.");
    if (o.type === "calculated")
      try {
        for (const p of ds(o.settings?.expression ?? ""))
          if (p.source === "variable")
            l.get(p.key) !== "number" && d(`/steps/${f}/settings/expression`, "Calculations reference numeric variables only.");
          else {
            const m = a.get(p.key);
            (!m || m.index >= f || !["number", "rating", "scale", "nps", "slider", "calculated"].includes(m.step.type)) && d(`/steps/${f}/settings/expression`, "Calculations reference earlier numeric answers only.");
          }
      } catch {
        d(`/steps/${f}/settings/expression`, "Use bounded arithmetic with answer.key or variable.key.");
      }
  });
  const h = (o, f, p = 0) => {
    if (p > 16) {
      d(f, "Outcome conditions may nest at most 16 levels.");
      return;
    }
    if ("all" in o || "any" in o)
      for (const m of "all" in o ? o.all : o.any) h(m, f, p + 1);
    else ((o.source ?? "answer") === "answer" ? !a.has(o.field) : o.source === "variable" && !l.has(o.field)) && d(f, "Outcome references a missing answer or variable.");
  };
  (t.outcomes ?? []).forEach((o, f) => {
    t.endings.some((p) => p.id === o.endingId) || d(`/outcomes/${f}`, "Outcome references a missing ending."), h(o.if, `/outcomes/${f}/if`);
  });
  const u = /* @__PURE__ */ new Set();
  return (t.experiments ?? []).forEach((o, f) => {
    u.has(o.id) && d(`/experiments/${f}`, "Experiment IDs must be unique."), u.add(o.id);
    const p = /* @__PURE__ */ new Set();
    o.variants.forEach((m, b) => {
      const v = `/experiments/${f}/variants/${b}`;
      `${o.id}:${m.id}`.length > 64 && d(v, "Combined experiment and variant identifier must fit 64 ASCII characters."), p.has(m.id) && d(v, "Variant IDs must be unique."), p.add(m.id);
      const k = /* @__PURE__ */ new Set();
      for (const j of m.copy ?? [])
        (!t.steps.some((g) => g.id === j.stepId) || k.has(j.stepId)) && d(v, "Copy references must be unique existing steps."), k.add(j.stepId);
      if (m.stepOrder) {
        const j = /* @__PURE__ */ new Set(["hidden", "summary", "calculated"]), g = new Set(t.steps.flatMap((x) => [...x.logic ?? [], ...(x.options ?? []).flatMap((w) => w.logic ?? [])].filter((w) => w.then.action === "jump").map((w) => "to" in w.then ? w.then.to : "")));
        t.steps.forEach((x, w) => {
          if (x.logic?.length || x.showIf || x.options?.some((T) => T.logic?.length) || x.hiddenByDefault || j.has(x.type) || g.has(x.id)) {
            m.stepOrder[w] !== x.id && d(v, "Order variants must keep branching, hidden, summary and calculated steps fixed.");
            const T = new Set(t.steps.slice(0, w).map(($) => $.id));
            m.stepOrder.slice(0, w).some(($) => !T.has($)) && d(v, "Order variants cannot cross a dependency boundary.");
          }
        });
        try {
          us(t, m);
        } catch {
          d(v, "Step order must be an exact permutation of all steps.");
        }
      }
    });
  }), i;
}
const hs = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "campaign", "tracking", "cff_locale", "cff_theme"], ms = "Cookie sources are restricted to supported attribution/preference cookies.";
function gs(t) {
  return hs.some((i) => i === t);
}
function jn(t) {
  const i = [], a = (g, x, w) => {
    i.push(mn(g, x, w));
  };
  if (!Array.isArray(t.steps) || !t.steps.length || t.steps.length > 500 || !Array.isArray(t.endings) || !t.endings.length)
    return a("", "invalid_schema", "The schema needs 1–500 steps and an ending."), i;
  const s = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), d = new Map((t.variables ?? []).map((g) => [g.key, g.type])), h = /* @__PURE__ */ new Set();
  (t.variables ?? []).forEach((g, x) => {
    h.has(g.key) && a(`/variables/${x}/key`, "duplicate_key", "Variable keys must be unique."), h.add(g.key), (g.type === "number" ? !fe(g.default) : typeof g.default !== g.type) && a(`/variables/${x}/default`, "invalid_variable", "The variable default has an invalid type.");
  });
  const u = new Set(t.endings.map((g) => g.id)), o = (g, x) => {
    s.has(g) && a(x, "duplicate_id", "IDs must be globally unique."), s.add(g);
  };
  t.steps.forEach((g, x) => {
    g.type === "hidden" && g.settings?.source === "cookie" && !gs(g.settings.sourceKey ?? g.key) && a(`/steps/${x}/settings/sourceKey`, "restricted_cookie", ms), r.has(g.key) && a(`/steps/${x}/key`, "duplicate_key", "Field keys must be unique."), r.set(g.key, x), l.set(g.id, x), o(g.id, `/steps/${x}/id`);
    const w = /* @__PURE__ */ new Set();
    (g.options ?? []).forEach((T, $) => {
      o(T.id, `/steps/${x}/options/${$}/id`), w.has(T.value) && a(`/steps/${x}/options/${$}/value`, "duplicate_value", "Option values must be unique."), w.add(T.value);
    });
  }), t.endings.forEach((g, x) => {
    o(g.id, `/endings/${x}/id`), (g.buttons ?? []).forEach((w, T) => o(w.id, `/endings/${x}/buttons/${T}/id`));
  }), (t.groups ?? []).forEach((g, x) => {
    o(g.id, `/groups/${x}/id`), g.stepIds.forEach((w, T) => {
      l.has(w) || a(`/groups/${x}/stepIds/${T}`, "missing_reference", "The referenced step does not exist.");
    });
  });
  const f = (g, x, w, T = 0) => {
    if (T > 64) {
      a(x, "condition_depth", "Conditions may nest at most 64 levels.");
      return;
    }
    if ("all" in g || "any" in g) {
      const C = "all" in g ? "all" : "any";
      ("all" in g ? g.all : g.any).forEach((E, I) => f(E, `${x}/${C}/${I}`, w, T + 1));
      return;
    }
    const $ = g.source ?? "answer";
    $ === "answer" ? r.has(g.field) ? r.get(g.field) > w && a(x + "/field", "later_reference", "This condition references a later answer.") : a(x + "/field", "missing_reference", "The referenced answer does not exist.") : $ === "variable" && !d.has(g.field) && a(x + "/field", "missing_reference", "The referenced variable does not exist."), g.op === "matches" && !Tt(g.value) && a(x + "/value", "invalid_pattern", "The validation pattern is not supported.");
  }, p = (g, x) => {
    if (g.action === "set_variable") {
      const w = d.get(g.key);
      w ? (g.value !== null && typeof g.value !== w || g.operation !== "set" && (w !== "number" || typeof g.value != "number")) && a(x, "invalid_variable", "The variable action has an invalid type.") : a(x + "/key", "missing_reference", "The referenced variable does not exist.");
    } else (g.action === "end" ? u : l).has(g.to) || a(x + "/to", "missing_reference", "The navigation or visibility target does not exist.");
  }, m = /* @__PURE__ */ new Map(), b = t.steps.flatMap((g) => [...g.logic ?? [], ...(g.options ?? []).flatMap((x) => x.logic ?? [])]), v = /* @__PURE__ */ new Set([...t.steps.filter((g) => g.hiddenByDefault || g.showIf).map((g) => g.id), ...b.filter((g) => g.then.action === "hide").map((g) => g.then.to)]);
  t.steps.forEach((g, x) => {
    const w = `/steps/${x}`;
    Ln(g.type) || a(w + "/type", "unsupported_type", "This field type is not supported."), g.validation?.pattern !== void 0 && !Tt(g.validation.pattern) && a(w + "/validation/pattern", "invalid_pattern", "The validation pattern is not supported."), g.validation?.mxCheck && a(w + "/validation/mxCheck", "unsupported_validation", "MX checking is not enabled."), ["single_choice", "multi_choice"].includes(g.type) && !g.options?.length && a(w + "/options", "missing_options", "Choice fields need at least one option."), g.showIf && f(g.showIf, w + "/showIf", x - 1), [...g.logic ?? [], ...(g.options ?? []).flatMap((y) => y.logic ?? [])].forEach((y) => {
      if (y.then.action === "jump") {
        const E = m.get(g.id) ?? /* @__PURE__ */ new Set();
        E.add(y.then.to), m.set(g.id, E);
      }
    });
    const $ = (y, E) => {
      y.length > 100 && a(E, "invalid_schema", "A field may have at most 100 rules."), y.forEach((I, A) => {
        f(I.if, `${E}/${A}/if`, x), p(I.then, `${E}/${A}/then`);
      });
    };
    $(g.logic ?? [], w + "/logic"), (g.options ?? []).forEach((y, E) => $(y.logic ?? [], `${w}/options/${E}/logic`)), g.options && g.options.length > 200 && a(w + "/options", "invalid_schema", "A field may have at most 200 options.");
    const C = g.validation ?? {};
    if (["rating", "scale", "nps"].includes(g.type) && (C.min !== void 0 || C.max !== void 0 || C.step !== void 0) && a(w + "/validation", "unsupported_validation", "Score fields use a fixed numeric range."), g.type === "slider") {
      const y = C.min ?? 0, E = C.max ?? 100, I = C.step ?? 1;
      (!fe(y) || !fe(E) || !fe(I) || Math.abs(Number(y)) > 1e4 || Math.abs(Number(E)) > 1e4 || Number(y) >= Number(E) || Number(I) <= 0 || Number(I) > Number(E) - Number(y)) && a(w + "/validation", "invalid_range", "Slider bounds and increment must form a valid finite range.");
    }
    for (const [y, E] of [[C.minLength, C.maxLength], [C.minSelections, C.maxSelections], [C.min, C.max]])
      y !== void 0 && E !== void 0 && typeof y == typeof E && y > E && a(w + "/validation", "invalid_range", "Minimum must not exceed maximum.");
    if (C.step !== void 0 && (!fe(C.step) || C.step <= 0) && a(w + "/validation/step", "invalid_range", "The numeric increment must be positive."), g.type !== "single_choice" && g.options?.some((y) => y.isOther) && a(w + "/options", "unsupported_other", "Other free text is only supported for single-choice fields."), t.steps[x + 1] && (v.has(g.id) || !g.logic?.some((y) => ["jump", "end"].includes(y.then.action) && "all" in y.if && !y.if.all.length))) {
      const y = m.get(g.id) ?? /* @__PURE__ */ new Set();
      y.add(t.steps[x + 1].id), m.set(g.id, y);
    }
  }), t.steps.forEach((g, x) => {
    if (i.some(($) => $.code === "duplicate_id")) return;
    const w = [...m.get(g.id) ?? []], T = /* @__PURE__ */ new Set();
    for (; w.length; ) {
      const $ = w.shift();
      if ($ === g.id) {
        a(`/steps/${x}/logic`, "potential_loop", "Navigation rules may revisit this step.");
        break;
      }
      T.has($) || (T.add($), w.push(...m.get($) ?? []));
    }
  });
  const k = /* @__PURE__ */ new Set(), j = [0];
  for (; j.length; ) {
    const g = j.shift();
    if (k.has(g) || !t.steps[g]) continue;
    k.add(g);
    const x = t.steps[g];
    let w = !0;
    for (const T of x.logic ?? []) {
      if (T.then.action === "jump") {
        const $ = l.get(T.then.to);
        $ !== void 0 && j.push($);
      }
      if ((T.then.action === "jump" || T.then.action === "end") && "all" in T.if && !T.if.all.length) {
        w = !1;
        break;
      }
    }
    for (const T of x.options ?? []) for (const $ of T.logic ?? []) if ($.then.action === "jump") {
      const C = l.get($.then.to);
      C !== void 0 && j.push(C);
    }
    (w || v.has(x.id)) && j.push(g + 1);
  }
  return t.steps.forEach((g, x) => {
    k.has(x) || a(`/steps/${x}`, "unreachable_step", "No possible navigation path reaches this step.");
  }), [...i, ...fs(t)];
}
function dt(t, i = "", a = []) {
  if (/[\x00-\x1f\x7f\\]|%(?:0[ad]|5c)/i.test(t)) return n("The address has a line break or a backslash in it.");
  if (!t || /^\/(?!\/)/.test(t)) return "";
  const s = /^https?:\/\/([^/?#]*)/i.exec(t)?.[1];
  if (s === "") return n("This is not a complete web address.");
  if (s === void 0) return n("Start the address with https://");
  if (s.includes("@")) return n("The address must not contain a user name or password.");
  if (/[{}]/.test(s)) return a.length ? "" : n("Type the website’s address in full: an answer can only fill in what comes after it.");
  let r;
  try {
    r = new URL(t.replace(/\{\{[^{}]*\}\}/g, "x"));
  } catch {
    return n("This is not a complete web address.");
  }
  return r.protocol === "http:" && !i.startsWith(`${r.origin}/`) ? n("Use an https:// address: visitors are not sent to an insecure one.") : "";
}
const It = ["all_answers", "meta_table", "form_title", "submission_id", "site_name", "date"];
function vt(t, i, a = []) {
  const s = /* @__PURE__ */ new Set([...i.steps.filter((l) => !fn(l.type)).map((l) => l.key), ...a]), r = t.flatMap((l) => [...(l ?? "").matchAll(/\{\{\s*([^{}]*?)\s*\}\}/g)].map((d) => d[1]));
  return [...new Set(r.filter((l) => {
    const d = l.split("|")[0].trim();
    return !/^meta:[a-z][a-z0-9_]*$/.test(d) && !s.has(d.replace(/^answer:/, ""));
  }))].map((l) => `{{${l}}}`);
}
function Se(t, i) {
  if (!t) return !1;
  if ("all" in t) return t.all.some((r) => Se(r, i));
  if ("any" in t) return t.any.some((r) => Se(r, i));
  if (t.op === "is_empty" || t.op === "is_not_empty") return !1;
  const { value: a } = t, s = (t.source ?? "answer") === "answer" ? i.steps.find((r) => r.key === t.field) : void 0;
  return (s?.type === "yes_no" || s?.type === "consent") && (t.op === "eq" || t.op === "neq") ? typeof a != "boolean" : t.op === "between" ? !Array.isArray(a) || a.length < 2 || a.includes("") : a == null || a === "" || Array.isArray(a) && !a.length;
}
function ps(t) {
  const i = jn(t), a = (s, r) => s.id !== r && [...s.logic ?? [], ...(s.options ?? []).flatMap((l) => l.logic ?? [])].some((l) => l.then.action === "show" && l.then.to === r);
  return t.steps.flatMap((s, r) => {
    const l = s.label || s.key, d = [], h = (o, f) => i.some((p) => p.code === o && p.path?.startsWith(f));
    (i.some((o) => o.code === "unreachable_step" && o.path === `/steps/${r}`) || s.hiddenByDefault && !t.steps.some((o) => a(o, s.id))) && d.push(P(n("“%s” is never asked: no path leads to it."), l)), (h("later_reference", `/steps/${r}/showIf`) || h("missing_reference", `/steps/${r}/showIf`)) && d.push(P(n("“%s” is shown only if an answer matches, but that answer is not given before it."), l)), [s.showIf, ...(s.logic ?? []).map((o) => o.if), ...(s.options ?? []).flatMap((o) => (o.logic ?? []).map((f) => f.if))].some((o) => Se(o, t)) && d.push(P(n("“%s” has a condition without a value to compare with."), l));
    const u = vt([...s.messages, s.helpText], t);
    return u.length && d.push(yt(l, u)), d;
  });
}
const yt = (t, i) => P(n("“%1$s” uses %2$s, but no question has that key: it stays empty."), t, i.join(", "));
function bs({ schema: t, settings: i }) {
  const { admin: a = [], autoresponders: s = [] } = i.notifications ?? {}, r = [...a, ...s].filter((l) => l.enabled).flatMap((l) => {
    const d = a.includes(l), h = vt([l.subject, l.body], t, d ? [...It, "admin_link"] : It);
    return [
      ...h.length ? [yt(l.subject, h)] : [],
      ...Se(l.conditions, t) ? [P(n("“%s” has a condition without a value to compare with."), l.subject)] : []
    ];
  });
  return a.some((l) => l.enabled && l.to?.length) || r.push(n("No email goes to your team: new submissions only show in the inbox.")), r;
}
function xs(t, i = "", a = !0, s = "none") {
  const r = ps(t.schema).map((o) => ({ text: o }));
  (t.settings.spam?.captcha ?? s) === "turnstile" && !a && r.push({ text: n("Cloudflare Turnstile is on for this form but does nothing yet: add the site’s keys in Settings → ChatFlow.") });
  const { showOn: l, pages: d, elsewhere: h } = t.settings.display?.launcher ?? {};
  l === "only" && !d?.length && r.push({ text: n("Show on is set to “Only these pages”, but the list is empty. Add a page address first, or choose “All pages”.") }), (l ?? "all") !== "all" && h?.show === "button" && !(h.label?.trim() && h.url) && r.push({ text: n("The button for other pages needs a label and a link before you can publish.") });
  const u = t.settings.completion?.allowedRedirectHosts ?? [];
  return t.schema.endings.forEach((o, f) => {
    const p = o.type === "redirect" ? dt(o.url ?? "", i, u) : "";
    p && r.push({ text: P(n("%1$s: visitors will not be redirected. %2$s"), K(o, f), p) });
    for (const b of o.buttons ?? []) {
      const v = b.action === "link" ? dt(b.url ?? "", i, u) : "";
      v && r.push({ text: P(n("%1$s: the button “%2$s” will not show. %3$s"), K(o, f), b.label, v) });
    }
    const m = vt([...o.messages ?? [], o.url, ...(o.buttons ?? []).flatMap((b) => [b.label, b.url])], t.schema);
    m.length && r.push({ text: yt(K(o, f), m) });
  }), [...r, ...bs(t).map((o) => ({ text: o }))];
}
function vs({ form: t, siteUrl: i, onChange: a }) {
  const { schema: s } = t, r = t.settings.completion, l = r?.defaultEndingId ?? s.endings[0]?.id ?? "", d = (o) => a({
    ...t,
    schema: { ...s, endings: s.endings.map((f) => f.id === o.id ? o : f) }
  }), h = (o) => a({
    ...t,
    settings: { ...t.settings, completion: { ...r, defaultEndingId: l, ...o } }
  }), u = () => a({
    ...t,
    schema: { ...s, endings: [...s.endings, { id: lt("end"), type: "message", messages: [n("Thank you!")] }] }
  });
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    /* @__PURE__ */ e.jsxs(c.Card, { children: [
      /* @__PURE__ */ e.jsx(c.CardHeader, { children: /* @__PURE__ */ e.jsx(c.CardTitle, { children: n("Finishing") }) }),
      /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:grid cf:grid-cols-1 cf:gap-4 cf:sm:grid-cols-2", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(c.Label, { htmlFor: "cf-default-ending", children: n("Default ending") }),
          /* @__PURE__ */ e.jsxs(c.Select, { value: l, onValueChange: (o) => h({ defaultEndingId: o }), children: [
            /* @__PURE__ */ e.jsx(D, { path: "settings.completion", children: (o) => /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: "cf-default-ending", ...o, children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }) }),
            /* @__PURE__ */ e.jsx(c.SelectContent, { children: s.endings.map((o, f) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o.id, children: K(o, f) }, o.id)) })
          ] }),
          /* @__PURE__ */ e.jsx("p", { className: "cf:text-[0.8125rem] cf:text-muted-foreground", children: n("Used unless a rule chooses another ending.") })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(c.Label, { htmlFor: "cf-review", children: n("After the last question") }),
          /* @__PURE__ */ e.jsxs(c.Select, { value: r?.review ?? "off", onValueChange: (o) => h({ review: o }), children: [
            /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: "cf-review", children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
            /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
              /* @__PURE__ */ e.jsx(c.SelectItem, { value: "off", children: n("Submit automatically") }),
              /* @__PURE__ */ e.jsx(c.SelectItem, { value: "button", children: n("Show a Submit button") }),
              /* @__PURE__ */ e.jsx(c.SelectItem, { value: "show", children: n("Show the answers for review, then Submit") })
            ] })
          ] })
        ] })
      ] })
    ] }),
    s.endings.map((o, f) => {
      const p = dt(o.url ?? "", i, r?.allowedRedirectHosts);
      return /* @__PURE__ */ e.jsxs(c.Card, { children: [
        /* @__PURE__ */ e.jsxs(c.CardHeader, { className: "cf:flex cf:flex-row cf:items-center cf:justify-between cf:gap-2", children: [
          /* @__PURE__ */ e.jsx(c.CardTitle, { className: "cf:truncate", children: K(o, f) }),
          /* @__PURE__ */ e.jsx(
            c.Button,
            {
              variant: "ghost",
              size: "icon",
              className: "cf:size-8",
              "aria-label": P(n("Remove “%s”"), K(o, f)),
              disabled: s.endings.length <= 1,
              onClick: () => a(Fn(t, o.id)),
              children: /* @__PURE__ */ e.jsx(Y, {})
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
            /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-ending-type-${o.id}`, children: n("Ending type") }),
            /* @__PURE__ */ e.jsxs(c.Select, { value: o.type, onValueChange: (m) => d({ ...o, type: m }), children: [
              /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: `cf-ending-type-${o.id}`, children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
              /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
                /* @__PURE__ */ e.jsx(c.SelectItem, { value: "message", children: n("Show a thank-you message") }),
                /* @__PURE__ */ e.jsx(c.SelectItem, { value: "redirect", children: n("Go to a page or WhatsApp") })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
            /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-ending-messages-${o.id}`, children: n("Messages (one per line)") }),
            /* @__PURE__ */ e.jsx(D, { path: `schema.endings.${o.id}.messages`, children: (m) => /* @__PURE__ */ e.jsx(
              c.Textarea,
              {
                id: `cf-ending-messages-${o.id}`,
                ...m,
                rows: 3,
                value: o.messages?.join(`
`) ?? "",
                onChange: (b) => d({ ...o, messages: b.target.value.split(`
`).slice(0, 50) })
              }
            ) })
          ] }),
          o.type === "redirect" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-ending-url-${o.id}`, children: n("Redirect URL") }),
              /* @__PURE__ */ e.jsx(D, { path: `schema.endings.${o.id}.url`, children: (m) => /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                /* @__PURE__ */ e.jsx(
                  c.Input,
                  {
                    id: `cf-ending-url-${o.id}`,
                    type: "url",
                    value: o.url ?? "",
                    placeholder: "https://",
                    ...m,
                    "aria-describedby": [`cf-ending-url-help-${o.id}`, m["aria-describedby"]].filter(Boolean).join(" "),
                    onChange: (b) => d({ ...o, url: b.target.value })
                  }
                ),
                p && !m["aria-invalid"] && /* @__PURE__ */ e.jsx("p", { role: "status", className: "cf:text-sm cf:text-destructive", children: P(n("Visitors will not be redirected. %s"), p) }),
                /* @__PURE__ */ e.jsx("p", { id: `cf-ending-url-help-${o.id}`, className: "cf:text-[0.8125rem] cf:text-muted-foreground", children: n("The submission is saved before the visitor leaves. A wa.me link opens WhatsApp with a message the visitor still sends.") })
              ] }) })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:gap-3", children: [
              /* @__PURE__ */ e.jsx(c.Switch, { id: `cf-ending-append-${o.id}`, checked: !!o.appendQuery, onCheckedChange: (m) => d({ ...o, appendQuery: m }) }),
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-ending-append-${o.id}`, children: n("Add answers to the link") })
            ] }),
            o.appendQuery && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-ending-keys-${o.id}`, children: n("Answers to add (field keys, comma separated)") }),
              /* @__PURE__ */ e.jsx(D, { path: `schema.endings.${o.id}.queryKeys`, children: (m) => /* @__PURE__ */ e.jsx(
                c.Input,
                {
                  id: `cf-ending-keys-${o.id}`,
                  ...m,
                  value: o.queryKeys?.join(", ") ?? "",
                  onChange: (b) => d({ ...o, queryKeys: b.target.value.split(",").map((v) => v.trim()).filter(Boolean).slice(0, 100) })
                }
              ) })
            ] })
          ] })
        ] })
      ] }, o.id);
    }),
    /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", className: "cf:self-start", disabled: s.endings.length >= 20, onClick: u, children: [
      /* @__PURE__ */ e.jsx(U, {}),
      " ",
      n("Add ending")
    ] })
  ] });
}
function Ie({ label: t, value: i, validate: a, onCommit: s, help: r, path: l }) {
  const d = B.useId(), h = X(l), [u, o] = B.useState(i), [f, p] = B.useState("");
  B.useEffect(() => {
    o(i), p("");
  }, [i]);
  const m = () => {
    if (u === i) return;
    const b = a(u);
    p(b), b || s(u);
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(c.Label, { htmlFor: d, children: t }),
    /* @__PURE__ */ e.jsx(
      c.Input,
      {
        id: d,
        value: u,
        "aria-invalid": f || h.error ? !0 : void 0,
        "aria-describedby": [`${d}-help`, h.field["aria-describedby"]].filter(Boolean).join(" "),
        onChange: (b) => o(b.target.value),
        onBlur: m,
        onKeyDown: (b) => {
          b.key === "Enter" && m(), b.key === "Escape" && (o(i), p(""));
        }
      }
    ),
    /* @__PURE__ */ e.jsx("p", { id: `${d}-help`, className: f ? "cf:text-sm cf:text-destructive" : "cf:text-[0.8125rem] cf:text-muted-foreground", children: f || r }),
    !f && h.error
  ] });
}
const ys = [
  "eq",
  "neq",
  "contains",
  "not_contains",
  "in",
  "not_in",
  "gt",
  "gte",
  "lt",
  "lte",
  "between",
  "is_empty",
  "is_not_empty",
  "starts_with",
  "matches",
  "date_before",
  "date_after",
  "age_gte"
];
function ut(t) {
  return {
    eq: n("is"),
    neq: n("is not"),
    contains: n("contains"),
    not_contains: n("does not contain"),
    in: n("is one of"),
    not_in: n("is none of"),
    gt: n("is more than"),
    gte: n("is at least"),
    lt: n("is less than"),
    lte: n("is at most"),
    between: n("is between"),
    is_empty: n("is empty"),
    is_not_empty: n("is answered"),
    starts_with: n("starts with"),
    matches: n("matches the pattern"),
    date_before: n("is before"),
    date_after: n("is after"),
    age_gte: n("is at least (years old)")
  }[t] ?? t;
}
function kn(t) {
  return { answer: n("Answer"), variable: n("Form variable"), hidden: n("Hidden value"), url: n("URL parameter") }[t];
}
function we(t) {
  return {
    show: n("Show"),
    hide: n("Hide"),
    jump: n("Continue to"),
    require: n("Make required"),
    unrequire: n("Make optional"),
    end: n("End with"),
    set_variable: n("Set variable")
  }[t];
}
const ft = (t) => t === "is_empty" || t === "is_not_empty", ie = (t) => t === "in" || t === "not_in", Pe = (t) => t === "between";
function de(t) {
  return "field" in t;
}
function Ne(t) {
  return t.steps.filter((i) => !fn(i.type));
}
const ht = (t) => t?.type === "yes_no" || t?.type === "consent";
function Z(t, i) {
  const a = Ne(t), s = a.find((r) => r.id === i || r.key === i) ?? a[0] ?? t.steps[0];
  return { field: s?.key ?? "field", source: "answer", op: "eq", value: ht(s) ? !0 : "" };
}
function ws(t, i) {
  return { if: { all: [Z(t, i)] }, then: hn(t, "jump", i) };
}
function Cn(t, i) {
  if (Array.isArray(t)) return t.map((s) => Cn(s, i)).join(", ");
  if (typeof t == "boolean") return t ? n("Yes") : n("No");
  const a = i?.options?.find((s) => s.value === t);
  return a ? a.label : t == null ? "" : String(t);
}
function Te(t, i) {
  if ("all" in t || "any" in t) {
    const l = "all" in t ? t.all : t.any;
    return l.length ? l.map((h) => de(h) ? Te(h, i) : `(${Te(h, i)})`).join("all" in t ? ` ${n("and")} ` : ` ${n("or")} `) : n("always");
  }
  const a = t.source ?? "answer", s = a === "answer" ? i.steps.find((l) => l.key === t.field) : void 0, r = a === "answer" ? s?.label || t.field : `${kn(a)} ${t.field}`;
  return ft(t.op) ? `${r} ${ut(t.op)}` : `${r} ${ut(t.op)} ${Cn(t.value, s)}`;
}
function js(t, i) {
  if (t.action === "set_variable") {
    const s = t.operation === "add" ? "+" : t.operation === "subtract" ? "−" : "=";
    return `${we("set_variable")} ${t.key} ${s} ${String(t.value)}`;
  }
  if (t.action === "end") {
    const s = i.endings.findIndex((r) => r.id === t.to);
    return s >= 0 ? P(n("End with ending %d"), s + 1) : `${we("end")} ${t.to}`;
  }
  const a = i.steps.find((s) => s.id === t.to);
  return `${we(t.action)} ${a ? a.label || a.key : t.to}`;
}
const ks = 50;
function Cs({ at: t, schema: i, rules: a, onChange: s, after: r, actions: l = ["jump", "show", "hide", "require", "unrequire", "end", "set_variable"] }) {
  const d = (h, u) => s(a.map((o, f) => f === h ? u : o));
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3", children: [
    a.map((h, u) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3 cf:rounded-md cf:border cf:p-3", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
        /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("If") }),
        /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", className: "cf:size-8", "aria-label": P(n("Remove rule %d"), u + 1), onClick: () => s(a.filter((o, f) => f !== u)), children: /* @__PURE__ */ e.jsx(Y, {}) })
      ] }),
      /* @__PURE__ */ e.jsx(ge, { at: `${t}.${u}.if`, schema: i, value: h.if, onChange: (o) => d(u, { ...h, if: o }) }),
      /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("Then") }),
      /* @__PURE__ */ e.jsx(Ns, { at: `${t}.${u}.then`, schema: i, value: h.then, actions: l, after: r, onChange: (o) => d(u, { ...h, then: o }) })
    ] }, u)),
    /* @__PURE__ */ e.jsx(D, { path: t, exact: !0 }),
    /* @__PURE__ */ e.jsxs(
      c.Button,
      {
        variant: "outline",
        size: "sm",
        className: "cf:self-start",
        disabled: a.length >= ks || !i.steps.length,
        onClick: () => s([...a, ws(i, r)]),
        children: [
          /* @__PURE__ */ e.jsx(U, {}),
          " ",
          n("Add rule")
        ]
      }
    )
  ] });
}
function ge({ at: t, schema: i, value: a, onChange: s, near: r, depth: l = 0 }) {
  const d = de(a) ? { all: [a] } : a, h = "any" in d ? "any" : "all", u = "any" in d ? d.any : d.all, o = (f) => s(h === "any" ? { any: f } : { all: f });
  return /* @__PURE__ */ e.jsxs("div", { className: `cf:flex cf:flex-col cf:gap-2 ${l ? "cf:rounded-md cf:border-l-2 cf:pl-3" : ""}`, children: [
    u.length > 1 && /* @__PURE__ */ e.jsxs(c.Select, { value: h, onValueChange: (f) => s(f === "any" ? { any: u } : { all: u }), children: [
      /* @__PURE__ */ e.jsx(c.SelectTrigger, { className: "cf:w-48", "aria-label": n("Applies when"), children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
      /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
        /* @__PURE__ */ e.jsx(c.SelectItem, { value: "all", children: n("All of these are true") }),
        /* @__PURE__ */ e.jsx(c.SelectItem, { value: "any", children: n("Any of these is true") })
      ] })
    ] }),
    u.map((f, p) => {
      const m = de(a) ? t : `${t}.${h}.${p}`;
      return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-start cf:gap-2", children: [
        /* @__PURE__ */ e.jsx("div", { className: "cf:min-w-0 cf:flex-1", children: de(f) ? /* @__PURE__ */ e.jsx(Ss, { at: m, schema: i, value: f, onChange: (b) => o(u.map((v, k) => k === p ? b : v)) }) : /* @__PURE__ */ e.jsx(ge, { at: m, schema: i, value: f, near: r, depth: l + 1, onChange: (b) => o(u.map((v, k) => k === p ? b : v)) }) }),
        /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", className: "cf:size-8 cf:shrink-0", "aria-label": P(n("Remove condition %d"), p + 1), onClick: () => o(u.filter((b, v) => v !== p)), children: /* @__PURE__ */ e.jsx(Y, {}) })
      ] }, p);
    }),
    !de(a) && /* @__PURE__ */ e.jsx(D, { path: t, exact: !0 }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-2", children: [
      /* @__PURE__ */ e.jsxs(c.Button, { variant: "ghost", size: "sm", onClick: () => o([...u, Z(i, r)]), children: [
        /* @__PURE__ */ e.jsx(U, {}),
        " ",
        n("Condition")
      ] }),
      l < 2 && /* @__PURE__ */ e.jsxs(c.Button, { variant: "ghost", size: "sm", onClick: () => o([...u, { any: [Z(i, r)] }]), children: [
        /* @__PURE__ */ e.jsx(U, {}),
        " ",
        n("Group")
      ] })
    ] }),
    !u.length && /* @__PURE__ */ e.jsx("p", { className: "cf:text-[0.8125rem] cf:text-muted-foreground", children: n("No conditions: the rule always applies.") })
  ] });
}
function Ss({ at: t, schema: i, value: a, onChange: s }) {
  const r = a.source ?? "answer", l = r === "answer" ? i.steps.find((o) => o.key === a.field) : void 0, d = l?.options?.length ? l.options : null, h = X(`${t}.field`), u = X(`${t}.value`);
  return (
    // Sized by the inspector it stands in, not by the window: four columns only when there is room for them.
    /* @__PURE__ */ e.jsxs("div", { className: "cf:@container cf:flex cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-1 cf:gap-2 cf:@sm:grid-cols-2 cf:@2xl:grid-cols-[8rem_minmax(0,1fr)_10rem_minmax(0,1fr)]", children: [
        /* @__PURE__ */ e.jsxs(c.Select, { value: r, onValueChange: (o) => {
          const f = o, p = f === "answer" ? Ne(i)[0]?.key : f === "variable" ? i.variables?.[0]?.key : "";
          s({ ...a, source: f, field: p ?? "", value: "" });
        }, children: [
          /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Compare"), children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
          /* @__PURE__ */ e.jsx(c.SelectContent, { children: ["answer", "variable", "hidden", "url"].map((o) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o, children: kn(o) }, o)) })
        ] }),
        r === "answer" || r === "variable" ? /* @__PURE__ */ e.jsxs(c.Select, { value: a.field, onValueChange: (o) => s({ ...a, field: o, value: ie(a.op) || Pe(a.op) ? [] : r === "answer" ? Z(i, o).value : "" }), children: [
          /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": r === "answer" ? n("Question") : n("Form variable"), ...h.field, children: /* @__PURE__ */ e.jsx(c.SelectValue, { placeholder: n("Choose…") }) }),
          /* @__PURE__ */ e.jsx(c.SelectContent, { children: r === "answer" ? i.steps.filter((o) => Ne(i).includes(o) || o.key === a.field).map((o) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o.key, children: o.label || o.key }, o.id)) : (i.variables ?? []).map((o) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o.key, children: o.key }, o.key)) })
        ] }) : /* @__PURE__ */ e.jsx(
          c.Input,
          {
            "aria-label": n("Name"),
            ...h.field,
            value: a.field,
            placeholder: r === "url" ? "utm_source" : "field_key",
            onChange: (o) => s({ ...a, field: o.target.value })
          }
        ),
        /* @__PURE__ */ e.jsxs(c.Select, { value: a.op, onValueChange: (o) => {
          const f = o;
          s({ ...a, op: f, value: ft(f) ? void 0 : ie(f) || Pe(f) ? [] : ht(l) ? !0 : "" });
        }, children: [
          /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Operator"), children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
          /* @__PURE__ */ e.jsx(c.SelectContent, { children: ys.map((o) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o, children: ut(o) }, o)) })
        ] }),
        !ft(a.op) && (Pe(a.op) ? /* @__PURE__ */ e.jsx("div", { className: "cf:grid cf:grid-cols-2 cf:gap-2", children: [0, 1].map((o) => /* @__PURE__ */ e.jsx(
          c.Input,
          {
            "aria-label": o ? n("To") : n("From"),
            ...u.field,
            value: String((Array.isArray(a.value) ? a.value : [])[o] ?? ""),
            onChange: (f) => {
              const p = [...Array.isArray(a.value) ? a.value : [], "", ""].slice(0, 2);
              p[o] = mt(f.target.value), s({ ...a, value: p });
            }
          },
          o
        )) }) : d && !ie(a.op) ? /* @__PURE__ */ e.jsxs(c.Select, { value: String(a.value ?? ""), onValueChange: (o) => s({ ...a, value: o }), children: [
          /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Value"), ...u.field, children: /* @__PURE__ */ e.jsx(c.SelectValue, { placeholder: n("Choose…") }) }),
          /* @__PURE__ */ e.jsx(c.SelectContent, { children: d.map((o) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o.value, children: o.label }, o.id)) })
        ] }) : ht(l) && !ie(a.op) ? /* @__PURE__ */ e.jsxs(c.Select, { value: typeof a.value == "boolean" ? String(a.value) : "", onValueChange: (o) => s({ ...a, value: o === "true" }), children: [
          /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Value"), ...u.field, children: /* @__PURE__ */ e.jsx(c.SelectValue, { placeholder: n("Choose…") }) }),
          /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
            /* @__PURE__ */ e.jsx(c.SelectItem, { value: "true", children: n("Yes") }),
            /* @__PURE__ */ e.jsx(c.SelectItem, { value: "false", children: n("No") })
          ] })
        ] }) : /* @__PURE__ */ e.jsx(
          c.Input,
          {
            "aria-label": n("Value"),
            ...u.field,
            value: Array.isArray(a.value) ? a.value.join(", ") : String(a.value ?? ""),
            placeholder: ie(a.op) ? n("a, b, c") : "",
            onChange: (o) => s({
              ...a,
              value: ie(a.op) ? o.target.value.split(",").map((f) => f.trim()).filter(Boolean) : mt(o.target.value)
            })
          }
        ))
      ] }),
      h.error,
      u.error,
      /* @__PURE__ */ e.jsx(D, { path: t, exact: !0 })
    ] })
  );
}
function mt(t) {
  return t.trim() !== "" && Number.isFinite(Number(t)) && !/^0\d/.test(t.trim()) ? Number(t) : t;
}
function Ns({ at: t, schema: i, value: a, actions: s, after: r, onChange: l }) {
  const d = (o) => {
    o === "set_variable" ? l({ action: o, key: i.variables?.[0]?.key ?? "", operation: "set", value: "" }) : o !== "end" && "to" in a && a.action !== "end" ? l({ action: o, to: a.to }) : l(hn(i, o, r));
  }, { field: h, error: u } = X(t);
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-1 cf:gap-2 cf:sm:grid-cols-[10rem_minmax(0,1fr)]", children: [
      /* @__PURE__ */ e.jsxs(c.Select, { value: a.action, onValueChange: (o) => d(o), children: [
        /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Action"), children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
        /* @__PURE__ */ e.jsx(c.SelectContent, { children: s.map((o) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o, children: we(o) }, o)) })
      ] }),
      a.action === "set_variable" ? /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-3 cf:gap-2", children: [
        /* @__PURE__ */ e.jsxs(c.Select, { value: a.key, onValueChange: (o) => l({ ...a, key: o }), children: [
          /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Form variable"), ...h, children: /* @__PURE__ */ e.jsx(c.SelectValue, { placeholder: n("Form variable") }) }),
          /* @__PURE__ */ e.jsx(c.SelectContent, { children: (i.variables ?? []).map((o) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o.key, children: o.key }, o.key)) })
        ] }),
        /* @__PURE__ */ e.jsxs(c.Select, { value: a.operation, onValueChange: (o) => l({ ...a, operation: o }), children: [
          /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Operation"), children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
          /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
            /* @__PURE__ */ e.jsx(c.SelectItem, { value: "set", children: n("to") }),
            /* @__PURE__ */ e.jsx(c.SelectItem, { value: "add", children: n("plus") }),
            /* @__PURE__ */ e.jsx(c.SelectItem, { value: "subtract", children: n("minus") })
          ] })
        ] }),
        /* @__PURE__ */ e.jsx(c.Input, { "aria-label": n("Value"), value: String(a.value ?? ""), onChange: (o) => l({ ...a, value: mt(o.target.value) }) })
      ] }) : /* @__PURE__ */ e.jsxs(c.Select, { value: a.to, onValueChange: (o) => l({ ...a, to: o }), children: [
        /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Target"), ...h, children: /* @__PURE__ */ e.jsx(c.SelectValue, { placeholder: n("Choose…") }) }),
        /* @__PURE__ */ e.jsx(c.SelectContent, { children: a.action === "end" ? i.endings.map((o, f) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o.id, children: K(o, f) }, o.id)) : i.steps.map((o) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o.id, children: o.label || o.key }, o.id)) })
      ] })
    ] }),
    u
  ] });
}
const Ts = () => [
  { value: "all", label: n("All pages") },
  { value: "only", label: n("Only these pages") },
  { value: "except", label: n("All pages except these") }
], Es = () => n("/ is the homepage, /pricing is one page, /blog/* is /blog and everything under it. Each language has its own address: add both /pricing and /en/pricing."), Is = () => [
  { value: "nothing", label: n("Nothing") },
  { value: "button", label: n("Custom button") }
], Bs = () => [
  { value: "whatsapp", label: n("WhatsApp") },
  { value: "phone", label: n("Phone") },
  { value: "email", label: n("Email") },
  { value: "chat", label: n("Chat bubble") },
  { value: "none", label: n("No icon, show the label") }
], As = 80, _s = () => n("With an icon, visitors see the label when they point at the button, and screen readers read it out."), $s = () => n("For example https://wa.me/6281234567890, tel:+6281234567890, mailto:hello@example.com, or a page on this site such as /contact.");
function Ms(t) {
  return !t || /^(?:\/(?!\/)[^\\\s\x00-\x1f]*|https:\/\/[^/?#\s@\\]+(?:[/?#][^\s\\\x00-\x1f]*)?|mailto:[^\s\\\x00-\x1f]+|tel:[+0-9().\s-]{3,40})$/i.test(t) ? "" : n("This link can’t be used. Start it with https://, tel: or mailto:, or with / for a page on this site.");
}
const Bt = 100, Ps = 500;
function Ls(t) {
  const i = t.trim(), a = i.replace(/^https?:\/\/[^/?#]+/i, ""), s = a.replace(/[?#].*$/s, "") || (a === i ? "" : "/");
  return s.length > Ps || !/^\/(?!\/)[^*\\\x00-\x1f]*$/.test(s.replace(/\/\*\/*$/, "/")) ? null : s.replace(/\/+$/, "") || "/";
}
function Rs(t) {
  const i = /* @__PURE__ */ new Set();
  for (const a of t.split(`
`).filter((s) => s.trim())) {
    const s = Ls(a);
    if (!s) return { pages: [], problem: P(n("“%s” is not a page address. Write it like /pricing or /blog/*, or paste the full link."), a.trim()) };
    i.add(s);
  }
  return i.size > Bt ? { pages: [], problem: P(n("The list can hold up to %d pages."), Bt) } : { pages: [...i], problem: "" };
}
function Ds(t) {
  const i = /^([+-])(\d{2}):(\d{2})$/.exec(t);
  return i ? (i[1] === "-" ? -1 : 1) * (Number(i[2]) * 60 + Number(i[3])) : null;
}
function gt(t, i) {
  const a = Ds(t);
  if (a !== null) return a;
  try {
    const s = Object.fromEntries(
      new Intl.DateTimeFormat("en-US", { timeZone: t, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }).formatToParts(new Date(i)).map((l) => [l.type, l.value])
    ), r = Date.UTC(Number(s.year), Number(s.month) - 1, Number(s.day), Number(s.hour), Number(s.minute), Number(s.second));
    return Math.round((r - Math.floor(i / 1e3) * 1e3) / 6e4);
  } catch {
    return 0;
  }
}
function Fs(t, i = "UTC") {
  const a = t ? Date.parse(t) : NaN;
  return Number.isNaN(a) ? "" : new Date(a + gt(i, a) * 6e4).toISOString().slice(0, 16);
}
function qs(t, i = "UTC") {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(t)) return null;
  const a = Date.parse(`${t}:00Z`);
  if (Number.isNaN(a)) return null;
  let s = a - gt(i, a) * 6e4;
  return s = a - gt(i, s) * 6e4, new Date(s).toISOString().replace(".000Z", "Z");
}
function wt(t) {
  return {
    short_text: n("Short text"),
    long_text: n("Long text"),
    email: n("Email"),
    phone: n("Phone"),
    number: n("Number (amount)"),
    rating: n("Rating (1–5)"),
    scale: n("Scale (1–10)"),
    nps: n("NPS (0–10)"),
    slider: n("Slider"),
    calculated: n("Calculated number"),
    file_upload: n("File upload"),
    address: n("Address"),
    media: n("Media"),
    date: n("Date"),
    single_choice: n("Single choice"),
    multi_choice: n("Multiple choice"),
    yes_no: n("Yes / No"),
    consent: n("Consent"),
    hidden: n("Hidden field"),
    statement: n("Statement"),
    summary: n("Summary")
  }[t] ?? t;
}
function Us(t) {
  const i = [
    { label: n("Basic"), types: ["statement", "short_text", "long_text", "email", "phone", "number", "date"] },
    { label: n("Choices"), types: ["single_choice", "multi_choice", "yes_no", "consent"] },
    { label: n("Ratings"), types: ["rating", "scale", "nps", "slider"] },
    { label: n("Advanced"), types: ["address", "media", "file_upload", "calculated", "hidden", "summary"] }
  ], a = new Set(i.flatMap((s) => s.types));
  return [
    ...i.map((s) => ({ ...s, types: s.types.filter((r) => t.includes(r)) })),
    { label: n("Other"), types: t.filter((s) => !a.has(s)) }
  ].filter((s) => s.types.length > 0);
}
function Sn(t) {
  return !["statement", "summary", "media", "hidden", "calculated"].includes(t);
}
const be = ["short_text", "long_text", "email", "phone"];
function Os() {
  return [
    { path: "helpText", label: n("Help text"), kind: "textarea", section: "content", types: "all" },
    { path: "placeholder", label: n("Placeholder"), kind: "text", section: "content", types: "input" },
    {
      path: "settings.layout",
      label: n("Choice layout"),
      kind: "select",
      section: "content",
      types: ["single_choice", "multi_choice"],
      fallback: "chips",
      options: () => [{ value: "chips", label: n("Chips") }, { value: "cards", label: n("Cards") }, { value: "dropdown", label: n("Dropdown") }]
    },
    { path: "settings.expression", label: n("Formula"), kind: "text", section: "content", types: ["calculated"], help: () => n("For example answer.price * answer.quantity + variable.score") },
    { path: "settings.country", label: n("Default country (ISO code)"), kind: "text", section: "content", types: ["phone"], fallback: "ID", upper: !0 },
    {
      path: "settings.addressFields",
      label: n("Address parts"),
      kind: "checklist",
      section: "content",
      types: ["address"],
      fallback: ["street", "city", "postcode", "country"],
      options: () => [{ value: "street", label: n("Street") }, { value: "city", label: n("City") }, { value: "postcode", label: n("Postcode") }, { value: "country", label: n("Country") }]
    },
    {
      path: "settings.media.type",
      label: n("Media type"),
      kind: "select",
      section: "content",
      types: ["media"],
      fallback: "image",
      options: () => [{ value: "image", label: n("Image") }, { value: "video", label: n("Video") }, { value: "gif", label: n("GIF") }]
    },
    { path: "settings.media.url", label: n("HTTPS media URL"), kind: "text", section: "content", types: ["media"] },
    { path: "settings.media.alt", label: n("Alternative text"), kind: "text", section: "content", types: ["media"] },
    { path: "settings.buttonLabel", label: n("Continue / submit button"), kind: "text", section: "content", types: ["statement", "summary"] },
    { path: "settings.autoContinue", label: n("Wait for the visitor to press a button"), kind: "toggle", section: "content", types: ["statement"], fallback: !0, invert: !0 },
    { path: "settings.consentText", label: n("Consent text"), kind: "textarea", section: "content", types: ["consent"] },
    { path: "settings.privacyUrl", label: n("Privacy policy URL"), kind: "text", section: "content", types: ["consent"] },
    {
      path: "settings.source",
      label: n("Where the value comes from"),
      kind: "select",
      section: "content",
      types: ["hidden"],
      fallback: "default",
      options: () => [
        { value: "default", label: n("Default value") },
        { value: "url", label: n("URL parameter") },
        { value: "cookie", label: n("Cookie") },
        { value: "meta", label: n("Page metadata") },
        { value: "merge", label: n("Merge tag") }
      ],
      help: () => n("Cookies are limited to utm_source, utm_medium, utm_campaign, utm_term, utm_content, campaign, tracking, cff_locale and cff_theme.")
    },
    { path: "settings.sourceKey", label: n("Parameter or cookie name (blank = field key)"), kind: "text", section: "content", types: ["hidden"] },
    { path: "defaultValue", label: n("Default value"), kind: "text", section: "content", types: ["hidden"] },
    { path: "validation.minLength", label: n("Minimum length"), kind: "number", section: "validation", min: 0, types: be },
    { path: "validation.maxLength", label: n("Maximum length"), kind: "number", section: "validation", min: 0, max: 1e5, types: be },
    {
      path: "validation.format",
      label: n("Format"),
      kind: "select",
      section: "validation",
      types: be,
      fallback: "text",
      options: () => [{ value: "text", label: n("Any text") }, { value: "url", label: n("URL") }, { value: "email", label: n("Email address") }]
    },
    { path: "validation.pattern", label: n("Custom pattern (regular expression)"), kind: "text", section: "validation", types: be },
    { path: "validation.min", label: n("Minimum"), kind: "number", section: "validation", types: ["number", "slider"] },
    { path: "validation.max", label: n("Maximum"), kind: "number", section: "validation", types: ["number", "slider"] },
    { path: "validation.step", label: n("Increment"), kind: "number", section: "validation", types: ["number", "slider"] },
    { path: "settings.unit", label: n("Unit suffix"), kind: "text", section: "validation", types: ["number", "slider"] },
    { path: "validation.min", label: n("Earliest date"), kind: "date", section: "validation", types: ["date"] },
    { path: "validation.max", label: n("Latest date"), kind: "date", section: "validation", types: ["date"] },
    { path: "validation.minAge", label: n("Minimum age (years)"), kind: "number", section: "validation", min: 0, max: 150, types: ["date"] },
    { path: "validation.minSelections", label: n("Minimum selections"), kind: "number", section: "validation", min: 0, types: ["multi_choice"] },
    { path: "validation.maxSelections", label: n("Maximum selections"), kind: "number", section: "validation", min: 0, types: ["multi_choice"] },
    { path: "validation.maxBytes", label: n("Maximum bytes per file (blank = 10 MiB)"), kind: "number", section: "validation", min: 1, max: 52428800, types: ["file_upload"] },
    { path: "validation.mimeTypes", label: n("Allowed file types (comma separated)"), kind: "list", section: "validation", types: ["file_upload"] },
    { path: "hiddenByDefault", label: n("Hidden until a rule shows it"), kind: "toggle", section: "advanced", types: "all", fallback: !1 },
    { path: "settings.autocomplete", label: n("Autocomplete"), kind: "text", section: "advanced", types: "input", help: () => n("A browser autocomplete token, such as name, email or tel.") },
    {
      path: "settings.inputMode",
      label: n("Keyboard hint"),
      kind: "select",
      section: "advanced",
      types: "input",
      fallback: "text",
      options: () => [
        { value: "text", label: n("Standard keyboard") },
        { value: "numeric", label: n("Number keypad") },
        { value: "tel", label: n("Telephone keypad") },
        { value: "decimal", label: n("Decimal numbers") },
        { value: "email", label: n("Email keyboard") },
        { value: "url", label: n("URL keyboard") },
        { value: "search", label: n("Search keyboard") },
        { value: "none", label: n("No on-screen keyboard") }
      ]
    }
  ];
}
function je(t, i) {
  return Os().filter((a) => a.section === i && (a.types === "all" || (a.types === "input" ? Sn(t) : a.types.includes(t))));
}
function jt(t, i) {
  return i.split(".").reduce((a, s) => a && typeof a == "object" ? a[s] : void 0, t);
}
function Vs(t, i, a) {
  const s = i.split("."), r = (l, d) => {
    const h = { ...l ?? {} }, u = s[d];
    if (d === s.length - 1)
      a === void 0 || a === "" ? delete h[u] : h[u] = a;
    else {
      const o = r(h[u], d + 1);
      o && Object.keys(o).length ? h[u] = o : delete h[u];
    }
    return h;
  };
  return r(t, 0);
}
const re = "__inherit";
function ke({ target: t, setting: i, at: a, onChange: s }) {
  const r = B.useId(), l = a ? `${a}.${i.path}` : i.path, { field: d, error: h } = X(l), u = jt(t, i.path), o = u ?? i.fallback, f = (j) => s(Vs(t, i.path, j)), p = i.help?.(), m = i.inherited?.(), b = m === void 0 ? "" : typeof m == "boolean" ? m ? n("Yes") : n("No") : i.options?.().find((j) => j.value === m)?.label ?? String(m), v = P(n("Site default (%s)"), b || n("empty"));
  if (i.kind === "toggle" && i.inherited)
    return /* @__PURE__ */ e.jsx(At, { id: r, label: i.label, help: p, error: h, children: /* @__PURE__ */ e.jsxs(c.Select, { value: u === void 0 ? re : u ? "on" : "off", onValueChange: (j) => f(j === re ? void 0 : j === "on"), children: [
      /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: r, ...d, children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
      /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
        /* @__PURE__ */ e.jsx(c.SelectItem, { value: re, children: v }),
        /* @__PURE__ */ e.jsx(c.SelectItem, { value: "on", children: n("Yes") }),
        /* @__PURE__ */ e.jsx(c.SelectItem, { value: "off", children: n("No") })
      ] })
    ] }) });
  if (i.kind === "toggle") {
    const j = i.invert ? o === !1 : !!o;
    return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-start cf:gap-3", children: [
      /* @__PURE__ */ e.jsx(c.Switch, { id: r, ...d, checked: j, onCheckedChange: (g) => f(i.invert ? !g : g) }),
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1", children: [
        /* @__PURE__ */ e.jsx(c.Label, { htmlFor: r, children: i.label }),
        p && /* @__PURE__ */ e.jsx("p", { id: `${r}-help`, className: "cf:text-[0.8125rem] cf:text-muted-foreground", children: p }),
        h
      ] })
    ] });
  }
  if (i.kind === "checklist") {
    const j = Array.isArray(o) ? o : [];
    return /* @__PURE__ */ e.jsxs("fieldset", { className: "cf:flex cf:flex-col cf:gap-2", children: [
      /* @__PURE__ */ e.jsx("legend", { className: "cf:mb-1 cf:text-sm cf:font-medium", children: i.label }),
      i.options?.().map((g) => /* @__PURE__ */ e.jsxs("label", { className: "cf:flex cf:items-center cf:gap-2 cf:text-sm", children: [
        /* @__PURE__ */ e.jsx(
          c.Checkbox,
          {
            checked: j.includes(g.value),
            onCheckedChange: (x) => f(x ? [...j.filter((w) => w !== g.value), g.value] : j.filter((w) => w !== g.value))
          }
        ),
        g.label
      ] }, g.value)),
      h
    ] });
  }
  if (i.kind === "link")
    return /* @__PURE__ */ e.jsx(Ie, { label: i.label, path: l, value: String(u ?? ""), validate: (j) => i.validate?.(j.trim()) ?? "", onCommit: (j) => f(j.trim()), ...p ? { help: p } : {} });
  const k = i.inherited ? v : i.fallback !== void 0 && typeof i.fallback != "object" ? String(i.fallback) : void 0;
  return /* @__PURE__ */ e.jsx(At, { id: r, label: i.label, help: p, error: h, children: i.kind === "select" ? /* @__PURE__ */ e.jsxs(c.Select, { value: u === void 0 && i.inherited ? re : String(o ?? ""), onValueChange: (j) => f(j === re ? void 0 : j), children: [
    /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: r, ...d, children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
    /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
      i.inherited && /* @__PURE__ */ e.jsx(c.SelectItem, { value: re, children: v }),
      i.options?.().map((j) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: j.value, children: j.label }, j.value))
    ] })
  ] }) : i.kind === "textarea" ? /* @__PURE__ */ e.jsx(c.Textarea, { id: r, ...d, rows: 3, value: String(u ?? ""), placeholder: k, onChange: (j) => f(j.target.value) }) : i.kind === "pages" ? /* @__PURE__ */ e.jsx(zs, { id: r, field: d, pages: Array.isArray(u) ? u : [], onChange: f }) : i.kind === "number" ? /* @__PURE__ */ e.jsx(Hs, { id: r, field: d, value: typeof u == "number" ? u : void 0, placeholder: k, min: i.min, max: i.max, onChange: f }) : i.kind === "date" || i.kind === "datetime" ? /* @__PURE__ */ e.jsx(
    c.DatePicker,
    {
      id: r,
      withTime: i.kind === "datetime",
      invalid: d["aria-invalid"],
      "aria-describedby": [p && `${r}-help`, d["aria-describedby"]].filter(Boolean).join(" ") || void 0,
      value: typeof u != "string" ? null : i.kind === "date" ? u : Fs(u, i.timezone),
      onChange: (j) => f(j && i.kind === "datetime" ? qs(j, i.timezone) ?? void 0 : j ?? void 0)
    }
  ) : i.kind === "list" ? /* @__PURE__ */ e.jsx(
    c.Input,
    {
      id: r,
      ...d,
      value: Array.isArray(u) ? u.join(", ") : "",
      onChange: (j) => f(j.target.value.split(",").map((g) => g.trim()).filter(Boolean))
    }
  ) : i.kind === "color" ? /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-2", children: [
    /* @__PURE__ */ e.jsx(
      "input",
      {
        type: "color",
        "aria-label": P(n("%s colour picker"), i.label),
        className: "cf:h-9 cf:w-12 cf:shrink-0 cf:cursor-pointer cf:rounded-md cf:border cf:bg-transparent cf:disabled:cursor-not-allowed cf:disabled:opacity-50",
        style: /^#[0-9a-f]{6}$/i.test(String(u ?? "")) ? void 0 : { opacity: 0.35 },
        value: /^#[0-9a-f]{6}$/i.test(String(u ?? "")) ? String(u) : "#ffffff",
        onChange: (j) => f(j.target.value)
      }
    ),
    /* @__PURE__ */ e.jsx(c.Input, { id: r, ...d, value: String(u ?? ""), placeholder: k ?? n("Default"), onChange: (j) => f(j.target.value) })
  ] }) : /* @__PURE__ */ e.jsx(
    c.Input,
    {
      id: r,
      ...d,
      value: String(u ?? ""),
      placeholder: k,
      maxLength: i.max,
      onChange: (j) => f(i.upper ? j.target.value.toUpperCase() : j.target.value)
    }
  ) });
}
function At({ id: t, label: i, help: a, error: s, children: r }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(c.Label, { htmlFor: t, children: i }),
    r,
    a && /* @__PURE__ */ e.jsx("p", { id: `${t}-help`, className: "cf:text-[0.8125rem] cf:text-muted-foreground", children: a }),
    s
  ] });
}
function zs({ id: t, field: i, pages: a, onChange: s }) {
  const r = a.join(`
`), [l, d] = B.useState(r), [h, u] = B.useState("");
  B.useEffect(() => {
    d(r), u("");
  }, [r]);
  const o = () => {
    const f = Rs(l);
    u(f.problem), !f.problem && (d(f.pages.join(`
`)), f.pages.join(`
`) !== r && s(f.pages.length ? f.pages : void 0));
  };
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(
      c.Textarea,
      {
        id: t,
        rows: 4,
        value: l,
        placeholder: `/
/pricing
/blog/*`,
        spellCheck: !1,
        autoCapitalize: "none",
        ...i,
        ...h ? { "aria-invalid": !0, "aria-describedby": `${t}-problem` } : {},
        onChange: (f) => d(f.target.value),
        onBlur: o
      }
    ),
    h && /* @__PURE__ */ e.jsx("p", { id: `${t}-problem`, role: "alert", className: "cf:text-sm cf:text-destructive", children: h })
  ] });
}
function Hs({ id: t, field: i, value: a, placeholder: s, min: r, max: l, onChange: d }) {
  const [h, u] = B.useState(a === void 0 ? "" : String(a));
  return B.useEffect(() => u(a === void 0 ? "" : String(a)), [a]), /* @__PURE__ */ e.jsx(
    c.Input,
    {
      id: t,
      ...i,
      type: "number",
      inputMode: "decimal",
      value: h,
      placeholder: s,
      min: r,
      max: l,
      onChange: (o) => {
        u(o.target.value), o.target.value === "" ? d(void 0) : Number.isFinite(Number(o.target.value)) && d(Number(o.target.value));
      }
    }
  );
}
const Ks = /^[a-z][a-z0-9_]{0,63}$/, Le = 200;
function Ws({ step: t, schema: i, reservedValues: a, onChange: s, onRenameKey: r, onRenameOption: l, actions: d }) {
  const h = Sn(t.type), u = je(t.type, "validation"), o = `schema.steps.${t.id}`, { problems: f } = B.useContext(ee), p = (b) => ({
    storageKey: `chatflow:question:${b}`,
    titleClassName: "cf:text-base",
    contentClassName: "cf:flex cf:flex-col cf:gap-4",
    defaultOpen: b === "content",
    hasErrors: f.some((v) => v.stepId === t.id && v.part === b)
  }), m = (t.logic?.length ?? 0) + (t.showIf ? 1 : 0);
  return /* @__PURE__ */ e.jsxs(c.CollapsibleCardGroup, { className: "cf:gap-6", children: [
    /* @__PURE__ */ e.jsxs(c.CollapsibleCard, { ...p("content"), title: t.label || t.key, description: wt(t.type), headerAction: /* @__PURE__ */ e.jsx(q, { children: d }), children: [
      /* @__PURE__ */ e.jsx(D, { path: `${o}.type` }),
      /* @__PURE__ */ e.jsxs(q, { children: [
        /* @__PURE__ */ e.jsx(Js, { step: t, onChange: s }),
        h && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:gap-3", children: [
          /* @__PURE__ */ e.jsx(
            c.Switch,
            {
              id: `cf-required-${t.id}`,
              checked: t.required || t.type === "consent",
              disabled: t.type === "consent",
              onCheckedChange: (b) => s({ ...t, required: b })
            }
          ),
          /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-required-${t.id}`, children: n("Required") })
        ] }),
        je(t.type, "content").map((b) => /* @__PURE__ */ e.jsx(ke, { at: o, target: t, setting: b, onChange: s }, b.path)),
        (t.type === "single_choice" || t.type === "multi_choice") && /* @__PURE__ */ e.jsx(Gs, { step: t, schema: i, reservedValues: a, onChange: s, onRenameOption: l }),
        ["rating", "scale", "nps"].includes(t.type) && /* @__PURE__ */ e.jsx("p", { className: "cf:text-[0.8125rem] cf:text-muted-foreground", children: n("Rating: 1–5, scale: 1–10, NPS: 0–10. Answers are stored as numbers.") })
      ] })
    ] }),
    u.length > 0 && /* @__PURE__ */ e.jsx(c.CollapsibleCard, { ...p("validation"), title: n("Validation"), children: /* @__PURE__ */ e.jsx(q, { children: u.map((b) => /* @__PURE__ */ e.jsx(ke, { at: o, target: t, setting: b, onChange: s }, `${b.path}-${b.label}`)) }) }),
    /* @__PURE__ */ e.jsx(c.CollapsibleCard, { ...p("logic"), title: m ? `${n("Rules")} · ${m}` : n("Rules"), children: /* @__PURE__ */ e.jsxs(q, { children: [
      /* @__PURE__ */ e.jsx(Ys, { step: t, schema: i, onChange: s }),
      /* @__PURE__ */ e.jsx("h3", { className: "cf:mt-2 cf:text-sm cf:font-medium", children: n("After the answer") }),
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-[0.8125rem] cf:text-muted-foreground", children: n("Rules run after this question is answered, in order. A choice can also lead somewhere on its own (option → More).") }),
      /* @__PURE__ */ e.jsx(Cs, { at: `${o}.logic`, schema: i, rules: t.logic ?? [], after: t.id, onChange: (b) => s({ ...t, logic: b }) })
    ] }) }),
    /* @__PURE__ */ e.jsx(c.CollapsibleCard, { ...p("advanced"), title: n("Advanced"), children: /* @__PURE__ */ e.jsxs(q, { children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
        /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-label-${t.id}`, children: n("Label") }),
        /* @__PURE__ */ e.jsx(D, { path: `${o}.label`, children: (b) => /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsx(c.Input, { id: `cf-label-${t.id}`, ...b, value: t.label, onChange: (v) => s({ ...t, label: v.target.value }) }),
          /* @__PURE__ */ e.jsx("p", { className: "cf:text-[0.8125rem] cf:text-muted-foreground", children: n("How the question is named in the inbox, exports and emails. Follows the first message until you change it.") })
        ] }) })
      ] }),
      /* @__PURE__ */ e.jsx(
        Ie,
        {
          label: n("Field key"),
          path: `${o}.key`,
          value: t.key,
          onCommit: r,
          validate: (b) => Ks.test(b) ? i.steps.some((v) => v.id !== t.id && v.key === b) ? n("Another field already uses this key.") : "" : n("Start with a lowercase letter; use only lowercase letters, numbers and underscores (64 max)."),
          help: n("Applied when you leave the field. Rules, merge tags, formulas and notifications that use the old key are updated.")
        }
      ),
      je(t.type, "advanced").map((b) => /* @__PURE__ */ e.jsx(ke, { at: o, target: t, setting: b, onChange: s }, b.path))
    ] }) })
  ] });
}
function Ys({ step: t, schema: i, onChange: a }) {
  const s = i.steps.findIndex((u) => u.id === t.id), r = i.steps.filter((u, o) => o < s || qn(t.showIf, u.key)), l = { ...i, steps: r }, d = Ne(l).at(-1)?.id, h = (u) => a(On(t, u));
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3 cf:rounded-md cf:border cf:p-3", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:gap-3", children: [
      /* @__PURE__ */ e.jsx(
        c.Switch,
        {
          id: `cf-show-if-${t.id}`,
          checked: !!t.showIf,
          disabled: !t.showIf && !d,
          onCheckedChange: (u) => h(u ? { all: [Z(l, d)] } : null)
        }
      ),
      /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-show-if-${t.id}`, children: n("Show this question only if…") })
    ] }),
    t.showIf ? /* @__PURE__ */ e.jsx(ge, { at: `schema.steps.${t.id}.showIf`, schema: l, value: t.showIf, near: d, onChange: (u) => h(de(u) || ("any" in u ? u.any : u.all).length ? u : null) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-[0.8125rem] cf:text-muted-foreground", children: d ? n("Off: every visitor who gets here is asked.") : n("Add a question before this one to use its answer here.") })
  ] });
}
function Js({ step: t, onChange: i }) {
  const a = (s) => i(Un(t, s));
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3", children: [
    t.messages.map((s, r) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
        /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-message-${t.id}-${r}`, children: t.messages.length > 1 ? P(n("Message %d"), r + 1) : n("Bot message") }),
        t.messages.length > 1 && /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "sm", className: "cf:h-7 cf:text-destructive", "aria-label": P(n("Remove message %d"), r + 1), onClick: () => a(t.messages.filter((l, d) => d !== r)), children: n("Remove") })
      ] }),
      /* @__PURE__ */ e.jsx(D, { path: `schema.steps.${t.id}.messages.${r}`, children: (l) => /* @__PURE__ */ e.jsx(
        c.Textarea,
        {
          id: `cf-message-${t.id}-${r}`,
          ...l,
          rows: 2,
          value: s,
          onChange: (d) => a(t.messages.map((h, u) => u === r ? d.target.value : h))
        }
      ) })
    ] }, r)),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between cf:gap-2", children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-[0.8125rem] cf:text-muted-foreground", children: n("Use {{field_key}} to repeat an earlier answer.") }),
      /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", size: "sm", disabled: t.messages.length >= 20, onClick: () => a([...t.messages, ""]), children: [
        /* @__PURE__ */ e.jsx(U, {}),
        " ",
        n("Add message")
      ] })
    ] })
  ] });
}
function Gs({ step: t, schema: i, reservedValues: a, onChange: s, onRenameOption: r }) {
  const l = t.options ?? [], [d, h] = B.useState(""), u = (m) => s({ ...t, options: m }), o = () => [...a, ...l.map((m) => m.value)], f = () => {
    const m = P(n("Option %d"), l.length + 1);
    u([...l, St(Nt(m, o()), m)]);
  }, p = () => {
    const m = o(), b = d.split(`
`).map((v) => v.trim()).filter(Boolean).slice(0, Le - l.length).map((v) => {
      const k = Nt(v, m);
      return m.push(k), St(k, v);
    });
    u([...l, ...b]), h("");
  };
  return /* @__PURE__ */ e.jsxs("fieldset", { className: "cf:flex cf:flex-col cf:gap-3", children: [
    /* @__PURE__ */ e.jsx("legend", { className: "cf:mb-1 cf:text-sm cf:font-medium", children: n("Options") }),
    /* @__PURE__ */ e.jsx(D, { path: `schema.steps.${t.id}.options`, exact: !0 }),
    /* @__PURE__ */ e.jsx(c.SortableList, { items: l, getId: (m) => m.id, getLabel: (m) => m.label, onReorder: (m) => u(m), children: (m, { handle: b, index: v }) => {
      const k = `schema.steps.${t.id}.options.${m.id}`, j = (g) => u(l.map((x) => x.id === m.id ? { ...x, ...g } : x));
      return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2 cf:rounded-md cf:border cf:p-3", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:gap-2", children: [
          /* @__PURE__ */ e.jsx(c.SortableHandle, { ...b, label: P(n("Move %s"), m.label) }),
          /* @__PURE__ */ e.jsx("div", { className: "cf:min-w-0 cf:flex-1", children: /* @__PURE__ */ e.jsx(D, { path: `${k}.label`, children: (g) => /* @__PURE__ */ e.jsx(c.Input, { "aria-label": P(n("Option %d"), v + 1), ...g, value: m.label, onChange: (x) => j({ label: x.target.value }) }) }) }),
          /* @__PURE__ */ e.jsx(
            c.Button,
            {
              variant: "ghost",
              size: "icon",
              className: "cf:size-8 cf:shrink-0",
              "aria-label": P(n("Remove %s"), m.label || P(n("Option %d"), v + 1)),
              disabled: l.length <= 1,
              onClick: () => u(l.filter((g) => g.id !== m.id)),
              children: /* @__PURE__ */ e.jsx(Y, {})
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("details", { className: "cf:text-sm", children: [
          /* @__PURE__ */ e.jsx("summary", { className: "cf:cursor-pointer cf:text-muted-foreground", children: n("More") }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:mt-2 cf:flex cf:flex-col cf:gap-3", children: [
            /* @__PURE__ */ e.jsx(
              Ie,
              {
                label: n("Stored value"),
                path: `${k}.value`,
                value: m.value,
                onCommit: (g) => r(m.id, g),
                validate: (g) => g.trim() ? g.length > 255 ? n("Use 255 characters or fewer.") : l.some((x) => x.id !== m.id && x.value === g) || a.includes(g) ? n("Another option already uses this value.") : "" : n("Enter a stored value."),
                help: n("What exports and rules see. Rules that compare against it are updated.")
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-2 cf:gap-2", children: [
              /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
                /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-emoji-${m.id}`, children: n("Emoji") }),
                /* @__PURE__ */ e.jsx(D, { path: `${k}.emoji`, children: (g) => /* @__PURE__ */ e.jsx(c.Input, { id: `cf-emoji-${m.id}`, ...g, value: m.emoji ?? "", onChange: (x) => j({ emoji: x.target.value }) }) })
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
                /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-reaction-${m.id}`, children: n("Reaction text") }),
                /* @__PURE__ */ e.jsx(D, { path: `${k}.reaction`, children: (g) => /* @__PURE__ */ e.jsx(c.Input, { id: `cf-reaction-${m.id}`, ...g, value: m.reaction ?? "", onChange: (x) => j({ reaction: x.target.value }) }) })
              ] })
            ] }),
            /* @__PURE__ */ e.jsxs("label", { className: "cf:flex cf:items-center cf:gap-2", children: [
              /* @__PURE__ */ e.jsx(c.Checkbox, { checked: !!m.isExclusive, onCheckedChange: (g) => j({ isExclusive: g }) }),
              n("Exclusive (none of the above)")
            ] }),
            /* @__PURE__ */ e.jsx(
              Qs,
              {
                option: m,
                step: t,
                schema: i,
                onChange: (g) => j({ logic: g })
              }
            ),
            t.type === "single_choice" && /* @__PURE__ */ e.jsxs("label", { className: "cf:flex cf:items-center cf:gap-2", children: [
              /* @__PURE__ */ e.jsx(c.Checkbox, { checked: !!m.isOther, onCheckedChange: (g) => j({ isOther: g }) }),
              n("“Other”: lets the visitor type an answer")
            ] })
          ] })
        ] })
      ] });
    } }),
    /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: l.length >= Le, onClick: f, children: [
      /* @__PURE__ */ e.jsx(U, {}),
      " ",
      n("Add option")
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-bulk-${t.id}`, children: n("Add several (one per line)") }),
      /* @__PURE__ */ e.jsx(c.Textarea, { id: `cf-bulk-${t.id}`, rows: 3, value: d, onChange: (m) => h(m.target.value) }),
      /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: !d.trim() || l.length >= Le, onClick: p, children: n("Add these options") })
    ] })
  ] });
}
function Qs({ option: t, step: i, schema: a, onChange: s }) {
  const r = t.logic ?? [], l = r.length === 1 ? r[0] : null, d = l && "all" in l.if && l.if.all.length === 0 && l.then.action === "jump" ? l.then.to : "", h = `schema.steps.${i.id}.options.${t.id}.logic`;
  if (r.length && !d)
    return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-[0.8125rem] cf:text-muted-foreground", children: P(n("This choice has %d rules of its own."), r.length) }),
      /* @__PURE__ */ e.jsx(D, { path: h })
    ] });
  const u = a.steps.slice(a.steps.findIndex((o) => o.id === i.id) + 1);
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-path-${t.id}`, children: n("When chosen, continue to") }),
    /* @__PURE__ */ e.jsxs(c.Select, { value: d || "next", onValueChange: (o) => s(o === "next" ? [] : [{ if: { all: [] }, then: { action: "jump", to: o } }]), children: [
      /* @__PURE__ */ e.jsx(D, { path: h, children: (o) => /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: `cf-path-${t.id}`, ...o, children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }) }),
      /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
        /* @__PURE__ */ e.jsx(c.SelectItem, { value: "next", children: n("The next question") }),
        u.map((o) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o.id, children: o.label || o.key }, o.id))
      ] })
    ] })
  ] });
}
function Xs(t) {
  return t.runtimeUrl || `${t.pluginUrl}build/runtime/runtime.js`;
}
function Zs(t, i) {
  const a = t.settings.sessions ?? {};
  return {
    form: {
      id: t.id || 1,
      title: t.title,
      slug: t.slug,
      version: t.version,
      schema: t.schema,
      ...t.settings.purpose ? { purpose: {
        question: t.settings.purpose.question,
        choices: t.settings.purpose.choices.map((s) => s.label),
        previewIds: t.settings.purpose.choices.map((s) => s.formId)
      } } : {},
      appearance: t.settings.appearance ?? i.defaults?.appearance ?? {},
      phrases: t.settings.phrases ?? {},
      session: {
        savePartial: a.savePartial ?? !0,
        resumeEnabled: a.resumeEnabled ?? !0,
        resumePrompt: a.resumePrompt ?? !0,
        resumeDays: a.resumeDays ?? 30,
        storageNotice: a.storageNotice ?? !1
      },
      completion: { review: t.settings.completion?.review ?? "off" },
      language: t.settings.language ?? "site"
    },
    features: { ...i.features, engagement: !1 }
  };
}
function ea(t) {
  typeof t == "function" ? t() : t?.unmount ? t.unmount() : t?.destroy?.();
}
function _t({ form: t, config: i, height: a = 560 }) {
  const s = B.useRef(null), [r, l] = B.useState(""), [d, h] = B.useState(0), { flowPositions: u, ...o } = t.schema, f = JSON.stringify({ title: t.title, schema: o, settings: t.settings });
  return B.useEffect(() => {
    let p, m = !0;
    const b = window.setTimeout(async () => {
      try {
        const v = await import(
          /* @vite-ignore */
          Xs(i)
        );
        if (!m || !s.current) return;
        s.current.replaceChildren(), p = v.mountRuntime(s.current, {
          form: Zs(t, i),
          preview: !0,
          restUrl: i.publicRestUrl,
          locale: i.locale,
          context: { now: (/* @__PURE__ */ new Date()).toISOString(), ...t.settings.completion?.defaultEndingId ? { defaultEndingId: t.settings.completion.defaultEndingId } : {} }
        }), l("");
      } catch (v) {
        m && l(Ee(v));
      }
    }, 500);
    return () => {
      m = !1, window.clearTimeout(b), ea(p);
    };
  }, [f, d, i]), /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-[0.8125rem] cf:text-muted-foreground", children: n("Preview: answers are not sent or saved.") }),
      /* @__PURE__ */ e.jsxs(c.Button, { variant: "ghost", size: "sm", onClick: () => h((p) => p + 1), children: [
        /* @__PURE__ */ e.jsx(Xn, {}),
        " ",
        n("Start over")
      ] })
    ] }),
    r && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", role: "alert", children: r }),
    /* @__PURE__ */ e.jsx("div", { ref: s, "data-testid": "chat-preview", className: "cf:overflow-auto cf:rounded-lg cf:border cf:bg-background", style: { height: a } })
  ] });
}
function ta({ form: t, onChange: i, onOpenStep: a }) {
  const { schema: s } = t, r = B.useMemo(() => jn(s), [s]), l = (f) => i({ ...t, schema: { ...s, ...f } }), d = s.variables ?? [], h = s.outcomes ?? [], u = (f) => P(n("if %1$s: %2$s"), Te(f.if, s), js(f.then, s)), o = s.steps.flatMap((f) => [
    ...f.showIf ? [{ step: f, option: "", text: P(n("only if %s"), Te(f.showIf, s)) }] : [],
    ...(f.logic ?? []).map((p) => ({ step: f, option: "", text: u(p) })),
    ...(f.options ?? []).flatMap((p) => (p.logic ?? []).map((m) => ({ step: f, option: p.label, text: u(m) })))
  ]);
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    r.length > 0 && /* @__PURE__ */ e.jsxs(c.Card, { className: "cf:border-amber-500/50", children: [
      /* @__PURE__ */ e.jsx(c.CardHeader, { children: /* @__PURE__ */ e.jsx(c.CardTitle, { children: P(n("%d problems to check"), r.length) }) }),
      /* @__PURE__ */ e.jsx(c.CardContent, { children: /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-1 cf:text-sm", children: r.slice(0, 20).map((f, p) => {
        const m = /^\/steps\/(\d+)/.exec(f.path ?? ""), b = m ? s.steps[Number(m[1])] : void 0;
        return /* @__PURE__ */ e.jsxs("li", { children: [
          b ? /* @__PURE__ */ e.jsx("button", { type: "button", className: "cf:underline cf:underline-offset-4", onClick: () => a(b.id), children: b.label || b.key }) : null,
          b ? ": " : "",
          f.message
        ] }, p);
      }) }) })
    ] }),
    /* @__PURE__ */ e.jsxs(c.Card, { children: [
      /* @__PURE__ */ e.jsxs(c.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(c.CardTitle, { children: n("Rules") }),
        /* @__PURE__ */ e.jsx(c.CardDescription, { children: n("When a question is asked, and what happens after its answer. Edit them on the question, under Rules.") })
      ] }),
      /* @__PURE__ */ e.jsx(c.CardContent, { children: o.length ? /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-2 cf:text-sm", children: o.map(({ step: f, option: p, text: m }, b) => /* @__PURE__ */ e.jsxs("li", { className: "cf:flex cf:flex-wrap cf:items-baseline cf:gap-x-2", children: [
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "cf:font-medium cf:underline-offset-4 cf:hover:underline", onClick: () => a(f.id), children: f.label || f.key }),
        p && /* @__PURE__ */ e.jsx(c.Badge, { variant: "outline", children: p }),
        /* @__PURE__ */ e.jsx("span", { className: "cf:text-muted-foreground", children: m })
      ] }, b)) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: n("No rules yet: every visitor gets the questions in order.") }) })
    ] }),
    /* @__PURE__ */ e.jsxs(q, { children: [
      /* @__PURE__ */ e.jsxs(c.Card, { children: [
        /* @__PURE__ */ e.jsxs(c.CardHeader, { children: [
          /* @__PURE__ */ e.jsx(c.CardTitle, { children: n("Variables") }),
          /* @__PURE__ */ e.jsx(c.CardDescription, { children: n("Values rules can set and add to (a score, a tag), usable in conditions, and in formulas as variable.key.") })
        ] }),
        /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:flex cf:flex-col cf:gap-3", children: [
          d.map((f, p) => /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-1 cf:items-start cf:gap-2 cf:sm:grid-cols-[minmax(0,1fr)_9rem_minmax(0,1fr)_auto]", children: [
            /* @__PURE__ */ e.jsx(
              Ie,
              {
                label: n("Key"),
                path: `schema.variables.${p}.key`,
                value: f.key,
                validate: (m) => /^[a-z][a-z0-9_]{0,63}$/.test(m) ? d.some((b) => b !== f && b.key === m) ? n("Already used.") : "" : n("Lowercase letters, numbers and underscores."),
                onCommit: (m) => i(Vn(t, f.key, m))
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-variable-type-${p}`, children: n("Type") }),
              /* @__PURE__ */ e.jsxs(c.Select, { value: f.type, onValueChange: (m) => l({ variables: d.map((b) => b === f ? { ...b, type: m, default: m === "number" ? 0 : m === "boolean" ? !1 : "" } : b) }), children: [
                /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: `cf-variable-type-${p}`, children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
                /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
                  /* @__PURE__ */ e.jsx(c.SelectItem, { value: "number", children: n("Number (amount)") }),
                  /* @__PURE__ */ e.jsx(c.SelectItem, { value: "string", children: n("Text") }),
                  /* @__PURE__ */ e.jsx(c.SelectItem, { value: "boolean", children: n("Yes / No") })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-variable-default-${p}`, children: n("Starting value") }),
              /* @__PURE__ */ e.jsx(D, { path: `schema.variables.${p}.default`, children: (m) => /* @__PURE__ */ e.jsx(
                c.Input,
                {
                  id: `cf-variable-default-${p}`,
                  ...m,
                  value: String(f.default ?? ""),
                  onChange: (b) => l({
                    variables: d.map((v) => v === f ? {
                      ...v,
                      default: f.type === "number" ? Number(b.target.value) || 0 : f.type === "boolean" ? b.target.value === "true" : b.target.value
                    } : v)
                  })
                }
              ) }),
              /* @__PURE__ */ e.jsx(D, { path: `schema.variables.${p}`, exact: !0 })
            ] }),
            /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", className: "cf:sm:mt-5", "aria-label": P(n("Remove %s"), f.key), onClick: () => i(zn(t, f.key)), children: /* @__PURE__ */ e.jsx(Y, {}) })
          ] }, f.key)),
          /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: d.length >= 50, onClick: () => {
            let f = d.length + 1;
            for (; d.some((p) => p.key === `score_${f}`); ) f++;
            l({ variables: [...d, { key: d.length ? `score_${f}` : "score", type: "number", default: 0 }] });
          }, children: [
            /* @__PURE__ */ e.jsx(U, {}),
            " ",
            n("Add variable")
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs(c.Card, { children: [
        /* @__PURE__ */ e.jsxs(c.CardHeader, { children: [
          /* @__PURE__ */ e.jsx(c.CardTitle, { children: n("Outcomes") }),
          /* @__PURE__ */ e.jsx(c.CardDescription, { children: n("Choose the ending by the answers: the first outcome whose conditions match wins; otherwise the default ending is used.") })
        ] }),
        /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:flex cf:flex-col cf:gap-3", children: [
          h.map((f, p) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2 cf:rounded-md cf:border cf:p-3", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between cf:gap-2", children: [
              /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("End with") }),
              /* @__PURE__ */ e.jsxs(c.Select, { value: f.endingId, onValueChange: (m) => l({ outcomes: h.map((b, v) => v === p ? { ...b, endingId: m } : b) }), children: [
                /* @__PURE__ */ e.jsx(c.SelectTrigger, { className: "cf:max-w-xs", "aria-label": n("Ending"), children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
                /* @__PURE__ */ e.jsx(c.SelectContent, { children: s.endings.map((m, b) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: m.id, children: K(m, b) }, m.id)) })
              ] }),
              /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", "aria-label": P(n("Remove outcome %d"), p + 1), onClick: () => l({ outcomes: h.filter((m, b) => b !== p) }), children: /* @__PURE__ */ e.jsx(Y, {}) })
            ] }),
            /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("when") }),
            /* @__PURE__ */ e.jsx(ge, { at: `schema.outcomes.${p}.if`, schema: s, value: f.if, onChange: (m) => l({ outcomes: h.map((b, v) => v === p ? { ...b, if: m } : b) }) }),
            /* @__PURE__ */ e.jsx(D, { path: `schema.outcomes.${p}`, exact: !0 })
          ] }, p)),
          /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: h.length >= 50, onClick: () => l({
            outcomes: [...h, { if: { all: [Z(s)] }, endingId: s.endings[0].id }]
          }), children: [
            /* @__PURE__ */ e.jsx(U, {}),
            " ",
            n("Add outcome")
          ] })
        ] })
      ] })
    ] })
  ] });
}
const Ce = {
  sendAnswer: "Send reply",
  replyHint: "Type a reply…",
  messageHint: "Write a message…",
  emailHint: "Your email address",
  previewRedirect: "Preview destination (no redirect)",
  invalidEmail: "Enter a valid email address.",
  plainText: "Please write your answer as plain text, without HTML code.",
  openChat: "Open chat",
  closeChat: "Close chat",
  minimizeChat: "Minimize chat",
  submitted: "Response submitted",
  formDialog: "Chat form",
  loading: "Loading chat…",
  continue: "Continue",
  submit: "Submit",
  back: "Back",
  edit: "Edit",
  skip: "Skip",
  yes: "Yes",
  no: "No",
  startOver: "Start over",
  confirmRestart: "Start from the beginning? Your saved answers will be cleared.",
  cancel: "Cancel",
  welcomeBack: "Welcome back. Continue where you left off?",
  newerVersion: "A new version is available. Continue your saved version or start over with the latest version.",
  continueOld: "Continue saved version",
  offline: "You are offline. Answers stay on this device; reconnect to save or submit.",
  unsaved: "Answers on this device have not yet been saved to the server.",
  saved: "Answers saved",
  storageUnavailable: "Browser storage is unavailable. Keep this page open until you finish.",
  error: "We could not save your progress. Please try again.",
  rateLimited: "Too many chats were started from your network. Please wait a few minutes, then try again.",
  submitRateLimited: "Too many submissions were sent from your network. Please wait a few minutes, then submit again.",
  retryInMinutes: "Try again in {n} min",
  retryInSeconds: "Try again in {n} s",
  retry: "Try again",
  invalid: "Please check your answer.",
  required: "Please answer this question.",
  consentRequired: "Please agree before continuing.",
  progress: "Progress",
  summary: "Review your answers",
  empty: "Skipped",
  online: "Online",
  typing: "Typing…",
  country: "Country code",
  privacy: "Privacy policy",
  phone: "Phone number",
  longTextHint: "Enter to continue, Shift+Enter for a new line",
  other: "Please specify",
  conflict: "Your session changed in another tab. Choose which answers to keep.",
  useServer: "Use saved answers",
  useLocal: "Keep this tab’s answers",
  expired: "Your session expired. Start over to continue.",
  versionConflict: "This form has changed since you started. Start over to use the latest version.",
  complete: "Thank you. Your response was submitted.",
  redirecting: "Taking you there…",
  close: "Close",
  review: "Review and submit",
  insecure: "This connection is not secure. Use HTTPS before entering personal information.",
  unsupported: "This field is not available in this form.",
  offlineNoSave: "You are offline. This form cannot store answers on this device; reconnect to continue.",
  sessionStorage: "To resume, your answers (including personal information) are stored on this device until completion, restart or expiry.",
  submissionPending: "Submission may already have arrived. Retry to confirm; do not start a duplicate response.",
  honeypot: "Leave this field empty",
  characters: "characters",
  preview: "Preview — answers are not sent or saved",
  imageUnavailable: "Option image",
  botAvatar: "Assistant",
  magicEmailConfirm: "Send a one-time resume link to the email already provided in this form?",
  magicEmailAccepted: "If an eligible email was provided, a resume link will be sent.",
  magicEmailError: "Unable to request a resume link right now.",
  magicEmail: "Email me a resume link",
  magicShareConfirm: "Create a single-use link to share yourself? Anyone with the link can resume your form.",
  magicShareError: "Unable to create a link right now.",
  magicCopied: "Link copied. Paste it into WhatsApp yourself.",
  magicCancelled: "Share cancelled or unavailable. Request a new link to retry.",
  magicShare: "Share resume link (choose WhatsApp)",
  choiceUnavailable: "This option is unavailable. Please try again or choose another option.",
  address_street: "Street address",
  address_city: "City",
  address_postcode: "Postal code",
  address_country: "Country",
  uploading: "Uploading…",
  uploadFailed: "Upload failed. Check file type and size, then try again.",
  uploadSaved: "Uploaded file",
  uploadLimit: "Maximum file size:",
  whatsapp: "Chat on WhatsApp",
  contactUs: "Contact us",
  opensNewTab: "opens in a new tab",
  select: "Select…",
  captchaFailed: "The spam check did not complete. Try again to submit.",
  captchaUnavailable: "The spam check could not load. Check your connection or turn off your ad blocker, then try again."
}, Nn = {
  sendAnswer: "Kirim jawaban",
  replyHint: "Tulis jawaban…",
  messageHint: "Tulis pesan…",
  emailHint: "Alamat email Anda",
  previewRedirect: "Tujuan pratinjau (tanpa pengalihan)",
  invalidEmail: "Masukkan alamat email yang valid.",
  plainText: "Tulis jawaban Anda sebagai teks biasa, tanpa kode HTML.",
  openChat: "Buka chat",
  closeChat: "Tutup chat",
  minimizeChat: "Kecilkan chat",
  submitted: "Jawaban terkirim",
  formDialog: "Formulir chat",
  loading: "Memuat percakapan…",
  continue: "Lanjut",
  submit: "Kirim",
  back: "Kembali",
  edit: "Ubah",
  skip: "Lewati",
  yes: "Ya",
  no: "Tidak",
  startOver: "Mulai ulang",
  confirmRestart: "Mulai dari awal? Jawaban tersimpan Anda akan dihapus.",
  cancel: "Batal",
  welcomeBack: "Selamat datang kembali. Lanjutkan dari jawaban terakhir?",
  newerVersion: "Versi baru tersedia. Lanjutkan versi tersimpan atau mulai ulang dengan versi terbaru.",
  continueOld: "Lanjutkan versi tersimpan",
  offline: "Anda sedang offline. Jawaban tersimpan di perangkat ini; sambungkan kembali untuk menyimpan atau mengirim.",
  unsaved: "Jawaban di perangkat ini belum tersimpan di server.",
  saved: "Jawaban tersimpan",
  storageUnavailable: "Penyimpanan browser tidak tersedia. Biarkan halaman terbuka sampai selesai.",
  error: "Progres belum dapat disimpan. Silakan coba lagi.",
  rateLimited: "Terlalu banyak percakapan dimulai dari jaringan Anda. Tunggu beberapa menit, lalu coba lagi.",
  submitRateLimited: "Terlalu banyak kiriman dari jaringan Anda. Tunggu beberapa menit, lalu kirim lagi.",
  retryInMinutes: "Coba lagi dalam {n} menit",
  retryInSeconds: "Coba lagi dalam {n} detik",
  retry: "Coba lagi",
  invalid: "Mohon periksa jawaban Anda.",
  required: "Mohon jawab pertanyaan ini.",
  consentRequired: "Mohon setujui sebelum melanjutkan.",
  progress: "Progres",
  summary: "Periksa jawaban Anda",
  empty: "Dilewati",
  online: "Daring",
  typing: "Sedang mengetik…",
  country: "Kode negara",
  privacy: "Kebijakan privasi",
  phone: "Nomor telepon",
  longTextHint: "Enter untuk lanjut, Shift+Enter untuk baris baru",
  other: "Mohon jelaskan",
  conflict: "Sesi berubah di tab lain. Pilih jawaban yang ingin dipertahankan.",
  useServer: "Gunakan jawaban tersimpan",
  useLocal: "Pertahankan jawaban tab ini",
  expired: "Sesi Anda kedaluwarsa. Mulai ulang untuk melanjutkan.",
  versionConflict: "Formulir ini sudah berubah sejak Anda mulai. Mulai ulang untuk memakai versi terbaru.",
  complete: "Terima kasih. Jawaban Anda sudah terkirim.",
  redirecting: "Mengalihkan halaman…",
  close: "Tutup",
  review: "Periksa dan kirim",
  insecure: "Koneksi ini tidak aman. Gunakan HTTPS sebelum memasukkan data pribadi.",
  unsupported: "Kolom ini tidak tersedia dalam formulir.",
  offlineNoSave: "Anda sedang offline. Formulir ini tidak dapat menyimpan jawaban di perangkat ini; sambungkan kembali untuk melanjutkan.",
  sessionStorage: "Untuk melanjutkan nanti, jawaban (termasuk data pribadi) disimpan di perangkat ini hingga selesai, mulai ulang, atau kedaluwarsa.",
  submissionPending: "Jawaban mungkin sudah diterima. Coba lagi untuk memastikan; jangan buat jawaban duplikat.",
  honeypot: "Biarkan kolom ini kosong",
  characters: "karakter",
  preview: "Pratinjau — jawaban tidak dikirim atau disimpan",
  imageUnavailable: "Gambar pilihan",
  botAvatar: "Asisten",
  magicEmailConfirm: "Kirim tautan sekali pakai untuk melanjutkan ke email yang sudah Anda isi?",
  magicEmailAccepted: "Jika email yang memenuhi syarat sudah diisi, tautan untuk melanjutkan akan dikirim.",
  magicEmailError: "Belum dapat meminta tautan untuk melanjutkan.",
  magicEmail: "Kirim tautan untuk melanjutkan via email",
  magicShareConfirm: "Buat tautan sekali pakai untuk Anda bagikan? Siapa pun yang memiliki tautan dapat melanjutkan formulir Anda.",
  magicShareError: "Belum dapat membuat tautan.",
  magicCopied: "Tautan disalin. Tempelkan ke WhatsApp sendiri.",
  magicCancelled: "Berbagi dibatalkan atau tidak tersedia. Minta tautan baru untuk mencoba lagi.",
  magicShare: "Bagikan tautan untuk melanjutkan (pilih WhatsApp)",
  choiceUnavailable: "Pilihan ini belum tersedia. Silakan coba lagi atau pilih yang lain.",
  address_street: "Alamat jalan",
  address_city: "Kota",
  address_postcode: "Kode pos",
  address_country: "Negara",
  uploading: "Mengunggah…",
  uploadFailed: "Unggah gagal. Periksa jenis dan ukuran berkas, lalu coba lagi.",
  uploadSaved: "Berkas terunggah",
  uploadLimit: "Ukuran berkas maksimum:",
  whatsapp: "Chat lewat WhatsApp",
  contactUs: "Hubungi kami",
  opensNewTab: "terbuka di tab baru",
  select: "Pilih…",
  captchaFailed: "Pemeriksaan spam belum selesai. Coba lagi untuk mengirim.",
  captchaUnavailable: "Pemeriksaan spam tidak bisa dimuat. Periksa koneksi Anda atau matikan pemblokir iklan, lalu coba lagi."
}, le = {
  style: "classic",
  wallpaper: "doodle",
  choiceStyle: "keyboard",
  bubbleTails: !0,
  radius: 12,
  width: 720
};
function na(t, i, a) {
  const s = (() => {
    try {
      return new Intl.DisplayNames([i.replace("_", "-"), "en"], { type: "language" });
    } catch {
      return null;
    }
  })(), r = { en: "English", id: "Bahasa Indonesia" }, l = (h) => {
    try {
      return s?.of(h.replace("_", "-")) ?? h;
    } catch {
      return h;
    }
  }, d = (h) => r[h] ?? (l(h) === h ? h : `${l(h)} (${h})`);
  return [{ value: "site", label: a }, ...(t?.length ? t : ["en", "id"]).map((h) => ({ value: h, label: d(h) }))];
}
const pt = (t) => ["only", "except"].includes(String(jt(t, "settings.display.launcher.showOn"))), xe = (t) => pt(t) && jt(t, "settings.display.launcher.elsewhere.show") === "button", oe = (t) => typeof t == "boolean" ? t : void 0;
function Tn(t = {}, i, a = "en", s = "UTC") {
  const r = n("Look"), l = n("Colours"), d = n("Text"), h = n("Bot"), u = n("Extras"), o = n("Where it shows"), f = n("Sessions and resume"), p = n("Limits"), m = n("Privacy and retention"), b = n("Spam protection"), v = (g, x) => ({ path: `settings.appearance.${g}`, label: x, kind: "color", group: "design", heading: l }), k = t.privacy ?? {}, j = t.spam ?? {};
  return [
    {
      path: "settings.appearance.style",
      label: n("Style"),
      kind: "select",
      group: "design",
      heading: r,
      fallback: le.style,
      options: () => [{ value: "classic", label: n("Classic: plain bubbles that blend into the page") }, { value: "messaging", label: n("Messaging: wallpaper, bubble tails, keyboard-style answers") }]
    },
    {
      path: "settings.appearance.theme",
      label: n("Light or dark"),
      kind: "select",
      group: "design",
      heading: r,
      inherited: () => t.appearance?.theme,
      options: () => [{ value: "light", label: n("Light") }, { value: "dark", label: n("Dark") }, { value: "auto", label: n("Follow the visitor’s device") }]
    },
    { path: "settings.appearance.radius", label: n("Corner radius (px)"), kind: "number", group: "design", heading: r, min: 0, max: 32, fallback: le.radius },
    { path: "settings.appearance.width", label: n("Chat width (px)"), kind: "number", group: "design", heading: r, min: 320, max: 1200, fallback: le.width },
    {
      path: "settings.appearance.wallpaper",
      label: n("Wallpaper (messaging style)"),
      kind: "select",
      group: "design",
      heading: r,
      fallback: le.wallpaper,
      options: () => [{ value: "none", label: n("None") }, { value: "doodle", label: n("Doodle") }, { value: "dots", label: n("Dots") }, { value: "gradient", label: n("Gradient") }]
    },
    {
      path: "settings.appearance.choiceStyle",
      label: n("Answer buttons (messaging style)"),
      kind: "select",
      group: "design",
      heading: r,
      fallback: le.choiceStyle,
      options: () => [{ value: "chips", label: n("Chips") }, { value: "keyboard", label: n("Keyboard") }]
    },
    { path: "settings.appearance.bubbleTails", label: n("Bubble tails"), kind: "toggle", group: "design", heading: r, fallback: le.bubbleTails },
    v("primary", n("Accent (buttons, links)")),
    v("botBubbleBackground", n("Bot bubble")),
    v("textColor", n("Bot text")),
    v("userBubbleBackground", n("Visitor bubble")),
    v("userTextColor", n("Visitor text")),
    v("headerBackground", n("Chat header")),
    v("headerText", n("Header text")),
    v("chatBackground", n("Chat background")),
    {
      path: "settings.appearance.googleFont",
      label: n("Font"),
      kind: "select",
      group: "design",
      heading: d,
      fallback: "system",
      options: () => [{ value: "system", label: n("Device default (no external requests)") }, { value: "Inter", label: "Inter" }, { value: "Roboto", label: "Roboto" }, { value: "Open Sans", label: "Open Sans" }],
      help: () => n("Inter, Roboto and Open Sans load from Google Fonts in the visitor’s browser.")
    },
    { path: "settings.appearance.inheritFont", label: n("Use the page’s font instead"), kind: "toggle", group: "design", heading: d, fallback: !1 },
    { path: "settings.appearance.font", label: n("Custom font stack (CSS font-family)"), kind: "text", group: "design", heading: d },
    { path: "schema.bot.name", label: n("Bot name"), kind: "text", group: "design", heading: h },
    {
      path: "schema.bot.typingSpeed",
      label: n("Typing speed"),
      kind: "select",
      group: "design",
      heading: h,
      fallback: "normal",
      options: () => [{ value: "off", label: n("Off (instant)") }, { value: "fast", label: n("Fast") }, { value: "normal", label: n("Normal") }, { value: "slow", label: n("Slow") }]
    },
    { path: "settings.appearance.customCss", label: n("Custom CSS (only inside this form)"), kind: "textarea", group: "design", heading: u },
    {
      path: "settings.display.mode",
      label: n("Display mode"),
      kind: "select",
      group: "general",
      heading: o,
      fallback: "inline",
      options: () => [
        { value: "inline", label: n("Inside the page content") },
        { value: "fullpage", label: n("Its own full page") },
        { value: "launcher", label: n("Floating chat button") },
        { value: "popup", label: n("Pop-up") }
      ],
      help: () => n("How the embed code shows the form. The share link always opens it on its own page.")
    },
    {
      path: "settings.display.launcher.showOn",
      label: n("Show on"),
      kind: "select",
      group: "general",
      heading: o,
      fallback: "all",
      options: Ts,
      help: () => n("For the floating chat button and the pop-up. A form placed inside a page always shows there.")
    },
    {
      path: "settings.display.launcher.pages",
      label: n("Page addresses, one per line"),
      kind: "pages",
      group: "general",
      heading: o,
      help: Es,
      when: pt
    },
    {
      path: "settings.display.launcher.elsewhere.show",
      label: n("On other pages"),
      kind: "select",
      group: "general",
      heading: o,
      fallback: "nothing",
      options: Is,
      when: pt,
      help: () => n("What visitors see in the chat button’s place on pages where the chat isn’t shown.")
    },
    { path: "settings.display.launcher.elsewhere.label", label: n("Button label"), kind: "text", group: "general", heading: o, max: As, help: _s, when: xe },
    { path: "settings.display.launcher.elsewhere.url", label: n("Button link"), kind: "link", group: "general", heading: o, help: $s, validate: Ms, when: xe },
    { path: "settings.display.launcher.elsewhere.icon", label: n("Button icon"), kind: "select", group: "general", heading: o, fallback: "whatsapp", options: Bs, when: xe },
    { path: "settings.display.launcher.elsewhere.newTab", label: n("Open the link in a new tab"), kind: "toggle", group: "general", heading: o, fallback: !1, when: xe },
    {
      path: "settings.display.launcher.position",
      label: n("Button position"),
      kind: "select",
      group: "general",
      heading: o,
      fallback: "right",
      options: () => [{ value: "right", label: n("Bottom right") }, { value: "left", label: n("Bottom left") }]
    },
    { path: "settings.display.launcher.autoOpenSeconds", label: n("Open by itself after (seconds)"), kind: "number", group: "general", heading: o, min: 0, max: 3600 },
    { path: "settings.display.launcher.scrollPercent", label: n("…or after scrolling (% of the page)"), kind: "number", group: "general", heading: o, min: 0, max: 100 },
    { path: "settings.display.launcher.bottomOffset", label: n("Space below the button (px)"), kind: "number", group: "general", heading: o, min: 0, max: 400, fallback: 0, help: () => n("Raise the chat button above a cookie bar or another fixed bar.") },
    {
      path: "settings.language",
      label: n("Language of built-in texts"),
      kind: "select",
      group: "general",
      heading: o,
      fallback: "site",
      options: () => na(i, a, n("The site’s language"))
    },
    { path: "settings.sessions.savePartial", label: n("Save answers before the form is finished"), kind: "toggle", group: "general", heading: f, fallback: !0 },
    { path: "settings.sessions.resumeEnabled", label: n("Let visitors continue where they left off"), kind: "toggle", group: "general", heading: f, fallback: !0 },
    { path: "settings.sessions.resumePrompt", label: n("Ask before continuing"), kind: "toggle", group: "general", heading: f, fallback: !0 },
    { path: "settings.sessions.resumeDays", label: n("Keep a conversation resumable for (days)"), kind: "number", group: "general", heading: f, min: 1, max: 90, fallback: 30 },
    { path: "settings.sessions.abandonDays", label: n("Mark unfinished as abandoned after (days)"), kind: "number", group: "general", heading: f, min: 1, max: 90, fallback: 30 },
    { path: "settings.sessions.deletePartialOnRestart", label: n("Delete the unfinished answers when a visitor starts over"), kind: "toggle", group: "general", heading: f, fallback: !1 },
    { path: "settings.sessions.storageNotice", label: n("Tell visitors their answers are kept on their device"), kind: "toggle", group: "general", heading: f, fallback: !1 },
    { path: "settings.limits.total", label: n("Close after this many submissions"), kind: "number", group: "general", heading: p, min: 1 },
    { path: "settings.limits.closesAt", label: n("Close on"), kind: "datetime", timezone: s, group: "general", heading: p, help: () => P(n("In the site’s time zone (%s)."), s) },
    { path: "settings.privacy.storeMeta", label: n("Store tracking details"), kind: "toggle", group: "privacy", heading: m, inherited: () => oe(k.storeMeta), help: () => n("Page, referrer, landing page, UTM, ad click IDs and the query string. Values that look like a password, code or token are left out.") },
    {
      path: "settings.privacy.ipMode",
      label: n("IP addresses"),
      kind: "select",
      group: "privacy",
      heading: m,
      inherited: () => k.ipMode,
      options: () => [{ value: "full", label: n("Store in full") }, { value: "anonymized", label: n("Store anonymized") }, { value: "none", label: n("Do not store") }]
    },
    { path: "settings.privacy.storeUserAgent", label: n("Store browser and device"), kind: "toggle", group: "privacy", heading: m, inherited: () => oe(k.storeUserAgent) },
    { path: "settings.privacy.respectDnt", label: n("Respect Do Not Track"), kind: "toggle", group: "privacy", heading: m, inherited: () => oe(k.respectDnt) },
    { path: "settings.privacy.retentionEnabled", label: n("Delete old submissions automatically"), kind: "toggle", group: "privacy", heading: m, inherited: () => oe(k.retentionEnabled) },
    { path: "settings.privacy.retentionDays", label: n("Keep submissions for (days)"), kind: "number", group: "privacy", heading: m, min: 1, max: 36500, inherited: () => k.retentionDays },
    { path: "settings.privacy.partialRetentionDays", label: n("Keep partial and abandoned ones for (days)"), kind: "number", group: "privacy", heading: m, min: 1, max: 36500, inherited: () => k.partialRetentionDays ?? void 0 },
    {
      path: "settings.spam.captcha",
      label: n("Cloudflare Turnstile"),
      kind: "select",
      group: "spam",
      heading: b,
      inherited: () => oe(j.captcha === "turnstile"),
      options: () => [{ value: "turnstile", label: n("Yes") }, { value: "none", label: n("No") }],
      help: () => n("Checks on submit that the visitor is a person, usually without a puzzle. Needs the site’s keys in Settings → ChatFlow.")
    },
    { path: "settings.spam.honeypotEnabled", label: n("Hidden honeypot field"), kind: "toggle", group: "spam", heading: b, inherited: () => oe(j.honeypotEnabled) },
    { path: "settings.spam.minSeconds", label: n("Minimum seconds to answer"), kind: "number", group: "spam", heading: b, min: 0, max: 60, inherited: () => j.minSeconds },
    { path: "settings.spam.rateLimit", label: n("Submissions per visitor IP per window"), kind: "number", group: "spam", heading: b, min: 1, max: 1e3, inherited: () => j.rateLimit },
    { path: "settings.spam.rateWindowSeconds", label: n("Rate window (seconds)"), kind: "number", group: "spam", heading: b, min: 1, max: 86400, inherited: () => j.rateWindowSeconds }
  ];
}
function sa(t, i, a, s, r) {
  const l = /* @__PURE__ */ new Map();
  for (const { group: d, heading: h, ...u } of Tn(i, a, s, r))
    d === t && l.set(h, [...l.get(h) ?? [], { ...u, section: "content", types: "all" }]);
  return [...l].map(([d, h]) => ({ heading: d, settings: h }));
}
function En() {
  return /^id(?:[-_]|$)/i.test(document.documentElement.lang) ? Nn : Ce;
}
function In(t) {
  return { build: n("Questions"), endings: n("Endings"), logic: n("Logic"), design: n("Design"), settings: n("Settings"), emails: n("Emails") }[t];
}
const $t = [null, "build", "endings", "logic", "design", "settings", "emails"], aa = ["bot", "steps", "groups", "endings", "outcomes", "variables", "flowPositions", "experiments", "schemaVersion"];
function W(t, i) {
  return i.split(".").reduce((a, s) => Array.isArray(a) ? a.find((r) => r?.id === s) ?? a[Number(s)] : a && typeof a == "object" ? a[s] : void 0, t);
}
function ia(t, i) {
  const a = i.split("/").filter(Boolean);
  if (a[0] === "title" || !a.length) return a.join(".");
  const s = aa.includes(a[0]) ? "schema" : "settings";
  let r = t[s];
  return [s, ...a.map((l) => {
    const d = r?.[l], h = Array.isArray(r) ? d?.id : void 0;
    return r = d, h ?? l;
  })].join(".");
}
function ra(t, i, a) {
  if (i.missing?.length) return [a, i.missing[0]].filter(Boolean).join(".");
  if (i.code === "incomplete_button") return `${a}.${W(t, `${a}.label`) ? "url" : "label"}`;
  if (i.code !== "invalid_range") return a;
  const s = W(t, a) ?? {};
  if ((s.minLength ?? 0) > (s.maxLength ?? 1 / 0)) return `${a}.maxLength`;
  if ((s.minSelections ?? 0) > (s.maxSelections ?? 1 / 0)) return `${a}.maxSelections`;
  const r = W(t, a.replace(/\.validation$/, "")), [l, d] = [s.min ?? 0, s.max ?? 100];
  return r?.type === "slider" && l < d && Math.abs(l) <= 1e4 && Math.abs(d) <= 1e4 ? `${a}.step` : `${a}.max`;
}
function la(t, i, a, s) {
  const r = a.startsWith("schema.steps.") ? W(t, a.split(".").slice(0, 3).join(".")) : void 0;
  switch (i.code) {
    case "missing_title":
      return n("Give the form a name.");
    case "duplicate":
      return n("This is already used in this form. Choose another.");
    case "immutable":
      return n("This was used in this form before, and old submissions still refer to it. Choose another.");
    case "missing_options":
      return n("Add at least one option.");
    case "invalid_range":
      return r?.type === "slider" ? n("A slider goes up from its minimum to its maximum, between -10000 and 10000, in steps that fit between them.") : n("This must not be lower than the minimum.");
    case "missing_url":
      return n("Enter the address visitors go to.");
    case "restricted_cookie":
      return n("This cookie can’t be read. Use one of the names listed under “Where the value comes from”.");
    case "missing_value":
      return n("Enter a value to compare with.");
    case "unknown_field":
      return n("Choose a question or variable that exists.");
    case "unknown_target":
      return n("Choose where to go.");
    case "unknown_variable":
      return n("Choose a variable. You add them in the Logic tab.");
    case "unknown_ending":
      return n("Choose an ending.");
    case "too_large":
      return n("The form is too large to save. Shorten its texts or remove questions.");
    // Already in the panel's language.
    case "invalid_purpose":
    case "invalid_page":
    case "too_many_pages":
    case "no_pages":
    case "invalid_button_link":
    case "incomplete_button":
      return i.message;
    case "invalid_power":
      if (a.endsWith(".settings.expression")) return n("Use numbers, + - * / and brackets, with answer.key for an earlier question that gives a number, and variable.key for a number variable.");
  }
  const l = String(i.limit);
  switch (i.rule) {
    case "maximum":
      return P(n("Enter %s or less."), l);
    case "minimum":
      return P(n("Enter %s or more."), l);
    case "exclusiveMinimum":
      return P(n("Enter more than %s."), l);
    case "maxLength":
      return P(n("Use %s characters or fewer."), l);
    case "maxItems":
      return P(n("Use %s at most."), l);
    case "minItems":
      return n("Choose at least one.");
    case "required":
    case "minLength":
      return n("Fill this in.");
    case "type":
      if (typeof W(t, s) == "number") return n("Enter a whole number.");
      break;
    case "pattern":
      if (!W(t, s)) return n("Fill this in.");
      if (/\.(key|field|queryKeys\.\d+)$/.test(a)) return n("Start with a lowercase letter; use only lowercase letters, numbers and underscores (64 max).");
  }
  return n("This can’t be saved as it is. Check it and change it.");
}
function oa(t, i) {
  const [a, s, r, ...l] = i.split("."), d = (u, o, ...f) => ({ tab: u, part: o, stepId: "", names: f.filter((p) => !!p) });
  if (i === "title") return d(null, "", n("Form name"));
  if (a === "schema" && s === "steps") {
    const u = W(t, `schema.steps.${r}`);
    if (!u) return d("build", "");
    const o = l.join("."), p = ["content", "validation", "advanced"].flatMap((v) => je(u.type, v)).find((v) => v.path === o || o.startsWith(`${v.path}.`)), m = { label: n("Label"), key: n("Field key"), messages: n("Bot message"), options: n("Options") }, b = ["logic", "showIf"].includes(l[0]) ? "logic" : ["label", "key"].includes(l[0]) ? "advanced" : p?.section ?? "content";
    return { ...d("build", b, u.label || u.key, p?.label ?? (b === "logic" ? n("Rules") : m[l[0]])), stepId: u.id };
  }
  if (a === "schema" && s === "endings") {
    const u = t.schema.endings.findIndex((o) => o.id === r);
    return d("endings", "", u < 0 ? "" : K(t.schema.endings[u], u));
  }
  if (s === "completion") return d("endings", "", n("Finishing"));
  if (s === "variables") return d("logic", "", n("Variables"), t.schema.variables?.[Number(r)]?.key);
  if (s === "outcomes") return d("logic", "", P(n("Outcome %d"), Number(r) + 1));
  if (s === "purpose") return d("settings", "general", n("Opening question"));
  if (s === "phrases") return d("settings", "wording", En()[[r, ...l].join(".")]);
  if (s === "notifications") {
    const u = r === "admin" ? "admin" : "autoresponders", o = t.settings.notifications?.[u] ?? [], f = o.findIndex((p) => p.id === l[0]);
    return d("emails", "", u === "admin" ? n("Admin notifications") : n("Autoresponders"), f < 0 ? "" : o[f].subject || P(n("Email %d"), f + 1));
  }
  const h = Tn().find((u) => u.path === i || i.startsWith(`${u.path}.`));
  return h ? d(h.group === "design" ? "design" : "settings", h.group === "design" ? "" : h.group, h.label) : d(null, "", i);
}
function ca(t, i) {
  return i.map((a) => {
    const s = ia(t, a.path), r = ra(t, a, s), { names: l, ...d } = oa(t, r);
    return { path: r, watch: s, text: la(t, a, r, s), ...d, where: [d.tab ? In(d.tab) : "", ...l].filter(Boolean).join(" · ") };
  }).sort((a, s) => $t.indexOf(a.tab) - $t.indexOf(s.tab));
}
function da(t, i, a) {
  return t.filter(({ watch: s }) => JSON.stringify(W(a, s)) === JSON.stringify(W(i, s)));
}
function Bn(t) {
  return t instanceof bt && Array.isArray(t.data.errors) ? n("Check the marked fields.") : Ee(t);
}
const ua = 20, Re = (t) => t.split(",").map((i) => i.trim()).filter(Boolean).slice(0, 15);
function fa({ api: t, form: i, siteEmails: a, onChange: s, save: r }) {
  const l = i.settings.notifications ?? {}, d = (x) => s({ ...i, settings: { ...i.settings, notifications: x } }), h = (x, w) => d({ ...l, [x]: w }), u = i.schema.steps.filter((x) => x.type === "email"), [o, f] = B.useState(null), [p, m] = B.useState(null), b = (x) => h(x, [...l[x] ?? [], x === "admin" ? { id: lt("mail"), enabled: !0, to: [], subject: n("New submission"), body: "{{all_answers}}" } : { id: lt("reply"), enabled: !0, emailField: u[0]?.key, subject: n("Thank you for your submission"), body: "{{all_answers}}" }]), v = async (x) => {
    try {
      const w = await r();
      f(await t.request("admin/notifications/preview", "POST", { formId: w.id, notificationId: x.id, answers: {} }));
    } catch (w) {
      c.toast.error(Bn(w));
    }
  }, k = (x, w, T) => {
    const $ = l[x] ?? [], C = (y) => h(x, $.map((E) => E.id === y.id ? y : E));
    return /* @__PURE__ */ e.jsxs(c.Card, { children: [
      /* @__PURE__ */ e.jsxs(c.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(c.CardTitle, { children: w }),
        /* @__PURE__ */ e.jsx(c.CardDescription, { children: T })
      ] }),
      /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
        $.map((y, E) => {
          const I = y.subject || P(n("Email %d"), E + 1), A = `settings.notifications.${x}.${y.id}`;
          return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3 cf:rounded-md cf:border cf:p-4", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-wrap cf:items-center cf:justify-between cf:gap-2", children: [
              /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:min-w-0 cf:items-center cf:gap-2", children: [
                /* @__PURE__ */ e.jsx(c.Switch, { id: `cf-enabled-${y.id}`, checked: y.enabled, "aria-label": P(n("Send “%s”"), I), onCheckedChange: (N) => C({ ...y, enabled: N }) }),
                /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-enabled-${y.id}`, children: I })
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-1", children: [
                /* @__PURE__ */ e.jsxs(c.Button, { variant: "ghost", size: "sm", onClick: () => {
                  v(y);
                }, children: [
                  /* @__PURE__ */ e.jsx(ns, {}),
                  " ",
                  n("Preview")
                ] }),
                /* @__PURE__ */ e.jsxs(c.Button, { variant: "ghost", size: "sm", onClick: () => m(y), children: [
                  /* @__PURE__ */ e.jsx(as, {}),
                  " ",
                  n("Send a test")
                ] }),
                /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", className: "cf:size-8", "aria-label": P(n("Remove “%s”"), I), onClick: () => h(x, $.filter((N) => N.id !== y.id)), children: /* @__PURE__ */ e.jsx(Y, {}) })
              ] })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-1 cf:gap-3 cf:sm:grid-cols-3", children: [
              x === "admin" ? /* @__PURE__ */ e.jsx(Q, { at: `${A}.to`, label: n("To"), value: (y.to ?? []).join(", "), placeholder: "team@example.com", onChange: (N) => C({ ...y, to: Re(N) }) }) : /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
                /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-email-field-${y.id}`, children: n("Send to the address in") }),
                /* @__PURE__ */ e.jsxs(c.Select, { value: y.emailField ?? "", onValueChange: (N) => C({ ...y, emailField: N }), children: [
                  /* @__PURE__ */ e.jsx(D, { path: `${A}.emailField`, children: (N) => /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: `cf-email-field-${y.id}`, ...N, children: /* @__PURE__ */ e.jsx(c.SelectValue, { placeholder: n("Choose an email question") }) }) }),
                  /* @__PURE__ */ e.jsx(c.SelectContent, { children: u.map((N) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: N.key, children: N.label || N.key }, N.id)) })
                ] })
              ] }),
              /* @__PURE__ */ e.jsx(Q, { at: `${A}.cc`, label: n("Cc"), value: (y.cc ?? []).join(", "), onChange: (N) => C({ ...y, cc: Re(N) }) }),
              /* @__PURE__ */ e.jsx(Q, { at: `${A}.bcc`, label: n("Bcc"), value: (y.bcc ?? []).join(", "), onChange: (N) => C({ ...y, bcc: Re(N) }) })
            ] }),
            /* @__PURE__ */ e.jsx(Q, { at: `${A}.subject`, label: n("Subject"), value: y.subject, onChange: (N) => C({ ...y, subject: N }) }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-body-${y.id}`, children: n("Message") }),
              /* @__PURE__ */ e.jsx(D, { path: `${A}.body`, children: (N) => /* @__PURE__ */ e.jsx(c.Textarea, { id: `cf-body-${y.id}`, ...N, rows: 6, value: y.body, onChange: (_) => C({ ...y, body: _.target.value }) }) }),
              /* @__PURE__ */ e.jsx("p", { className: "cf:text-[0.8125rem] cf:text-muted-foreground", children: x === "admin" ? n("Merge tags: {{all_answers}}, {{field_key}}, {{form_title}}, {{submission_id}}, {{site_name}}, {{date}}, {{admin_link}}, {{meta_table}}") : n("Merge tags: {{all_answers}}, {{field_key}}, {{form_title}}, {{submission_id}}, {{site_name}}, {{date}}") })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-1 cf:gap-3 cf:sm:grid-cols-3", children: [
              /* @__PURE__ */ e.jsx(Q, { at: `${A}.replyTo`, label: n("Reply-to"), value: y.replyTo ?? "", onChange: (N) => C({ ...y, replyTo: N }) }),
              /* @__PURE__ */ e.jsx(Q, { at: `${A}.fromName`, label: n("From name"), value: y.fromName ?? "", placeholder: n("Site default"), onChange: (N) => C({ ...y, fromName: N }) }),
              /* @__PURE__ */ e.jsx(
                Q,
                {
                  at: `${A}.delaySeconds`,
                  label: n("Delay (seconds)"),
                  value: y.delaySeconds ? String(y.delaySeconds) : "",
                  placeholder: "0",
                  onChange: (N) => C({ ...y, delaySeconds: Math.max(0, Math.min(86400, Number(N) || 0)) })
                }
              )
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:gap-3", children: [
              /* @__PURE__ */ e.jsx(
                c.Switch,
                {
                  id: `cf-conditions-${y.id}`,
                  checked: !!y.conditions,
                  onCheckedChange: (N) => C(N ? { ...y, conditions: { all: [Z(i.schema)] } } : (({ conditions: _, ...M }) => M)(y))
                }
              ),
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-conditions-${y.id}`, children: n("Only when the answers match") })
            ] }),
            y.conditions && /* @__PURE__ */ e.jsx(ge, { at: `${A}.conditions`, schema: i.schema, value: y.conditions, onChange: (N) => C({ ...y, conditions: N }) })
          ] }, y.id);
        }),
        /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: $.length >= ua, onClick: () => b(x), children: [
          /* @__PURE__ */ e.jsx(U, {}),
          " ",
          x === "admin" ? n("Add admin email") : n("Add autoresponder")
        ] })
      ] })
    ] });
  }, [j, g] = n("These emails are sent for this form only. For one email about several forms, or all of them, make a rule under %s.").split("%s");
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    a && /* @__PURE__ */ e.jsxs("p", { className: "cf:text-sm cf:text-muted-foreground", children: [
      j,
      /* @__PURE__ */ e.jsx(xt.Link, { href: a, className: "cf:font-medium cf:text-foreground cf:underline cf:underline-offset-4", children: n("Settings → Email notifications") }),
      g
    ] }),
    k("admin", n("Admin notifications"), n("Sent to you or your team when someone submits.")),
    /* @__PURE__ */ e.jsx(c.Card, { children: /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:flex cf:items-center cf:gap-3 cf:pt-6", children: [
      /* @__PURE__ */ e.jsx(c.Switch, { id: "cf-notify-abandoned", checked: !!l.notifyAbandoned, onCheckedChange: (x) => d({ ...l, notifyAbandoned: x }) }),
      /* @__PURE__ */ e.jsx(c.Label, { htmlFor: "cf-notify-abandoned", children: n("Also notify when a visitor leaves contact details but does not finish") })
    ] }) }),
    k("autoresponders", n("Autoresponders"), n("Sent to the visitor, at the email address they typed.")),
    /* @__PURE__ */ e.jsx(c.Card, { children: /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:flex cf:items-center cf:gap-3 cf:pt-6", children: [
      /* @__PURE__ */ e.jsx(c.Switch, { id: "cf-first-match", checked: !!l.firstMatchOnly, onCheckedChange: (x) => d({ ...l, firstMatchOnly: x }) }),
      /* @__PURE__ */ e.jsx(c.Label, { htmlFor: "cf-first-match", children: n("Send only the first autoresponder that matches") })
    ] }) }),
    /* @__PURE__ */ e.jsx(c.Dialog, { open: o !== null, onOpenChange: (x) => !x && f(null), children: /* @__PURE__ */ e.jsxs(c.DialogContent, { className: "cf:max-w-3xl", children: [
      /* @__PURE__ */ e.jsxs(c.DialogHeader, { children: [
        /* @__PURE__ */ e.jsx(c.DialogTitle, { children: o?.subject }),
        /* @__PURE__ */ e.jsx(c.DialogDescription, { children: n("With sample answers. Links and buttons are not clickable here.") })
      ] }),
      /* @__PURE__ */ e.jsx("iframe", { title: n("Email preview"), sandbox: "", srcDoc: o?.html ?? "", className: "cf:h-[60vh] cf:w-full cf:rounded-md cf:border cf:bg-white" }),
      /* @__PURE__ */ e.jsx(c.DialogFooter, { children: /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", onClick: () => f(null), children: n("Close") }) })
    ] }) }),
    /* @__PURE__ */ e.jsx(ha, { api: t, form: i, notification: p, onClose: () => m(null) })
  ] });
}
function Q({ at: t, label: i, value: a, placeholder: s, onChange: r }) {
  const l = B.useId();
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(c.Label, { htmlFor: l, children: i }),
    /* @__PURE__ */ e.jsx(D, { path: t, children: (d) => /* @__PURE__ */ e.jsx(c.Input, { id: l, ...d, value: a, placeholder: s, onChange: (h) => r(h.target.value) }) })
  ] });
}
function ha({ api: t, form: i, notification: a, onClose: s }) {
  const [r, l] = B.useState(""), [d, h] = B.useState(!1), [u, o] = B.useState("");
  B.useEffect(() => o(""), [a]);
  const f = async () => {
    h(!0), o("");
    try {
      await t.request("admin/notifications/test", "POST", { formId: i.id, notificationId: a.id, to: r }), c.toast.success(P(n("Test email sent to %s."), r)), s();
    } catch (p) {
      o(Ee(p));
    } finally {
      h(!1);
    }
  };
  return /* @__PURE__ */ e.jsx(c.Dialog, { open: a !== null, onOpenChange: (p) => !p && s(), children: /* @__PURE__ */ e.jsxs(c.DialogContent, { children: [
    /* @__PURE__ */ e.jsxs(c.DialogHeader, { children: [
      /* @__PURE__ */ e.jsx(c.DialogTitle, { children: n("Send a test email") }),
      /* @__PURE__ */ e.jsx(c.DialogDescription, { children: n("Uses the published version of this email, with sample answers. Publish first to test your latest changes.") })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsx(c.Label, { htmlFor: "cf-test-to", children: n("Send the test to") }),
      /* @__PURE__ */ e.jsx(c.Input, { id: "cf-test-to", type: "email", placeholder: "you@example.com", value: r, onChange: (p) => l(p.target.value) })
    ] }),
    u && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", role: "alert", children: u }),
    /* @__PURE__ */ e.jsxs(c.DialogFooter, { children: [
      /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", onClick: s, children: n("Cancel") }),
      /* @__PURE__ */ e.jsx(c.Button, { disabled: d || !r.includes("@") || i.version < 1, onClick: () => {
        f();
      }, children: n("Send test") })
    ] })
  ] }) });
}
const ma = {
  primary: "#3390ec",
  headerBackground: "#ffffff",
  headerText: "#000000",
  chatBackground: "#dbe6ee",
  botBubbleBackground: "#ffffff",
  textColor: "#000000",
  userBubbleBackground: "#e1fec6",
  userTextColor: "#000000"
}, Mt = () => [
  { id: "sky", label: n("Sky"), theme: "light", wallpaper: "doodle", colors: { ...ma, primary: "#2271b1" } },
  { id: "meadow", label: n("Meadow"), theme: "light", wallpaper: "doodle", colors: { primary: "#008069", headerBackground: "#008069", headerText: "#ffffff", chatBackground: "#efe7de", botBubbleBackground: "#ffffff", textColor: "#111b21", userBubbleBackground: "#d9fdd3", userTextColor: "#111b21" } },
  { id: "lavender", label: n("Lavender"), theme: "light", wallpaper: "gradient", colors: { primary: "#6a46ff", headerBackground: "#ffffff", headerText: "#1e1b3a", chatBackground: "#ece8ff", botBubbleBackground: "#ffffff", textColor: "#1e1b3a", userBubbleBackground: "#6a46ff", userTextColor: "#ffffff" } },
  { id: "sunset", label: n("Sunset"), theme: "light", wallpaper: "dots", colors: { primary: "#c2410c", headerBackground: "#fff4ec", headerText: "#3a1d0e", chatBackground: "#fde6d5", botBubbleBackground: "#ffffff", textColor: "#3a1d0e", userBubbleBackground: "#c2410c", userTextColor: "#ffffff" } },
  { id: "graphite", label: n("Graphite"), theme: "light", wallpaper: "none", colors: { primary: "#18181b", headerBackground: "#ffffff", headerText: "#18181b", chatBackground: "#f4f4f5", botBubbleBackground: "#ffffff", textColor: "#18181b", userBubbleBackground: "#18181b", userTextColor: "#ffffff" } },
  { id: "night", label: n("Night"), theme: "dark", wallpaper: "doodle", colors: { primary: "#5eb5f7", headerBackground: "#17212b", headerText: "#f5f5f5", chatBackground: "#0e1621", botBubbleBackground: "#182533", textColor: "#f5f5f5", userBubbleBackground: "#2b5278", userTextColor: "#ffffff" } }
];
function ga(t, i) {
  return { ...t, ...i.colors, style: "messaging", theme: i.theme, wallpaper: i.wallpaper };
}
function pa({ form: t, onChange: i }) {
  const a = t.settings.appearance ?? {}, s = Mt().find((r) => a.style === "messaging" && Object.entries(r.colors).every(([l, d]) => a[l] === d));
  return /* @__PURE__ */ e.jsxs(c.Card, { children: [
    /* @__PURE__ */ e.jsxs(c.CardHeader, { children: [
      /* @__PURE__ */ e.jsx(c.CardTitle, { children: n("Palettes") }),
      /* @__PURE__ */ e.jsx(c.CardDescription, { children: n("A ready-made Messaging look. You can still change any colour below.") })
    ] }),
    /* @__PURE__ */ e.jsx(c.CardContent, { className: "cf:grid cf:grid-cols-2 cf:gap-3 cf:sm:grid-cols-3", children: Mt().map((r) => /* @__PURE__ */ e.jsxs(
      "button",
      {
        type: "button",
        "aria-pressed": s?.id === r.id,
        onClick: () => i({ ...t, settings: { ...t.settings, appearance: ga(a, r) } }),
        className: "cf:flex cf:flex-col cf:gap-2 cf:rounded-lg cf:border cf:p-3 cf:text-left cf:hover:bg-accent cf:disabled:pointer-events-none cf:disabled:opacity-50 cf:aria-pressed:border-primary cf:aria-pressed:ring-1 cf:aria-pressed:ring-primary",
        children: [
          /* @__PURE__ */ e.jsxs("span", { className: "cf:flex cf:h-10 cf:overflow-hidden cf:rounded-md cf:border", "aria-hidden": "true", children: [
            /* @__PURE__ */ e.jsx("span", { className: "cf:flex-1", style: { background: r.colors.headerBackground } }),
            /* @__PURE__ */ e.jsx("span", { className: "cf:flex-1", style: { background: r.colors.chatBackground } }),
            /* @__PURE__ */ e.jsx("span", { className: "cf:flex-1", style: { background: r.colors.userBubbleBackground } }),
            /* @__PURE__ */ e.jsx("span", { className: "cf:flex-1", style: { background: r.colors.primary } })
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "cf:flex cf:items-center cf:justify-between cf:text-sm cf:font-medium", children: [
            r.label,
            s?.id === r.id && /* @__PURE__ */ e.jsx(Zn, { className: "cf:size-4", "aria-hidden": "true" })
          ] })
        ]
      },
      r.id
    )) })
  ] });
}
function Pt({ form: t, group: i, defaults: a, languages: s, locale: r, timezone: l, onChange: d }) {
  const { problems: h } = B.useContext(ee);
  return sa(i, a, s, r, l).map(({ heading: u, settings: o }) => /* @__PURE__ */ e.jsx(
    c.CollapsibleCard,
    {
      title: u,
      titleClassName: "cf:text-base",
      storageKey: `chatflow:${o[0].path}`,
      defaultOpen: i === "general" || i === "design",
      hasErrors: h.some(({ path: f }) => o.some((p) => f === p.path || f.startsWith(`${p.path}.`))),
      contentClassName: "cf:grid cf:grid-cols-1 cf:gap-4 cf:sm:grid-cols-2",
      children: /* @__PURE__ */ e.jsx(q, { children: o.filter((f) => f.when?.(t) ?? !0).map((f) => /* @__PURE__ */ e.jsx(ke, { target: t, setting: f, onChange: d }, f.path)) })
    },
    u
  ));
}
var ce = {}, De, Lt;
function ba() {
  return Lt || (Lt = 1, De = function() {
    return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
  }), De;
}
var Fe = {}, J = {}, Rt;
function te() {
  if (Rt) return J;
  Rt = 1;
  let t;
  const i = [
    0,
    // Not used
    26,
    44,
    70,
    100,
    134,
    172,
    196,
    242,
    292,
    346,
    404,
    466,
    532,
    581,
    655,
    733,
    815,
    901,
    991,
    1085,
    1156,
    1258,
    1364,
    1474,
    1588,
    1706,
    1828,
    1921,
    2051,
    2185,
    2323,
    2465,
    2611,
    2761,
    2876,
    3034,
    3196,
    3362,
    3532,
    3706
  ];
  return J.getSymbolSize = function(s) {
    if (!s) throw new Error('"version" cannot be null or undefined');
    if (s < 1 || s > 40) throw new Error('"version" should be in range from 1 to 40');
    return s * 4 + 17;
  }, J.getSymbolTotalCodewords = function(s) {
    return i[s];
  }, J.getBCHDigit = function(a) {
    let s = 0;
    for (; a !== 0; )
      s++, a >>>= 1;
    return s;
  }, J.setToSJISFunction = function(s) {
    if (typeof s != "function")
      throw new Error('"toSJISFunc" is not a valid function.');
    t = s;
  }, J.isKanjiModeEnabled = function() {
    return typeof t < "u";
  }, J.toSJIS = function(s) {
    return t(s);
  }, J;
}
var qe = {}, Dt;
function kt() {
  return Dt || (Dt = 1, (function(t) {
    t.L = { bit: 1 }, t.M = { bit: 0 }, t.Q = { bit: 3 }, t.H = { bit: 2 };
    function i(a) {
      if (typeof a != "string")
        throw new Error("Param is not a string");
      switch (a.toLowerCase()) {
        case "l":
        case "low":
          return t.L;
        case "m":
        case "medium":
          return t.M;
        case "q":
        case "quartile":
          return t.Q;
        case "h":
        case "high":
          return t.H;
        default:
          throw new Error("Unknown EC Level: " + a);
      }
    }
    t.isValid = function(s) {
      return s && typeof s.bit < "u" && s.bit >= 0 && s.bit < 4;
    }, t.from = function(s, r) {
      if (t.isValid(s))
        return s;
      try {
        return i(s);
      } catch {
        return r;
      }
    };
  })(qe)), qe;
}
var Ue, Ft;
function xa() {
  if (Ft) return Ue;
  Ft = 1;
  function t() {
    this.buffer = [], this.length = 0;
  }
  return t.prototype = {
    get: function(i) {
      const a = Math.floor(i / 8);
      return (this.buffer[a] >>> 7 - i % 8 & 1) === 1;
    },
    put: function(i, a) {
      for (let s = 0; s < a; s++)
        this.putBit((i >>> a - s - 1 & 1) === 1);
    },
    getLengthInBits: function() {
      return this.length;
    },
    putBit: function(i) {
      const a = Math.floor(this.length / 8);
      this.buffer.length <= a && this.buffer.push(0), i && (this.buffer[a] |= 128 >>> this.length % 8), this.length++;
    }
  }, Ue = t, Ue;
}
var Oe, qt;
function va() {
  if (qt) return Oe;
  qt = 1;
  function t(i) {
    if (!i || i < 1)
      throw new Error("BitMatrix size must be defined and greater than 0");
    this.size = i, this.data = new Uint8Array(i * i), this.reservedBit = new Uint8Array(i * i);
  }
  return t.prototype.set = function(i, a, s, r) {
    const l = i * this.size + a;
    this.data[l] = s, r && (this.reservedBit[l] = !0);
  }, t.prototype.get = function(i, a) {
    return this.data[i * this.size + a];
  }, t.prototype.xor = function(i, a, s) {
    this.data[i * this.size + a] ^= s;
  }, t.prototype.isReserved = function(i, a) {
    return this.reservedBit[i * this.size + a];
  }, Oe = t, Oe;
}
var Ve = {}, Ut;
function ya() {
  return Ut || (Ut = 1, (function(t) {
    const i = te().getSymbolSize;
    t.getRowColCoords = function(s) {
      if (s === 1) return [];
      const r = Math.floor(s / 7) + 2, l = i(s), d = l === 145 ? 26 : Math.ceil((l - 13) / (2 * r - 2)) * 2, h = [l - 7];
      for (let u = 1; u < r - 1; u++)
        h[u] = h[u - 1] - d;
      return h.push(6), h.reverse();
    }, t.getPositions = function(s) {
      const r = [], l = t.getRowColCoords(s), d = l.length;
      for (let h = 0; h < d; h++)
        for (let u = 0; u < d; u++)
          h === 0 && u === 0 || // top-left
          h === 0 && u === d - 1 || // bottom-left
          h === d - 1 && u === 0 || r.push([l[h], l[u]]);
      return r;
    };
  })(Ve)), Ve;
}
var ze = {}, Ot;
function wa() {
  if (Ot) return ze;
  Ot = 1;
  const t = te().getSymbolSize, i = 7;
  return ze.getPositions = function(s) {
    const r = t(s);
    return [
      // top-left
      [0, 0],
      // top-right
      [r - i, 0],
      // bottom-left
      [0, r - i]
    ];
  }, ze;
}
var He = {}, Vt;
function ja() {
  return Vt || (Vt = 1, (function(t) {
    t.Patterns = {
      PATTERN000: 0,
      PATTERN001: 1,
      PATTERN010: 2,
      PATTERN011: 3,
      PATTERN100: 4,
      PATTERN101: 5,
      PATTERN110: 6,
      PATTERN111: 7
    };
    const i = {
      N1: 3,
      N2: 3,
      N3: 40,
      N4: 10
    };
    t.isValid = function(r) {
      return r != null && r !== "" && !isNaN(r) && r >= 0 && r <= 7;
    }, t.from = function(r) {
      return t.isValid(r) ? parseInt(r, 10) : void 0;
    }, t.getPenaltyN1 = function(r) {
      const l = r.size;
      let d = 0, h = 0, u = 0, o = null, f = null;
      for (let p = 0; p < l; p++) {
        h = u = 0, o = f = null;
        for (let m = 0; m < l; m++) {
          let b = r.get(p, m);
          b === o ? h++ : (h >= 5 && (d += i.N1 + (h - 5)), o = b, h = 1), b = r.get(m, p), b === f ? u++ : (u >= 5 && (d += i.N1 + (u - 5)), f = b, u = 1);
        }
        h >= 5 && (d += i.N1 + (h - 5)), u >= 5 && (d += i.N1 + (u - 5));
      }
      return d;
    }, t.getPenaltyN2 = function(r) {
      const l = r.size;
      let d = 0;
      for (let h = 0; h < l - 1; h++)
        for (let u = 0; u < l - 1; u++) {
          const o = r.get(h, u) + r.get(h, u + 1) + r.get(h + 1, u) + r.get(h + 1, u + 1);
          (o === 4 || o === 0) && d++;
        }
      return d * i.N2;
    }, t.getPenaltyN3 = function(r) {
      const l = r.size;
      let d = 0, h = 0, u = 0;
      for (let o = 0; o < l; o++) {
        h = u = 0;
        for (let f = 0; f < l; f++)
          h = h << 1 & 2047 | r.get(o, f), f >= 10 && (h === 1488 || h === 93) && d++, u = u << 1 & 2047 | r.get(f, o), f >= 10 && (u === 1488 || u === 93) && d++;
      }
      return d * i.N3;
    }, t.getPenaltyN4 = function(r) {
      let l = 0;
      const d = r.data.length;
      for (let u = 0; u < d; u++) l += r.data[u];
      return Math.abs(Math.ceil(l * 100 / d / 5) - 10) * i.N4;
    };
    function a(s, r, l) {
      switch (s) {
        case t.Patterns.PATTERN000:
          return (r + l) % 2 === 0;
        case t.Patterns.PATTERN001:
          return r % 2 === 0;
        case t.Patterns.PATTERN010:
          return l % 3 === 0;
        case t.Patterns.PATTERN011:
          return (r + l) % 3 === 0;
        case t.Patterns.PATTERN100:
          return (Math.floor(r / 2) + Math.floor(l / 3)) % 2 === 0;
        case t.Patterns.PATTERN101:
          return r * l % 2 + r * l % 3 === 0;
        case t.Patterns.PATTERN110:
          return (r * l % 2 + r * l % 3) % 2 === 0;
        case t.Patterns.PATTERN111:
          return (r * l % 3 + (r + l) % 2) % 2 === 0;
        default:
          throw new Error("bad maskPattern:" + s);
      }
    }
    t.applyMask = function(r, l) {
      const d = l.size;
      for (let h = 0; h < d; h++)
        for (let u = 0; u < d; u++)
          l.isReserved(u, h) || l.xor(u, h, a(r, u, h));
    }, t.getBestMask = function(r, l) {
      const d = Object.keys(t.Patterns).length;
      let h = 0, u = 1 / 0;
      for (let o = 0; o < d; o++) {
        l(o), t.applyMask(o, r);
        const f = t.getPenaltyN1(r) + t.getPenaltyN2(r) + t.getPenaltyN3(r) + t.getPenaltyN4(r);
        t.applyMask(o, r), f < u && (u = f, h = o);
      }
      return h;
    };
  })(He)), He;
}
var ve = {}, zt;
function An() {
  if (zt) return ve;
  zt = 1;
  const t = kt(), i = [
    // L  M  Q  H
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    2,
    2,
    1,
    2,
    2,
    4,
    1,
    2,
    4,
    4,
    2,
    4,
    4,
    4,
    2,
    4,
    6,
    5,
    2,
    4,
    6,
    6,
    2,
    5,
    8,
    8,
    4,
    5,
    8,
    8,
    4,
    5,
    8,
    11,
    4,
    8,
    10,
    11,
    4,
    9,
    12,
    16,
    4,
    9,
    16,
    16,
    6,
    10,
    12,
    18,
    6,
    10,
    17,
    16,
    6,
    11,
    16,
    19,
    6,
    13,
    18,
    21,
    7,
    14,
    21,
    25,
    8,
    16,
    20,
    25,
    8,
    17,
    23,
    25,
    9,
    17,
    23,
    34,
    9,
    18,
    25,
    30,
    10,
    20,
    27,
    32,
    12,
    21,
    29,
    35,
    12,
    23,
    34,
    37,
    12,
    25,
    34,
    40,
    13,
    26,
    35,
    42,
    14,
    28,
    38,
    45,
    15,
    29,
    40,
    48,
    16,
    31,
    43,
    51,
    17,
    33,
    45,
    54,
    18,
    35,
    48,
    57,
    19,
    37,
    51,
    60,
    19,
    38,
    53,
    63,
    20,
    40,
    56,
    66,
    21,
    43,
    59,
    70,
    22,
    45,
    62,
    74,
    24,
    47,
    65,
    77,
    25,
    49,
    68,
    81
  ], a = [
    // L  M  Q  H
    7,
    10,
    13,
    17,
    10,
    16,
    22,
    28,
    15,
    26,
    36,
    44,
    20,
    36,
    52,
    64,
    26,
    48,
    72,
    88,
    36,
    64,
    96,
    112,
    40,
    72,
    108,
    130,
    48,
    88,
    132,
    156,
    60,
    110,
    160,
    192,
    72,
    130,
    192,
    224,
    80,
    150,
    224,
    264,
    96,
    176,
    260,
    308,
    104,
    198,
    288,
    352,
    120,
    216,
    320,
    384,
    132,
    240,
    360,
    432,
    144,
    280,
    408,
    480,
    168,
    308,
    448,
    532,
    180,
    338,
    504,
    588,
    196,
    364,
    546,
    650,
    224,
    416,
    600,
    700,
    224,
    442,
    644,
    750,
    252,
    476,
    690,
    816,
    270,
    504,
    750,
    900,
    300,
    560,
    810,
    960,
    312,
    588,
    870,
    1050,
    336,
    644,
    952,
    1110,
    360,
    700,
    1020,
    1200,
    390,
    728,
    1050,
    1260,
    420,
    784,
    1140,
    1350,
    450,
    812,
    1200,
    1440,
    480,
    868,
    1290,
    1530,
    510,
    924,
    1350,
    1620,
    540,
    980,
    1440,
    1710,
    570,
    1036,
    1530,
    1800,
    570,
    1064,
    1590,
    1890,
    600,
    1120,
    1680,
    1980,
    630,
    1204,
    1770,
    2100,
    660,
    1260,
    1860,
    2220,
    720,
    1316,
    1950,
    2310,
    750,
    1372,
    2040,
    2430
  ];
  return ve.getBlocksCount = function(r, l) {
    switch (l) {
      case t.L:
        return i[(r - 1) * 4 + 0];
      case t.M:
        return i[(r - 1) * 4 + 1];
      case t.Q:
        return i[(r - 1) * 4 + 2];
      case t.H:
        return i[(r - 1) * 4 + 3];
      default:
        return;
    }
  }, ve.getTotalCodewordsCount = function(r, l) {
    switch (l) {
      case t.L:
        return a[(r - 1) * 4 + 0];
      case t.M:
        return a[(r - 1) * 4 + 1];
      case t.Q:
        return a[(r - 1) * 4 + 2];
      case t.H:
        return a[(r - 1) * 4 + 3];
      default:
        return;
    }
  }, ve;
}
var Ke = {}, he = {}, Ht;
function ka() {
  if (Ht) return he;
  Ht = 1;
  const t = new Uint8Array(512), i = new Uint8Array(256);
  return (function() {
    let s = 1;
    for (let r = 0; r < 255; r++)
      t[r] = s, i[s] = r, s <<= 1, s & 256 && (s ^= 285);
    for (let r = 255; r < 512; r++)
      t[r] = t[r - 255];
  })(), he.log = function(s) {
    if (s < 1) throw new Error("log(" + s + ")");
    return i[s];
  }, he.exp = function(s) {
    return t[s];
  }, he.mul = function(s, r) {
    return s === 0 || r === 0 ? 0 : t[i[s] + i[r]];
  }, he;
}
var Kt;
function Ca() {
  return Kt || (Kt = 1, (function(t) {
    const i = ka();
    t.mul = function(s, r) {
      const l = new Uint8Array(s.length + r.length - 1);
      for (let d = 0; d < s.length; d++)
        for (let h = 0; h < r.length; h++)
          l[d + h] ^= i.mul(s[d], r[h]);
      return l;
    }, t.mod = function(s, r) {
      let l = new Uint8Array(s);
      for (; l.length - r.length >= 0; ) {
        const d = l[0];
        for (let u = 0; u < r.length; u++)
          l[u] ^= i.mul(r[u], d);
        let h = 0;
        for (; h < l.length && l[h] === 0; ) h++;
        l = l.slice(h);
      }
      return l;
    }, t.generateECPolynomial = function(s) {
      let r = new Uint8Array([1]);
      for (let l = 0; l < s; l++)
        r = t.mul(r, new Uint8Array([1, i.exp(l)]));
      return r;
    };
  })(Ke)), Ke;
}
var We, Wt;
function Sa() {
  if (Wt) return We;
  Wt = 1;
  const t = Ca();
  function i(a) {
    this.genPoly = void 0, this.degree = a, this.degree && this.initialize(this.degree);
  }
  return i.prototype.initialize = function(s) {
    this.degree = s, this.genPoly = t.generateECPolynomial(this.degree);
  }, i.prototype.encode = function(s) {
    if (!this.genPoly)
      throw new Error("Encoder not initialized");
    const r = new Uint8Array(s.length + this.degree);
    r.set(s);
    const l = t.mod(r, this.genPoly), d = this.degree - l.length;
    if (d > 0) {
      const h = new Uint8Array(this.degree);
      return h.set(l, d), h;
    }
    return l;
  }, We = i, We;
}
var Ye = {}, Je = {}, Ge = {}, Yt;
function _n() {
  return Yt || (Yt = 1, Ge.isValid = function(i) {
    return !isNaN(i) && i >= 1 && i <= 40;
  }), Ge;
}
var V = {}, Jt;
function $n() {
  if (Jt) return V;
  Jt = 1;
  const t = "[0-9]+", i = "[A-Z $%*+\\-./:]+";
  let a = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
  a = a.replace(/u/g, "\\u");
  const s = "(?:(?![A-Z0-9 $%*+\\-./:]|" + a + `)(?:.|[\r
]))+`;
  V.KANJI = new RegExp(a, "g"), V.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g"), V.BYTE = new RegExp(s, "g"), V.NUMERIC = new RegExp(t, "g"), V.ALPHANUMERIC = new RegExp(i, "g");
  const r = new RegExp("^" + a + "$"), l = new RegExp("^" + t + "$"), d = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
  return V.testKanji = function(u) {
    return r.test(u);
  }, V.testNumeric = function(u) {
    return l.test(u);
  }, V.testAlphanumeric = function(u) {
    return d.test(u);
  }, V;
}
var Gt;
function ne() {
  return Gt || (Gt = 1, (function(t) {
    const i = _n(), a = $n();
    t.NUMERIC = {
      id: "Numeric",
      bit: 1,
      ccBits: [10, 12, 14]
    }, t.ALPHANUMERIC = {
      id: "Alphanumeric",
      bit: 2,
      ccBits: [9, 11, 13]
    }, t.BYTE = {
      id: "Byte",
      bit: 4,
      ccBits: [8, 16, 16]
    }, t.KANJI = {
      id: "Kanji",
      bit: 8,
      ccBits: [8, 10, 12]
    }, t.MIXED = {
      bit: -1
    }, t.getCharCountIndicator = function(l, d) {
      if (!l.ccBits) throw new Error("Invalid mode: " + l);
      if (!i.isValid(d))
        throw new Error("Invalid version: " + d);
      return d >= 1 && d < 10 ? l.ccBits[0] : d < 27 ? l.ccBits[1] : l.ccBits[2];
    }, t.getBestModeForData = function(l) {
      return a.testNumeric(l) ? t.NUMERIC : a.testAlphanumeric(l) ? t.ALPHANUMERIC : a.testKanji(l) ? t.KANJI : t.BYTE;
    }, t.toString = function(l) {
      if (l && l.id) return l.id;
      throw new Error("Invalid mode");
    }, t.isValid = function(l) {
      return l && l.bit && l.ccBits;
    };
    function s(r) {
      if (typeof r != "string")
        throw new Error("Param is not a string");
      switch (r.toLowerCase()) {
        case "numeric":
          return t.NUMERIC;
        case "alphanumeric":
          return t.ALPHANUMERIC;
        case "kanji":
          return t.KANJI;
        case "byte":
          return t.BYTE;
        default:
          throw new Error("Unknown mode: " + r);
      }
    }
    t.from = function(l, d) {
      if (t.isValid(l))
        return l;
      try {
        return s(l);
      } catch {
        return d;
      }
    };
  })(Je)), Je;
}
var Qt;
function Na() {
  return Qt || (Qt = 1, (function(t) {
    const i = te(), a = An(), s = kt(), r = ne(), l = _n(), d = 7973, h = i.getBCHDigit(d);
    function u(m, b, v) {
      for (let k = 1; k <= 40; k++)
        if (b <= t.getCapacity(k, v, m))
          return k;
    }
    function o(m, b) {
      return r.getCharCountIndicator(m, b) + 4;
    }
    function f(m, b) {
      let v = 0;
      return m.forEach(function(k) {
        const j = o(k.mode, b);
        v += j + k.getBitsLength();
      }), v;
    }
    function p(m, b) {
      for (let v = 1; v <= 40; v++)
        if (f(m, v) <= t.getCapacity(v, b, r.MIXED))
          return v;
    }
    t.from = function(b, v) {
      return l.isValid(b) ? parseInt(b, 10) : v;
    }, t.getCapacity = function(b, v, k) {
      if (!l.isValid(b))
        throw new Error("Invalid QR Code version");
      typeof k > "u" && (k = r.BYTE);
      const j = i.getSymbolTotalCodewords(b), g = a.getTotalCodewordsCount(b, v), x = (j - g) * 8;
      if (k === r.MIXED) return x;
      const w = x - o(k, b);
      switch (k) {
        case r.NUMERIC:
          return Math.floor(w / 10 * 3);
        case r.ALPHANUMERIC:
          return Math.floor(w / 11 * 2);
        case r.KANJI:
          return Math.floor(w / 13);
        case r.BYTE:
        default:
          return Math.floor(w / 8);
      }
    }, t.getBestVersionForData = function(b, v) {
      let k;
      const j = s.from(v, s.M);
      if (Array.isArray(b)) {
        if (b.length > 1)
          return p(b, j);
        if (b.length === 0)
          return 1;
        k = b[0];
      } else
        k = b;
      return u(k.mode, k.getLength(), j);
    }, t.getEncodedBits = function(b) {
      if (!l.isValid(b) || b < 7)
        throw new Error("Invalid QR Code version");
      let v = b << 12;
      for (; i.getBCHDigit(v) - h >= 0; )
        v ^= d << i.getBCHDigit(v) - h;
      return b << 12 | v;
    };
  })(Ye)), Ye;
}
var Qe = {}, Xt;
function Ta() {
  if (Xt) return Qe;
  Xt = 1;
  const t = te(), i = 1335, a = 21522, s = t.getBCHDigit(i);
  return Qe.getEncodedBits = function(l, d) {
    const h = l.bit << 3 | d;
    let u = h << 10;
    for (; t.getBCHDigit(u) - s >= 0; )
      u ^= i << t.getBCHDigit(u) - s;
    return (h << 10 | u) ^ a;
  }, Qe;
}
var Xe = {}, Ze, Zt;
function Ea() {
  if (Zt) return Ze;
  Zt = 1;
  const t = ne();
  function i(a) {
    this.mode = t.NUMERIC, this.data = a.toString();
  }
  return i.getBitsLength = function(s) {
    return 10 * Math.floor(s / 3) + (s % 3 ? s % 3 * 3 + 1 : 0);
  }, i.prototype.getLength = function() {
    return this.data.length;
  }, i.prototype.getBitsLength = function() {
    return i.getBitsLength(this.data.length);
  }, i.prototype.write = function(s) {
    let r, l, d;
    for (r = 0; r + 3 <= this.data.length; r += 3)
      l = this.data.substr(r, 3), d = parseInt(l, 10), s.put(d, 10);
    const h = this.data.length - r;
    h > 0 && (l = this.data.substr(r), d = parseInt(l, 10), s.put(d, h * 3 + 1));
  }, Ze = i, Ze;
}
var et, en;
function Ia() {
  if (en) return et;
  en = 1;
  const t = ne(), i = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
    "G",
    "H",
    "I",
    "J",
    "K",
    "L",
    "M",
    "N",
    "O",
    "P",
    "Q",
    "R",
    "S",
    "T",
    "U",
    "V",
    "W",
    "X",
    "Y",
    "Z",
    " ",
    "$",
    "%",
    "*",
    "+",
    "-",
    ".",
    "/",
    ":"
  ];
  function a(s) {
    this.mode = t.ALPHANUMERIC, this.data = s;
  }
  return a.getBitsLength = function(r) {
    return 11 * Math.floor(r / 2) + 6 * (r % 2);
  }, a.prototype.getLength = function() {
    return this.data.length;
  }, a.prototype.getBitsLength = function() {
    return a.getBitsLength(this.data.length);
  }, a.prototype.write = function(r) {
    let l;
    for (l = 0; l + 2 <= this.data.length; l += 2) {
      let d = i.indexOf(this.data[l]) * 45;
      d += i.indexOf(this.data[l + 1]), r.put(d, 11);
    }
    this.data.length % 2 && r.put(i.indexOf(this.data[l]), 6);
  }, et = a, et;
}
var tt, tn;
function Ba() {
  if (tn) return tt;
  tn = 1;
  const t = ne();
  function i(a) {
    this.mode = t.BYTE, typeof a == "string" ? this.data = new TextEncoder().encode(a) : this.data = new Uint8Array(a);
  }
  return i.getBitsLength = function(s) {
    return s * 8;
  }, i.prototype.getLength = function() {
    return this.data.length;
  }, i.prototype.getBitsLength = function() {
    return i.getBitsLength(this.data.length);
  }, i.prototype.write = function(a) {
    for (let s = 0, r = this.data.length; s < r; s++)
      a.put(this.data[s], 8);
  }, tt = i, tt;
}
var nt, nn;
function Aa() {
  if (nn) return nt;
  nn = 1;
  const t = ne(), i = te();
  function a(s) {
    this.mode = t.KANJI, this.data = s;
  }
  return a.getBitsLength = function(r) {
    return r * 13;
  }, a.prototype.getLength = function() {
    return this.data.length;
  }, a.prototype.getBitsLength = function() {
    return a.getBitsLength(this.data.length);
  }, a.prototype.write = function(s) {
    let r;
    for (r = 0; r < this.data.length; r++) {
      let l = i.toSJIS(this.data[r]);
      if (l >= 33088 && l <= 40956)
        l -= 33088;
      else if (l >= 57408 && l <= 60351)
        l -= 49472;
      else
        throw new Error(
          "Invalid SJIS character: " + this.data[r] + `
Make sure your charset is UTF-8`
        );
      l = (l >>> 8 & 255) * 192 + (l & 255), s.put(l, 13);
    }
  }, nt = a, nt;
}
var st = { exports: {} }, sn;
function _a() {
  return sn || (sn = 1, (function(t) {
    var i = {
      single_source_shortest_paths: function(a, s, r) {
        var l = {}, d = {};
        d[s] = 0;
        var h = i.PriorityQueue.make();
        h.push(s, 0);
        for (var u, o, f, p, m, b, v, k, j; !h.empty(); ) {
          u = h.pop(), o = u.value, p = u.cost, m = a[o] || {};
          for (f in m)
            m.hasOwnProperty(f) && (b = m[f], v = p + b, k = d[f], j = typeof d[f] > "u", (j || k > v) && (d[f] = v, h.push(f, v), l[f] = o));
        }
        if (typeof r < "u" && typeof d[r] > "u") {
          var g = ["Could not find a path from ", s, " to ", r, "."].join("");
          throw new Error(g);
        }
        return l;
      },
      extract_shortest_path_from_predecessor_list: function(a, s) {
        for (var r = [], l = s; l; )
          r.push(l), a[l], l = a[l];
        return r.reverse(), r;
      },
      find_path: function(a, s, r) {
        var l = i.single_source_shortest_paths(a, s, r);
        return i.extract_shortest_path_from_predecessor_list(
          l,
          r
        );
      },
      /**
       * A very naive priority queue implementation.
       */
      PriorityQueue: {
        make: function(a) {
          var s = i.PriorityQueue, r = {}, l;
          a = a || {};
          for (l in s)
            s.hasOwnProperty(l) && (r[l] = s[l]);
          return r.queue = [], r.sorter = a.sorter || s.default_sorter, r;
        },
        default_sorter: function(a, s) {
          return a.cost - s.cost;
        },
        /**
         * Add a new item to the queue and ensure the highest priority element
         * is at the front of the queue.
         */
        push: function(a, s) {
          var r = { value: a, cost: s };
          this.queue.push(r), this.queue.sort(this.sorter);
        },
        /**
         * Return the highest priority element in the queue.
         */
        pop: function() {
          return this.queue.shift();
        },
        empty: function() {
          return this.queue.length === 0;
        }
      }
    };
    t.exports = i;
  })(st)), st.exports;
}
var an;
function $a() {
  return an || (an = 1, (function(t) {
    const i = ne(), a = Ea(), s = Ia(), r = Ba(), l = Aa(), d = $n(), h = te(), u = _a();
    function o(g) {
      return unescape(encodeURIComponent(g)).length;
    }
    function f(g, x, w) {
      const T = [];
      let $;
      for (; ($ = g.exec(w)) !== null; )
        T.push({
          data: $[0],
          index: $.index,
          mode: x,
          length: $[0].length
        });
      return T;
    }
    function p(g) {
      const x = f(d.NUMERIC, i.NUMERIC, g), w = f(d.ALPHANUMERIC, i.ALPHANUMERIC, g);
      let T, $;
      return h.isKanjiModeEnabled() ? (T = f(d.BYTE, i.BYTE, g), $ = f(d.KANJI, i.KANJI, g)) : (T = f(d.BYTE_KANJI, i.BYTE, g), $ = []), x.concat(w, T, $).sort(function(y, E) {
        return y.index - E.index;
      }).map(function(y) {
        return {
          data: y.data,
          mode: y.mode,
          length: y.length
        };
      });
    }
    function m(g, x) {
      switch (x) {
        case i.NUMERIC:
          return a.getBitsLength(g);
        case i.ALPHANUMERIC:
          return s.getBitsLength(g);
        case i.KANJI:
          return l.getBitsLength(g);
        case i.BYTE:
          return r.getBitsLength(g);
      }
    }
    function b(g) {
      return g.reduce(function(x, w) {
        const T = x.length - 1 >= 0 ? x[x.length - 1] : null;
        return T && T.mode === w.mode ? (x[x.length - 1].data += w.data, x) : (x.push(w), x);
      }, []);
    }
    function v(g) {
      const x = [];
      for (let w = 0; w < g.length; w++) {
        const T = g[w];
        switch (T.mode) {
          case i.NUMERIC:
            x.push([
              T,
              { data: T.data, mode: i.ALPHANUMERIC, length: T.length },
              { data: T.data, mode: i.BYTE, length: T.length }
            ]);
            break;
          case i.ALPHANUMERIC:
            x.push([
              T,
              { data: T.data, mode: i.BYTE, length: T.length }
            ]);
            break;
          case i.KANJI:
            x.push([
              T,
              { data: T.data, mode: i.BYTE, length: o(T.data) }
            ]);
            break;
          case i.BYTE:
            x.push([
              { data: T.data, mode: i.BYTE, length: o(T.data) }
            ]);
        }
      }
      return x;
    }
    function k(g, x) {
      const w = {}, T = { start: {} };
      let $ = ["start"];
      for (let C = 0; C < g.length; C++) {
        const y = g[C], E = [];
        for (let I = 0; I < y.length; I++) {
          const A = y[I], N = "" + C + I;
          E.push(N), w[N] = { node: A, lastCount: 0 }, T[N] = {};
          for (let _ = 0; _ < $.length; _++) {
            const M = $[_];
            w[M] && w[M].node.mode === A.mode ? (T[M][N] = m(w[M].lastCount + A.length, A.mode) - m(w[M].lastCount, A.mode), w[M].lastCount += A.length) : (w[M] && (w[M].lastCount = A.length), T[M][N] = m(A.length, A.mode) + 4 + i.getCharCountIndicator(A.mode, x));
          }
        }
        $ = E;
      }
      for (let C = 0; C < $.length; C++)
        T[$[C]].end = 0;
      return { map: T, table: w };
    }
    function j(g, x) {
      let w;
      const T = i.getBestModeForData(g);
      if (w = i.from(x, T), w !== i.BYTE && w.bit < T.bit)
        throw new Error('"' + g + '" cannot be encoded with mode ' + i.toString(w) + `.
 Suggested mode is: ` + i.toString(T));
      switch (w === i.KANJI && !h.isKanjiModeEnabled() && (w = i.BYTE), w) {
        case i.NUMERIC:
          return new a(g);
        case i.ALPHANUMERIC:
          return new s(g);
        case i.KANJI:
          return new l(g);
        case i.BYTE:
          return new r(g);
      }
    }
    t.fromArray = function(x) {
      return x.reduce(function(w, T) {
        return typeof T == "string" ? w.push(j(T, null)) : T.data && w.push(j(T.data, T.mode)), w;
      }, []);
    }, t.fromString = function(x, w) {
      const T = p(x, h.isKanjiModeEnabled()), $ = v(T), C = k($, w), y = u.find_path(C.map, "start", "end"), E = [];
      for (let I = 1; I < y.length - 1; I++)
        E.push(C.table[y[I]].node);
      return t.fromArray(b(E));
    }, t.rawSplit = function(x) {
      return t.fromArray(
        p(x, h.isKanjiModeEnabled())
      );
    };
  })(Xe)), Xe;
}
var rn;
function Ma() {
  if (rn) return Fe;
  rn = 1;
  const t = te(), i = kt(), a = xa(), s = va(), r = ya(), l = wa(), d = ja(), h = An(), u = Sa(), o = Na(), f = Ta(), p = ne(), m = $a();
  function b(C, y) {
    const E = C.size, I = l.getPositions(y);
    for (let A = 0; A < I.length; A++) {
      const N = I[A][0], _ = I[A][1];
      for (let M = -1; M <= 7; M++)
        if (!(N + M <= -1 || E <= N + M))
          for (let L = -1; L <= 7; L++)
            _ + L <= -1 || E <= _ + L || (M >= 0 && M <= 6 && (L === 0 || L === 6) || L >= 0 && L <= 6 && (M === 0 || M === 6) || M >= 2 && M <= 4 && L >= 2 && L <= 4 ? C.set(N + M, _ + L, !0, !0) : C.set(N + M, _ + L, !1, !0));
    }
  }
  function v(C) {
    const y = C.size;
    for (let E = 8; E < y - 8; E++) {
      const I = E % 2 === 0;
      C.set(E, 6, I, !0), C.set(6, E, I, !0);
    }
  }
  function k(C, y) {
    const E = r.getPositions(y);
    for (let I = 0; I < E.length; I++) {
      const A = E[I][0], N = E[I][1];
      for (let _ = -2; _ <= 2; _++)
        for (let M = -2; M <= 2; M++)
          _ === -2 || _ === 2 || M === -2 || M === 2 || _ === 0 && M === 0 ? C.set(A + _, N + M, !0, !0) : C.set(A + _, N + M, !1, !0);
    }
  }
  function j(C, y) {
    const E = C.size, I = o.getEncodedBits(y);
    let A, N, _;
    for (let M = 0; M < 18; M++)
      A = Math.floor(M / 3), N = M % 3 + E - 8 - 3, _ = (I >> M & 1) === 1, C.set(A, N, _, !0), C.set(N, A, _, !0);
  }
  function g(C, y, E) {
    const I = C.size, A = f.getEncodedBits(y, E);
    let N, _;
    for (N = 0; N < 15; N++)
      _ = (A >> N & 1) === 1, N < 6 ? C.set(N, 8, _, !0) : N < 8 ? C.set(N + 1, 8, _, !0) : C.set(I - 15 + N, 8, _, !0), N < 8 ? C.set(8, I - N - 1, _, !0) : N < 9 ? C.set(8, 15 - N - 1 + 1, _, !0) : C.set(8, 15 - N - 1, _, !0);
    C.set(I - 8, 8, 1, !0);
  }
  function x(C, y) {
    const E = C.size;
    let I = -1, A = E - 1, N = 7, _ = 0;
    for (let M = E - 1; M > 0; M -= 2)
      for (M === 6 && M--; ; ) {
        for (let L = 0; L < 2; L++)
          if (!C.isReserved(A, M - L)) {
            let O = !1;
            _ < y.length && (O = (y[_] >>> N & 1) === 1), C.set(A, M - L, O), N--, N === -1 && (_++, N = 7);
          }
        if (A += I, A < 0 || E <= A) {
          A -= I, I = -I;
          break;
        }
      }
  }
  function w(C, y, E) {
    const I = new a();
    E.forEach(function(L) {
      I.put(L.mode.bit, 4), I.put(L.getLength(), p.getCharCountIndicator(L.mode, C)), L.write(I);
    });
    const A = t.getSymbolTotalCodewords(C), N = h.getTotalCodewordsCount(C, y), _ = (A - N) * 8;
    for (I.getLengthInBits() + 4 <= _ && I.put(0, 4); I.getLengthInBits() % 8 !== 0; )
      I.putBit(0);
    const M = (_ - I.getLengthInBits()) / 8;
    for (let L = 0; L < M; L++)
      I.put(L % 2 ? 17 : 236, 8);
    return T(I, C, y);
  }
  function T(C, y, E) {
    const I = t.getSymbolTotalCodewords(y), A = h.getTotalCodewordsCount(y, E), N = I - A, _ = h.getBlocksCount(y, E), M = I % _, L = _ - M, O = Math.floor(I / _), G = Math.floor(N / _), Be = G + 1, pe = O - G, S = new u(pe);
    let R = 0;
    const F = new Array(_), se = new Array(_);
    let Ae = 0;
    const Pn = new Uint8Array(C.buffer);
    for (let ae = 0; ae < _; ae++) {
      const $e = ae < L ? G : Be;
      F[ae] = Pn.slice(R, R + $e), se[ae] = S.encode(F[ae]), R += $e, Ae = Math.max(Ae, $e);
    }
    const _e = new Uint8Array(I);
    let Ct = 0, z, H;
    for (z = 0; z < Ae; z++)
      for (H = 0; H < _; H++)
        z < F[H].length && (_e[Ct++] = F[H][z]);
    for (z = 0; z < pe; z++)
      for (H = 0; H < _; H++)
        _e[Ct++] = se[H][z];
    return _e;
  }
  function $(C, y, E, I) {
    let A;
    if (Array.isArray(C))
      A = m.fromArray(C);
    else if (typeof C == "string") {
      let O = y;
      if (!O) {
        const G = m.rawSplit(C);
        O = o.getBestVersionForData(G, E);
      }
      A = m.fromString(C, O || 40);
    } else
      throw new Error("Invalid data");
    const N = o.getBestVersionForData(A, E);
    if (!N)
      throw new Error("The amount of data is too big to be stored in a QR Code");
    if (!y)
      y = N;
    else if (y < N)
      throw new Error(
        `
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: ` + N + `.
`
      );
    const _ = w(y, E, A), M = t.getSymbolSize(y), L = new s(M);
    return b(L, y), v(L), k(L, y), g(L, E, 0), y >= 7 && j(L, y), x(L, _), isNaN(I) && (I = d.getBestMask(
      L,
      g.bind(null, L, E)
    )), d.applyMask(I, L), g(L, E, I), {
      modules: L,
      version: y,
      errorCorrectionLevel: E,
      maskPattern: I,
      segments: A
    };
  }
  return Fe.create = function(y, E) {
    if (typeof y > "u" || y === "")
      throw new Error("No input text");
    let I = i.M, A, N;
    return typeof E < "u" && (I = i.from(E.errorCorrectionLevel, i.M), A = o.from(E.version), N = d.from(E.maskPattern), E.toSJISFunc && t.setToSJISFunction(E.toSJISFunc)), $(y, A, I, N);
  }, Fe;
}
var at = {}, it = {}, ln;
function Mn() {
  return ln || (ln = 1, (function(t) {
    function i(a) {
      if (typeof a == "number" && (a = a.toString()), typeof a != "string")
        throw new Error("Color should be defined as hex string");
      let s = a.slice().replace("#", "").split("");
      if (s.length < 3 || s.length === 5 || s.length > 8)
        throw new Error("Invalid hex color: " + a);
      (s.length === 3 || s.length === 4) && (s = Array.prototype.concat.apply([], s.map(function(l) {
        return [l, l];
      }))), s.length === 6 && s.push("F", "F");
      const r = parseInt(s.join(""), 16);
      return {
        r: r >> 24 & 255,
        g: r >> 16 & 255,
        b: r >> 8 & 255,
        a: r & 255,
        hex: "#" + s.slice(0, 6).join("")
      };
    }
    t.getOptions = function(s) {
      s || (s = {}), s.color || (s.color = {});
      const r = typeof s.margin > "u" || s.margin === null || s.margin < 0 ? 4 : s.margin, l = s.width && s.width >= 21 ? s.width : void 0, d = s.scale || 4;
      return {
        width: l,
        scale: l ? 4 : d,
        margin: r,
        color: {
          dark: i(s.color.dark || "#000000ff"),
          light: i(s.color.light || "#ffffffff")
        },
        type: s.type,
        rendererOpts: s.rendererOpts || {}
      };
    }, t.getScale = function(s, r) {
      return r.width && r.width >= s + r.margin * 2 ? r.width / (s + r.margin * 2) : r.scale;
    }, t.getImageWidth = function(s, r) {
      const l = t.getScale(s, r);
      return Math.floor((s + r.margin * 2) * l);
    }, t.qrToImageData = function(s, r, l) {
      const d = r.modules.size, h = r.modules.data, u = t.getScale(d, l), o = Math.floor((d + l.margin * 2) * u), f = l.margin * u, p = [l.color.light, l.color.dark];
      for (let m = 0; m < o; m++)
        for (let b = 0; b < o; b++) {
          let v = (m * o + b) * 4, k = l.color.light;
          if (m >= f && b >= f && m < o - f && b < o - f) {
            const j = Math.floor((m - f) / u), g = Math.floor((b - f) / u);
            k = p[h[j * d + g] ? 1 : 0];
          }
          s[v++] = k.r, s[v++] = k.g, s[v++] = k.b, s[v] = k.a;
        }
    };
  })(it)), it;
}
var on;
function Pa() {
  return on || (on = 1, (function(t) {
    const i = Mn();
    function a(r, l, d) {
      r.clearRect(0, 0, l.width, l.height), l.style || (l.style = {}), l.height = d, l.width = d, l.style.height = d + "px", l.style.width = d + "px";
    }
    function s() {
      try {
        return document.createElement("canvas");
      } catch {
        throw new Error("You need to specify a canvas element");
      }
    }
    t.render = function(l, d, h) {
      let u = h, o = d;
      typeof u > "u" && (!d || !d.getContext) && (u = d, d = void 0), d || (o = s()), u = i.getOptions(u);
      const f = i.getImageWidth(l.modules.size, u), p = o.getContext("2d"), m = p.createImageData(f, f);
      return i.qrToImageData(m.data, l, u), a(p, o, f), p.putImageData(m, 0, 0), o;
    }, t.renderToDataURL = function(l, d, h) {
      let u = h;
      typeof u > "u" && (!d || !d.getContext) && (u = d, d = void 0), u || (u = {});
      const o = t.render(l, d, u), f = u.type || "image/png", p = u.rendererOpts || {};
      return o.toDataURL(f, p.quality);
    };
  })(at)), at;
}
var rt = {}, cn;
function La() {
  if (cn) return rt;
  cn = 1;
  const t = Mn();
  function i(r, l) {
    const d = r.a / 255, h = l + '="' + r.hex + '"';
    return d < 1 ? h + " " + l + '-opacity="' + d.toFixed(2).slice(1) + '"' : h;
  }
  function a(r, l, d) {
    let h = r + l;
    return typeof d < "u" && (h += " " + d), h;
  }
  function s(r, l, d) {
    let h = "", u = 0, o = !1, f = 0;
    for (let p = 0; p < r.length; p++) {
      const m = Math.floor(p % l), b = Math.floor(p / l);
      !m && !o && (o = !0), r[p] ? (f++, p > 0 && m > 0 && r[p - 1] || (h += o ? a("M", m + d, 0.5 + b + d) : a("m", u, 0), u = 0, o = !1), m + 1 < l && r[p + 1] || (h += a("h", f), f = 0)) : u++;
    }
    return h;
  }
  return rt.render = function(l, d, h) {
    const u = t.getOptions(d), o = l.modules.size, f = l.modules.data, p = o + u.margin * 2, m = u.color.light.a ? "<path " + i(u.color.light, "fill") + ' d="M0 0h' + p + "v" + p + 'H0z"/>' : "", b = "<path " + i(u.color.dark, "stroke") + ' d="' + s(f, o, u.margin) + '"/>', v = 'viewBox="0 0 ' + p + " " + p + '"', j = '<svg xmlns="http://www.w3.org/2000/svg" ' + (u.width ? 'width="' + u.width + '" height="' + u.width + '" ' : "") + v + ' shape-rendering="crispEdges">' + m + b + `</svg>
`;
    return typeof h == "function" && h(null, j), j;
  }, rt;
}
var dn;
function Ra() {
  if (dn) return ce;
  dn = 1;
  const t = ba(), i = Ma(), a = Pa(), s = La();
  function r(l, d, h, u, o) {
    const f = [].slice.call(arguments, 1), p = f.length, m = typeof f[p - 1] == "function";
    if (!m && !t())
      throw new Error("Callback required as last argument");
    if (m) {
      if (p < 2)
        throw new Error("Too few arguments provided");
      p === 2 ? (o = h, h = d, d = u = void 0) : p === 3 && (d.getContext && typeof o > "u" ? (o = u, u = void 0) : (o = u, u = h, h = d, d = void 0));
    } else {
      if (p < 1)
        throw new Error("Too few arguments provided");
      return p === 1 ? (h = d, d = u = void 0) : p === 2 && !d.getContext && (u = h, h = d, d = void 0), new Promise(function(b, v) {
        try {
          const k = i.create(h, u);
          b(l(k, d, u));
        } catch (k) {
          v(k);
        }
      });
    }
    try {
      const b = i.create(h, u);
      o(null, l(b, d, u));
    } catch (b) {
      o(b);
    }
  }
  return ce.create = i.create, ce.toCanvas = r.bind(null, a.render), ce.toDataURL = r.bind(null, a.renderToDataURL), ce.toString = r.bind(null, function(l, d, h) {
    return s.render(l, h);
  }), ce;
}
var Da = Ra();
function Fa(t) {
  const i = t.settings.display ?? {}, a = i.mode ?? "inline", s = (a === "launcher" || a === "popup") && i.launcher?.position === "left" ? ' position="left"' : "";
  return `<x-chatflow::form :id="${t.id}" mode="${a}"${s} />`;
}
function qa(t, i) {
  return !t.id || t.version < 1 || !t.slug ? null : `${(i.siteUrl ?? location.origin).replace(/\/+$/, "")}/${(i.fullpageBase ?? "chat").replace(/^\/+|\/+$/g, "")}/${encodeURIComponent(t.slug)}/`;
}
function Ua(t, i, a) {
  const s = new URL(t);
  if (!["https:", "http:"].includes(s.protocol) || s.username || s.password) throw new TypeError("Invalid share URL");
  for (const r of a.steps) {
    const l = i[r.key];
    !["hidden", "calculated", "file_upload", "consent", "statement", "summary", "media"].includes(r.type) && l && l.length <= 2e3 && s.searchParams.set(`cff_prefill[${r.key}]`, l);
  }
  return s.href;
}
const Oa = ["hidden", "calculated", "file_upload", "consent", "statement", "summary", "media", "address"];
function Va({ form: t, config: i }) {
  const a = qa(t, i), [s, r] = B.useState({}), [l, d] = B.useState(""), h = B.useMemo(() => a ? Ua(a, s, t.schema) : "", [a, s, t.schema]);
  B.useEffect(() => {
    let f = !0;
    return d(""), h && Da.toDataURL(h, { width: 240, margin: 2, errorCorrectionLevel: "M" }).then((p) => f && d(p)).catch(() => {
    }), () => {
      f = !1;
    };
  }, [h]);
  const u = async (f, p) => {
    try {
      await navigator.clipboard.writeText(f), c.toast.success(p);
    } catch {
      c.toast.error(n("Could not copy. Select the text and copy it instead."));
    }
  }, o = Fa(t);
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    /* @__PURE__ */ e.jsxs(c.Card, { children: [
      /* @__PURE__ */ e.jsxs(c.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(c.CardTitle, { children: n("Link") }),
        /* @__PURE__ */ e.jsx(c.CardDescription, { children: a ? n("The form on its own page.") : n("Publish the form to get its link and QR code.") })
      ] }),
      a && /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-wrap cf:gap-2", children: [
          /* @__PURE__ */ e.jsx(c.Input, { readOnly: !0, value: h, className: "cf:min-w-48 cf:flex-1", "aria-label": n("Form link"), onFocus: (f) => f.target.select() }),
          /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", onClick: () => {
            u(h, n("Link copied."));
          }, children: [
            /* @__PURE__ */ e.jsx(ot, {}),
            " ",
            n("Copy")
          ] }),
          /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", asChild: !0, children: /* @__PURE__ */ e.jsxs("a", { href: h, target: "_blank", rel: "noopener noreferrer", children: [
            /* @__PURE__ */ e.jsx(bn, {}),
            " ",
            n("Open")
          ] }) })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-wrap cf:items-start cf:gap-6", children: [
          l && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:items-start cf:gap-2", children: [
            /* @__PURE__ */ e.jsx("img", { src: l, width: 160, height: 160, alt: n("QR code for the form link"), className: "cf:rounded-md cf:border cf:bg-white" }),
            /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", size: "sm", asChild: !0, children: /* @__PURE__ */ e.jsxs("a", { href: l, download: "chatflow-qr.png", children: [
              /* @__PURE__ */ e.jsx(es, {}),
              " ",
              n("Download QR code")
            ] }) })
          ] }),
          /* @__PURE__ */ e.jsxs("details", { className: "cf:min-w-64 cf:flex-1 cf:text-sm", children: [
            /* @__PURE__ */ e.jsx("summary", { className: "cf:cursor-pointer cf:font-medium", children: n("Prefill answers in the link") }),
            /* @__PURE__ */ e.jsx("p", { className: "cf:my-2 cf:text-[0.8125rem] cf:text-muted-foreground", children: n("Visitors see these as suggested answers they can change. Links end up in browser history and logs: never put personal or secret data in them.") }),
            /* @__PURE__ */ e.jsx("div", { className: "cf:grid cf:gap-3 cf:sm:grid-cols-2", children: t.schema.steps.filter((f) => !Oa.includes(f.type)).map((f) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-prefill-${f.id}`, children: f.label || f.key }),
              /* @__PURE__ */ e.jsx(c.Input, { id: `cf-prefill-${f.id}`, value: s[f.key] ?? "", onChange: (p) => r({ ...s, [f.key]: p.target.value }) })
            ] }, f.id)) })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e.jsx(c.CollapsibleCard, { title: n("For developers"), description: n("The code that puts the form in a page of the website."), defaultOpen: !1, children: /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3", children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: n('Paste this Blade component into any view of your Laravel app. It shows the form as Settings → Where it shows has it now (inline, button or pop-up). Leave out mode="…" and it follows that setting when it changes.') }),
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-2", children: [
        /* @__PURE__ */ e.jsx(c.Input, { readOnly: !0, value: o, className: "cf:min-w-0 cf:font-mono", "aria-label": n("Embed code"), onFocus: (f) => f.target.select() }),
        /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", onClick: () => {
          u(o, n("Embed code copied."));
        }, children: [
          /* @__PURE__ */ e.jsx(ot, {}),
          " ",
          n("Copy")
        ] })
      ] })
    ] }) })
  ] });
}
function za({ form: t, locale: i, onChange: a }) {
  const { problems: s } = B.useContext(ee), r = En(), [l, d] = B.useState(""), h = t.settings.language ?? "site", u = h === "id" || h === "site" && /^id(?:[-_]|$)/i.test(i) ? Nn : Ce, o = t.settings.phrases ?? {}, f = l.trim().toLowerCase(), p = Object.keys(Ce).filter((b) => !f || s.some(({ path: v }) => v === `settings.phrases.${b}`) || [u[b], r[b], Ce[b], o[b]].some((v) => v?.toLowerCase().includes(f))).sort((b, v) => +(v in o) - +(b in o)), m = (b, v) => {
    const k = { ...o };
    v.trim() ? k[b] = v : delete k[b], a({ ...t, settings: { ...t.settings, phrases: k } });
  };
  return /* @__PURE__ */ e.jsx(
    c.CollapsibleCard,
    {
      title: n("Chat texts"),
      titleClassName: "cf:text-base",
      storageKey: "chatflow:phrases",
      defaultOpen: !1,
      hasErrors: s.some((b) => b.part === "wording"),
      description: P(n("%d changed. Empty fields use the built-in text, shown in grey."), Object.keys(o).length),
      contentClassName: "cf:flex cf:flex-col cf:gap-4",
      children: /* @__PURE__ */ e.jsxs(q, { children: [
        /* @__PURE__ */ e.jsx(c.Input, { "aria-label": n("Search texts"), placeholder: n("Search texts…"), value: l, onChange: (b) => d(b.target.value), className: "cf:max-w-sm" }),
        /* @__PURE__ */ e.jsx("div", { className: "cf:grid cf:gap-3 cf:sm:grid-cols-2", children: p.map((b) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-phrase-${b}`, className: "cf:font-normal cf:text-muted-foreground", children: r[b] }),
          /* @__PURE__ */ e.jsx(D, { path: `settings.phrases.${b}`, children: (v) => /* @__PURE__ */ e.jsx(c.Input, { id: `cf-phrase-${b}`, ...v, value: o[b] ?? "", placeholder: u[b], onChange: (k) => m(b, k.target.value) }) })
        ] }, b)) }),
        Object.keys(o).length > 0 && /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", size: "sm", className: "cf:self-start", onClick: () => a({ ...t, settings: { ...t.settings, phrases: {} } }), children: n("Reset all texts") })
      ] })
    }
  );
}
const Ha = 6e4, Ka = 1e4;
function Wa(t, i, a) {
  const s = `admin/forms/${i}/lock`, r = `chatflow-left-${i}`;
  let l = !0, d = !1, h = !1, u = 0, o, f = Promise.resolve();
  const p = async () => {
    let x = Ha;
    u++;
    try {
      await t.request(s, "POST", {}), d = !0, h ? v() : l && await a.acquired();
    } catch (w) {
      w instanceof bt && w.code === "cff_form_locked" && (d = !1, x = Ka), l && !h && a.refused(w);
    } finally {
      u--;
    }
    l && !h && b(x);
  }, m = () => {
    f = p();
  }, b = (x) => {
    clearTimeout(o), o = setTimeout(m, x);
  }, v = () => {
    if (d) {
      d = !1, t.leave(s);
      try {
        localStorage.setItem(r, String(Date.now()));
      } catch {
      }
    }
  }, k = () => {
    h = !0, clearTimeout(o), u > 0 && (d = !0), v();
  }, j = (x) => {
    x.persisted && (h = !1, m());
  }, g = (x) => {
    x.key === r && !h && b(1e3);
  };
  return window.addEventListener("pagehide", k), window.addEventListener("pageshow", j), window.addEventListener("storage", g), m(), () => {
    l = !1, clearTimeout(o), window.removeEventListener("pagehide", k), window.removeEventListener("pageshow", j), window.removeEventListener("storage", g), Promise.all([f, a.idle()]).then(v);
  };
}
function Ya(t) {
  return new Promise((i) => {
    if (!t.state.saving) return i();
    const a = t.subscribe(() => {
      t.state.saving || (a(), i());
    });
  });
}
const Ja = 3e3;
function Ga(t, i) {
  const a = B.useMemo(() => new Hn(t, i), [t, i]), s = B.useSyncExternalStore(a.subscribe, a.snapshot), [r, l] = B.useState(!1), d = r || s.locked, [h, u] = B.useState(null), o = a.dirty(), f = B.useRef(i), [p, m] = B.useState(null);
  B.useEffect(() => {
    let j = !1;
    return a.subscribe(() => {
      const { form: g, issues: x, error: w, saving: T } = a.state;
      T && !j && (f.current = g), !T && j && (w || u(/* @__PURE__ */ new Date()), m(x.length ? { form: f.current, problems: ca(f.current, x) } : null)), j = T;
    });
  }, [a]), B.useEffect(() => {
    let j = !1;
    return Wa(t, i.id, {
      idle: () => Ya(a),
      acquired: async () => {
        const g = j || a.state.locked;
        g && !a.dirty() && await a.reload(), j = !1, l(!1), g && a.dirty() && await a.save();
      },
      refused: (g) => {
        !(g instanceof bt) || g.code !== "cff_form_locked" || (!j && document.activeElement instanceof HTMLElement && document.activeElement.blur(), j = !0, l(!0));
      }
    });
  }, [t, a, i.id]);
  const b = B.useCallback(() => {
    !d && !a.state.conflict && !a.state.saving && a.save().catch(() => {
    });
  }, [a, d]);
  B.useEffect(() => {
    const j = window.setInterval(() => {
      const g = a.state;
      !d && !g.conflict && !(g.error && g.form === f.current) && !g.saving && a.dirty() && a.save().catch(() => {
      });
    }, Ja);
    return () => window.clearInterval(j);
  }, [a, d]);
  const v = B.useMemo(() => p ? da(p.problems, p.form, s.form) : [], [p, s.form]);
  c.useUnsavedChanges(o, b);
  const k = B.useCallback((j) => a.edit(j), [a]);
  return { controller: a, state: s, form: s.form, dirty: o, savedAt: h, locked: d, problems: v, edit: k, saveNow: b };
}
const un = 500;
function li({ formId: t, title: i, config: a, siteEmails: s }) {
  const r = Rn(a), [l, d] = B.useState(null), [h, u] = B.useState("");
  return c.useBreadcrumbs([{ label: n("Forms"), href: me.forms() }, { label: (l?.title ?? i) || n("Untitled form") }]), B.useEffect(() => {
    r.request(`admin/forms/${t}`).then(d).catch((o) => u(Ee(o)));
  }, [r, t]), l ? /* @__PURE__ */ e.jsx(Qa, { api: r, initial: l, siteEmails: s }) : /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-6", children: [
    /* @__PURE__ */ e.jsx(xt.Head, { title: i || n("Untitled form") }),
    /* @__PURE__ */ e.jsx(c.PageHeader, { title: i || n("Untitled form"), back: { href: me.forms(), label: n("Forms") } }),
    h ? /* @__PURE__ */ e.jsx("p", { role: "alert", className: "cf:rounded-lg cf:border cf:border-destructive cf:p-3 cf:text-sm cf:text-destructive", children: h }) : /* @__PURE__ */ e.jsxs("div", { role: "status", "aria-label": n("Loading…"), className: "cf:grid cf:gap-6", children: [
      /* @__PURE__ */ e.jsx(c.Skeleton, { className: "cf:h-10 cf:w-full cf:max-w-md" }),
      /* @__PURE__ */ e.jsx(c.Skeleton, { className: "cf:h-10 cf:w-full cf:max-w-2xl" }),
      /* @__PURE__ */ e.jsx(c.Skeleton, { className: "cf:h-64 cf:w-full" })
    ] })
  ] });
}
function Qa({ api: t, initial: i, siteEmails: a }) {
  const s = Ga(t, i), { controller: r, state: l, form: d, dirty: h, edit: u, locked: o, problems: f } = s, p = d.schema;
  c.useBreadcrumbs([{ label: n("Forms"), href: me.forms() }, { label: d.title || n("Untitled form") }]);
  const [m, b] = c.useConfirm(), [v, k] = B.useState(p.steps[0]?.id ?? ""), [j, g] = B.useState(!1), x = Dn("build", ["endings", "logic", "design", "settings", "emails", "share", "preview"]), [w, T] = B.useState(null), [$, C] = B.useState(null), y = p.steps.find((S) => S.id === v), E = (S) => {
    S.tab && S.tab !== x.value && x.onValueChange(S.tab), S.stepId && k(S.stepId), T(S);
  };
  B.useEffect(() => {
    if (!w || w.tab && w.tab !== x.value) return;
    const S = requestAnimationFrame(() => {
      rs(w.path), T(null);
    });
    return () => cancelAnimationFrame(S);
  }, [w, x.value]), B.useEffect(() => {
    !y && p.steps[0] && k(p.steps[0].id);
  }, [y, p.steps]), B.useEffect(() => {
    if (!d.version) return;
    let S = !0;
    return t.request(`admin/forms/${d.id}/published`).then((R) => S && C(R)).catch(() => S && C(null)), () => {
      S = !1;
    };
  }, [t, d.id, d.version]);
  const I = B.useMemo(() => Kn($, d), [$, d]), A = B.useMemo(() => xs(d, t.config.siteUrl, t.config.features.turnstile, t.config.defaults?.spam?.captcha), [d, t.config]), N = d.version > 0 && $ !== null && I.length > 0, _ = (S) => u((R) => ({ ...R, schema: S })), M = (S) => _({ ...p, steps: p.steps.map((R) => R.id === S.id ? S : R) }), L = (S) => {
    const R = p.steps.findIndex((se) => se.id === v), F = R >= 0 ? [...p.steps.slice(0, R + 1), S, ...p.steps.slice(R + 1)] : [...p.steps, S];
    _({ ...p, steps: F }), k(S.id);
  }, O = (S) => L(Gn(S, p.steps, r.reservedKeys())), G = (S) => {
    p.steps.length <= 1 || m(
      P(n("Delete “%s”? Rules that use it are removed, and emails that depend on it are switched off. You can undo this."), S.label || S.key),
      () => u((R) => Qn(R, S.id)),
      { label: n("Delete field"), destructive: !0 }
    );
  }, Be = async () => {
    try {
      await r.publish(), g(!1), c.toast.success(n("Published. Visitors now get this version."));
    } catch (S) {
      r.state.issues.length && g(!1), c.toast.error(Bn(S));
    }
  }, pe = l.saving ? n("Saving…") : h && (l.error || f.length) ? n("Not saved") : h ? n("Unsaved changes") : s.savedAt ? P(n("Saved %s"), c.formatTime(s.savedAt)) : n("Saved");
  return /* @__PURE__ */ e.jsx(ee, { value: { problems: f, readOnly: o }, children: /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-6", children: [
    /* @__PURE__ */ e.jsx(xt.Head, { title: d.title || n("Untitled form") }),
    b,
    /* @__PURE__ */ e.jsxs(
      c.PageHeader,
      {
        title: d.title || n("Untitled form"),
        back: { href: me.forms(), label: n("Forms") },
        menu: [
          ...d.slug && d.version > 0 && t.config.fullpageBase ? [{ label: n("Open live form"), icon: /* @__PURE__ */ e.jsx(bn, {}), href: `${t.config.siteUrl ?? "/"}${t.config.fullpageBase}/${d.slug}/`, external: !0 }] : [],
          { label: n("Submissions"), href: me.submissions({ formId: d.id }) }
        ],
        actions: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", "aria-label": n("Undo"), disabled: !l.history.length || l.saving || o, onClick: () => r.undo(), children: /* @__PURE__ */ e.jsx(is, {}) }),
          /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", "aria-label": n("Redo"), disabled: !l.future.length || l.saving || o, onClick: () => r.redo(), children: /* @__PURE__ */ e.jsx(ss, {}) })
        ] }),
        primary: /* @__PURE__ */ e.jsx(c.Button, { onClick: () => g(!0), disabled: !!l.conflict || o, children: n("Publish") }),
        children: [
          /* @__PURE__ */ e.jsx(c.Badge, { variant: "outline", role: "status", children: pe }),
          d.version > 0 ? /* @__PURE__ */ e.jsx(c.Badge, { variant: "success", children: n("Live") }) : /* @__PURE__ */ e.jsx(c.Badge, { variant: "secondary", children: n("Not published") }),
          N && /* @__PURE__ */ e.jsx(c.Badge, { variant: "warning", children: n("Unpublished changes") })
        ]
      }
    ),
    /* @__PURE__ */ e.jsx(Za, { draft: s, onShow: E }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:max-w-xl cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsxs(c.Label, { htmlFor: "cf-form-title", children: [
        n("Form name"),
        " ",
        /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", className: "cf:text-destructive", children: "*" })
      ] }),
      /* @__PURE__ */ e.jsx(D, { path: "title", children: (S) => /* @__PURE__ */ e.jsx(
        c.Input,
        {
          id: "cf-form-title",
          value: d.title,
          maxLength: 500,
          "aria-required": "true",
          disabled: o,
          ...S,
          onChange: (R) => u((F) => ({ ...F, title: R.target.value }))
        }
      ) })
    ] }),
    /* @__PURE__ */ e.jsxs(c.Tabs, { ...x, children: [
      /* @__PURE__ */ e.jsxs(c.TabsList, { className: "cf:justify-start!", children: [
        ["build", "endings", "logic", "design", "settings", "emails"].map((S) => /* @__PURE__ */ e.jsxs(c.TabsTrigger, { value: S, children: [
          In(S),
          /* @__PURE__ */ e.jsx(Et, { on: (R) => R.tab === S })
        ] }, S)),
        /* @__PURE__ */ e.jsx(c.TabsTrigger, { value: "share", children: n("Share") }),
        /* @__PURE__ */ e.jsx(c.TabsTrigger, { value: "preview", children: n("Preview") })
      ] }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "build", className: "cf:mt-4", children: /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-1 cf:gap-6 cf:lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
            /* @__PURE__ */ e.jsx("h2", { className: "cf:text-sm cf:font-medium", children: P(n("Conversation · %d fields"), p.steps.length) }),
            /* @__PURE__ */ e.jsx(Xa, { available: t.config.features.fieldTypes, disabled: o || p.steps.length >= un, onAdd: O })
          ] }),
          /* @__PURE__ */ e.jsx(
            c.SortableList,
            {
              items: p.steps,
              disabled: o,
              getId: (S) => S.id,
              getLabel: (S) => S.label || S.key,
              onReorder: (S) => _({ ...p, steps: S }),
              children: (S, { handle: R, index: F }) => /* @__PURE__ */ e.jsxs("div", { className: `cf:flex cf:items-center cf:gap-2 cf:rounded-md cf:border cf:bg-card cf:p-2 ${S.id === v ? "cf:border-primary cf:ring-1 cf:ring-primary" : ""}`, children: [
                /* @__PURE__ */ e.jsx(c.SortableHandle, { ...R, label: P(n("Move %s"), S.label || S.key) }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    "data-step-id": S.id,
                    "aria-pressed": S.id === v,
                    onClick: () => k(S.id),
                    className: "cf:flex cf:min-w-0 cf:flex-1 cf:flex-col cf:items-start cf:text-left",
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "cf:flex cf:w-full cf:items-center cf:gap-2", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "cf:text-xs cf:text-muted-foreground cf:tabular-nums", children: String(F + 1).padStart(2, "0") }),
                        /* @__PURE__ */ e.jsx("span", { className: "cf:truncate cf:font-medium", children: S.label || S.key }),
                        /* @__PURE__ */ e.jsx(Et, { on: (se) => se.stepId === S.id })
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "cf:text-xs cf:text-muted-foreground", children: [
                        wt(S.type),
                        S.required ? ` · ${n("Required")}` : "",
                        S.hiddenByDefault ? ` · ${n("Hidden")}` : "",
                        S.showIf ? ` · ${n("Only if…")}` : ""
                      ] })
                    ]
                  }
                )
              ] })
            }
          )
        ] }),
        y ? /* @__PURE__ */ e.jsx(
          Ws,
          {
            step: y,
            schema: p,
            reservedValues: r.reservedOptionValues(y.id),
            onChange: M,
            onRenameKey: (S) => u((R) => Jn(R, y.id, S)),
            onRenameOption: (S, R) => u((F) => Yn(F, y.id, S, R)),
            actions: /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-1", children: [
              /* @__PURE__ */ e.jsx(
                c.Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "cf:size-8",
                  "aria-label": P(n("Duplicate “%s”"), y.label || y.key),
                  disabled: p.steps.length >= un,
                  onClick: () => L(Wn(y, p.steps, r.reservedKeys())),
                  children: /* @__PURE__ */ e.jsx(ot, {})
                }
              ),
              /* @__PURE__ */ e.jsx(
                c.Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "cf:size-8 cf:text-destructive",
                  "aria-label": P(n("Delete “%s”"), y.label || y.key),
                  disabled: p.steps.length <= 1,
                  onClick: () => G(y),
                  children: /* @__PURE__ */ e.jsx(Y, {})
                }
              )
            ] })
          },
          y.id
        ) : /* @__PURE__ */ e.jsx(c.Card, { children: /* @__PURE__ */ e.jsx(c.CardContent, { className: "cf:text-muted-foreground", children: n("Add a field to start.") }) })
      ] }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "endings", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(q, { children: /* @__PURE__ */ e.jsx(vs, { form: d, siteUrl: t.config.siteUrl, onChange: (S) => u(() => S) }) }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "design", className: "cf:mt-4", children: /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-[minmax(0,1fr)] cf:gap-6 cf:xl:grid-cols-[minmax(0,1fr)_26rem]", children: [
        /* @__PURE__ */ e.jsxs(c.CollapsibleCardGroup, { className: "cf:gap-6", children: [
          /* @__PURE__ */ e.jsx(q, { children: /* @__PURE__ */ e.jsx(pa, { form: d, onChange: (S) => u(() => S) }) }),
          /* @__PURE__ */ e.jsx(Pt, { form: d, group: "design", defaults: t.config.defaults, languages: t.config.languages, locale: t.config.locale, onChange: (S) => u(() => S) })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "cf:xl:sticky cf:xl:top-4 cf:xl:self-start", children: /* @__PURE__ */ e.jsx(_t, { form: d, config: t.config }) })
      ] }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "settings", className: "cf:mt-4", children: /* @__PURE__ */ e.jsxs(c.CollapsibleCardGroup, { className: "cf:gap-6", children: [
        /* @__PURE__ */ e.jsx(q, { children: /* @__PURE__ */ e.jsx(os, { form: d, api: t, onChange: (S) => u(() => S) }) }),
        ["general", "privacy", "spam"].map((S) => /* @__PURE__ */ e.jsx(Pt, { form: d, group: S, defaults: t.config.defaults, languages: t.config.languages, locale: t.config.locale, timezone: t.config.timezone, onChange: (R) => u(() => R) }, S)),
        /* @__PURE__ */ e.jsx(za, { form: d, locale: t.config.locale, onChange: (S) => u(() => S) })
      ] }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "emails", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(q, { children: /* @__PURE__ */ e.jsx(fa, { api: t, form: d, siteEmails: a, onChange: (S) => u(() => S), save: () => r.save() }) }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "share", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(Va, { form: d, config: t.config }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "preview", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx("div", { className: "cf:mx-auto cf:w-full cf:max-w-3xl", children: /* @__PURE__ */ e.jsx(_t, { form: d, config: t.config, height: 680 }) }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "logic", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(ta, { form: d, onChange: (S) => u(() => S), onOpenStep: (S) => {
        k(S), x.onValueChange("build");
      } }) })
    ] }),
    /* @__PURE__ */ e.jsx(c.Dialog, { open: j, onOpenChange: g, children: /* @__PURE__ */ e.jsxs(c.DialogContent, { children: [
      /* @__PURE__ */ e.jsxs(c.DialogHeader, { children: [
        /* @__PURE__ */ e.jsx(c.DialogTitle, { children: d.version > 0 ? n("Publish a new version?") : n("Publish this form?") }),
        /* @__PURE__ */ e.jsx(c.DialogDescription, { children: d.version > 0 ? n("Visitors who start the form from now on get the new version. Conversations in progress keep the one they started with.") : n("The form becomes available to visitors. Later edits stay in the draft until you publish again.") })
      ] }),
      d.version > 0 && (I.length ? /* @__PURE__ */ e.jsx("ul", { className: "cf:list-disc cf:pl-5 cf:text-sm", children: I.map((S) => /* @__PURE__ */ e.jsx("li", { children: S }, S)) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: n("Nothing changed since the live version.") })),
      A.length > 0 && /* @__PURE__ */ e.jsxs("div", { role: "status", className: "cf:rounded-lg cf:border cf:border-amber-500/40 cf:bg-amber-500/10 cf:p-3 cf:text-sm", children: [
        /* @__PURE__ */ e.jsx("p", { className: "cf:font-medium", children: n("Check before you publish") }),
        /* @__PURE__ */ e.jsx("ul", { className: "cf:mt-1 cf:list-disc cf:pl-5", children: A.map((S) => /* @__PURE__ */ e.jsx("li", { children: S.text }, S.text)) })
      ] }),
      /* @__PURE__ */ e.jsxs(c.DialogFooter, { children: [
        /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", onClick: () => g(!1), children: n("Cancel") }),
        /* @__PURE__ */ e.jsx(c.Button, { onClick: () => {
          Be();
        }, disabled: l.saving || o, children: l.saving ? n("Publishing…") : d.version > 0 ? n("Publish new version") : n("Publish") })
      ] })
    ] }) })
  ] }) });
}
function Xa({ available: t, disabled: i, onAdd: a }) {
  return /* @__PURE__ */ e.jsxs(c.DropdownMenu, { children: [
    /* @__PURE__ */ e.jsx(c.DropdownMenuTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", size: "sm", disabled: i, children: [
      /* @__PURE__ */ e.jsx(U, {}),
      " ",
      n("Add a field")
    ] }) }),
    /* @__PURE__ */ e.jsx(c.DropdownMenuContent, { align: "end", className: "cf:max-h-96 cf:overflow-y-auto", children: Us(t).map((s, r) => /* @__PURE__ */ e.jsxs("div", { children: [
      r > 0 && /* @__PURE__ */ e.jsx(c.DropdownMenuSeparator, {}),
      /* @__PURE__ */ e.jsx(c.DropdownMenuLabel, { children: s.label }),
      s.types.map((l) => /* @__PURE__ */ e.jsx(c.DropdownMenuItem, { onSelect: () => a(l), children: wt(l) }, l))
    ] }, s.label)) })
  ] });
}
function Za({ draft: t, onShow: i }) {
  const { controller: a, state: s, problems: r } = t;
  return t.locked ? /* @__PURE__ */ e.jsx(
    ye,
    {
      tone: "warning",
      title: n("Another admin is editing this form"),
      text: n("You can look around, but not change anything yet. What you typed before is kept. Once they close the form, you can edit it here, usually within seconds.")
    }
  ) : s.conflict ? /* @__PURE__ */ e.jsxs(
    ye,
    {
      tone: "error",
      title: n("Someone else saved this form"),
      text: n("Your edits are kept here but not saved. Load their version (your edits are lost), or keep yours and save over it."),
      children: [
        /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", size: "sm", onClick: () => {
          a.reload();
        }, children: n("Load their version") }),
        /* @__PURE__ */ e.jsx(c.Button, { size: "sm", onClick: () => {
          a.rebaseLocal().then(() => t.saveNow());
        }, children: n("Keep mine") })
      ]
    }
  ) : r.length ? /* @__PURE__ */ e.jsx(ye, { tone: "error", title: t.dirty ? n("The draft was not saved") : n("The form was not published"), text: n("Check the marked fields. What you typed is kept."), children: /* @__PURE__ */ e.jsx("ul", { className: "cf:w-full cf:list-disc cf:pl-5 cf:text-sm", children: r.slice(0, 10).map((l, d) => /* @__PURE__ */ e.jsxs("li", { children: [
    /* @__PURE__ */ e.jsx("button", { type: "button", className: "cf:text-left cf:font-medium cf:underline cf:underline-offset-4", onClick: () => i(l), children: l.where || n("Form") }),
    ": ",
    l.text
  ] }, d)) }) }) : s.error && !s.issues.length ? /* @__PURE__ */ e.jsx(ye, { tone: "error", title: n("The draft was not saved"), text: s.error, children: /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", size: "sm", onClick: () => t.saveNow(), children: n("Try again") }) }) : null;
}
function ye({ tone: t, title: i, text: a, children: s }) {
  return /* @__PURE__ */ e.jsxs("div", { role: "alert", className: `cf:flex cf:flex-wrap cf:items-center cf:gap-3 cf:rounded-lg cf:border cf:p-3 cf:text-sm ${t === "error" ? "cf:border-destructive cf:text-destructive" : "cf:border-amber-500/40 cf:bg-amber-500/10"}`, children: [
    /* @__PURE__ */ e.jsxs("div", { className: "cf:min-w-0 cf:flex-1", children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:font-medium", children: i }),
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm", children: a })
    ] }),
    s
  ] });
}
export {
  li as default
};
