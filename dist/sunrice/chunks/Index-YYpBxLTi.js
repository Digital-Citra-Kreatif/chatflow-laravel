import { c as se, s as L, _ as n, j as e, u as l, b as P, i as on, e as X, f as cn, a as dn, d as ne, r as Ht } from "./urls-DV9rYOrS.js";
import { e as Q, r as un, u as Ke, w as fn, m as ot, a as ct, c as hn, d as gn, D as mn, p as pn, f as bn, g as xn, h as vn, i as yn, j as jn } from "./model-DKKdAw5w.js";
import { T as O } from "./trash-DC2z1rPg.js";
import { P as q, R as wn } from "./rotate-ccw-DJExExvU.js";
import { i as Kt, n as Z, r as dt, C as Ye } from "./value-i7Ki9Xpp.js";
import { C as kn, D as Cn } from "./download-_M9Po1DE.js";
import { u as Sn } from "./useConfirm-BnAilIGn.js";
const Yt = {
  name: "external-link",
  size: 24,
  node: [
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
    ["path", { d: "M10 14 21 3", key: "gplh6r" }],
    ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
  ]
};
Yt.node;
const Jt = se(Yt);
const Gt = {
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
Gt.node;
const Nn = se(Gt);
const Wt = {
  name: "redo-2",
  size: 24,
  node: [
    ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
    ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
  ]
};
Wt.node;
const Tn = se(Wt);
const Qt = {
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
Qt.node;
const En = se(Qt);
const Xt = {
  name: "undo-2",
  size: 24,
  node: [
    ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
    ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
  ]
};
Xt.node;
const Bn = se(Xt);
function Je(t, i = "", o = []) {
  if (/[\x00-\x1f\x7f\\]|%(?:0[ad]|5c)/i.test(t)) return n("The address has a line break or a backslash in it.");
  if (!t || /^\/(?!\/)/.test(t)) return "";
  const a = /^https?:\/\/([^/?#]*)/i.exec(t)?.[1];
  if (a === "") return n("This is not a complete web address.");
  if (a === void 0) return n("Start the address with https://");
  if (a.includes("@")) return n("The address must not contain a user name or password.");
  if (/[{}]/.test(a)) return o.length ? "" : n("Type the website’s address in full: an answer can only fill in what comes after it.");
  let r;
  try {
    r = new URL(t.replace(/\{\{[^{}]*\}\}/g, "x"));
  } catch {
    return n("This is not a complete web address.");
  }
  return r.protocol === "http:" && !i.startsWith(`${r.origin}/`) ? n("Use an https:// address: visitors are not sent to an insecure one.") : "";
}
function In(t, i = "") {
  const o = [], a = t.settings.completion?.allowedRedirectHosts ?? [];
  return t.schema.endings.forEach((r, s) => {
    const c = r.type === "redirect" ? Je(r.url ?? "", i, a) : "";
    c && o.push({ text: L(n("%1$s: visitors will not be redirected. %2$s"), Q(r, s), c) });
    for (const u of r.buttons ?? []) {
      const f = u.action === "link" ? Je(u.url ?? "", i, a) : "";
      f && o.push({ text: L(n("%1$s: the button “%2$s” will not show. %3$s"), Q(r, s), u.label, f) });
    }
  }), o;
}
function An({ form: t, siteUrl: i, onChange: o }) {
  const { schema: a } = t, r = t.settings.completion, s = r?.defaultEndingId ?? a.endings[0]?.id ?? "", c = (d) => o({
    ...t,
    schema: { ...a, endings: a.endings.map((g) => g.id === d.id ? d : g) }
  }), u = (d) => o({
    ...t,
    settings: { ...t.settings, completion: { ...r, defaultEndingId: s, ...d } }
  }), f = () => o({
    ...t,
    schema: { ...a, endings: [...a.endings, { id: Ke("end"), type: "message", messages: [n("Thank you!")] }] }
  });
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    /* @__PURE__ */ e.jsxs(l.Card, { children: [
      /* @__PURE__ */ e.jsx(l.CardHeader, { children: /* @__PURE__ */ e.jsx(l.CardTitle, { children: n("Finishing") }) }),
      /* @__PURE__ */ e.jsxs(l.CardContent, { className: "cf:grid cf:gap-4 cf:sm:grid-cols-2", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(l.Label, { htmlFor: "cf-default-ending", children: n("Default ending") }),
          /* @__PURE__ */ e.jsxs(l.Select, { value: s, onValueChange: (d) => u({ defaultEndingId: d }), children: [
            /* @__PURE__ */ e.jsx(l.SelectTrigger, { id: "cf-default-ending", children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
            /* @__PURE__ */ e.jsx(l.SelectContent, { children: a.endings.map((d, g) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: d.id, children: Q(d, g) }, d.id)) })
          ] }),
          /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("Used unless a rule chooses another ending.") })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(l.Label, { htmlFor: "cf-review", children: n("After the last question") }),
          /* @__PURE__ */ e.jsxs(l.Select, { value: r?.review ?? "off", onValueChange: (d) => u({ review: d }), children: [
            /* @__PURE__ */ e.jsx(l.SelectTrigger, { id: "cf-review", children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
            /* @__PURE__ */ e.jsxs(l.SelectContent, { children: [
              /* @__PURE__ */ e.jsx(l.SelectItem, { value: "off", children: n("Submit automatically") }),
              /* @__PURE__ */ e.jsx(l.SelectItem, { value: "button", children: n("Show a Submit button") }),
              /* @__PURE__ */ e.jsx(l.SelectItem, { value: "show", children: n("Show the answers for review, then Submit") })
            ] })
          ] })
        ] })
      ] })
    ] }),
    a.endings.map((d, g) => {
      const m = Je(d.url ?? "", i, r?.allowedRedirectHosts);
      return /* @__PURE__ */ e.jsxs(l.Card, { children: [
        /* @__PURE__ */ e.jsxs(l.CardHeader, { className: "cf:flex cf:flex-row cf:items-center cf:justify-between cf:gap-2", children: [
          /* @__PURE__ */ e.jsx(l.CardTitle, { className: "cf:truncate", children: Q(d, g) }),
          /* @__PURE__ */ e.jsx(
            l.Button,
            {
              variant: "ghost",
              size: "icon",
              className: "cf:size-8",
              "aria-label": n("Remove ending"),
              disabled: a.endings.length <= 1,
              onClick: () => o(un(t, d.id)),
              children: /* @__PURE__ */ e.jsx(O, {})
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs(l.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
            /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-ending-type-${d.id}`, children: n("Ending type") }),
            /* @__PURE__ */ e.jsxs(l.Select, { value: d.type, onValueChange: (h) => c({ ...d, type: h }), children: [
              /* @__PURE__ */ e.jsx(l.SelectTrigger, { id: `cf-ending-type-${d.id}`, children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
              /* @__PURE__ */ e.jsxs(l.SelectContent, { children: [
                /* @__PURE__ */ e.jsx(l.SelectItem, { value: "message", children: n("Show a thank-you message") }),
                /* @__PURE__ */ e.jsx(l.SelectItem, { value: "redirect", children: n("Go to a page or WhatsApp") })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
            /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-ending-messages-${d.id}`, children: n("Messages (one per line)") }),
            /* @__PURE__ */ e.jsx(
              l.Textarea,
              {
                id: `cf-ending-messages-${d.id}`,
                rows: 3,
                value: d.messages?.join(`
`) ?? "",
                onChange: (h) => c({ ...d, messages: h.target.value.split(`
`).slice(0, 50) })
              }
            )
          ] }),
          d.type === "redirect" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-ending-url-${d.id}`, children: n("Redirect URL") }),
              /* @__PURE__ */ e.jsx(
                l.Input,
                {
                  id: `cf-ending-url-${d.id}`,
                  type: "url",
                  value: d.url ?? "",
                  placeholder: "https://",
                  "aria-describedby": `cf-ending-url-help-${d.id}`,
                  onChange: (h) => c({ ...d, url: h.target.value })
                }
              ),
              m && /* @__PURE__ */ e.jsx("p", { role: "status", className: "cf:text-sm cf:text-destructive", children: L(n("Visitors will not be redirected. %s"), m) }),
              /* @__PURE__ */ e.jsx("p", { id: `cf-ending-url-help-${d.id}`, className: "cf:text-xs cf:text-muted-foreground", children: n("The submission is saved before the visitor leaves. A wa.me link opens WhatsApp with a message the visitor still sends.") })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
              /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-ending-append-${d.id}`, children: n("Add answers to the link") }),
              /* @__PURE__ */ e.jsx(l.Switch, { id: `cf-ending-append-${d.id}`, checked: !!d.appendQuery, onCheckedChange: (h) => c({ ...d, appendQuery: h }) })
            ] }),
            d.appendQuery && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-ending-keys-${d.id}`, children: n("Answers to add (field keys, comma separated)") }),
              /* @__PURE__ */ e.jsx(
                l.Input,
                {
                  id: `cf-ending-keys-${d.id}`,
                  value: d.queryKeys?.join(", ") ?? "",
                  onChange: (h) => c({ ...d, queryKeys: h.target.value.split(",").map((x) => x.trim()).filter(Boolean).slice(0, 100) })
                }
              )
            ] })
          ] })
        ] })
      ] }, d.id);
    }),
    /* @__PURE__ */ e.jsxs(l.Button, { variant: "outline", className: "cf:self-start", disabled: a.endings.length >= 20, onClick: f, children: [
      /* @__PURE__ */ e.jsx(q, {}),
      " ",
      n("Add ending")
    ] })
  ] });
}
function nt({ label: t, value: i, validate: o, onCommit: a, help: r }) {
  const s = P.useId(), [c, u] = P.useState(i), [f, d] = P.useState("");
  P.useEffect(() => {
    u(i), d("");
  }, [i]);
  const g = () => {
    if (c === i) return;
    const m = o(c);
    d(m), m || a(c);
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(l.Label, { htmlFor: s, children: t }),
    /* @__PURE__ */ e.jsx(
      l.Input,
      {
        id: s,
        value: c,
        "aria-invalid": f ? !0 : void 0,
        "aria-describedby": `${s}-help`,
        onChange: (m) => u(m.target.value),
        onBlur: g,
        onKeyDown: (m) => {
          m.key === "Enter" && g(), m.key === "Escape" && (u(i), d(""));
        }
      }
    ),
    /* @__PURE__ */ e.jsx("p", { id: `${s}-help`, className: f ? "cf:text-xs cf:text-destructive" : "cf:text-xs cf:text-muted-foreground", children: f || r })
  ] });
}
const _n = [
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
function Ge(t) {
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
function Zt(t) {
  return { answer: n("Answer"), variable: n("Variable"), hidden: n("Hidden value"), url: n("URL parameter") }[t];
}
function de(t) {
  return {
    show: n("Show"),
    hide: n("Hide"),
    jump: n("Go to"),
    require: n("Make required"),
    unrequire: n("Make optional"),
    end: n("End with"),
    set_variable: n("Set variable")
  }[t];
}
const We = (t) => t === "is_empty" || t === "is_not_empty", re = (t) => t === "in" || t === "not_in", ut = (t) => t === "between";
function Qe(t) {
  return "field" in t;
}
function Xe(t) {
  return t.steps.filter((i) => !on(i.type));
}
function ae(t, i) {
  const o = Xe(t);
  return { field: (o.find((r) => r.id === i || r.key === i) ?? o[0] ?? t.steps[0])?.key ?? "field", source: "answer", op: "eq", value: "" };
}
function Mn(t, i) {
  const o = t.steps.findIndex((r) => r.id === i), a = t.steps[o + 1] ?? t.steps[0];
  return { if: { all: [ae(t, i)] }, then: { action: "jump", to: a?.id ?? "" } };
}
function Pn(t) {
  return Array.isArray(t) ? t.map(String).join(", ") : t == null ? "" : String(t);
}
function Ze(t, i) {
  if ("all" in t || "any" in t) {
    const r = "all" in t ? t.all : t.any;
    return r.length ? r.map((c) => Qe(c) ? Ze(c, i) : `(${Ze(c, i)})`).join("all" in t ? ` ${n("and")} ` : ` ${n("or")} `) : n("always");
  }
  const o = t.source ?? "answer", a = o === "answer" ? i.steps.find((r) => r.key === t.field)?.label || t.field : `${Zt(o)} ${t.field}`;
  return We(t.op) ? `${a} ${Ge(t.op)}` : `${a} ${Ge(t.op)} ${Pn(t.value)}`;
}
function Rn(t, i) {
  if (t.action === "set_variable") {
    const a = t.operation === "add" ? "+" : t.operation === "subtract" ? "−" : "=";
    return `${de("set_variable")} ${t.key} ${a} ${String(t.value)}`;
  }
  if (t.action === "end") {
    const a = i.endings.findIndex((r) => r.id === t.to);
    return `${de("end")} ${a >= 0 ? L(n("ending %d"), a + 1) : t.to}`;
  }
  const o = i.steps.find((a) => a.id === t.to);
  return `${de(t.action)} ${o ? o.label || o.key : t.to}`;
}
const Ln = 50;
function Dn({ schema: t, rules: i, onChange: o, after: a, actions: r = ["jump", "show", "hide", "require", "unrequire", "end", "set_variable"] }) {
  const s = (c, u) => o(i.map((f, d) => d === c ? u : f));
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3", children: [
    i.map((c, u) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3 cf:rounded-md cf:border cf:p-3", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
        /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("If") }),
        /* @__PURE__ */ e.jsx(l.Button, { variant: "ghost", size: "icon", className: "cf:size-8", "aria-label": n("Remove rule"), onClick: () => o(i.filter((f, d) => d !== u)), children: /* @__PURE__ */ e.jsx(O, {}) })
      ] }),
      /* @__PURE__ */ e.jsx(fe, { schema: t, value: c.if, onChange: (f) => s(u, { ...c, if: f }) }),
      /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("Then") }),
      /* @__PURE__ */ e.jsx(qn, { schema: t, value: c.then, actions: r, onChange: (f) => s(u, { ...c, then: f }) })
    ] }, u)),
    /* @__PURE__ */ e.jsxs(
      l.Button,
      {
        variant: "outline",
        size: "sm",
        className: "cf:self-start",
        disabled: i.length >= Ln || !t.steps.length,
        onClick: () => o([...i, Mn(t, a)]),
        children: [
          /* @__PURE__ */ e.jsx(q, {}),
          " ",
          n("Add rule")
        ]
      }
    )
  ] });
}
function fe({ schema: t, value: i, onChange: o, depth: a = 0 }) {
  const r = Qe(i) ? { all: [i] } : i, s = "any" in r ? "any" : "all", c = "any" in r ? r.any : r.all, u = (f) => o(s === "any" ? { any: f } : { all: f });
  return /* @__PURE__ */ e.jsxs("div", { className: `cf:flex cf:flex-col cf:gap-2 ${a ? "cf:rounded-md cf:border-l-2 cf:pl-3" : ""}`, children: [
    c.length > 1 && /* @__PURE__ */ e.jsxs(l.Select, { value: s, onValueChange: (f) => o(f === "any" ? { any: c } : { all: c }), children: [
      /* @__PURE__ */ e.jsx(l.SelectTrigger, { className: "cf:w-48", "aria-label": n("Match"), children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
      /* @__PURE__ */ e.jsxs(l.SelectContent, { children: [
        /* @__PURE__ */ e.jsx(l.SelectItem, { value: "all", children: n("All of these are true") }),
        /* @__PURE__ */ e.jsx(l.SelectItem, { value: "any", children: n("Any of these is true") })
      ] })
    ] }),
    c.map((f, d) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-start cf:gap-2", children: [
      /* @__PURE__ */ e.jsx("div", { className: "cf:min-w-0 cf:flex-1", children: Qe(f) ? /* @__PURE__ */ e.jsx($n, { schema: t, value: f, onChange: (g) => u(c.map((m, h) => h === d ? g : m)) }) : /* @__PURE__ */ e.jsx(fe, { schema: t, value: f, depth: a + 1, onChange: (g) => u(c.map((m, h) => h === d ? g : m)) }) }),
      /* @__PURE__ */ e.jsx(l.Button, { variant: "ghost", size: "icon", className: "cf:size-8 cf:shrink-0", "aria-label": n("Remove condition"), onClick: () => u(c.filter((g, m) => m !== d)), children: /* @__PURE__ */ e.jsx(O, {}) })
    ] }, d)),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-2", children: [
      /* @__PURE__ */ e.jsxs(l.Button, { variant: "ghost", size: "sm", onClick: () => u([...c, ae(t)]), children: [
        /* @__PURE__ */ e.jsx(q, {}),
        " ",
        n("Condition")
      ] }),
      a < 2 && /* @__PURE__ */ e.jsxs(l.Button, { variant: "ghost", size: "sm", onClick: () => u([...c, { any: [ae(t)] }]), children: [
        /* @__PURE__ */ e.jsx(q, {}),
        " ",
        n("Group")
      ] })
    ] }),
    !c.length && /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("No conditions: the rule always applies.") })
  ] });
}
function $n({ schema: t, value: i, onChange: o }) {
  const a = i.source ?? "answer", r = a === "answer" ? t.steps.find((c) => c.key === i.field) : void 0, s = r?.options?.length ? r.options : null;
  return (
    // Sized by the inspector it stands in, not by the window: four columns only when there is room for them.
    /* @__PURE__ */ e.jsx("div", { className: "cf:@container", children: /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-2 cf:@sm:grid-cols-2 cf:@2xl:grid-cols-[8rem_minmax(0,1fr)_10rem_minmax(0,1fr)]", children: [
      /* @__PURE__ */ e.jsxs(l.Select, { value: a, onValueChange: (c) => {
        const u = c, f = u === "answer" ? Xe(t)[0]?.key : u === "variable" ? t.variables?.[0]?.key : "";
        o({ ...i, source: u, field: f ?? "", value: "" });
      }, children: [
        /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": n("Compare"), children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
        /* @__PURE__ */ e.jsx(l.SelectContent, { children: ["answer", "variable", "hidden", "url"].map((c) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: c, children: Zt(c) }, c)) })
      ] }),
      a === "answer" || a === "variable" ? /* @__PURE__ */ e.jsxs(l.Select, { value: i.field, onValueChange: (c) => o({ ...i, field: c, value: "" }), children: [
        /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": a === "answer" ? n("Question") : n("Variable"), children: /* @__PURE__ */ e.jsx(l.SelectValue, { placeholder: n("Choose…") }) }),
        /* @__PURE__ */ e.jsx(l.SelectContent, { children: a === "answer" ? t.steps.filter((c) => Xe(t).includes(c) || c.key === i.field).map((c) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: c.key, children: c.label || c.key }, c.id)) : (t.variables ?? []).map((c) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: c.key, children: c.key }, c.key)) })
      ] }) : /* @__PURE__ */ e.jsx(
        l.Input,
        {
          "aria-label": n("Name"),
          value: i.field,
          placeholder: a === "url" ? "utm_source" : "field_key",
          onChange: (c) => o({ ...i, field: c.target.value })
        }
      ),
      /* @__PURE__ */ e.jsxs(l.Select, { value: i.op, onValueChange: (c) => {
        const u = c;
        o({ ...i, op: u, value: We(u) ? void 0 : re(u) || ut(u) ? [] : "" });
      }, children: [
        /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": n("Operator"), children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
        /* @__PURE__ */ e.jsx(l.SelectContent, { children: _n.map((c) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: c, children: Ge(c) }, c)) })
      ] }),
      !We(i.op) && (ut(i.op) ? /* @__PURE__ */ e.jsx("div", { className: "cf:grid cf:grid-cols-2 cf:gap-2", children: [0, 1].map((c) => /* @__PURE__ */ e.jsx(
        l.Input,
        {
          "aria-label": c ? n("To") : n("From"),
          value: String((Array.isArray(i.value) ? i.value : [])[c] ?? ""),
          onChange: (u) => {
            const f = [...Array.isArray(i.value) ? i.value : [], "", ""].slice(0, 2);
            f[c] = et(u.target.value), o({ ...i, value: f });
          }
        },
        c
      )) }) : s && !re(i.op) ? /* @__PURE__ */ e.jsxs(l.Select, { value: String(i.value ?? ""), onValueChange: (c) => o({ ...i, value: c }), children: [
        /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": n("Value"), children: /* @__PURE__ */ e.jsx(l.SelectValue, { placeholder: n("Choose…") }) }),
        /* @__PURE__ */ e.jsx(l.SelectContent, { children: s.map((c) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: c.value, children: c.label }, c.id)) })
      ] }) : /* @__PURE__ */ e.jsx(
        l.Input,
        {
          "aria-label": n("Value"),
          value: Array.isArray(i.value) ? i.value.join(", ") : String(i.value ?? ""),
          placeholder: re(i.op) ? n("a, b, c") : "",
          onChange: (c) => o({
            ...i,
            value: re(i.op) ? c.target.value.split(",").map((u) => u.trim()).filter(Boolean) : et(c.target.value)
          })
        }
      ))
    ] }) })
  );
}
function et(t) {
  return t.trim() !== "" && Number.isFinite(Number(t)) && !/^0\d/.test(t.trim()) ? Number(t) : t;
}
function qn({ schema: t, value: i, actions: o, onChange: a }) {
  const r = (s) => {
    a(s === "set_variable" ? { action: s, key: t.variables?.[0]?.key ?? "", operation: "set", value: "" } : s === "end" ? { action: s, to: t.endings[0]?.id ?? "" } : { action: s, to: "to" in i && i.action !== "end" ? i.to : t.steps[0]?.id ?? "" });
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-2 cf:sm:grid-cols-[10rem_minmax(0,1fr)]", children: [
    /* @__PURE__ */ e.jsxs(l.Select, { value: i.action, onValueChange: (s) => r(s), children: [
      /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": n("Action"), children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
      /* @__PURE__ */ e.jsx(l.SelectContent, { children: o.map((s) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: s, children: de(s) }, s)) })
    ] }),
    i.action === "set_variable" ? /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-3 cf:gap-2", children: [
      /* @__PURE__ */ e.jsxs(l.Select, { value: i.key, onValueChange: (s) => a({ ...i, key: s }), children: [
        /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": n("Variable"), children: /* @__PURE__ */ e.jsx(l.SelectValue, { placeholder: n("Variable") }) }),
        /* @__PURE__ */ e.jsx(l.SelectContent, { children: (t.variables ?? []).map((s) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: s.key, children: s.key }, s.key)) })
      ] }),
      /* @__PURE__ */ e.jsxs(l.Select, { value: i.operation, onValueChange: (s) => a({ ...i, operation: s }), children: [
        /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": n("Operation"), children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
        /* @__PURE__ */ e.jsxs(l.SelectContent, { children: [
          /* @__PURE__ */ e.jsx(l.SelectItem, { value: "set", children: n("to") }),
          /* @__PURE__ */ e.jsx(l.SelectItem, { value: "add", children: n("plus") }),
          /* @__PURE__ */ e.jsx(l.SelectItem, { value: "subtract", children: n("minus") })
        ] })
      ] }),
      /* @__PURE__ */ e.jsx(l.Input, { "aria-label": n("Value"), value: String(i.value ?? ""), onChange: (s) => a({ ...i, value: et(s.target.value) }) })
    ] }) : /* @__PURE__ */ e.jsxs(l.Select, { value: i.to, onValueChange: (s) => a({ ...i, to: s }), children: [
      /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": n("Target"), children: /* @__PURE__ */ e.jsx(l.SelectValue, { placeholder: n("Choose…") }) }),
      /* @__PURE__ */ e.jsx(l.SelectContent, { children: i.action === "end" ? t.endings.map((s, c) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: s.id, children: Q(s, c) }, s.id)) : t.steps.map((s) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: s.id, children: s.label || s.key }, s.id)) })
    ] })
  ] });
}
function at(t) {
  return {
    short_text: n("Short text"),
    long_text: n("Long text"),
    email: n("Email"),
    phone: n("Phone"),
    number: n("Number"),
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
function Fn(t) {
  const i = [
    { label: n("Basic"), types: ["statement", "short_text", "long_text", "email", "phone", "number", "date"] },
    { label: n("Choices"), types: ["single_choice", "multi_choice", "yes_no", "consent"] },
    { label: n("Ratings"), types: ["rating", "scale", "nps", "slider"] },
    { label: n("Advanced"), types: ["address", "media", "file_upload", "calculated", "hidden", "summary"] }
  ], o = new Set(i.flatMap((a) => a.types));
  return [
    ...i.map((a) => ({ ...a, types: a.types.filter((r) => t.includes(r)) })),
    { label: n("Other"), types: t.filter((a) => !o.has(a)) }
  ].filter((a) => a.types.length > 0);
}
function en(t) {
  return !["statement", "summary", "media", "hidden", "calculated"].includes(t);
}
const le = ["short_text", "long_text", "email", "phone"];
function Un() {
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
    { path: "validation.minLength", label: n("Minimum length"), kind: "number", section: "validation", types: le },
    { path: "validation.maxLength", label: n("Maximum length"), kind: "number", section: "validation", types: le },
    {
      path: "validation.format",
      label: n("Format"),
      kind: "select",
      section: "validation",
      types: le,
      fallback: "text",
      options: () => [{ value: "text", label: n("Any text") }, { value: "url", label: n("URL") }, { value: "email", label: n("Email address") }]
    },
    { path: "validation.pattern", label: n("Custom pattern (regular expression)"), kind: "text", section: "validation", types: le },
    { path: "validation.min", label: n("Minimum"), kind: "number", section: "validation", types: ["number", "slider"] },
    { path: "validation.max", label: n("Maximum"), kind: "number", section: "validation", types: ["number", "slider"] },
    { path: "validation.step", label: n("Increment"), kind: "number", section: "validation", types: ["number", "slider"] },
    { path: "settings.unit", label: n("Unit suffix"), kind: "text", section: "validation", types: ["number", "slider"] },
    { path: "validation.min", label: n("Earliest date"), kind: "date", section: "validation", types: ["date"] },
    { path: "validation.max", label: n("Latest date"), kind: "date", section: "validation", types: ["date"] },
    { path: "validation.minAge", label: n("Minimum age (years)"), kind: "number", section: "validation", types: ["date"] },
    { path: "validation.minSelections", label: n("Minimum selections"), kind: "number", section: "validation", types: ["multi_choice"] },
    { path: "validation.maxSelections", label: n("Maximum selections"), kind: "number", section: "validation", types: ["multi_choice"] },
    { path: "validation.maxBytes", label: n("Maximum bytes per file (blank = 10 MiB)"), kind: "number", section: "validation", types: ["file_upload"] },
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
        { value: "numeric", label: n("Numbers") },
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
function xe(t, i) {
  return Un().filter((o) => o.section === i && (o.types === "all" || (o.types === "input" ? en(t) : o.types.includes(t))));
}
function Vn(t, i) {
  return i.split(".").reduce((o, a) => o && typeof o == "object" ? o[a] : void 0, t);
}
function On(t, i, o) {
  const a = i.split("."), r = (s, c) => {
    const u = { ...s ?? {} }, f = a[c];
    if (c === a.length - 1)
      o === void 0 || o === "" ? delete u[f] : u[f] = o;
    else {
      const d = r(u[f], c + 1);
      d && Object.keys(d).length ? u[f] = d : delete u[f];
    }
    return u;
  };
  return r(t, 0);
}
const J = "__inherit";
function ue({ target: t, setting: i, onChange: o }) {
  const a = P.useId(), r = Vn(t, i.path), s = r ?? i.fallback, c = (h) => o(On(t, i.path, h)), u = i.help?.(), f = i.inherited?.(), d = f === void 0 ? "" : typeof f == "boolean" ? f ? n("On") : n("Off") : String(f), g = L(n("Site default (%s)"), d || n("empty"));
  if (i.kind === "toggle" && i.inherited)
    return /* @__PURE__ */ e.jsx(ft, { id: a, label: i.label, help: u, children: /* @__PURE__ */ e.jsxs(l.Select, { value: r === void 0 ? J : r ? "on" : "off", onValueChange: (h) => c(h === J ? void 0 : h === "on"), children: [
      /* @__PURE__ */ e.jsx(l.SelectTrigger, { id: a, children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
      /* @__PURE__ */ e.jsxs(l.SelectContent, { children: [
        /* @__PURE__ */ e.jsx(l.SelectItem, { value: J, children: g }),
        /* @__PURE__ */ e.jsx(l.SelectItem, { value: "on", children: n("On") }),
        /* @__PURE__ */ e.jsx(l.SelectItem, { value: "off", children: n("Off") })
      ] })
    ] }) });
  if (i.kind === "toggle") {
    const h = i.invert ? s === !1 : !!s;
    return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-start cf:justify-between cf:gap-4", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1", children: [
        /* @__PURE__ */ e.jsx(l.Label, { htmlFor: a, children: i.label }),
        u && /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: u })
      ] }),
      /* @__PURE__ */ e.jsx(l.Switch, { id: a, checked: h, onCheckedChange: (x) => c(i.invert ? !x : x) })
    ] });
  }
  if (i.kind === "checklist") {
    const h = Array.isArray(s) ? s : [];
    return /* @__PURE__ */ e.jsxs("fieldset", { className: "cf:flex cf:flex-col cf:gap-2", children: [
      /* @__PURE__ */ e.jsx("legend", { className: "cf:mb-1 cf:text-sm cf:font-medium", children: i.label }),
      i.options?.().map((x) => /* @__PURE__ */ e.jsxs("label", { className: "cf:flex cf:items-center cf:gap-2 cf:text-sm", children: [
        /* @__PURE__ */ e.jsx(
          l.Checkbox,
          {
            checked: h.includes(x.value),
            onCheckedChange: (w) => c(w ? [...h.filter((v) => v !== x.value), x.value] : h.filter((v) => v !== x.value))
          }
        ),
        x.label
      ] }, x.value))
    ] });
  }
  const m = i.inherited ? g : i.fallback !== void 0 && typeof i.fallback != "object" ? String(i.fallback) : void 0;
  return /* @__PURE__ */ e.jsx(ft, { id: a, label: i.label, help: u, children: i.kind === "select" ? /* @__PURE__ */ e.jsxs(l.Select, { value: r === void 0 && i.inherited ? J : String(s ?? ""), onValueChange: (h) => c(h === J ? void 0 : h), children: [
    /* @__PURE__ */ e.jsx(l.SelectTrigger, { id: a, children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
    /* @__PURE__ */ e.jsxs(l.SelectContent, { children: [
      i.inherited && /* @__PURE__ */ e.jsx(l.SelectItem, { value: J, children: g }),
      i.options?.().map((h) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: h.value, children: h.label }, h.value))
    ] })
  ] }) : i.kind === "textarea" ? /* @__PURE__ */ e.jsx(l.Textarea, { id: a, rows: 3, value: String(r ?? ""), placeholder: m, onChange: (h) => c(h.target.value) }) : i.kind === "number" ? /* @__PURE__ */ e.jsx(zn, { id: a, value: typeof r == "number" ? r : void 0, placeholder: m, min: i.min, max: i.max, onChange: c }) : i.kind === "list" ? /* @__PURE__ */ e.jsx(
    l.Input,
    {
      id: a,
      value: Array.isArray(r) ? r.join(", ") : "",
      onChange: (h) => c(h.target.value.split(",").map((x) => x.trim()).filter(Boolean))
    }
  ) : i.kind === "color" ? /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-2", children: [
    /* @__PURE__ */ e.jsx(
      "input",
      {
        type: "color",
        "aria-label": L(n("%s colour picker"), i.label),
        className: "cf:h-9 cf:w-12 cf:shrink-0 cf:cursor-pointer cf:rounded-md cf:border cf:bg-transparent",
        style: /^#[0-9a-f]{6}$/i.test(String(r ?? "")) ? void 0 : { opacity: 0.35 },
        value: /^#[0-9a-f]{6}$/i.test(String(r ?? "")) ? String(r) : "#ffffff",
        onChange: (h) => c(h.target.value)
      }
    ),
    /* @__PURE__ */ e.jsx(l.Input, { id: a, value: String(r ?? ""), placeholder: m ?? n("Default"), onChange: (h) => c(h.target.value) })
  ] }) : /* @__PURE__ */ e.jsx(
    l.Input,
    {
      id: a,
      type: i.kind === "date" ? "date" : "text",
      value: String(r ?? ""),
      placeholder: m,
      onChange: (h) => c(i.upper ? h.target.value.toUpperCase() : h.target.value)
    }
  ) });
}
function ft({ id: t, label: i, help: o, children: a }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(l.Label, { htmlFor: t, children: i }),
    a,
    o && /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: o })
  ] });
}
function zn({ id: t, value: i, placeholder: o, min: a, max: r, onChange: s }) {
  const [c, u] = P.useState(i === void 0 ? "" : String(i));
  return P.useEffect(() => u(i === void 0 ? "" : String(i)), [i]), /* @__PURE__ */ e.jsx(
    l.Input,
    {
      id: t,
      type: "number",
      inputMode: "decimal",
      value: c,
      placeholder: o,
      min: a,
      max: r,
      onChange: (f) => {
        u(f.target.value), f.target.value === "" ? s(void 0) : Number.isFinite(Number(f.target.value)) && s(Number(f.target.value));
      }
    }
  );
}
const Hn = /^[a-z][a-z0-9_]{0,63}$/, ve = 200;
function Kn({ step: t, schema: i, reservedValues: o, onChange: a, onRenameKey: r, onRenameOption: s, actions: c }) {
  const u = en(t.type), f = xe(t.type, "validation");
  return /* @__PURE__ */ e.jsxs(l.Card, { className: "cf:gap-4", children: [
    /* @__PURE__ */ e.jsxs(l.CardHeader, { className: "cf:flex cf:flex-row cf:items-start cf:justify-between cf:gap-2", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:min-w-0", children: [
        /* @__PURE__ */ e.jsx(l.CardTitle, { className: "cf:truncate", children: t.label || t.key }),
        /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: at(t.type) })
      ] }),
      c
    ] }),
    /* @__PURE__ */ e.jsx(l.CardContent, { children: /* @__PURE__ */ e.jsxs(l.Tabs, { defaultValue: "content", children: [
      /* @__PURE__ */ e.jsxs(l.TabsList, { children: [
        /* @__PURE__ */ e.jsx(l.TabsTrigger, { value: "content", children: n("Content") }),
        f.length > 0 && /* @__PURE__ */ e.jsx(l.TabsTrigger, { value: "validation", children: n("Validation") }),
        /* @__PURE__ */ e.jsxs(l.TabsTrigger, { value: "logic", children: [
          n("Rules"),
          t.logic?.length ? ` · ${t.logic.length}` : ""
        ] }),
        /* @__PURE__ */ e.jsx(l.TabsTrigger, { value: "advanced", children: n("Advanced") })
      ] }),
      /* @__PURE__ */ e.jsxs(l.TabsContent, { value: "logic", className: "cf:mt-4 cf:flex cf:flex-col cf:gap-3", children: [
        /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("Rules run after this question is answered, in order. A choice can also lead somewhere on its own (Content → option → More).") }),
        /* @__PURE__ */ e.jsx(Dn, { schema: i, rules: t.logic ?? [], after: t.id, onChange: (d) => a({ ...t, logic: d }) })
      ] }),
      /* @__PURE__ */ e.jsxs(l.TabsContent, { value: "content", className: "cf:mt-4 cf:flex cf:flex-col cf:gap-4", children: [
        /* @__PURE__ */ e.jsx(Yn, { step: t, onChange: a }),
        u && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
          /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-required-${t.id}`, children: n("Required") }),
          /* @__PURE__ */ e.jsx(
            l.Switch,
            {
              id: `cf-required-${t.id}`,
              checked: t.required || t.type === "consent",
              disabled: t.type === "consent",
              onCheckedChange: (d) => a({ ...t, required: d })
            }
          )
        ] }),
        xe(t.type, "content").map((d) => /* @__PURE__ */ e.jsx(ue, { target: t, setting: d, onChange: a }, d.path)),
        (t.type === "single_choice" || t.type === "multi_choice") && /* @__PURE__ */ e.jsx(Jn, { step: t, schema: i, reservedValues: o, onChange: a, onRenameOption: s }),
        ["rating", "scale", "nps"].includes(t.type) && /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("Rating: 1–5, scale: 1–10, NPS: 0–10. Answers are stored as numbers.") })
      ] }),
      f.length > 0 && /* @__PURE__ */ e.jsx(l.TabsContent, { value: "validation", className: "cf:mt-4 cf:flex cf:flex-col cf:gap-4", children: f.map((d) => /* @__PURE__ */ e.jsx(ue, { target: t, setting: d, onChange: a }, `${d.path}-${d.label}`)) }),
      /* @__PURE__ */ e.jsxs(l.TabsContent, { value: "advanced", className: "cf:mt-4 cf:flex cf:flex-col cf:gap-4", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-label-${t.id}`, children: n("Label") }),
          /* @__PURE__ */ e.jsx(l.Input, { id: `cf-label-${t.id}`, value: t.label, onChange: (d) => a({ ...t, label: d.target.value }) }),
          /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("How the question is named in the inbox, exports and emails. Follows the first message until you change it.") })
        ] }),
        /* @__PURE__ */ e.jsx(
          nt,
          {
            label: n("Field key"),
            value: t.key,
            onCommit: r,
            validate: (d) => Hn.test(d) ? i.steps.some((g) => g.id !== t.id && g.key === d) ? n("Another field already uses this key.") : "" : n("Start with a lowercase letter; use only lowercase letters, numbers and underscores (64 max)."),
            help: n("Applied when you leave the field. Rules, merge tags, formulas and notifications that use the old key are updated.")
          }
        ),
        xe(t.type, "advanced").map((d) => /* @__PURE__ */ e.jsx(ue, { target: t, setting: d, onChange: a }, d.path))
      ] })
    ] }, t.id) })
  ] });
}
function Yn({ step: t, onChange: i }) {
  const o = (a) => i(fn(t, a));
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3", children: [
    t.messages.map((a, r) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
        /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-message-${t.id}-${r}`, children: t.messages.length > 1 ? L(n("Message %d"), r + 1) : n("Bot message") }),
        t.messages.length > 1 && /* @__PURE__ */ e.jsx(l.Button, { variant: "ghost", size: "sm", className: "cf:h-7 cf:text-destructive", onClick: () => o(t.messages.filter((s, c) => c !== r)), children: n("Remove") })
      ] }),
      /* @__PURE__ */ e.jsx(
        l.Textarea,
        {
          id: `cf-message-${t.id}-${r}`,
          rows: 2,
          value: a,
          onChange: (s) => o(t.messages.map((c, u) => u === r ? s.target.value : c))
        }
      )
    ] }, r)),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between cf:gap-2", children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("Use {{field_key}} to repeat an earlier answer.") }),
      /* @__PURE__ */ e.jsxs(l.Button, { variant: "outline", size: "sm", disabled: t.messages.length >= 20, onClick: () => o([...t.messages, ""]), children: [
        /* @__PURE__ */ e.jsx(q, {}),
        " ",
        n("Add message")
      ] })
    ] })
  ] });
}
function Jn({ step: t, schema: i, reservedValues: o, onChange: a, onRenameOption: r }) {
  const s = t.options ?? [], [c, u] = P.useState(""), f = (h) => a({ ...t, options: h }), d = () => [...o, ...s.map((h) => h.value)], g = () => {
    const h = L(n("Option %d"), s.length + 1);
    f([...s, ot(ct(h, d()), h)]);
  }, m = () => {
    const h = d(), x = c.split(`
`).map((w) => w.trim()).filter(Boolean).slice(0, ve - s.length).map((w) => {
      const v = ct(w, h);
      return h.push(v), ot(v, w);
    });
    f([...s, ...x]), u("");
  };
  return /* @__PURE__ */ e.jsxs("fieldset", { className: "cf:flex cf:flex-col cf:gap-3", children: [
    /* @__PURE__ */ e.jsx("legend", { className: "cf:mb-1 cf:text-sm cf:font-medium", children: n("Options") }),
    /* @__PURE__ */ e.jsx(l.SortableList, { items: s, getId: (h) => h.id, getLabel: (h) => h.label, onReorder: (h) => f(h), children: (h, { handle: x }) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2 cf:rounded-md cf:border cf:p-3", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:gap-2", children: [
        /* @__PURE__ */ e.jsx(l.SortableHandle, { ...x, label: L(n("Move %s"), h.label) }),
        /* @__PURE__ */ e.jsx(
          l.Input,
          {
            "aria-label": n("Option label"),
            value: h.label,
            onChange: (w) => f(s.map((v) => v.id === h.id ? { ...v, label: w.target.value } : v))
          }
        ),
        /* @__PURE__ */ e.jsx(
          l.Button,
          {
            variant: "ghost",
            size: "icon",
            className: "cf:size-8 cf:shrink-0",
            "aria-label": L(n("Remove %s"), h.label),
            disabled: s.length <= 1,
            onClick: () => f(s.filter((w) => w.id !== h.id)),
            children: /* @__PURE__ */ e.jsx(O, {})
          }
        )
      ] }),
      /* @__PURE__ */ e.jsxs("details", { className: "cf:text-sm", children: [
        /* @__PURE__ */ e.jsx("summary", { className: "cf:cursor-pointer cf:text-muted-foreground", children: n("More") }),
        /* @__PURE__ */ e.jsxs("div", { className: "cf:mt-2 cf:flex cf:flex-col cf:gap-3", children: [
          /* @__PURE__ */ e.jsx(
            nt,
            {
              label: n("Stored value"),
              value: h.value,
              onCommit: (w) => r(h.id, w),
              validate: (w) => w.trim() ? w.length > 255 ? n("Use 255 characters or fewer.") : s.some((v) => v.id !== h.id && v.value === w) || o.includes(w) ? n("Another option already uses this value.") : "" : n("Enter a stored value."),
              help: n("What exports and rules see. Rules that compare against it are updated.")
            }
          ),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-2 cf:gap-2", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(l.Label, { children: n("Emoji") }),
              /* @__PURE__ */ e.jsx(l.Input, { value: h.emoji ?? "", onChange: (w) => f(s.map((v) => v.id === h.id ? { ...v, emoji: w.target.value } : v)) })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(l.Label, { children: n("Reaction text") }),
              /* @__PURE__ */ e.jsx(l.Input, { value: h.reaction ?? "", onChange: (w) => f(s.map((v) => v.id === h.id ? { ...v, reaction: w.target.value } : v)) })
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "cf:flex cf:items-center cf:gap-2", children: [
            /* @__PURE__ */ e.jsx(l.Checkbox, { checked: !!h.isExclusive, onCheckedChange: (w) => f(s.map((v) => v.id === h.id ? { ...v, isExclusive: w } : v)) }),
            n("Exclusive (none of the above)")
          ] }),
          /* @__PURE__ */ e.jsx(
            Gn,
            {
              option: h,
              step: t,
              schema: i,
              onChange: (w) => f(s.map((v) => v.id === h.id ? { ...v, logic: w } : v))
            }
          ),
          t.type === "single_choice" && /* @__PURE__ */ e.jsxs("label", { className: "cf:flex cf:items-center cf:gap-2", children: [
            /* @__PURE__ */ e.jsx(l.Checkbox, { checked: !!h.isOther, onCheckedChange: (w) => f(s.map((v) => v.id === h.id ? { ...v, isOther: w } : v)) }),
            n("“Other”: lets the visitor type an answer")
          ] })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ e.jsxs(l.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: s.length >= ve, onClick: g, children: [
      /* @__PURE__ */ e.jsx(q, {}),
      " ",
      n("Add option")
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-bulk-${t.id}`, children: n("Add several (one per line)") }),
      /* @__PURE__ */ e.jsx(l.Textarea, { id: `cf-bulk-${t.id}`, rows: 3, value: c, onChange: (h) => u(h.target.value) }),
      /* @__PURE__ */ e.jsx(l.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: !c.trim() || s.length >= ve, onClick: m, children: n("Add these options") })
    ] })
  ] });
}
function Gn({ option: t, step: i, schema: o, onChange: a }) {
  const r = t.logic ?? [], s = r.length === 1 ? r[0] : null, c = s && "all" in s.if && s.if.all.length === 0 && s.then.action === "jump" ? s.then.to : "";
  if (r.length && !c)
    return /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: L(n("This choice has %d rules of its own."), r.length) });
  const u = o.steps.slice(o.steps.findIndex((f) => f.id === i.id) + 1);
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(l.Label, { children: n("When chosen, continue to") }),
    /* @__PURE__ */ e.jsxs(l.Select, { value: c || "next", onValueChange: (f) => a(f === "next" ? [] : [{ if: { all: [] }, then: { action: "jump", to: f } }]), children: [
      /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": n("When chosen, continue to"), children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
      /* @__PURE__ */ e.jsxs(l.SelectContent, { children: [
        /* @__PURE__ */ e.jsx(l.SelectItem, { value: "next", children: n("The next question") }),
        u.map((f) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: f.id, children: f.label || f.key }, f.id))
      ] })
    ] })
  ] });
}
function Wn(t) {
  return t.runtimeUrl || `${t.pluginUrl}build/runtime/runtime.js`;
}
function Qn(t, i) {
  const o = t.settings.sessions ?? {};
  return {
    form: {
      id: t.id || 1,
      title: t.title,
      slug: t.slug,
      version: t.version,
      schema: t.schema,
      appearance: t.settings.appearance ?? i.defaults?.appearance ?? {},
      phrases: t.settings.phrases ?? {},
      session: {
        savePartial: o.savePartial ?? !0,
        resumeEnabled: o.resumeEnabled ?? !0,
        resumePrompt: o.resumePrompt ?? !0,
        resumeDays: o.resumeDays ?? 30,
        storageNotice: o.storageNotice ?? !1
      },
      completion: { review: t.settings.completion?.review ?? "off" },
      language: t.settings.language ?? "site"
    },
    features: { ...i.features, engagement: !1 }
  };
}
function Xn(t) {
  typeof t == "function" ? t() : t?.unmount ? t.unmount() : t?.destroy?.();
}
function ht({ form: t, config: i, height: o = 560 }) {
  const a = P.useRef(null), [r, s] = P.useState(""), [c, u] = P.useState(0), { flowPositions: f, ...d } = t.schema, g = JSON.stringify({ title: t.title, schema: d, settings: t.settings });
  return P.useEffect(() => {
    let m, h = !0;
    const x = window.setTimeout(async () => {
      try {
        const w = await import(
          /* @vite-ignore */
          Wn(i)
        );
        if (!h || !a.current) return;
        a.current.replaceChildren(), m = w.mountRuntime(a.current, {
          form: Qn(t, i),
          preview: !0,
          locale: i.locale,
          context: { now: (/* @__PURE__ */ new Date()).toISOString(), ...t.settings.completion?.defaultEndingId ? { defaultEndingId: t.settings.completion.defaultEndingId } : {} }
        }), s("");
      } catch (w) {
        h && s(X(w));
      }
    }, 500);
    return () => {
      h = !1, window.clearTimeout(x), Xn(m);
    };
  }, [g, c, i]), /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("Preview: answers are not sent or saved.") }),
      /* @__PURE__ */ e.jsxs(l.Button, { variant: "ghost", size: "sm", onClick: () => u((m) => m + 1), children: [
        /* @__PURE__ */ e.jsx(wn, {}),
        " ",
        n("Start over")
      ] })
    ] }),
    r && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", role: "alert", children: r }),
    /* @__PURE__ */ e.jsx("div", { ref: a, "data-testid": "chat-preview", className: "cf:overflow-auto cf:rounded-lg cf:border cf:bg-background", style: { height: o } })
  ] });
}
const tt = 1e12;
function ye(t) {
  if (!Number.isFinite(t) || Math.abs(t) > tt) throw new Error("Invalid calculation.");
  return t;
}
function Zn(t, i = {}, o = {}, a = !1) {
  if (!t.length || t.length > 512 || /[^\t\n\r\f\v -~]/.test(t)) throw new Error("Invalid calculation.");
  const r = t.match(/(?:answer|variable)\.[a-z][a-z0-9_]{0,63}|[0-9]+(?:\.[0-9]+)?|[()+*/-]|[^\t\n\r\f\v ]/g) ?? [];
  if (r.length > 128) throw new Error("Invalid calculation.");
  let s = 0;
  const c = (f = 0, d = 0) => {
    if (d > 16) throw new Error("Invalid calculation.");
    const g = r[s++];
    let m;
    if (g === "+" || g === "-") m = (g === "-" ? -1 : 1) * c(3, d + 1);
    else if (g === "(") {
      if (m = c(0, d + 1), r[s++] !== ")") throw new Error("Invalid calculation.");
    } else if (g && /^(answer|variable)\.[a-z][a-z0-9_]{0,63}$/.test(g)) {
      const [h, x] = g.split("."), w = (h === "answer" ? i : o)[x];
      if (w != null && typeof w != "number") throw new Error("Invalid calculation.");
      m = w ?? 0;
    } else if (g && /^[0-9]+(?:\.[0-9]+)?$/.test(g)) m = Number(g);
    else throw new Error("Invalid calculation.");
    for (ye(m); s < r.length; ) {
      const h = r[s], x = h === "+" || h === "-" ? 1 : h === "*" || h === "/" ? 2 : 0;
      if (!x || x < f) break;
      s++;
      const w = c(x + 1, d + 1);
      m = a ? 1 : ye(h === "+" ? m + w : h === "-" ? m - w : h === "*" ? m * w : m / w);
    }
    return ye(m);
  }, u = c();
  if (s !== r.length) throw new Error("Invalid calculation.");
  return Math.floor(u * 1e6 + 0.5) / 1e6 || 0;
}
function ea(t) {
  const i = [...t.matchAll(/(answer|variable)\.([a-z][a-z0-9_]{0,63})/g)].map((r) => ({ source: r[1], key: r[2] })), o = {}, a = {};
  for (const r of i) (r.source === "answer" ? o : a)[r.key] = 1;
  return Zn(t, o, a, !0), i;
}
function ta(t, i) {
  const o = JSON.parse(JSON.stringify(t));
  delete o.experiments;
  for (const a of i.copy ?? []) {
    const r = o.steps.find((s) => s.id === a.stepId);
    if (!r) throw new Error("Invalid variant.");
    r.messages = [...a.messages];
  }
  if (i.stepOrder) {
    if (i.stepOrder.length !== o.steps.length || new Set(i.stepOrder).size !== o.steps.length) throw new Error("Invalid variant.");
    o.steps = i.stepOrder.map((a) => {
      const r = o.steps.find((s) => s.id === a);
      if (!r) throw new Error("Invalid variant.");
      return r;
    });
  }
  return o;
}
function na(t) {
  const i = [], o = new Map(t.steps.map((d, g) => [d.key, { step: d, index: g }])), a = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set([...t.steps.map((d) => d.id), ...t.endings.map((d) => d.id)]), s = new Map((t.variables ?? []).map((d) => [d.key, d.type])), c = (d, g) => i.push(Kt(d, "invalid_power", g));
  for (const [d, g] of (t.flowPositions ?? []).entries())
    (!r.has(g.id) || a.has(g.id)) && c(`/flowPositions/${d}`, "Graph positions must reference unique existing nodes."), a.add(g.id);
  for (const [d, g] of (t.variables ?? []).entries()) typeof g.default == "number" && Math.abs(g.default) > tt && c(`/variables/${d}`, "Numeric variables are limited to +/- 1e12.");
  t.steps.forEach((d, g) => {
    for (const m of [...d.logic ?? [], ...(d.options ?? []).flatMap((h) => h.logic ?? [])]) m.then.action === "set_variable" && typeof m.then.value == "number" && Math.abs(m.then.value) > tt && c(`/steps/${g}/logic`, "Numeric variables are limited to +/- 1e12.");
    if (d.type === "calculated")
      try {
        for (const m of ea(d.settings?.expression ?? ""))
          if (m.source === "variable")
            s.get(m.key) !== "number" && c(`/steps/${g}/settings/expression`, "Calculations reference numeric variables only.");
          else {
            const h = o.get(m.key);
            (!h || h.index >= g || !["number", "rating", "scale", "nps", "slider", "calculated"].includes(h.step.type)) && c(`/steps/${g}/settings/expression`, "Calculations reference earlier numeric answers only.");
          }
      } catch {
        c(`/steps/${g}/settings/expression`, "Use bounded arithmetic with answer.key or variable.key.");
      }
  });
  const u = (d, g, m = 0) => {
    if (m > 16) {
      c(g, "Outcome conditions may nest at most 16 levels.");
      return;
    }
    if ("all" in d || "any" in d)
      for (const h of "all" in d ? d.all : d.any) u(h, g, m + 1);
    else ((d.source ?? "answer") === "answer" ? !o.has(d.field) : d.source === "variable" && !s.has(d.field)) && c(g, "Outcome references a missing answer or variable.");
  };
  (t.outcomes ?? []).forEach((d, g) => {
    t.endings.some((m) => m.id === d.endingId) || c(`/outcomes/${g}`, "Outcome references a missing ending."), u(d.if, `/outcomes/${g}/if`);
  });
  const f = /* @__PURE__ */ new Set();
  return (t.experiments ?? []).forEach((d, g) => {
    f.has(d.id) && c(`/experiments/${g}`, "Experiment IDs must be unique."), f.add(d.id);
    const m = /* @__PURE__ */ new Set();
    d.variants.forEach((h, x) => {
      const w = `/experiments/${g}/variants/${x}`;
      `${d.id}:${h.id}`.length > 64 && c(w, "Combined experiment and variant identifier must fit 64 ASCII characters."), m.has(h.id) && c(w, "Variant IDs must be unique."), m.add(h.id);
      const v = /* @__PURE__ */ new Set();
      for (const M of h.copy ?? [])
        (!t.steps.some((p) => p.id === M.stepId) || v.has(M.stepId)) && c(w, "Copy references must be unique existing steps."), v.add(M.stepId);
      if (h.stepOrder) {
        const M = /* @__PURE__ */ new Set(["hidden", "summary", "calculated"]), p = new Set(t.steps.flatMap((C) => [...C.logic ?? [], ...(C.options ?? []).flatMap((y) => y.logic ?? [])].filter((y) => y.then.action === "jump").map((y) => "to" in y.then ? y.then.to : "")));
        t.steps.forEach((C, y) => {
          if (C.logic?.length || C.options?.some((b) => b.logic?.length) || C.hiddenByDefault || M.has(C.type) || p.has(C.id)) {
            h.stepOrder[y] !== C.id && c(w, "Order variants must keep branching, hidden, summary and calculated steps fixed.");
            const b = new Set(t.steps.slice(0, y).map((E) => E.id));
            h.stepOrder.slice(0, y).some((E) => !b.has(E)) && c(w, "Order variants cannot cross a dependency boundary.");
          }
        });
        try {
          ta(t, h);
        } catch {
          c(w, "Step order must be an exact permutation of all steps.");
        }
      }
    });
  }), i;
}
const aa = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "campaign", "tracking", "cff_locale", "cff_theme"], sa = "Cookie sources are restricted to supported attribution/preference cookies.";
function ia(t) {
  return aa.some((i) => i === t);
}
function ra(t) {
  const i = [], o = (p, C, y) => {
    i.push(Kt(p, C, y));
  };
  if (!Array.isArray(t.steps) || !t.steps.length || t.steps.length > 500 || !Array.isArray(t.endings) || !t.endings.length)
    return o("", "invalid_schema", "The schema needs 1–500 steps and an ending."), i;
  const a = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), c = new Map((t.variables ?? []).map((p) => [p.key, p.type])), u = /* @__PURE__ */ new Set();
  (t.variables ?? []).forEach((p, C) => {
    u.has(p.key) && o(`/variables/${C}/key`, "duplicate_key", "Variable keys must be unique."), u.add(p.key), (p.type === "number" ? !Z(p.default) : typeof p.default !== p.type) && o(`/variables/${C}/default`, "invalid_variable", "The variable default has an invalid type.");
  });
  const f = new Set(t.endings.map((p) => p.id)), d = (p, C) => {
    a.has(p) && o(C, "duplicate_id", "IDs must be globally unique."), a.add(p);
  };
  t.steps.forEach((p, C) => {
    p.type === "hidden" && p.settings?.source === "cookie" && !ia(p.settings.sourceKey ?? p.key) && o(`/steps/${C}/settings/sourceKey`, "restricted_cookie", sa), r.has(p.key) && o(`/steps/${C}/key`, "duplicate_key", "Field keys must be unique."), r.set(p.key, C), s.set(p.id, C), d(p.id, `/steps/${C}/id`);
    const y = /* @__PURE__ */ new Set();
    (p.options ?? []).forEach((b, E) => {
      d(b.id, `/steps/${C}/options/${E}/id`), y.has(b.value) && o(`/steps/${C}/options/${E}/value`, "duplicate_value", "Option values must be unique."), y.add(b.value);
    });
  }), t.endings.forEach((p, C) => {
    d(p.id, `/endings/${C}/id`), (p.buttons ?? []).forEach((y, b) => d(y.id, `/endings/${C}/buttons/${b}/id`));
  }), (t.groups ?? []).forEach((p, C) => {
    d(p.id, `/groups/${C}/id`), p.stepIds.forEach((y, b) => {
      s.has(y) || o(`/groups/${C}/stepIds/${b}`, "missing_reference", "The referenced step does not exist.");
    });
  });
  const g = (p, C, y, b = 0) => {
    if (b > 64) {
      o(C, "condition_depth", "Conditions may nest at most 64 levels.");
      return;
    }
    if ("all" in p || "any" in p) {
      const k = "all" in p ? "all" : "any";
      ("all" in p ? p.all : p.any).forEach((N, T) => g(N, `${C}/${k}/${T}`, y, b + 1));
      return;
    }
    const E = p.source ?? "answer";
    E === "answer" ? r.has(p.field) ? r.get(p.field) > y && o(C + "/field", "later_reference", "This condition references a later answer.") : o(C + "/field", "missing_reference", "The referenced answer does not exist.") : E === "variable" && !c.has(p.field) && o(C + "/field", "missing_reference", "The referenced variable does not exist."), p.op === "matches" && !dt(p.value) && o(C + "/value", "invalid_pattern", "The validation pattern is not supported.");
  }, m = (p, C) => {
    if (p.action === "set_variable") {
      const y = c.get(p.key);
      y ? (p.value !== null && typeof p.value !== y || p.operation !== "set" && (y !== "number" || typeof p.value != "number")) && o(C, "invalid_variable", "The variable action has an invalid type.") : o(C + "/key", "missing_reference", "The referenced variable does not exist.");
    } else (p.action === "end" ? f : s).has(p.to) || o(C + "/to", "missing_reference", "The navigation or visibility target does not exist.");
  }, h = /* @__PURE__ */ new Map(), x = t.steps.flatMap((p) => [...p.logic ?? [], ...(p.options ?? []).flatMap((C) => C.logic ?? [])]), w = /* @__PURE__ */ new Set([...t.steps.filter((p) => p.hiddenByDefault).map((p) => p.id), ...x.filter((p) => p.then.action === "hide").map((p) => p.then.to)]);
  t.steps.forEach((p, C) => {
    const y = `/steps/${C}`;
    cn(p.type) || o(y + "/type", "unsupported_type", "This field type is not supported."), p.validation?.pattern !== void 0 && !dt(p.validation.pattern) && o(y + "/validation/pattern", "invalid_pattern", "The validation pattern is not supported."), p.validation?.mxCheck && o(y + "/validation/mxCheck", "unsupported_validation", "MX checking is not enabled."), ["single_choice", "multi_choice"].includes(p.type) && !p.options?.length && o(y + "/options", "missing_options", "Choice fields need at least one option."), [...p.logic ?? [], ...(p.options ?? []).flatMap((S) => S.logic ?? [])].forEach((S) => {
      if (S.then.action === "jump") {
        const N = h.get(p.id) ?? /* @__PURE__ */ new Set();
        N.add(S.then.to), h.set(p.id, N);
      }
    });
    const E = (S, N) => {
      S.length > 100 && o(N, "invalid_schema", "A field may have at most 100 rules."), S.forEach((T, A) => {
        g(T.if, `${N}/${A}/if`, C), m(T.then, `${N}/${A}/then`);
      });
    };
    E(p.logic ?? [], y + "/logic"), (p.options ?? []).forEach((S, N) => E(S.logic ?? [], `${y}/options/${N}/logic`)), p.options && p.options.length > 200 && o(y + "/options", "invalid_schema", "A field may have at most 200 options.");
    const k = p.validation ?? {};
    if (["rating", "scale", "nps"].includes(p.type) && (k.min !== void 0 || k.max !== void 0 || k.step !== void 0) && o(y + "/validation", "unsupported_validation", "Score fields use a fixed numeric range."), p.type === "slider") {
      const S = k.min ?? 0, N = k.max ?? 100, T = k.step ?? 1;
      (!Z(S) || !Z(N) || !Z(T) || Math.abs(Number(S)) > 1e4 || Math.abs(Number(N)) > 1e4 || Number(S) >= Number(N) || Number(T) <= 0 || Number(T) > Number(N) - Number(S)) && o(y + "/validation", "invalid_range", "Slider bounds and increment must form a valid finite range.");
    }
    for (const [S, N] of [[k.minLength, k.maxLength], [k.minSelections, k.maxSelections], [k.min, k.max]])
      S !== void 0 && N !== void 0 && typeof S == typeof N && S > N && o(y + "/validation", "invalid_range", "Minimum must not exceed maximum.");
    if (k.step !== void 0 && (!Z(k.step) || k.step <= 0) && o(y + "/validation/step", "invalid_range", "The numeric increment must be positive."), p.type !== "single_choice" && p.options?.some((S) => S.isOther) && o(y + "/options", "unsupported_other", "Other free text is only supported for single-choice fields."), t.steps[C + 1] && (w.has(p.id) || !p.logic?.some((S) => ["jump", "end"].includes(S.then.action) && "all" in S.if && !S.if.all.length))) {
      const S = h.get(p.id) ?? /* @__PURE__ */ new Set();
      S.add(t.steps[C + 1].id), h.set(p.id, S);
    }
  }), t.steps.forEach((p, C) => {
    if (i.some((E) => E.code === "duplicate_id")) return;
    const y = [...h.get(p.id) ?? []], b = /* @__PURE__ */ new Set();
    for (; y.length; ) {
      const E = y.shift();
      if (E === p.id) {
        o(`/steps/${C}/logic`, "potential_loop", "Navigation rules may revisit this step.");
        break;
      }
      b.has(E) || (b.add(E), y.push(...h.get(E) ?? []));
    }
  });
  const v = /* @__PURE__ */ new Set(), M = [0];
  for (; M.length; ) {
    const p = M.shift();
    if (v.has(p) || !t.steps[p]) continue;
    v.add(p);
    const C = t.steps[p];
    let y = !0;
    for (const b of C.logic ?? []) {
      if (b.then.action === "jump") {
        const E = s.get(b.then.to);
        E !== void 0 && M.push(E);
      }
      if ((b.then.action === "jump" || b.then.action === "end") && "all" in b.if && !b.if.all.length) {
        y = !1;
        break;
      }
    }
    for (const b of C.options ?? []) for (const E of b.logic ?? []) if (E.then.action === "jump") {
      const k = s.get(E.then.to);
      k !== void 0 && M.push(k);
    }
    (y || w.has(C.id)) && M.push(p + 1);
  }
  return t.steps.forEach((p, C) => {
    v.has(C) || o(`/steps/${C}`, "unreachable_step", "No possible navigation path reaches this step.");
  }), [...i, ...na(t)];
}
function la({ form: t, onChange: i, onOpenStep: o }) {
  const { schema: a } = t, r = P.useMemo(() => ra(a), [a]), s = (d) => i({ ...t, schema: { ...a, ...d } }), c = a.variables ?? [], u = a.outcomes ?? [], f = a.steps.flatMap((d) => [
    ...(d.logic ?? []).map((g) => ({ step: d, rule: g, option: "" })),
    ...(d.options ?? []).flatMap((g) => (g.logic ?? []).map((m) => ({ step: d, rule: m, option: g.label })))
  ]);
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    r.length > 0 && /* @__PURE__ */ e.jsxs(l.Card, { className: "cf:border-amber-500/50", children: [
      /* @__PURE__ */ e.jsx(l.CardHeader, { children: /* @__PURE__ */ e.jsx(l.CardTitle, { children: L(n("%d problems to check"), r.length) }) }),
      /* @__PURE__ */ e.jsx(l.CardContent, { children: /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-1 cf:text-sm", children: r.slice(0, 20).map((d, g) => {
        const m = /^\/steps\/(\d+)/.exec(d.path ?? ""), h = m ? a.steps[Number(m[1])] : void 0;
        return /* @__PURE__ */ e.jsxs("li", { children: [
          h ? /* @__PURE__ */ e.jsx("button", { type: "button", className: "cf:underline cf:underline-offset-4", onClick: () => o(h.id), children: h.label || h.key }) : null,
          h ? ": " : "",
          d.message
        ] }, g);
      }) }) })
    ] }),
    /* @__PURE__ */ e.jsxs(l.Card, { children: [
      /* @__PURE__ */ e.jsxs(l.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(l.CardTitle, { children: n("Rules") }),
        /* @__PURE__ */ e.jsx(l.CardDescription, { children: n("Each question’s rules run after it is answered. Edit them on the question, under Rules.") })
      ] }),
      /* @__PURE__ */ e.jsx(l.CardContent, { children: f.length ? /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-2 cf:text-sm", children: f.map(({ step: d, rule: g, option: m }, h) => /* @__PURE__ */ e.jsxs("li", { className: "cf:flex cf:flex-wrap cf:items-baseline cf:gap-x-2", children: [
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "cf:font-medium cf:underline-offset-4 cf:hover:underline", onClick: () => o(d.id), children: d.label || d.key }),
        m && /* @__PURE__ */ e.jsx(l.Badge, { variant: "outline", children: m }),
        /* @__PURE__ */ e.jsxs("span", { className: "cf:text-muted-foreground", children: [
          n("if"),
          " ",
          Ze(g.if, a),
          ": ",
          Rn(g.then, a)
        ] })
      ] }, h)) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: n("No rules yet: every visitor gets the questions in order.") }) })
    ] }),
    /* @__PURE__ */ e.jsxs(l.Card, { children: [
      /* @__PURE__ */ e.jsxs(l.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(l.CardTitle, { children: n("Variables") }),
        /* @__PURE__ */ e.jsx(l.CardDescription, { children: n("Values rules can set and add to (a score, a tag), usable in conditions, formulas and messages as {{variable.key}}.") })
      ] }),
      /* @__PURE__ */ e.jsxs(l.CardContent, { className: "cf:flex cf:flex-col cf:gap-3", children: [
        c.map((d) => /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:items-end cf:gap-2 cf:sm:grid-cols-[minmax(0,1fr)_9rem_minmax(0,1fr)_auto]", children: [
          /* @__PURE__ */ e.jsx(
            nt,
            {
              label: n("Key"),
              value: d.key,
              validate: (g) => /^[a-z][a-z0-9_]{0,63}$/.test(g) ? c.some((m) => m !== d && m.key === g) ? n("Already used.") : "" : n("Lowercase letters, numbers and underscores."),
              onCommit: (g) => i(hn(t, d.key, g))
            }
          ),
          /* @__PURE__ */ e.jsxs(l.Select, { value: d.type, onValueChange: (g) => s({ variables: c.map((m) => m === d ? { ...m, type: g, default: g === "number" ? 0 : g === "boolean" ? !1 : "" } : m) }), children: [
            /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": n("Type"), children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
            /* @__PURE__ */ e.jsxs(l.SelectContent, { children: [
              /* @__PURE__ */ e.jsx(l.SelectItem, { value: "number", children: n("Number") }),
              /* @__PURE__ */ e.jsx(l.SelectItem, { value: "string", children: n("Text") }),
              /* @__PURE__ */ e.jsx(l.SelectItem, { value: "boolean", children: n("Yes / No") })
            ] })
          ] }),
          /* @__PURE__ */ e.jsx(
            l.Input,
            {
              "aria-label": n("Starting value"),
              value: String(d.default ?? ""),
              onChange: (g) => s({
                variables: c.map((m) => m === d ? {
                  ...m,
                  default: d.type === "number" ? Number(g.target.value) || 0 : d.type === "boolean" ? g.target.value === "true" : g.target.value
                } : m)
              })
            }
          ),
          /* @__PURE__ */ e.jsx(l.Button, { variant: "ghost", size: "icon", "aria-label": L(n("Remove %s"), d.key), onClick: () => i(gn(t, d.key)), children: /* @__PURE__ */ e.jsx(O, {}) })
        ] }, d.key)),
        /* @__PURE__ */ e.jsxs(l.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: c.length >= 50, onClick: () => {
          let d = c.length + 1;
          for (; c.some((g) => g.key === `score_${d}`); ) d++;
          s({ variables: [...c, { key: c.length ? `score_${d}` : "score", type: "number", default: 0 }] });
        }, children: [
          /* @__PURE__ */ e.jsx(q, {}),
          " ",
          n("Add variable")
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e.jsxs(l.Card, { children: [
      /* @__PURE__ */ e.jsxs(l.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(l.CardTitle, { children: n("Outcomes") }),
        /* @__PURE__ */ e.jsx(l.CardDescription, { children: n("Choose the ending by the answers: the first outcome whose conditions match wins; otherwise the default ending is used.") })
      ] }),
      /* @__PURE__ */ e.jsxs(l.CardContent, { className: "cf:flex cf:flex-col cf:gap-3", children: [
        u.map((d, g) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2 cf:rounded-md cf:border cf:p-3", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between cf:gap-2", children: [
            /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("End with") }),
            /* @__PURE__ */ e.jsxs(l.Select, { value: d.endingId, onValueChange: (m) => s({ outcomes: u.map((h, x) => x === g ? { ...h, endingId: m } : h) }), children: [
              /* @__PURE__ */ e.jsx(l.SelectTrigger, { className: "cf:max-w-xs", "aria-label": n("Ending"), children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
              /* @__PURE__ */ e.jsx(l.SelectContent, { children: a.endings.map((m, h) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: m.id, children: Q(m, h) }, m.id)) })
            ] }),
            /* @__PURE__ */ e.jsx(l.Button, { variant: "ghost", size: "icon", "aria-label": n("Remove outcome"), onClick: () => s({ outcomes: u.filter((m, h) => h !== g) }), children: /* @__PURE__ */ e.jsx(O, {}) })
          ] }),
          /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("when") }),
          /* @__PURE__ */ e.jsx(fe, { schema: a, value: d.if, onChange: (m) => s({ outcomes: u.map((h, x) => x === g ? { ...h, if: m } : h) }) })
        ] }, g)),
        /* @__PURE__ */ e.jsxs(l.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: u.length >= 50, onClick: () => s({
          outcomes: [...u, { if: { all: [ae(a)] }, endingId: a.endings[0].id }]
        }), children: [
          /* @__PURE__ */ e.jsx(q, {}),
          " ",
          n("Add outcome")
        ] })
      ] })
    ] })
  ] });
}
const oa = 20, je = (t) => t.split(",").map((i) => i.trim()).filter(Boolean).slice(0, 15);
function ca({ api: t, form: i, onChange: o, save: a }) {
  const r = i.settings.notifications ?? {}, s = (v) => o({ ...i, settings: { ...i.settings, notifications: v } }), c = (v, M) => s({ ...r, [v]: M }), u = i.schema.steps.filter((v) => v.type === "email"), [f, d] = P.useState(null), [g, m] = P.useState(null), h = (v) => c(v, [...r[v] ?? [], v === "admin" ? { id: Ke("mail"), enabled: !0, to: [], subject: n("New submission"), body: "{{all_answers}}" } : { id: Ke("reply"), enabled: !0, emailField: u[0]?.key, subject: n("Thank you for your submission"), body: "{{all_answers}}" }]), x = async (v) => {
    try {
      const M = await a();
      d(await t.request("admin/notifications/preview", "POST", { formId: M.id, notificationId: v.id, answers: {} }));
    } catch (M) {
      l.toast.error(X(M));
    }
  }, w = (v, M, p) => {
    const C = r[v] ?? [], y = (b) => c(v, C.map((E) => E.id === b.id ? b : E));
    return /* @__PURE__ */ e.jsxs(l.Card, { children: [
      /* @__PURE__ */ e.jsxs(l.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(l.CardTitle, { children: M }),
        /* @__PURE__ */ e.jsx(l.CardDescription, { children: p })
      ] }),
      /* @__PURE__ */ e.jsxs(l.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
        C.map((b, E) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3 cf:rounded-md cf:border cf:p-4", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between cf:gap-2", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:gap-2", children: [
              /* @__PURE__ */ e.jsx(l.Switch, { checked: b.enabled, "aria-label": n("Enabled"), onCheckedChange: (k) => y({ ...b, enabled: k }) }),
              /* @__PURE__ */ e.jsx("span", { className: "cf:font-medium", children: b.subject || L(n("Email %d"), E + 1) })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-1", children: [
              /* @__PURE__ */ e.jsxs(l.Button, { variant: "ghost", size: "sm", onClick: () => {
                x(b);
              }, children: [
                /* @__PURE__ */ e.jsx(Nn, {}),
                " ",
                n("Preview")
              ] }),
              /* @__PURE__ */ e.jsxs(l.Button, { variant: "ghost", size: "sm", onClick: () => m(b), children: [
                /* @__PURE__ */ e.jsx(En, {}),
                " ",
                n("Send a test")
              ] }),
              /* @__PURE__ */ e.jsx(l.Button, { variant: "ghost", size: "icon", className: "cf:size-8", "aria-label": n("Remove email"), onClick: () => c(v, C.filter((k) => k.id !== b.id)), children: /* @__PURE__ */ e.jsx(O, {}) })
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-3 cf:sm:grid-cols-3", children: [
            v === "admin" ? /* @__PURE__ */ e.jsx(z, { label: n("To"), value: (b.to ?? []).join(", "), placeholder: "team@example.com", onChange: (k) => y({ ...b, to: je(k) }) }) : /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(l.Label, { children: n("Send to the address in") }),
              /* @__PURE__ */ e.jsxs(l.Select, { value: b.emailField ?? "", onValueChange: (k) => y({ ...b, emailField: k }), children: [
                /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": n("Email question"), children: /* @__PURE__ */ e.jsx(l.SelectValue, { placeholder: n("Choose an email question") }) }),
                /* @__PURE__ */ e.jsx(l.SelectContent, { children: u.map((k) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: k.key, children: k.label || k.key }, k.id)) })
              ] })
            ] }),
            /* @__PURE__ */ e.jsx(z, { label: n("Cc"), value: (b.cc ?? []).join(", "), onChange: (k) => y({ ...b, cc: je(k) }) }),
            /* @__PURE__ */ e.jsx(z, { label: n("Bcc"), value: (b.bcc ?? []).join(", "), onChange: (k) => y({ ...b, bcc: je(k) }) })
          ] }),
          /* @__PURE__ */ e.jsx(z, { label: n("Subject"), value: b.subject, onChange: (k) => y({ ...b, subject: k }) }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
            /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-body-${b.id}`, children: n("Message") }),
            /* @__PURE__ */ e.jsx(l.Textarea, { id: `cf-body-${b.id}`, rows: 6, value: b.body, onChange: (k) => y({ ...b, body: k.target.value }) }),
            /* @__PURE__ */ e.jsxs("p", { className: "cf:text-xs cf:text-muted-foreground", children: [
              n("Merge tags: {{all_answers}}, {{field_key}}, {{form_title}}, {{submission_id}}, {{site_name}}, {{date}}"),
              v === "admin" ? ", {{admin_link}}, {{meta_table}}" : ""
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-3 cf:sm:grid-cols-3", children: [
            /* @__PURE__ */ e.jsx(z, { label: n("Reply-to"), value: b.replyTo ?? "", onChange: (k) => y({ ...b, replyTo: k }) }),
            /* @__PURE__ */ e.jsx(z, { label: n("From name"), value: b.fromName ?? "", placeholder: n("Site default"), onChange: (k) => y({ ...b, fromName: k }) }),
            /* @__PURE__ */ e.jsx(
              z,
              {
                label: n("Delay (seconds)"),
                value: b.delaySeconds ? String(b.delaySeconds) : "",
                placeholder: "0",
                onChange: (k) => y({ ...b, delaySeconds: Math.max(0, Math.min(86400, Number(k) || 0)) })
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
            /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-conditions-${b.id}`, children: n("Only when the answers match") }),
            /* @__PURE__ */ e.jsx(
              l.Switch,
              {
                id: `cf-conditions-${b.id}`,
                checked: !!b.conditions,
                onCheckedChange: (k) => y(k ? { ...b, conditions: { all: [ae(i.schema)] } } : (({ conditions: S, ...N }) => N)(b))
              }
            )
          ] }),
          b.conditions && /* @__PURE__ */ e.jsx(fe, { schema: i.schema, value: b.conditions, onChange: (k) => y({ ...b, conditions: k }) })
        ] }, b.id)),
        /* @__PURE__ */ e.jsxs(l.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: C.length >= oa, onClick: () => h(v), children: [
          /* @__PURE__ */ e.jsx(q, {}),
          " ",
          v === "admin" ? n("Add admin email") : n("Add autoresponder")
        ] })
      ] })
    ] });
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    w("admin", n("Admin notifications"), n("Sent to you or your team when someone submits.")),
    /* @__PURE__ */ e.jsx(l.Card, { children: /* @__PURE__ */ e.jsxs(l.CardContent, { className: "cf:flex cf:items-center cf:justify-between cf:gap-4 cf:pt-6", children: [
      /* @__PURE__ */ e.jsx(l.Label, { htmlFor: "cf-notify-abandoned", children: n("Also notify when a visitor leaves contact details but does not finish") }),
      /* @__PURE__ */ e.jsx(l.Switch, { id: "cf-notify-abandoned", checked: !!r.notifyAbandoned, onCheckedChange: (v) => s({ ...r, notifyAbandoned: v }) })
    ] }) }),
    w("autoresponders", n("Autoresponders"), n("Sent to the visitor, at the email address they typed.")),
    /* @__PURE__ */ e.jsx(l.Card, { children: /* @__PURE__ */ e.jsxs(l.CardContent, { className: "cf:flex cf:items-center cf:justify-between cf:gap-4 cf:pt-6", children: [
      /* @__PURE__ */ e.jsx(l.Label, { htmlFor: "cf-first-match", children: n("Send only the first autoresponder that matches") }),
      /* @__PURE__ */ e.jsx(l.Switch, { id: "cf-first-match", checked: !!r.firstMatchOnly, onCheckedChange: (v) => s({ ...r, firstMatchOnly: v }) })
    ] }) }),
    /* @__PURE__ */ e.jsx(l.Dialog, { open: f !== null, onOpenChange: (v) => !v && d(null), children: /* @__PURE__ */ e.jsxs(l.DialogContent, { className: "cf:max-w-3xl", children: [
      /* @__PURE__ */ e.jsxs(l.DialogHeader, { children: [
        /* @__PURE__ */ e.jsx(l.DialogTitle, { children: f?.subject }),
        /* @__PURE__ */ e.jsx(l.DialogDescription, { children: n("With sample answers. Links and buttons are not clickable here.") })
      ] }),
      /* @__PURE__ */ e.jsx("iframe", { title: n("Email preview"), sandbox: "", srcDoc: f?.html ?? "", className: "cf:h-[60vh] cf:w-full cf:rounded-md cf:border cf:bg-white" }),
      /* @__PURE__ */ e.jsx(l.DialogFooter, { children: /* @__PURE__ */ e.jsx(l.Button, { variant: "outline", onClick: () => d(null), children: n("Close") }) })
    ] }) }),
    /* @__PURE__ */ e.jsx(da, { api: t, form: i, notification: g, onClose: () => m(null) })
  ] });
}
function z({ label: t, value: i, placeholder: o, onChange: a }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(l.Label, { children: t }),
    /* @__PURE__ */ e.jsx(l.Input, { "aria-label": t, value: i, placeholder: o, onChange: (r) => a(r.target.value) })
  ] });
}
function da({ api: t, form: i, notification: o, onClose: a }) {
  const [r, s] = P.useState(""), [c, u] = P.useState(!1), f = async () => {
    u(!0);
    try {
      await t.request("admin/notifications/test", "POST", { formId: i.id, notificationId: o.id, to: r }), l.toast.success(L(n("Test email queued to %s."), r)), a();
    } catch (d) {
      l.toast.error(X(d));
    } finally {
      u(!1);
    }
  };
  return /* @__PURE__ */ e.jsx(l.Dialog, { open: o !== null, onOpenChange: (d) => !d && a(), children: /* @__PURE__ */ e.jsxs(l.DialogContent, { children: [
    /* @__PURE__ */ e.jsxs(l.DialogHeader, { children: [
      /* @__PURE__ */ e.jsx(l.DialogTitle, { children: n("Send a test email") }),
      /* @__PURE__ */ e.jsx(l.DialogDescription, { children: n("Uses the published version of this email, with sample answers. Publish first to test your latest changes.") })
    ] }),
    /* @__PURE__ */ e.jsx(l.Input, { type: "email", "aria-label": n("Send the test to"), placeholder: "you@example.com", value: r, onChange: (d) => s(d.target.value) }),
    /* @__PURE__ */ e.jsxs(l.DialogFooter, { children: [
      /* @__PURE__ */ e.jsx(l.Button, { variant: "outline", onClick: a, children: n("Cancel") }),
      /* @__PURE__ */ e.jsx(l.Button, { disabled: c || !r.includes("@") || i.version < 1, onClick: () => {
        f();
      }, children: n("Send test") })
    ] })
  ] }) });
}
const ua = {
  primary: "#3390ec",
  headerBackground: "#ffffff",
  headerText: "#000000",
  chatBackground: "#dbe6ee",
  botBubbleBackground: "#ffffff",
  textColor: "#000000",
  userBubbleBackground: "#e1fec6",
  userTextColor: "#000000"
}, gt = () => [
  { id: "sky", label: n("Sky"), theme: "light", wallpaper: "doodle", colors: { ...ua, primary: "#2271b1" } },
  { id: "meadow", label: n("Meadow"), theme: "light", wallpaper: "doodle", colors: { primary: "#008069", headerBackground: "#008069", headerText: "#ffffff", chatBackground: "#efe7de", botBubbleBackground: "#ffffff", textColor: "#111b21", userBubbleBackground: "#d9fdd3", userTextColor: "#111b21" } },
  { id: "lavender", label: n("Lavender"), theme: "light", wallpaper: "gradient", colors: { primary: "#6a46ff", headerBackground: "#ffffff", headerText: "#1e1b3a", chatBackground: "#ece8ff", botBubbleBackground: "#ffffff", textColor: "#1e1b3a", userBubbleBackground: "#6a46ff", userTextColor: "#ffffff" } },
  { id: "sunset", label: n("Sunset"), theme: "light", wallpaper: "dots", colors: { primary: "#c2410c", headerBackground: "#fff4ec", headerText: "#3a1d0e", chatBackground: "#fde6d5", botBubbleBackground: "#ffffff", textColor: "#3a1d0e", userBubbleBackground: "#c2410c", userTextColor: "#ffffff" } },
  { id: "graphite", label: n("Graphite"), theme: "light", wallpaper: "none", colors: { primary: "#18181b", headerBackground: "#ffffff", headerText: "#18181b", chatBackground: "#f4f4f5", botBubbleBackground: "#ffffff", textColor: "#18181b", userBubbleBackground: "#18181b", userTextColor: "#ffffff" } },
  { id: "night", label: n("Night"), theme: "dark", wallpaper: "doodle", colors: { primary: "#5eb5f7", headerBackground: "#17212b", headerText: "#f5f5f5", chatBackground: "#0e1621", botBubbleBackground: "#182533", textColor: "#f5f5f5", userBubbleBackground: "#2b5278", userTextColor: "#ffffff" } }
];
function fa(t, i) {
  return { ...t, ...i.colors, style: "messaging", theme: i.theme, wallpaper: i.wallpaper };
}
function ha({ form: t, onChange: i }) {
  const o = t.settings.appearance ?? {}, a = gt().find((r) => o.style === "messaging" && Object.entries(r.colors).every(([s, c]) => o[s] === c));
  return /* @__PURE__ */ e.jsxs(l.Card, { children: [
    /* @__PURE__ */ e.jsxs(l.CardHeader, { children: [
      /* @__PURE__ */ e.jsx(l.CardTitle, { children: n("Palettes") }),
      /* @__PURE__ */ e.jsx(l.CardDescription, { children: n("A ready-made Messaging look. You can still change any colour below.") })
    ] }),
    /* @__PURE__ */ e.jsx(l.CardContent, { className: "cf:grid cf:grid-cols-2 cf:gap-3 cf:sm:grid-cols-3", children: gt().map((r) => /* @__PURE__ */ e.jsxs(
      "button",
      {
        type: "button",
        "aria-pressed": a?.id === r.id,
        onClick: () => i({ ...t, settings: { ...t.settings, appearance: fa(o, r) } }),
        className: "cf:flex cf:flex-col cf:gap-2 cf:rounded-lg cf:border cf:p-3 cf:text-left cf:hover:bg-accent cf:aria-pressed:border-primary cf:aria-pressed:ring-1 cf:aria-pressed:ring-primary",
        children: [
          /* @__PURE__ */ e.jsxs("span", { className: "cf:flex cf:h-10 cf:overflow-hidden cf:rounded-md cf:border", "aria-hidden": "true", children: [
            /* @__PURE__ */ e.jsx("span", { className: "cf:flex-1", style: { background: r.colors.headerBackground } }),
            /* @__PURE__ */ e.jsx("span", { className: "cf:flex-1", style: { background: r.colors.chatBackground } }),
            /* @__PURE__ */ e.jsx("span", { className: "cf:flex-1", style: { background: r.colors.userBubbleBackground } }),
            /* @__PURE__ */ e.jsx("span", { className: "cf:flex-1", style: { background: r.colors.primary } })
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "cf:flex cf:items-center cf:justify-between cf:text-sm cf:font-medium", children: [
            r.label,
            a?.id === r.id && /* @__PURE__ */ e.jsx(kn, { className: "cf:size-4", "aria-hidden": "true" })
          ] })
        ]
      },
      r.id
    )) })
  ] });
}
const G = {
  style: "classic",
  wallpaper: "doodle",
  choiceStyle: "keyboard",
  bubbleTails: !0,
  radius: 12,
  width: 720
};
function ga(t, i, o) {
  const a = (() => {
    try {
      return new Intl.DisplayNames([i.replace("_", "-"), "en"], { type: "language" });
    } catch {
      return null;
    }
  })(), r = { en: "English", id: "Bahasa Indonesia" }, s = (u) => {
    try {
      return a?.of(u.replace("_", "-")) ?? u;
    } catch {
      return u;
    }
  }, c = (u) => r[u] ?? (s(u) === u ? u : `${s(u)} (${u})`);
  return [{ value: "site", label: o }, ...(t?.length ? t : ["en", "id"]).map((u) => ({ value: u, label: c(u) }))];
}
const ee = (t) => typeof t == "boolean" ? t : void 0;
function ma(t = {}, i, o = "en") {
  const a = n("Look"), r = n("Colours"), s = n("Text"), c = n("Bot"), u = n("Extras"), f = n("Where it shows"), d = n("Sessions and resume"), g = n("Limits"), m = n("Privacy and retention"), h = n("Spam protection"), x = (M, p) => ({ path: `settings.appearance.${M}`, label: p, kind: "color", group: "design", heading: r }), w = t.privacy ?? {}, v = t.spam ?? {};
  return [
    {
      path: "settings.appearance.style",
      label: n("Style"),
      kind: "select",
      group: "design",
      heading: a,
      fallback: G.style,
      options: () => [{ value: "classic", label: n("Classic: plain bubbles that blend into the page") }, { value: "messaging", label: n("Messaging: wallpaper, bubble tails, keyboard-style answers") }]
    },
    {
      path: "settings.appearance.theme",
      label: n("Light or dark"),
      kind: "select",
      group: "design",
      heading: a,
      inherited: () => t.appearance?.theme,
      options: () => [{ value: "light", label: n("Light") }, { value: "dark", label: n("Dark") }, { value: "auto", label: n("Follow the visitor’s device") }]
    },
    { path: "settings.appearance.radius", label: n("Corner radius (px)"), kind: "number", group: "design", heading: a, min: 0, max: 32, fallback: G.radius },
    { path: "settings.appearance.width", label: n("Chat width (px)"), kind: "number", group: "design", heading: a, min: 320, max: 1200, fallback: G.width },
    {
      path: "settings.appearance.wallpaper",
      label: n("Wallpaper (messaging style)"),
      kind: "select",
      group: "design",
      heading: a,
      fallback: G.wallpaper,
      options: () => [{ value: "none", label: n("None") }, { value: "doodle", label: n("Doodle") }, { value: "dots", label: n("Dots") }, { value: "gradient", label: n("Gradient") }]
    },
    {
      path: "settings.appearance.choiceStyle",
      label: n("Answer buttons (messaging style)"),
      kind: "select",
      group: "design",
      heading: a,
      fallback: G.choiceStyle,
      options: () => [{ value: "chips", label: n("Chips") }, { value: "keyboard", label: n("Keyboard") }]
    },
    { path: "settings.appearance.bubbleTails", label: n("Bubble tails"), kind: "toggle", group: "design", heading: a, fallback: G.bubbleTails },
    x("primary", n("Accent (buttons, links)")),
    x("botBubbleBackground", n("Bot bubble")),
    x("textColor", n("Bot text")),
    x("userBubbleBackground", n("Visitor bubble")),
    x("userTextColor", n("Visitor text")),
    x("headerBackground", n("Header")),
    x("headerText", n("Header text")),
    x("chatBackground", n("Chat background")),
    {
      path: "settings.appearance.googleFont",
      label: n("Font"),
      kind: "select",
      group: "design",
      heading: s,
      fallback: "system",
      options: () => [{ value: "system", label: n("Device default (no external requests)") }, { value: "Inter", label: "Inter" }, { value: "Roboto", label: "Roboto" }, { value: "Open Sans", label: "Open Sans" }],
      help: () => n("Inter, Roboto and Open Sans load from Google Fonts in the visitor’s browser.")
    },
    { path: "settings.appearance.inheritFont", label: n("Use the page’s font instead"), kind: "toggle", group: "design", heading: s, fallback: !1 },
    { path: "settings.appearance.font", label: n("Custom font stack (CSS font-family)"), kind: "text", group: "design", heading: s },
    { path: "schema.bot.name", label: n("Bot name"), kind: "text", group: "design", heading: c },
    {
      path: "schema.bot.typingSpeed",
      label: n("Typing speed"),
      kind: "select",
      group: "design",
      heading: c,
      fallback: "normal",
      options: () => [{ value: "off", label: n("Off (instant)") }, { value: "fast", label: n("Fast") }, { value: "normal", label: n("Normal") }, { value: "slow", label: n("Slow") }]
    },
    { path: "settings.appearance.confetti", label: n("Confetti when the form is completed"), kind: "toggle", group: "design", heading: u, fallback: !1 },
    { path: "settings.appearance.customCss", label: n("Custom CSS (only inside this form)"), kind: "textarea", group: "design", heading: u },
    {
      path: "settings.display.mode",
      label: n("Display mode"),
      kind: "select",
      group: "general",
      heading: f,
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
      path: "settings.display.launcher.position",
      label: n("Button position"),
      kind: "select",
      group: "general",
      heading: f,
      fallback: "right",
      options: () => [{ value: "right", label: n("Bottom right") }, { value: "left", label: n("Bottom left") }]
    },
    { path: "settings.display.launcher.autoOpenSeconds", label: n("Open by itself after (seconds)"), kind: "number", group: "general", heading: f, min: 0, max: 3600 },
    { path: "settings.display.launcher.scrollPercent", label: n("…or after scrolling (% of the page)"), kind: "number", group: "general", heading: f, min: 0, max: 100 },
    { path: "settings.display.launcher.bottomOffset", label: n("Space below the button (px)"), kind: "number", group: "general", heading: f, min: 0, max: 400, fallback: 0, help: () => n("Raise the chat button above a cookie bar or another fixed bar.") },
    {
      path: "settings.language",
      label: n("Language of built-in texts"),
      kind: "select",
      group: "general",
      heading: f,
      fallback: "site",
      options: () => ga(i, o, n("The site’s language"))
    },
    { path: "settings.sessions.savePartial", label: n("Save answers before the form is finished"), kind: "toggle", group: "general", heading: d, fallback: !0 },
    { path: "settings.sessions.resumeEnabled", label: n("Let visitors continue where they left off"), kind: "toggle", group: "general", heading: d, fallback: !0 },
    { path: "settings.sessions.resumePrompt", label: n("Ask before continuing"), kind: "toggle", group: "general", heading: d, fallback: !0 },
    { path: "settings.sessions.resumeDays", label: n("Keep a conversation resumable for (days)"), kind: "number", group: "general", heading: d, min: 1, max: 365, fallback: 30 },
    { path: "settings.sessions.abandonDays", label: n("Mark unfinished as abandoned after (days)"), kind: "number", group: "general", heading: d, min: 1, max: 365, fallback: 30 },
    { path: "settings.sessions.deletePartialOnRestart", label: n("Delete the unfinished answers when a visitor starts over"), kind: "toggle", group: "general", heading: d, fallback: !1 },
    { path: "settings.sessions.storageNotice", label: n("Tell visitors their answers are kept on their device"), kind: "toggle", group: "general", heading: d, fallback: !1 },
    { path: "settings.limits.total", label: n("Close after this many submissions"), kind: "number", group: "general", heading: g, min: 1 },
    { path: "settings.limits.closesAt", label: n("Close on"), kind: "date", group: "general", heading: g },
    { path: "settings.privacy.storeMeta", label: n("Store tracking details (page, referrer, UTM)"), kind: "toggle", group: "privacy", heading: m, inherited: () => ee(w.storeMeta) },
    {
      path: "settings.privacy.ipMode",
      label: n("IP addresses"),
      kind: "select",
      group: "privacy",
      heading: m,
      inherited: () => w.ipMode,
      options: () => [{ value: "full", label: n("Store in full") }, { value: "anonymized", label: n("Store anonymized") }, { value: "none", label: n("Do not store") }]
    },
    { path: "settings.privacy.storeUserAgent", label: n("Store browser and device"), kind: "toggle", group: "privacy", heading: m, inherited: () => ee(w.storeUserAgent) },
    { path: "settings.privacy.respectDnt", label: n("Respect Do Not Track"), kind: "toggle", group: "privacy", heading: m, inherited: () => ee(w.respectDnt) },
    { path: "settings.privacy.retentionEnabled", label: n("Delete old submissions automatically"), kind: "toggle", group: "privacy", heading: m, inherited: () => ee(w.retentionEnabled) },
    { path: "settings.privacy.retentionDays", label: n("Keep submissions for (days)"), kind: "number", group: "privacy", heading: m, min: 1, max: 36500, inherited: () => w.retentionDays },
    { path: "settings.privacy.partialRetentionDays", label: n("Keep partial and abandoned ones for (days)"), kind: "number", group: "privacy", heading: m, min: 1, max: 36500, inherited: () => w.partialRetentionDays ?? void 0 },
    { path: "settings.spam.honeypotEnabled", label: n("Hidden honeypot field"), kind: "toggle", group: "spam", heading: h, inherited: () => ee(v.honeypotEnabled) },
    { path: "settings.spam.minSeconds", label: n("Minimum seconds to answer"), kind: "number", group: "spam", heading: h, min: 0, max: 3600, inherited: () => v.minSeconds },
    { path: "settings.spam.rateLimit", label: n("Submissions per visitor IP per window"), kind: "number", group: "spam", heading: h, min: 1, max: 1e4, inherited: () => v.rateLimit },
    { path: "settings.spam.rateWindowSeconds", label: n("Rate window (seconds)"), kind: "number", group: "spam", heading: h, min: 1, max: 86400, inherited: () => v.rateWindowSeconds }
  ];
}
function pa(t, i, o, a) {
  const r = /* @__PURE__ */ new Map();
  for (const { group: s, heading: c, ...u } of ma(i, o, a))
    s === t && r.set(c, [...r.get(c) ?? [], { ...u, section: "content", types: "all" }]);
  return [...r].map(([s, c]) => ({ heading: s, settings: c }));
}
function mt({ form: t, group: i, defaults: o, languages: a, locale: r, onChange: s }) {
  return /* @__PURE__ */ e.jsx("div", { className: "cf:flex cf:flex-col cf:gap-4", children: pa(i, o, a, r).map(({ heading: c, settings: u }) => /* @__PURE__ */ e.jsxs(l.Card, { children: [
    /* @__PURE__ */ e.jsx(l.CardHeader, { children: /* @__PURE__ */ e.jsx(l.CardTitle, { children: c }) }),
    /* @__PURE__ */ e.jsx(l.CardContent, { className: "cf:grid cf:gap-4 cf:sm:grid-cols-2", children: u.map((f) => /* @__PURE__ */ e.jsx(ue, { target: t, setting: f, onChange: s }, f.path)) })
  ] }, c)) });
}
var W = {}, we, pt;
function ba() {
  return pt || (pt = 1, we = function() {
    return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
  }), we;
}
var ke = {}, V = {}, bt;
function H() {
  if (bt) return V;
  bt = 1;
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
  return V.getSymbolSize = function(a) {
    if (!a) throw new Error('"version" cannot be null or undefined');
    if (a < 1 || a > 40) throw new Error('"version" should be in range from 1 to 40');
    return a * 4 + 17;
  }, V.getSymbolTotalCodewords = function(a) {
    return i[a];
  }, V.getBCHDigit = function(o) {
    let a = 0;
    for (; o !== 0; )
      a++, o >>>= 1;
    return a;
  }, V.setToSJISFunction = function(a) {
    if (typeof a != "function")
      throw new Error('"toSJISFunc" is not a valid function.');
    t = a;
  }, V.isKanjiModeEnabled = function() {
    return typeof t < "u";
  }, V.toSJIS = function(a) {
    return t(a);
  }, V;
}
var Ce = {}, xt;
function st() {
  return xt || (xt = 1, (function(t) {
    t.L = { bit: 1 }, t.M = { bit: 0 }, t.Q = { bit: 3 }, t.H = { bit: 2 };
    function i(o) {
      if (typeof o != "string")
        throw new Error("Param is not a string");
      switch (o.toLowerCase()) {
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
          throw new Error("Unknown EC Level: " + o);
      }
    }
    t.isValid = function(a) {
      return a && typeof a.bit < "u" && a.bit >= 0 && a.bit < 4;
    }, t.from = function(a, r) {
      if (t.isValid(a))
        return a;
      try {
        return i(a);
      } catch {
        return r;
      }
    };
  })(Ce)), Ce;
}
var Se, vt;
function xa() {
  if (vt) return Se;
  vt = 1;
  function t() {
    this.buffer = [], this.length = 0;
  }
  return t.prototype = {
    get: function(i) {
      const o = Math.floor(i / 8);
      return (this.buffer[o] >>> 7 - i % 8 & 1) === 1;
    },
    put: function(i, o) {
      for (let a = 0; a < o; a++)
        this.putBit((i >>> o - a - 1 & 1) === 1);
    },
    getLengthInBits: function() {
      return this.length;
    },
    putBit: function(i) {
      const o = Math.floor(this.length / 8);
      this.buffer.length <= o && this.buffer.push(0), i && (this.buffer[o] |= 128 >>> this.length % 8), this.length++;
    }
  }, Se = t, Se;
}
var Ne, yt;
function va() {
  if (yt) return Ne;
  yt = 1;
  function t(i) {
    if (!i || i < 1)
      throw new Error("BitMatrix size must be defined and greater than 0");
    this.size = i, this.data = new Uint8Array(i * i), this.reservedBit = new Uint8Array(i * i);
  }
  return t.prototype.set = function(i, o, a, r) {
    const s = i * this.size + o;
    this.data[s] = a, r && (this.reservedBit[s] = !0);
  }, t.prototype.get = function(i, o) {
    return this.data[i * this.size + o];
  }, t.prototype.xor = function(i, o, a) {
    this.data[i * this.size + o] ^= a;
  }, t.prototype.isReserved = function(i, o) {
    return this.reservedBit[i * this.size + o];
  }, Ne = t, Ne;
}
var Te = {}, jt;
function ya() {
  return jt || (jt = 1, (function(t) {
    const i = H().getSymbolSize;
    t.getRowColCoords = function(a) {
      if (a === 1) return [];
      const r = Math.floor(a / 7) + 2, s = i(a), c = s === 145 ? 26 : Math.ceil((s - 13) / (2 * r - 2)) * 2, u = [s - 7];
      for (let f = 1; f < r - 1; f++)
        u[f] = u[f - 1] - c;
      return u.push(6), u.reverse();
    }, t.getPositions = function(a) {
      const r = [], s = t.getRowColCoords(a), c = s.length;
      for (let u = 0; u < c; u++)
        for (let f = 0; f < c; f++)
          u === 0 && f === 0 || // top-left
          u === 0 && f === c - 1 || // bottom-left
          u === c - 1 && f === 0 || r.push([s[u], s[f]]);
      return r;
    };
  })(Te)), Te;
}
var Ee = {}, wt;
function ja() {
  if (wt) return Ee;
  wt = 1;
  const t = H().getSymbolSize, i = 7;
  return Ee.getPositions = function(a) {
    const r = t(a);
    return [
      // top-left
      [0, 0],
      // top-right
      [r - i, 0],
      // bottom-left
      [0, r - i]
    ];
  }, Ee;
}
var Be = {}, kt;
function wa() {
  return kt || (kt = 1, (function(t) {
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
      const s = r.size;
      let c = 0, u = 0, f = 0, d = null, g = null;
      for (let m = 0; m < s; m++) {
        u = f = 0, d = g = null;
        for (let h = 0; h < s; h++) {
          let x = r.get(m, h);
          x === d ? u++ : (u >= 5 && (c += i.N1 + (u - 5)), d = x, u = 1), x = r.get(h, m), x === g ? f++ : (f >= 5 && (c += i.N1 + (f - 5)), g = x, f = 1);
        }
        u >= 5 && (c += i.N1 + (u - 5)), f >= 5 && (c += i.N1 + (f - 5));
      }
      return c;
    }, t.getPenaltyN2 = function(r) {
      const s = r.size;
      let c = 0;
      for (let u = 0; u < s - 1; u++)
        for (let f = 0; f < s - 1; f++) {
          const d = r.get(u, f) + r.get(u, f + 1) + r.get(u + 1, f) + r.get(u + 1, f + 1);
          (d === 4 || d === 0) && c++;
        }
      return c * i.N2;
    }, t.getPenaltyN3 = function(r) {
      const s = r.size;
      let c = 0, u = 0, f = 0;
      for (let d = 0; d < s; d++) {
        u = f = 0;
        for (let g = 0; g < s; g++)
          u = u << 1 & 2047 | r.get(d, g), g >= 10 && (u === 1488 || u === 93) && c++, f = f << 1 & 2047 | r.get(g, d), g >= 10 && (f === 1488 || f === 93) && c++;
      }
      return c * i.N3;
    }, t.getPenaltyN4 = function(r) {
      let s = 0;
      const c = r.data.length;
      for (let f = 0; f < c; f++) s += r.data[f];
      return Math.abs(Math.ceil(s * 100 / c / 5) - 10) * i.N4;
    };
    function o(a, r, s) {
      switch (a) {
        case t.Patterns.PATTERN000:
          return (r + s) % 2 === 0;
        case t.Patterns.PATTERN001:
          return r % 2 === 0;
        case t.Patterns.PATTERN010:
          return s % 3 === 0;
        case t.Patterns.PATTERN011:
          return (r + s) % 3 === 0;
        case t.Patterns.PATTERN100:
          return (Math.floor(r / 2) + Math.floor(s / 3)) % 2 === 0;
        case t.Patterns.PATTERN101:
          return r * s % 2 + r * s % 3 === 0;
        case t.Patterns.PATTERN110:
          return (r * s % 2 + r * s % 3) % 2 === 0;
        case t.Patterns.PATTERN111:
          return (r * s % 3 + (r + s) % 2) % 2 === 0;
        default:
          throw new Error("bad maskPattern:" + a);
      }
    }
    t.applyMask = function(r, s) {
      const c = s.size;
      for (let u = 0; u < c; u++)
        for (let f = 0; f < c; f++)
          s.isReserved(f, u) || s.xor(f, u, o(r, f, u));
    }, t.getBestMask = function(r, s) {
      const c = Object.keys(t.Patterns).length;
      let u = 0, f = 1 / 0;
      for (let d = 0; d < c; d++) {
        s(d), t.applyMask(d, r);
        const g = t.getPenaltyN1(r) + t.getPenaltyN2(r) + t.getPenaltyN3(r) + t.getPenaltyN4(r);
        t.applyMask(d, r), g < f && (f = g, u = d);
      }
      return u;
    };
  })(Be)), Be;
}
var oe = {}, Ct;
function tn() {
  if (Ct) return oe;
  Ct = 1;
  const t = st(), i = [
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
  ], o = [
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
  return oe.getBlocksCount = function(r, s) {
    switch (s) {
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
  }, oe.getTotalCodewordsCount = function(r, s) {
    switch (s) {
      case t.L:
        return o[(r - 1) * 4 + 0];
      case t.M:
        return o[(r - 1) * 4 + 1];
      case t.Q:
        return o[(r - 1) * 4 + 2];
      case t.H:
        return o[(r - 1) * 4 + 3];
      default:
        return;
    }
  }, oe;
}
var Ie = {}, te = {}, St;
function ka() {
  if (St) return te;
  St = 1;
  const t = new Uint8Array(512), i = new Uint8Array(256);
  return (function() {
    let a = 1;
    for (let r = 0; r < 255; r++)
      t[r] = a, i[a] = r, a <<= 1, a & 256 && (a ^= 285);
    for (let r = 255; r < 512; r++)
      t[r] = t[r - 255];
  })(), te.log = function(a) {
    if (a < 1) throw new Error("log(" + a + ")");
    return i[a];
  }, te.exp = function(a) {
    return t[a];
  }, te.mul = function(a, r) {
    return a === 0 || r === 0 ? 0 : t[i[a] + i[r]];
  }, te;
}
var Nt;
function Ca() {
  return Nt || (Nt = 1, (function(t) {
    const i = ka();
    t.mul = function(a, r) {
      const s = new Uint8Array(a.length + r.length - 1);
      for (let c = 0; c < a.length; c++)
        for (let u = 0; u < r.length; u++)
          s[c + u] ^= i.mul(a[c], r[u]);
      return s;
    }, t.mod = function(a, r) {
      let s = new Uint8Array(a);
      for (; s.length - r.length >= 0; ) {
        const c = s[0];
        for (let f = 0; f < r.length; f++)
          s[f] ^= i.mul(r[f], c);
        let u = 0;
        for (; u < s.length && s[u] === 0; ) u++;
        s = s.slice(u);
      }
      return s;
    }, t.generateECPolynomial = function(a) {
      let r = new Uint8Array([1]);
      for (let s = 0; s < a; s++)
        r = t.mul(r, new Uint8Array([1, i.exp(s)]));
      return r;
    };
  })(Ie)), Ie;
}
var Ae, Tt;
function Sa() {
  if (Tt) return Ae;
  Tt = 1;
  const t = Ca();
  function i(o) {
    this.genPoly = void 0, this.degree = o, this.degree && this.initialize(this.degree);
  }
  return i.prototype.initialize = function(a) {
    this.degree = a, this.genPoly = t.generateECPolynomial(this.degree);
  }, i.prototype.encode = function(a) {
    if (!this.genPoly)
      throw new Error("Encoder not initialized");
    const r = new Uint8Array(a.length + this.degree);
    r.set(a);
    const s = t.mod(r, this.genPoly), c = this.degree - s.length;
    if (c > 0) {
      const u = new Uint8Array(this.degree);
      return u.set(s, c), u;
    }
    return s;
  }, Ae = i, Ae;
}
var _e = {}, Me = {}, Pe = {}, Et;
function nn() {
  return Et || (Et = 1, Pe.isValid = function(i) {
    return !isNaN(i) && i >= 1 && i <= 40;
  }), Pe;
}
var $ = {}, Bt;
function an() {
  if (Bt) return $;
  Bt = 1;
  const t = "[0-9]+", i = "[A-Z $%*+\\-./:]+";
  let o = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
  o = o.replace(/u/g, "\\u");
  const a = "(?:(?![A-Z0-9 $%*+\\-./:]|" + o + `)(?:.|[\r
]))+`;
  $.KANJI = new RegExp(o, "g"), $.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g"), $.BYTE = new RegExp(a, "g"), $.NUMERIC = new RegExp(t, "g"), $.ALPHANUMERIC = new RegExp(i, "g");
  const r = new RegExp("^" + o + "$"), s = new RegExp("^" + t + "$"), c = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
  return $.testKanji = function(f) {
    return r.test(f);
  }, $.testNumeric = function(f) {
    return s.test(f);
  }, $.testAlphanumeric = function(f) {
    return c.test(f);
  }, $;
}
var It;
function K() {
  return It || (It = 1, (function(t) {
    const i = nn(), o = an();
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
    }, t.getCharCountIndicator = function(s, c) {
      if (!s.ccBits) throw new Error("Invalid mode: " + s);
      if (!i.isValid(c))
        throw new Error("Invalid version: " + c);
      return c >= 1 && c < 10 ? s.ccBits[0] : c < 27 ? s.ccBits[1] : s.ccBits[2];
    }, t.getBestModeForData = function(s) {
      return o.testNumeric(s) ? t.NUMERIC : o.testAlphanumeric(s) ? t.ALPHANUMERIC : o.testKanji(s) ? t.KANJI : t.BYTE;
    }, t.toString = function(s) {
      if (s && s.id) return s.id;
      throw new Error("Invalid mode");
    }, t.isValid = function(s) {
      return s && s.bit && s.ccBits;
    };
    function a(r) {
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
    t.from = function(s, c) {
      if (t.isValid(s))
        return s;
      try {
        return a(s);
      } catch {
        return c;
      }
    };
  })(Me)), Me;
}
var At;
function Na() {
  return At || (At = 1, (function(t) {
    const i = H(), o = tn(), a = st(), r = K(), s = nn(), c = 7973, u = i.getBCHDigit(c);
    function f(h, x, w) {
      for (let v = 1; v <= 40; v++)
        if (x <= t.getCapacity(v, w, h))
          return v;
    }
    function d(h, x) {
      return r.getCharCountIndicator(h, x) + 4;
    }
    function g(h, x) {
      let w = 0;
      return h.forEach(function(v) {
        const M = d(v.mode, x);
        w += M + v.getBitsLength();
      }), w;
    }
    function m(h, x) {
      for (let w = 1; w <= 40; w++)
        if (g(h, w) <= t.getCapacity(w, x, r.MIXED))
          return w;
    }
    t.from = function(x, w) {
      return s.isValid(x) ? parseInt(x, 10) : w;
    }, t.getCapacity = function(x, w, v) {
      if (!s.isValid(x))
        throw new Error("Invalid QR Code version");
      typeof v > "u" && (v = r.BYTE);
      const M = i.getSymbolTotalCodewords(x), p = o.getTotalCodewordsCount(x, w), C = (M - p) * 8;
      if (v === r.MIXED) return C;
      const y = C - d(v, x);
      switch (v) {
        case r.NUMERIC:
          return Math.floor(y / 10 * 3);
        case r.ALPHANUMERIC:
          return Math.floor(y / 11 * 2);
        case r.KANJI:
          return Math.floor(y / 13);
        case r.BYTE:
        default:
          return Math.floor(y / 8);
      }
    }, t.getBestVersionForData = function(x, w) {
      let v;
      const M = a.from(w, a.M);
      if (Array.isArray(x)) {
        if (x.length > 1)
          return m(x, M);
        if (x.length === 0)
          return 1;
        v = x[0];
      } else
        v = x;
      return f(v.mode, v.getLength(), M);
    }, t.getEncodedBits = function(x) {
      if (!s.isValid(x) || x < 7)
        throw new Error("Invalid QR Code version");
      let w = x << 12;
      for (; i.getBCHDigit(w) - u >= 0; )
        w ^= c << i.getBCHDigit(w) - u;
      return x << 12 | w;
    };
  })(_e)), _e;
}
var Re = {}, _t;
function Ta() {
  if (_t) return Re;
  _t = 1;
  const t = H(), i = 1335, o = 21522, a = t.getBCHDigit(i);
  return Re.getEncodedBits = function(s, c) {
    const u = s.bit << 3 | c;
    let f = u << 10;
    for (; t.getBCHDigit(f) - a >= 0; )
      f ^= i << t.getBCHDigit(f) - a;
    return (u << 10 | f) ^ o;
  }, Re;
}
var Le = {}, De, Mt;
function Ea() {
  if (Mt) return De;
  Mt = 1;
  const t = K();
  function i(o) {
    this.mode = t.NUMERIC, this.data = o.toString();
  }
  return i.getBitsLength = function(a) {
    return 10 * Math.floor(a / 3) + (a % 3 ? a % 3 * 3 + 1 : 0);
  }, i.prototype.getLength = function() {
    return this.data.length;
  }, i.prototype.getBitsLength = function() {
    return i.getBitsLength(this.data.length);
  }, i.prototype.write = function(a) {
    let r, s, c;
    for (r = 0; r + 3 <= this.data.length; r += 3)
      s = this.data.substr(r, 3), c = parseInt(s, 10), a.put(c, 10);
    const u = this.data.length - r;
    u > 0 && (s = this.data.substr(r), c = parseInt(s, 10), a.put(c, u * 3 + 1));
  }, De = i, De;
}
var $e, Pt;
function Ba() {
  if (Pt) return $e;
  Pt = 1;
  const t = K(), i = [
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
  function o(a) {
    this.mode = t.ALPHANUMERIC, this.data = a;
  }
  return o.getBitsLength = function(r) {
    return 11 * Math.floor(r / 2) + 6 * (r % 2);
  }, o.prototype.getLength = function() {
    return this.data.length;
  }, o.prototype.getBitsLength = function() {
    return o.getBitsLength(this.data.length);
  }, o.prototype.write = function(r) {
    let s;
    for (s = 0; s + 2 <= this.data.length; s += 2) {
      let c = i.indexOf(this.data[s]) * 45;
      c += i.indexOf(this.data[s + 1]), r.put(c, 11);
    }
    this.data.length % 2 && r.put(i.indexOf(this.data[s]), 6);
  }, $e = o, $e;
}
var qe, Rt;
function Ia() {
  if (Rt) return qe;
  Rt = 1;
  const t = K();
  function i(o) {
    this.mode = t.BYTE, typeof o == "string" ? this.data = new TextEncoder().encode(o) : this.data = new Uint8Array(o);
  }
  return i.getBitsLength = function(a) {
    return a * 8;
  }, i.prototype.getLength = function() {
    return this.data.length;
  }, i.prototype.getBitsLength = function() {
    return i.getBitsLength(this.data.length);
  }, i.prototype.write = function(o) {
    for (let a = 0, r = this.data.length; a < r; a++)
      o.put(this.data[a], 8);
  }, qe = i, qe;
}
var Fe, Lt;
function Aa() {
  if (Lt) return Fe;
  Lt = 1;
  const t = K(), i = H();
  function o(a) {
    this.mode = t.KANJI, this.data = a;
  }
  return o.getBitsLength = function(r) {
    return r * 13;
  }, o.prototype.getLength = function() {
    return this.data.length;
  }, o.prototype.getBitsLength = function() {
    return o.getBitsLength(this.data.length);
  }, o.prototype.write = function(a) {
    let r;
    for (r = 0; r < this.data.length; r++) {
      let s = i.toSJIS(this.data[r]);
      if (s >= 33088 && s <= 40956)
        s -= 33088;
      else if (s >= 57408 && s <= 60351)
        s -= 49472;
      else
        throw new Error(
          "Invalid SJIS character: " + this.data[r] + `
Make sure your charset is UTF-8`
        );
      s = (s >>> 8 & 255) * 192 + (s & 255), a.put(s, 13);
    }
  }, Fe = o, Fe;
}
var Ue = { exports: {} }, Dt;
function _a() {
  return Dt || (Dt = 1, (function(t) {
    var i = {
      single_source_shortest_paths: function(o, a, r) {
        var s = {}, c = {};
        c[a] = 0;
        var u = i.PriorityQueue.make();
        u.push(a, 0);
        for (var f, d, g, m, h, x, w, v, M; !u.empty(); ) {
          f = u.pop(), d = f.value, m = f.cost, h = o[d] || {};
          for (g in h)
            h.hasOwnProperty(g) && (x = h[g], w = m + x, v = c[g], M = typeof c[g] > "u", (M || v > w) && (c[g] = w, u.push(g, w), s[g] = d));
        }
        if (typeof r < "u" && typeof c[r] > "u") {
          var p = ["Could not find a path from ", a, " to ", r, "."].join("");
          throw new Error(p);
        }
        return s;
      },
      extract_shortest_path_from_predecessor_list: function(o, a) {
        for (var r = [], s = a; s; )
          r.push(s), o[s], s = o[s];
        return r.reverse(), r;
      },
      find_path: function(o, a, r) {
        var s = i.single_source_shortest_paths(o, a, r);
        return i.extract_shortest_path_from_predecessor_list(
          s,
          r
        );
      },
      /**
       * A very naive priority queue implementation.
       */
      PriorityQueue: {
        make: function(o) {
          var a = i.PriorityQueue, r = {}, s;
          o = o || {};
          for (s in a)
            a.hasOwnProperty(s) && (r[s] = a[s]);
          return r.queue = [], r.sorter = o.sorter || a.default_sorter, r;
        },
        default_sorter: function(o, a) {
          return o.cost - a.cost;
        },
        /**
         * Add a new item to the queue and ensure the highest priority element
         * is at the front of the queue.
         */
        push: function(o, a) {
          var r = { value: o, cost: a };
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
  })(Ue)), Ue.exports;
}
var $t;
function Ma() {
  return $t || ($t = 1, (function(t) {
    const i = K(), o = Ea(), a = Ba(), r = Ia(), s = Aa(), c = an(), u = H(), f = _a();
    function d(p) {
      return unescape(encodeURIComponent(p)).length;
    }
    function g(p, C, y) {
      const b = [];
      let E;
      for (; (E = p.exec(y)) !== null; )
        b.push({
          data: E[0],
          index: E.index,
          mode: C,
          length: E[0].length
        });
      return b;
    }
    function m(p) {
      const C = g(c.NUMERIC, i.NUMERIC, p), y = g(c.ALPHANUMERIC, i.ALPHANUMERIC, p);
      let b, E;
      return u.isKanjiModeEnabled() ? (b = g(c.BYTE, i.BYTE, p), E = g(c.KANJI, i.KANJI, p)) : (b = g(c.BYTE_KANJI, i.BYTE, p), E = []), C.concat(y, b, E).sort(function(S, N) {
        return S.index - N.index;
      }).map(function(S) {
        return {
          data: S.data,
          mode: S.mode,
          length: S.length
        };
      });
    }
    function h(p, C) {
      switch (C) {
        case i.NUMERIC:
          return o.getBitsLength(p);
        case i.ALPHANUMERIC:
          return a.getBitsLength(p);
        case i.KANJI:
          return s.getBitsLength(p);
        case i.BYTE:
          return r.getBitsLength(p);
      }
    }
    function x(p) {
      return p.reduce(function(C, y) {
        const b = C.length - 1 >= 0 ? C[C.length - 1] : null;
        return b && b.mode === y.mode ? (C[C.length - 1].data += y.data, C) : (C.push(y), C);
      }, []);
    }
    function w(p) {
      const C = [];
      for (let y = 0; y < p.length; y++) {
        const b = p[y];
        switch (b.mode) {
          case i.NUMERIC:
            C.push([
              b,
              { data: b.data, mode: i.ALPHANUMERIC, length: b.length },
              { data: b.data, mode: i.BYTE, length: b.length }
            ]);
            break;
          case i.ALPHANUMERIC:
            C.push([
              b,
              { data: b.data, mode: i.BYTE, length: b.length }
            ]);
            break;
          case i.KANJI:
            C.push([
              b,
              { data: b.data, mode: i.BYTE, length: d(b.data) }
            ]);
            break;
          case i.BYTE:
            C.push([
              { data: b.data, mode: i.BYTE, length: d(b.data) }
            ]);
        }
      }
      return C;
    }
    function v(p, C) {
      const y = {}, b = { start: {} };
      let E = ["start"];
      for (let k = 0; k < p.length; k++) {
        const S = p[k], N = [];
        for (let T = 0; T < S.length; T++) {
          const A = S[T], B = "" + k + T;
          N.push(B), y[B] = { node: A, lastCount: 0 }, b[B] = {};
          for (let _ = 0; _ < E.length; _++) {
            const I = E[_];
            y[I] && y[I].node.mode === A.mode ? (b[I][B] = h(y[I].lastCount + A.length, A.mode) - h(y[I].lastCount, A.mode), y[I].lastCount += A.length) : (y[I] && (y[I].lastCount = A.length), b[I][B] = h(A.length, A.mode) + 4 + i.getCharCountIndicator(A.mode, C));
          }
        }
        E = N;
      }
      for (let k = 0; k < E.length; k++)
        b[E[k]].end = 0;
      return { map: b, table: y };
    }
    function M(p, C) {
      let y;
      const b = i.getBestModeForData(p);
      if (y = i.from(C, b), y !== i.BYTE && y.bit < b.bit)
        throw new Error('"' + p + '" cannot be encoded with mode ' + i.toString(y) + `.
 Suggested mode is: ` + i.toString(b));
      switch (y === i.KANJI && !u.isKanjiModeEnabled() && (y = i.BYTE), y) {
        case i.NUMERIC:
          return new o(p);
        case i.ALPHANUMERIC:
          return new a(p);
        case i.KANJI:
          return new s(p);
        case i.BYTE:
          return new r(p);
      }
    }
    t.fromArray = function(C) {
      return C.reduce(function(y, b) {
        return typeof b == "string" ? y.push(M(b, null)) : b.data && y.push(M(b.data, b.mode)), y;
      }, []);
    }, t.fromString = function(C, y) {
      const b = m(C, u.isKanjiModeEnabled()), E = w(b), k = v(E, y), S = f.find_path(k.map, "start", "end"), N = [];
      for (let T = 1; T < S.length - 1; T++)
        N.push(k.table[S[T]].node);
      return t.fromArray(x(N));
    }, t.rawSplit = function(C) {
      return t.fromArray(
        m(C, u.isKanjiModeEnabled())
      );
    };
  })(Le)), Le;
}
var qt;
function Pa() {
  if (qt) return ke;
  qt = 1;
  const t = H(), i = st(), o = xa(), a = va(), r = ya(), s = ja(), c = wa(), u = tn(), f = Sa(), d = Na(), g = Ta(), m = K(), h = Ma();
  function x(k, S) {
    const N = k.size, T = s.getPositions(S);
    for (let A = 0; A < T.length; A++) {
      const B = T[A][0], _ = T[A][1];
      for (let I = -1; I <= 7; I++)
        if (!(B + I <= -1 || N <= B + I))
          for (let j = -1; j <= 7; j++)
            _ + j <= -1 || N <= _ + j || (I >= 0 && I <= 6 && (j === 0 || j === 6) || j >= 0 && j <= 6 && (I === 0 || I === 6) || I >= 2 && I <= 4 && j >= 2 && j <= 4 ? k.set(B + I, _ + j, !0, !0) : k.set(B + I, _ + j, !1, !0));
    }
  }
  function w(k) {
    const S = k.size;
    for (let N = 8; N < S - 8; N++) {
      const T = N % 2 === 0;
      k.set(N, 6, T, !0), k.set(6, N, T, !0);
    }
  }
  function v(k, S) {
    const N = r.getPositions(S);
    for (let T = 0; T < N.length; T++) {
      const A = N[T][0], B = N[T][1];
      for (let _ = -2; _ <= 2; _++)
        for (let I = -2; I <= 2; I++)
          _ === -2 || _ === 2 || I === -2 || I === 2 || _ === 0 && I === 0 ? k.set(A + _, B + I, !0, !0) : k.set(A + _, B + I, !1, !0);
    }
  }
  function M(k, S) {
    const N = k.size, T = d.getEncodedBits(S);
    let A, B, _;
    for (let I = 0; I < 18; I++)
      A = Math.floor(I / 3), B = I % 3 + N - 8 - 3, _ = (T >> I & 1) === 1, k.set(A, B, _, !0), k.set(B, A, _, !0);
  }
  function p(k, S, N) {
    const T = k.size, A = g.getEncodedBits(S, N);
    let B, _;
    for (B = 0; B < 15; B++)
      _ = (A >> B & 1) === 1, B < 6 ? k.set(B, 8, _, !0) : B < 8 ? k.set(B + 1, 8, _, !0) : k.set(T - 15 + B, 8, _, !0), B < 8 ? k.set(8, T - B - 1, _, !0) : B < 9 ? k.set(8, 15 - B - 1 + 1, _, !0) : k.set(8, 15 - B - 1, _, !0);
    k.set(T - 8, 8, 1, !0);
  }
  function C(k, S) {
    const N = k.size;
    let T = -1, A = N - 1, B = 7, _ = 0;
    for (let I = N - 1; I > 0; I -= 2)
      for (I === 6 && I--; ; ) {
        for (let j = 0; j < 2; j++)
          if (!k.isReserved(A, I - j)) {
            let R = !1;
            _ < S.length && (R = (S[_] >>> B & 1) === 1), k.set(A, I - j, R), B--, B === -1 && (_++, B = 7);
          }
        if (A += T, A < 0 || N <= A) {
          A -= T, T = -T;
          break;
        }
      }
  }
  function y(k, S, N) {
    const T = new o();
    N.forEach(function(j) {
      T.put(j.mode.bit, 4), T.put(j.getLength(), m.getCharCountIndicator(j.mode, k)), j.write(T);
    });
    const A = t.getSymbolTotalCodewords(k), B = u.getTotalCodewordsCount(k, S), _ = (A - B) * 8;
    for (T.getLengthInBits() + 4 <= _ && T.put(0, 4); T.getLengthInBits() % 8 !== 0; )
      T.putBit(0);
    const I = (_ - T.getLengthInBits()) / 8;
    for (let j = 0; j < I; j++)
      T.put(j % 2 ? 17 : 236, 8);
    return b(T, k, S);
  }
  function b(k, S, N) {
    const T = t.getSymbolTotalCodewords(S), A = u.getTotalCodewordsCount(S, N), B = T - A, _ = u.getBlocksCount(S, N), I = T % _, j = _ - I, R = Math.floor(T / _), D = Math.floor(B / _), he = D + 1, it = R - D, rn = new f(it);
    let ge = 0;
    const ie = new Array(_), rt = new Array(_);
    let me = 0;
    const ln = new Uint8Array(k.buffer);
    for (let Y = 0; Y < _; Y++) {
      const be = Y < j ? D : he;
      ie[Y] = ln.slice(ge, ge + be), rt[Y] = rn.encode(ie[Y]), ge += be, me = Math.max(me, be);
    }
    const pe = new Uint8Array(T);
    let lt = 0, F, U;
    for (F = 0; F < me; F++)
      for (U = 0; U < _; U++)
        F < ie[U].length && (pe[lt++] = ie[U][F]);
    for (F = 0; F < it; F++)
      for (U = 0; U < _; U++)
        pe[lt++] = rt[U][F];
    return pe;
  }
  function E(k, S, N, T) {
    let A;
    if (Array.isArray(k))
      A = h.fromArray(k);
    else if (typeof k == "string") {
      let R = S;
      if (!R) {
        const D = h.rawSplit(k);
        R = d.getBestVersionForData(D, N);
      }
      A = h.fromString(k, R || 40);
    } else
      throw new Error("Invalid data");
    const B = d.getBestVersionForData(A, N);
    if (!B)
      throw new Error("The amount of data is too big to be stored in a QR Code");
    if (!S)
      S = B;
    else if (S < B)
      throw new Error(
        `
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: ` + B + `.
`
      );
    const _ = y(S, N, A), I = t.getSymbolSize(S), j = new a(I);
    return x(j, S), w(j), v(j, S), p(j, N, 0), S >= 7 && M(j, S), C(j, _), isNaN(T) && (T = c.getBestMask(
      j,
      p.bind(null, j, N)
    )), c.applyMask(T, j), p(j, N, T), {
      modules: j,
      version: S,
      errorCorrectionLevel: N,
      maskPattern: T,
      segments: A
    };
  }
  return ke.create = function(S, N) {
    if (typeof S > "u" || S === "")
      throw new Error("No input text");
    let T = i.M, A, B;
    return typeof N < "u" && (T = i.from(N.errorCorrectionLevel, i.M), A = d.from(N.version), B = c.from(N.maskPattern), N.toSJISFunc && t.setToSJISFunction(N.toSJISFunc)), E(S, A, T, B);
  }, ke;
}
var Ve = {}, Oe = {}, Ft;
function sn() {
  return Ft || (Ft = 1, (function(t) {
    function i(o) {
      if (typeof o == "number" && (o = o.toString()), typeof o != "string")
        throw new Error("Color should be defined as hex string");
      let a = o.slice().replace("#", "").split("");
      if (a.length < 3 || a.length === 5 || a.length > 8)
        throw new Error("Invalid hex color: " + o);
      (a.length === 3 || a.length === 4) && (a = Array.prototype.concat.apply([], a.map(function(s) {
        return [s, s];
      }))), a.length === 6 && a.push("F", "F");
      const r = parseInt(a.join(""), 16);
      return {
        r: r >> 24 & 255,
        g: r >> 16 & 255,
        b: r >> 8 & 255,
        a: r & 255,
        hex: "#" + a.slice(0, 6).join("")
      };
    }
    t.getOptions = function(a) {
      a || (a = {}), a.color || (a.color = {});
      const r = typeof a.margin > "u" || a.margin === null || a.margin < 0 ? 4 : a.margin, s = a.width && a.width >= 21 ? a.width : void 0, c = a.scale || 4;
      return {
        width: s,
        scale: s ? 4 : c,
        margin: r,
        color: {
          dark: i(a.color.dark || "#000000ff"),
          light: i(a.color.light || "#ffffffff")
        },
        type: a.type,
        rendererOpts: a.rendererOpts || {}
      };
    }, t.getScale = function(a, r) {
      return r.width && r.width >= a + r.margin * 2 ? r.width / (a + r.margin * 2) : r.scale;
    }, t.getImageWidth = function(a, r) {
      const s = t.getScale(a, r);
      return Math.floor((a + r.margin * 2) * s);
    }, t.qrToImageData = function(a, r, s) {
      const c = r.modules.size, u = r.modules.data, f = t.getScale(c, s), d = Math.floor((c + s.margin * 2) * f), g = s.margin * f, m = [s.color.light, s.color.dark];
      for (let h = 0; h < d; h++)
        for (let x = 0; x < d; x++) {
          let w = (h * d + x) * 4, v = s.color.light;
          if (h >= g && x >= g && h < d - g && x < d - g) {
            const M = Math.floor((h - g) / f), p = Math.floor((x - g) / f);
            v = m[u[M * c + p] ? 1 : 0];
          }
          a[w++] = v.r, a[w++] = v.g, a[w++] = v.b, a[w] = v.a;
        }
    };
  })(Oe)), Oe;
}
var Ut;
function Ra() {
  return Ut || (Ut = 1, (function(t) {
    const i = sn();
    function o(r, s, c) {
      r.clearRect(0, 0, s.width, s.height), s.style || (s.style = {}), s.height = c, s.width = c, s.style.height = c + "px", s.style.width = c + "px";
    }
    function a() {
      try {
        return document.createElement("canvas");
      } catch {
        throw new Error("You need to specify a canvas element");
      }
    }
    t.render = function(s, c, u) {
      let f = u, d = c;
      typeof f > "u" && (!c || !c.getContext) && (f = c, c = void 0), c || (d = a()), f = i.getOptions(f);
      const g = i.getImageWidth(s.modules.size, f), m = d.getContext("2d"), h = m.createImageData(g, g);
      return i.qrToImageData(h.data, s, f), o(m, d, g), m.putImageData(h, 0, 0), d;
    }, t.renderToDataURL = function(s, c, u) {
      let f = u;
      typeof f > "u" && (!c || !c.getContext) && (f = c, c = void 0), f || (f = {});
      const d = t.render(s, c, f), g = f.type || "image/png", m = f.rendererOpts || {};
      return d.toDataURL(g, m.quality);
    };
  })(Ve)), Ve;
}
var ze = {}, Vt;
function La() {
  if (Vt) return ze;
  Vt = 1;
  const t = sn();
  function i(r, s) {
    const c = r.a / 255, u = s + '="' + r.hex + '"';
    return c < 1 ? u + " " + s + '-opacity="' + c.toFixed(2).slice(1) + '"' : u;
  }
  function o(r, s, c) {
    let u = r + s;
    return typeof c < "u" && (u += " " + c), u;
  }
  function a(r, s, c) {
    let u = "", f = 0, d = !1, g = 0;
    for (let m = 0; m < r.length; m++) {
      const h = Math.floor(m % s), x = Math.floor(m / s);
      !h && !d && (d = !0), r[m] ? (g++, m > 0 && h > 0 && r[m - 1] || (u += d ? o("M", h + c, 0.5 + x + c) : o("m", f, 0), f = 0, d = !1), h + 1 < s && r[m + 1] || (u += o("h", g), g = 0)) : f++;
    }
    return u;
  }
  return ze.render = function(s, c, u) {
    const f = t.getOptions(c), d = s.modules.size, g = s.modules.data, m = d + f.margin * 2, h = f.color.light.a ? "<path " + i(f.color.light, "fill") + ' d="M0 0h' + m + "v" + m + 'H0z"/>' : "", x = "<path " + i(f.color.dark, "stroke") + ' d="' + a(g, d, f.margin) + '"/>', w = 'viewBox="0 0 ' + m + " " + m + '"', M = '<svg xmlns="http://www.w3.org/2000/svg" ' + (f.width ? 'width="' + f.width + '" height="' + f.width + '" ' : "") + w + ' shape-rendering="crispEdges">' + h + x + `</svg>
`;
    return typeof u == "function" && u(null, M), M;
  }, ze;
}
var Ot;
function Da() {
  if (Ot) return W;
  Ot = 1;
  const t = ba(), i = Pa(), o = Ra(), a = La();
  function r(s, c, u, f, d) {
    const g = [].slice.call(arguments, 1), m = g.length, h = typeof g[m - 1] == "function";
    if (!h && !t())
      throw new Error("Callback required as last argument");
    if (h) {
      if (m < 2)
        throw new Error("Too few arguments provided");
      m === 2 ? (d = u, u = c, c = f = void 0) : m === 3 && (c.getContext && typeof d > "u" ? (d = f, f = void 0) : (d = f, f = u, u = c, c = void 0));
    } else {
      if (m < 1)
        throw new Error("Too few arguments provided");
      return m === 1 ? (u = c, c = f = void 0) : m === 2 && !c.getContext && (f = u, u = c, c = void 0), new Promise(function(x, w) {
        try {
          const v = i.create(u, f);
          x(s(v, c, f));
        } catch (v) {
          w(v);
        }
      });
    }
    try {
      const x = i.create(u, f);
      d(null, s(x, c, f));
    } catch (x) {
      d(x);
    }
  }
  return W.create = i.create, W.toCanvas = r.bind(null, o.render), W.toDataURL = r.bind(null, o.renderToDataURL), W.toString = r.bind(null, function(s, c, u) {
    return a.render(s, u);
  }), W;
}
var $a = Da();
function qa(t) {
  const i = t.settings.display ?? {}, o = i.mode ?? "inline", a = (o === "launcher" || o === "popup") && i.launcher?.position === "left" ? ' position="left"' : "";
  return `<x-chatflow::form :id="${t.id}" mode="${o}"${a} />`;
}
function Fa(t, i) {
  return !t.id || t.version < 1 || !t.slug ? null : `${(i.siteUrl ?? location.origin).replace(/\/+$/, "")}/${(i.fullpageBase ?? "chat").replace(/^\/+|\/+$/g, "")}/${encodeURIComponent(t.slug)}/`;
}
function Ua(t, i, o) {
  const a = new URL(t);
  if (!["https:", "http:"].includes(a.protocol) || a.username || a.password) throw new TypeError("Invalid share URL");
  for (const r of o.steps) {
    const s = i[r.key];
    !["hidden", "calculated", "file_upload", "consent", "statement", "summary", "media"].includes(r.type) && s && s.length <= 2e3 && a.searchParams.set(`cff_prefill[${r.key}]`, s);
  }
  return a.href;
}
const Va = ["hidden", "calculated", "file_upload", "consent", "statement", "summary", "media", "address"];
function Oa({ form: t, config: i }) {
  const o = Fa(t, i), [a, r] = P.useState({}), [s, c] = P.useState(""), u = P.useMemo(() => o ? Ua(o, a, t.schema) : "", [o, a, t.schema]);
  P.useEffect(() => {
    let g = !0;
    return c(""), u && $a.toDataURL(u, { width: 240, margin: 2, errorCorrectionLevel: "M" }).then((m) => g && c(m)).catch(() => {
    }), () => {
      g = !1;
    };
  }, [u]);
  const f = async (g, m) => {
    try {
      await navigator.clipboard.writeText(g), l.toast.success(m);
    } catch {
      l.toast.error(n("Could not copy. Select the text and copy it instead."));
    }
  }, d = qa(t);
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    /* @__PURE__ */ e.jsxs(l.Card, { children: [
      /* @__PURE__ */ e.jsxs(l.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(l.CardTitle, { children: n("Link") }),
        /* @__PURE__ */ e.jsx(l.CardDescription, { children: o ? n("The form on its own page.") : n("Publish the form to get its link and QR code.") })
      ] }),
      o && /* @__PURE__ */ e.jsxs(l.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-2", children: [
          /* @__PURE__ */ e.jsx(l.Input, { readOnly: !0, value: u, "aria-label": n("Form link"), onFocus: (g) => g.target.select() }),
          /* @__PURE__ */ e.jsxs(l.Button, { variant: "outline", onClick: () => {
            f(u, n("Link copied."));
          }, children: [
            /* @__PURE__ */ e.jsx(Ye, {}),
            " ",
            n("Copy")
          ] }),
          /* @__PURE__ */ e.jsx(l.Button, { variant: "outline", asChild: !0, children: /* @__PURE__ */ e.jsxs("a", { href: u, target: "_blank", rel: "noopener noreferrer", children: [
            /* @__PURE__ */ e.jsx(Jt, {}),
            " ",
            n("Open")
          ] }) })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-wrap cf:items-start cf:gap-6", children: [
          s && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:items-start cf:gap-2", children: [
            /* @__PURE__ */ e.jsx("img", { src: s, width: 160, height: 160, alt: n("QR code for the form link"), className: "cf:rounded-md cf:border cf:bg-white" }),
            /* @__PURE__ */ e.jsx(l.Button, { variant: "outline", size: "sm", asChild: !0, children: /* @__PURE__ */ e.jsxs("a", { href: s, download: "chatflow-qr.png", children: [
              /* @__PURE__ */ e.jsx(Cn, {}),
              " ",
              n("Download QR code")
            ] }) })
          ] }),
          /* @__PURE__ */ e.jsxs("details", { className: "cf:min-w-64 cf:flex-1 cf:text-sm", children: [
            /* @__PURE__ */ e.jsx("summary", { className: "cf:cursor-pointer cf:font-medium", children: n("Prefill answers in the link") }),
            /* @__PURE__ */ e.jsx("p", { className: "cf:my-2 cf:text-xs cf:text-muted-foreground", children: n("Visitors see these as suggested answers they can change. Links end up in browser history and logs: never put personal or secret data in them.") }),
            /* @__PURE__ */ e.jsx("div", { className: "cf:grid cf:gap-3 cf:sm:grid-cols-2", children: t.schema.steps.filter((g) => !Va.includes(g.type)).map((g) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(l.Label, { children: g.label || g.key }),
              /* @__PURE__ */ e.jsx(l.Input, { value: a[g.key] ?? "", onChange: (m) => r({ ...a, [g.key]: m.target.value }) })
            ] }, g.id)) })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e.jsxs(l.Card, { children: [
      /* @__PURE__ */ e.jsxs(l.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(l.CardTitle, { children: n("Embed in a page") }),
        /* @__PURE__ */ e.jsx(l.CardDescription, { children: n('Paste this Blade component into any view of your Laravel app. It shows the form as Settings → General has it now (inline, button or pop-up). Leave out mode="…" and it follows that setting when it changes.') })
      ] }),
      /* @__PURE__ */ e.jsxs(l.CardContent, { className: "cf:flex cf:gap-2", children: [
        /* @__PURE__ */ e.jsx(l.Input, { readOnly: !0, value: d, className: "cf:font-mono cf:text-xs", "aria-label": n("Embed code"), onFocus: (g) => g.target.select() }),
        /* @__PURE__ */ e.jsxs(l.Button, { variant: "outline", onClick: () => {
          f(d, n("Embed code copied."));
        }, children: [
          /* @__PURE__ */ e.jsx(Ye, {}),
          " ",
          n("Copy")
        ] })
      ] })
    ] })
  ] });
}
const ce = {
  previewRedirect: "Preview destination (no redirect)",
  invalidEmail: "Enter a valid email address.",
  plainText: "Please write your answer as plain text, without HTML code.",
  openChat: "Open chat",
  closeChat: "Close chat",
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
  versionConflict: "Your saved version is unavailable. Your partial is intact; start over to use the latest form.",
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
  captchaFailed: "The spam check did not complete. Try again to submit."
}, za = {
  previewRedirect: "Tujuan pratinjau (tanpa pengalihan)",
  invalidEmail: "Masukkan alamat email yang valid.",
  plainText: "Tulis jawaban Anda sebagai teks biasa, tanpa kode HTML.",
  openChat: "Buka chat",
  closeChat: "Tutup chat",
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
  versionConflict: "Versi tersimpan tidak tersedia. Jawaban parsial tetap tersimpan; mulai ulang untuk versi terbaru.",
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
  captchaFailed: "Pemeriksaan spam belum selesai. Coba lagi untuk mengirim."
};
function Ha({ form: t, locale: i, onChange: o }) {
  const [a, r] = P.useState(""), s = t.settings.language ?? "site", c = s === "id" || s === "site" && /^id(?:[-_]|$)/i.test(i) ? za : ce, u = t.settings.phrases ?? {}, f = a.trim().toLowerCase(), d = Object.keys(ce).filter((m) => !f || [c[m], ce[m], u[m]].some((h) => h?.toLowerCase().includes(f))).sort((m, h) => +(h in u) - +(m in u)), g = (m, h) => {
    const x = { ...u };
    h.trim() ? x[m] = h : delete x[m], o({ ...t, settings: { ...t.settings, phrases: x } });
  };
  return /* @__PURE__ */ e.jsxs(l.Card, { children: [
    /* @__PURE__ */ e.jsxs(l.CardHeader, { children: [
      /* @__PURE__ */ e.jsx(l.CardTitle, { children: n("Chat texts") }),
      /* @__PURE__ */ e.jsx(l.CardDescription, { children: L(n("%d changed. Empty fields use the built-in text, shown in grey."), Object.keys(u).length) })
    ] }),
    /* @__PURE__ */ e.jsxs(l.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
      /* @__PURE__ */ e.jsx(l.Input, { "aria-label": n("Search texts"), placeholder: n("Search texts…"), value: a, onChange: (m) => r(m.target.value), className: "cf:max-w-sm" }),
      /* @__PURE__ */ e.jsx("div", { className: "cf:grid cf:gap-3 cf:sm:grid-cols-2", children: d.map((m) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
        /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-phrase-${m}`, className: "cf:font-normal cf:text-muted-foreground", children: ce[m] }),
        /* @__PURE__ */ e.jsx(l.Input, { id: `cf-phrase-${m}`, value: u[m] ?? "", placeholder: c[m], onChange: (h) => g(m, h.target.value) })
      ] }, m)) }),
      Object.keys(u).length > 0 && /* @__PURE__ */ e.jsx(l.Button, { variant: "outline", size: "sm", className: "cf:self-start", onClick: () => o({ ...t, settings: { ...t.settings, phrases: {} } }), children: n("Reset all texts") })
    ] })
  ] });
}
const Ka = 3e3, Ya = 6e4;
function Ja(t, i) {
  const o = P.useMemo(() => new mn(t, i), [t, i]), a = P.useSyncExternalStore(o.subscribe, o.snapshot), [r, s] = P.useState(""), [c, u] = P.useState(null), f = o.dirty();
  P.useEffect(() => {
    let h = !0;
    const x = () => t.request(`admin/forms/${i.id}/lock`, "POST", {}).then(() => h && s("")).catch((v) => h && s(X(v)));
    x();
    const w = window.setInterval(() => {
      x();
    }, Ya);
    return () => {
      h = !1, window.clearInterval(w);
    };
  }, [t, i.id]);
  const d = P.useCallback(() => {
    !r && !o.state.conflict && !o.state.saving && o.save().catch(() => {
    });
  }, [o, r]);
  P.useEffect(() => {
    const h = window.setInterval(() => {
      const x = o.state;
      !r && !x.conflict && !x.error && !x.saving && o.dirty() && o.save().catch(() => {
      });
    }, Ka);
    return () => window.clearInterval(h);
  }, [o, r]);
  const g = P.useRef(!1);
  P.useEffect(() => {
    g.current && !a.saving && !a.error && u(/* @__PURE__ */ new Date()), g.current = a.saving;
  }, [a.saving, a.error]), l.useUnsavedChanges(f, d);
  const m = P.useCallback((h) => o.edit(h), [o]);
  return { controller: o, state: a, form: a.form, dirty: f, savedAt: c, lockError: r, edit: m, saveNow: d };
}
const zt = 500;
function is({ formId: t, title: i, config: o }) {
  const a = dn(o), [r, s] = P.useState(null), [c, u] = P.useState("");
  return l.useBreadcrumbs([{ label: n("Forms"), href: ne.forms() }, { label: r?.title ?? i }]), P.useEffect(() => {
    a.request(`admin/forms/${t}`).then(s).catch((f) => u(X(f)));
  }, [a, t]), r ? /* @__PURE__ */ e.jsx(Ga, { api: a, initial: r }) : /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-6", children: [
    /* @__PURE__ */ e.jsx(Ht.Head, { title: i }),
    /* @__PURE__ */ e.jsx(l.PageHeader, { title: i, back: { href: ne.forms(), label: n("Forms") } }),
    /* @__PURE__ */ e.jsx("p", { className: c ? "cf:text-sm cf:text-destructive" : "cf:text-sm cf:text-muted-foreground", role: c ? "alert" : "status", children: c || n("Loading…") })
  ] });
}
function Ga({ api: t, initial: i }) {
  const o = Ja(t, i), { controller: a, state: r, form: s, dirty: c, edit: u } = o, f = s.schema;
  l.useBreadcrumbs([{ label: n("Forms"), href: ne.forms() }, { label: s.title || i.title }]);
  const [d, g] = Sn(), [m, h] = P.useState(f.steps[0]?.id ?? ""), [x, w] = P.useState(!1), [v, M] = P.useState("build"), [p, C] = P.useState(null), y = f.steps.find((j) => j.id === m);
  P.useEffect(() => {
    !y && f.steps[0] && h(f.steps[0].id);
  }, [y, f.steps]), P.useEffect(() => {
    if (!s.version) return;
    let j = !0;
    return t.request(`admin/forms/${s.id}/published`).then((R) => j && C(R)).catch(() => j && C(null)), () => {
      j = !1;
    };
  }, [t, s.id, s.version]);
  const b = P.useMemo(() => pn(p, s), [p, s]), E = P.useMemo(() => In(s, t.config.siteUrl), [s, t.config.siteUrl]), k = s.version > 0 && p !== null && b.length > 0, S = (j) => u((R) => ({ ...R, schema: j })), N = (j) => S({ ...f, steps: f.steps.map((R) => R.id === j.id ? j : R) }), T = (j) => {
    const R = f.steps.findIndex((he) => he.id === m), D = R >= 0 ? [...f.steps.slice(0, R + 1), j, ...f.steps.slice(R + 1)] : [...f.steps, j];
    S({ ...f, steps: D }), h(j.id);
  }, A = (j) => T(yn(j, f.steps, a.reservedKeys())), B = async (j) => {
    f.steps.length <= 1 || await d({
      title: L(n("Delete “%s”?"), j.label || j.key),
      description: n("Rules that use it are removed, and notifications that depend on it are switched off. You can undo this."),
      confirmLabel: n("Delete field"),
      destructive: !0
    }) && u((R) => jn(R, j.id));
  }, _ = async () => {
    try {
      await a.publish(), w(!1), l.toast.success(n("Published. Visitors now get this version."));
    } catch (j) {
      l.toast.error(X(j));
    }
  }, I = r.saving ? n("Saving…") : r.error ? n("Not saved") : c ? n("Unsaved changes") : o.savedAt ? L(n("Saved %s"), o.savedAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })) : n("Saved");
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-6", children: [
    /* @__PURE__ */ e.jsx(Ht.Head, { title: s.title }),
    g,
    /* @__PURE__ */ e.jsxs(
      l.PageHeader,
      {
        title: s.title || n("Untitled form"),
        back: { href: ne.forms(), label: n("Forms") },
        menu: [
          ...s.slug && s.version > 0 && t.config.fullpageBase ? [{ label: n("Open live form"), icon: /* @__PURE__ */ e.jsx(Jt, {}), href: `${t.config.siteUrl ?? "/"}${t.config.fullpageBase}/${s.slug}/`, external: !0 }] : [],
          { label: n("Submissions"), href: ne.submissions({ formId: s.id }) }
        ],
        actions: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsx(l.Button, { variant: "ghost", size: "icon", "aria-label": n("Undo"), disabled: !r.history.length || r.saving, onClick: () => a.undo(), children: /* @__PURE__ */ e.jsx(Bn, {}) }),
          /* @__PURE__ */ e.jsx(l.Button, { variant: "ghost", size: "icon", "aria-label": n("Redo"), disabled: !r.future.length || r.saving, onClick: () => a.redo(), children: /* @__PURE__ */ e.jsx(Tn, {}) })
        ] }),
        primary: /* @__PURE__ */ e.jsx(l.Button, { onClick: () => w(!0), disabled: !!r.conflict || !!o.lockError, children: n("Publish") }),
        children: [
          /* @__PURE__ */ e.jsx(l.Badge, { variant: "outline", role: "status", children: I }),
          s.version > 0 ? /* @__PURE__ */ e.jsx(l.Badge, { children: L(n("Live · v%d"), s.version) }) : /* @__PURE__ */ e.jsx(l.Badge, { variant: "secondary", children: n("Not published") }),
          k && /* @__PURE__ */ e.jsx(l.Badge, { variant: "secondary", children: n("Unpublished changes") })
        ]
      }
    ),
    /* @__PURE__ */ e.jsx(Qa, { draft: o }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:max-w-xl cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsx(l.Label, { htmlFor: "cf-form-title", children: n("Form name") }),
      /* @__PURE__ */ e.jsx(l.Input, { id: "cf-form-title", value: s.title, maxLength: 500, onChange: (j) => u((R) => ({ ...R, title: j.target.value })) })
    ] }),
    /* @__PURE__ */ e.jsxs(l.Tabs, { value: v, onValueChange: M, children: [
      /* @__PURE__ */ e.jsxs(l.TabsList, { children: [
        /* @__PURE__ */ e.jsx(l.TabsTrigger, { value: "build", children: n("Questions") }),
        /* @__PURE__ */ e.jsx(l.TabsTrigger, { value: "endings", children: n("Endings") }),
        /* @__PURE__ */ e.jsx(l.TabsTrigger, { value: "logic", children: n("Logic") }),
        /* @__PURE__ */ e.jsx(l.TabsTrigger, { value: "design", children: n("Design") }),
        /* @__PURE__ */ e.jsx(l.TabsTrigger, { value: "settings", children: n("Settings") }),
        /* @__PURE__ */ e.jsx(l.TabsTrigger, { value: "emails", children: n("Emails") }),
        /* @__PURE__ */ e.jsx(l.TabsTrigger, { value: "share", children: n("Share") }),
        /* @__PURE__ */ e.jsx(l.TabsTrigger, { value: "preview", children: n("Preview") })
      ] }),
      /* @__PURE__ */ e.jsx(l.TabsContent, { value: "build", className: "cf:mt-4", children: /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-6 cf:lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
            /* @__PURE__ */ e.jsx("h2", { className: "cf:text-sm cf:font-medium", children: L(n("Conversation · %d fields"), f.steps.length) }),
            /* @__PURE__ */ e.jsx(Wa, { available: t.config.features.fieldTypes, disabled: f.steps.length >= zt, onAdd: A })
          ] }),
          /* @__PURE__ */ e.jsx(
            l.SortableList,
            {
              items: f.steps,
              getId: (j) => j.id,
              getLabel: (j) => j.label || j.key,
              onReorder: (j) => S({ ...f, steps: j }),
              children: (j, { handle: R, index: D }) => /* @__PURE__ */ e.jsxs("div", { className: `cf:flex cf:items-center cf:gap-2 cf:rounded-md cf:border cf:bg-card cf:p-2 ${j.id === m ? "cf:border-primary cf:ring-1 cf:ring-primary" : ""}`, children: [
                /* @__PURE__ */ e.jsx(l.SortableHandle, { ...R, label: L(n("Move %s"), j.label || j.key) }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    "data-step-id": j.id,
                    "aria-pressed": j.id === m,
                    onClick: () => h(j.id),
                    className: "cf:flex cf:min-w-0 cf:flex-1 cf:flex-col cf:items-start cf:text-left",
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "cf:flex cf:w-full cf:items-center cf:gap-2", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "cf:text-xs cf:text-muted-foreground cf:tabular-nums", children: String(D + 1).padStart(2, "0") }),
                        /* @__PURE__ */ e.jsx("span", { className: "cf:truncate cf:font-medium", children: j.label || j.key })
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "cf:text-xs cf:text-muted-foreground", children: [
                        at(j.type),
                        j.required ? ` · ${n("Required")}` : "",
                        j.hiddenByDefault ? ` · ${n("Hidden")}` : ""
                      ] })
                    ]
                  }
                )
              ] })
            }
          )
        ] }),
        y ? /* @__PURE__ */ e.jsx(
          Kn,
          {
            step: y,
            schema: f,
            reservedValues: a.reservedOptionValues(y.id),
            onChange: N,
            onRenameKey: (j) => u((R) => vn(R, y.id, j)),
            onRenameOption: (j, R) => u((D) => xn(D, y.id, j, R)),
            actions: /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-1", children: [
              /* @__PURE__ */ e.jsx(
                l.Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "cf:size-8",
                  "aria-label": n("Duplicate field"),
                  disabled: f.steps.length >= zt,
                  onClick: () => T(bn(y, f.steps, a.reservedKeys())),
                  children: /* @__PURE__ */ e.jsx(Ye, {})
                }
              ),
              /* @__PURE__ */ e.jsx(
                l.Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "cf:size-8 cf:text-destructive",
                  "aria-label": n("Delete field"),
                  disabled: f.steps.length <= 1,
                  onClick: () => {
                    B(y);
                  },
                  children: /* @__PURE__ */ e.jsx(O, {})
                }
              )
            ] })
          },
          y.id
        ) : /* @__PURE__ */ e.jsx(l.Card, { children: /* @__PURE__ */ e.jsx(l.CardContent, { className: "cf:text-muted-foreground", children: n("Add a field to start.") }) })
      ] }) }),
      /* @__PURE__ */ e.jsx(l.TabsContent, { value: "endings", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(An, { form: s, siteUrl: t.config.siteUrl, onChange: (j) => u(() => j) }) }),
      /* @__PURE__ */ e.jsx(l.TabsContent, { value: "design", className: "cf:mt-4", children: /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-6 cf:xl:grid-cols-[minmax(0,1fr)_26rem]", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
          /* @__PURE__ */ e.jsx(ha, { form: s, onChange: (j) => u(() => j) }),
          /* @__PURE__ */ e.jsx(mt, { form: s, group: "design", defaults: t.config.defaults, languages: t.config.languages, locale: t.config.locale, onChange: (j) => u(() => j) })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "cf:xl:sticky cf:xl:top-4 cf:xl:self-start", children: /* @__PURE__ */ e.jsx(ht, { form: s, config: t.config }) })
      ] }) }),
      /* @__PURE__ */ e.jsx(l.TabsContent, { value: "settings", className: "cf:mt-4", children: /* @__PURE__ */ e.jsxs(l.Tabs, { defaultValue: "general", children: [
        /* @__PURE__ */ e.jsxs(l.TabsList, { children: [
          /* @__PURE__ */ e.jsx(l.TabsTrigger, { value: "general", children: n("General") }),
          /* @__PURE__ */ e.jsx(l.TabsTrigger, { value: "privacy", children: n("Privacy") }),
          /* @__PURE__ */ e.jsx(l.TabsTrigger, { value: "spam", children: n("Spam") }),
          /* @__PURE__ */ e.jsx(l.TabsTrigger, { value: "wording", children: n("Texts") })
        ] }),
        ["general", "privacy", "spam"].map((j) => /* @__PURE__ */ e.jsx(l.TabsContent, { value: j, className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(mt, { form: s, group: j, defaults: t.config.defaults, languages: t.config.languages, locale: t.config.locale, onChange: (R) => u(() => R) }) }, j)),
        /* @__PURE__ */ e.jsx(l.TabsContent, { value: "wording", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(Ha, { form: s, locale: t.config.locale, onChange: (j) => u(() => j) }) })
      ] }) }),
      /* @__PURE__ */ e.jsx(l.TabsContent, { value: "emails", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(ca, { api: t, form: s, onChange: (j) => u(() => j), save: () => a.save() }) }),
      /* @__PURE__ */ e.jsx(l.TabsContent, { value: "share", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(Oa, { form: s, config: t.config }) }),
      /* @__PURE__ */ e.jsx(l.TabsContent, { value: "preview", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx("div", { className: "cf:mx-auto cf:w-full cf:max-w-3xl", children: /* @__PURE__ */ e.jsx(ht, { form: s, config: t.config, height: 680 }) }) }),
      /* @__PURE__ */ e.jsx(l.TabsContent, { value: "logic", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(la, { form: s, onChange: (j) => u(() => j), onOpenStep: (j) => {
        h(j), M("build");
      } }) })
    ] }),
    /* @__PURE__ */ e.jsx(l.Dialog, { open: x, onOpenChange: w, children: /* @__PURE__ */ e.jsxs(l.DialogContent, { children: [
      /* @__PURE__ */ e.jsxs(l.DialogHeader, { children: [
        /* @__PURE__ */ e.jsx(l.DialogTitle, { children: s.version > 0 ? n("Publish a new version?") : n("Publish this form?") }),
        /* @__PURE__ */ e.jsx(l.DialogDescription, { children: s.version > 0 ? n("Visitors who start the form from now on get the new version. Conversations in progress keep the one they started with.") : n("The form becomes available to visitors. Later edits stay in the draft until you publish again.") })
      ] }),
      s.version > 0 && (b.length ? /* @__PURE__ */ e.jsx("ul", { className: "cf:list-disc cf:pl-5 cf:text-sm", children: b.map((j) => /* @__PURE__ */ e.jsx("li", { children: j }, j)) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: n("Nothing changed since the live version.") })),
      E.length > 0 && /* @__PURE__ */ e.jsxs("div", { role: "status", className: "cf:rounded-md cf:border cf:border-amber-500/50 cf:bg-amber-500/5 cf:p-3 cf:text-sm", children: [
        /* @__PURE__ */ e.jsx("p", { className: "cf:font-medium", children: n("Check before you publish") }),
        /* @__PURE__ */ e.jsx("ul", { className: "cf:mt-1 cf:list-disc cf:pl-5", children: E.map((j) => /* @__PURE__ */ e.jsx("li", { children: j.text }, j.text)) })
      ] }),
      /* @__PURE__ */ e.jsxs(l.DialogFooter, { children: [
        /* @__PURE__ */ e.jsx(l.Button, { variant: "outline", onClick: () => w(!1), children: n("Cancel") }),
        /* @__PURE__ */ e.jsx(l.Button, { onClick: () => {
          _();
        }, disabled: r.saving, children: r.saving ? n("Publishing…") : s.version > 0 ? n("Publish new version") : n("Publish") })
      ] })
    ] }) })
  ] });
}
function Wa({ available: t, disabled: i, onAdd: o }) {
  return /* @__PURE__ */ e.jsxs(l.DropdownMenu, { children: [
    /* @__PURE__ */ e.jsx(l.DropdownMenuTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsxs(l.Button, { size: "sm", disabled: i, children: [
      /* @__PURE__ */ e.jsx(q, {}),
      " ",
      n("Add field")
    ] }) }),
    /* @__PURE__ */ e.jsx(l.DropdownMenuContent, { align: "end", className: "cf:max-h-96 cf:overflow-y-auto", children: Fn(t).map((a, r) => /* @__PURE__ */ e.jsxs("div", { children: [
      r > 0 && /* @__PURE__ */ e.jsx(l.DropdownMenuSeparator, {}),
      /* @__PURE__ */ e.jsx(l.DropdownMenuLabel, { children: a.label }),
      a.types.map((s) => /* @__PURE__ */ e.jsx(l.DropdownMenuItem, { onSelect: () => o(s), children: at(s) }, s))
    ] }, a.label)) })
  ] });
}
function Qa({ draft: t }) {
  const { controller: i, state: o } = t;
  return o.conflict ? /* @__PURE__ */ e.jsxs(
    He,
    {
      tone: "error",
      title: n("Someone else saved this form"),
      text: n("Your edits are kept here but not saved. Load their version (your edits are lost), or keep yours and save over it."),
      children: [
        /* @__PURE__ */ e.jsx(l.Button, { variant: "outline", size: "sm", onClick: () => {
          i.reload();
        }, children: n("Load their version") }),
        /* @__PURE__ */ e.jsx(l.Button, { size: "sm", onClick: () => {
          i.rebaseLocal().then(() => t.saveNow());
        }, children: n("Keep mine") })
      ]
    }
  ) : t.lockError ? /* @__PURE__ */ e.jsx(He, { tone: "warning", title: n("Another admin is editing this form"), text: t.lockError }) : o.error ? /* @__PURE__ */ e.jsxs(He, { tone: "error", title: n("The draft was not saved"), text: o.error, children: [
    /* @__PURE__ */ e.jsx(l.Button, { variant: "outline", size: "sm", onClick: () => t.saveNow(), children: n("Try again") }),
    o.issues.length > 0 && /* @__PURE__ */ e.jsx("ul", { className: "cf:mt-2 cf:w-full cf:list-disc cf:pl-5 cf:text-sm", children: o.issues.slice(0, 10).map((a, r) => /* @__PURE__ */ e.jsx("li", { children: a.message }, r)) })
  ] }) : null;
}
function He({ tone: t, title: i, text: o, children: a }) {
  return /* @__PURE__ */ e.jsxs("div", { role: "alert", className: `cf:flex cf:flex-wrap cf:items-center cf:gap-3 cf:rounded-lg cf:border cf:p-4 ${t === "error" ? "cf:border-destructive/50 cf:bg-destructive/5" : "cf:border-amber-500/50 cf:bg-amber-500/5"}`, children: [
    /* @__PURE__ */ e.jsxs("div", { className: "cf:min-w-0 cf:flex-1", children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:font-medium", children: i }),
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: o })
    ] }),
    a
  ] });
}
export {
  is as default
};
