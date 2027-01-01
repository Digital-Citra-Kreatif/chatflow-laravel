import { c as J, d as _, _ as n, s as L, j as e, u as c, i as qn, f as hn, e as $e, A as yt, r as wt, a as On, b as xe, g as Un } from "./urls-CZGECuXm.js";
import { T as Y } from "./trash-BTMCqr9F.js";
import { P as z } from "./plus-BlXGSRd4.js";
import { e as K, r as zn, u as dt, n as mn, c as Vn, w as Hn, m as Tt, a as Et, d as Kn, f as Wn, g as Yn, D as Gn, p as Jn, h as Qn, i as Xn, j as Zn, k as es, l as ts } from "./model-DlxEVJs9.js";
import { i as gn, n as pe, r as It, C as ut } from "./value-sEHgkXIj.js";
import { R as ns } from "./rotate-ccw-CLkDk7nv.js";
import { C as ss, D as as } from "./download-CVFGh_D5.js";
const pn = {
  name: "arrow-right",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
  ]
};
pn.node;
const bn = J(pn);
const xn = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]
};
xn.node;
const is = J(xn);
const vn = {
  name: "circle-alert",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
  ],
  aliases: ["alert-circle"]
};
vn.node;
const rs = J(vn);
const yn = {
  name: "external-link",
  size: 24,
  node: [
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
    ["path", { d: "M10 14 21 3", key: "gplh6r" }],
    ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
  ]
};
yn.node;
const wn = J(yn);
const jn = {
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
jn.node;
const ls = J(jn);
const kn = {
  name: "redo-2",
  size: 24,
  node: [
    ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
    ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
  ]
};
kn.node;
const os = J(kn);
const Cn = {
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
Cn.node;
const cs = J(Cn);
const Sn = {
  name: "undo-2",
  size: 24,
  node: [
    ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
    ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
  ]
};
Sn.node;
const ds = J(Sn);
function us(t, r, s) {
  const a = t.settings.purpose, i = !!a, { forms: o, loading: d, warning: h, retry: u } = Nn(t, r, i), l = (g) => {
    const b = { ...t.settings };
    g ? b.purpose = g : delete b.purpose, s(b);
  }, f = a?.choices ?? [], m = (g) => a && l({ ...a, choices: g });
  return {
    enabled: i,
    purpose: a,
    loading: d,
    warning: h,
    retry: u,
    title: n("Opening question"),
    answerLabel: n("Visitor answer"),
    formLabel: n("Opens form"),
    toggle: n("Let visitors choose a form"),
    help: n("Each choice opens a published form in this chat. Visitors skip the questions on this form."),
    enable: (g) => l(g ? {
      question: n("How can we help?"),
      choices: [{ label: n("Request a quote"), formId: 0 }, { label: n("Get support"), formId: 0 }]
    } : void 0),
    question: (g) => a && l({ ...a, question: g }),
    add: () => m([...f, { label: "", formId: 0 }]),
    rows: f.map(({ label: g, formId: b }, v) => ({
      label: g,
      formId: b,
      placeholder: d ? n("Loading…") : b && o && !o.some((k) => k.id === b) ? n("Form unavailable") : n("Choose a form"),
      name: L(n("Choice %d"), v + 1),
      destination: L(n("Form for choice %d"), v + 1),
      options: (o ?? []).filter((k) => k.id === b || !f.some((j) => j.formId === k.id)).map((k) => ({ value: String(k.id), label: `${k.title} (#${k.id})` })),
      change: (k) => m(f.map((j, p) => p === v ? { ...j, ...k } : j)),
      remove: () => m(f.filter((k, j) => j !== v))
    }))
  };
}
function Nn(t, r, s) {
  const [a, i] = _.useState(null), [o, d] = _.useState(0), [h, u] = _.useState(!1);
  return _.useEffect(() => {
    if (!s) return;
    const l = new AbortController();
    return u(!1), i(null), r.request(`admin/purpose-options?source=${t.id}`, "GET", void 0, l.signal).then((f) => {
      l.signal.aborted || i(f);
    }).catch(() => {
      l.signal.aborted || u(!0);
    }), () => l.abort();
  }, [r, s, t.id, o]), {
    forms: a,
    retry: () => d((l) => l + 1),
    loading: a === null && !h,
    warning: h ? n("Could not load published forms.") : ""
  };
}
function fs(t, r, s) {
  const a = t.settings.purpose, { forms: i, loading: o, warning: d, retry: h } = Nn(t, r, s && !!a), [u, l] = _.useState(!1);
  return {
    expanded: u,
    setExpanded: l,
    warning: d,
    retry: h,
    title: n("Opening question"),
    answer: n("Answer"),
    destination: n("Destination form"),
    edit: n("Edit opening question"),
    toggle: L(n("Regular questions (%d) · Inactive"), t.schema.steps.length),
    help: n("These questions are kept in your draft. Visitors skip them while the opening question is on."),
    routes: a?.choices.map(({ label: f, formId: m }, g) => ({
      answer: f || L(n("Choice %d"), g + 1),
      destination: o ? n("Loading…") : i?.find((b) => b.id === m)?.title || (m ? n("Form unavailable") : n("Choose a form"))
    }))
  };
}
const te = _.createContext({ problems: [], readOnly: !1 });
function U({ children: t }) {
  return /* @__PURE__ */ e.jsx("fieldset", { disabled: _.useContext(te).readOnly, className: "cf:contents", children: t });
}
function Z(t, r = !1) {
  const s = _.useId(), a = _.useContext(te).problems.filter((i) => t && (i.path === t || !r && i.path.startsWith(`${t}.`)));
  return a.length ? {
    field: { "aria-invalid": !0, "aria-describedby": s },
    error: /* @__PURE__ */ e.jsx("p", { id: s, role: "alert", "data-problem": a.map((i) => i.path).join(" "), className: "cf:text-sm cf:text-destructive", children: [...new Set(a.map((i) => i.text))].join(" ") })
  } : { field: {}, error: null };
}
function D({ path: t, exact: r, children: s }) {
  const { field: a, error: i } = Z(t, r);
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    s?.(a),
    i
  ] });
}
function Pe({ on: t }) {
  return _.useContext(te).problems.some(t) ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(rs, { className: "cf:size-3.5 cf:shrink-0 cf:text-destructive", "aria-hidden": "true" }),
    /* @__PURE__ */ e.jsx("span", { className: "cf:sr-only", children: n("has a field to fix") })
  ] }) : null;
}
function hs(t) {
  const r = document.querySelector(`[data-problem~="${CSS.escape(t)}"]`);
  if (!r) return;
  for (let a = r.closest("details"); a; a = a.parentElement?.closest("details") ?? null) a.open = !0;
  const s = document.querySelector(`[aria-describedby~="${CSS.escape(r.id)}"]`) ?? r;
  s === r && (r.tabIndex = -1), s.focus({ preventScroll: !0 }), s.scrollIntoView({ block: "center" });
}
function ms({ form: t, api: r, onChange: s, reveal: a }) {
  const i = us(t, r, (l) => s({ ...t, settings: l })), { purpose: o, rows: d } = i, { field: h, error: u } = Z("settings.purpose");
  return /* @__PURE__ */ e.jsxs(
    c.CollapsibleCard,
    {
      title: i.title,
      titleClassName: "cf:text-lg",
      hasErrors: !!u,
      storageKey: a ? void 0 : "chatflow:purpose",
      defaultOpen: !0,
      contentClassName: "cf:grid cf:gap-4",
      headerAction: /* @__PURE__ */ e.jsx(c.Switch, { ...h, id: "purpose-enabled", "aria-label": i.toggle, checked: i.enabled, onCheckedChange: i.enable }),
      children: [
        !o && /* @__PURE__ */ e.jsx(c.Label, { htmlFor: "purpose-enabled", children: i.toggle }),
        u,
        o && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: i.help }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-1.5", children: [
            /* @__PURE__ */ e.jsx(c.Label, { htmlFor: "purpose-question", children: n("Question") }),
            /* @__PURE__ */ e.jsx(c.Input, { id: "purpose-question", className: "cf:h-11", maxLength: 300, value: o.question, onChange: (l) => i.question(l.target.value) })
          ] }),
          i.warning && /* @__PURE__ */ e.jsxs("div", { role: "alert", children: [
            i.warning,
            " ",
            /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", size: "sm", onClick: i.retry, children: n("Try again") })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-1 cf:gap-y-1 cf:md:grid-cols-[minmax(0,1fr)_1.25rem_minmax(0,1fr)_auto] cf:md:gap-x-3", children: [
            /* @__PURE__ */ e.jsxs("div", { "aria-hidden": "true", className: "cf:hidden cf:md:contents cf:text-sm cf:font-medium", children: [
              /* @__PURE__ */ e.jsx("span", { children: i.answerLabel }),
              /* @__PURE__ */ e.jsx("span", {}),
              /* @__PURE__ */ e.jsx("span", { children: i.formLabel }),
              /* @__PURE__ */ e.jsx("span", {})
            ] }),
            d.map((l, f) => /* @__PURE__ */ e.jsxs("div", { className: "cf:col-span-full cf:grid cf:grid-cols-subgrid cf:items-center cf:gap-y-2 cf:py-3 cf:[&+div]:border-t cf:md:py-2", children: [
              /* @__PURE__ */ e.jsx("span", { className: "cf:text-xs cf:font-medium cf:text-muted-foreground cf:md:hidden", children: l.name }),
              /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:min-w-0 cf:gap-1.5", children: [
                /* @__PURE__ */ e.jsx(c.Label, { className: "cf:md:sr-only", htmlFor: `purpose-label-${f}`, children: i.answerLabel }),
                /* @__PURE__ */ e.jsx(
                  c.Input,
                  {
                    id: `purpose-label-${f}`,
                    "aria-label": l.name,
                    className: "cf:h-11",
                    maxLength: 100,
                    value: l.label,
                    onChange: (m) => l.change({ label: m.target.value })
                  }
                )
              ] }),
              /* @__PURE__ */ e.jsx(bn, { "aria-hidden": "true", className: "cf:hidden cf:size-4 cf:text-muted-foreground cf:md:block" }),
              /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:min-w-0 cf:gap-1.5", children: [
                /* @__PURE__ */ e.jsx(c.Label, { className: "cf:md:sr-only", htmlFor: `purpose-form-${f}`, children: i.formLabel }),
                /* @__PURE__ */ e.jsxs(c.Select, { disabled: i.loading || !!i.warning, value: l.options.some((m) => Number(m.value) === l.formId) ? String(l.formId) : "", onValueChange: (m) => l.change({ formId: Number(m) }), children: [
                  /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: `purpose-form-${f}`, "aria-label": l.destination, className: "cf:h-11! cf:w-full", children: /* @__PURE__ */ e.jsx(c.SelectValue, { placeholder: l.placeholder }) }),
                  /* @__PURE__ */ e.jsx(c.SelectContent, { children: l.options.map((m) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: m.value, children: m.label }, m.value)) })
                ] })
              ] }),
              d.length > 2 && /* @__PURE__ */ e.jsx(c.Button, { className: "cf:justify-self-end", variant: "ghost", size: "icon", "aria-label": L(n("Remove %s"), l.name), onClick: l.remove, children: /* @__PURE__ */ e.jsx(Y, {}) })
            ] }, f))
          ] }),
          d.length < 10 && /* @__PURE__ */ e.jsxs(c.Button, { className: "cf:justify-self-start", variant: "outline", onClick: i.add, children: [
            /* @__PURE__ */ e.jsx(z, {}),
            n("Add choice")
          ] })
        ] })
      ]
    }
  );
}
const ft = 1e12;
function Re(t) {
  if (!Number.isFinite(t) || Math.abs(t) > ft) throw new Error("Invalid calculation.");
  return t;
}
function gs(t, r = {}, s = {}, a = !1) {
  if (!t.length || t.length > 512 || /[^\t\n\r\f\v -~]/.test(t)) throw new Error("Invalid calculation.");
  const i = t.match(/(?:answer|variable)\.[a-z][a-z0-9_]{0,63}|[0-9]+(?:\.[0-9]+)?|[()+*/-]|[^\t\n\r\f\v ]/g) ?? [];
  if (i.length > 128) throw new Error("Invalid calculation.");
  let o = 0;
  const d = (u = 0, l = 0) => {
    if (l > 16) throw new Error("Invalid calculation.");
    const f = i[o++];
    let m;
    if (f === "+" || f === "-") m = (f === "-" ? -1 : 1) * d(3, l + 1);
    else if (f === "(") {
      if (m = d(0, l + 1), i[o++] !== ")") throw new Error("Invalid calculation.");
    } else if (f && /^(answer|variable)\.[a-z][a-z0-9_]{0,63}$/.test(f)) {
      const [g, b] = f.split("."), v = (g === "answer" ? r : s)[b];
      if (v != null && typeof v != "number") throw new Error("Invalid calculation.");
      m = v ?? 0;
    } else if (f && /^[0-9]+(?:\.[0-9]+)?$/.test(f)) m = Number(f);
    else throw new Error("Invalid calculation.");
    for (Re(m); o < i.length; ) {
      const g = i[o], b = g === "+" || g === "-" ? 1 : g === "*" || g === "/" ? 2 : 0;
      if (!b || b < u) break;
      o++;
      const v = d(b + 1, l + 1);
      m = a ? 1 : Re(g === "+" ? m + v : g === "-" ? m - v : g === "*" ? m * v : m / v);
    }
    return Re(m);
  }, h = d();
  if (o !== i.length) throw new Error("Invalid calculation.");
  return Math.floor(h * 1e6 + 0.5) / 1e6 || 0;
}
function ps(t) {
  const r = [...t.matchAll(/(answer|variable)\.([a-z][a-z0-9_]{0,63})/g)].map((i) => ({ source: i[1], key: i[2] })), s = {}, a = {};
  for (const i of r) (i.source === "answer" ? s : a)[i.key] = 1;
  return gs(t, s, a, !0), r;
}
function bs(t, r) {
  const s = JSON.parse(JSON.stringify(t));
  delete s.experiments;
  for (const a of r.copy ?? []) {
    const i = s.steps.find((o) => o.id === a.stepId);
    if (!i) throw new Error("Invalid variant.");
    i.messages = [...a.messages];
  }
  if (r.stepOrder) {
    if (r.stepOrder.length !== s.steps.length || new Set(r.stepOrder).size !== s.steps.length) throw new Error("Invalid variant.");
    s.steps = r.stepOrder.map((a) => {
      const i = s.steps.find((o) => o.id === a);
      if (!i) throw new Error("Invalid variant.");
      return i;
    });
  }
  return s;
}
function xs(t) {
  const r = [], s = new Map(t.steps.map((l, f) => [l.key, { step: l, index: f }])), a = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set([...t.steps.map((l) => l.id), ...t.endings.map((l) => l.id)]), o = new Map((t.variables ?? []).map((l) => [l.key, l.type])), d = (l, f) => r.push(gn(l, "invalid_power", f));
  for (const [l, f] of (t.flowPositions ?? []).entries())
    (!i.has(f.id) || a.has(f.id)) && d(`/flowPositions/${l}`, "Graph positions must reference unique existing nodes."), a.add(f.id);
  for (const [l, f] of (t.variables ?? []).entries()) typeof f.default == "number" && Math.abs(f.default) > ft && d(`/variables/${l}`, "Numeric variables are limited to +/- 1e12.");
  t.steps.forEach((l, f) => {
    for (const m of [...l.logic ?? [], ...(l.options ?? []).flatMap((g) => g.logic ?? [])]) m.then.action === "set_variable" && typeof m.then.value == "number" && Math.abs(m.then.value) > ft && d(`/steps/${f}/logic`, "Numeric variables are limited to +/- 1e12.");
    if (l.type === "calculated")
      try {
        for (const m of ps(l.settings?.expression ?? ""))
          if (m.source === "variable")
            o.get(m.key) !== "number" && d(`/steps/${f}/settings/expression`, "Calculations reference numeric variables only.");
          else {
            const g = s.get(m.key);
            (!g || g.index >= f || !["number", "rating", "scale", "nps", "slider", "calculated"].includes(g.step.type)) && d(`/steps/${f}/settings/expression`, "Calculations reference earlier numeric answers only.");
          }
      } catch {
        d(`/steps/${f}/settings/expression`, "Use bounded arithmetic with answer.key or variable.key.");
      }
  });
  const h = (l, f, m = 0) => {
    if (m > 16) {
      d(f, "Outcome conditions may nest at most 16 levels.");
      return;
    }
    if ("all" in l || "any" in l)
      for (const g of "all" in l ? l.all : l.any) h(g, f, m + 1);
    else ((l.source ?? "answer") === "answer" ? !s.has(l.field) : l.source === "variable" && !o.has(l.field)) && d(f, "Outcome references a missing answer or variable.");
  };
  (t.outcomes ?? []).forEach((l, f) => {
    t.endings.some((m) => m.id === l.endingId) || d(`/outcomes/${f}`, "Outcome references a missing ending."), h(l.if, `/outcomes/${f}/if`);
  });
  const u = /* @__PURE__ */ new Set();
  return (t.experiments ?? []).forEach((l, f) => {
    u.has(l.id) && d(`/experiments/${f}`, "Experiment IDs must be unique."), u.add(l.id);
    const m = /* @__PURE__ */ new Set();
    l.variants.forEach((g, b) => {
      const v = `/experiments/${f}/variants/${b}`;
      `${l.id}:${g.id}`.length > 64 && d(v, "Combined experiment and variant identifier must fit 64 ASCII characters."), m.has(g.id) && d(v, "Variant IDs must be unique."), m.add(g.id);
      const k = /* @__PURE__ */ new Set();
      for (const j of g.copy ?? [])
        (!t.steps.some((p) => p.id === j.stepId) || k.has(j.stepId)) && d(v, "Copy references must be unique existing steps."), k.add(j.stepId);
      if (g.stepOrder) {
        const j = /* @__PURE__ */ new Set(["hidden", "summary", "calculated"]), p = new Set(t.steps.flatMap((x) => [...x.logic ?? [], ...(x.options ?? []).flatMap((w) => w.logic ?? [])].filter((w) => w.then.action === "jump").map((w) => "to" in w.then ? w.then.to : "")));
        t.steps.forEach((x, w) => {
          if (x.logic?.length || x.showIf || x.options?.some((N) => N.logic?.length) || x.hiddenByDefault || j.has(x.type) || p.has(x.id)) {
            g.stepOrder[w] !== x.id && d(v, "Order variants must keep branching, hidden, summary and calculated steps fixed.");
            const N = new Set(t.steps.slice(0, w).map((A) => A.id));
            g.stepOrder.slice(0, w).some((A) => !N.has(A)) && d(v, "Order variants cannot cross a dependency boundary.");
          }
        });
        try {
          bs(t, g);
        } catch {
          d(v, "Step order must be an exact permutation of all steps.");
        }
      }
    });
  }), r;
}
const vs = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "campaign", "tracking", "cff_locale", "cff_theme"], ys = "Cookie sources are restricted to supported attribution/preference cookies.";
function ws(t) {
  return vs.some((r) => r === t);
}
function Tn(t) {
  const r = [], s = (p, x, w) => {
    r.push(gn(p, x, w));
  };
  if (!Array.isArray(t.steps) || !t.steps.length || t.steps.length > 500 || !Array.isArray(t.endings) || !t.endings.length)
    return s("", "invalid_schema", "The schema needs 1–500 steps and an ending."), r;
  const a = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), d = new Map((t.variables ?? []).map((p) => [p.key, p.type])), h = /* @__PURE__ */ new Set();
  (t.variables ?? []).forEach((p, x) => {
    h.has(p.key) && s(`/variables/${x}/key`, "duplicate_key", "Variable keys must be unique."), h.add(p.key), (p.type === "number" ? !pe(p.default) : typeof p.default !== p.type) && s(`/variables/${x}/default`, "invalid_variable", "The variable default has an invalid type.");
  });
  const u = new Set(t.endings.map((p) => p.id)), l = (p, x) => {
    a.has(p) && s(x, "duplicate_id", "IDs must be globally unique."), a.add(p);
  };
  t.steps.forEach((p, x) => {
    p.type === "hidden" && p.settings?.source === "cookie" && !ws(p.settings.sourceKey ?? p.key) && s(`/steps/${x}/settings/sourceKey`, "restricted_cookie", ys), i.has(p.key) && s(`/steps/${x}/key`, "duplicate_key", "Field keys must be unique."), i.set(p.key, x), o.set(p.id, x), l(p.id, `/steps/${x}/id`);
    const w = /* @__PURE__ */ new Set();
    (p.options ?? []).forEach((N, A) => {
      l(N.id, `/steps/${x}/options/${A}/id`), w.has(N.value) && s(`/steps/${x}/options/${A}/value`, "duplicate_value", "Option values must be unique."), w.add(N.value);
    });
  }), t.endings.forEach((p, x) => {
    l(p.id, `/endings/${x}/id`), (p.buttons ?? []).forEach((w, N) => l(w.id, `/endings/${x}/buttons/${N}/id`));
  }), (t.groups ?? []).forEach((p, x) => {
    l(p.id, `/groups/${x}/id`), p.stepIds.forEach((w, N) => {
      o.has(w) || s(`/groups/${x}/stepIds/${N}`, "missing_reference", "The referenced step does not exist.");
    });
  });
  const f = (p, x, w, N = 0) => {
    if (N > 64) {
      s(x, "condition_depth", "Conditions may nest at most 64 levels.");
      return;
    }
    if ("all" in p || "any" in p) {
      const S = "all" in p ? "all" : "any";
      ("all" in p ? p.all : p.any).forEach((E, B) => f(E, `${x}/${S}/${B}`, w, N + 1));
      return;
    }
    const A = p.source ?? "answer";
    A === "answer" ? i.has(p.field) ? i.get(p.field) > w && s(x + "/field", "later_reference", "This condition references a later answer.") : s(x + "/field", "missing_reference", "The referenced answer does not exist.") : A === "variable" && !d.has(p.field) && s(x + "/field", "missing_reference", "The referenced variable does not exist."), p.op === "matches" && !It(p.value) && s(x + "/value", "invalid_pattern", "The validation pattern is not supported.");
  }, m = (p, x) => {
    if (p.action === "set_variable") {
      const w = d.get(p.key);
      w ? (p.value !== null && typeof p.value !== w || p.operation !== "set" && (w !== "number" || typeof p.value != "number")) && s(x, "invalid_variable", "The variable action has an invalid type.") : s(x + "/key", "missing_reference", "The referenced variable does not exist.");
    } else (p.action === "end" ? u : o).has(p.to) || s(x + "/to", "missing_reference", "The navigation or visibility target does not exist.");
  }, g = /* @__PURE__ */ new Map(), b = t.steps.flatMap((p) => [...p.logic ?? [], ...(p.options ?? []).flatMap((x) => x.logic ?? [])]), v = /* @__PURE__ */ new Set([...t.steps.filter((p) => p.hiddenByDefault || p.showIf).map((p) => p.id), ...b.filter((p) => p.then.action === "hide").map((p) => p.then.to)]);
  t.steps.forEach((p, x) => {
    const w = `/steps/${x}`;
    qn(p.type) || s(w + "/type", "unsupported_type", "This field type is not supported."), p.validation?.pattern !== void 0 && !It(p.validation.pattern) && s(w + "/validation/pattern", "invalid_pattern", "The validation pattern is not supported."), p.validation?.mxCheck && s(w + "/validation/mxCheck", "unsupported_validation", "MX checking is not enabled."), ["single_choice", "multi_choice"].includes(p.type) && !p.options?.length && s(w + "/options", "missing_options", "Choice fields need at least one option."), p.showIf && f(p.showIf, w + "/showIf", x - 1), [...p.logic ?? [], ...(p.options ?? []).flatMap((y) => y.logic ?? [])].forEach((y) => {
      if (y.then.action === "jump") {
        const E = g.get(p.id) ?? /* @__PURE__ */ new Set();
        E.add(y.then.to), g.set(p.id, E);
      }
    });
    const A = (y, E) => {
      y.length > 100 && s(E, "invalid_schema", "A field may have at most 100 rules."), y.forEach((B, I) => {
        f(B.if, `${E}/${I}/if`, x), m(B.then, `${E}/${I}/then`);
      });
    };
    A(p.logic ?? [], w + "/logic"), (p.options ?? []).forEach((y, E) => A(y.logic ?? [], `${w}/options/${E}/logic`)), p.options && p.options.length > 200 && s(w + "/options", "invalid_schema", "A field may have at most 200 options.");
    const S = p.validation ?? {};
    if (["rating", "scale", "nps"].includes(p.type) && (S.min !== void 0 || S.max !== void 0 || S.step !== void 0) && s(w + "/validation", "unsupported_validation", "Score fields use a fixed numeric range."), p.type === "slider") {
      const y = S.min ?? 0, E = S.max ?? 100, B = S.step ?? 1;
      (!pe(y) || !pe(E) || !pe(B) || Math.abs(Number(y)) > 1e4 || Math.abs(Number(E)) > 1e4 || Number(y) >= Number(E) || Number(B) <= 0 || Number(B) > Number(E) - Number(y)) && s(w + "/validation", "invalid_range", "Slider bounds and increment must form a valid finite range.");
    }
    for (const [y, E] of [[S.minLength, S.maxLength], [S.minSelections, S.maxSelections], [S.min, S.max]])
      y !== void 0 && E !== void 0 && typeof y == typeof E && y > E && s(w + "/validation", "invalid_range", "Minimum must not exceed maximum.");
    if (S.step !== void 0 && (!pe(S.step) || S.step <= 0) && s(w + "/validation/step", "invalid_range", "The numeric increment must be positive."), p.type !== "single_choice" && p.options?.some((y) => y.isOther) && s(w + "/options", "unsupported_other", "Other free text is only supported for single-choice fields."), t.steps[x + 1] && (v.has(p.id) || !p.logic?.some((y) => ["jump", "end"].includes(y.then.action) && "all" in y.if && !y.if.all.length))) {
      const y = g.get(p.id) ?? /* @__PURE__ */ new Set();
      y.add(t.steps[x + 1].id), g.set(p.id, y);
    }
  }), t.steps.forEach((p, x) => {
    if (r.some((A) => A.code === "duplicate_id")) return;
    const w = [...g.get(p.id) ?? []], N = /* @__PURE__ */ new Set();
    for (; w.length; ) {
      const A = w.shift();
      if (A === p.id) {
        s(`/steps/${x}/logic`, "potential_loop", "Navigation rules may revisit this step.");
        break;
      }
      N.has(A) || (N.add(A), w.push(...g.get(A) ?? []));
    }
  });
  const k = /* @__PURE__ */ new Set(), j = [0];
  for (; j.length; ) {
    const p = j.shift();
    if (k.has(p) || !t.steps[p]) continue;
    k.add(p);
    const x = t.steps[p];
    let w = !0;
    for (const N of x.logic ?? []) {
      if (N.then.action === "jump") {
        const A = o.get(N.then.to);
        A !== void 0 && j.push(A);
      }
      if ((N.then.action === "jump" || N.then.action === "end") && "all" in N.if && !N.if.all.length) {
        w = !1;
        break;
      }
    }
    for (const N of x.options ?? []) for (const A of N.logic ?? []) if (A.then.action === "jump") {
      const S = o.get(A.then.to);
      S !== void 0 && j.push(S);
    }
    (w || v.has(x.id)) && j.push(p + 1);
  }
  return t.steps.forEach((p, x) => {
    k.has(x) || s(`/steps/${x}`, "unreachable_step", "No possible navigation path reaches this step.");
  }), [...r, ...xs(t)];
}
function ht(t, r = "", s = []) {
  if (/[\x00-\x1f\x7f\\]|%(?:0[ad]|5c)/i.test(t)) return n("The address has a line break or a backslash in it.");
  if (!t || /^\/(?!\/)/.test(t)) return "";
  const a = /^https?:\/\/([^/?#]*)/i.exec(t)?.[1];
  if (a === "") return n("This is not a complete web address.");
  if (a === void 0) return n("Start the address with https://");
  if (a.includes("@")) return n("The address must not contain a user name or password.");
  if (/[{}]/.test(a)) return s.length ? "" : n("Type the website’s address in full: an answer can only fill in what comes after it.");
  let i;
  try {
    i = new URL(t.replace(/\{\{[^{}]*\}\}/g, "x"));
  } catch {
    return n("This is not a complete web address.");
  }
  return i.protocol === "http:" && !r.startsWith(`${i.origin}/`) ? n("Use an https:// address: visitors are not sent to an insecure one.") : "";
}
const Bt = ["all_answers", "meta_table", "form_title", "submission_id", "site_name", "date"];
function jt(t, r, s = []) {
  const a = /* @__PURE__ */ new Set([...r.steps.filter((o) => !hn(o.type)).map((o) => o.key), ...s]), i = t.flatMap((o) => [...(o ?? "").matchAll(/\{\{\s*([^{}]*?)\s*\}\}/g)].map((d) => d[1]));
  return [...new Set(i.filter((o) => {
    const d = o.split("|")[0].trim();
    return !/^meta:[a-z][a-z0-9_]*$/.test(d) && !a.has(d.replace(/^answer:/, ""));
  }))].map((o) => `{{${o}}}`);
}
function Be(t, r) {
  if (!t) return !1;
  if ("all" in t) return t.all.some((i) => Be(i, r));
  if ("any" in t) return t.any.some((i) => Be(i, r));
  if (t.op === "is_empty" || t.op === "is_not_empty") return !1;
  const { value: s } = t, a = (t.source ?? "answer") === "answer" ? r.steps.find((i) => i.key === t.field) : void 0;
  return (a?.type === "yes_no" || a?.type === "consent") && (t.op === "eq" || t.op === "neq") ? typeof s != "boolean" : t.op === "between" ? !Array.isArray(s) || s.length < 2 || s.includes("") : s == null || s === "" || Array.isArray(s) && !s.length;
}
function js(t) {
  const r = Tn(t), s = (a, i) => a.id !== i && [...a.logic ?? [], ...(a.options ?? []).flatMap((o) => o.logic ?? [])].some((o) => o.then.action === "show" && o.then.to === i);
  return t.steps.flatMap((a, i) => {
    const o = a.label || a.key, d = [], h = (l, f) => r.some((m) => m.code === l && m.path?.startsWith(f));
    (r.some((l) => l.code === "unreachable_step" && l.path === `/steps/${i}`) || a.hiddenByDefault && !t.steps.some((l) => s(l, a.id))) && d.push(L(n("“%s” is never asked: no path leads to it."), o)), (h("later_reference", `/steps/${i}/showIf`) || h("missing_reference", `/steps/${i}/showIf`)) && d.push(L(n("“%s” is shown only if an answer matches, but that answer is not given before it."), o)), [a.showIf, ...(a.logic ?? []).map((l) => l.if), ...(a.options ?? []).flatMap((l) => (l.logic ?? []).map((f) => f.if))].some((l) => Be(l, t)) && d.push(L(n("“%s” has a condition without a value to compare with."), o));
    const u = jt([...a.messages, a.helpText], t);
    return u.length && d.push(kt(o, u)), d;
  });
}
const kt = (t, r) => L(n("“%1$s” uses %2$s, but no question has that key: it stays empty."), t, r.join(", "));
function ks({ schema: t, settings: r }) {
  const { admin: s = [], autoresponders: a = [] } = r.notifications ?? {}, i = [...s, ...a].filter((o) => o.enabled).flatMap((o) => {
    const d = s.includes(o), h = jt([o.subject, o.body], t, d ? [...Bt, "admin_link"] : Bt);
    return [
      ...h.length ? [kt(o.subject, h)] : [],
      ...Be(o.conditions, t) ? [L(n("“%s” has a condition without a value to compare with."), o.subject)] : []
    ];
  });
  return s.some((o) => o.enabled && o.to?.length) || i.push(n("No email goes to your team: new submissions only show in the inbox.")), i;
}
function Cs(t, r = "", s = !0, a = "none") {
  const i = js(t.schema).map((l) => ({ text: l }));
  (t.settings.spam?.captcha ?? a) === "turnstile" && !s && i.push({ text: n("Cloudflare Turnstile is on for this form but does nothing yet: add the site’s keys in Settings → ChatFlow.") });
  const { showOn: o, pages: d, elsewhere: h } = t.settings.display?.launcher ?? {};
  o === "only" && !d?.length && i.push({ text: n("Show on is set to “Only these pages”, but the list is empty. Add a page address first, or choose “All pages”.") }), (o ?? "all") !== "all" && h?.show === "button" && !(h.label?.trim() && h.url) && i.push({ text: n("The button for other pages needs a label and a link before you can publish.") });
  const u = t.settings.completion?.allowedRedirectHosts ?? [];
  return t.schema.endings.forEach((l, f) => {
    const m = l.type === "redirect" ? ht(l.url ?? "", r, u) : "";
    m && i.push({ text: L(n("%1$s: visitors will not be redirected. %2$s"), K(l, f), m) });
    for (const b of l.buttons ?? []) {
      const v = b.action === "link" ? ht(b.url ?? "", r, u) : "";
      v && i.push({ text: L(n("%1$s: the button “%2$s” will not show. %3$s"), K(l, f), b.label, v) });
    }
    const g = jt([...l.messages ?? [], l.url, ...(l.buttons ?? []).flatMap((b) => [b.label, b.url])], t.schema);
    g.length && i.push({ text: kt(K(l, f), g) });
  }), [...i, ...ks(t).map((l) => ({ text: l }))];
}
function Ss({ form: t, siteUrl: r, onChange: s }) {
  const { schema: a } = t, i = t.settings.completion, o = i?.defaultEndingId ?? a.endings[0]?.id ?? "", d = (l) => s({
    ...t,
    schema: { ...a, endings: a.endings.map((f) => f.id === l.id ? l : f) }
  }), h = (l) => s({
    ...t,
    settings: { ...t.settings, completion: { ...i, defaultEndingId: o, ...l } }
  }), u = () => s({
    ...t,
    schema: { ...a, endings: [...a.endings, { id: dt("end"), type: "message", messages: [n("Thank you!")] }] }
  });
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    /* @__PURE__ */ e.jsxs(c.Card, { children: [
      /* @__PURE__ */ e.jsx(c.CardHeader, { children: /* @__PURE__ */ e.jsx(c.CardTitle, { children: n("Finishing") }) }),
      /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:grid cf:grid-cols-1 cf:gap-4 cf:sm:grid-cols-2", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(c.Label, { htmlFor: "cf-default-ending", children: n("Default ending") }),
          /* @__PURE__ */ e.jsxs(c.Select, { value: o, onValueChange: (l) => h({ defaultEndingId: l }), children: [
            /* @__PURE__ */ e.jsx(D, { path: "settings.completion", children: (l) => /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: "cf-default-ending", ...l, children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }) }),
            /* @__PURE__ */ e.jsx(c.SelectContent, { children: a.endings.map((l, f) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: l.id, children: K(l, f) }, l.id)) })
          ] }),
          /* @__PURE__ */ e.jsx("p", { className: "cf:text-[0.8125rem] cf:text-muted-foreground", children: n("Used unless a rule chooses another ending.") })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(c.Label, { htmlFor: "cf-review", children: n("After the last question") }),
          /* @__PURE__ */ e.jsxs(c.Select, { value: i?.review ?? "off", onValueChange: (l) => h({ review: l }), children: [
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
    a.endings.map((l, f) => {
      const m = ht(l.url ?? "", r, i?.allowedRedirectHosts);
      return /* @__PURE__ */ e.jsxs(c.Card, { children: [
        /* @__PURE__ */ e.jsxs(c.CardHeader, { className: "cf:flex cf:flex-row cf:items-center cf:justify-between cf:gap-2", children: [
          /* @__PURE__ */ e.jsx(c.CardTitle, { className: "cf:truncate", children: K(l, f) }),
          /* @__PURE__ */ e.jsx(
            c.Button,
            {
              variant: "ghost",
              size: "icon",
              className: "cf:size-8",
              "aria-label": L(n("Remove “%s”"), K(l, f)),
              disabled: a.endings.length <= 1,
              onClick: () => s(zn(t, l.id)),
              children: /* @__PURE__ */ e.jsx(Y, {})
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
            /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-ending-type-${l.id}`, children: n("Ending type") }),
            /* @__PURE__ */ e.jsxs(c.Select, { value: l.type, onValueChange: (g) => d({ ...l, type: g }), children: [
              /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: `cf-ending-type-${l.id}`, children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
              /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
                /* @__PURE__ */ e.jsx(c.SelectItem, { value: "message", children: n("Show a thank-you message") }),
                /* @__PURE__ */ e.jsx(c.SelectItem, { value: "redirect", children: n("Go to a page or WhatsApp") })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
            /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-ending-messages-${l.id}`, children: n("Messages (one per line)") }),
            /* @__PURE__ */ e.jsx(D, { path: `schema.endings.${l.id}.messages`, children: (g) => /* @__PURE__ */ e.jsx(
              c.Textarea,
              {
                id: `cf-ending-messages-${l.id}`,
                ...g,
                rows: 3,
                value: l.messages?.join(`
`) ?? "",
                onChange: (b) => d({ ...l, messages: b.target.value.split(`
`).slice(0, 50) })
              }
            ) })
          ] }),
          l.type === "redirect" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-ending-url-${l.id}`, children: n("Redirect URL") }),
              /* @__PURE__ */ e.jsx(D, { path: `schema.endings.${l.id}.url`, children: (g) => /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                /* @__PURE__ */ e.jsx(
                  c.Input,
                  {
                    id: `cf-ending-url-${l.id}`,
                    type: "url",
                    value: l.url ?? "",
                    placeholder: "https://",
                    ...g,
                    "aria-describedby": [`cf-ending-url-help-${l.id}`, g["aria-describedby"]].filter(Boolean).join(" "),
                    onChange: (b) => d({ ...l, url: b.target.value })
                  }
                ),
                m && !g["aria-invalid"] && /* @__PURE__ */ e.jsx("p", { role: "status", className: "cf:text-sm cf:text-destructive", children: L(n("Visitors will not be redirected. %s"), m) }),
                /* @__PURE__ */ e.jsx("p", { id: `cf-ending-url-help-${l.id}`, className: "cf:text-[0.8125rem] cf:text-muted-foreground", children: n("The submission is saved before the visitor leaves. A wa.me link opens WhatsApp with a message the visitor still sends.") })
              ] }) })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:gap-3", children: [
              /* @__PURE__ */ e.jsx(c.Switch, { id: `cf-ending-append-${l.id}`, checked: !!l.appendQuery, onCheckedChange: (g) => d({ ...l, appendQuery: g }) }),
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-ending-append-${l.id}`, children: n("Add answers to the link") })
            ] }),
            l.appendQuery && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-ending-keys-${l.id}`, children: n("Answers to add (field keys, comma separated)") }),
              /* @__PURE__ */ e.jsx(D, { path: `schema.endings.${l.id}.queryKeys`, children: (g) => /* @__PURE__ */ e.jsx(
                c.Input,
                {
                  id: `cf-ending-keys-${l.id}`,
                  ...g,
                  value: l.queryKeys?.join(", ") ?? "",
                  onChange: (b) => d({ ...l, queryKeys: b.target.value.split(",").map((v) => v.trim()).filter(Boolean).slice(0, 100) })
                }
              ) })
            ] })
          ] })
        ] })
      ] }, l.id);
    }),
    /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", className: "cf:self-start", disabled: a.endings.length >= 20, onClick: u, children: [
      /* @__PURE__ */ e.jsx(z, {}),
      " ",
      n("Add ending")
    ] })
  ] });
}
function Me({ label: t, value: r, validate: s, onCommit: a, help: i, path: o }) {
  const d = _.useId(), h = Z(o), [u, l] = _.useState(r), [f, m] = _.useState("");
  _.useEffect(() => {
    l(r), m("");
  }, [r]);
  const g = () => {
    if (u === r) return;
    const b = s(u);
    m(b), b || a(u);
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
        onChange: (b) => l(b.target.value),
        onBlur: g,
        onKeyDown: (b) => {
          b.key === "Enter" && g(), b.key === "Escape" && (l(r), m(""));
        }
      }
    ),
    /* @__PURE__ */ e.jsx("p", { id: `${d}-help`, className: f ? "cf:text-sm cf:text-destructive" : "cf:text-[0.8125rem] cf:text-muted-foreground", children: f || i }),
    !f && h.error
  ] });
}
const Ns = [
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
function mt(t) {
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
function En(t) {
  return { answer: n("Answer"), variable: n("Form variable"), hidden: n("Hidden value"), url: n("URL parameter") }[t];
}
function Ne(t) {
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
const gt = (t) => t === "is_empty" || t === "is_not_empty", re = (t) => t === "in" || t === "not_in", De = (t) => t === "between";
function ue(t) {
  return "field" in t;
}
function _e(t) {
  return t.steps.filter((r) => !hn(r.type));
}
const pt = (t) => t?.type === "yes_no" || t?.type === "consent";
function ee(t, r) {
  const s = _e(t), a = s.find((i) => i.id === r || i.key === r) ?? s[0] ?? t.steps[0];
  return { field: a?.key ?? "field", source: "answer", op: "eq", value: pt(a) ? !0 : "" };
}
function Ts(t, r) {
  return { if: { all: [ee(t, r)] }, then: mn(t, "jump", r) };
}
function In(t, r) {
  if (Array.isArray(t)) return t.map((a) => In(a, r)).join(", ");
  if (typeof t == "boolean") return t ? n("Yes") : n("No");
  const s = r?.options?.find((a) => a.value === t);
  return s ? s.label : t == null ? "" : String(t);
}
function Ae(t, r) {
  if ("all" in t || "any" in t) {
    const o = "all" in t ? t.all : t.any;
    return o.length ? o.map((h) => ue(h) ? Ae(h, r) : `(${Ae(h, r)})`).join("all" in t ? ` ${n("and")} ` : ` ${n("or")} `) : n("always");
  }
  const s = t.source ?? "answer", a = s === "answer" ? r.steps.find((o) => o.key === t.field) : void 0, i = s === "answer" ? a?.label || t.field : `${En(s)} ${t.field}`;
  return gt(t.op) ? `${i} ${mt(t.op)}` : `${i} ${mt(t.op)} ${In(t.value, a)}`;
}
function Es(t, r) {
  if (t.action === "set_variable") {
    const a = t.operation === "add" ? "+" : t.operation === "subtract" ? "−" : "=";
    return `${Ne("set_variable")} ${t.key} ${a} ${String(t.value)}`;
  }
  if (t.action === "end") {
    const a = r.endings.findIndex((i) => i.id === t.to);
    return a >= 0 ? L(n("End with ending %d"), a + 1) : `${Ne("end")} ${t.to}`;
  }
  const s = r.steps.find((a) => a.id === t.to);
  return `${Ne(t.action)} ${s ? s.label || s.key : t.to}`;
}
const Is = 50;
function Bs({ at: t, schema: r, rules: s, onChange: a, after: i, actions: o = ["jump", "show", "hide", "require", "unrequire", "end", "set_variable"] }) {
  const d = (h, u) => a(s.map((l, f) => f === h ? u : l));
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3", children: [
    s.map((h, u) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3 cf:border-t cf:pt-4", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
        /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("If") }),
        /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", className: "cf:size-8", "aria-label": L(n("Remove rule %d"), u + 1), onClick: () => a(s.filter((l, f) => f !== u)), children: /* @__PURE__ */ e.jsx(Y, {}) })
      ] }),
      /* @__PURE__ */ e.jsx(ve, { at: `${t}.${u}.if`, schema: r, value: h.if, onChange: (l) => d(u, { ...h, if: l }) }),
      /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("Then") }),
      /* @__PURE__ */ e.jsx(As, { at: `${t}.${u}.then`, schema: r, value: h.then, actions: o, after: i, onChange: (l) => d(u, { ...h, then: l }) })
    ] }, u)),
    /* @__PURE__ */ e.jsx(D, { path: t, exact: !0 }),
    /* @__PURE__ */ e.jsxs(
      c.Button,
      {
        variant: "outline",
        size: "sm",
        className: "cf:self-start",
        disabled: s.length >= Is || !r.steps.length,
        onClick: () => a([...s, Ts(r, i)]),
        children: [
          /* @__PURE__ */ e.jsx(z, {}),
          " ",
          n("Add rule")
        ]
      }
    )
  ] });
}
function ve({ at: t, schema: r, value: s, onChange: a, near: i, depth: o = 0 }) {
  const d = ue(s) ? { all: [s] } : s, h = "any" in d ? "any" : "all", u = "any" in d ? d.any : d.all, l = (f) => a(h === "any" ? { any: f } : { all: f });
  return /* @__PURE__ */ e.jsxs("div", { className: `cf:flex cf:flex-col cf:gap-2 ${o ? "cf:rounded-md cf:border-l-2 cf:pl-3" : ""}`, children: [
    u.length > 1 && /* @__PURE__ */ e.jsxs(c.Select, { value: h, onValueChange: (f) => a(f === "any" ? { any: u } : { all: u }), children: [
      /* @__PURE__ */ e.jsx(c.SelectTrigger, { className: "cf:w-48", "aria-label": n("Applies when"), children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
      /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
        /* @__PURE__ */ e.jsx(c.SelectItem, { value: "all", children: n("All of these are true") }),
        /* @__PURE__ */ e.jsx(c.SelectItem, { value: "any", children: n("Any of these is true") })
      ] })
    ] }),
    u.map((f, m) => {
      const g = ue(s) ? t : `${t}.${h}.${m}`;
      return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-start cf:gap-2", children: [
        /* @__PURE__ */ e.jsx("div", { className: "cf:min-w-0 cf:flex-1", children: ue(f) ? /* @__PURE__ */ e.jsx(_s, { at: g, schema: r, value: f, onChange: (b) => l(u.map((v, k) => k === m ? b : v)) }) : /* @__PURE__ */ e.jsx(ve, { at: g, schema: r, value: f, near: i, depth: o + 1, onChange: (b) => l(u.map((v, k) => k === m ? b : v)) }) }),
        /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", className: "cf:size-8 cf:shrink-0", "aria-label": L(n("Remove condition %d"), m + 1), onClick: () => l(u.filter((b, v) => v !== m)), children: /* @__PURE__ */ e.jsx(Y, {}) })
      ] }, m);
    }),
    !ue(s) && /* @__PURE__ */ e.jsx(D, { path: t, exact: !0 }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-2", children: [
      /* @__PURE__ */ e.jsxs(c.Button, { variant: "ghost", size: "sm", onClick: () => l([...u, ee(r, i)]), children: [
        /* @__PURE__ */ e.jsx(z, {}),
        " ",
        n("Condition")
      ] }),
      o < 2 && /* @__PURE__ */ e.jsxs(c.Button, { variant: "ghost", size: "sm", onClick: () => l([...u, { any: [ee(r, i)] }]), children: [
        /* @__PURE__ */ e.jsx(z, {}),
        " ",
        n("Group")
      ] })
    ] }),
    !u.length && /* @__PURE__ */ e.jsx("p", { className: "cf:text-[0.8125rem] cf:text-muted-foreground", children: n("No conditions: the rule always applies.") })
  ] });
}
function _s({ at: t, schema: r, value: s, onChange: a }) {
  const i = s.source ?? "answer", o = i === "answer" ? r.steps.find((l) => l.key === s.field) : void 0, d = o?.options?.length ? o.options : null, h = Z(`${t}.field`), u = Z(`${t}.value`);
  return (
    // Sized by the inspector it stands in, not by the window: four columns only when there is room for them.
    /* @__PURE__ */ e.jsxs("div", { className: "cf:@container cf:flex cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-1 cf:gap-2 cf:@sm:grid-cols-2 cf:@2xl:grid-cols-[8rem_minmax(0,1fr)_10rem_minmax(0,1fr)]", children: [
        /* @__PURE__ */ e.jsxs(c.Select, { value: i, onValueChange: (l) => {
          const f = l, m = f === "answer" ? _e(r)[0]?.key : f === "variable" ? r.variables?.[0]?.key : "";
          a({ ...s, source: f, field: m ?? "", value: "" });
        }, children: [
          /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Compare"), children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
          /* @__PURE__ */ e.jsx(c.SelectContent, { children: ["answer", "variable", "hidden", "url"].map((l) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: l, children: En(l) }, l)) })
        ] }),
        i === "answer" || i === "variable" ? /* @__PURE__ */ e.jsxs(c.Select, { value: s.field, onValueChange: (l) => a({ ...s, field: l, value: re(s.op) || De(s.op) ? [] : i === "answer" ? ee(r, l).value : "" }), children: [
          /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": i === "answer" ? n("Question") : n("Form variable"), ...h.field, children: /* @__PURE__ */ e.jsx(c.SelectValue, { placeholder: n("Choose…") }) }),
          /* @__PURE__ */ e.jsx(c.SelectContent, { children: i === "answer" ? r.steps.filter((l) => _e(r).includes(l) || l.key === s.field).map((l) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: l.key, children: l.label || l.key }, l.id)) : (r.variables ?? []).map((l) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: l.key, children: l.key }, l.key)) })
        ] }) : /* @__PURE__ */ e.jsx(
          c.Input,
          {
            "aria-label": n("Name"),
            ...h.field,
            value: s.field,
            placeholder: i === "url" ? "utm_source" : "field_key",
            onChange: (l) => a({ ...s, field: l.target.value })
          }
        ),
        /* @__PURE__ */ e.jsxs(c.Select, { value: s.op, onValueChange: (l) => {
          const f = l;
          a({ ...s, op: f, value: gt(f) ? void 0 : re(f) || De(f) ? [] : pt(o) ? !0 : "" });
        }, children: [
          /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Operator"), children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
          /* @__PURE__ */ e.jsx(c.SelectContent, { children: Ns.map((l) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: l, children: mt(l) }, l)) })
        ] }),
        !gt(s.op) && (De(s.op) ? /* @__PURE__ */ e.jsx("div", { className: "cf:grid cf:grid-cols-2 cf:gap-2", children: [0, 1].map((l) => /* @__PURE__ */ e.jsx(
          c.Input,
          {
            "aria-label": l ? n("To") : n("From"),
            ...u.field,
            value: String((Array.isArray(s.value) ? s.value : [])[l] ?? ""),
            onChange: (f) => {
              const m = [...Array.isArray(s.value) ? s.value : [], "", ""].slice(0, 2);
              m[l] = bt(f.target.value), a({ ...s, value: m });
            }
          },
          l
        )) }) : d && !re(s.op) ? /* @__PURE__ */ e.jsxs(c.Select, { value: String(s.value ?? ""), onValueChange: (l) => a({ ...s, value: l }), children: [
          /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Value"), ...u.field, children: /* @__PURE__ */ e.jsx(c.SelectValue, { placeholder: n("Choose…") }) }),
          /* @__PURE__ */ e.jsx(c.SelectContent, { children: d.map((l) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: l.value, children: l.label }, l.id)) })
        ] }) : pt(o) && !re(s.op) ? /* @__PURE__ */ e.jsxs(c.Select, { value: typeof s.value == "boolean" ? String(s.value) : "", onValueChange: (l) => a({ ...s, value: l === "true" }), children: [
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
            value: Array.isArray(s.value) ? s.value.join(", ") : String(s.value ?? ""),
            placeholder: re(s.op) ? n("a, b, c") : "",
            onChange: (l) => a({
              ...s,
              value: re(s.op) ? l.target.value.split(",").map((f) => f.trim()).filter(Boolean) : bt(l.target.value)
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
function bt(t) {
  return t.trim() !== "" && Number.isFinite(Number(t)) && !/^0\d/.test(t.trim()) ? Number(t) : t;
}
function As({ at: t, schema: r, value: s, actions: a, after: i, onChange: o }) {
  const d = (l) => {
    l === "set_variable" ? o({ action: l, key: r.variables?.[0]?.key ?? "", operation: "set", value: "" }) : l !== "end" && "to" in s && s.action !== "end" ? o({ action: l, to: s.to }) : o(mn(r, l, i));
  }, { field: h, error: u } = Z(t);
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-1 cf:gap-2 cf:sm:grid-cols-[10rem_minmax(0,1fr)]", children: [
      /* @__PURE__ */ e.jsxs(c.Select, { value: s.action, onValueChange: (l) => d(l), children: [
        /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Action"), children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
        /* @__PURE__ */ e.jsx(c.SelectContent, { children: a.map((l) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: l, children: Ne(l) }, l)) })
      ] }),
      s.action === "set_variable" ? /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-3 cf:gap-2", children: [
        /* @__PURE__ */ e.jsxs(c.Select, { value: s.key, onValueChange: (l) => o({ ...s, key: l }), children: [
          /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Form variable"), ...h, children: /* @__PURE__ */ e.jsx(c.SelectValue, { placeholder: n("Form variable") }) }),
          /* @__PURE__ */ e.jsx(c.SelectContent, { children: (r.variables ?? []).map((l) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: l.key, children: l.key }, l.key)) })
        ] }),
        /* @__PURE__ */ e.jsxs(c.Select, { value: s.operation, onValueChange: (l) => o({ ...s, operation: l }), children: [
          /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Operation"), children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
          /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
            /* @__PURE__ */ e.jsx(c.SelectItem, { value: "set", children: n("to") }),
            /* @__PURE__ */ e.jsx(c.SelectItem, { value: "add", children: n("plus") }),
            /* @__PURE__ */ e.jsx(c.SelectItem, { value: "subtract", children: n("minus") })
          ] })
        ] }),
        /* @__PURE__ */ e.jsx(c.Input, { "aria-label": n("Value"), value: String(s.value ?? ""), onChange: (l) => o({ ...s, value: bt(l.target.value) }) })
      ] }) : /* @__PURE__ */ e.jsxs(c.Select, { value: s.to, onValueChange: (l) => o({ ...s, to: l }), children: [
        /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Target"), ...h, children: /* @__PURE__ */ e.jsx(c.SelectValue, { placeholder: n("Choose…") }) }),
        /* @__PURE__ */ e.jsx(c.SelectContent, { children: s.action === "end" ? r.endings.map((l, f) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: l.id, children: K(l, f) }, l.id)) : r.steps.map((l) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: l.id, children: l.label || l.key }, l.id)) })
      ] })
    ] }),
    u
  ] });
}
const $s = () => [
  { value: "all", label: n("All pages") },
  { value: "only", label: n("Only these pages") },
  { value: "except", label: n("All pages except these") }
], Ms = () => n("/ is the homepage, /pricing is one page, /blog/* is /blog and everything under it. Each language has its own address: add both /pricing and /en/pricing."), Ls = () => [
  { value: "nothing", label: n("Nothing") },
  { value: "button", label: n("Custom button") }
], Ps = () => [
  { value: "whatsapp", label: n("WhatsApp") },
  { value: "phone", label: n("Phone") },
  { value: "email", label: n("Email") },
  { value: "chat", label: n("Chat bubble") },
  { value: "none", label: n("No icon, show the label") }
], Rs = 80, Ds = () => n("With an icon, visitors see the label when they point at the button, and screen readers read it out."), Fs = () => n("For example https://wa.me/6281234567890, tel:+6281234567890, mailto:hello@example.com, or a page on this site such as /contact.");
function qs(t) {
  return !t || /^(?:\/(?!\/)[^\\\s\x00-\x1f]*|https:\/\/[^/?#\s@\\]+(?:[/?#][^\s\\\x00-\x1f]*)?|mailto:[^\s\\\x00-\x1f]+|tel:[+0-9().\s-]{3,40})$/i.test(t) ? "" : n("This link can’t be used. Start it with https://, tel: or mailto:, or with / for a page on this site.");
}
const _t = 100, Os = 500;
function Us(t) {
  const r = t.trim(), s = r.replace(/^https?:\/\/[^/?#]+/i, ""), a = s.replace(/[?#].*$/s, "") || (s === r ? "" : "/");
  return a.length > Os || !/^\/(?!\/)[^*\\\x00-\x1f]*$/.test(a.replace(/\/\*\/*$/, "/")) ? null : a.replace(/\/+$/, "") || "/";
}
function zs(t) {
  const r = /* @__PURE__ */ new Set();
  for (const s of t.split(`
`).filter((a) => a.trim())) {
    const a = Us(s);
    if (!a) return { pages: [], problem: L(n("“%s” is not a page address. Write it like /pricing or /blog/*, or paste the full link."), s.trim()) };
    r.add(a);
  }
  return r.size > _t ? { pages: [], problem: L(n("The list can hold up to %d pages."), _t) } : { pages: [...r], problem: "" };
}
function Vs(t) {
  const r = /^([+-])(\d{2}):(\d{2})$/.exec(t);
  return r ? (r[1] === "-" ? -1 : 1) * (Number(r[2]) * 60 + Number(r[3])) : null;
}
function xt(t, r) {
  const s = Vs(t);
  if (s !== null) return s;
  try {
    const a = Object.fromEntries(
      new Intl.DateTimeFormat("en-US", { timeZone: t, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }).formatToParts(new Date(r)).map((o) => [o.type, o.value])
    ), i = Date.UTC(Number(a.year), Number(a.month) - 1, Number(a.day), Number(a.hour), Number(a.minute), Number(a.second));
    return Math.round((i - Math.floor(r / 1e3) * 1e3) / 6e4);
  } catch {
    return 0;
  }
}
function Hs(t, r = "UTC") {
  const s = t ? Date.parse(t) : NaN;
  return Number.isNaN(s) ? "" : new Date(s + xt(r, s) * 6e4).toISOString().slice(0, 16);
}
function Ks(t, r = "UTC") {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(t)) return null;
  const s = Date.parse(`${t}:00Z`);
  if (Number.isNaN(s)) return null;
  let a = s - xt(r, s) * 6e4;
  return a = s - xt(r, a) * 6e4, new Date(a).toISOString().replace(".000Z", "Z");
}
function Ct(t) {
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
function Ws(t) {
  const r = [
    { label: n("Basic"), types: ["statement", "short_text", "long_text", "email", "phone", "number", "date"] },
    { label: n("Choices"), types: ["single_choice", "multi_choice", "yes_no", "consent"] },
    { label: n("Ratings"), types: ["rating", "scale", "nps", "slider"] },
    { label: n("Advanced"), types: ["address", "media", "file_upload", "calculated", "hidden", "summary"] }
  ], s = new Set(r.flatMap((a) => a.types));
  return [
    ...r.map((a) => ({ ...a, types: a.types.filter((i) => t.includes(i)) })),
    { label: n("Other"), types: t.filter((a) => !s.has(a)) }
  ].filter((a) => a.types.length > 0);
}
function Bn(t) {
  return !["statement", "summary", "media", "hidden", "calculated"].includes(t);
}
const je = ["short_text", "long_text", "email", "phone"];
function Ys() {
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
    { path: "validation.minLength", label: n("Minimum length"), kind: "number", section: "validation", min: 0, types: je },
    { path: "validation.maxLength", label: n("Maximum length"), kind: "number", section: "validation", min: 0, max: 1e5, types: je },
    {
      path: "validation.format",
      label: n("Format"),
      kind: "select",
      section: "validation",
      types: je,
      fallback: "text",
      options: () => [{ value: "text", label: n("Any text") }, { value: "url", label: n("URL") }, { value: "email", label: n("Email address") }]
    },
    { path: "validation.pattern", label: n("Custom pattern (regular expression)"), kind: "text", section: "validation", types: je },
    { path: "validation.min", label: n("Minimum"), kind: "number", section: "validation", types: ["number", "slider"] },
    { path: "validation.max", label: n("Maximum"), kind: "number", section: "validation", types: ["number", "slider"] },
    { path: "validation.step", label: n("Increment"), kind: "number", section: "validation", types: ["number", "slider"] },
    { path: "settings.unit", label: n("Unit suffix"), kind: "text", section: "validation", types: ["number", "slider"] },
    { path: "validation.min", label: n("Earliest date"), kind: "date", section: "validation", types: ["date"] },
    { path: "validation.max", label: n("Latest date"), kind: "date", section: "validation", types: ["date"] },
    { path: "validation.minAge", label: n("Minimum age (years)"), kind: "number", section: "validation", min: 0, max: 150, types: ["date"] },
    { path: "validation.minSelections", label: n("Minimum selections"), kind: "number", section: "validation", min: 0, types: ["multi_choice"] },
    { path: "validation.maxSelections", label: n("Maximum selections"), kind: "number", section: "validation", min: 0, types: ["multi_choice"] },
    { path: "validation.maxBytes", label: n("Maximum file size in bytes (up to 5 MiB)"), kind: "number", section: "validation", min: 1, max: 5242880, types: ["file_upload"] },
    { path: "validation.mimeTypes", label: n("Allowed types (image/png, image/jpeg, application/pdf)"), kind: "list", section: "validation", types: ["file_upload"] },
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
function Te(t, r) {
  return Ys().filter((s) => s.section === r && (s.types === "all" || (s.types === "input" ? Bn(t) : s.types.includes(t))));
}
function St(t, r) {
  return r.split(".").reduce((s, a) => s && typeof s == "object" ? s[a] : void 0, t);
}
function Gs(t, r, s) {
  const a = r.split("."), i = (o, d) => {
    const h = { ...o ?? {} }, u = a[d];
    if (d === a.length - 1)
      s === void 0 || s === "" ? delete h[u] : h[u] = s;
    else {
      const l = i(h[u], d + 1);
      l && Object.keys(l).length ? h[u] = l : delete h[u];
    }
    return h;
  };
  return i(t, 0);
}
const le = "__inherit";
function Ee({ target: t, setting: r, at: s, onChange: a }) {
  const i = _.useId(), o = s ? `${s}.${r.path}` : r.path, { field: d, error: h } = Z(o), u = St(t, r.path), l = u ?? r.fallback, f = (j) => a(Gs(t, r.path, j)), m = r.help?.(), g = r.inherited?.(), b = g === void 0 ? "" : typeof g == "boolean" ? g ? n("Yes") : n("No") : r.options?.().find((j) => j.value === g)?.label ?? String(g), v = L(n("Site default (%s)"), b || n("empty"));
  if (r.kind === "toggle" && r.inherited)
    return /* @__PURE__ */ e.jsx(At, { id: i, label: r.label, help: m, error: h, children: /* @__PURE__ */ e.jsxs(c.Select, { value: u === void 0 ? le : u ? "on" : "off", onValueChange: (j) => f(j === le ? void 0 : j === "on"), children: [
      /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: i, ...d, children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
      /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
        /* @__PURE__ */ e.jsx(c.SelectItem, { value: le, children: v }),
        /* @__PURE__ */ e.jsx(c.SelectItem, { value: "on", children: n("Yes") }),
        /* @__PURE__ */ e.jsx(c.SelectItem, { value: "off", children: n("No") })
      ] })
    ] }) });
  if (r.kind === "toggle") {
    const j = r.invert ? l === !1 : !!l;
    return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-start cf:gap-3", children: [
      /* @__PURE__ */ e.jsx(c.Switch, { id: i, ...d, checked: j, onCheckedChange: (p) => f(r.invert ? !p : p) }),
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1", children: [
        /* @__PURE__ */ e.jsx(c.Label, { htmlFor: i, children: r.label }),
        m && /* @__PURE__ */ e.jsx("p", { id: `${i}-help`, className: "cf:text-[0.8125rem] cf:text-muted-foreground", children: m }),
        h
      ] })
    ] });
  }
  if (r.kind === "checklist") {
    const j = Array.isArray(l) ? l : [];
    return /* @__PURE__ */ e.jsxs("fieldset", { className: "cf:flex cf:flex-col cf:gap-2", children: [
      /* @__PURE__ */ e.jsx("legend", { className: "cf:mb-1 cf:text-sm cf:font-medium", children: r.label }),
      r.options?.().map((p) => /* @__PURE__ */ e.jsxs("label", { className: "cf:flex cf:items-center cf:gap-2 cf:text-sm", children: [
        /* @__PURE__ */ e.jsx(
          c.Checkbox,
          {
            checked: j.includes(p.value),
            onCheckedChange: (x) => f(x ? [...j.filter((w) => w !== p.value), p.value] : j.filter((w) => w !== p.value))
          }
        ),
        p.label
      ] }, p.value)),
      h
    ] });
  }
  if (r.kind === "link")
    return /* @__PURE__ */ e.jsx(Me, { label: r.label, path: o, value: String(u ?? ""), validate: (j) => r.validate?.(j.trim()) ?? "", onCommit: (j) => f(j.trim()), ...m ? { help: m } : {} });
  const k = r.inherited ? v : r.fallback !== void 0 && typeof r.fallback != "object" ? String(r.fallback) : void 0;
  return /* @__PURE__ */ e.jsx(At, { id: i, label: r.label, help: m, error: h, children: r.kind === "select" ? /* @__PURE__ */ e.jsxs(c.Select, { value: u === void 0 && r.inherited ? le : String(l ?? ""), onValueChange: (j) => f(j === le ? void 0 : j), children: [
    /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: i, ...d, children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
    /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
      r.inherited && /* @__PURE__ */ e.jsx(c.SelectItem, { value: le, children: v }),
      r.options?.().map((j) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: j.value, children: j.label }, j.value))
    ] })
  ] }) : r.kind === "textarea" ? /* @__PURE__ */ e.jsx(c.Textarea, { id: i, ...d, rows: 3, value: String(u ?? ""), placeholder: k, onChange: (j) => f(j.target.value) }) : r.kind === "pages" ? /* @__PURE__ */ e.jsx(Js, { id: i, field: d, pages: Array.isArray(u) ? u : [], onChange: f }) : r.kind === "number" ? /* @__PURE__ */ e.jsx(Qs, { id: i, field: d, value: typeof u == "number" ? u : void 0, placeholder: k, min: r.min, max: r.max, onChange: f }) : r.kind === "date" || r.kind === "datetime" ? /* @__PURE__ */ e.jsx(
    c.DatePicker,
    {
      id: i,
      withTime: r.kind === "datetime",
      invalid: d["aria-invalid"],
      "aria-describedby": [m && `${i}-help`, d["aria-describedby"]].filter(Boolean).join(" ") || void 0,
      value: typeof u != "string" ? null : r.kind === "date" ? u : Hs(u, r.timezone),
      onChange: (j) => f(j && r.kind === "datetime" ? Ks(j, r.timezone) ?? void 0 : j ?? void 0)
    }
  ) : r.kind === "list" ? /* @__PURE__ */ e.jsx(
    c.Input,
    {
      id: i,
      ...d,
      value: Array.isArray(u) ? u.join(", ") : "",
      onChange: (j) => f(j.target.value.split(",").map((p) => p.trim()).filter(Boolean))
    }
  ) : r.kind === "color" ? /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-2", children: [
    /* @__PURE__ */ e.jsx(
      "input",
      {
        type: "color",
        "aria-label": L(n("%s colour picker"), r.label),
        className: "cf:h-9 cf:w-12 cf:shrink-0 cf:cursor-pointer cf:rounded-md cf:border cf:bg-transparent cf:disabled:cursor-not-allowed cf:disabled:opacity-50",
        style: /^#[0-9a-f]{6}$/i.test(String(u ?? "")) ? void 0 : { opacity: 0.35 },
        value: /^#[0-9a-f]{6}$/i.test(String(u ?? "")) ? String(u) : "#ffffff",
        onChange: (j) => f(j.target.value)
      }
    ),
    /* @__PURE__ */ e.jsx(c.Input, { id: i, ...d, value: String(u ?? ""), placeholder: k ?? n("Default"), onChange: (j) => f(j.target.value) })
  ] }) : /* @__PURE__ */ e.jsx(
    c.Input,
    {
      id: i,
      ...d,
      value: String(u ?? ""),
      placeholder: k,
      maxLength: r.max,
      onChange: (j) => f(r.upper ? j.target.value.toUpperCase() : j.target.value)
    }
  ) });
}
function At({ id: t, label: r, help: s, error: a, children: i }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(c.Label, { htmlFor: t, children: r }),
    i,
    s && /* @__PURE__ */ e.jsx("p", { id: `${t}-help`, className: "cf:text-[0.8125rem] cf:text-muted-foreground", children: s }),
    a
  ] });
}
function Js({ id: t, field: r, pages: s, onChange: a }) {
  const i = s.join(`
`), [o, d] = _.useState(i), [h, u] = _.useState("");
  _.useEffect(() => {
    d(i), u("");
  }, [i]);
  const l = () => {
    const f = zs(o);
    u(f.problem), !f.problem && (d(f.pages.join(`
`)), f.pages.join(`
`) !== i && a(f.pages.length ? f.pages : void 0));
  };
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(
      c.Textarea,
      {
        id: t,
        rows: 4,
        value: o,
        placeholder: `/
/pricing
/blog/*`,
        spellCheck: !1,
        autoCapitalize: "none",
        ...r,
        ...h ? { "aria-invalid": !0, "aria-describedby": `${t}-problem` } : {},
        onChange: (f) => d(f.target.value),
        onBlur: l
      }
    ),
    h && /* @__PURE__ */ e.jsx("p", { id: `${t}-problem`, role: "alert", className: "cf:text-sm cf:text-destructive", children: h })
  ] });
}
function Qs({ id: t, field: r, value: s, placeholder: a, min: i, max: o, onChange: d }) {
  const [h, u] = _.useState(s === void 0 ? "" : String(s));
  return _.useEffect(() => u(s === void 0 ? "" : String(s)), [s]), /* @__PURE__ */ e.jsx(
    c.Input,
    {
      id: t,
      ...r,
      type: "number",
      inputMode: "decimal",
      value: h,
      placeholder: a,
      min: i,
      max: o,
      onChange: (l) => {
        u(l.target.value), l.target.value === "" ? d(void 0) : Number.isFinite(Number(l.target.value)) && d(Number(l.target.value));
      }
    }
  );
}
const Xs = /^[a-z][a-z0-9_]{0,63}$/, Fe = 200;
function Zs({ step: t, schema: r, reservedValues: s, onChange: a, onRenameKey: i, onRenameOption: o, actions: d }) {
  const h = Bn(t.type), u = Te(t.type, "validation"), l = `schema.steps.${t.id}`, { problems: f } = _.useContext(te), m = (b) => ({
    storageKey: `chatflow:question:${b}`,
    titleClassName: "cf:text-base",
    contentClassName: "cf:flex cf:flex-col cf:gap-4",
    defaultOpen: b === "content",
    hasErrors: f.some((v) => v.stepId === t.id && v.part === b)
  }), g = (t.logic?.length ?? 0) + (t.showIf ? 1 : 0);
  return /* @__PURE__ */ e.jsxs(c.CollapsibleCardGroup, { className: "cf:gap-6", children: [
    /* @__PURE__ */ e.jsxs(c.CollapsibleCard, { ...m("content"), title: t.label || t.key, description: Ct(t.type), headerAction: /* @__PURE__ */ e.jsx(U, { children: d }), children: [
      /* @__PURE__ */ e.jsx(D, { path: `${l}.type` }),
      /* @__PURE__ */ e.jsxs(U, { children: [
        /* @__PURE__ */ e.jsx(ta, { step: t, onChange: a }),
        h && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:gap-3", children: [
          /* @__PURE__ */ e.jsx(
            c.Switch,
            {
              id: `cf-required-${t.id}`,
              checked: t.required || t.type === "consent",
              disabled: t.type === "consent",
              onCheckedChange: (b) => a({ ...t, required: b })
            }
          ),
          /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-required-${t.id}`, children: n("Required") })
        ] }),
        Te(t.type, "content").map((b) => /* @__PURE__ */ e.jsx(Ee, { at: l, target: t, setting: b, onChange: a }, b.path)),
        (t.type === "single_choice" || t.type === "multi_choice") && /* @__PURE__ */ e.jsx(na, { step: t, schema: r, reservedValues: s, onChange: a, onRenameOption: o }),
        ["rating", "scale", "nps"].includes(t.type) && /* @__PURE__ */ e.jsx("p", { className: "cf:text-[0.8125rem] cf:text-muted-foreground", children: n("Rating: 1–5, scale: 1–10, NPS: 0–10. Answers are stored as numbers.") })
      ] })
    ] }),
    u.length > 0 && /* @__PURE__ */ e.jsx(c.CollapsibleCard, { ...m("validation"), title: n("Validation"), children: /* @__PURE__ */ e.jsx(U, { children: u.map((b) => /* @__PURE__ */ e.jsx(Ee, { at: l, target: t, setting: b, onChange: a }, `${b.path}-${b.label}`)) }) }),
    /* @__PURE__ */ e.jsx(c.CollapsibleCard, { ...m("logic"), title: g ? `${n("Rules")} · ${g}` : n("Rules"), children: /* @__PURE__ */ e.jsxs(U, { children: [
      /* @__PURE__ */ e.jsx(ea, { step: t, schema: r, onChange: a }),
      /* @__PURE__ */ e.jsx("h3", { className: "cf:mt-2 cf:text-sm cf:font-medium", children: n("After the answer") }),
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-[0.8125rem] cf:text-muted-foreground", children: n("Rules run after this question is answered, in order. A choice can also lead somewhere on its own (option → More).") }),
      /* @__PURE__ */ e.jsx(Bs, { at: `${l}.logic`, schema: r, rules: t.logic ?? [], after: t.id, onChange: (b) => a({ ...t, logic: b }) })
    ] }) }),
    /* @__PURE__ */ e.jsx(c.CollapsibleCard, { ...m("advanced"), title: n("Advanced"), children: /* @__PURE__ */ e.jsxs(U, { children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
        /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-label-${t.id}`, children: n("Label") }),
        /* @__PURE__ */ e.jsx(D, { path: `${l}.label`, children: (b) => /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsx(c.Input, { id: `cf-label-${t.id}`, ...b, value: t.label, onChange: (v) => a({ ...t, label: v.target.value }) }),
          /* @__PURE__ */ e.jsx("p", { className: "cf:text-[0.8125rem] cf:text-muted-foreground", children: n("How the question is named in the inbox, exports and emails. Follows the first message until you change it.") })
        ] }) })
      ] }),
      /* @__PURE__ */ e.jsx(
        Me,
        {
          label: n("Field key"),
          path: `${l}.key`,
          value: t.key,
          onCommit: i,
          validate: (b) => Xs.test(b) ? r.steps.some((v) => v.id !== t.id && v.key === b) ? n("Another field already uses this key.") : "" : n("Start with a lowercase letter; use only lowercase letters, numbers and underscores (64 max)."),
          help: n("Applied when you leave the field. Rules, merge tags, formulas and notifications that use the old key are updated.")
        }
      ),
      Te(t.type, "advanced").map((b) => /* @__PURE__ */ e.jsx(Ee, { at: l, target: t, setting: b, onChange: a }, b.path))
    ] }) })
  ] });
}
function ea({ step: t, schema: r, onChange: s }) {
  const a = r.steps.findIndex((u) => u.id === t.id), i = r.steps.filter((u, l) => l < a || Vn(t.showIf, u.key)), o = { ...r, steps: i }, d = _e(o).at(-1)?.id, h = (u) => s(Kn(t, u));
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3 cf:border-t cf:pt-4", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:gap-3", children: [
      /* @__PURE__ */ e.jsx(
        c.Switch,
        {
          id: `cf-show-if-${t.id}`,
          checked: !!t.showIf,
          disabled: !t.showIf && !d,
          onCheckedChange: (u) => h(u ? { all: [ee(o, d)] } : null)
        }
      ),
      /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-show-if-${t.id}`, children: n("Show this question only if…") })
    ] }),
    t.showIf ? /* @__PURE__ */ e.jsx(ve, { at: `schema.steps.${t.id}.showIf`, schema: o, value: t.showIf, near: d, onChange: (u) => h(ue(u) || ("any" in u ? u.any : u.all).length ? u : null) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-[0.8125rem] cf:text-muted-foreground", children: d ? n("Off: every visitor who gets here is asked.") : n("Add a question before this one to use its answer here.") })
  ] });
}
function ta({ step: t, onChange: r }) {
  const s = (a) => r(Hn(t, a));
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3", children: [
    t.messages.map((a, i) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
        /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-message-${t.id}-${i}`, children: t.messages.length > 1 ? L(n("Message %d"), i + 1) : n("Bot message") }),
        t.messages.length > 1 && /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "sm", className: "cf:h-7 cf:text-destructive", "aria-label": L(n("Remove message %d"), i + 1), onClick: () => s(t.messages.filter((o, d) => d !== i)), children: n("Remove") })
      ] }),
      /* @__PURE__ */ e.jsx(D, { path: `schema.steps.${t.id}.messages.${i}`, children: (o) => /* @__PURE__ */ e.jsx(
        c.Textarea,
        {
          id: `cf-message-${t.id}-${i}`,
          ...o,
          rows: 2,
          value: a,
          onChange: (d) => s(t.messages.map((h, u) => u === i ? d.target.value : h))
        }
      ) })
    ] }, i)),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between cf:gap-2", children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-[0.8125rem] cf:text-muted-foreground", children: n("Use {{field_key}} to repeat an earlier answer.") }),
      /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", size: "sm", disabled: t.messages.length >= 20, onClick: () => s([...t.messages, ""]), children: [
        /* @__PURE__ */ e.jsx(z, {}),
        " ",
        n("Add message")
      ] })
    ] })
  ] });
}
function na({ step: t, schema: r, reservedValues: s, onChange: a, onRenameOption: i }) {
  const o = t.options ?? [], [d, h] = _.useState(""), u = (g) => a({ ...t, options: g }), l = () => [...s, ...o.map((g) => g.value)], f = () => {
    const g = L(n("Option %d"), o.length + 1);
    u([...o, Tt(Et(g, l()), g)]);
  }, m = () => {
    const g = l(), b = d.split(`
`).map((v) => v.trim()).filter(Boolean).slice(0, Fe - o.length).map((v) => {
      const k = Et(v, g);
      return g.push(k), Tt(k, v);
    });
    u([...o, ...b]), h("");
  };
  return /* @__PURE__ */ e.jsxs("fieldset", { className: "cf:flex cf:flex-col cf:gap-3", children: [
    /* @__PURE__ */ e.jsx("legend", { className: "cf:mb-1 cf:text-sm cf:font-medium", children: n("Options") }),
    /* @__PURE__ */ e.jsx(D, { path: `schema.steps.${t.id}.options`, exact: !0 }),
    /* @__PURE__ */ e.jsx(c.SortableList, { items: o, getId: (g) => g.id, getLabel: (g) => g.label, onReorder: (g) => u(g), children: (g, { handle: b, index: v }) => {
      const k = `schema.steps.${t.id}.options.${g.id}`, j = (p) => u(o.map((x) => x.id === g.id ? { ...x, ...p } : x));
      return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2 cf:border-t cf:pt-4", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:gap-2", children: [
          /* @__PURE__ */ e.jsx(c.SortableHandle, { ...b, label: L(n("Move %s"), g.label) }),
          /* @__PURE__ */ e.jsx("div", { className: "cf:min-w-0 cf:flex-1", children: /* @__PURE__ */ e.jsx(D, { path: `${k}.label`, children: (p) => /* @__PURE__ */ e.jsx(c.Input, { "aria-label": L(n("Option %d"), v + 1), ...p, value: g.label, onChange: (x) => j({ label: x.target.value }) }) }) }),
          /* @__PURE__ */ e.jsx(
            c.Button,
            {
              variant: "ghost",
              size: "icon",
              className: "cf:size-8 cf:shrink-0",
              "aria-label": L(n("Remove %s"), g.label || L(n("Option %d"), v + 1)),
              disabled: o.length <= 1,
              onClick: () => u(o.filter((p) => p.id !== g.id)),
              children: /* @__PURE__ */ e.jsx(Y, {})
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("details", { className: "cf:text-sm", children: [
          /* @__PURE__ */ e.jsx("summary", { className: "cf:cursor-pointer cf:text-muted-foreground", children: n("More") }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:mt-2 cf:flex cf:flex-col cf:gap-3", children: [
            /* @__PURE__ */ e.jsx(
              Me,
              {
                label: n("Stored value"),
                path: `${k}.value`,
                value: g.value,
                onCommit: (p) => i(g.id, p),
                validate: (p) => p.trim() ? p.length > 255 ? n("Use 255 characters or fewer.") : o.some((x) => x.id !== g.id && x.value === p) || s.includes(p) ? n("Another option already uses this value.") : "" : n("Enter a stored value."),
                help: n("What exports and rules see. Rules that compare against it are updated.")
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-2 cf:gap-2", children: [
              /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
                /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-emoji-${g.id}`, children: n("Emoji") }),
                /* @__PURE__ */ e.jsx(D, { path: `${k}.emoji`, children: (p) => /* @__PURE__ */ e.jsx(c.Input, { id: `cf-emoji-${g.id}`, ...p, value: g.emoji ?? "", onChange: (x) => j({ emoji: x.target.value }) }) })
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
                /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-reaction-${g.id}`, children: n("Reaction text") }),
                /* @__PURE__ */ e.jsx(D, { path: `${k}.reaction`, children: (p) => /* @__PURE__ */ e.jsx(c.Input, { id: `cf-reaction-${g.id}`, ...p, value: g.reaction ?? "", onChange: (x) => j({ reaction: x.target.value }) }) })
              ] })
            ] }),
            /* @__PURE__ */ e.jsxs("label", { className: "cf:flex cf:items-center cf:gap-2", children: [
              /* @__PURE__ */ e.jsx(c.Checkbox, { checked: !!g.isExclusive, onCheckedChange: (p) => j({ isExclusive: p }) }),
              n("Exclusive (none of the above)")
            ] }),
            /* @__PURE__ */ e.jsx(
              sa,
              {
                option: g,
                step: t,
                schema: r,
                onChange: (p) => j({ logic: p })
              }
            ),
            t.type === "single_choice" && /* @__PURE__ */ e.jsxs("label", { className: "cf:flex cf:items-center cf:gap-2", children: [
              /* @__PURE__ */ e.jsx(c.Checkbox, { checked: !!g.isOther, onCheckedChange: (p) => j({ isOther: p }) }),
              n("“Other”: lets the visitor type an answer")
            ] })
          ] })
        ] })
      ] });
    } }),
    /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: o.length >= Fe, onClick: f, children: [
      /* @__PURE__ */ e.jsx(z, {}),
      " ",
      n("Add option")
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-bulk-${t.id}`, children: n("Add several (one per line)") }),
      /* @__PURE__ */ e.jsx(c.Textarea, { id: `cf-bulk-${t.id}`, rows: 3, value: d, onChange: (g) => h(g.target.value) }),
      /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: !d.trim() || o.length >= Fe, onClick: m, children: n("Add these options") })
    ] })
  ] });
}
function sa({ option: t, step: r, schema: s, onChange: a }) {
  const i = t.logic ?? [], o = i.length === 1 ? i[0] : null, d = o && "all" in o.if && o.if.all.length === 0 && o.then.action === "jump" ? o.then.to : "", h = `schema.steps.${r.id}.options.${t.id}.logic`;
  if (i.length && !d)
    return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-[0.8125rem] cf:text-muted-foreground", children: L(n("This choice has %d rules of its own."), i.length) }),
      /* @__PURE__ */ e.jsx(D, { path: h })
    ] });
  const u = s.steps.slice(s.steps.findIndex((l) => l.id === r.id) + 1);
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-path-${t.id}`, children: n("When chosen, continue to") }),
    /* @__PURE__ */ e.jsxs(c.Select, { value: d || "next", onValueChange: (l) => a(l === "next" ? [] : [{ if: { all: [] }, then: { action: "jump", to: l } }]), children: [
      /* @__PURE__ */ e.jsx(D, { path: h, children: (l) => /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: `cf-path-${t.id}`, ...l, children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }) }),
      /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
        /* @__PURE__ */ e.jsx(c.SelectItem, { value: "next", children: n("The next question") }),
        u.map((l) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: l.id, children: l.label || l.key }, l.id))
      ] })
    ] })
  ] });
}
function aa(t) {
  return t.runtimeUrl || `${t.pluginUrl}build/runtime/runtime.js`;
}
function ia(t, r) {
  const s = t.settings.sessions ?? {};
  return {
    form: {
      id: t.id || 1,
      title: t.title,
      slug: t.slug,
      version: t.version,
      schema: t.schema,
      ...t.settings.purpose ? { purpose: {
        question: t.settings.purpose.question,
        choices: t.settings.purpose.choices.map((a) => a.label),
        previewIds: t.settings.purpose.choices.map((a) => a.formId)
      } } : {},
      appearance: t.settings.appearance ?? r.defaults?.appearance ?? {},
      phrases: t.settings.phrases ?? {},
      session: {
        savePartial: s.savePartial ?? !0,
        resumeEnabled: s.resumeEnabled ?? !0,
        resumePrompt: s.resumePrompt ?? !0,
        resumeDays: s.resumeDays ?? 30,
        storageNotice: s.storageNotice ?? !1
      },
      completion: { review: t.settings.completion?.review ?? "off" },
      language: t.settings.language ?? "site"
    },
    features: { ...r.features, engagement: !1 }
  };
}
function ra(t) {
  typeof t == "function" ? t() : t?.unmount ? t.unmount() : t?.destroy?.();
}
function $t({ form: t, config: r, height: s = 560 }) {
  const a = _.useRef(null), [i, o] = _.useState(""), [d, h] = _.useState(0), { flowPositions: u, ...l } = t.schema, f = JSON.stringify({ title: t.title, schema: l, settings: t.settings });
  return _.useEffect(() => {
    let m, g = !0;
    const b = window.setTimeout(async () => {
      try {
        const v = await import(
          /* @vite-ignore */
          aa(r)
        );
        if (!g || !a.current) return;
        a.current.replaceChildren(), m = v.mountRuntime(a.current, {
          form: ia(t, r),
          preview: !0,
          restUrl: r.publicRestUrl,
          locale: r.locale,
          context: { now: (/* @__PURE__ */ new Date()).toISOString(), ...t.settings.completion?.defaultEndingId ? { defaultEndingId: t.settings.completion.defaultEndingId } : {} }
        }), o("");
      } catch (v) {
        g && o($e(v));
      }
    }, 500);
    return () => {
      g = !1, window.clearTimeout(b), ra(m);
    };
  }, [f, d, r]), /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between cf:gap-2", children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-[0.8125rem] cf:text-muted-foreground", children: n("Preview: answers are not sent or saved.") }),
      /* @__PURE__ */ e.jsxs(c.Button, { variant: "ghost", size: "sm", onClick: () => h((m) => m + 1), children: [
        /* @__PURE__ */ e.jsx(ns, {}),
        " ",
        n("Start over")
      ] })
    ] }),
    i && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", role: "alert", children: i }),
    /* @__PURE__ */ e.jsx("div", { ref: a, "data-testid": "chat-preview", className: "cf:overflow-auto cf:border-t", style: { height: s, maxHeight: "75dvh" } })
  ] });
}
function la({ form: t, onChange: r, onOpenStep: s }) {
  const { schema: a } = t, i = _.useMemo(() => Tn(a), [a]), o = (f) => r({ ...t, schema: { ...a, ...f } }), d = a.variables ?? [], h = a.outcomes ?? [], u = (f) => L(n("if %1$s: %2$s"), Ae(f.if, a), Es(f.then, a)), l = a.steps.flatMap((f) => [
    ...f.showIf ? [{ step: f, option: "", text: L(n("only if %s"), Ae(f.showIf, a)) }] : [],
    ...(f.logic ?? []).map((m) => ({ step: f, option: "", text: u(m) })),
    ...(f.options ?? []).flatMap((m) => (m.logic ?? []).map((g) => ({ step: f, option: m.label, text: u(g) })))
  ]);
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    i.length > 0 && /* @__PURE__ */ e.jsxs(c.Card, { className: "cf:border-amber-500/50", children: [
      /* @__PURE__ */ e.jsx(c.CardHeader, { children: /* @__PURE__ */ e.jsx(c.CardTitle, { children: L(n("%d problems to check"), i.length) }) }),
      /* @__PURE__ */ e.jsx(c.CardContent, { children: /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-1 cf:text-sm", children: i.slice(0, 20).map((f, m) => {
        const g = /^\/steps\/(\d+)/.exec(f.path ?? ""), b = g ? a.steps[Number(g[1])] : void 0;
        return /* @__PURE__ */ e.jsxs("li", { children: [
          b ? /* @__PURE__ */ e.jsx("button", { type: "button", className: "cf:underline cf:underline-offset-4", onClick: () => s(b.id), children: b.label || b.key }) : null,
          b ? ": " : "",
          f.message
        ] }, m);
      }) }) })
    ] }),
    /* @__PURE__ */ e.jsxs(c.Card, { children: [
      /* @__PURE__ */ e.jsxs(c.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(c.CardTitle, { children: n("Rules") }),
        /* @__PURE__ */ e.jsx(c.CardDescription, { children: n("When a question is asked, and what happens after its answer. Edit them on the question, under Rules.") })
      ] }),
      /* @__PURE__ */ e.jsx(c.CardContent, { children: l.length ? /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-2 cf:text-sm", children: l.map(({ step: f, option: m, text: g }, b) => /* @__PURE__ */ e.jsxs("li", { className: "cf:flex cf:flex-wrap cf:items-baseline cf:gap-x-2", children: [
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "cf:font-medium cf:underline-offset-4 cf:hover:underline", onClick: () => s(f.id), children: f.label || f.key }),
        m && /* @__PURE__ */ e.jsx(c.Badge, { variant: "outline", children: m }),
        /* @__PURE__ */ e.jsx("span", { className: "cf:text-muted-foreground", children: g })
      ] }, b)) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: n("No rules yet: every visitor gets the questions in order.") }) })
    ] }),
    /* @__PURE__ */ e.jsxs(U, { children: [
      /* @__PURE__ */ e.jsxs(c.Card, { children: [
        /* @__PURE__ */ e.jsxs(c.CardHeader, { children: [
          /* @__PURE__ */ e.jsx(c.CardTitle, { children: n("Variables") }),
          /* @__PURE__ */ e.jsx(c.CardDescription, { children: n("Values rules can set and add to (a score, a tag), usable in conditions, and in formulas as variable.key.") })
        ] }),
        /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:flex cf:flex-col cf:gap-3", children: [
          d.map((f, m) => /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-1 cf:items-start cf:gap-2 cf:sm:grid-cols-[minmax(0,1fr)_9rem_minmax(0,1fr)_auto]", children: [
            /* @__PURE__ */ e.jsx(
              Me,
              {
                label: n("Key"),
                path: `schema.variables.${m}.key`,
                value: f.key,
                validate: (g) => /^[a-z][a-z0-9_]{0,63}$/.test(g) ? d.some((b) => b !== f && b.key === g) ? n("Already used.") : "" : n("Lowercase letters, numbers and underscores."),
                onCommit: (g) => r(Wn(t, f.key, g))
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-variable-type-${m}`, children: n("Type") }),
              /* @__PURE__ */ e.jsxs(c.Select, { value: f.type, onValueChange: (g) => o({ variables: d.map((b) => b === f ? { ...b, type: g, default: g === "number" ? 0 : g === "boolean" ? !1 : "" } : b) }), children: [
                /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: `cf-variable-type-${m}`, children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
                /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
                  /* @__PURE__ */ e.jsx(c.SelectItem, { value: "number", children: n("Number (amount)") }),
                  /* @__PURE__ */ e.jsx(c.SelectItem, { value: "string", children: n("Text") }),
                  /* @__PURE__ */ e.jsx(c.SelectItem, { value: "boolean", children: n("Yes / No") })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-variable-default-${m}`, children: n("Starting value") }),
              /* @__PURE__ */ e.jsx(D, { path: `schema.variables.${m}.default`, children: (g) => /* @__PURE__ */ e.jsx(
                c.Input,
                {
                  id: `cf-variable-default-${m}`,
                  ...g,
                  value: String(f.default ?? ""),
                  onChange: (b) => o({
                    variables: d.map((v) => v === f ? {
                      ...v,
                      default: f.type === "number" ? Number(b.target.value) || 0 : f.type === "boolean" ? b.target.value === "true" : b.target.value
                    } : v)
                  })
                }
              ) }),
              /* @__PURE__ */ e.jsx(D, { path: `schema.variables.${m}`, exact: !0 })
            ] }),
            /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", className: "cf:sm:mt-5", "aria-label": L(n("Remove %s"), f.key), onClick: () => r(Yn(t, f.key)), children: /* @__PURE__ */ e.jsx(Y, {}) })
          ] }, f.key)),
          /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: d.length >= 50, onClick: () => {
            let f = d.length + 1;
            for (; d.some((m) => m.key === `score_${f}`); ) f++;
            o({ variables: [...d, { key: d.length ? `score_${f}` : "score", type: "number", default: 0 }] });
          }, children: [
            /* @__PURE__ */ e.jsx(z, {}),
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
          h.map((f, m) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2 cf:border-t cf:pt-4", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between cf:gap-2", children: [
              /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("End with") }),
              /* @__PURE__ */ e.jsxs(c.Select, { value: f.endingId, onValueChange: (g) => o({ outcomes: h.map((b, v) => v === m ? { ...b, endingId: g } : b) }), children: [
                /* @__PURE__ */ e.jsx(c.SelectTrigger, { className: "cf:max-w-xs", "aria-label": n("Ending"), children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
                /* @__PURE__ */ e.jsx(c.SelectContent, { children: a.endings.map((g, b) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: g.id, children: K(g, b) }, g.id)) })
              ] }),
              /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", "aria-label": L(n("Remove outcome %d"), m + 1), onClick: () => o({ outcomes: h.filter((g, b) => b !== m) }), children: /* @__PURE__ */ e.jsx(Y, {}) })
            ] }),
            /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("when") }),
            /* @__PURE__ */ e.jsx(ve, { at: `schema.outcomes.${m}.if`, schema: a, value: f.if, onChange: (g) => o({ outcomes: h.map((b, v) => v === m ? { ...b, if: g } : b) }) }),
            /* @__PURE__ */ e.jsx(D, { path: `schema.outcomes.${m}`, exact: !0 })
          ] }, m)),
          /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: h.length >= 50, onClick: () => o({
            outcomes: [...h, { if: { all: [ee(a)] }, endingId: a.endings[0].id }]
          }), children: [
            /* @__PURE__ */ e.jsx(z, {}),
            " ",
            n("Add outcome")
          ] })
        ] })
      ] })
    ] })
  ] });
}
const Ie = {
  chooseFile: "Choose file",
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
  keepFile: "Keep file",
  removeFile: "Remove file",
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
}, _n = {
  chooseFile: "Pilih berkas",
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
  keepFile: "Tetap pakai file ini",
  removeFile: "Hapus file",
  uploading: "Mengunggah…",
  uploadFailed: "Gagal mengunggah. Periksa jenis dan ukuran file, lalu coba lagi.",
  uploadSaved: "File terunggah",
  uploadLimit: "Ukuran file maksimum:",
  whatsapp: "Chat lewat WhatsApp",
  contactUs: "Hubungi kami",
  opensNewTab: "terbuka di tab baru",
  select: "Pilih…",
  captchaFailed: "Pemeriksaan spam belum selesai. Coba lagi untuk mengirim.",
  captchaUnavailable: "Pemeriksaan spam tidak bisa dimuat. Periksa koneksi Anda atau matikan pemblokir iklan, lalu coba lagi."
}, oe = {
  style: "classic",
  wallpaper: "doodle",
  choiceStyle: "keyboard",
  bubbleTails: !0,
  radius: 12,
  width: 720
};
function oa(t, r, s) {
  const a = (() => {
    try {
      return new Intl.DisplayNames([r.replace("_", "-"), "en"], { type: "language" });
    } catch {
      return null;
    }
  })(), i = { en: "English", id: "Bahasa Indonesia" }, o = (h) => {
    try {
      return a?.of(h.replace("_", "-")) ?? h;
    } catch {
      return h;
    }
  }, d = (h) => i[h] ?? (o(h) === h ? h : `${o(h)} (${h})`);
  return [{ value: "site", label: s }, ...(t?.length ? t : ["en", "id"]).map((h) => ({ value: h, label: d(h) }))];
}
const vt = (t) => ["only", "except"].includes(String(St(t, "settings.display.launcher.showOn"))), ke = (t) => vt(t) && St(t, "settings.display.launcher.elsewhere.show") === "button", ce = (t) => typeof t == "boolean" ? t : void 0;
function An(t = {}, r, s = "en", a = "UTC") {
  const i = n("Look"), o = n("Colours"), d = n("Text"), h = n("Bot"), u = n("Extras"), l = n("Where it shows"), f = n("Sessions and resume"), m = n("Limits"), g = n("Privacy and retention"), b = n("Spam protection"), v = (p, x) => ({ path: `settings.appearance.${p}`, label: x, kind: "color", group: "design", heading: o }), k = t.privacy ?? {}, j = t.spam ?? {};
  return [
    {
      path: "settings.appearance.style",
      label: n("Style"),
      kind: "select",
      group: "design",
      heading: i,
      fallback: oe.style,
      options: () => [{ value: "classic", label: n("Classic: plain bubbles that blend into the page") }, { value: "messaging", label: n("Messaging: wallpaper, bubble tails, keyboard-style answers") }]
    },
    {
      path: "settings.appearance.theme",
      label: n("Light or dark"),
      kind: "select",
      group: "design",
      heading: i,
      inherited: () => t.appearance?.theme,
      options: () => [{ value: "light", label: n("Light") }, { value: "dark", label: n("Dark") }, { value: "auto", label: n("Follow the visitor’s device") }]
    },
    { path: "settings.appearance.radius", label: n("Corner radius (px)"), kind: "number", group: "design", heading: i, min: 0, max: 32, fallback: oe.radius },
    { path: "settings.appearance.width", label: n("Chat width (px)"), kind: "number", group: "design", heading: i, min: 320, max: 1200, fallback: oe.width },
    {
      path: "settings.appearance.wallpaper",
      label: n("Wallpaper (messaging style)"),
      kind: "select",
      group: "design",
      heading: i,
      fallback: oe.wallpaper,
      options: () => [{ value: "none", label: n("None") }, { value: "doodle", label: n("Doodle") }, { value: "dots", label: n("Dots") }, { value: "gradient", label: n("Gradient") }]
    },
    {
      path: "settings.appearance.choiceStyle",
      label: n("Answer buttons (messaging style)"),
      kind: "select",
      group: "design",
      heading: i,
      fallback: oe.choiceStyle,
      options: () => [{ value: "chips", label: n("Chips") }, { value: "keyboard", label: n("Keyboard") }]
    },
    { path: "settings.appearance.bubbleTails", label: n("Bubble tails"), kind: "toggle", group: "design", heading: i, fallback: oe.bubbleTails },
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
      heading: l,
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
      heading: l,
      fallback: "all",
      options: $s,
      help: () => n("For the floating chat button and the pop-up. A form placed inside a page always shows there.")
    },
    {
      path: "settings.display.launcher.pages",
      label: n("Page addresses, one per line"),
      kind: "pages",
      group: "general",
      heading: l,
      help: Ms,
      when: vt
    },
    {
      path: "settings.display.launcher.elsewhere.show",
      label: n("On other pages"),
      kind: "select",
      group: "general",
      heading: l,
      fallback: "nothing",
      options: Ls,
      when: vt,
      help: () => n("What visitors see in the chat button’s place on pages where the chat isn’t shown.")
    },
    { path: "settings.display.launcher.elsewhere.label", label: n("Button label"), kind: "text", group: "general", heading: l, max: Rs, help: Ds, when: ke },
    { path: "settings.display.launcher.elsewhere.url", label: n("Button link"), kind: "link", group: "general", heading: l, help: Fs, validate: qs, when: ke },
    { path: "settings.display.launcher.elsewhere.icon", label: n("Button icon"), kind: "select", group: "general", heading: l, fallback: "whatsapp", options: Ps, when: ke },
    { path: "settings.display.launcher.elsewhere.newTab", label: n("Open the link in a new tab"), kind: "toggle", group: "general", heading: l, fallback: !1, when: ke },
    {
      path: "settings.display.launcher.position",
      label: n("Button position"),
      kind: "select",
      group: "general",
      heading: l,
      fallback: "right",
      options: () => [{ value: "right", label: n("Bottom right") }, { value: "left", label: n("Bottom left") }]
    },
    { path: "settings.display.launcher.autoOpenSeconds", label: n("Open by itself after (seconds)"), kind: "number", group: "general", heading: l, min: 0, max: 3600 },
    { path: "settings.display.launcher.scrollPercent", label: n("…or after scrolling (% of the page)"), kind: "number", group: "general", heading: l, min: 0, max: 100 },
    { path: "settings.display.launcher.bottomOffset", label: n("Space below the button (px)"), kind: "number", group: "general", heading: l, min: 0, max: 400, fallback: 0, help: () => n("Raise the chat button above a cookie bar or another fixed bar.") },
    {
      path: "settings.language",
      label: n("Language of built-in texts"),
      kind: "select",
      group: "general",
      heading: l,
      fallback: "site",
      options: () => oa(r, s, n("The site’s language"))
    },
    { path: "settings.sessions.savePartial", label: n("Save answers before the form is finished"), kind: "toggle", group: "general", heading: f, fallback: !0 },
    { path: "settings.sessions.resumeEnabled", label: n("Let visitors continue where they left off"), kind: "toggle", group: "general", heading: f, fallback: !0 },
    { path: "settings.sessions.resumePrompt", label: n("Ask before continuing"), kind: "toggle", group: "general", heading: f, fallback: !0 },
    { path: "settings.sessions.resumeDays", label: n("Keep a conversation resumable for (days)"), kind: "number", group: "general", heading: f, min: 1, max: 90, fallback: 30 },
    { path: "settings.sessions.abandonDays", label: n("Mark unfinished as abandoned after (days)"), kind: "number", group: "general", heading: f, min: 1, max: 90, fallback: 30 },
    { path: "settings.sessions.deletePartialOnRestart", label: n("Delete the unfinished answers when a visitor starts over"), kind: "toggle", group: "general", heading: f, fallback: !1 },
    { path: "settings.sessions.storageNotice", label: n("Tell visitors their answers are kept on their device"), kind: "toggle", group: "general", heading: f, fallback: !1 },
    { path: "settings.limits.total", label: n("Close after this many submissions"), kind: "number", group: "general", heading: m, min: 1 },
    { path: "settings.limits.closesAt", label: n("Close on"), kind: "datetime", timezone: a, group: "general", heading: m, help: () => L(n("In the site’s time zone (%s)."), a) },
    { path: "settings.privacy.storeMeta", label: n("Store tracking details"), kind: "toggle", group: "privacy", heading: g, inherited: () => ce(k.storeMeta), help: () => n("Page, referrer, landing page, UTM, ad click IDs and the query string. Values that look like a password, code or token are left out.") },
    {
      path: "settings.privacy.ipMode",
      label: n("IP addresses"),
      kind: "select",
      group: "privacy",
      heading: g,
      inherited: () => k.ipMode,
      options: () => [{ value: "full", label: n("Store in full") }, { value: "anonymized", label: n("Store anonymized") }, { value: "none", label: n("Do not store") }]
    },
    { path: "settings.privacy.storeUserAgent", label: n("Store browser and device"), kind: "toggle", group: "privacy", heading: g, inherited: () => ce(k.storeUserAgent) },
    { path: "settings.privacy.respectDnt", label: n("Respect Do Not Track"), kind: "toggle", group: "privacy", heading: g, inherited: () => ce(k.respectDnt) },
    { path: "settings.privacy.retentionEnabled", label: n("Delete old submissions automatically"), kind: "toggle", group: "privacy", heading: g, inherited: () => ce(k.retentionEnabled) },
    { path: "settings.privacy.retentionDays", label: n("Keep submissions for (days)"), kind: "number", group: "privacy", heading: g, min: 1, max: 36500, inherited: () => k.retentionDays },
    { path: "settings.privacy.partialRetentionDays", label: n("Keep partial and abandoned ones for (days)"), kind: "number", group: "privacy", heading: g, min: 1, max: 36500, inherited: () => k.partialRetentionDays ?? void 0 },
    {
      path: "settings.spam.captcha",
      label: n("Cloudflare Turnstile"),
      kind: "select",
      group: "spam",
      heading: b,
      inherited: () => ce(j.captcha === "turnstile"),
      options: () => [{ value: "turnstile", label: n("Yes") }, { value: "none", label: n("No") }],
      help: () => n("Checks on submit that the visitor is a person, usually without a puzzle. Needs the site’s keys in Settings → ChatFlow.")
    },
    { path: "settings.spam.honeypotEnabled", label: n("Hidden honeypot field"), kind: "toggle", group: "spam", heading: b, inherited: () => ce(j.honeypotEnabled) },
    { path: "settings.spam.minSeconds", label: n("Minimum seconds to answer"), kind: "number", group: "spam", heading: b, min: 0, max: 60, inherited: () => j.minSeconds },
    { path: "settings.spam.rateLimit", label: n("Submissions per visitor IP per window"), kind: "number", group: "spam", heading: b, min: 1, max: 1e3, inherited: () => j.rateLimit },
    { path: "settings.spam.rateWindowSeconds", label: n("Rate window (seconds)"), kind: "number", group: "spam", heading: b, min: 1, max: 86400, inherited: () => j.rateWindowSeconds }
  ];
}
function ca(t, r, s, a, i) {
  const o = /* @__PURE__ */ new Map();
  for (const { group: d, heading: h, ...u } of An(r, s, a, i))
    d === t && o.set(h, [...o.get(h) ?? [], { ...u, section: "content", types: "all" }]);
  return [...o].map(([d, h]) => ({ heading: d, settings: h }));
}
function $n() {
  return /^id(?:[-_]|$)/i.test(document.documentElement.lang) ? _n : Ie;
}
function Mn(t) {
  return { build: n("Questions"), endings: n("Endings"), logic: n("Logic"), design: n("Design"), settings: n("Settings"), emails: n("Emails") }[t];
}
const Mt = [null, "build", "endings", "logic", "design", "settings", "emails"], da = ["bot", "steps", "groups", "endings", "outcomes", "variables", "flowPositions", "experiments", "schemaVersion"];
function W(t, r) {
  return r.split(".").reduce((s, a) => Array.isArray(s) ? s.find((i) => i?.id === a) ?? s[Number(a)] : s && typeof s == "object" ? s[a] : void 0, t);
}
function ua(t, r) {
  const s = r.split("/").filter(Boolean);
  if (s[0] === "title" || !s.length) return s.join(".");
  const a = da.includes(s[0]) ? "schema" : "settings";
  let i = t[a];
  return [a, ...s.map((o) => {
    const d = i?.[o], h = Array.isArray(i) ? d?.id : void 0;
    return i = d, h ?? o;
  })].join(".");
}
function fa(t, r, s) {
  if (r.missing?.length) return [s, r.missing[0]].filter(Boolean).join(".");
  if (r.code === "incomplete_button") return `${s}.${W(t, `${s}.label`) ? "url" : "label"}`;
  if (r.code !== "invalid_range") return s;
  const a = W(t, s) ?? {};
  if ((a.minLength ?? 0) > (a.maxLength ?? 1 / 0)) return `${s}.maxLength`;
  if ((a.minSelections ?? 0) > (a.maxSelections ?? 1 / 0)) return `${s}.maxSelections`;
  const i = W(t, s.replace(/\.validation$/, "")), [o, d] = [a.min ?? 0, a.max ?? 100];
  return i?.type === "slider" && o < d && Math.abs(o) <= 1e4 && Math.abs(d) <= 1e4 ? `${s}.step` : `${s}.max`;
}
function ha(t, r, s, a) {
  const i = s.startsWith("schema.steps.") ? W(t, s.split(".").slice(0, 3).join(".")) : void 0;
  switch (r.code) {
    case "missing_title":
      return n("Give the form a name.");
    case "duplicate":
      return n("This is already used in this form. Choose another.");
    case "immutable":
      return n("This was used in this form before, and old submissions still refer to it. Choose another.");
    case "missing_options":
      return n("Add at least one option.");
    case "invalid_range":
      return i?.type === "slider" ? n("A slider goes up from its minimum to its maximum, between -10000 and 10000, in steps that fit between them.") : n("This must not be lower than the minimum.");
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
    case "upload_limit":
    case "invalid_purpose":
    case "invalid_page":
    case "too_many_pages":
    case "no_pages":
    case "invalid_button_link":
    case "incomplete_button":
      return r.message;
    case "invalid_power":
      if (s.endsWith(".settings.expression")) return n("Use numbers, + - * / and brackets, with answer.key for an earlier question that gives a number, and variable.key for a number variable.");
  }
  const o = String(r.limit);
  switch (r.rule) {
    case "maximum":
      return L(n("Enter %s or less."), o);
    case "minimum":
      return L(n("Enter %s or more."), o);
    case "exclusiveMinimum":
      return L(n("Enter more than %s."), o);
    case "maxLength":
      return L(n("Use %s characters or fewer."), o);
    case "maxItems":
      return L(n("Use %s at most."), o);
    case "minItems":
      return n("Choose at least one.");
    case "required":
    case "minLength":
      return n("Fill this in.");
    case "type":
      if (typeof W(t, a) == "number") return n("Enter a whole number.");
      break;
    case "pattern":
      if (!W(t, a)) return n("Fill this in.");
      if (/\.(key|field|queryKeys\.\d+)$/.test(s)) return n("Start with a lowercase letter; use only lowercase letters, numbers and underscores (64 max).");
  }
  return n("This can’t be saved as it is. Check it and change it.");
}
function ma(t, r) {
  const [s, a, i, ...o] = r.split("."), d = (u, l, ...f) => ({ tab: u, part: l, stepId: "", names: f.filter((m) => !!m) });
  if (r === "title") return d(null, "", n("Form name"));
  if (s === "schema" && a === "steps") {
    const u = W(t, `schema.steps.${i}`);
    if (!u) return d("build", "");
    const l = o.join("."), m = ["content", "validation", "advanced"].flatMap((v) => Te(u.type, v)).find((v) => v.path === l || l.startsWith(`${v.path}.`)), g = { label: n("Label"), key: n("Field key"), messages: n("Bot message"), options: n("Options") }, b = ["logic", "showIf"].includes(o[0]) ? "logic" : ["label", "key"].includes(o[0]) ? "advanced" : m?.section ?? "content";
    return { ...d("build", b, u.label || u.key, m?.label ?? (b === "logic" ? n("Rules") : g[o[0]])), stepId: u.id };
  }
  if (s === "schema" && a === "endings") {
    const u = t.schema.endings.findIndex((l) => l.id === i);
    return d("endings", "", u < 0 ? "" : K(t.schema.endings[u], u));
  }
  if (a === "completion") return d("endings", "", n("Finishing"));
  if (a === "variables") return d("logic", "", n("Variables"), t.schema.variables?.[Number(i)]?.key);
  if (a === "outcomes") return d("logic", "", L(n("Outcome %d"), Number(i) + 1));
  if (a === "purpose") return d("settings", "general", n("Opening question"));
  if (a === "phrases") return d("settings", "wording", $n()[[i, ...o].join(".")]);
  if (a === "notifications") {
    const u = i === "admin" ? "admin" : "autoresponders", l = t.settings.notifications?.[u] ?? [], f = l.findIndex((m) => m.id === o[0]);
    return d("emails", "", u === "admin" ? n("Admin notifications") : n("Autoresponders"), f < 0 ? "" : l[f].subject || L(n("Email %d"), f + 1));
  }
  const h = An().find((u) => u.path === r || r.startsWith(`${u.path}.`));
  return h ? d(h.group === "design" ? "design" : "settings", h.group === "design" ? "" : h.group, h.label) : d(null, "", r);
}
function ga(t, r) {
  return r.map((s) => {
    const a = ua(t, s.path), i = fa(t, s, a), { names: o, ...d } = ma(t, i);
    return { path: i, watch: a, text: ha(t, s, i, a), ...d, where: [d.tab ? Mn(d.tab) : "", ...o].filter(Boolean).join(" · ") };
  }).sort((s, a) => Mt.indexOf(s.tab) - Mt.indexOf(a.tab));
}
function pa(t, r, s) {
  return t.filter(({ watch: a }) => JSON.stringify(W(s, a)) === JSON.stringify(W(r, a)));
}
function Ln(t) {
  return t instanceof yt && Array.isArray(t.data.errors) ? n("Check the marked fields.") : $e(t);
}
const ba = 20, qe = (t) => t.split(",").map((r) => r.trim()).filter(Boolean).slice(0, 15);
function xa({ api: t, form: r, siteEmails: s, onChange: a, save: i }) {
  const o = r.settings.notifications ?? {}, d = (x) => a({ ...r, settings: { ...r.settings, notifications: x } }), h = (x, w) => d({ ...o, [x]: w }), u = r.schema.steps.filter((x) => x.type === "email"), [l, f] = _.useState(null), [m, g] = _.useState(null), b = (x) => h(x, [...o[x] ?? [], x === "admin" ? { id: dt("mail"), enabled: !0, to: [], subject: n("New submission"), body: "{{all_answers}}" } : { id: dt("reply"), enabled: !0, emailField: u[0]?.key, subject: n("Thank you for your submission"), body: "{{all_answers}}" }]), v = async (x) => {
    try {
      const w = await i();
      f(await t.request("admin/notifications/preview", "POST", { formId: w.id, notificationId: x.id, answers: {} }));
    } catch (w) {
      c.toast.error(Ln(w));
    }
  }, k = (x, w, N) => {
    const A = o[x] ?? [], S = (y) => h(x, A.map((E) => E.id === y.id ? y : E));
    return /* @__PURE__ */ e.jsxs(c.Card, { children: [
      /* @__PURE__ */ e.jsxs(c.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(c.CardTitle, { children: w }),
        /* @__PURE__ */ e.jsx(c.CardDescription, { children: N })
      ] }),
      /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
        A.map((y, E) => {
          const B = y.subject || L(n("Email %d"), E + 1), I = `settings.notifications.${x}.${y.id}`;
          return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3 cf:border-t cf:pt-4", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-wrap cf:items-center cf:justify-between cf:gap-2", children: [
              /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:min-w-0 cf:items-center cf:gap-2", children: [
                /* @__PURE__ */ e.jsx(c.Switch, { id: `cf-enabled-${y.id}`, checked: y.enabled, "aria-label": L(n("Send “%s”"), B), onCheckedChange: (T) => S({ ...y, enabled: T }) }),
                /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-enabled-${y.id}`, children: B })
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-1", children: [
                /* @__PURE__ */ e.jsxs(c.Button, { variant: "ghost", size: "sm", onClick: () => {
                  v(y);
                }, children: [
                  /* @__PURE__ */ e.jsx(ls, {}),
                  " ",
                  n("Preview")
                ] }),
                /* @__PURE__ */ e.jsxs(c.Button, { variant: "ghost", size: "sm", onClick: () => g(y), children: [
                  /* @__PURE__ */ e.jsx(cs, {}),
                  " ",
                  n("Send a test")
                ] }),
                /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", className: "cf:size-8", "aria-label": L(n("Remove “%s”"), B), onClick: () => h(x, A.filter((T) => T.id !== y.id)), children: /* @__PURE__ */ e.jsx(Y, {}) })
              ] })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-1 cf:gap-3 cf:sm:grid-cols-3", children: [
              x === "admin" ? /* @__PURE__ */ e.jsx(X, { at: `${I}.to`, label: n("To"), value: (y.to ?? []).join(", "), placeholder: "team@example.com", onChange: (T) => S({ ...y, to: qe(T) }) }) : /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
                /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-email-field-${y.id}`, children: n("Send to the address in") }),
                /* @__PURE__ */ e.jsxs(c.Select, { value: y.emailField ?? "", onValueChange: (T) => S({ ...y, emailField: T }), children: [
                  /* @__PURE__ */ e.jsx(D, { path: `${I}.emailField`, children: (T) => /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: `cf-email-field-${y.id}`, ...T, children: /* @__PURE__ */ e.jsx(c.SelectValue, { placeholder: n("Choose an email question") }) }) }),
                  /* @__PURE__ */ e.jsx(c.SelectContent, { children: u.map((T) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: T.key, children: T.label || T.key }, T.id)) })
                ] })
              ] }),
              /* @__PURE__ */ e.jsx(X, { at: `${I}.cc`, label: n("Cc"), value: (y.cc ?? []).join(", "), onChange: (T) => S({ ...y, cc: qe(T) }) }),
              /* @__PURE__ */ e.jsx(X, { at: `${I}.bcc`, label: n("Bcc"), value: (y.bcc ?? []).join(", "), onChange: (T) => S({ ...y, bcc: qe(T) }) })
            ] }),
            /* @__PURE__ */ e.jsx(X, { at: `${I}.subject`, label: n("Subject"), value: y.subject, onChange: (T) => S({ ...y, subject: T }) }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-body-${y.id}`, children: n("Message") }),
              /* @__PURE__ */ e.jsx(D, { path: `${I}.body`, children: (T) => /* @__PURE__ */ e.jsx(c.Textarea, { id: `cf-body-${y.id}`, ...T, rows: 6, value: y.body, onChange: ($) => S({ ...y, body: $.target.value }) }) }),
              /* @__PURE__ */ e.jsx("p", { className: "cf:text-[0.8125rem] cf:text-muted-foreground", children: x === "admin" ? n("Merge tags: {{all_answers}}, {{field_key}}, {{form_title}}, {{submission_id}}, {{site_name}}, {{date}}, {{admin_link}}, {{meta_table}}") : n("Merge tags: {{all_answers}}, {{field_key}}, {{form_title}}, {{submission_id}}, {{site_name}}, {{date}}") })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-1 cf:gap-3 cf:sm:grid-cols-3", children: [
              /* @__PURE__ */ e.jsx(X, { at: `${I}.replyTo`, label: n("Reply-to"), value: y.replyTo ?? "", onChange: (T) => S({ ...y, replyTo: T }) }),
              /* @__PURE__ */ e.jsx(X, { at: `${I}.fromName`, label: n("From name"), value: y.fromName ?? "", placeholder: n("Site default"), onChange: (T) => S({ ...y, fromName: T }) }),
              /* @__PURE__ */ e.jsx(
                X,
                {
                  at: `${I}.delaySeconds`,
                  label: n("Delay (seconds)"),
                  value: y.delaySeconds ? String(y.delaySeconds) : "",
                  placeholder: "0",
                  onChange: (T) => S({ ...y, delaySeconds: Math.max(0, Math.min(86400, Number(T) || 0)) })
                }
              )
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:gap-3", children: [
              /* @__PURE__ */ e.jsx(
                c.Switch,
                {
                  id: `cf-conditions-${y.id}`,
                  checked: !!y.conditions,
                  onCheckedChange: (T) => S(T ? { ...y, conditions: { all: [ee(r.schema)] } } : (({ conditions: $, ...M }) => M)(y))
                }
              ),
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-conditions-${y.id}`, children: n("Only when the answers match") })
            ] }),
            y.conditions && /* @__PURE__ */ e.jsx(ve, { at: `${I}.conditions`, schema: r.schema, value: y.conditions, onChange: (T) => S({ ...y, conditions: T }) })
          ] }, y.id);
        }),
        /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: A.length >= ba, onClick: () => b(x), children: [
          /* @__PURE__ */ e.jsx(z, {}),
          " ",
          x === "admin" ? n("Add admin email") : n("Add autoresponder")
        ] })
      ] })
    ] });
  }, [j, p] = n("These emails are sent for this form only. For one email about several forms, or all of them, make a rule under %s.").split("%s");
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    s && /* @__PURE__ */ e.jsxs("p", { className: "cf:text-sm cf:text-muted-foreground", children: [
      j,
      /* @__PURE__ */ e.jsx(wt.Link, { href: s, className: "cf:font-medium cf:text-foreground cf:underline cf:underline-offset-4", children: n("Settings → Email notifications") }),
      p
    ] }),
    k("admin", n("Admin notifications"), n("Sent to you or your team when someone submits.")),
    /* @__PURE__ */ e.jsx(c.Card, { children: /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:flex cf:items-center cf:gap-3 cf:pt-6", children: [
      /* @__PURE__ */ e.jsx(c.Switch, { id: "cf-notify-abandoned", checked: !!o.notifyAbandoned, onCheckedChange: (x) => d({ ...o, notifyAbandoned: x }) }),
      /* @__PURE__ */ e.jsx(c.Label, { htmlFor: "cf-notify-abandoned", children: n("Also notify when a visitor leaves contact details but does not finish") })
    ] }) }),
    k("autoresponders", n("Autoresponders"), n("Sent to the visitor, at the email address they typed.")),
    /* @__PURE__ */ e.jsx(c.Card, { children: /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:flex cf:items-center cf:gap-3 cf:pt-6", children: [
      /* @__PURE__ */ e.jsx(c.Switch, { id: "cf-first-match", checked: !!o.firstMatchOnly, onCheckedChange: (x) => d({ ...o, firstMatchOnly: x }) }),
      /* @__PURE__ */ e.jsx(c.Label, { htmlFor: "cf-first-match", children: n("Send only the first autoresponder that matches") })
    ] }) }),
    /* @__PURE__ */ e.jsx(c.Dialog, { open: l !== null, onOpenChange: (x) => !x && f(null), children: /* @__PURE__ */ e.jsxs(c.DialogContent, { className: "cf:max-w-3xl", children: [
      /* @__PURE__ */ e.jsxs(c.DialogHeader, { children: [
        /* @__PURE__ */ e.jsx(c.DialogTitle, { children: l?.subject }),
        /* @__PURE__ */ e.jsx(c.DialogDescription, { children: n("With sample answers. Links and buttons are not clickable here.") })
      ] }),
      /* @__PURE__ */ e.jsx("iframe", { title: n("Email preview"), sandbox: "", srcDoc: l?.html ?? "", className: "cf:h-[60vh] cf:w-full cf:rounded-md cf:border cf:bg-white" }),
      /* @__PURE__ */ e.jsx(c.DialogFooter, { children: /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", onClick: () => f(null), children: n("Close") }) })
    ] }) }),
    /* @__PURE__ */ e.jsx(va, { api: t, form: r, notification: m, onClose: () => g(null) })
  ] });
}
function X({ at: t, label: r, value: s, placeholder: a, onChange: i }) {
  const o = _.useId();
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(c.Label, { htmlFor: o, children: r }),
    /* @__PURE__ */ e.jsx(D, { path: t, children: (d) => /* @__PURE__ */ e.jsx(c.Input, { id: o, ...d, value: s, placeholder: a, onChange: (h) => i(h.target.value) }) })
  ] });
}
function va({ api: t, form: r, notification: s, onClose: a }) {
  const [i, o] = _.useState(""), [d, h] = _.useState(!1), [u, l] = _.useState("");
  _.useEffect(() => l(""), [s]);
  const f = async () => {
    h(!0), l("");
    try {
      await t.request("admin/notifications/test", "POST", { formId: r.id, notificationId: s.id, to: i }), c.toast.success(L(n("Test email sent to %s."), i)), a();
    } catch (m) {
      l($e(m));
    } finally {
      h(!1);
    }
  };
  return /* @__PURE__ */ e.jsx(c.Dialog, { open: s !== null, onOpenChange: (m) => !m && a(), children: /* @__PURE__ */ e.jsxs(c.DialogContent, { children: [
    /* @__PURE__ */ e.jsxs(c.DialogHeader, { children: [
      /* @__PURE__ */ e.jsx(c.DialogTitle, { children: n("Send a test email") }),
      /* @__PURE__ */ e.jsx(c.DialogDescription, { children: n("Uses the published version of this email, with sample answers. Publish first to test your latest changes.") })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsx(c.Label, { htmlFor: "cf-test-to", children: n("Send the test to") }),
      /* @__PURE__ */ e.jsx(c.Input, { id: "cf-test-to", type: "email", placeholder: "you@example.com", value: i, onChange: (m) => o(m.target.value) })
    ] }),
    u && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", role: "alert", children: u }),
    /* @__PURE__ */ e.jsxs(c.DialogFooter, { children: [
      /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", onClick: a, children: n("Cancel") }),
      /* @__PURE__ */ e.jsx(c.Button, { disabled: d || !i.includes("@") || r.version < 1, onClick: () => {
        f();
      }, children: n("Send test") })
    ] })
  ] }) });
}
const ya = {
  primary: "#3390ec",
  headerBackground: "#ffffff",
  headerText: "#000000",
  chatBackground: "#dbe6ee",
  botBubbleBackground: "#ffffff",
  textColor: "#000000",
  userBubbleBackground: "#e1fec6",
  userTextColor: "#000000"
}, Lt = () => [
  { id: "sky", label: n("Sky"), theme: "light", wallpaper: "doodle", colors: { ...ya, primary: "#2271b1" } },
  { id: "meadow", label: n("Meadow"), theme: "light", wallpaper: "doodle", colors: { primary: "#008069", headerBackground: "#008069", headerText: "#ffffff", chatBackground: "#efe7de", botBubbleBackground: "#ffffff", textColor: "#111b21", userBubbleBackground: "#d9fdd3", userTextColor: "#111b21" } },
  { id: "lavender", label: n("Lavender"), theme: "light", wallpaper: "gradient", colors: { primary: "#6a46ff", headerBackground: "#ffffff", headerText: "#1e1b3a", chatBackground: "#ece8ff", botBubbleBackground: "#ffffff", textColor: "#1e1b3a", userBubbleBackground: "#6a46ff", userTextColor: "#ffffff" } },
  { id: "sunset", label: n("Sunset"), theme: "light", wallpaper: "dots", colors: { primary: "#c2410c", headerBackground: "#fff4ec", headerText: "#3a1d0e", chatBackground: "#fde6d5", botBubbleBackground: "#ffffff", textColor: "#3a1d0e", userBubbleBackground: "#c2410c", userTextColor: "#ffffff" } },
  { id: "graphite", label: n("Graphite"), theme: "light", wallpaper: "none", colors: { primary: "#18181b", headerBackground: "#ffffff", headerText: "#18181b", chatBackground: "#f4f4f5", botBubbleBackground: "#ffffff", textColor: "#18181b", userBubbleBackground: "#18181b", userTextColor: "#ffffff" } },
  { id: "night", label: n("Night"), theme: "dark", wallpaper: "doodle", colors: { primary: "#5eb5f7", headerBackground: "#17212b", headerText: "#f5f5f5", chatBackground: "#0e1621", botBubbleBackground: "#182533", textColor: "#f5f5f5", userBubbleBackground: "#2b5278", userTextColor: "#ffffff" } }
];
function wa(t, r) {
  return { ...t, ...r.colors, style: "messaging", theme: r.theme, wallpaper: r.wallpaper };
}
function ja({ form: t, onChange: r }) {
  const s = t.settings.appearance ?? {}, a = Lt().find((i) => s.style === "messaging" && Object.entries(i.colors).every(([o, d]) => s[o] === d));
  return /* @__PURE__ */ e.jsxs(c.Card, { children: [
    /* @__PURE__ */ e.jsxs(c.CardHeader, { children: [
      /* @__PURE__ */ e.jsx(c.CardTitle, { children: n("Palettes") }),
      /* @__PURE__ */ e.jsx(c.CardDescription, { children: n("A ready-made Messaging look. You can still change any colour below.") })
    ] }),
    /* @__PURE__ */ e.jsx(c.CardContent, { className: "cf:grid cf:grid-cols-2 cf:gap-3 cf:sm:grid-cols-3", children: Lt().map((i) => /* @__PURE__ */ e.jsxs(
      "button",
      {
        type: "button",
        "aria-pressed": a?.id === i.id,
        onClick: () => r({ ...t, settings: { ...t.settings, appearance: wa(s, i) } }),
        className: "cf:flex cf:flex-col cf:gap-2 cf:rounded-md cf:p-3 cf:text-left cf:hover:bg-accent cf:disabled:pointer-events-none cf:disabled:opacity-50 cf:aria-pressed:ring-1 cf:aria-pressed:ring-primary",
        children: [
          /* @__PURE__ */ e.jsxs("span", { className: "cf:flex cf:h-10 cf:overflow-hidden cf:rounded-md cf:border", "aria-hidden": "true", children: [
            /* @__PURE__ */ e.jsx("span", { className: "cf:flex-1", style: { background: i.colors.headerBackground } }),
            /* @__PURE__ */ e.jsx("span", { className: "cf:flex-1", style: { background: i.colors.chatBackground } }),
            /* @__PURE__ */ e.jsx("span", { className: "cf:flex-1", style: { background: i.colors.userBubbleBackground } }),
            /* @__PURE__ */ e.jsx("span", { className: "cf:flex-1", style: { background: i.colors.primary } })
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "cf:flex cf:items-center cf:justify-between cf:text-sm cf:font-medium", children: [
            i.label,
            a?.id === i.id && /* @__PURE__ */ e.jsx(ss, { className: "cf:size-4", "aria-hidden": "true" })
          ] })
        ]
      },
      i.id
    )) })
  ] });
}
function Pt({ form: t, group: r, defaults: s, languages: a, locale: i, timezone: o, onChange: d }) {
  const { problems: h } = _.useContext(te);
  return ca(r, s, a, i, o).map(({ heading: u, settings: l }) => /* @__PURE__ */ e.jsx(
    c.CollapsibleCard,
    {
      title: u,
      titleClassName: "cf:text-base",
      storageKey: `chatflow:${l[0].path}`,
      defaultOpen: r === "general" || r === "design",
      hasErrors: h.some(({ path: f }) => l.some((m) => f === m.path || f.startsWith(`${m.path}.`))),
      contentClassName: "cf:grid cf:grid-cols-1 cf:gap-4 cf:sm:grid-cols-2",
      children: /* @__PURE__ */ e.jsx(U, { children: l.filter((f) => f.when?.(t) ?? !0).map((f) => /* @__PURE__ */ e.jsx(Ee, { target: t, setting: f, onChange: d }, f.path)) })
    },
    u
  ));
}
var de = {}, Oe, Rt;
function ka() {
  return Rt || (Rt = 1, Oe = function() {
    return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
  }), Oe;
}
var Ue = {}, G = {}, Dt;
function ne() {
  if (Dt) return G;
  Dt = 1;
  let t;
  const r = [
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
  return G.getSymbolSize = function(a) {
    if (!a) throw new Error('"version" cannot be null or undefined');
    if (a < 1 || a > 40) throw new Error('"version" should be in range from 1 to 40');
    return a * 4 + 17;
  }, G.getSymbolTotalCodewords = function(a) {
    return r[a];
  }, G.getBCHDigit = function(s) {
    let a = 0;
    for (; s !== 0; )
      a++, s >>>= 1;
    return a;
  }, G.setToSJISFunction = function(a) {
    if (typeof a != "function")
      throw new Error('"toSJISFunc" is not a valid function.');
    t = a;
  }, G.isKanjiModeEnabled = function() {
    return typeof t < "u";
  }, G.toSJIS = function(a) {
    return t(a);
  }, G;
}
var ze = {}, Ft;
function Nt() {
  return Ft || (Ft = 1, (function(t) {
    t.L = { bit: 1 }, t.M = { bit: 0 }, t.Q = { bit: 3 }, t.H = { bit: 2 };
    function r(s) {
      if (typeof s != "string")
        throw new Error("Param is not a string");
      switch (s.toLowerCase()) {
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
          throw new Error("Unknown EC Level: " + s);
      }
    }
    t.isValid = function(a) {
      return a && typeof a.bit < "u" && a.bit >= 0 && a.bit < 4;
    }, t.from = function(a, i) {
      if (t.isValid(a))
        return a;
      try {
        return r(a);
      } catch {
        return i;
      }
    };
  })(ze)), ze;
}
var Ve, qt;
function Ca() {
  if (qt) return Ve;
  qt = 1;
  function t() {
    this.buffer = [], this.length = 0;
  }
  return t.prototype = {
    get: function(r) {
      const s = Math.floor(r / 8);
      return (this.buffer[s] >>> 7 - r % 8 & 1) === 1;
    },
    put: function(r, s) {
      for (let a = 0; a < s; a++)
        this.putBit((r >>> s - a - 1 & 1) === 1);
    },
    getLengthInBits: function() {
      return this.length;
    },
    putBit: function(r) {
      const s = Math.floor(this.length / 8);
      this.buffer.length <= s && this.buffer.push(0), r && (this.buffer[s] |= 128 >>> this.length % 8), this.length++;
    }
  }, Ve = t, Ve;
}
var He, Ot;
function Sa() {
  if (Ot) return He;
  Ot = 1;
  function t(r) {
    if (!r || r < 1)
      throw new Error("BitMatrix size must be defined and greater than 0");
    this.size = r, this.data = new Uint8Array(r * r), this.reservedBit = new Uint8Array(r * r);
  }
  return t.prototype.set = function(r, s, a, i) {
    const o = r * this.size + s;
    this.data[o] = a, i && (this.reservedBit[o] = !0);
  }, t.prototype.get = function(r, s) {
    return this.data[r * this.size + s];
  }, t.prototype.xor = function(r, s, a) {
    this.data[r * this.size + s] ^= a;
  }, t.prototype.isReserved = function(r, s) {
    return this.reservedBit[r * this.size + s];
  }, He = t, He;
}
var Ke = {}, Ut;
function Na() {
  return Ut || (Ut = 1, (function(t) {
    const r = ne().getSymbolSize;
    t.getRowColCoords = function(a) {
      if (a === 1) return [];
      const i = Math.floor(a / 7) + 2, o = r(a), d = o === 145 ? 26 : Math.ceil((o - 13) / (2 * i - 2)) * 2, h = [o - 7];
      for (let u = 1; u < i - 1; u++)
        h[u] = h[u - 1] - d;
      return h.push(6), h.reverse();
    }, t.getPositions = function(a) {
      const i = [], o = t.getRowColCoords(a), d = o.length;
      for (let h = 0; h < d; h++)
        for (let u = 0; u < d; u++)
          h === 0 && u === 0 || // top-left
          h === 0 && u === d - 1 || // bottom-left
          h === d - 1 && u === 0 || i.push([o[h], o[u]]);
      return i;
    };
  })(Ke)), Ke;
}
var We = {}, zt;
function Ta() {
  if (zt) return We;
  zt = 1;
  const t = ne().getSymbolSize, r = 7;
  return We.getPositions = function(a) {
    const i = t(a);
    return [
      // top-left
      [0, 0],
      // top-right
      [i - r, 0],
      // bottom-left
      [0, i - r]
    ];
  }, We;
}
var Ye = {}, Vt;
function Ea() {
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
    const r = {
      N1: 3,
      N2: 3,
      N3: 40,
      N4: 10
    };
    t.isValid = function(i) {
      return i != null && i !== "" && !isNaN(i) && i >= 0 && i <= 7;
    }, t.from = function(i) {
      return t.isValid(i) ? parseInt(i, 10) : void 0;
    }, t.getPenaltyN1 = function(i) {
      const o = i.size;
      let d = 0, h = 0, u = 0, l = null, f = null;
      for (let m = 0; m < o; m++) {
        h = u = 0, l = f = null;
        for (let g = 0; g < o; g++) {
          let b = i.get(m, g);
          b === l ? h++ : (h >= 5 && (d += r.N1 + (h - 5)), l = b, h = 1), b = i.get(g, m), b === f ? u++ : (u >= 5 && (d += r.N1 + (u - 5)), f = b, u = 1);
        }
        h >= 5 && (d += r.N1 + (h - 5)), u >= 5 && (d += r.N1 + (u - 5));
      }
      return d;
    }, t.getPenaltyN2 = function(i) {
      const o = i.size;
      let d = 0;
      for (let h = 0; h < o - 1; h++)
        for (let u = 0; u < o - 1; u++) {
          const l = i.get(h, u) + i.get(h, u + 1) + i.get(h + 1, u) + i.get(h + 1, u + 1);
          (l === 4 || l === 0) && d++;
        }
      return d * r.N2;
    }, t.getPenaltyN3 = function(i) {
      const o = i.size;
      let d = 0, h = 0, u = 0;
      for (let l = 0; l < o; l++) {
        h = u = 0;
        for (let f = 0; f < o; f++)
          h = h << 1 & 2047 | i.get(l, f), f >= 10 && (h === 1488 || h === 93) && d++, u = u << 1 & 2047 | i.get(f, l), f >= 10 && (u === 1488 || u === 93) && d++;
      }
      return d * r.N3;
    }, t.getPenaltyN4 = function(i) {
      let o = 0;
      const d = i.data.length;
      for (let u = 0; u < d; u++) o += i.data[u];
      return Math.abs(Math.ceil(o * 100 / d / 5) - 10) * r.N4;
    };
    function s(a, i, o) {
      switch (a) {
        case t.Patterns.PATTERN000:
          return (i + o) % 2 === 0;
        case t.Patterns.PATTERN001:
          return i % 2 === 0;
        case t.Patterns.PATTERN010:
          return o % 3 === 0;
        case t.Patterns.PATTERN011:
          return (i + o) % 3 === 0;
        case t.Patterns.PATTERN100:
          return (Math.floor(i / 2) + Math.floor(o / 3)) % 2 === 0;
        case t.Patterns.PATTERN101:
          return i * o % 2 + i * o % 3 === 0;
        case t.Patterns.PATTERN110:
          return (i * o % 2 + i * o % 3) % 2 === 0;
        case t.Patterns.PATTERN111:
          return (i * o % 3 + (i + o) % 2) % 2 === 0;
        default:
          throw new Error("bad maskPattern:" + a);
      }
    }
    t.applyMask = function(i, o) {
      const d = o.size;
      for (let h = 0; h < d; h++)
        for (let u = 0; u < d; u++)
          o.isReserved(u, h) || o.xor(u, h, s(i, u, h));
    }, t.getBestMask = function(i, o) {
      const d = Object.keys(t.Patterns).length;
      let h = 0, u = 1 / 0;
      for (let l = 0; l < d; l++) {
        o(l), t.applyMask(l, i);
        const f = t.getPenaltyN1(i) + t.getPenaltyN2(i) + t.getPenaltyN3(i) + t.getPenaltyN4(i);
        t.applyMask(l, i), f < u && (u = f, h = l);
      }
      return h;
    };
  })(Ye)), Ye;
}
var Ce = {}, Ht;
function Pn() {
  if (Ht) return Ce;
  Ht = 1;
  const t = Nt(), r = [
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
  ], s = [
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
  return Ce.getBlocksCount = function(i, o) {
    switch (o) {
      case t.L:
        return r[(i - 1) * 4 + 0];
      case t.M:
        return r[(i - 1) * 4 + 1];
      case t.Q:
        return r[(i - 1) * 4 + 2];
      case t.H:
        return r[(i - 1) * 4 + 3];
      default:
        return;
    }
  }, Ce.getTotalCodewordsCount = function(i, o) {
    switch (o) {
      case t.L:
        return s[(i - 1) * 4 + 0];
      case t.M:
        return s[(i - 1) * 4 + 1];
      case t.Q:
        return s[(i - 1) * 4 + 2];
      case t.H:
        return s[(i - 1) * 4 + 3];
      default:
        return;
    }
  }, Ce;
}
var Ge = {}, be = {}, Kt;
function Ia() {
  if (Kt) return be;
  Kt = 1;
  const t = new Uint8Array(512), r = new Uint8Array(256);
  return (function() {
    let a = 1;
    for (let i = 0; i < 255; i++)
      t[i] = a, r[a] = i, a <<= 1, a & 256 && (a ^= 285);
    for (let i = 255; i < 512; i++)
      t[i] = t[i - 255];
  })(), be.log = function(a) {
    if (a < 1) throw new Error("log(" + a + ")");
    return r[a];
  }, be.exp = function(a) {
    return t[a];
  }, be.mul = function(a, i) {
    return a === 0 || i === 0 ? 0 : t[r[a] + r[i]];
  }, be;
}
var Wt;
function Ba() {
  return Wt || (Wt = 1, (function(t) {
    const r = Ia();
    t.mul = function(a, i) {
      const o = new Uint8Array(a.length + i.length - 1);
      for (let d = 0; d < a.length; d++)
        for (let h = 0; h < i.length; h++)
          o[d + h] ^= r.mul(a[d], i[h]);
      return o;
    }, t.mod = function(a, i) {
      let o = new Uint8Array(a);
      for (; o.length - i.length >= 0; ) {
        const d = o[0];
        for (let u = 0; u < i.length; u++)
          o[u] ^= r.mul(i[u], d);
        let h = 0;
        for (; h < o.length && o[h] === 0; ) h++;
        o = o.slice(h);
      }
      return o;
    }, t.generateECPolynomial = function(a) {
      let i = new Uint8Array([1]);
      for (let o = 0; o < a; o++)
        i = t.mul(i, new Uint8Array([1, r.exp(o)]));
      return i;
    };
  })(Ge)), Ge;
}
var Je, Yt;
function _a() {
  if (Yt) return Je;
  Yt = 1;
  const t = Ba();
  function r(s) {
    this.genPoly = void 0, this.degree = s, this.degree && this.initialize(this.degree);
  }
  return r.prototype.initialize = function(a) {
    this.degree = a, this.genPoly = t.generateECPolynomial(this.degree);
  }, r.prototype.encode = function(a) {
    if (!this.genPoly)
      throw new Error("Encoder not initialized");
    const i = new Uint8Array(a.length + this.degree);
    i.set(a);
    const o = t.mod(i, this.genPoly), d = this.degree - o.length;
    if (d > 0) {
      const h = new Uint8Array(this.degree);
      return h.set(o, d), h;
    }
    return o;
  }, Je = r, Je;
}
var Qe = {}, Xe = {}, Ze = {}, Gt;
function Rn() {
  return Gt || (Gt = 1, Ze.isValid = function(r) {
    return !isNaN(r) && r >= 1 && r <= 40;
  }), Ze;
}
var V = {}, Jt;
function Dn() {
  if (Jt) return V;
  Jt = 1;
  const t = "[0-9]+", r = "[A-Z $%*+\\-./:]+";
  let s = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
  s = s.replace(/u/g, "\\u");
  const a = "(?:(?![A-Z0-9 $%*+\\-./:]|" + s + `)(?:.|[\r
]))+`;
  V.KANJI = new RegExp(s, "g"), V.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g"), V.BYTE = new RegExp(a, "g"), V.NUMERIC = new RegExp(t, "g"), V.ALPHANUMERIC = new RegExp(r, "g");
  const i = new RegExp("^" + s + "$"), o = new RegExp("^" + t + "$"), d = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
  return V.testKanji = function(u) {
    return i.test(u);
  }, V.testNumeric = function(u) {
    return o.test(u);
  }, V.testAlphanumeric = function(u) {
    return d.test(u);
  }, V;
}
var Qt;
function se() {
  return Qt || (Qt = 1, (function(t) {
    const r = Rn(), s = Dn();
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
    }, t.getCharCountIndicator = function(o, d) {
      if (!o.ccBits) throw new Error("Invalid mode: " + o);
      if (!r.isValid(d))
        throw new Error("Invalid version: " + d);
      return d >= 1 && d < 10 ? o.ccBits[0] : d < 27 ? o.ccBits[1] : o.ccBits[2];
    }, t.getBestModeForData = function(o) {
      return s.testNumeric(o) ? t.NUMERIC : s.testAlphanumeric(o) ? t.ALPHANUMERIC : s.testKanji(o) ? t.KANJI : t.BYTE;
    }, t.toString = function(o) {
      if (o && o.id) return o.id;
      throw new Error("Invalid mode");
    }, t.isValid = function(o) {
      return o && o.bit && o.ccBits;
    };
    function a(i) {
      if (typeof i != "string")
        throw new Error("Param is not a string");
      switch (i.toLowerCase()) {
        case "numeric":
          return t.NUMERIC;
        case "alphanumeric":
          return t.ALPHANUMERIC;
        case "kanji":
          return t.KANJI;
        case "byte":
          return t.BYTE;
        default:
          throw new Error("Unknown mode: " + i);
      }
    }
    t.from = function(o, d) {
      if (t.isValid(o))
        return o;
      try {
        return a(o);
      } catch {
        return d;
      }
    };
  })(Xe)), Xe;
}
var Xt;
function Aa() {
  return Xt || (Xt = 1, (function(t) {
    const r = ne(), s = Pn(), a = Nt(), i = se(), o = Rn(), d = 7973, h = r.getBCHDigit(d);
    function u(g, b, v) {
      for (let k = 1; k <= 40; k++)
        if (b <= t.getCapacity(k, v, g))
          return k;
    }
    function l(g, b) {
      return i.getCharCountIndicator(g, b) + 4;
    }
    function f(g, b) {
      let v = 0;
      return g.forEach(function(k) {
        const j = l(k.mode, b);
        v += j + k.getBitsLength();
      }), v;
    }
    function m(g, b) {
      for (let v = 1; v <= 40; v++)
        if (f(g, v) <= t.getCapacity(v, b, i.MIXED))
          return v;
    }
    t.from = function(b, v) {
      return o.isValid(b) ? parseInt(b, 10) : v;
    }, t.getCapacity = function(b, v, k) {
      if (!o.isValid(b))
        throw new Error("Invalid QR Code version");
      typeof k > "u" && (k = i.BYTE);
      const j = r.getSymbolTotalCodewords(b), p = s.getTotalCodewordsCount(b, v), x = (j - p) * 8;
      if (k === i.MIXED) return x;
      const w = x - l(k, b);
      switch (k) {
        case i.NUMERIC:
          return Math.floor(w / 10 * 3);
        case i.ALPHANUMERIC:
          return Math.floor(w / 11 * 2);
        case i.KANJI:
          return Math.floor(w / 13);
        case i.BYTE:
        default:
          return Math.floor(w / 8);
      }
    }, t.getBestVersionForData = function(b, v) {
      let k;
      const j = a.from(v, a.M);
      if (Array.isArray(b)) {
        if (b.length > 1)
          return m(b, j);
        if (b.length === 0)
          return 1;
        k = b[0];
      } else
        k = b;
      return u(k.mode, k.getLength(), j);
    }, t.getEncodedBits = function(b) {
      if (!o.isValid(b) || b < 7)
        throw new Error("Invalid QR Code version");
      let v = b << 12;
      for (; r.getBCHDigit(v) - h >= 0; )
        v ^= d << r.getBCHDigit(v) - h;
      return b << 12 | v;
    };
  })(Qe)), Qe;
}
var et = {}, Zt;
function $a() {
  if (Zt) return et;
  Zt = 1;
  const t = ne(), r = 1335, s = 21522, a = t.getBCHDigit(r);
  return et.getEncodedBits = function(o, d) {
    const h = o.bit << 3 | d;
    let u = h << 10;
    for (; t.getBCHDigit(u) - a >= 0; )
      u ^= r << t.getBCHDigit(u) - a;
    return (h << 10 | u) ^ s;
  }, et;
}
var tt = {}, nt, en;
function Ma() {
  if (en) return nt;
  en = 1;
  const t = se();
  function r(s) {
    this.mode = t.NUMERIC, this.data = s.toString();
  }
  return r.getBitsLength = function(a) {
    return 10 * Math.floor(a / 3) + (a % 3 ? a % 3 * 3 + 1 : 0);
  }, r.prototype.getLength = function() {
    return this.data.length;
  }, r.prototype.getBitsLength = function() {
    return r.getBitsLength(this.data.length);
  }, r.prototype.write = function(a) {
    let i, o, d;
    for (i = 0; i + 3 <= this.data.length; i += 3)
      o = this.data.substr(i, 3), d = parseInt(o, 10), a.put(d, 10);
    const h = this.data.length - i;
    h > 0 && (o = this.data.substr(i), d = parseInt(o, 10), a.put(d, h * 3 + 1));
  }, nt = r, nt;
}
var st, tn;
function La() {
  if (tn) return st;
  tn = 1;
  const t = se(), r = [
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
  function s(a) {
    this.mode = t.ALPHANUMERIC, this.data = a;
  }
  return s.getBitsLength = function(i) {
    return 11 * Math.floor(i / 2) + 6 * (i % 2);
  }, s.prototype.getLength = function() {
    return this.data.length;
  }, s.prototype.getBitsLength = function() {
    return s.getBitsLength(this.data.length);
  }, s.prototype.write = function(i) {
    let o;
    for (o = 0; o + 2 <= this.data.length; o += 2) {
      let d = r.indexOf(this.data[o]) * 45;
      d += r.indexOf(this.data[o + 1]), i.put(d, 11);
    }
    this.data.length % 2 && i.put(r.indexOf(this.data[o]), 6);
  }, st = s, st;
}
var at, nn;
function Pa() {
  if (nn) return at;
  nn = 1;
  const t = se();
  function r(s) {
    this.mode = t.BYTE, typeof s == "string" ? this.data = new TextEncoder().encode(s) : this.data = new Uint8Array(s);
  }
  return r.getBitsLength = function(a) {
    return a * 8;
  }, r.prototype.getLength = function() {
    return this.data.length;
  }, r.prototype.getBitsLength = function() {
    return r.getBitsLength(this.data.length);
  }, r.prototype.write = function(s) {
    for (let a = 0, i = this.data.length; a < i; a++)
      s.put(this.data[a], 8);
  }, at = r, at;
}
var it, sn;
function Ra() {
  if (sn) return it;
  sn = 1;
  const t = se(), r = ne();
  function s(a) {
    this.mode = t.KANJI, this.data = a;
  }
  return s.getBitsLength = function(i) {
    return i * 13;
  }, s.prototype.getLength = function() {
    return this.data.length;
  }, s.prototype.getBitsLength = function() {
    return s.getBitsLength(this.data.length);
  }, s.prototype.write = function(a) {
    let i;
    for (i = 0; i < this.data.length; i++) {
      let o = r.toSJIS(this.data[i]);
      if (o >= 33088 && o <= 40956)
        o -= 33088;
      else if (o >= 57408 && o <= 60351)
        o -= 49472;
      else
        throw new Error(
          "Invalid SJIS character: " + this.data[i] + `
Make sure your charset is UTF-8`
        );
      o = (o >>> 8 & 255) * 192 + (o & 255), a.put(o, 13);
    }
  }, it = s, it;
}
var rt = { exports: {} }, an;
function Da() {
  return an || (an = 1, (function(t) {
    var r = {
      single_source_shortest_paths: function(s, a, i) {
        var o = {}, d = {};
        d[a] = 0;
        var h = r.PriorityQueue.make();
        h.push(a, 0);
        for (var u, l, f, m, g, b, v, k, j; !h.empty(); ) {
          u = h.pop(), l = u.value, m = u.cost, g = s[l] || {};
          for (f in g)
            g.hasOwnProperty(f) && (b = g[f], v = m + b, k = d[f], j = typeof d[f] > "u", (j || k > v) && (d[f] = v, h.push(f, v), o[f] = l));
        }
        if (typeof i < "u" && typeof d[i] > "u") {
          var p = ["Could not find a path from ", a, " to ", i, "."].join("");
          throw new Error(p);
        }
        return o;
      },
      extract_shortest_path_from_predecessor_list: function(s, a) {
        for (var i = [], o = a; o; )
          i.push(o), s[o], o = s[o];
        return i.reverse(), i;
      },
      find_path: function(s, a, i) {
        var o = r.single_source_shortest_paths(s, a, i);
        return r.extract_shortest_path_from_predecessor_list(
          o,
          i
        );
      },
      /**
       * A very naive priority queue implementation.
       */
      PriorityQueue: {
        make: function(s) {
          var a = r.PriorityQueue, i = {}, o;
          s = s || {};
          for (o in a)
            a.hasOwnProperty(o) && (i[o] = a[o]);
          return i.queue = [], i.sorter = s.sorter || a.default_sorter, i;
        },
        default_sorter: function(s, a) {
          return s.cost - a.cost;
        },
        /**
         * Add a new item to the queue and ensure the highest priority element
         * is at the front of the queue.
         */
        push: function(s, a) {
          var i = { value: s, cost: a };
          this.queue.push(i), this.queue.sort(this.sorter);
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
    t.exports = r;
  })(rt)), rt.exports;
}
var rn;
function Fa() {
  return rn || (rn = 1, (function(t) {
    const r = se(), s = Ma(), a = La(), i = Pa(), o = Ra(), d = Dn(), h = ne(), u = Da();
    function l(p) {
      return unescape(encodeURIComponent(p)).length;
    }
    function f(p, x, w) {
      const N = [];
      let A;
      for (; (A = p.exec(w)) !== null; )
        N.push({
          data: A[0],
          index: A.index,
          mode: x,
          length: A[0].length
        });
      return N;
    }
    function m(p) {
      const x = f(d.NUMERIC, r.NUMERIC, p), w = f(d.ALPHANUMERIC, r.ALPHANUMERIC, p);
      let N, A;
      return h.isKanjiModeEnabled() ? (N = f(d.BYTE, r.BYTE, p), A = f(d.KANJI, r.KANJI, p)) : (N = f(d.BYTE_KANJI, r.BYTE, p), A = []), x.concat(w, N, A).sort(function(y, E) {
        return y.index - E.index;
      }).map(function(y) {
        return {
          data: y.data,
          mode: y.mode,
          length: y.length
        };
      });
    }
    function g(p, x) {
      switch (x) {
        case r.NUMERIC:
          return s.getBitsLength(p);
        case r.ALPHANUMERIC:
          return a.getBitsLength(p);
        case r.KANJI:
          return o.getBitsLength(p);
        case r.BYTE:
          return i.getBitsLength(p);
      }
    }
    function b(p) {
      return p.reduce(function(x, w) {
        const N = x.length - 1 >= 0 ? x[x.length - 1] : null;
        return N && N.mode === w.mode ? (x[x.length - 1].data += w.data, x) : (x.push(w), x);
      }, []);
    }
    function v(p) {
      const x = [];
      for (let w = 0; w < p.length; w++) {
        const N = p[w];
        switch (N.mode) {
          case r.NUMERIC:
            x.push([
              N,
              { data: N.data, mode: r.ALPHANUMERIC, length: N.length },
              { data: N.data, mode: r.BYTE, length: N.length }
            ]);
            break;
          case r.ALPHANUMERIC:
            x.push([
              N,
              { data: N.data, mode: r.BYTE, length: N.length }
            ]);
            break;
          case r.KANJI:
            x.push([
              N,
              { data: N.data, mode: r.BYTE, length: l(N.data) }
            ]);
            break;
          case r.BYTE:
            x.push([
              { data: N.data, mode: r.BYTE, length: l(N.data) }
            ]);
        }
      }
      return x;
    }
    function k(p, x) {
      const w = {}, N = { start: {} };
      let A = ["start"];
      for (let S = 0; S < p.length; S++) {
        const y = p[S], E = [];
        for (let B = 0; B < y.length; B++) {
          const I = y[B], T = "" + S + B;
          E.push(T), w[T] = { node: I, lastCount: 0 }, N[T] = {};
          for (let $ = 0; $ < A.length; $++) {
            const M = A[$];
            w[M] && w[M].node.mode === I.mode ? (N[M][T] = g(w[M].lastCount + I.length, I.mode) - g(w[M].lastCount, I.mode), w[M].lastCount += I.length) : (w[M] && (w[M].lastCount = I.length), N[M][T] = g(I.length, I.mode) + 4 + r.getCharCountIndicator(I.mode, x));
          }
        }
        A = E;
      }
      for (let S = 0; S < A.length; S++)
        N[A[S]].end = 0;
      return { map: N, table: w };
    }
    function j(p, x) {
      let w;
      const N = r.getBestModeForData(p);
      if (w = r.from(x, N), w !== r.BYTE && w.bit < N.bit)
        throw new Error('"' + p + '" cannot be encoded with mode ' + r.toString(w) + `.
 Suggested mode is: ` + r.toString(N));
      switch (w === r.KANJI && !h.isKanjiModeEnabled() && (w = r.BYTE), w) {
        case r.NUMERIC:
          return new s(p);
        case r.ALPHANUMERIC:
          return new a(p);
        case r.KANJI:
          return new o(p);
        case r.BYTE:
          return new i(p);
      }
    }
    t.fromArray = function(x) {
      return x.reduce(function(w, N) {
        return typeof N == "string" ? w.push(j(N, null)) : N.data && w.push(j(N.data, N.mode)), w;
      }, []);
    }, t.fromString = function(x, w) {
      const N = m(x, h.isKanjiModeEnabled()), A = v(N), S = k(A, w), y = u.find_path(S.map, "start", "end"), E = [];
      for (let B = 1; B < y.length - 1; B++)
        E.push(S.table[y[B]].node);
      return t.fromArray(b(E));
    }, t.rawSplit = function(x) {
      return t.fromArray(
        m(x, h.isKanjiModeEnabled())
      );
    };
  })(tt)), tt;
}
var ln;
function qa() {
  if (ln) return Ue;
  ln = 1;
  const t = ne(), r = Nt(), s = Ca(), a = Sa(), i = Na(), o = Ta(), d = Ea(), h = Pn(), u = _a(), l = Aa(), f = $a(), m = se(), g = Fa();
  function b(S, y) {
    const E = S.size, B = o.getPositions(y);
    for (let I = 0; I < B.length; I++) {
      const T = B[I][0], $ = B[I][1];
      for (let M = -1; M <= 7; M++)
        if (!(T + M <= -1 || E <= T + M))
          for (let P = -1; P <= 7; P++)
            $ + P <= -1 || E <= $ + P || (M >= 0 && M <= 6 && (P === 0 || P === 6) || P >= 0 && P <= 6 && (M === 0 || M === 6) || M >= 2 && M <= 4 && P >= 2 && P <= 4 ? S.set(T + M, $ + P, !0, !0) : S.set(T + M, $ + P, !1, !0));
    }
  }
  function v(S) {
    const y = S.size;
    for (let E = 8; E < y - 8; E++) {
      const B = E % 2 === 0;
      S.set(E, 6, B, !0), S.set(6, E, B, !0);
    }
  }
  function k(S, y) {
    const E = i.getPositions(y);
    for (let B = 0; B < E.length; B++) {
      const I = E[B][0], T = E[B][1];
      for (let $ = -2; $ <= 2; $++)
        for (let M = -2; M <= 2; M++)
          $ === -2 || $ === 2 || M === -2 || M === 2 || $ === 0 && M === 0 ? S.set(I + $, T + M, !0, !0) : S.set(I + $, T + M, !1, !0);
    }
  }
  function j(S, y) {
    const E = S.size, B = l.getEncodedBits(y);
    let I, T, $;
    for (let M = 0; M < 18; M++)
      I = Math.floor(M / 3), T = M % 3 + E - 8 - 3, $ = (B >> M & 1) === 1, S.set(I, T, $, !0), S.set(T, I, $, !0);
  }
  function p(S, y, E) {
    const B = S.size, I = f.getEncodedBits(y, E);
    let T, $;
    for (T = 0; T < 15; T++)
      $ = (I >> T & 1) === 1, T < 6 ? S.set(T, 8, $, !0) : T < 8 ? S.set(T + 1, 8, $, !0) : S.set(B - 15 + T, 8, $, !0), T < 8 ? S.set(8, B - T - 1, $, !0) : T < 9 ? S.set(8, 15 - T - 1 + 1, $, !0) : S.set(8, 15 - T - 1, $, !0);
    S.set(B - 8, 8, 1, !0);
  }
  function x(S, y) {
    const E = S.size;
    let B = -1, I = E - 1, T = 7, $ = 0;
    for (let M = E - 1; M > 0; M -= 2)
      for (M === 6 && M--; ; ) {
        for (let P = 0; P < 2; P++)
          if (!S.isReserved(I, M - P)) {
            let q = !1;
            $ < y.length && (q = (y[$] >>> T & 1) === 1), S.set(I, M - P, q), T--, T === -1 && ($++, T = 7);
          }
        if (I += B, I < 0 || E <= I) {
          I -= B, B = -B;
          break;
        }
      }
  }
  function w(S, y, E) {
    const B = new s();
    E.forEach(function(P) {
      B.put(P.mode.bit, 4), B.put(P.getLength(), m.getCharCountIndicator(P.mode, S)), P.write(B);
    });
    const I = t.getSymbolTotalCodewords(S), T = h.getTotalCodewordsCount(S, y), $ = (I - T) * 8;
    for (B.getLengthInBits() + 4 <= $ && B.put(0, 4); B.getLengthInBits() % 8 !== 0; )
      B.putBit(0);
    const M = ($ - B.getLengthInBits()) / 8;
    for (let P = 0; P < M; P++)
      B.put(P % 2 ? 17 : 236, 8);
    return N(B, S, y);
  }
  function N(S, y, E) {
    const B = t.getSymbolTotalCodewords(y), I = h.getTotalCodewordsCount(y, E), T = B - I, $ = h.getBlocksCount(y, E), M = B % $, P = $ - M, q = Math.floor(B / $), Q = Math.floor(T / $), fe = Q + 1, he = q - Q, ye = new u(he);
    let me = 0;
    const ae = new Array($), we = new Array($);
    let ge = 0;
    const C = new Uint8Array(S.buffer);
    for (let ie = 0; ie < $; ie++) {
      const Le = ie < P ? Q : fe;
      ae[ie] = C.slice(me, me + Le), we[ie] = ye.encode(ae[ie]), me += Le, ge = Math.max(ge, Le);
    }
    const R = new Uint8Array(B);
    let O = 0, F, H;
    for (F = 0; F < ge; F++)
      for (H = 0; H < $; H++)
        F < ae[H].length && (R[O++] = ae[H][F]);
    for (F = 0; F < he; F++)
      for (H = 0; H < $; H++)
        R[O++] = we[H][F];
    return R;
  }
  function A(S, y, E, B) {
    let I;
    if (Array.isArray(S))
      I = g.fromArray(S);
    else if (typeof S == "string") {
      let q = y;
      if (!q) {
        const Q = g.rawSplit(S);
        q = l.getBestVersionForData(Q, E);
      }
      I = g.fromString(S, q || 40);
    } else
      throw new Error("Invalid data");
    const T = l.getBestVersionForData(I, E);
    if (!T)
      throw new Error("The amount of data is too big to be stored in a QR Code");
    if (!y)
      y = T;
    else if (y < T)
      throw new Error(
        `
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: ` + T + `.
`
      );
    const $ = w(y, E, I), M = t.getSymbolSize(y), P = new a(M);
    return b(P, y), v(P), k(P, y), p(P, E, 0), y >= 7 && j(P, y), x(P, $), isNaN(B) && (B = d.getBestMask(
      P,
      p.bind(null, P, E)
    )), d.applyMask(B, P), p(P, E, B), {
      modules: P,
      version: y,
      errorCorrectionLevel: E,
      maskPattern: B,
      segments: I
    };
  }
  return Ue.create = function(y, E) {
    if (typeof y > "u" || y === "")
      throw new Error("No input text");
    let B = r.M, I, T;
    return typeof E < "u" && (B = r.from(E.errorCorrectionLevel, r.M), I = l.from(E.version), T = d.from(E.maskPattern), E.toSJISFunc && t.setToSJISFunction(E.toSJISFunc)), A(y, I, B, T);
  }, Ue;
}
var lt = {}, ot = {}, on;
function Fn() {
  return on || (on = 1, (function(t) {
    function r(s) {
      if (typeof s == "number" && (s = s.toString()), typeof s != "string")
        throw new Error("Color should be defined as hex string");
      let a = s.slice().replace("#", "").split("");
      if (a.length < 3 || a.length === 5 || a.length > 8)
        throw new Error("Invalid hex color: " + s);
      (a.length === 3 || a.length === 4) && (a = Array.prototype.concat.apply([], a.map(function(o) {
        return [o, o];
      }))), a.length === 6 && a.push("F", "F");
      const i = parseInt(a.join(""), 16);
      return {
        r: i >> 24 & 255,
        g: i >> 16 & 255,
        b: i >> 8 & 255,
        a: i & 255,
        hex: "#" + a.slice(0, 6).join("")
      };
    }
    t.getOptions = function(a) {
      a || (a = {}), a.color || (a.color = {});
      const i = typeof a.margin > "u" || a.margin === null || a.margin < 0 ? 4 : a.margin, o = a.width && a.width >= 21 ? a.width : void 0, d = a.scale || 4;
      return {
        width: o,
        scale: o ? 4 : d,
        margin: i,
        color: {
          dark: r(a.color.dark || "#000000ff"),
          light: r(a.color.light || "#ffffffff")
        },
        type: a.type,
        rendererOpts: a.rendererOpts || {}
      };
    }, t.getScale = function(a, i) {
      return i.width && i.width >= a + i.margin * 2 ? i.width / (a + i.margin * 2) : i.scale;
    }, t.getImageWidth = function(a, i) {
      const o = t.getScale(a, i);
      return Math.floor((a + i.margin * 2) * o);
    }, t.qrToImageData = function(a, i, o) {
      const d = i.modules.size, h = i.modules.data, u = t.getScale(d, o), l = Math.floor((d + o.margin * 2) * u), f = o.margin * u, m = [o.color.light, o.color.dark];
      for (let g = 0; g < l; g++)
        for (let b = 0; b < l; b++) {
          let v = (g * l + b) * 4, k = o.color.light;
          if (g >= f && b >= f && g < l - f && b < l - f) {
            const j = Math.floor((g - f) / u), p = Math.floor((b - f) / u);
            k = m[h[j * d + p] ? 1 : 0];
          }
          a[v++] = k.r, a[v++] = k.g, a[v++] = k.b, a[v] = k.a;
        }
    };
  })(ot)), ot;
}
var cn;
function Oa() {
  return cn || (cn = 1, (function(t) {
    const r = Fn();
    function s(i, o, d) {
      i.clearRect(0, 0, o.width, o.height), o.style || (o.style = {}), o.height = d, o.width = d, o.style.height = d + "px", o.style.width = d + "px";
    }
    function a() {
      try {
        return document.createElement("canvas");
      } catch {
        throw new Error("You need to specify a canvas element");
      }
    }
    t.render = function(o, d, h) {
      let u = h, l = d;
      typeof u > "u" && (!d || !d.getContext) && (u = d, d = void 0), d || (l = a()), u = r.getOptions(u);
      const f = r.getImageWidth(o.modules.size, u), m = l.getContext("2d"), g = m.createImageData(f, f);
      return r.qrToImageData(g.data, o, u), s(m, l, f), m.putImageData(g, 0, 0), l;
    }, t.renderToDataURL = function(o, d, h) {
      let u = h;
      typeof u > "u" && (!d || !d.getContext) && (u = d, d = void 0), u || (u = {});
      const l = t.render(o, d, u), f = u.type || "image/png", m = u.rendererOpts || {};
      return l.toDataURL(f, m.quality);
    };
  })(lt)), lt;
}
var ct = {}, dn;
function Ua() {
  if (dn) return ct;
  dn = 1;
  const t = Fn();
  function r(i, o) {
    const d = i.a / 255, h = o + '="' + i.hex + '"';
    return d < 1 ? h + " " + o + '-opacity="' + d.toFixed(2).slice(1) + '"' : h;
  }
  function s(i, o, d) {
    let h = i + o;
    return typeof d < "u" && (h += " " + d), h;
  }
  function a(i, o, d) {
    let h = "", u = 0, l = !1, f = 0;
    for (let m = 0; m < i.length; m++) {
      const g = Math.floor(m % o), b = Math.floor(m / o);
      !g && !l && (l = !0), i[m] ? (f++, m > 0 && g > 0 && i[m - 1] || (h += l ? s("M", g + d, 0.5 + b + d) : s("m", u, 0), u = 0, l = !1), g + 1 < o && i[m + 1] || (h += s("h", f), f = 0)) : u++;
    }
    return h;
  }
  return ct.render = function(o, d, h) {
    const u = t.getOptions(d), l = o.modules.size, f = o.modules.data, m = l + u.margin * 2, g = u.color.light.a ? "<path " + r(u.color.light, "fill") + ' d="M0 0h' + m + "v" + m + 'H0z"/>' : "", b = "<path " + r(u.color.dark, "stroke") + ' d="' + a(f, l, u.margin) + '"/>', v = 'viewBox="0 0 ' + m + " " + m + '"', j = '<svg xmlns="http://www.w3.org/2000/svg" ' + (u.width ? 'width="' + u.width + '" height="' + u.width + '" ' : "") + v + ' shape-rendering="crispEdges">' + g + b + `</svg>
`;
    return typeof h == "function" && h(null, j), j;
  }, ct;
}
var un;
function za() {
  if (un) return de;
  un = 1;
  const t = ka(), r = qa(), s = Oa(), a = Ua();
  function i(o, d, h, u, l) {
    const f = [].slice.call(arguments, 1), m = f.length, g = typeof f[m - 1] == "function";
    if (!g && !t())
      throw new Error("Callback required as last argument");
    if (g) {
      if (m < 2)
        throw new Error("Too few arguments provided");
      m === 2 ? (l = h, h = d, d = u = void 0) : m === 3 && (d.getContext && typeof l > "u" ? (l = u, u = void 0) : (l = u, u = h, h = d, d = void 0));
    } else {
      if (m < 1)
        throw new Error("Too few arguments provided");
      return m === 1 ? (h = d, d = u = void 0) : m === 2 && !d.getContext && (u = h, h = d, d = void 0), new Promise(function(b, v) {
        try {
          const k = r.create(h, u);
          b(o(k, d, u));
        } catch (k) {
          v(k);
        }
      });
    }
    try {
      const b = r.create(h, u);
      l(null, o(b, d, u));
    } catch (b) {
      l(b);
    }
  }
  return de.create = r.create, de.toCanvas = i.bind(null, s.render), de.toDataURL = i.bind(null, s.renderToDataURL), de.toString = i.bind(null, function(o, d, h) {
    return a.render(o, h);
  }), de;
}
var Va = za();
function Ha(t) {
  const r = t.settings.display ?? {}, s = r.mode ?? "inline", a = (s === "launcher" || s === "popup") && r.launcher?.position === "left" ? ' position="left"' : "";
  return `<x-chatflow::form :id="${t.id}" mode="${s}"${a} />`;
}
function Ka(t, r) {
  return !t.id || t.version < 1 || !t.slug ? null : `${(r.siteUrl ?? location.origin).replace(/\/+$/, "")}/${(r.fullpageBase ?? "chat").replace(/^\/+|\/+$/g, "")}/${encodeURIComponent(t.slug)}/`;
}
function Wa(t, r, s) {
  const a = new URL(t);
  if (!["https:", "http:"].includes(a.protocol) || a.username || a.password) throw new TypeError("Invalid share URL");
  for (const i of s.steps) {
    const o = r[i.key];
    !["hidden", "calculated", "file_upload", "consent", "statement", "summary", "media"].includes(i.type) && o && o.length <= 2e3 && a.searchParams.set(`cff_prefill[${i.key}]`, o);
  }
  return a.href;
}
const Ya = ["hidden", "calculated", "file_upload", "consent", "statement", "summary", "media", "address"];
function Ga({ form: t, config: r }) {
  const s = Ka(t, r), [a, i] = _.useState({}), [o, d] = _.useState(""), h = _.useMemo(() => s ? Wa(s, a, t.schema) : "", [s, a, t.schema]);
  _.useEffect(() => {
    let f = !0;
    return d(""), h && Va.toDataURL(h, { width: 240, margin: 2, errorCorrectionLevel: "M" }).then((m) => f && d(m)).catch(() => {
    }), () => {
      f = !1;
    };
  }, [h]);
  const u = async (f, m) => {
    try {
      await navigator.clipboard.writeText(f), c.toast.success(m);
    } catch {
      c.toast.error(n("Could not copy. Select the text and copy it instead."));
    }
  }, l = Ha(t);
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    /* @__PURE__ */ e.jsxs(c.Card, { children: [
      /* @__PURE__ */ e.jsxs(c.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(c.CardTitle, { children: n("Link") }),
        /* @__PURE__ */ e.jsx(c.CardDescription, { children: s ? n("The form on its own page.") : n("Publish the form to get its link and QR code.") })
      ] }),
      s && /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-wrap cf:gap-2", children: [
          /* @__PURE__ */ e.jsx(c.Input, { readOnly: !0, value: h, className: "cf:min-w-48 cf:flex-1", "aria-label": n("Form link"), onFocus: (f) => f.target.select() }),
          /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", onClick: () => {
            u(h, n("Link copied."));
          }, children: [
            /* @__PURE__ */ e.jsx(ut, {}),
            " ",
            n("Copy")
          ] }),
          /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", asChild: !0, children: /* @__PURE__ */ e.jsxs("a", { href: h, target: "_blank", rel: "noopener noreferrer", children: [
            /* @__PURE__ */ e.jsx(wn, {}),
            " ",
            n("Open")
          ] }) })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-wrap cf:items-start cf:gap-6", children: [
          o && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:items-start cf:gap-2", children: [
            /* @__PURE__ */ e.jsx("img", { src: o, width: 160, height: 160, alt: n("QR code for the form link"), className: "cf:rounded-md cf:border cf:bg-white" }),
            /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", size: "sm", asChild: !0, children: /* @__PURE__ */ e.jsxs("a", { href: o, download: "chatflow-qr.png", children: [
              /* @__PURE__ */ e.jsx(as, {}),
              " ",
              n("Download QR code")
            ] }) })
          ] }),
          /* @__PURE__ */ e.jsxs("details", { className: "cf:min-w-64 cf:flex-1 cf:text-sm", children: [
            /* @__PURE__ */ e.jsx("summary", { className: "cf:cursor-pointer cf:font-medium", children: n("Prefill answers in the link") }),
            /* @__PURE__ */ e.jsx("p", { className: "cf:my-2 cf:text-[0.8125rem] cf:text-muted-foreground", children: n("Visitors see these as suggested answers they can change. Links end up in browser history and logs: never put personal or secret data in them.") }),
            /* @__PURE__ */ e.jsx("div", { className: "cf:grid cf:gap-3 cf:sm:grid-cols-2", children: t.schema.steps.filter((f) => !Ya.includes(f.type)).map((f) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-prefill-${f.id}`, children: f.label || f.key }),
              /* @__PURE__ */ e.jsx(c.Input, { id: `cf-prefill-${f.id}`, value: a[f.key] ?? "", onChange: (m) => i({ ...a, [f.key]: m.target.value }) })
            ] }, f.id)) })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e.jsx(c.CollapsibleCard, { title: n("For developers"), description: n("The code that puts the form in a page of the website."), defaultOpen: !1, children: /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3", children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: n('Paste this Blade component into any view of your Laravel app. It shows the form as Settings → Where it shows has it now (inline, button or pop-up). Leave out mode="…" and it follows that setting when it changes.') }),
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-2", children: [
        /* @__PURE__ */ e.jsx(c.Input, { readOnly: !0, value: l, className: "cf:min-w-0 cf:font-mono", "aria-label": n("Embed code"), onFocus: (f) => f.target.select() }),
        /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", onClick: () => {
          u(l, n("Embed code copied."));
        }, children: [
          /* @__PURE__ */ e.jsx(ut, {}),
          " ",
          n("Copy")
        ] })
      ] })
    ] }) })
  ] });
}
function Ja({ form: t, locale: r, onChange: s }) {
  const { problems: a } = _.useContext(te), i = $n(), [o, d] = _.useState(""), h = t.settings.language ?? "site", u = h === "id" || h === "site" && /^id(?:[-_]|$)/i.test(r) ? _n : Ie, l = t.settings.phrases ?? {}, f = o.trim().toLowerCase(), m = Object.keys(Ie).filter((b) => !f || a.some(({ path: v }) => v === `settings.phrases.${b}`) || [u[b], i[b], Ie[b], l[b]].some((v) => v?.toLowerCase().includes(f))).sort((b, v) => +(v in l) - +(b in l)), g = (b, v) => {
    const k = { ...l };
    v.trim() ? k[b] = v : delete k[b], s({ ...t, settings: { ...t.settings, phrases: k } });
  };
  return /* @__PURE__ */ e.jsx(
    c.CollapsibleCard,
    {
      title: n("Chat texts"),
      titleClassName: "cf:text-base",
      storageKey: "chatflow:phrases",
      defaultOpen: !1,
      hasErrors: a.some((b) => b.part === "wording"),
      description: L(n("%d changed. Empty fields use the built-in text, shown in grey."), Object.keys(l).length),
      contentClassName: "cf:flex cf:flex-col cf:gap-4",
      children: /* @__PURE__ */ e.jsxs(U, { children: [
        /* @__PURE__ */ e.jsx(c.Input, { "aria-label": n("Search texts"), placeholder: n("Search texts…"), value: o, onChange: (b) => d(b.target.value), className: "cf:max-w-sm" }),
        /* @__PURE__ */ e.jsx("div", { className: "cf:grid cf:gap-3 cf:sm:grid-cols-2", children: m.map((b) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-phrase-${b}`, className: "cf:font-normal cf:text-muted-foreground", children: i[b] }),
          /* @__PURE__ */ e.jsx(D, { path: `settings.phrases.${b}`, children: (v) => /* @__PURE__ */ e.jsx(c.Input, { id: `cf-phrase-${b}`, ...v, value: l[b] ?? "", placeholder: u[b], onChange: (k) => g(b, k.target.value) }) })
        ] }, b)) }),
        Object.keys(l).length > 0 && /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", size: "sm", className: "cf:self-start", onClick: () => s({ ...t, settings: { ...t.settings, phrases: {} } }), children: n("Reset all texts") })
      ] })
    }
  );
}
const Qa = 6e4, Xa = 1e4;
function Za(t, r, s) {
  const a = `admin/forms/${r}/lock`, i = `chatflow-left-${r}`;
  let o = !0, d = !1, h = !1, u = 0, l, f = Promise.resolve();
  const m = async () => {
    let x = Qa;
    u++;
    try {
      await t.request(a, "POST", {}), d = !0, h ? v() : o && await s.acquired();
    } catch (w) {
      w instanceof yt && w.code === "cff_form_locked" && (d = !1, x = Xa), o && !h && s.refused(w);
    } finally {
      u--;
    }
    o && !h && b(x);
  }, g = () => {
    f = m();
  }, b = (x) => {
    clearTimeout(l), l = setTimeout(g, x);
  }, v = () => {
    if (d) {
      d = !1, t.leave(a);
      try {
        localStorage.setItem(i, String(Date.now()));
      } catch {
      }
    }
  }, k = () => {
    h = !0, clearTimeout(l), u > 0 && (d = !0), v();
  }, j = (x) => {
    x.persisted && (h = !1, g());
  }, p = (x) => {
    x.key === i && !h && b(1e3);
  };
  return window.addEventListener("pagehide", k), window.addEventListener("pageshow", j), window.addEventListener("storage", p), g(), () => {
    o = !1, clearTimeout(l), window.removeEventListener("pagehide", k), window.removeEventListener("pageshow", j), window.removeEventListener("storage", p), Promise.all([f, s.idle()]).then(v);
  };
}
function ei(t) {
  return new Promise((r) => {
    if (!t.state.saving) return r();
    const s = t.subscribe(() => {
      t.state.saving || (s(), r());
    });
  });
}
const ti = 3e3;
function ni(t, r) {
  const s = _.useMemo(() => new Gn(t, r), [t, r]), a = _.useSyncExternalStore(s.subscribe, s.snapshot), [i, o] = _.useState(!1), d = i || a.locked, [h, u] = _.useState(null), l = s.dirty(), f = _.useRef(r), [m, g] = _.useState(null);
  _.useEffect(() => {
    let j = !1;
    return s.subscribe(() => {
      const { form: p, issues: x, error: w, saving: N } = s.state;
      N && !j && (f.current = p), !N && j && (w || u(/* @__PURE__ */ new Date()), g(x.length ? { form: f.current, problems: ga(f.current, x) } : null)), j = N;
    });
  }, [s]), _.useEffect(() => {
    let j = !1;
    return Za(t, r.id, {
      idle: () => ei(s),
      acquired: async () => {
        const p = j || s.state.locked;
        p && !s.dirty() && await s.reload(), j = !1, o(!1), p && s.dirty() && await s.save();
      },
      refused: (p) => {
        !(p instanceof yt) || p.code !== "cff_form_locked" || (!j && document.activeElement instanceof HTMLElement && document.activeElement.blur(), j = !0, o(!0));
      }
    });
  }, [t, s, r.id]);
  const b = _.useCallback(() => {
    !d && !s.state.conflict && !s.state.saving && s.save().catch(() => {
    });
  }, [s, d]);
  _.useEffect(() => {
    const j = window.setInterval(() => {
      const p = s.state;
      !d && !p.conflict && !(p.error && p.form === f.current) && !p.saving && s.dirty() && s.save().catch(() => {
      });
    }, ti);
    return () => window.clearInterval(j);
  }, [s, d]);
  const v = _.useMemo(() => m ? pa(m.problems, m.form, a.form) : [], [m, a.form]);
  c.useUnsavedChanges(l, b);
  const k = _.useCallback((j) => s.edit(j), [s]);
  return { controller: s, state: a, form: a.form, dirty: l, savedAt: h, locked: d, problems: v, edit: k, saveNow: b };
}
const fn = 500;
function hi({ formId: t, title: r, config: s, siteEmails: a }) {
  const i = On(s), [o, d] = _.useState(null), [h, u] = _.useState("");
  return c.useBreadcrumbs([{ label: n("Forms"), href: xe.forms() }, { label: (o?.title ?? r) || n("Untitled form") }]), _.useEffect(() => {
    i.request(`admin/forms/${t}`).then(d).catch((l) => u($e(l)));
  }, [i, t]), o ? /* @__PURE__ */ e.jsx(si, { api: i, initial: o, siteEmails: a }) : /* @__PURE__ */ e.jsxs("div", { className: "chatflow-page cf:flex cf:flex-col cf:gap-6", children: [
    /* @__PURE__ */ e.jsx(wt.Head, { title: r || n("Untitled form") }),
    /* @__PURE__ */ e.jsx(c.PageHeader, { title: r || n("Untitled form"), back: { href: xe.forms(), label: n("Forms") } }),
    h ? /* @__PURE__ */ e.jsx("p", { role: "alert", className: "cf:rounded-lg cf:border cf:border-destructive cf:p-3 cf:text-sm cf:text-destructive", children: h }) : /* @__PURE__ */ e.jsxs("div", { role: "status", "aria-label": n("Loading…"), className: "cf:grid cf:gap-6", children: [
      /* @__PURE__ */ e.jsx(c.Skeleton, { className: "cf:h-10 cf:w-full cf:max-w-md" }),
      /* @__PURE__ */ e.jsx(c.Skeleton, { className: "cf:h-10 cf:w-full cf:max-w-2xl" }),
      /* @__PURE__ */ e.jsx(c.Skeleton, { className: "cf:h-64 cf:w-full" })
    ] })
  ] });
}
function si({ api: t, initial: r, siteEmails: s }) {
  const a = ni(t, r), { controller: i, state: o, form: d, dirty: h, edit: u, locked: l, problems: f } = a, m = d.schema;
  c.useBreadcrumbs([{ label: n("Forms"), href: xe.forms() }, { label: d.title || n("Untitled form") }]);
  const [g, b] = c.useConfirm(), [v, k] = _.useState(m.steps[0]?.id ?? ""), [j, p] = _.useState(!1), [x, w] = _.useState(!1), N = Un("build", ["endings", "logic", "design", "settings", "emails", "share", "preview"]), A = fs(d, t, N.value === "build");
  _.useEffect(() => {
    j && N.value === "settings" && (document.getElementById("purpose-question")?.focus(), p(!1));
  }, [j, N.value]);
  const [S, y] = _.useState(null), [E, B] = _.useState(null), I = m.steps.find((C) => C.id === v), T = (C) => {
    C.tab && C.tab !== N.value && N.onValueChange(C.tab), C.tab === "build" && A.setExpanded(!0), C.stepId && k(C.stepId), y(C);
  };
  _.useEffect(() => {
    if (!S || S.tab && S.tab !== N.value) return;
    const C = requestAnimationFrame(() => {
      hs(S.path), y(null);
    });
    return () => cancelAnimationFrame(C);
  }, [S, N.value]), _.useEffect(() => {
    !I && m.steps[0] && k(m.steps[0].id);
  }, [I, m.steps]), _.useEffect(() => {
    if (!d.version) return;
    let C = !0;
    return t.request(`admin/forms/${d.id}/published`).then((R) => C && B(R)).catch(() => C && B(null)), () => {
      C = !1;
    };
  }, [t, d.id, d.version]);
  const $ = _.useMemo(() => Jn(E, d), [E, d]), M = _.useMemo(() => Cs(d, t.config.siteUrl, t.config.features.turnstile, t.config.defaults?.spam?.captcha), [d, t.config]), P = d.version > 0 && E !== null && $.length > 0, q = (C) => u((R) => ({ ...R, schema: C })), Q = (C) => q({ ...m, steps: m.steps.map((R) => R.id === C.id ? C : R) }), fe = _.useRef(null), he = (C) => {
    k(C), window.matchMedia?.("(width < 64rem)").matches && requestAnimationFrame(() => {
      fe.current?.focus({ preventScroll: !0 }), fe.current?.scrollIntoView({ block: "start" });
    });
  }, ye = (C) => {
    const R = m.steps.findIndex((F) => F.id === v), O = R >= 0 ? [...m.steps.slice(0, R + 1), C, ...m.steps.slice(R + 1)] : [...m.steps, C];
    q({ ...m, steps: O }), he(C.id);
  }, me = (C) => ye(es(C, m.steps, i.reservedKeys())), ae = (C) => {
    m.steps.length <= 1 || g(
      L(n("Delete “%s”? Rules that use it are removed, and emails that depend on it are switched off. You can undo this."), C.label || C.key),
      () => u((R) => ts(R, C.id)),
      { label: n("Delete field"), destructive: !0 }
    );
  }, we = async () => {
    try {
      await i.publish(), w(!1), c.toast.success(n("Published. Visitors now get this version."));
    } catch (C) {
      i.state.issues.length && w(!1), c.toast.error(Ln(C));
    }
  }, ge = o.saving ? n("Saving…") : h && (o.error || f.length) ? n("Not saved") : h ? n("Unsaved changes") : a.savedAt ? L(n("Saved %s"), c.formatTime(a.savedAt)) : n("Saved");
  return /* @__PURE__ */ e.jsx(te, { value: { problems: f, readOnly: l }, children: /* @__PURE__ */ e.jsxs("div", { className: "chatflow-page cf:flex cf:flex-col cf:gap-6", children: [
    /* @__PURE__ */ e.jsx(wt.Head, { title: d.title || n("Untitled form") }),
    b,
    /* @__PURE__ */ e.jsxs(
      c.PageHeader,
      {
        title: d.title || n("Untitled form"),
        back: { href: xe.forms(), label: n("Forms") },
        menu: [
          ...d.slug && d.version > 0 && t.config.fullpageBase ? [{ label: n("Open live form"), icon: /* @__PURE__ */ e.jsx(wn, {}), href: `${t.config.siteUrl ?? "/"}${t.config.fullpageBase}/${d.slug}/`, external: !0 }] : [],
          { label: n("Submissions"), href: xe.submissions({ formId: d.id }) }
        ],
        actions: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", "aria-label": n("Undo"), disabled: !o.history.length || o.saving || l, onClick: () => i.undo(), children: /* @__PURE__ */ e.jsx(ds, {}) }),
          /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", "aria-label": n("Redo"), disabled: !o.future.length || o.saving || l, onClick: () => i.redo(), children: /* @__PURE__ */ e.jsx(os, {}) })
        ] }),
        primary: /* @__PURE__ */ e.jsx(c.Button, { onClick: () => w(!0), disabled: !!o.conflict || l, children: n("Publish") }),
        children: [
          /* @__PURE__ */ e.jsx(c.Badge, { variant: "outline", role: "status", children: ge }),
          d.version > 0 ? /* @__PURE__ */ e.jsx(c.Badge, { variant: "success", children: n("Live") }) : /* @__PURE__ */ e.jsx(c.Badge, { variant: "secondary", children: n("Not published") }),
          P && /* @__PURE__ */ e.jsx(c.Badge, { variant: "warning", children: n("Unpublished changes") })
        ]
      }
    ),
    /* @__PURE__ */ e.jsx(ii, { draft: a, onShow: T }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:max-w-xl cf:grid-cols-[auto_minmax(0,1fr)] cf:items-center cf:gap-3", children: [
      /* @__PURE__ */ e.jsxs(c.Label, { htmlFor: "cf-form-title", children: [
        n("Form name"),
        " ",
        /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", className: "cf:text-destructive", children: "*" })
      ] }),
      /* @__PURE__ */ e.jsx(D, { path: "title", children: (C) => /* @__PURE__ */ e.jsx(
        c.Input,
        {
          id: "cf-form-title",
          value: d.title,
          maxLength: 500,
          "aria-required": "true",
          disabled: l,
          ...C,
          onChange: (R) => u((O) => ({ ...O, title: R.target.value }))
        }
      ) })
    ] }),
    /* @__PURE__ */ e.jsxs(c.Tabs, { ...N, children: [
      /* @__PURE__ */ e.jsxs(c.TabsList, { className: "cf:h-auto! cf:flex-wrap cf:justify-start! cf:gap-y-1 cf:*:min-h-8", children: [
        ["build", "endings", "logic", "design", "settings", "emails"].map((C) => /* @__PURE__ */ e.jsxs(c.TabsTrigger, { value: C, children: [
          Mn(C),
          /* @__PURE__ */ e.jsx(Pe, { on: (R) => R.tab === C })
        ] }, C)),
        /* @__PURE__ */ e.jsx(c.TabsTrigger, { value: "share", children: n("Share") }),
        /* @__PURE__ */ e.jsx(c.TabsTrigger, { value: "preview", children: n("Preview") })
      ] }),
      /* @__PURE__ */ e.jsxs(c.TabsContent, { value: "build", className: "cf:mt-4", children: [
        d.settings.purpose && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsx(c.Card, { children: /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:space-y-3 cf:wrap-anywhere", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-wrap cf:items-center cf:justify-between cf:gap-2", children: [
              /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:text-muted-foreground", children: A.title }),
              /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", size: "sm", onClick: () => {
                p(!0), N.onValueChange("settings");
              }, children: A.edit })
            ] }),
            /* @__PURE__ */ e.jsx("h2", { className: "cf:text-base cf:font-medium", children: d.settings.purpose.question }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-2 cf:gap-3 cf:text-sm cf:text-muted-foreground", children: [
              /* @__PURE__ */ e.jsx("span", { children: A.answer }),
              /* @__PURE__ */ e.jsx("span", { children: A.destination })
            ] }),
            A.warning ? /* @__PURE__ */ e.jsxs("div", { role: "alert", children: [
              A.warning,
              " ",
              /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", size: "sm", onClick: A.retry, children: n("Try again") })
            ] }) : /* @__PURE__ */ e.jsx("dl", { className: "cf:divide-y cf:border-t cf:text-sm", children: A.routes?.map(({ answer: C, destination: R }, O) => /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-2 cf:items-center cf:gap-3 cf:py-2", children: [
              /* @__PURE__ */ e.jsx("dt", { children: C }),
              /* @__PURE__ */ e.jsxs("dd", { className: "cf:flex cf:items-center cf:gap-2 cf:font-medium", children: [
                /* @__PURE__ */ e.jsx(bn, { "aria-hidden": "true", className: "cf:size-4 cf:shrink-0 cf:text-muted-foreground" }),
                R
              ] })
            ] }, O)) })
          ] }) }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:my-4 cf:space-y-1", children: [
            /* @__PURE__ */ e.jsxs(c.Button, { variant: "ghost", "aria-expanded": A.expanded, onClick: () => A.setExpanded(!A.expanded), children: [
              /* @__PURE__ */ e.jsx(is, { className: A.expanded ? "cf:rotate-180" : "" }),
              A.toggle,
              /* @__PURE__ */ e.jsx(Pe, { on: (C) => C.tab === "build" })
            ] }),
            /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: A.help })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: d.settings.purpose && !A.expanded ? "cf:hidden" : "cf:grid cf:grid-cols-1 cf:gap-6 cf:lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
              /* @__PURE__ */ e.jsx("h2", { className: "cf:text-sm cf:font-medium", children: L(n("Conversation · %d fields"), m.steps.length) }),
              /* @__PURE__ */ e.jsx(ai, { available: t.config.features.fieldTypes, disabled: l || m.steps.length >= fn, onAdd: me })
            ] }),
            /* @__PURE__ */ e.jsx(
              c.SortableList,
              {
                items: m.steps,
                disabled: l,
                getId: (C) => C.id,
                getLabel: (C) => C.label || C.key,
                onReorder: (C) => q({ ...m, steps: C }),
                children: (C, { handle: R, index: O }) => /* @__PURE__ */ e.jsxs("div", { className: `cf:flex cf:items-center cf:gap-2 cf:border-l-2 cf:p-2 ${C.id === v ? "cf:border-primary cf:bg-muted" : "cf:border-transparent cf:hover:bg-muted/60"}`, children: [
                  /* @__PURE__ */ e.jsx(c.SortableHandle, { ...R, label: L(n("Move %s"), C.label || C.key) }),
                  /* @__PURE__ */ e.jsxs(
                    "button",
                    {
                      type: "button",
                      "data-step-id": C.id,
                      "aria-pressed": C.id === v,
                      onClick: () => he(C.id),
                      className: "cf:flex cf:min-w-0 cf:flex-1 cf:flex-col cf:items-start cf:text-left",
                      children: [
                        /* @__PURE__ */ e.jsxs("span", { className: "cf:flex cf:w-full cf:items-center cf:gap-2", children: [
                          /* @__PURE__ */ e.jsx("span", { className: "cf:text-xs cf:text-muted-foreground cf:tabular-nums", children: String(O + 1).padStart(2, "0") }),
                          /* @__PURE__ */ e.jsx("span", { className: "cf:truncate cf:font-medium", children: C.label || C.key }),
                          /* @__PURE__ */ e.jsx(Pe, { on: (F) => F.stepId === C.id })
                        ] }),
                        /* @__PURE__ */ e.jsxs("span", { className: "cf:text-xs cf:text-muted-foreground", children: [
                          Ct(C.type),
                          C.required ? ` · ${n("Required")}` : "",
                          C.hiddenByDefault ? ` · ${n("Hidden")}` : "",
                          C.showIf ? ` · ${n("Only if…")}` : ""
                        ] })
                      ]
                    }
                  )
                ] })
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { ref: fe, tabIndex: -1, className: "cf:min-w-0 cf:scroll-mt-20 cf:space-y-2", children: [
            I && /* @__PURE__ */ e.jsx(
              c.Button,
              {
                className: "cf:lg:hidden",
                variant: "outline",
                size: "sm",
                onClick: () => document.querySelector('[data-step-id][aria-pressed="true"]')?.focus(),
                children: n("Back to questions")
              }
            ),
            I ? /* @__PURE__ */ e.jsx(
              Zs,
              {
                step: I,
                schema: m,
                reservedValues: i.reservedOptionValues(I.id),
                onChange: Q,
                onRenameKey: (C) => u((R) => Zn(R, I.id, C)),
                onRenameOption: (C, R) => u((O) => Xn(O, I.id, C, R)),
                actions: /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-1", children: [
                  /* @__PURE__ */ e.jsx(
                    c.Button,
                    {
                      variant: "ghost",
                      size: "icon",
                      className: "cf:size-8",
                      "aria-label": L(n("Duplicate “%s”"), I.label || I.key),
                      disabled: m.steps.length >= fn,
                      onClick: () => ye(Qn(I, m.steps, i.reservedKeys())),
                      children: /* @__PURE__ */ e.jsx(ut, {})
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    c.Button,
                    {
                      variant: "ghost",
                      size: "icon",
                      className: "cf:size-8 cf:text-destructive",
                      "aria-label": L(n("Delete “%s”"), I.label || I.key),
                      disabled: m.steps.length <= 1,
                      onClick: () => ae(I),
                      children: /* @__PURE__ */ e.jsx(Y, {})
                    }
                  )
                ] })
              },
              I.id
            ) : /* @__PURE__ */ e.jsx(c.Card, { children: /* @__PURE__ */ e.jsx(c.CardContent, { className: "cf:text-muted-foreground", children: n("Add a field to start.") }) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "endings", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(U, { children: /* @__PURE__ */ e.jsx(Ss, { form: d, siteUrl: t.config.siteUrl, onChange: (C) => u(() => C) }) }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "design", className: "cf:mt-4", children: /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-[minmax(0,1fr)] cf:gap-6 cf:xl:grid-cols-[minmax(0,1fr)_26rem]", children: [
        /* @__PURE__ */ e.jsxs(c.CollapsibleCardGroup, { className: "cf:gap-6", children: [
          /* @__PURE__ */ e.jsx(U, { children: /* @__PURE__ */ e.jsx(ja, { form: d, onChange: (C) => u(() => C) }) }),
          /* @__PURE__ */ e.jsx(Pt, { form: d, group: "design", defaults: t.config.defaults, languages: t.config.languages, locale: t.config.locale, onChange: (C) => u(() => C) })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "cf:xl:sticky cf:xl:top-4 cf:xl:self-start", children: /* @__PURE__ */ e.jsx($t, { form: d, config: t.config }) })
      ] }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "settings", className: "cf:mt-4", children: /* @__PURE__ */ e.jsxs(c.CollapsibleCardGroup, { className: "cf:gap-6", children: [
        /* @__PURE__ */ e.jsx(U, { children: /* @__PURE__ */ e.jsx(ms, { reveal: j, form: d, api: t, onChange: (C) => u(() => C) }) }),
        ["general", "privacy", "spam"].map((C) => /* @__PURE__ */ e.jsx(Pt, { form: d, group: C, defaults: t.config.defaults, languages: t.config.languages, locale: t.config.locale, timezone: t.config.timezone, onChange: (R) => u(() => R) }, C)),
        /* @__PURE__ */ e.jsx(Ja, { form: d, locale: t.config.locale, onChange: (C) => u(() => C) })
      ] }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "emails", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(U, { children: /* @__PURE__ */ e.jsx(xa, { api: t, form: d, siteEmails: s, onChange: (C) => u(() => C), save: () => i.save() }) }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "share", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(Ga, { form: d, config: t.config }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "preview", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx("div", { className: "cf:mx-auto cf:w-full cf:max-w-3xl", children: /* @__PURE__ */ e.jsx($t, { form: d, config: t.config, height: 680 }) }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "logic", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(la, { form: d, onChange: (C) => u(() => C), onOpenStep: (C) => {
        A.setExpanded(!0), k(C), N.onValueChange("build");
      } }) })
    ] }),
    /* @__PURE__ */ e.jsx(c.Dialog, { open: x, onOpenChange: w, children: /* @__PURE__ */ e.jsxs(c.DialogContent, { children: [
      /* @__PURE__ */ e.jsxs(c.DialogHeader, { children: [
        /* @__PURE__ */ e.jsx(c.DialogTitle, { children: d.version > 0 ? n("Publish a new version?") : n("Publish this form?") }),
        /* @__PURE__ */ e.jsx(c.DialogDescription, { children: d.version > 0 ? n("Visitors who start the form from now on get the new version. Conversations in progress keep the one they started with.") : n("The form becomes available to visitors. Later edits stay in the draft until you publish again.") })
      ] }),
      d.version > 0 && ($.length ? /* @__PURE__ */ e.jsx("ul", { className: "cf:list-disc cf:pl-5 cf:text-sm", children: $.map((C) => /* @__PURE__ */ e.jsx("li", { children: C }, C)) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: n("Nothing changed since the live version.") })),
      M.length > 0 && /* @__PURE__ */ e.jsxs("div", { role: "status", className: "cf:rounded-lg cf:border cf:border-amber-500/40 cf:bg-amber-500/10 cf:p-3 cf:text-sm", children: [
        /* @__PURE__ */ e.jsx("p", { className: "cf:font-medium", children: n("Check before you publish") }),
        /* @__PURE__ */ e.jsx("ul", { className: "cf:mt-1 cf:list-disc cf:pl-5", children: M.map((C) => /* @__PURE__ */ e.jsx("li", { children: C.text }, C.text)) })
      ] }),
      /* @__PURE__ */ e.jsxs(c.DialogFooter, { children: [
        /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", onClick: () => w(!1), children: n("Cancel") }),
        /* @__PURE__ */ e.jsx(c.Button, { onClick: () => {
          we();
        }, disabled: o.saving || l, children: o.saving ? n("Publishing…") : d.version > 0 ? n("Publish new version") : n("Publish") })
      ] })
    ] }) })
  ] }) });
}
function ai({ available: t, disabled: r, onAdd: s }) {
  return /* @__PURE__ */ e.jsxs(c.DropdownMenu, { children: [
    /* @__PURE__ */ e.jsx(c.DropdownMenuTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", size: "sm", disabled: r, children: [
      /* @__PURE__ */ e.jsx(z, {}),
      " ",
      n("Add a field")
    ] }) }),
    /* @__PURE__ */ e.jsx(c.DropdownMenuContent, { align: "end", className: "cf:max-h-96 cf:overflow-y-auto", children: Ws(t).map((a, i) => /* @__PURE__ */ e.jsxs("div", { children: [
      i > 0 && /* @__PURE__ */ e.jsx(c.DropdownMenuSeparator, {}),
      /* @__PURE__ */ e.jsx(c.DropdownMenuLabel, { children: a.label }),
      a.types.map((o) => /* @__PURE__ */ e.jsx(c.DropdownMenuItem, { onSelect: () => s(o), children: Ct(o) }, o))
    ] }, a.label)) })
  ] });
}
function ii({ draft: t, onShow: r }) {
  const { controller: s, state: a, problems: i } = t;
  return t.locked ? /* @__PURE__ */ e.jsx(
    Se,
    {
      tone: "warning",
      title: n("Another admin is editing this form"),
      text: n("You can look around, but not change anything yet. What you typed before is kept. Once they close the form, you can edit it here, usually within seconds.")
    }
  ) : a.conflict ? /* @__PURE__ */ e.jsxs(
    Se,
    {
      tone: "error",
      title: n("Someone else saved this form"),
      text: n("Your edits are kept here but not saved. Load their version (your edits are lost), or keep yours and save over it."),
      children: [
        /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", size: "sm", onClick: () => {
          s.reload();
        }, children: n("Load their version") }),
        /* @__PURE__ */ e.jsx(c.Button, { size: "sm", onClick: () => {
          s.rebaseLocal().then(() => t.saveNow());
        }, children: n("Keep mine") })
      ]
    }
  ) : i.length ? /* @__PURE__ */ e.jsx(Se, { tone: "error", title: t.dirty ? n("The draft was not saved") : n("The form was not published"), text: n("Check the marked fields. What you typed is kept."), children: /* @__PURE__ */ e.jsx("ul", { className: "cf:w-full cf:list-disc cf:pl-5 cf:text-sm", children: i.slice(0, 10).map((o, d) => /* @__PURE__ */ e.jsxs("li", { children: [
    /* @__PURE__ */ e.jsx("button", { type: "button", className: "cf:text-left cf:font-medium cf:underline cf:underline-offset-4", onClick: () => r(o), children: o.where || n("Form") }),
    ": ",
    o.text
  ] }, d)) }) }) : a.error && !a.issues.length ? /* @__PURE__ */ e.jsx(Se, { tone: "error", title: n("The draft was not saved"), text: a.error, children: /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", size: "sm", onClick: () => t.saveNow(), children: n("Try again") }) }) : null;
}
function Se({ tone: t, title: r, text: s, children: a }) {
  return /* @__PURE__ */ e.jsxs("div", { role: "alert", className: `cf:flex cf:flex-wrap cf:items-center cf:gap-3 cf:rounded-lg cf:border cf:p-3 cf:text-sm ${t === "error" ? "cf:border-destructive cf:text-destructive" : "cf:border-amber-500/40 cf:bg-amber-500/10"}`, children: [
    /* @__PURE__ */ e.jsxs("div", { className: "cf:min-w-0 cf:flex-1", children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:font-medium", children: r }),
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm", children: s })
    ] }),
    a
  ] });
}
export {
  hi as default
};
