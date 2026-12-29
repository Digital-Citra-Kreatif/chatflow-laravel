import { c as ie, i as wn, _ as n, s as L, f as en, j as e, u as l, b as M, e as te, a as jn, d as se, r as tn } from "./urls-Cfq3-zGj.js";
import { e as H, r as kn, u as Ze, n as nn, c as Cn, w as Sn, a as Nn, m as mt, d as bt, f as Tn, g as En, D as Bn, p as In, h as An, i as _n, j as Mn, k as Pn, l as Rn } from "./model-DCNJ6a9O.js";
import { i as an, n as ne, r as xt, C as et } from "./value-H2CVHXSh.js";
import { T as V } from "./trash-Cz8y7a4F.js";
import { P as q, R as Ln } from "./rotate-ccw-Bj6gSHsu.js";
import { C as Dn, D as $n } from "./download-3L4SruJV.js";
import { u as qn } from "./useConfirm-DWujOC5y.js";
const sn = {
  name: "external-link",
  size: 24,
  node: [
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
    ["path", { d: "M10 14 21 3", key: "gplh6r" }],
    ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
  ]
};
sn.node;
const rn = ie(sn);
const ln = {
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
ln.node;
const Fn = ie(ln);
const on = {
  name: "redo-2",
  size: 24,
  node: [
    ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
    ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
  ]
};
on.node;
const Un = ie(on);
const cn = {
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
cn.node;
const On = ie(cn);
const dn = {
  name: "undo-2",
  size: 24,
  node: [
    ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
    ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
  ]
};
dn.node;
const Vn = ie(dn), tt = 1e12;
function Ce(t) {
  if (!Number.isFinite(t) || Math.abs(t) > tt) throw new Error("Invalid calculation.");
  return t;
}
function zn(t, s = {}, o = {}, a = !1) {
  if (!t.length || t.length > 512 || /[^\t\n\r\f\v -~]/.test(t)) throw new Error("Invalid calculation.");
  const i = t.match(/(?:answer|variable)\.[a-z][a-z0-9_]{0,63}|[0-9]+(?:\.[0-9]+)?|[()+*/-]|[^\t\n\r\f\v ]/g) ?? [];
  if (i.length > 128) throw new Error("Invalid calculation.");
  let r = 0;
  const c = (u = 0, f = 0) => {
    if (f > 16) throw new Error("Invalid calculation.");
    const g = i[r++];
    let p;
    if (g === "+" || g === "-") p = (g === "-" ? -1 : 1) * c(3, f + 1);
    else if (g === "(") {
      if (p = c(0, f + 1), i[r++] !== ")") throw new Error("Invalid calculation.");
    } else if (g && /^(answer|variable)\.[a-z][a-z0-9_]{0,63}$/.test(g)) {
      const [h, b] = g.split("."), x = (h === "answer" ? s : o)[b];
      if (x != null && typeof x != "number") throw new Error("Invalid calculation.");
      p = x ?? 0;
    } else if (g && /^[0-9]+(?:\.[0-9]+)?$/.test(g)) p = Number(g);
    else throw new Error("Invalid calculation.");
    for (Ce(p); r < i.length; ) {
      const h = i[r], b = h === "+" || h === "-" ? 1 : h === "*" || h === "/" ? 2 : 0;
      if (!b || b < u) break;
      r++;
      const x = c(b + 1, f + 1);
      p = a ? 1 : Ce(h === "+" ? p + x : h === "-" ? p - x : h === "*" ? p * x : p / x);
    }
    return Ce(p);
  }, d = c();
  if (r !== i.length) throw new Error("Invalid calculation.");
  return Math.floor(d * 1e6 + 0.5) / 1e6 || 0;
}
function Hn(t) {
  const s = [...t.matchAll(/(answer|variable)\.([a-z][a-z0-9_]{0,63})/g)].map((i) => ({ source: i[1], key: i[2] })), o = {}, a = {};
  for (const i of s) (i.source === "answer" ? o : a)[i.key] = 1;
  return zn(t, o, a, !0), s;
}
function Kn(t, s) {
  const o = JSON.parse(JSON.stringify(t));
  delete o.experiments;
  for (const a of s.copy ?? []) {
    const i = o.steps.find((r) => r.id === a.stepId);
    if (!i) throw new Error("Invalid variant.");
    i.messages = [...a.messages];
  }
  if (s.stepOrder) {
    if (s.stepOrder.length !== o.steps.length || new Set(s.stepOrder).size !== o.steps.length) throw new Error("Invalid variant.");
    o.steps = s.stepOrder.map((a) => {
      const i = o.steps.find((r) => r.id === a);
      if (!i) throw new Error("Invalid variant.");
      return i;
    });
  }
  return o;
}
function Yn(t) {
  const s = [], o = new Map(t.steps.map((f, g) => [f.key, { step: f, index: g }])), a = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set([...t.steps.map((f) => f.id), ...t.endings.map((f) => f.id)]), r = new Map((t.variables ?? []).map((f) => [f.key, f.type])), c = (f, g) => s.push(an(f, "invalid_power", g));
  for (const [f, g] of (t.flowPositions ?? []).entries())
    (!i.has(g.id) || a.has(g.id)) && c(`/flowPositions/${f}`, "Graph positions must reference unique existing nodes."), a.add(g.id);
  for (const [f, g] of (t.variables ?? []).entries()) typeof g.default == "number" && Math.abs(g.default) > tt && c(`/variables/${f}`, "Numeric variables are limited to +/- 1e12.");
  t.steps.forEach((f, g) => {
    for (const p of [...f.logic ?? [], ...(f.options ?? []).flatMap((h) => h.logic ?? [])]) p.then.action === "set_variable" && typeof p.then.value == "number" && Math.abs(p.then.value) > tt && c(`/steps/${g}/logic`, "Numeric variables are limited to +/- 1e12.");
    if (f.type === "calculated")
      try {
        for (const p of Hn(f.settings?.expression ?? ""))
          if (p.source === "variable")
            r.get(p.key) !== "number" && c(`/steps/${g}/settings/expression`, "Calculations reference numeric variables only.");
          else {
            const h = o.get(p.key);
            (!h || h.index >= g || !["number", "rating", "scale", "nps", "slider", "calculated"].includes(h.step.type)) && c(`/steps/${g}/settings/expression`, "Calculations reference earlier numeric answers only.");
          }
      } catch {
        c(`/steps/${g}/settings/expression`, "Use bounded arithmetic with answer.key or variable.key.");
      }
  });
  const d = (f, g, p = 0) => {
    if (p > 16) {
      c(g, "Outcome conditions may nest at most 16 levels.");
      return;
    }
    if ("all" in f || "any" in f)
      for (const h of "all" in f ? f.all : f.any) d(h, g, p + 1);
    else ((f.source ?? "answer") === "answer" ? !o.has(f.field) : f.source === "variable" && !r.has(f.field)) && c(g, "Outcome references a missing answer or variable.");
  };
  (t.outcomes ?? []).forEach((f, g) => {
    t.endings.some((p) => p.id === f.endingId) || c(`/outcomes/${g}`, "Outcome references a missing ending."), d(f.if, `/outcomes/${g}/if`);
  });
  const u = /* @__PURE__ */ new Set();
  return (t.experiments ?? []).forEach((f, g) => {
    u.has(f.id) && c(`/experiments/${g}`, "Experiment IDs must be unique."), u.add(f.id);
    const p = /* @__PURE__ */ new Set();
    f.variants.forEach((h, b) => {
      const x = `/experiments/${g}/variants/${b}`;
      `${f.id}:${h.id}`.length > 64 && c(x, "Combined experiment and variant identifier must fit 64 ASCII characters."), p.has(h.id) && c(x, "Variant IDs must be unique."), p.add(h.id);
      const y = /* @__PURE__ */ new Set();
      for (const P of h.copy ?? [])
        (!t.steps.some((m) => m.id === P.stepId) || y.has(P.stepId)) && c(x, "Copy references must be unique existing steps."), y.add(P.stepId);
      if (h.stepOrder) {
        const P = /* @__PURE__ */ new Set(["hidden", "summary", "calculated"]), m = new Set(t.steps.flatMap((C) => [...C.logic ?? [], ...(C.options ?? []).flatMap((w) => w.logic ?? [])].filter((w) => w.then.action === "jump").map((w) => "to" in w.then ? w.then.to : "")));
        t.steps.forEach((C, w) => {
          if (C.logic?.length || C.showIf || C.options?.some((v) => v.logic?.length) || C.hiddenByDefault || P.has(C.type) || m.has(C.id)) {
            h.stepOrder[w] !== C.id && c(x, "Order variants must keep branching, hidden, summary and calculated steps fixed.");
            const v = new Set(t.steps.slice(0, w).map((E) => E.id));
            h.stepOrder.slice(0, w).some((E) => !v.has(E)) && c(x, "Order variants cannot cross a dependency boundary.");
          }
        });
        try {
          Kn(t, h);
        } catch {
          c(x, "Step order must be an exact permutation of all steps.");
        }
      }
    });
  }), s;
}
const Jn = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "campaign", "tracking", "cff_locale", "cff_theme"], Gn = "Cookie sources are restricted to supported attribution/preference cookies.";
function Wn(t) {
  return Jn.some((s) => s === t);
}
function un(t) {
  const s = [], o = (m, C, w) => {
    s.push(an(m, C, w));
  };
  if (!Array.isArray(t.steps) || !t.steps.length || t.steps.length > 500 || !Array.isArray(t.endings) || !t.endings.length)
    return o("", "invalid_schema", "The schema needs 1–500 steps and an ending."), s;
  const a = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), c = new Map((t.variables ?? []).map((m) => [m.key, m.type])), d = /* @__PURE__ */ new Set();
  (t.variables ?? []).forEach((m, C) => {
    d.has(m.key) && o(`/variables/${C}/key`, "duplicate_key", "Variable keys must be unique."), d.add(m.key), (m.type === "number" ? !ne(m.default) : typeof m.default !== m.type) && o(`/variables/${C}/default`, "invalid_variable", "The variable default has an invalid type.");
  });
  const u = new Set(t.endings.map((m) => m.id)), f = (m, C) => {
    a.has(m) && o(C, "duplicate_id", "IDs must be globally unique."), a.add(m);
  };
  t.steps.forEach((m, C) => {
    m.type === "hidden" && m.settings?.source === "cookie" && !Wn(m.settings.sourceKey ?? m.key) && o(`/steps/${C}/settings/sourceKey`, "restricted_cookie", Gn), i.has(m.key) && o(`/steps/${C}/key`, "duplicate_key", "Field keys must be unique."), i.set(m.key, C), r.set(m.id, C), f(m.id, `/steps/${C}/id`);
    const w = /* @__PURE__ */ new Set();
    (m.options ?? []).forEach((v, E) => {
      f(v.id, `/steps/${C}/options/${E}/id`), w.has(v.value) && o(`/steps/${C}/options/${E}/value`, "duplicate_value", "Option values must be unique."), w.add(v.value);
    });
  }), t.endings.forEach((m, C) => {
    f(m.id, `/endings/${C}/id`), (m.buttons ?? []).forEach((w, v) => f(w.id, `/endings/${C}/buttons/${v}/id`));
  }), (t.groups ?? []).forEach((m, C) => {
    f(m.id, `/groups/${C}/id`), m.stepIds.forEach((w, v) => {
      r.has(w) || o(`/groups/${C}/stepIds/${v}`, "missing_reference", "The referenced step does not exist.");
    });
  });
  const g = (m, C, w, v = 0) => {
    if (v > 64) {
      o(C, "condition_depth", "Conditions may nest at most 64 levels.");
      return;
    }
    if ("all" in m || "any" in m) {
      const k = "all" in m ? "all" : "any";
      ("all" in m ? m.all : m.any).forEach((N, T) => g(N, `${C}/${k}/${T}`, w, v + 1));
      return;
    }
    const E = m.source ?? "answer";
    E === "answer" ? i.has(m.field) ? i.get(m.field) > w && o(C + "/field", "later_reference", "This condition references a later answer.") : o(C + "/field", "missing_reference", "The referenced answer does not exist.") : E === "variable" && !c.has(m.field) && o(C + "/field", "missing_reference", "The referenced variable does not exist."), m.op === "matches" && !xt(m.value) && o(C + "/value", "invalid_pattern", "The validation pattern is not supported.");
  }, p = (m, C) => {
    if (m.action === "set_variable") {
      const w = c.get(m.key);
      w ? (m.value !== null && typeof m.value !== w || m.operation !== "set" && (w !== "number" || typeof m.value != "number")) && o(C, "invalid_variable", "The variable action has an invalid type.") : o(C + "/key", "missing_reference", "The referenced variable does not exist.");
    } else (m.action === "end" ? u : r).has(m.to) || o(C + "/to", "missing_reference", "The navigation or visibility target does not exist.");
  }, h = /* @__PURE__ */ new Map(), b = t.steps.flatMap((m) => [...m.logic ?? [], ...(m.options ?? []).flatMap((C) => C.logic ?? [])]), x = /* @__PURE__ */ new Set([...t.steps.filter((m) => m.hiddenByDefault || m.showIf).map((m) => m.id), ...b.filter((m) => m.then.action === "hide").map((m) => m.then.to)]);
  t.steps.forEach((m, C) => {
    const w = `/steps/${C}`;
    wn(m.type) || o(w + "/type", "unsupported_type", "This field type is not supported."), m.validation?.pattern !== void 0 && !xt(m.validation.pattern) && o(w + "/validation/pattern", "invalid_pattern", "The validation pattern is not supported."), m.validation?.mxCheck && o(w + "/validation/mxCheck", "unsupported_validation", "MX checking is not enabled."), ["single_choice", "multi_choice"].includes(m.type) && !m.options?.length && o(w + "/options", "missing_options", "Choice fields need at least one option."), m.showIf && g(m.showIf, w + "/showIf", C - 1), [...m.logic ?? [], ...(m.options ?? []).flatMap((S) => S.logic ?? [])].forEach((S) => {
      if (S.then.action === "jump") {
        const N = h.get(m.id) ?? /* @__PURE__ */ new Set();
        N.add(S.then.to), h.set(m.id, N);
      }
    });
    const E = (S, N) => {
      S.length > 100 && o(N, "invalid_schema", "A field may have at most 100 rules."), S.forEach((T, A) => {
        g(T.if, `${N}/${A}/if`, C), p(T.then, `${N}/${A}/then`);
      });
    };
    E(m.logic ?? [], w + "/logic"), (m.options ?? []).forEach((S, N) => E(S.logic ?? [], `${w}/options/${N}/logic`)), m.options && m.options.length > 200 && o(w + "/options", "invalid_schema", "A field may have at most 200 options.");
    const k = m.validation ?? {};
    if (["rating", "scale", "nps"].includes(m.type) && (k.min !== void 0 || k.max !== void 0 || k.step !== void 0) && o(w + "/validation", "unsupported_validation", "Score fields use a fixed numeric range."), m.type === "slider") {
      const S = k.min ?? 0, N = k.max ?? 100, T = k.step ?? 1;
      (!ne(S) || !ne(N) || !ne(T) || Math.abs(Number(S)) > 1e4 || Math.abs(Number(N)) > 1e4 || Number(S) >= Number(N) || Number(T) <= 0 || Number(T) > Number(N) - Number(S)) && o(w + "/validation", "invalid_range", "Slider bounds and increment must form a valid finite range.");
    }
    for (const [S, N] of [[k.minLength, k.maxLength], [k.minSelections, k.maxSelections], [k.min, k.max]])
      S !== void 0 && N !== void 0 && typeof S == typeof N && S > N && o(w + "/validation", "invalid_range", "Minimum must not exceed maximum.");
    if (k.step !== void 0 && (!ne(k.step) || k.step <= 0) && o(w + "/validation/step", "invalid_range", "The numeric increment must be positive."), m.type !== "single_choice" && m.options?.some((S) => S.isOther) && o(w + "/options", "unsupported_other", "Other free text is only supported for single-choice fields."), t.steps[C + 1] && (x.has(m.id) || !m.logic?.some((S) => ["jump", "end"].includes(S.then.action) && "all" in S.if && !S.if.all.length))) {
      const S = h.get(m.id) ?? /* @__PURE__ */ new Set();
      S.add(t.steps[C + 1].id), h.set(m.id, S);
    }
  }), t.steps.forEach((m, C) => {
    if (s.some((E) => E.code === "duplicate_id")) return;
    const w = [...h.get(m.id) ?? []], v = /* @__PURE__ */ new Set();
    for (; w.length; ) {
      const E = w.shift();
      if (E === m.id) {
        o(`/steps/${C}/logic`, "potential_loop", "Navigation rules may revisit this step.");
        break;
      }
      v.has(E) || (v.add(E), w.push(...h.get(E) ?? []));
    }
  });
  const y = /* @__PURE__ */ new Set(), P = [0];
  for (; P.length; ) {
    const m = P.shift();
    if (y.has(m) || !t.steps[m]) continue;
    y.add(m);
    const C = t.steps[m];
    let w = !0;
    for (const v of C.logic ?? []) {
      if (v.then.action === "jump") {
        const E = r.get(v.then.to);
        E !== void 0 && P.push(E);
      }
      if ((v.then.action === "jump" || v.then.action === "end") && "all" in v.if && !v.if.all.length) {
        w = !1;
        break;
      }
    }
    for (const v of C.options ?? []) for (const E of v.logic ?? []) if (E.then.action === "jump") {
      const k = r.get(E.then.to);
      k !== void 0 && P.push(k);
    }
    (w || x.has(C.id)) && P.push(m + 1);
  }
  return t.steps.forEach((m, C) => {
    y.has(C) || o(`/steps/${C}`, "unreachable_step", "No possible navigation path reaches this step.");
  }), [...s, ...Yn(t)];
}
function nt(t, s = "", o = []) {
  if (/[\x00-\x1f\x7f\\]|%(?:0[ad]|5c)/i.test(t)) return n("The address has a line break or a backslash in it.");
  if (!t || /^\/(?!\/)/.test(t)) return "";
  const a = /^https?:\/\/([^/?#]*)/i.exec(t)?.[1];
  if (a === "") return n("This is not a complete web address.");
  if (a === void 0) return n("Start the address with https://");
  if (a.includes("@")) return n("The address must not contain a user name or password.");
  if (/[{}]/.test(a)) return o.length ? "" : n("Type the website’s address in full: an answer can only fill in what comes after it.");
  let i;
  try {
    i = new URL(t.replace(/\{\{[^{}]*\}\}/g, "x"));
  } catch {
    return n("This is not a complete web address.");
  }
  return i.protocol === "http:" && !s.startsWith(`${i.origin}/`) ? n("Use an https:// address: visitors are not sent to an insecure one.") : "";
}
const vt = ["all_answers", "meta_table", "form_title", "submission_id", "site_name", "date"];
function ot(t, s, o = []) {
  const a = /* @__PURE__ */ new Set([...s.steps.filter((r) => !en(r.type)).map((r) => r.key), ...o]), i = t.flatMap((r) => [...(r ?? "").matchAll(/\{\{\s*([^{}]*?)\s*\}\}/g)].map((c) => c[1]));
  return [...new Set(i.filter((r) => {
    const c = r.split("|")[0].trim();
    return !/^meta:[a-z][a-z0-9_]*$/.test(c) && !a.has(c.replace(/^answer:/, ""));
  }))].map((r) => `{{${r}}}`);
}
function ge(t, s) {
  if (!t) return !1;
  if ("all" in t) return t.all.some((i) => ge(i, s));
  if ("any" in t) return t.any.some((i) => ge(i, s));
  if (t.op === "is_empty" || t.op === "is_not_empty") return !1;
  const { value: o } = t, a = (t.source ?? "answer") === "answer" ? s.steps.find((i) => i.key === t.field) : void 0;
  return (a?.type === "yes_no" || a?.type === "consent") && (t.op === "eq" || t.op === "neq") ? typeof o != "boolean" : t.op === "between" ? !Array.isArray(o) || o.length < 2 || o.includes("") : o == null || o === "" || Array.isArray(o) && !o.length;
}
function Qn(t) {
  const s = un(t), o = (a, i) => a.id !== i && [...a.logic ?? [], ...(a.options ?? []).flatMap((r) => r.logic ?? [])].some((r) => r.then.action === "show" && r.then.to === i);
  return t.steps.flatMap((a, i) => {
    const r = a.label || a.key, c = [], d = (f, g) => s.some((p) => p.code === f && p.path?.startsWith(g));
    (s.some((f) => f.code === "unreachable_step" && f.path === `/steps/${i}`) || a.hiddenByDefault && !t.steps.some((f) => o(f, a.id))) && c.push(L(n("“%s” is never asked: no path leads to it."), r)), (d("later_reference", `/steps/${i}/showIf`) || d("missing_reference", `/steps/${i}/showIf`)) && c.push(L(n("“%s” is shown only if an answer matches, but that answer is not given before it."), r)), [a.showIf, ...(a.logic ?? []).map((f) => f.if), ...(a.options ?? []).flatMap((f) => (f.logic ?? []).map((g) => g.if))].some((f) => ge(f, t)) && c.push(L(n("“%s” has a condition without a value to compare with."), r));
    const u = ot([...a.messages, a.helpText], t);
    return u.length && c.push(ct(r, u)), c;
  });
}
const ct = (t, s) => L(n("“%1$s” uses %2$s, but no question has that key: it stays empty."), t, s.join(", "));
function Xn({ schema: t, settings: s }) {
  const { admin: o = [], autoresponders: a = [] } = s.notifications ?? {}, i = [...o, ...a].filter((r) => r.enabled).flatMap((r) => {
    const c = o.includes(r), d = ot([r.subject, r.body], t, c ? [...vt, "admin_link"] : vt);
    return [
      ...d.length ? [ct(r.subject, d)] : [],
      ...ge(r.conditions, t) ? [L(n("“%s” has a condition without a value to compare with."), r.subject)] : []
    ];
  });
  return o.some((r) => r.enabled && r.to?.length) || i.push(n("No email goes to your team: new submissions only show in the inbox.")), i;
}
function Zn(t, s = "", o = !0, a = "none") {
  const i = Qn(t.schema).map((f) => ({ text: f }));
  (t.settings.spam?.captcha ?? a) === "turnstile" && !o && i.push({ text: n("Cloudflare Turnstile is on for this form but does nothing yet: add the site’s keys in Settings → ChatFlow.") });
  const { showOn: r, pages: c, elsewhere: d } = t.settings.display?.launcher ?? {};
  r === "only" && !c?.length && i.push({ text: n("Show on is set to “Only these pages”, but the list is empty. Add a page address first, or choose “All pages”.") }), (r ?? "all") !== "all" && d?.show === "button" && !(d.label?.trim() && d.url) && i.push({ text: n("The button for other pages needs a label and a link before you can publish.") });
  const u = t.settings.completion?.allowedRedirectHosts ?? [];
  return t.schema.endings.forEach((f, g) => {
    const p = f.type === "redirect" ? nt(f.url ?? "", s, u) : "";
    p && i.push({ text: L(n("%1$s: visitors will not be redirected. %2$s"), H(f, g), p) });
    for (const b of f.buttons ?? []) {
      const x = b.action === "link" ? nt(b.url ?? "", s, u) : "";
      x && i.push({ text: L(n("%1$s: the button “%2$s” will not show. %3$s"), H(f, g), b.label, x) });
    }
    const h = ot([...f.messages ?? [], f.url, ...(f.buttons ?? []).flatMap((b) => [b.label, b.url])], t.schema);
    h.length && i.push({ text: ct(H(f, g), h) });
  }), [...i, ...Xn(t).map((f) => ({ text: f }))];
}
function ea({ form: t, siteUrl: s, onChange: o }) {
  const { schema: a } = t, i = t.settings.completion, r = i?.defaultEndingId ?? a.endings[0]?.id ?? "", c = (f) => o({
    ...t,
    schema: { ...a, endings: a.endings.map((g) => g.id === f.id ? f : g) }
  }), d = (f) => o({
    ...t,
    settings: { ...t.settings, completion: { ...i, defaultEndingId: r, ...f } }
  }), u = () => o({
    ...t,
    schema: { ...a, endings: [...a.endings, { id: Ze("end"), type: "message", messages: [n("Thank you!")] }] }
  });
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    /* @__PURE__ */ e.jsxs(l.Card, { children: [
      /* @__PURE__ */ e.jsx(l.CardHeader, { children: /* @__PURE__ */ e.jsx(l.CardTitle, { children: n("Finishing") }) }),
      /* @__PURE__ */ e.jsxs(l.CardContent, { className: "cf:grid cf:gap-4 cf:sm:grid-cols-2", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(l.Label, { htmlFor: "cf-default-ending", children: n("Default ending") }),
          /* @__PURE__ */ e.jsxs(l.Select, { value: r, onValueChange: (f) => d({ defaultEndingId: f }), children: [
            /* @__PURE__ */ e.jsx(l.SelectTrigger, { id: "cf-default-ending", children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
            /* @__PURE__ */ e.jsx(l.SelectContent, { children: a.endings.map((f, g) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: f.id, children: H(f, g) }, f.id)) })
          ] }),
          /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("Used unless a rule chooses another ending.") })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(l.Label, { htmlFor: "cf-review", children: n("After the last question") }),
          /* @__PURE__ */ e.jsxs(l.Select, { value: i?.review ?? "off", onValueChange: (f) => d({ review: f }), children: [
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
    a.endings.map((f, g) => {
      const p = nt(f.url ?? "", s, i?.allowedRedirectHosts);
      return /* @__PURE__ */ e.jsxs(l.Card, { children: [
        /* @__PURE__ */ e.jsxs(l.CardHeader, { className: "cf:flex cf:flex-row cf:items-center cf:justify-between cf:gap-2", children: [
          /* @__PURE__ */ e.jsx(l.CardTitle, { className: "cf:truncate", children: H(f, g) }),
          /* @__PURE__ */ e.jsx(
            l.Button,
            {
              variant: "ghost",
              size: "icon",
              className: "cf:size-8",
              "aria-label": n("Remove ending"),
              disabled: a.endings.length <= 1,
              onClick: () => o(kn(t, f.id)),
              children: /* @__PURE__ */ e.jsx(V, {})
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs(l.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
            /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-ending-type-${f.id}`, children: n("Ending type") }),
            /* @__PURE__ */ e.jsxs(l.Select, { value: f.type, onValueChange: (h) => c({ ...f, type: h }), children: [
              /* @__PURE__ */ e.jsx(l.SelectTrigger, { id: `cf-ending-type-${f.id}`, children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
              /* @__PURE__ */ e.jsxs(l.SelectContent, { children: [
                /* @__PURE__ */ e.jsx(l.SelectItem, { value: "message", children: n("Show a thank-you message") }),
                /* @__PURE__ */ e.jsx(l.SelectItem, { value: "redirect", children: n("Go to a page or WhatsApp") })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
            /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-ending-messages-${f.id}`, children: n("Messages (one per line)") }),
            /* @__PURE__ */ e.jsx(
              l.Textarea,
              {
                id: `cf-ending-messages-${f.id}`,
                rows: 3,
                value: f.messages?.join(`
`) ?? "",
                onChange: (h) => c({ ...f, messages: h.target.value.split(`
`).slice(0, 50) })
              }
            )
          ] }),
          f.type === "redirect" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-ending-url-${f.id}`, children: n("Redirect URL") }),
              /* @__PURE__ */ e.jsx(
                l.Input,
                {
                  id: `cf-ending-url-${f.id}`,
                  type: "url",
                  value: f.url ?? "",
                  placeholder: "https://",
                  "aria-describedby": `cf-ending-url-help-${f.id}`,
                  onChange: (h) => c({ ...f, url: h.target.value })
                }
              ),
              p && /* @__PURE__ */ e.jsx("p", { role: "status", className: "cf:text-sm cf:text-destructive", children: L(n("Visitors will not be redirected. %s"), p) }),
              /* @__PURE__ */ e.jsx("p", { id: `cf-ending-url-help-${f.id}`, className: "cf:text-xs cf:text-muted-foreground", children: n("The submission is saved before the visitor leaves. A wa.me link opens WhatsApp with a message the visitor still sends.") })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
              /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-ending-append-${f.id}`, children: n("Add answers to the link") }),
              /* @__PURE__ */ e.jsx(l.Switch, { id: `cf-ending-append-${f.id}`, checked: !!f.appendQuery, onCheckedChange: (h) => c({ ...f, appendQuery: h }) })
            ] }),
            f.appendQuery && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-ending-keys-${f.id}`, children: n("Answers to add (field keys, comma separated)") }),
              /* @__PURE__ */ e.jsx(
                l.Input,
                {
                  id: `cf-ending-keys-${f.id}`,
                  value: f.queryKeys?.join(", ") ?? "",
                  onChange: (h) => c({ ...f, queryKeys: h.target.value.split(",").map((b) => b.trim()).filter(Boolean).slice(0, 100) })
                }
              )
            ] })
          ] })
        ] })
      ] }, f.id);
    }),
    /* @__PURE__ */ e.jsxs(l.Button, { variant: "outline", className: "cf:self-start", disabled: a.endings.length >= 20, onClick: u, children: [
      /* @__PURE__ */ e.jsx(q, {}),
      " ",
      n("Add ending")
    ] })
  ] });
}
function xe({ label: t, value: s, validate: o, onCommit: a, help: i }) {
  const r = M.useId(), [c, d] = M.useState(s), [u, f] = M.useState("");
  M.useEffect(() => {
    d(s), f("");
  }, [s]);
  const g = () => {
    if (c === s) return;
    const p = o(c);
    f(p), p || a(c);
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(l.Label, { htmlFor: r, children: t }),
    /* @__PURE__ */ e.jsx(
      l.Input,
      {
        id: r,
        value: c,
        "aria-invalid": u ? !0 : void 0,
        "aria-describedby": `${r}-help`,
        onChange: (p) => d(p.target.value),
        onBlur: g,
        onKeyDown: (p) => {
          p.key === "Enter" && g(), p.key === "Escape" && (d(s), f(""));
        }
      }
    ),
    /* @__PURE__ */ e.jsx("p", { id: `${r}-help`, className: u ? "cf:text-xs cf:text-destructive" : "cf:text-xs cf:text-muted-foreground", children: u || i })
  ] });
}
const ta = [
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
function at(t) {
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
function fn(t) {
  return { answer: n("Answer"), variable: n("Variable"), hidden: n("Hidden value"), url: n("URL parameter") }[t];
}
function fe(t) {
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
const st = (t) => t === "is_empty" || t === "is_not_empty", W = (t) => t === "in" || t === "not_in", Se = (t) => t === "between";
function pe(t) {
  return "field" in t;
}
function me(t) {
  return t.steps.filter((s) => !en(s.type));
}
const it = (t) => t?.type === "yes_no" || t?.type === "consent";
function K(t, s) {
  const o = me(t), a = o.find((i) => i.id === s || i.key === s) ?? o[0] ?? t.steps[0];
  return { field: a?.key ?? "field", source: "answer", op: "eq", value: it(a) ? !0 : "" };
}
function na(t, s) {
  return { if: { all: [K(t, s)] }, then: nn(t, "jump", s) };
}
function hn(t, s) {
  if (Array.isArray(t)) return t.map((a) => hn(a, s)).join(", ");
  if (typeof t == "boolean") return t ? n("Yes") : n("No");
  const o = s?.options?.find((a) => a.value === t);
  return o ? o.label : t == null ? "" : String(t);
}
function be(t, s) {
  if ("all" in t || "any" in t) {
    const r = "all" in t ? t.all : t.any;
    return r.length ? r.map((d) => pe(d) ? be(d, s) : `(${be(d, s)})`).join("all" in t ? ` ${n("and")} ` : ` ${n("or")} `) : n("always");
  }
  const o = t.source ?? "answer", a = o === "answer" ? s.steps.find((r) => r.key === t.field) : void 0, i = o === "answer" ? a?.label || t.field : `${fn(o)} ${t.field}`;
  return st(t.op) ? `${i} ${at(t.op)}` : `${i} ${at(t.op)} ${hn(t.value, a)}`;
}
function aa(t, s) {
  if (t.action === "set_variable") {
    const a = t.operation === "add" ? "+" : t.operation === "subtract" ? "−" : "=";
    return `${fe("set_variable")} ${t.key} ${a} ${String(t.value)}`;
  }
  if (t.action === "end") {
    const a = s.endings.findIndex((i) => i.id === t.to);
    return `${fe("end")} ${a >= 0 ? L(n("ending %d"), a + 1) : t.to}`;
  }
  const o = s.steps.find((a) => a.id === t.to);
  return `${fe(t.action)} ${o ? o.label || o.key : t.to}`;
}
const sa = 50;
function ia({ schema: t, rules: s, onChange: o, after: a, actions: i = ["jump", "show", "hide", "require", "unrequire", "end", "set_variable"] }) {
  const r = (c, d) => o(s.map((u, f) => f === c ? d : u));
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3", children: [
    s.map((c, d) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3 cf:rounded-md cf:border cf:p-3", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
        /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("If") }),
        /* @__PURE__ */ e.jsx(l.Button, { variant: "ghost", size: "icon", className: "cf:size-8", "aria-label": n("Remove rule"), onClick: () => o(s.filter((u, f) => f !== d)), children: /* @__PURE__ */ e.jsx(V, {}) })
      ] }),
      /* @__PURE__ */ e.jsx(re, { schema: t, value: c.if, onChange: (u) => r(d, { ...c, if: u }) }),
      /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("Then") }),
      /* @__PURE__ */ e.jsx(la, { schema: t, value: c.then, actions: i, after: a, onChange: (u) => r(d, { ...c, then: u }) })
    ] }, d)),
    /* @__PURE__ */ e.jsxs(
      l.Button,
      {
        variant: "outline",
        size: "sm",
        className: "cf:self-start",
        disabled: s.length >= sa || !t.steps.length,
        onClick: () => o([...s, na(t, a)]),
        children: [
          /* @__PURE__ */ e.jsx(q, {}),
          " ",
          n("Add rule")
        ]
      }
    )
  ] });
}
function re({ schema: t, value: s, onChange: o, near: a, depth: i = 0 }) {
  const r = pe(s) ? { all: [s] } : s, c = "any" in r ? "any" : "all", d = "any" in r ? r.any : r.all, u = (f) => o(c === "any" ? { any: f } : { all: f });
  return /* @__PURE__ */ e.jsxs("div", { className: `cf:flex cf:flex-col cf:gap-2 ${i ? "cf:rounded-md cf:border-l-2 cf:pl-3" : ""}`, children: [
    d.length > 1 && /* @__PURE__ */ e.jsxs(l.Select, { value: c, onValueChange: (f) => o(f === "any" ? { any: d } : { all: d }), children: [
      /* @__PURE__ */ e.jsx(l.SelectTrigger, { className: "cf:w-48", "aria-label": n("Match"), children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
      /* @__PURE__ */ e.jsxs(l.SelectContent, { children: [
        /* @__PURE__ */ e.jsx(l.SelectItem, { value: "all", children: n("All of these are true") }),
        /* @__PURE__ */ e.jsx(l.SelectItem, { value: "any", children: n("Any of these is true") })
      ] })
    ] }),
    d.map((f, g) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-start cf:gap-2", children: [
      /* @__PURE__ */ e.jsx("div", { className: "cf:min-w-0 cf:flex-1", children: pe(f) ? /* @__PURE__ */ e.jsx(ra, { schema: t, value: f, onChange: (p) => u(d.map((h, b) => b === g ? p : h)) }) : /* @__PURE__ */ e.jsx(re, { schema: t, value: f, near: a, depth: i + 1, onChange: (p) => u(d.map((h, b) => b === g ? p : h)) }) }),
      /* @__PURE__ */ e.jsx(l.Button, { variant: "ghost", size: "icon", className: "cf:size-8 cf:shrink-0", "aria-label": n("Remove condition"), onClick: () => u(d.filter((p, h) => h !== g)), children: /* @__PURE__ */ e.jsx(V, {}) })
    ] }, g)),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-2", children: [
      /* @__PURE__ */ e.jsxs(l.Button, { variant: "ghost", size: "sm", onClick: () => u([...d, K(t, a)]), children: [
        /* @__PURE__ */ e.jsx(q, {}),
        " ",
        n("Condition")
      ] }),
      i < 2 && /* @__PURE__ */ e.jsxs(l.Button, { variant: "ghost", size: "sm", onClick: () => u([...d, { any: [K(t, a)] }]), children: [
        /* @__PURE__ */ e.jsx(q, {}),
        " ",
        n("Group")
      ] })
    ] }),
    !d.length && /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("No conditions: the rule always applies.") })
  ] });
}
function ra({ schema: t, value: s, onChange: o }) {
  const a = s.source ?? "answer", i = a === "answer" ? t.steps.find((c) => c.key === s.field) : void 0, r = i?.options?.length ? i.options : null;
  return (
    // Sized by the inspector it stands in, not by the window: four columns only when there is room for them.
    /* @__PURE__ */ e.jsx("div", { className: "cf:@container", children: /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-2 cf:@sm:grid-cols-2 cf:@2xl:grid-cols-[8rem_minmax(0,1fr)_10rem_minmax(0,1fr)]", children: [
      /* @__PURE__ */ e.jsxs(l.Select, { value: a, onValueChange: (c) => {
        const d = c, u = d === "answer" ? me(t)[0]?.key : d === "variable" ? t.variables?.[0]?.key : "";
        o({ ...s, source: d, field: u ?? "", value: "" });
      }, children: [
        /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": n("Compare"), children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
        /* @__PURE__ */ e.jsx(l.SelectContent, { children: ["answer", "variable", "hidden", "url"].map((c) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: c, children: fn(c) }, c)) })
      ] }),
      a === "answer" || a === "variable" ? /* @__PURE__ */ e.jsxs(l.Select, { value: s.field, onValueChange: (c) => o({ ...s, field: c, value: W(s.op) || Se(s.op) ? [] : a === "answer" ? K(t, c).value : "" }), children: [
        /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": a === "answer" ? n("Question") : n("Variable"), children: /* @__PURE__ */ e.jsx(l.SelectValue, { placeholder: n("Choose…") }) }),
        /* @__PURE__ */ e.jsx(l.SelectContent, { children: a === "answer" ? t.steps.filter((c) => me(t).includes(c) || c.key === s.field).map((c) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: c.key, children: c.label || c.key }, c.id)) : (t.variables ?? []).map((c) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: c.key, children: c.key }, c.key)) })
      ] }) : /* @__PURE__ */ e.jsx(
        l.Input,
        {
          "aria-label": n("Name"),
          value: s.field,
          placeholder: a === "url" ? "utm_source" : "field_key",
          onChange: (c) => o({ ...s, field: c.target.value })
        }
      ),
      /* @__PURE__ */ e.jsxs(l.Select, { value: s.op, onValueChange: (c) => {
        const d = c;
        o({ ...s, op: d, value: st(d) ? void 0 : W(d) || Se(d) ? [] : it(i) ? !0 : "" });
      }, children: [
        /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": n("Operator"), children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
        /* @__PURE__ */ e.jsx(l.SelectContent, { children: ta.map((c) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: c, children: at(c) }, c)) })
      ] }),
      !st(s.op) && (Se(s.op) ? /* @__PURE__ */ e.jsx("div", { className: "cf:grid cf:grid-cols-2 cf:gap-2", children: [0, 1].map((c) => /* @__PURE__ */ e.jsx(
        l.Input,
        {
          "aria-label": c ? n("To") : n("From"),
          value: String((Array.isArray(s.value) ? s.value : [])[c] ?? ""),
          onChange: (d) => {
            const u = [...Array.isArray(s.value) ? s.value : [], "", ""].slice(0, 2);
            u[c] = rt(d.target.value), o({ ...s, value: u });
          }
        },
        c
      )) }) : r && !W(s.op) ? /* @__PURE__ */ e.jsxs(l.Select, { value: String(s.value ?? ""), onValueChange: (c) => o({ ...s, value: c }), children: [
        /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": n("Value"), children: /* @__PURE__ */ e.jsx(l.SelectValue, { placeholder: n("Choose…") }) }),
        /* @__PURE__ */ e.jsx(l.SelectContent, { children: r.map((c) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: c.value, children: c.label }, c.id)) })
      ] }) : it(i) && !W(s.op) ? /* @__PURE__ */ e.jsxs(l.Select, { value: typeof s.value == "boolean" ? String(s.value) : "", onValueChange: (c) => o({ ...s, value: c === "true" }), children: [
        /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": n("Value"), children: /* @__PURE__ */ e.jsx(l.SelectValue, { placeholder: n("Choose…") }) }),
        /* @__PURE__ */ e.jsxs(l.SelectContent, { children: [
          /* @__PURE__ */ e.jsx(l.SelectItem, { value: "true", children: n("Yes") }),
          /* @__PURE__ */ e.jsx(l.SelectItem, { value: "false", children: n("No") })
        ] })
      ] }) : /* @__PURE__ */ e.jsx(
        l.Input,
        {
          "aria-label": n("Value"),
          value: Array.isArray(s.value) ? s.value.join(", ") : String(s.value ?? ""),
          placeholder: W(s.op) ? n("a, b, c") : "",
          onChange: (c) => o({
            ...s,
            value: W(s.op) ? c.target.value.split(",").map((d) => d.trim()).filter(Boolean) : rt(c.target.value)
          })
        }
      ))
    ] }) })
  );
}
function rt(t) {
  return t.trim() !== "" && Number.isFinite(Number(t)) && !/^0\d/.test(t.trim()) ? Number(t) : t;
}
function la({ schema: t, value: s, actions: o, after: a, onChange: i }) {
  const r = (c) => {
    c === "set_variable" ? i({ action: c, key: t.variables?.[0]?.key ?? "", operation: "set", value: "" }) : c !== "end" && "to" in s && s.action !== "end" ? i({ action: c, to: s.to }) : i(nn(t, c, a));
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-2 cf:sm:grid-cols-[10rem_minmax(0,1fr)]", children: [
    /* @__PURE__ */ e.jsxs(l.Select, { value: s.action, onValueChange: (c) => r(c), children: [
      /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": n("Action"), children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
      /* @__PURE__ */ e.jsx(l.SelectContent, { children: o.map((c) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: c, children: fe(c) }, c)) })
    ] }),
    s.action === "set_variable" ? /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-3 cf:gap-2", children: [
      /* @__PURE__ */ e.jsxs(l.Select, { value: s.key, onValueChange: (c) => i({ ...s, key: c }), children: [
        /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": n("Variable"), children: /* @__PURE__ */ e.jsx(l.SelectValue, { placeholder: n("Variable") }) }),
        /* @__PURE__ */ e.jsx(l.SelectContent, { children: (t.variables ?? []).map((c) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: c.key, children: c.key }, c.key)) })
      ] }),
      /* @__PURE__ */ e.jsxs(l.Select, { value: s.operation, onValueChange: (c) => i({ ...s, operation: c }), children: [
        /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": n("Operation"), children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
        /* @__PURE__ */ e.jsxs(l.SelectContent, { children: [
          /* @__PURE__ */ e.jsx(l.SelectItem, { value: "set", children: n("to") }),
          /* @__PURE__ */ e.jsx(l.SelectItem, { value: "add", children: n("plus") }),
          /* @__PURE__ */ e.jsx(l.SelectItem, { value: "subtract", children: n("minus") })
        ] })
      ] }),
      /* @__PURE__ */ e.jsx(l.Input, { "aria-label": n("Value"), value: String(s.value ?? ""), onChange: (c) => i({ ...s, value: rt(c.target.value) }) })
    ] }) : /* @__PURE__ */ e.jsxs(l.Select, { value: s.to, onValueChange: (c) => i({ ...s, to: c }), children: [
      /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": n("Target"), children: /* @__PURE__ */ e.jsx(l.SelectValue, { placeholder: n("Choose…") }) }),
      /* @__PURE__ */ e.jsx(l.SelectContent, { children: s.action === "end" ? t.endings.map((c, d) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: c.id, children: H(c, d) }, c.id)) : t.steps.map((c) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: c.id, children: c.label || c.key }, c.id)) })
    ] })
  ] });
}
const oa = () => [
  { value: "all", label: n("All pages") },
  { value: "only", label: n("Only these pages") },
  { value: "except", label: n("All pages except these") }
], ca = () => n("/ is the homepage, /pricing is one page, /blog/* is /blog and everything under it. Each language has its own address: add both /pricing and /en/pricing."), da = () => [
  { value: "nothing", label: n("Nothing") },
  { value: "button", label: n("Custom button") }
], ua = () => [
  { value: "whatsapp", label: n("WhatsApp") },
  { value: "phone", label: n("Phone") },
  { value: "email", label: n("Email") },
  { value: "chat", label: n("Chat bubble") },
  { value: "none", label: n("No icon, show the label") }
], fa = 80, ha = () => n("With an icon, visitors see the label when they point at the button, and screen readers read it out."), ga = () => n("For example https://wa.me/6281234567890, tel:+6281234567890, mailto:hello@example.com, or a page on this site such as /contact.");
function pa(t) {
  return !t || /^(?:\/(?!\/)[^\\\s\x00-\x1f]*|https:\/\/[^/?#\s@\\]+(?:[/?#][^\s\\\x00-\x1f]*)?|mailto:[^\s\\\x00-\x1f]+|tel:[+0-9().\s-]{3,40})$/i.test(t) ? "" : n("This link can’t be used. Start it with https://, tel: or mailto:, or with / for a page on this site.");
}
const yt = 100, ma = 500;
function ba(t) {
  const s = t.trim(), o = s.replace(/^https?:\/\/[^/?#]+/i, ""), a = o.replace(/[?#].*$/s, "") || (o === s ? "" : "/");
  return a.length > ma || !/^\/(?!\/)[^*\\\x00-\x1f]*$/.test(a.replace(/\/\*\/*$/, "/")) ? null : a.replace(/\/+$/, "") || "/";
}
function xa(t) {
  const s = /* @__PURE__ */ new Set();
  for (const o of t.split(`
`).filter((a) => a.trim())) {
    const a = ba(o);
    if (!a) return { pages: [], problem: L(n("“%s” is not a page address. Write it like /pricing or /blog/*, or paste the full link."), o.trim()) };
    s.add(a);
  }
  return s.size > yt ? { pages: [], problem: L(n("The list can hold up to %d pages."), yt) } : { pages: [...s], problem: "" };
}
function dt(t) {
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
function va(t) {
  const s = [
    { label: n("Basic"), types: ["statement", "short_text", "long_text", "email", "phone", "number", "date"] },
    { label: n("Choices"), types: ["single_choice", "multi_choice", "yes_no", "consent"] },
    { label: n("Ratings"), types: ["rating", "scale", "nps", "slider"] },
    { label: n("Advanced"), types: ["address", "media", "file_upload", "calculated", "hidden", "summary"] }
  ], o = new Set(s.flatMap((a) => a.types));
  return [
    ...s.map((a) => ({ ...a, types: a.types.filter((i) => t.includes(i)) })),
    { label: n("Other"), types: t.filter((a) => !o.has(a)) }
  ].filter((a) => a.types.length > 0);
}
function gn(t) {
  return !["statement", "summary", "media", "hidden", "calculated"].includes(t);
}
const oe = ["short_text", "long_text", "email", "phone"];
function ya() {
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
    { path: "validation.minLength", label: n("Minimum length"), kind: "number", section: "validation", types: oe },
    { path: "validation.maxLength", label: n("Maximum length"), kind: "number", section: "validation", types: oe },
    {
      path: "validation.format",
      label: n("Format"),
      kind: "select",
      section: "validation",
      types: oe,
      fallback: "text",
      options: () => [{ value: "text", label: n("Any text") }, { value: "url", label: n("URL") }, { value: "email", label: n("Email address") }]
    },
    { path: "validation.pattern", label: n("Custom pattern (regular expression)"), kind: "text", section: "validation", types: oe },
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
function Ne(t, s) {
  return ya().filter((o) => o.section === s && (o.types === "all" || (o.types === "input" ? gn(t) : o.types.includes(t))));
}
function ut(t, s) {
  return s.split(".").reduce((o, a) => o && typeof o == "object" ? o[a] : void 0, t);
}
function wa(t, s, o) {
  const a = s.split("."), i = (r, c) => {
    const d = { ...r ?? {} }, u = a[c];
    if (c === a.length - 1)
      o === void 0 || o === "" ? delete d[u] : d[u] = o;
    else {
      const f = i(d[u], c + 1);
      f && Object.keys(f).length ? d[u] = f : delete d[u];
    }
    return d;
  };
  return i(t, 0);
}
const Q = "__inherit";
function he({ target: t, setting: s, onChange: o }) {
  const a = M.useId(), i = ut(t, s.path), r = i ?? s.fallback, c = (h) => o(wa(t, s.path, h)), d = s.help?.(), u = s.inherited?.(), f = u === void 0 ? "" : typeof u == "boolean" ? u ? n("On") : n("Off") : String(u), g = L(n("Site default (%s)"), f || n("empty"));
  if (s.kind === "toggle" && s.inherited)
    return /* @__PURE__ */ e.jsx(wt, { id: a, label: s.label, help: d, children: /* @__PURE__ */ e.jsxs(l.Select, { value: i === void 0 ? Q : i ? "on" : "off", onValueChange: (h) => c(h === Q ? void 0 : h === "on"), children: [
      /* @__PURE__ */ e.jsx(l.SelectTrigger, { id: a, children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
      /* @__PURE__ */ e.jsxs(l.SelectContent, { children: [
        /* @__PURE__ */ e.jsx(l.SelectItem, { value: Q, children: g }),
        /* @__PURE__ */ e.jsx(l.SelectItem, { value: "on", children: n("On") }),
        /* @__PURE__ */ e.jsx(l.SelectItem, { value: "off", children: n("Off") })
      ] })
    ] }) });
  if (s.kind === "toggle") {
    const h = s.invert ? r === !1 : !!r;
    return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-start cf:justify-between cf:gap-4", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1", children: [
        /* @__PURE__ */ e.jsx(l.Label, { htmlFor: a, children: s.label }),
        d && /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: d })
      ] }),
      /* @__PURE__ */ e.jsx(l.Switch, { id: a, checked: h, onCheckedChange: (b) => c(s.invert ? !b : b) })
    ] });
  }
  if (s.kind === "checklist") {
    const h = Array.isArray(r) ? r : [];
    return /* @__PURE__ */ e.jsxs("fieldset", { className: "cf:flex cf:flex-col cf:gap-2", children: [
      /* @__PURE__ */ e.jsx("legend", { className: "cf:mb-1 cf:text-sm cf:font-medium", children: s.label }),
      s.options?.().map((b) => /* @__PURE__ */ e.jsxs("label", { className: "cf:flex cf:items-center cf:gap-2 cf:text-sm", children: [
        /* @__PURE__ */ e.jsx(
          l.Checkbox,
          {
            checked: h.includes(b.value),
            onCheckedChange: (x) => c(x ? [...h.filter((y) => y !== b.value), b.value] : h.filter((y) => y !== b.value))
          }
        ),
        b.label
      ] }, b.value))
    ] });
  }
  if (s.kind === "link")
    return /* @__PURE__ */ e.jsx(xe, { label: s.label, value: String(i ?? ""), validate: (h) => s.validate?.(h.trim()) ?? "", onCommit: (h) => c(h.trim()), ...d ? { help: d } : {} });
  const p = s.inherited ? g : s.fallback !== void 0 && typeof s.fallback != "object" ? String(s.fallback) : void 0;
  return /* @__PURE__ */ e.jsx(wt, { id: a, label: s.label, help: d, children: s.kind === "select" ? /* @__PURE__ */ e.jsxs(l.Select, { value: i === void 0 && s.inherited ? Q : String(r ?? ""), onValueChange: (h) => c(h === Q ? void 0 : h), children: [
    /* @__PURE__ */ e.jsx(l.SelectTrigger, { id: a, children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
    /* @__PURE__ */ e.jsxs(l.SelectContent, { children: [
      s.inherited && /* @__PURE__ */ e.jsx(l.SelectItem, { value: Q, children: g }),
      s.options?.().map((h) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: h.value, children: h.label }, h.value))
    ] })
  ] }) : s.kind === "textarea" ? /* @__PURE__ */ e.jsx(l.Textarea, { id: a, rows: 3, value: String(i ?? ""), placeholder: p, onChange: (h) => c(h.target.value) }) : s.kind === "pages" ? /* @__PURE__ */ e.jsx(ja, { id: a, pages: Array.isArray(i) ? i : [], onChange: c }) : s.kind === "number" ? /* @__PURE__ */ e.jsx(ka, { id: a, value: typeof i == "number" ? i : void 0, placeholder: p, min: s.min, max: s.max, onChange: c }) : s.kind === "list" ? /* @__PURE__ */ e.jsx(
    l.Input,
    {
      id: a,
      value: Array.isArray(i) ? i.join(", ") : "",
      onChange: (h) => c(h.target.value.split(",").map((b) => b.trim()).filter(Boolean))
    }
  ) : s.kind === "color" ? /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-2", children: [
    /* @__PURE__ */ e.jsx(
      "input",
      {
        type: "color",
        "aria-label": L(n("%s colour picker"), s.label),
        className: "cf:h-9 cf:w-12 cf:shrink-0 cf:cursor-pointer cf:rounded-md cf:border cf:bg-transparent",
        style: /^#[0-9a-f]{6}$/i.test(String(i ?? "")) ? void 0 : { opacity: 0.35 },
        value: /^#[0-9a-f]{6}$/i.test(String(i ?? "")) ? String(i) : "#ffffff",
        onChange: (h) => c(h.target.value)
      }
    ),
    /* @__PURE__ */ e.jsx(l.Input, { id: a, value: String(i ?? ""), placeholder: p ?? n("Default"), onChange: (h) => c(h.target.value) })
  ] }) : /* @__PURE__ */ e.jsx(
    l.Input,
    {
      id: a,
      type: s.kind === "date" ? "date" : "text",
      value: String(i ?? ""),
      placeholder: p,
      maxLength: s.max,
      onChange: (h) => c(s.upper ? h.target.value.toUpperCase() : h.target.value)
    }
  ) });
}
function wt({ id: t, label: s, help: o, children: a }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(l.Label, { htmlFor: t, children: s }),
    a,
    o && /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: o })
  ] });
}
function ja({ id: t, pages: s, onChange: o }) {
  const a = s.join(`
`), [i, r] = M.useState(a), [c, d] = M.useState("");
  M.useEffect(() => {
    r(a), d("");
  }, [a]);
  const u = () => {
    const f = xa(i);
    d(f.problem), !f.problem && (r(f.pages.join(`
`)), f.pages.join(`
`) !== a && o(f.pages.length ? f.pages : void 0));
  };
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(
      l.Textarea,
      {
        id: t,
        rows: 4,
        value: i,
        placeholder: `/
/pricing
/blog/*`,
        spellCheck: !1,
        autoCapitalize: "none",
        "aria-invalid": c ? !0 : void 0,
        "aria-describedby": c ? `${t}-problem` : void 0,
        onChange: (f) => r(f.target.value),
        onBlur: u
      }
    ),
    c && /* @__PURE__ */ e.jsx("p", { id: `${t}-problem`, role: "alert", className: "cf:text-xs cf:text-destructive", children: c })
  ] });
}
function ka({ id: t, value: s, placeholder: o, min: a, max: i, onChange: r }) {
  const [c, d] = M.useState(s === void 0 ? "" : String(s));
  return M.useEffect(() => d(s === void 0 ? "" : String(s)), [s]), /* @__PURE__ */ e.jsx(
    l.Input,
    {
      id: t,
      type: "number",
      inputMode: "decimal",
      value: c,
      placeholder: o,
      min: a,
      max: i,
      onChange: (u) => {
        d(u.target.value), u.target.value === "" ? r(void 0) : Number.isFinite(Number(u.target.value)) && r(Number(u.target.value));
      }
    }
  );
}
const Ca = /^[a-z][a-z0-9_]{0,63}$/, Te = 200;
function Sa({ step: t, schema: s, reservedValues: o, onChange: a, onRenameKey: i, onRenameOption: r, actions: c }) {
  const d = gn(t.type), u = Ne(t.type, "validation");
  return /* @__PURE__ */ e.jsxs(l.Card, { className: "cf:gap-4", children: [
    /* @__PURE__ */ e.jsxs(l.CardHeader, { className: "cf:flex cf:flex-row cf:items-start cf:justify-between cf:gap-2", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:min-w-0", children: [
        /* @__PURE__ */ e.jsx(l.CardTitle, { className: "cf:truncate", children: t.label || t.key }),
        /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: dt(t.type) })
      ] }),
      c
    ] }),
    /* @__PURE__ */ e.jsx(l.CardContent, { children: /* @__PURE__ */ e.jsxs(l.Tabs, { defaultValue: "content", children: [
      /* @__PURE__ */ e.jsxs(l.TabsList, { children: [
        /* @__PURE__ */ e.jsx(l.TabsTrigger, { value: "content", children: n("Content") }),
        u.length > 0 && /* @__PURE__ */ e.jsx(l.TabsTrigger, { value: "validation", children: n("Validation") }),
        /* @__PURE__ */ e.jsxs(l.TabsTrigger, { value: "logic", children: [
          n("Rules"),
          (t.logic?.length ?? 0) + (t.showIf ? 1 : 0) ? ` · ${(t.logic?.length ?? 0) + (t.showIf ? 1 : 0)}` : ""
        ] }),
        /* @__PURE__ */ e.jsx(l.TabsTrigger, { value: "advanced", children: n("Advanced") })
      ] }),
      /* @__PURE__ */ e.jsxs(l.TabsContent, { value: "logic", className: "cf:mt-4 cf:flex cf:flex-col cf:gap-3", children: [
        /* @__PURE__ */ e.jsx(Na, { step: t, schema: s, onChange: a }),
        /* @__PURE__ */ e.jsx("h3", { className: "cf:mt-2 cf:text-sm cf:font-medium", children: n("After the answer") }),
        /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("Rules run after this question is answered, in order. A choice can also lead somewhere on its own (Content → option → More).") }),
        /* @__PURE__ */ e.jsx(ia, { schema: s, rules: t.logic ?? [], after: t.id, onChange: (f) => a({ ...t, logic: f }) })
      ] }),
      /* @__PURE__ */ e.jsxs(l.TabsContent, { value: "content", className: "cf:mt-4 cf:flex cf:flex-col cf:gap-4", children: [
        /* @__PURE__ */ e.jsx(Ta, { step: t, onChange: a }),
        d && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
          /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-required-${t.id}`, children: n("Required") }),
          /* @__PURE__ */ e.jsx(
            l.Switch,
            {
              id: `cf-required-${t.id}`,
              checked: t.required || t.type === "consent",
              disabled: t.type === "consent",
              onCheckedChange: (f) => a({ ...t, required: f })
            }
          )
        ] }),
        Ne(t.type, "content").map((f) => /* @__PURE__ */ e.jsx(he, { target: t, setting: f, onChange: a }, f.path)),
        (t.type === "single_choice" || t.type === "multi_choice") && /* @__PURE__ */ e.jsx(Ea, { step: t, schema: s, reservedValues: o, onChange: a, onRenameOption: r }),
        ["rating", "scale", "nps"].includes(t.type) && /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("Rating: 1–5, scale: 1–10, NPS: 0–10. Answers are stored as numbers.") })
      ] }),
      u.length > 0 && /* @__PURE__ */ e.jsx(l.TabsContent, { value: "validation", className: "cf:mt-4 cf:flex cf:flex-col cf:gap-4", children: u.map((f) => /* @__PURE__ */ e.jsx(he, { target: t, setting: f, onChange: a }, `${f.path}-${f.label}`)) }),
      /* @__PURE__ */ e.jsxs(l.TabsContent, { value: "advanced", className: "cf:mt-4 cf:flex cf:flex-col cf:gap-4", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-label-${t.id}`, children: n("Label") }),
          /* @__PURE__ */ e.jsx(l.Input, { id: `cf-label-${t.id}`, value: t.label, onChange: (f) => a({ ...t, label: f.target.value }) }),
          /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("How the question is named in the inbox, exports and emails. Follows the first message until you change it.") })
        ] }),
        /* @__PURE__ */ e.jsx(
          xe,
          {
            label: n("Field key"),
            value: t.key,
            onCommit: i,
            validate: (f) => Ca.test(f) ? s.steps.some((g) => g.id !== t.id && g.key === f) ? n("Another field already uses this key.") : "" : n("Start with a lowercase letter; use only lowercase letters, numbers and underscores (64 max)."),
            help: n("Applied when you leave the field. Rules, merge tags, formulas and notifications that use the old key are updated.")
          }
        ),
        Ne(t.type, "advanced").map((f) => /* @__PURE__ */ e.jsx(he, { target: t, setting: f, onChange: a }, f.path))
      ] })
    ] }, t.id) })
  ] });
}
function Na({ step: t, schema: s, onChange: o }) {
  const a = s.steps.findIndex((u) => u.id === t.id), i = s.steps.filter((u, f) => f < a || Cn(t.showIf, u.key)), r = { ...s, steps: i }, c = me(r).at(-1)?.id, d = (u) => o(Sn(t, u));
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3 cf:rounded-md cf:border cf:p-3", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between cf:gap-3", children: [
      /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-show-if-${t.id}`, children: n("Show this question only if…") }),
      /* @__PURE__ */ e.jsx(
        l.Switch,
        {
          id: `cf-show-if-${t.id}`,
          checked: !!t.showIf,
          disabled: !t.showIf && !c,
          onCheckedChange: (u) => d(u ? { all: [K(r, c)] } : null)
        }
      )
    ] }),
    t.showIf ? /* @__PURE__ */ e.jsx(re, { schema: r, value: t.showIf, near: c, onChange: (u) => d(pe(u) || ("any" in u ? u.any : u.all).length ? u : null) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: c ? n("Off: every visitor who gets here is asked.") : n("Add a question before this one to use its answer here.") })
  ] });
}
function Ta({ step: t, onChange: s }) {
  const o = (a) => s(Nn(t, a));
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3", children: [
    t.messages.map((a, i) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
        /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-message-${t.id}-${i}`, children: t.messages.length > 1 ? L(n("Message %d"), i + 1) : n("Bot message") }),
        t.messages.length > 1 && /* @__PURE__ */ e.jsx(l.Button, { variant: "ghost", size: "sm", className: "cf:h-7 cf:text-destructive", onClick: () => o(t.messages.filter((r, c) => c !== i)), children: n("Remove") })
      ] }),
      /* @__PURE__ */ e.jsx(
        l.Textarea,
        {
          id: `cf-message-${t.id}-${i}`,
          rows: 2,
          value: a,
          onChange: (r) => o(t.messages.map((c, d) => d === i ? r.target.value : c))
        }
      )
    ] }, i)),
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
function Ea({ step: t, schema: s, reservedValues: o, onChange: a, onRenameOption: i }) {
  const r = t.options ?? [], [c, d] = M.useState(""), u = (h) => a({ ...t, options: h }), f = () => [...o, ...r.map((h) => h.value)], g = () => {
    const h = L(n("Option %d"), r.length + 1);
    u([...r, mt(bt(h, f()), h)]);
  }, p = () => {
    const h = f(), b = c.split(`
`).map((x) => x.trim()).filter(Boolean).slice(0, Te - r.length).map((x) => {
      const y = bt(x, h);
      return h.push(y), mt(y, x);
    });
    u([...r, ...b]), d("");
  };
  return /* @__PURE__ */ e.jsxs("fieldset", { className: "cf:flex cf:flex-col cf:gap-3", children: [
    /* @__PURE__ */ e.jsx("legend", { className: "cf:mb-1 cf:text-sm cf:font-medium", children: n("Options") }),
    /* @__PURE__ */ e.jsx(l.SortableList, { items: r, getId: (h) => h.id, getLabel: (h) => h.label, onReorder: (h) => u(h), children: (h, { handle: b }) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2 cf:rounded-md cf:border cf:p-3", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:gap-2", children: [
        /* @__PURE__ */ e.jsx(l.SortableHandle, { ...b, label: L(n("Move %s"), h.label) }),
        /* @__PURE__ */ e.jsx(
          l.Input,
          {
            "aria-label": n("Option label"),
            value: h.label,
            onChange: (x) => u(r.map((y) => y.id === h.id ? { ...y, label: x.target.value } : y))
          }
        ),
        /* @__PURE__ */ e.jsx(
          l.Button,
          {
            variant: "ghost",
            size: "icon",
            className: "cf:size-8 cf:shrink-0",
            "aria-label": L(n("Remove %s"), h.label),
            disabled: r.length <= 1,
            onClick: () => u(r.filter((x) => x.id !== h.id)),
            children: /* @__PURE__ */ e.jsx(V, {})
          }
        )
      ] }),
      /* @__PURE__ */ e.jsxs("details", { className: "cf:text-sm", children: [
        /* @__PURE__ */ e.jsx("summary", { className: "cf:cursor-pointer cf:text-muted-foreground", children: n("More") }),
        /* @__PURE__ */ e.jsxs("div", { className: "cf:mt-2 cf:flex cf:flex-col cf:gap-3", children: [
          /* @__PURE__ */ e.jsx(
            xe,
            {
              label: n("Stored value"),
              value: h.value,
              onCommit: (x) => i(h.id, x),
              validate: (x) => x.trim() ? x.length > 255 ? n("Use 255 characters or fewer.") : r.some((y) => y.id !== h.id && y.value === x) || o.includes(x) ? n("Another option already uses this value.") : "" : n("Enter a stored value."),
              help: n("What exports and rules see. Rules that compare against it are updated.")
            }
          ),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-2 cf:gap-2", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(l.Label, { children: n("Emoji") }),
              /* @__PURE__ */ e.jsx(l.Input, { value: h.emoji ?? "", onChange: (x) => u(r.map((y) => y.id === h.id ? { ...y, emoji: x.target.value } : y)) })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(l.Label, { children: n("Reaction text") }),
              /* @__PURE__ */ e.jsx(l.Input, { value: h.reaction ?? "", onChange: (x) => u(r.map((y) => y.id === h.id ? { ...y, reaction: x.target.value } : y)) })
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "cf:flex cf:items-center cf:gap-2", children: [
            /* @__PURE__ */ e.jsx(l.Checkbox, { checked: !!h.isExclusive, onCheckedChange: (x) => u(r.map((y) => y.id === h.id ? { ...y, isExclusive: x } : y)) }),
            n("Exclusive (none of the above)")
          ] }),
          /* @__PURE__ */ e.jsx(
            Ba,
            {
              option: h,
              step: t,
              schema: s,
              onChange: (x) => u(r.map((y) => y.id === h.id ? { ...y, logic: x } : y))
            }
          ),
          t.type === "single_choice" && /* @__PURE__ */ e.jsxs("label", { className: "cf:flex cf:items-center cf:gap-2", children: [
            /* @__PURE__ */ e.jsx(l.Checkbox, { checked: !!h.isOther, onCheckedChange: (x) => u(r.map((y) => y.id === h.id ? { ...y, isOther: x } : y)) }),
            n("“Other”: lets the visitor type an answer")
          ] })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ e.jsxs(l.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: r.length >= Te, onClick: g, children: [
      /* @__PURE__ */ e.jsx(q, {}),
      " ",
      n("Add option")
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-bulk-${t.id}`, children: n("Add several (one per line)") }),
      /* @__PURE__ */ e.jsx(l.Textarea, { id: `cf-bulk-${t.id}`, rows: 3, value: c, onChange: (h) => d(h.target.value) }),
      /* @__PURE__ */ e.jsx(l.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: !c.trim() || r.length >= Te, onClick: p, children: n("Add these options") })
    ] })
  ] });
}
function Ba({ option: t, step: s, schema: o, onChange: a }) {
  const i = t.logic ?? [], r = i.length === 1 ? i[0] : null, c = r && "all" in r.if && r.if.all.length === 0 && r.then.action === "jump" ? r.then.to : "";
  if (i.length && !c)
    return /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: L(n("This choice has %d rules of its own."), i.length) });
  const d = o.steps.slice(o.steps.findIndex((u) => u.id === s.id) + 1);
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(l.Label, { children: n("When chosen, continue to") }),
    /* @__PURE__ */ e.jsxs(l.Select, { value: c || "next", onValueChange: (u) => a(u === "next" ? [] : [{ if: { all: [] }, then: { action: "jump", to: u } }]), children: [
      /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": n("When chosen, continue to"), children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
      /* @__PURE__ */ e.jsxs(l.SelectContent, { children: [
        /* @__PURE__ */ e.jsx(l.SelectItem, { value: "next", children: n("The next question") }),
        d.map((u) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: u.id, children: u.label || u.key }, u.id))
      ] })
    ] })
  ] });
}
function Ia(t) {
  return t.runtimeUrl || `${t.pluginUrl}build/runtime/runtime.js`;
}
function Aa(t, s) {
  const o = t.settings.sessions ?? {};
  return {
    form: {
      id: t.id || 1,
      title: t.title,
      slug: t.slug,
      version: t.version,
      schema: t.schema,
      appearance: t.settings.appearance ?? s.defaults?.appearance ?? {},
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
    features: { ...s.features, engagement: !1 }
  };
}
function _a(t) {
  typeof t == "function" ? t() : t?.unmount ? t.unmount() : t?.destroy?.();
}
function jt({ form: t, config: s, height: o = 560 }) {
  const a = M.useRef(null), [i, r] = M.useState(""), [c, d] = M.useState(0), { flowPositions: u, ...f } = t.schema, g = JSON.stringify({ title: t.title, schema: f, settings: t.settings });
  return M.useEffect(() => {
    let p, h = !0;
    const b = window.setTimeout(async () => {
      try {
        const x = await import(
          /* @vite-ignore */
          Ia(s)
        );
        if (!h || !a.current) return;
        a.current.replaceChildren(), p = x.mountRuntime(a.current, {
          form: Aa(t, s),
          preview: !0,
          locale: s.locale,
          context: { now: (/* @__PURE__ */ new Date()).toISOString(), ...t.settings.completion?.defaultEndingId ? { defaultEndingId: t.settings.completion.defaultEndingId } : {} }
        }), r("");
      } catch (x) {
        h && r(te(x));
      }
    }, 500);
    return () => {
      h = !1, window.clearTimeout(b), _a(p);
    };
  }, [g, c, s]), /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("Preview: answers are not sent or saved.") }),
      /* @__PURE__ */ e.jsxs(l.Button, { variant: "ghost", size: "sm", onClick: () => d((p) => p + 1), children: [
        /* @__PURE__ */ e.jsx(Ln, {}),
        " ",
        n("Start over")
      ] })
    ] }),
    i && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", role: "alert", children: i }),
    /* @__PURE__ */ e.jsx("div", { ref: a, "data-testid": "chat-preview", className: "cf:overflow-auto cf:rounded-lg cf:border cf:bg-background", style: { height: o } })
  ] });
}
function Ma({ form: t, onChange: s, onOpenStep: o }) {
  const { schema: a } = t, i = M.useMemo(() => un(a), [a]), r = (g) => s({ ...t, schema: { ...a, ...g } }), c = a.variables ?? [], d = a.outcomes ?? [], u = (g) => `${n("if")} ${be(g.if, a)}: ${aa(g.then, a)}`, f = a.steps.flatMap((g) => [
    ...g.showIf ? [{ step: g, option: "", text: L(n("only if %s"), be(g.showIf, a)) }] : [],
    ...(g.logic ?? []).map((p) => ({ step: g, option: "", text: u(p) })),
    ...(g.options ?? []).flatMap((p) => (p.logic ?? []).map((h) => ({ step: g, option: p.label, text: u(h) })))
  ]);
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    i.length > 0 && /* @__PURE__ */ e.jsxs(l.Card, { className: "cf:border-amber-500/50", children: [
      /* @__PURE__ */ e.jsx(l.CardHeader, { children: /* @__PURE__ */ e.jsx(l.CardTitle, { children: L(n("%d problems to check"), i.length) }) }),
      /* @__PURE__ */ e.jsx(l.CardContent, { children: /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-1 cf:text-sm", children: i.slice(0, 20).map((g, p) => {
        const h = /^\/steps\/(\d+)/.exec(g.path ?? ""), b = h ? a.steps[Number(h[1])] : void 0;
        return /* @__PURE__ */ e.jsxs("li", { children: [
          b ? /* @__PURE__ */ e.jsx("button", { type: "button", className: "cf:underline cf:underline-offset-4", onClick: () => o(b.id), children: b.label || b.key }) : null,
          b ? ": " : "",
          g.message
        ] }, p);
      }) }) })
    ] }),
    /* @__PURE__ */ e.jsxs(l.Card, { children: [
      /* @__PURE__ */ e.jsxs(l.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(l.CardTitle, { children: n("Rules") }),
        /* @__PURE__ */ e.jsx(l.CardDescription, { children: n("When a question is asked, and what happens after its answer. Edit them on the question, under Rules.") })
      ] }),
      /* @__PURE__ */ e.jsx(l.CardContent, { children: f.length ? /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-2 cf:text-sm", children: f.map(({ step: g, option: p, text: h }, b) => /* @__PURE__ */ e.jsxs("li", { className: "cf:flex cf:flex-wrap cf:items-baseline cf:gap-x-2", children: [
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "cf:font-medium cf:underline-offset-4 cf:hover:underline", onClick: () => o(g.id), children: g.label || g.key }),
        p && /* @__PURE__ */ e.jsx(l.Badge, { variant: "outline", children: p }),
        /* @__PURE__ */ e.jsx("span", { className: "cf:text-muted-foreground", children: h })
      ] }, b)) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: n("No rules yet: every visitor gets the questions in order.") }) })
    ] }),
    /* @__PURE__ */ e.jsxs(l.Card, { children: [
      /* @__PURE__ */ e.jsxs(l.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(l.CardTitle, { children: n("Variables") }),
        /* @__PURE__ */ e.jsx(l.CardDescription, { children: n("Values rules can set and add to (a score, a tag), usable in conditions, and in formulas as variable.key.") })
      ] }),
      /* @__PURE__ */ e.jsxs(l.CardContent, { className: "cf:flex cf:flex-col cf:gap-3", children: [
        c.map((g) => /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:items-end cf:gap-2 cf:sm:grid-cols-[minmax(0,1fr)_9rem_minmax(0,1fr)_auto]", children: [
          /* @__PURE__ */ e.jsx(
            xe,
            {
              label: n("Key"),
              value: g.key,
              validate: (p) => /^[a-z][a-z0-9_]{0,63}$/.test(p) ? c.some((h) => h !== g && h.key === p) ? n("Already used.") : "" : n("Lowercase letters, numbers and underscores."),
              onCommit: (p) => s(Tn(t, g.key, p))
            }
          ),
          /* @__PURE__ */ e.jsxs(l.Select, { value: g.type, onValueChange: (p) => r({ variables: c.map((h) => h === g ? { ...h, type: p, default: p === "number" ? 0 : p === "boolean" ? !1 : "" } : h) }), children: [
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
              value: String(g.default ?? ""),
              onChange: (p) => r({
                variables: c.map((h) => h === g ? {
                  ...h,
                  default: g.type === "number" ? Number(p.target.value) || 0 : g.type === "boolean" ? p.target.value === "true" : p.target.value
                } : h)
              })
            }
          ),
          /* @__PURE__ */ e.jsx(l.Button, { variant: "ghost", size: "icon", "aria-label": L(n("Remove %s"), g.key), onClick: () => s(En(t, g.key)), children: /* @__PURE__ */ e.jsx(V, {}) })
        ] }, g.key)),
        /* @__PURE__ */ e.jsxs(l.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: c.length >= 50, onClick: () => {
          let g = c.length + 1;
          for (; c.some((p) => p.key === `score_${g}`); ) g++;
          r({ variables: [...c, { key: c.length ? `score_${g}` : "score", type: "number", default: 0 }] });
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
        d.map((g, p) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2 cf:rounded-md cf:border cf:p-3", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between cf:gap-2", children: [
            /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("End with") }),
            /* @__PURE__ */ e.jsxs(l.Select, { value: g.endingId, onValueChange: (h) => r({ outcomes: d.map((b, x) => x === p ? { ...b, endingId: h } : b) }), children: [
              /* @__PURE__ */ e.jsx(l.SelectTrigger, { className: "cf:max-w-xs", "aria-label": n("Ending"), children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
              /* @__PURE__ */ e.jsx(l.SelectContent, { children: a.endings.map((h, b) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: h.id, children: H(h, b) }, h.id)) })
            ] }),
            /* @__PURE__ */ e.jsx(l.Button, { variant: "ghost", size: "icon", "aria-label": n("Remove outcome"), onClick: () => r({ outcomes: d.filter((h, b) => b !== p) }), children: /* @__PURE__ */ e.jsx(V, {}) })
          ] }),
          /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("when") }),
          /* @__PURE__ */ e.jsx(re, { schema: a, value: g.if, onChange: (h) => r({ outcomes: d.map((b, x) => x === p ? { ...b, if: h } : b) }) })
        ] }, p)),
        /* @__PURE__ */ e.jsxs(l.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: d.length >= 50, onClick: () => r({
          outcomes: [...d, { if: { all: [K(a)] }, endingId: a.endings[0].id }]
        }), children: [
          /* @__PURE__ */ e.jsx(q, {}),
          " ",
          n("Add outcome")
        ] })
      ] })
    ] })
  ] });
}
const Pa = 20, Ee = (t) => t.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 15);
function Ra({ api: t, form: s, onChange: o, save: a }) {
  const i = s.settings.notifications ?? {}, r = (y) => o({ ...s, settings: { ...s.settings, notifications: y } }), c = (y, P) => r({ ...i, [y]: P }), d = s.schema.steps.filter((y) => y.type === "email"), [u, f] = M.useState(null), [g, p] = M.useState(null), h = (y) => c(y, [...i[y] ?? [], y === "admin" ? { id: Ze("mail"), enabled: !0, to: [], subject: n("New submission"), body: "{{all_answers}}" } : { id: Ze("reply"), enabled: !0, emailField: d[0]?.key, subject: n("Thank you for your submission"), body: "{{all_answers}}" }]), b = async (y) => {
    try {
      const P = await a();
      f(await t.request("admin/notifications/preview", "POST", { formId: P.id, notificationId: y.id, answers: {} }));
    } catch (P) {
      l.toast.error(te(P));
    }
  }, x = (y, P, m) => {
    const C = i[y] ?? [], w = (v) => c(y, C.map((E) => E.id === v.id ? v : E));
    return /* @__PURE__ */ e.jsxs(l.Card, { children: [
      /* @__PURE__ */ e.jsxs(l.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(l.CardTitle, { children: P }),
        /* @__PURE__ */ e.jsx(l.CardDescription, { children: m })
      ] }),
      /* @__PURE__ */ e.jsxs(l.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
        C.map((v, E) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3 cf:rounded-md cf:border cf:p-4", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between cf:gap-2", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:gap-2", children: [
              /* @__PURE__ */ e.jsx(l.Switch, { checked: v.enabled, "aria-label": n("Enabled"), onCheckedChange: (k) => w({ ...v, enabled: k }) }),
              /* @__PURE__ */ e.jsx("span", { className: "cf:font-medium", children: v.subject || L(n("Email %d"), E + 1) })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-1", children: [
              /* @__PURE__ */ e.jsxs(l.Button, { variant: "ghost", size: "sm", onClick: () => {
                b(v);
              }, children: [
                /* @__PURE__ */ e.jsx(Fn, {}),
                " ",
                n("Preview")
              ] }),
              /* @__PURE__ */ e.jsxs(l.Button, { variant: "ghost", size: "sm", onClick: () => p(v), children: [
                /* @__PURE__ */ e.jsx(On, {}),
                " ",
                n("Send a test")
              ] }),
              /* @__PURE__ */ e.jsx(l.Button, { variant: "ghost", size: "icon", className: "cf:size-8", "aria-label": n("Remove email"), onClick: () => c(y, C.filter((k) => k.id !== v.id)), children: /* @__PURE__ */ e.jsx(V, {}) })
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-3 cf:sm:grid-cols-3", children: [
            y === "admin" ? /* @__PURE__ */ e.jsx(z, { label: n("To"), value: (v.to ?? []).join(", "), placeholder: "team@example.com", onChange: (k) => w({ ...v, to: Ee(k) }) }) : /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(l.Label, { children: n("Send to the address in") }),
              /* @__PURE__ */ e.jsxs(l.Select, { value: v.emailField ?? "", onValueChange: (k) => w({ ...v, emailField: k }), children: [
                /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": n("Email question"), children: /* @__PURE__ */ e.jsx(l.SelectValue, { placeholder: n("Choose an email question") }) }),
                /* @__PURE__ */ e.jsx(l.SelectContent, { children: d.map((k) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: k.key, children: k.label || k.key }, k.id)) })
              ] })
            ] }),
            /* @__PURE__ */ e.jsx(z, { label: n("Cc"), value: (v.cc ?? []).join(", "), onChange: (k) => w({ ...v, cc: Ee(k) }) }),
            /* @__PURE__ */ e.jsx(z, { label: n("Bcc"), value: (v.bcc ?? []).join(", "), onChange: (k) => w({ ...v, bcc: Ee(k) }) })
          ] }),
          /* @__PURE__ */ e.jsx(z, { label: n("Subject"), value: v.subject, onChange: (k) => w({ ...v, subject: k }) }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
            /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-body-${v.id}`, children: n("Message") }),
            /* @__PURE__ */ e.jsx(l.Textarea, { id: `cf-body-${v.id}`, rows: 6, value: v.body, onChange: (k) => w({ ...v, body: k.target.value }) }),
            /* @__PURE__ */ e.jsxs("p", { className: "cf:text-xs cf:text-muted-foreground", children: [
              n("Merge tags: {{all_answers}}, {{field_key}}, {{form_title}}, {{submission_id}}, {{site_name}}, {{date}}"),
              y === "admin" ? ", {{admin_link}}, {{meta_table}}" : ""
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-3 cf:sm:grid-cols-3", children: [
            /* @__PURE__ */ e.jsx(z, { label: n("Reply-to"), value: v.replyTo ?? "", onChange: (k) => w({ ...v, replyTo: k }) }),
            /* @__PURE__ */ e.jsx(z, { label: n("From name"), value: v.fromName ?? "", placeholder: n("Site default"), onChange: (k) => w({ ...v, fromName: k }) }),
            /* @__PURE__ */ e.jsx(
              z,
              {
                label: n("Delay (seconds)"),
                value: v.delaySeconds ? String(v.delaySeconds) : "",
                placeholder: "0",
                onChange: (k) => w({ ...v, delaySeconds: Math.max(0, Math.min(86400, Number(k) || 0)) })
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
            /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-conditions-${v.id}`, children: n("Only when the answers match") }),
            /* @__PURE__ */ e.jsx(
              l.Switch,
              {
                id: `cf-conditions-${v.id}`,
                checked: !!v.conditions,
                onCheckedChange: (k) => w(k ? { ...v, conditions: { all: [K(s.schema)] } } : (({ conditions: S, ...N }) => N)(v))
              }
            )
          ] }),
          v.conditions && /* @__PURE__ */ e.jsx(re, { schema: s.schema, value: v.conditions, onChange: (k) => w({ ...v, conditions: k }) })
        ] }, v.id)),
        /* @__PURE__ */ e.jsxs(l.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: C.length >= Pa, onClick: () => h(y), children: [
          /* @__PURE__ */ e.jsx(q, {}),
          " ",
          y === "admin" ? n("Add admin email") : n("Add autoresponder")
        ] })
      ] })
    ] });
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    x("admin", n("Admin notifications"), n("Sent to you or your team when someone submits.")),
    /* @__PURE__ */ e.jsx(l.Card, { children: /* @__PURE__ */ e.jsxs(l.CardContent, { className: "cf:flex cf:items-center cf:justify-between cf:gap-4 cf:pt-6", children: [
      /* @__PURE__ */ e.jsx(l.Label, { htmlFor: "cf-notify-abandoned", children: n("Also notify when a visitor leaves contact details but does not finish") }),
      /* @__PURE__ */ e.jsx(l.Switch, { id: "cf-notify-abandoned", checked: !!i.notifyAbandoned, onCheckedChange: (y) => r({ ...i, notifyAbandoned: y }) })
    ] }) }),
    x("autoresponders", n("Autoresponders"), n("Sent to the visitor, at the email address they typed.")),
    /* @__PURE__ */ e.jsx(l.Card, { children: /* @__PURE__ */ e.jsxs(l.CardContent, { className: "cf:flex cf:items-center cf:justify-between cf:gap-4 cf:pt-6", children: [
      /* @__PURE__ */ e.jsx(l.Label, { htmlFor: "cf-first-match", children: n("Send only the first autoresponder that matches") }),
      /* @__PURE__ */ e.jsx(l.Switch, { id: "cf-first-match", checked: !!i.firstMatchOnly, onCheckedChange: (y) => r({ ...i, firstMatchOnly: y }) })
    ] }) }),
    /* @__PURE__ */ e.jsx(l.Dialog, { open: u !== null, onOpenChange: (y) => !y && f(null), children: /* @__PURE__ */ e.jsxs(l.DialogContent, { className: "cf:max-w-3xl", children: [
      /* @__PURE__ */ e.jsxs(l.DialogHeader, { children: [
        /* @__PURE__ */ e.jsx(l.DialogTitle, { children: u?.subject }),
        /* @__PURE__ */ e.jsx(l.DialogDescription, { children: n("With sample answers. Links and buttons are not clickable here.") })
      ] }),
      /* @__PURE__ */ e.jsx("iframe", { title: n("Email preview"), sandbox: "", srcDoc: u?.html ?? "", className: "cf:h-[60vh] cf:w-full cf:rounded-md cf:border cf:bg-white" }),
      /* @__PURE__ */ e.jsx(l.DialogFooter, { children: /* @__PURE__ */ e.jsx(l.Button, { variant: "outline", onClick: () => f(null), children: n("Close") }) })
    ] }) }),
    /* @__PURE__ */ e.jsx(La, { api: t, form: s, notification: g, onClose: () => p(null) })
  ] });
}
function z({ label: t, value: s, placeholder: o, onChange: a }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(l.Label, { children: t }),
    /* @__PURE__ */ e.jsx(l.Input, { "aria-label": t, value: s, placeholder: o, onChange: (i) => a(i.target.value) })
  ] });
}
function La({ api: t, form: s, notification: o, onClose: a }) {
  const [i, r] = M.useState(""), [c, d] = M.useState(!1), [u, f] = M.useState("");
  M.useEffect(() => f(""), [o]);
  const g = async () => {
    d(!0), f("");
    try {
      await t.request("admin/notifications/test", "POST", { formId: s.id, notificationId: o.id, to: i }), l.toast.success(L(n("Test email sent to %s."), i)), a();
    } catch (p) {
      f(te(p));
    } finally {
      d(!1);
    }
  };
  return /* @__PURE__ */ e.jsx(l.Dialog, { open: o !== null, onOpenChange: (p) => !p && a(), children: /* @__PURE__ */ e.jsxs(l.DialogContent, { children: [
    /* @__PURE__ */ e.jsxs(l.DialogHeader, { children: [
      /* @__PURE__ */ e.jsx(l.DialogTitle, { children: n("Send a test email") }),
      /* @__PURE__ */ e.jsx(l.DialogDescription, { children: n("Uses the published version of this email, with sample answers. Publish first to test your latest changes.") })
    ] }),
    /* @__PURE__ */ e.jsx(l.Input, { type: "email", "aria-label": n("Send the test to"), placeholder: "you@example.com", value: i, onChange: (p) => r(p.target.value) }),
    u && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", role: "alert", children: u }),
    /* @__PURE__ */ e.jsxs(l.DialogFooter, { children: [
      /* @__PURE__ */ e.jsx(l.Button, { variant: "outline", onClick: a, children: n("Cancel") }),
      /* @__PURE__ */ e.jsx(l.Button, { disabled: c || !i.includes("@") || s.version < 1, onClick: () => {
        g();
      }, children: n("Send test") })
    ] })
  ] }) });
}
const Da = {
  primary: "#3390ec",
  headerBackground: "#ffffff",
  headerText: "#000000",
  chatBackground: "#dbe6ee",
  botBubbleBackground: "#ffffff",
  textColor: "#000000",
  userBubbleBackground: "#e1fec6",
  userTextColor: "#000000"
}, kt = () => [
  { id: "sky", label: n("Sky"), theme: "light", wallpaper: "doodle", colors: { ...Da, primary: "#2271b1" } },
  { id: "meadow", label: n("Meadow"), theme: "light", wallpaper: "doodle", colors: { primary: "#008069", headerBackground: "#008069", headerText: "#ffffff", chatBackground: "#efe7de", botBubbleBackground: "#ffffff", textColor: "#111b21", userBubbleBackground: "#d9fdd3", userTextColor: "#111b21" } },
  { id: "lavender", label: n("Lavender"), theme: "light", wallpaper: "gradient", colors: { primary: "#6a46ff", headerBackground: "#ffffff", headerText: "#1e1b3a", chatBackground: "#ece8ff", botBubbleBackground: "#ffffff", textColor: "#1e1b3a", userBubbleBackground: "#6a46ff", userTextColor: "#ffffff" } },
  { id: "sunset", label: n("Sunset"), theme: "light", wallpaper: "dots", colors: { primary: "#c2410c", headerBackground: "#fff4ec", headerText: "#3a1d0e", chatBackground: "#fde6d5", botBubbleBackground: "#ffffff", textColor: "#3a1d0e", userBubbleBackground: "#c2410c", userTextColor: "#ffffff" } },
  { id: "graphite", label: n("Graphite"), theme: "light", wallpaper: "none", colors: { primary: "#18181b", headerBackground: "#ffffff", headerText: "#18181b", chatBackground: "#f4f4f5", botBubbleBackground: "#ffffff", textColor: "#18181b", userBubbleBackground: "#18181b", userTextColor: "#ffffff" } },
  { id: "night", label: n("Night"), theme: "dark", wallpaper: "doodle", colors: { primary: "#5eb5f7", headerBackground: "#17212b", headerText: "#f5f5f5", chatBackground: "#0e1621", botBubbleBackground: "#182533", textColor: "#f5f5f5", userBubbleBackground: "#2b5278", userTextColor: "#ffffff" } }
];
function $a(t, s) {
  return { ...t, ...s.colors, style: "messaging", theme: s.theme, wallpaper: s.wallpaper };
}
function qa({ form: t, onChange: s }) {
  const o = t.settings.appearance ?? {}, a = kt().find((i) => o.style === "messaging" && Object.entries(i.colors).every(([r, c]) => o[r] === c));
  return /* @__PURE__ */ e.jsxs(l.Card, { children: [
    /* @__PURE__ */ e.jsxs(l.CardHeader, { children: [
      /* @__PURE__ */ e.jsx(l.CardTitle, { children: n("Palettes") }),
      /* @__PURE__ */ e.jsx(l.CardDescription, { children: n("A ready-made Messaging look. You can still change any colour below.") })
    ] }),
    /* @__PURE__ */ e.jsx(l.CardContent, { className: "cf:grid cf:grid-cols-2 cf:gap-3 cf:sm:grid-cols-3", children: kt().map((i) => /* @__PURE__ */ e.jsxs(
      "button",
      {
        type: "button",
        "aria-pressed": a?.id === i.id,
        onClick: () => s({ ...t, settings: { ...t.settings, appearance: $a(o, i) } }),
        className: "cf:flex cf:flex-col cf:gap-2 cf:rounded-lg cf:border cf:p-3 cf:text-left cf:hover:bg-accent cf:aria-pressed:border-primary cf:aria-pressed:ring-1 cf:aria-pressed:ring-primary",
        children: [
          /* @__PURE__ */ e.jsxs("span", { className: "cf:flex cf:h-10 cf:overflow-hidden cf:rounded-md cf:border", "aria-hidden": "true", children: [
            /* @__PURE__ */ e.jsx("span", { className: "cf:flex-1", style: { background: i.colors.headerBackground } }),
            /* @__PURE__ */ e.jsx("span", { className: "cf:flex-1", style: { background: i.colors.chatBackground } }),
            /* @__PURE__ */ e.jsx("span", { className: "cf:flex-1", style: { background: i.colors.userBubbleBackground } }),
            /* @__PURE__ */ e.jsx("span", { className: "cf:flex-1", style: { background: i.colors.primary } })
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "cf:flex cf:items-center cf:justify-between cf:text-sm cf:font-medium", children: [
            i.label,
            a?.id === i.id && /* @__PURE__ */ e.jsx(Dn, { className: "cf:size-4", "aria-hidden": "true" })
          ] })
        ]
      },
      i.id
    )) })
  ] });
}
const X = {
  style: "classic",
  wallpaper: "doodle",
  choiceStyle: "keyboard",
  bubbleTails: !0,
  radius: 12,
  width: 720
};
function Fa(t, s, o) {
  const a = (() => {
    try {
      return new Intl.DisplayNames([s.replace("_", "-"), "en"], { type: "language" });
    } catch {
      return null;
    }
  })(), i = { en: "English", id: "Bahasa Indonesia" }, r = (d) => {
    try {
      return a?.of(d.replace("_", "-")) ?? d;
    } catch {
      return d;
    }
  }, c = (d) => i[d] ?? (r(d) === d ? d : `${r(d)} (${d})`);
  return [{ value: "site", label: o }, ...(t?.length ? t : ["en", "id"]).map((d) => ({ value: d, label: c(d) }))];
}
const lt = (t) => ["only", "except"].includes(String(ut(t, "settings.display.launcher.showOn"))), ce = (t) => lt(t) && ut(t, "settings.display.launcher.elsewhere.show") === "button", Z = (t) => typeof t == "boolean" ? t : void 0;
function Ua(t = {}, s, o = "en") {
  const a = n("Look"), i = n("Colours"), r = n("Text"), c = n("Bot"), d = n("Extras"), u = n("Where it shows"), f = n("Sessions and resume"), g = n("Limits"), p = n("Privacy and retention"), h = n("Spam protection"), b = (P, m) => ({ path: `settings.appearance.${P}`, label: m, kind: "color", group: "design", heading: i }), x = t.privacy ?? {}, y = t.spam ?? {};
  return [
    {
      path: "settings.appearance.style",
      label: n("Style"),
      kind: "select",
      group: "design",
      heading: a,
      fallback: X.style,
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
    { path: "settings.appearance.radius", label: n("Corner radius (px)"), kind: "number", group: "design", heading: a, min: 0, max: 32, fallback: X.radius },
    { path: "settings.appearance.width", label: n("Chat width (px)"), kind: "number", group: "design", heading: a, min: 320, max: 1200, fallback: X.width },
    {
      path: "settings.appearance.wallpaper",
      label: n("Wallpaper (messaging style)"),
      kind: "select",
      group: "design",
      heading: a,
      fallback: X.wallpaper,
      options: () => [{ value: "none", label: n("None") }, { value: "doodle", label: n("Doodle") }, { value: "dots", label: n("Dots") }, { value: "gradient", label: n("Gradient") }]
    },
    {
      path: "settings.appearance.choiceStyle",
      label: n("Answer buttons (messaging style)"),
      kind: "select",
      group: "design",
      heading: a,
      fallback: X.choiceStyle,
      options: () => [{ value: "chips", label: n("Chips") }, { value: "keyboard", label: n("Keyboard") }]
    },
    { path: "settings.appearance.bubbleTails", label: n("Bubble tails"), kind: "toggle", group: "design", heading: a, fallback: X.bubbleTails },
    b("primary", n("Accent (buttons, links)")),
    b("botBubbleBackground", n("Bot bubble")),
    b("textColor", n("Bot text")),
    b("userBubbleBackground", n("Visitor bubble")),
    b("userTextColor", n("Visitor text")),
    b("headerBackground", n("Header")),
    b("headerText", n("Header text")),
    b("chatBackground", n("Chat background")),
    {
      path: "settings.appearance.googleFont",
      label: n("Font"),
      kind: "select",
      group: "design",
      heading: r,
      fallback: "system",
      options: () => [{ value: "system", label: n("Device default (no external requests)") }, { value: "Inter", label: "Inter" }, { value: "Roboto", label: "Roboto" }, { value: "Open Sans", label: "Open Sans" }],
      help: () => n("Inter, Roboto and Open Sans load from Google Fonts in the visitor’s browser.")
    },
    { path: "settings.appearance.inheritFont", label: n("Use the page’s font instead"), kind: "toggle", group: "design", heading: r, fallback: !1 },
    { path: "settings.appearance.font", label: n("Custom font stack (CSS font-family)"), kind: "text", group: "design", heading: r },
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
    { path: "settings.appearance.customCss", label: n("Custom CSS (only inside this form)"), kind: "textarea", group: "design", heading: d },
    {
      path: "settings.display.mode",
      label: n("Display mode"),
      kind: "select",
      group: "general",
      heading: u,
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
      heading: u,
      fallback: "all",
      options: oa,
      help: () => n("For the floating chat button and the pop-up. A form placed inside a page always shows there.")
    },
    {
      path: "settings.display.launcher.pages",
      label: n("Page addresses, one per line"),
      kind: "pages",
      group: "general",
      heading: u,
      help: ca,
      when: lt
    },
    {
      path: "settings.display.launcher.elsewhere.show",
      label: n("On other pages"),
      kind: "select",
      group: "general",
      heading: u,
      fallback: "nothing",
      options: da,
      when: lt,
      help: () => n("What visitors see in the chat button’s place on pages where the chat isn’t shown.")
    },
    { path: "settings.display.launcher.elsewhere.label", label: n("Button label"), kind: "text", group: "general", heading: u, max: fa, help: ha, when: ce },
    { path: "settings.display.launcher.elsewhere.url", label: n("Button link"), kind: "link", group: "general", heading: u, help: ga, validate: pa, when: ce },
    { path: "settings.display.launcher.elsewhere.icon", label: n("Button icon"), kind: "select", group: "general", heading: u, fallback: "whatsapp", options: ua, when: ce },
    { path: "settings.display.launcher.elsewhere.newTab", label: n("Open the link in a new tab"), kind: "toggle", group: "general", heading: u, fallback: !1, when: ce },
    {
      path: "settings.display.launcher.position",
      label: n("Button position"),
      kind: "select",
      group: "general",
      heading: u,
      fallback: "right",
      options: () => [{ value: "right", label: n("Bottom right") }, { value: "left", label: n("Bottom left") }]
    },
    { path: "settings.display.launcher.autoOpenSeconds", label: n("Open by itself after (seconds)"), kind: "number", group: "general", heading: u, min: 0, max: 3600 },
    { path: "settings.display.launcher.scrollPercent", label: n("…or after scrolling (% of the page)"), kind: "number", group: "general", heading: u, min: 0, max: 100 },
    { path: "settings.display.launcher.bottomOffset", label: n("Space below the button (px)"), kind: "number", group: "general", heading: u, min: 0, max: 400, fallback: 0, help: () => n("Raise the chat button above a cookie bar or another fixed bar.") },
    {
      path: "settings.language",
      label: n("Language of built-in texts"),
      kind: "select",
      group: "general",
      heading: u,
      fallback: "site",
      options: () => Fa(s, o, n("The site’s language"))
    },
    { path: "settings.sessions.savePartial", label: n("Save answers before the form is finished"), kind: "toggle", group: "general", heading: f, fallback: !0 },
    { path: "settings.sessions.resumeEnabled", label: n("Let visitors continue where they left off"), kind: "toggle", group: "general", heading: f, fallback: !0 },
    { path: "settings.sessions.resumePrompt", label: n("Ask before continuing"), kind: "toggle", group: "general", heading: f, fallback: !0 },
    { path: "settings.sessions.resumeDays", label: n("Keep a conversation resumable for (days)"), kind: "number", group: "general", heading: f, min: 1, max: 365, fallback: 30 },
    { path: "settings.sessions.abandonDays", label: n("Mark unfinished as abandoned after (days)"), kind: "number", group: "general", heading: f, min: 1, max: 365, fallback: 30 },
    { path: "settings.sessions.deletePartialOnRestart", label: n("Delete the unfinished answers when a visitor starts over"), kind: "toggle", group: "general", heading: f, fallback: !1 },
    { path: "settings.sessions.storageNotice", label: n("Tell visitors their answers are kept on their device"), kind: "toggle", group: "general", heading: f, fallback: !1 },
    { path: "settings.limits.total", label: n("Close after this many submissions"), kind: "number", group: "general", heading: g, min: 1 },
    { path: "settings.limits.closesAt", label: n("Close on"), kind: "date", group: "general", heading: g },
    { path: "settings.privacy.storeMeta", label: n("Store tracking details"), kind: "toggle", group: "privacy", heading: p, inherited: () => Z(x.storeMeta), help: () => n("Page, referrer, landing page, UTM, ad click IDs and the query string. Values that look like a password, code or token are left out.") },
    {
      path: "settings.privacy.ipMode",
      label: n("IP addresses"),
      kind: "select",
      group: "privacy",
      heading: p,
      inherited: () => x.ipMode,
      options: () => [{ value: "full", label: n("Store in full") }, { value: "anonymized", label: n("Store anonymized") }, { value: "none", label: n("Do not store") }]
    },
    { path: "settings.privacy.storeUserAgent", label: n("Store browser and device"), kind: "toggle", group: "privacy", heading: p, inherited: () => Z(x.storeUserAgent) },
    { path: "settings.privacy.respectDnt", label: n("Respect Do Not Track"), kind: "toggle", group: "privacy", heading: p, inherited: () => Z(x.respectDnt) },
    { path: "settings.privacy.retentionEnabled", label: n("Delete old submissions automatically"), kind: "toggle", group: "privacy", heading: p, inherited: () => Z(x.retentionEnabled) },
    { path: "settings.privacy.retentionDays", label: n("Keep submissions for (days)"), kind: "number", group: "privacy", heading: p, min: 1, max: 36500, inherited: () => x.retentionDays },
    { path: "settings.privacy.partialRetentionDays", label: n("Keep partial and abandoned ones for (days)"), kind: "number", group: "privacy", heading: p, min: 1, max: 36500, inherited: () => x.partialRetentionDays ?? void 0 },
    {
      path: "settings.spam.captcha",
      label: n("Cloudflare Turnstile"),
      kind: "select",
      group: "spam",
      heading: h,
      inherited: () => Z(y.captcha === "turnstile"),
      options: () => [{ value: "turnstile", label: n("On") }, { value: "none", label: n("Off") }],
      help: () => n("Checks on submit that the visitor is a person, usually without a puzzle. Needs the site’s keys in Settings → ChatFlow.")
    },
    { path: "settings.spam.honeypotEnabled", label: n("Hidden honeypot field"), kind: "toggle", group: "spam", heading: h, inherited: () => Z(y.honeypotEnabled) },
    { path: "settings.spam.minSeconds", label: n("Minimum seconds to answer"), kind: "number", group: "spam", heading: h, min: 0, max: 3600, inherited: () => y.minSeconds },
    { path: "settings.spam.rateLimit", label: n("Submissions per visitor IP per window"), kind: "number", group: "spam", heading: h, min: 1, max: 1e4, inherited: () => y.rateLimit },
    { path: "settings.spam.rateWindowSeconds", label: n("Rate window (seconds)"), kind: "number", group: "spam", heading: h, min: 1, max: 86400, inherited: () => y.rateWindowSeconds }
  ];
}
function Oa(t, s, o, a) {
  const i = /* @__PURE__ */ new Map();
  for (const { group: r, heading: c, ...d } of Ua(s, o, a))
    r === t && i.set(c, [...i.get(c) ?? [], { ...d, section: "content", types: "all" }]);
  return [...i].map(([r, c]) => ({ heading: r, settings: c }));
}
function Ct({ form: t, group: s, defaults: o, languages: a, locale: i, onChange: r }) {
  return /* @__PURE__ */ e.jsx("div", { className: "cf:flex cf:flex-col cf:gap-4", children: Oa(s, o, a, i).map(({ heading: c, settings: d }) => /* @__PURE__ */ e.jsxs(l.Card, { children: [
    /* @__PURE__ */ e.jsx(l.CardHeader, { children: /* @__PURE__ */ e.jsx(l.CardTitle, { children: c }) }),
    /* @__PURE__ */ e.jsx(l.CardContent, { className: "cf:grid cf:gap-4 cf:sm:grid-cols-2", children: d.filter((u) => u.when?.(t) ?? !0).map((u) => /* @__PURE__ */ e.jsx(he, { target: t, setting: u, onChange: r }, u.path)) })
  ] }, c)) });
}
var ee = {}, Be, St;
function Va() {
  return St || (St = 1, Be = function() {
    return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
  }), Be;
}
var Ie = {}, O = {}, Nt;
function Y() {
  if (Nt) return O;
  Nt = 1;
  let t;
  const s = [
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
  return O.getSymbolSize = function(a) {
    if (!a) throw new Error('"version" cannot be null or undefined');
    if (a < 1 || a > 40) throw new Error('"version" should be in range from 1 to 40');
    return a * 4 + 17;
  }, O.getSymbolTotalCodewords = function(a) {
    return s[a];
  }, O.getBCHDigit = function(o) {
    let a = 0;
    for (; o !== 0; )
      a++, o >>>= 1;
    return a;
  }, O.setToSJISFunction = function(a) {
    if (typeof a != "function")
      throw new Error('"toSJISFunc" is not a valid function.');
    t = a;
  }, O.isKanjiModeEnabled = function() {
    return typeof t < "u";
  }, O.toSJIS = function(a) {
    return t(a);
  }, O;
}
var Ae = {}, Tt;
function ft() {
  return Tt || (Tt = 1, (function(t) {
    t.L = { bit: 1 }, t.M = { bit: 0 }, t.Q = { bit: 3 }, t.H = { bit: 2 };
    function s(o) {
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
    }, t.from = function(a, i) {
      if (t.isValid(a))
        return a;
      try {
        return s(a);
      } catch {
        return i;
      }
    };
  })(Ae)), Ae;
}
var _e, Et;
function za() {
  if (Et) return _e;
  Et = 1;
  function t() {
    this.buffer = [], this.length = 0;
  }
  return t.prototype = {
    get: function(s) {
      const o = Math.floor(s / 8);
      return (this.buffer[o] >>> 7 - s % 8 & 1) === 1;
    },
    put: function(s, o) {
      for (let a = 0; a < o; a++)
        this.putBit((s >>> o - a - 1 & 1) === 1);
    },
    getLengthInBits: function() {
      return this.length;
    },
    putBit: function(s) {
      const o = Math.floor(this.length / 8);
      this.buffer.length <= o && this.buffer.push(0), s && (this.buffer[o] |= 128 >>> this.length % 8), this.length++;
    }
  }, _e = t, _e;
}
var Me, Bt;
function Ha() {
  if (Bt) return Me;
  Bt = 1;
  function t(s) {
    if (!s || s < 1)
      throw new Error("BitMatrix size must be defined and greater than 0");
    this.size = s, this.data = new Uint8Array(s * s), this.reservedBit = new Uint8Array(s * s);
  }
  return t.prototype.set = function(s, o, a, i) {
    const r = s * this.size + o;
    this.data[r] = a, i && (this.reservedBit[r] = !0);
  }, t.prototype.get = function(s, o) {
    return this.data[s * this.size + o];
  }, t.prototype.xor = function(s, o, a) {
    this.data[s * this.size + o] ^= a;
  }, t.prototype.isReserved = function(s, o) {
    return this.reservedBit[s * this.size + o];
  }, Me = t, Me;
}
var Pe = {}, It;
function Ka() {
  return It || (It = 1, (function(t) {
    const s = Y().getSymbolSize;
    t.getRowColCoords = function(a) {
      if (a === 1) return [];
      const i = Math.floor(a / 7) + 2, r = s(a), c = r === 145 ? 26 : Math.ceil((r - 13) / (2 * i - 2)) * 2, d = [r - 7];
      for (let u = 1; u < i - 1; u++)
        d[u] = d[u - 1] - c;
      return d.push(6), d.reverse();
    }, t.getPositions = function(a) {
      const i = [], r = t.getRowColCoords(a), c = r.length;
      for (let d = 0; d < c; d++)
        for (let u = 0; u < c; u++)
          d === 0 && u === 0 || // top-left
          d === 0 && u === c - 1 || // bottom-left
          d === c - 1 && u === 0 || i.push([r[d], r[u]]);
      return i;
    };
  })(Pe)), Pe;
}
var Re = {}, At;
function Ya() {
  if (At) return Re;
  At = 1;
  const t = Y().getSymbolSize, s = 7;
  return Re.getPositions = function(a) {
    const i = t(a);
    return [
      // top-left
      [0, 0],
      // top-right
      [i - s, 0],
      // bottom-left
      [0, i - s]
    ];
  }, Re;
}
var Le = {}, _t;
function Ja() {
  return _t || (_t = 1, (function(t) {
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
    const s = {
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
      const r = i.size;
      let c = 0, d = 0, u = 0, f = null, g = null;
      for (let p = 0; p < r; p++) {
        d = u = 0, f = g = null;
        for (let h = 0; h < r; h++) {
          let b = i.get(p, h);
          b === f ? d++ : (d >= 5 && (c += s.N1 + (d - 5)), f = b, d = 1), b = i.get(h, p), b === g ? u++ : (u >= 5 && (c += s.N1 + (u - 5)), g = b, u = 1);
        }
        d >= 5 && (c += s.N1 + (d - 5)), u >= 5 && (c += s.N1 + (u - 5));
      }
      return c;
    }, t.getPenaltyN2 = function(i) {
      const r = i.size;
      let c = 0;
      for (let d = 0; d < r - 1; d++)
        for (let u = 0; u < r - 1; u++) {
          const f = i.get(d, u) + i.get(d, u + 1) + i.get(d + 1, u) + i.get(d + 1, u + 1);
          (f === 4 || f === 0) && c++;
        }
      return c * s.N2;
    }, t.getPenaltyN3 = function(i) {
      const r = i.size;
      let c = 0, d = 0, u = 0;
      for (let f = 0; f < r; f++) {
        d = u = 0;
        for (let g = 0; g < r; g++)
          d = d << 1 & 2047 | i.get(f, g), g >= 10 && (d === 1488 || d === 93) && c++, u = u << 1 & 2047 | i.get(g, f), g >= 10 && (u === 1488 || u === 93) && c++;
      }
      return c * s.N3;
    }, t.getPenaltyN4 = function(i) {
      let r = 0;
      const c = i.data.length;
      for (let u = 0; u < c; u++) r += i.data[u];
      return Math.abs(Math.ceil(r * 100 / c / 5) - 10) * s.N4;
    };
    function o(a, i, r) {
      switch (a) {
        case t.Patterns.PATTERN000:
          return (i + r) % 2 === 0;
        case t.Patterns.PATTERN001:
          return i % 2 === 0;
        case t.Patterns.PATTERN010:
          return r % 3 === 0;
        case t.Patterns.PATTERN011:
          return (i + r) % 3 === 0;
        case t.Patterns.PATTERN100:
          return (Math.floor(i / 2) + Math.floor(r / 3)) % 2 === 0;
        case t.Patterns.PATTERN101:
          return i * r % 2 + i * r % 3 === 0;
        case t.Patterns.PATTERN110:
          return (i * r % 2 + i * r % 3) % 2 === 0;
        case t.Patterns.PATTERN111:
          return (i * r % 3 + (i + r) % 2) % 2 === 0;
        default:
          throw new Error("bad maskPattern:" + a);
      }
    }
    t.applyMask = function(i, r) {
      const c = r.size;
      for (let d = 0; d < c; d++)
        for (let u = 0; u < c; u++)
          r.isReserved(u, d) || r.xor(u, d, o(i, u, d));
    }, t.getBestMask = function(i, r) {
      const c = Object.keys(t.Patterns).length;
      let d = 0, u = 1 / 0;
      for (let f = 0; f < c; f++) {
        r(f), t.applyMask(f, i);
        const g = t.getPenaltyN1(i) + t.getPenaltyN2(i) + t.getPenaltyN3(i) + t.getPenaltyN4(i);
        t.applyMask(f, i), g < u && (u = g, d = f);
      }
      return d;
    };
  })(Le)), Le;
}
var de = {}, Mt;
function pn() {
  if (Mt) return de;
  Mt = 1;
  const t = ft(), s = [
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
  return de.getBlocksCount = function(i, r) {
    switch (r) {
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
  }, de.getTotalCodewordsCount = function(i, r) {
    switch (r) {
      case t.L:
        return o[(i - 1) * 4 + 0];
      case t.M:
        return o[(i - 1) * 4 + 1];
      case t.Q:
        return o[(i - 1) * 4 + 2];
      case t.H:
        return o[(i - 1) * 4 + 3];
      default:
        return;
    }
  }, de;
}
var De = {}, ae = {}, Pt;
function Ga() {
  if (Pt) return ae;
  Pt = 1;
  const t = new Uint8Array(512), s = new Uint8Array(256);
  return (function() {
    let a = 1;
    for (let i = 0; i < 255; i++)
      t[i] = a, s[a] = i, a <<= 1, a & 256 && (a ^= 285);
    for (let i = 255; i < 512; i++)
      t[i] = t[i - 255];
  })(), ae.log = function(a) {
    if (a < 1) throw new Error("log(" + a + ")");
    return s[a];
  }, ae.exp = function(a) {
    return t[a];
  }, ae.mul = function(a, i) {
    return a === 0 || i === 0 ? 0 : t[s[a] + s[i]];
  }, ae;
}
var Rt;
function Wa() {
  return Rt || (Rt = 1, (function(t) {
    const s = Ga();
    t.mul = function(a, i) {
      const r = new Uint8Array(a.length + i.length - 1);
      for (let c = 0; c < a.length; c++)
        for (let d = 0; d < i.length; d++)
          r[c + d] ^= s.mul(a[c], i[d]);
      return r;
    }, t.mod = function(a, i) {
      let r = new Uint8Array(a);
      for (; r.length - i.length >= 0; ) {
        const c = r[0];
        for (let u = 0; u < i.length; u++)
          r[u] ^= s.mul(i[u], c);
        let d = 0;
        for (; d < r.length && r[d] === 0; ) d++;
        r = r.slice(d);
      }
      return r;
    }, t.generateECPolynomial = function(a) {
      let i = new Uint8Array([1]);
      for (let r = 0; r < a; r++)
        i = t.mul(i, new Uint8Array([1, s.exp(r)]));
      return i;
    };
  })(De)), De;
}
var $e, Lt;
function Qa() {
  if (Lt) return $e;
  Lt = 1;
  const t = Wa();
  function s(o) {
    this.genPoly = void 0, this.degree = o, this.degree && this.initialize(this.degree);
  }
  return s.prototype.initialize = function(a) {
    this.degree = a, this.genPoly = t.generateECPolynomial(this.degree);
  }, s.prototype.encode = function(a) {
    if (!this.genPoly)
      throw new Error("Encoder not initialized");
    const i = new Uint8Array(a.length + this.degree);
    i.set(a);
    const r = t.mod(i, this.genPoly), c = this.degree - r.length;
    if (c > 0) {
      const d = new Uint8Array(this.degree);
      return d.set(r, c), d;
    }
    return r;
  }, $e = s, $e;
}
var qe = {}, Fe = {}, Ue = {}, Dt;
function mn() {
  return Dt || (Dt = 1, Ue.isValid = function(s) {
    return !isNaN(s) && s >= 1 && s <= 40;
  }), Ue;
}
var $ = {}, $t;
function bn() {
  if ($t) return $;
  $t = 1;
  const t = "[0-9]+", s = "[A-Z $%*+\\-./:]+";
  let o = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
  o = o.replace(/u/g, "\\u");
  const a = "(?:(?![A-Z0-9 $%*+\\-./:]|" + o + `)(?:.|[\r
]))+`;
  $.KANJI = new RegExp(o, "g"), $.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g"), $.BYTE = new RegExp(a, "g"), $.NUMERIC = new RegExp(t, "g"), $.ALPHANUMERIC = new RegExp(s, "g");
  const i = new RegExp("^" + o + "$"), r = new RegExp("^" + t + "$"), c = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
  return $.testKanji = function(u) {
    return i.test(u);
  }, $.testNumeric = function(u) {
    return r.test(u);
  }, $.testAlphanumeric = function(u) {
    return c.test(u);
  }, $;
}
var qt;
function J() {
  return qt || (qt = 1, (function(t) {
    const s = mn(), o = bn();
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
    }, t.getCharCountIndicator = function(r, c) {
      if (!r.ccBits) throw new Error("Invalid mode: " + r);
      if (!s.isValid(c))
        throw new Error("Invalid version: " + c);
      return c >= 1 && c < 10 ? r.ccBits[0] : c < 27 ? r.ccBits[1] : r.ccBits[2];
    }, t.getBestModeForData = function(r) {
      return o.testNumeric(r) ? t.NUMERIC : o.testAlphanumeric(r) ? t.ALPHANUMERIC : o.testKanji(r) ? t.KANJI : t.BYTE;
    }, t.toString = function(r) {
      if (r && r.id) return r.id;
      throw new Error("Invalid mode");
    }, t.isValid = function(r) {
      return r && r.bit && r.ccBits;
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
    t.from = function(r, c) {
      if (t.isValid(r))
        return r;
      try {
        return a(r);
      } catch {
        return c;
      }
    };
  })(Fe)), Fe;
}
var Ft;
function Xa() {
  return Ft || (Ft = 1, (function(t) {
    const s = Y(), o = pn(), a = ft(), i = J(), r = mn(), c = 7973, d = s.getBCHDigit(c);
    function u(h, b, x) {
      for (let y = 1; y <= 40; y++)
        if (b <= t.getCapacity(y, x, h))
          return y;
    }
    function f(h, b) {
      return i.getCharCountIndicator(h, b) + 4;
    }
    function g(h, b) {
      let x = 0;
      return h.forEach(function(y) {
        const P = f(y.mode, b);
        x += P + y.getBitsLength();
      }), x;
    }
    function p(h, b) {
      for (let x = 1; x <= 40; x++)
        if (g(h, x) <= t.getCapacity(x, b, i.MIXED))
          return x;
    }
    t.from = function(b, x) {
      return r.isValid(b) ? parseInt(b, 10) : x;
    }, t.getCapacity = function(b, x, y) {
      if (!r.isValid(b))
        throw new Error("Invalid QR Code version");
      typeof y > "u" && (y = i.BYTE);
      const P = s.getSymbolTotalCodewords(b), m = o.getTotalCodewordsCount(b, x), C = (P - m) * 8;
      if (y === i.MIXED) return C;
      const w = C - f(y, b);
      switch (y) {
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
    }, t.getBestVersionForData = function(b, x) {
      let y;
      const P = a.from(x, a.M);
      if (Array.isArray(b)) {
        if (b.length > 1)
          return p(b, P);
        if (b.length === 0)
          return 1;
        y = b[0];
      } else
        y = b;
      return u(y.mode, y.getLength(), P);
    }, t.getEncodedBits = function(b) {
      if (!r.isValid(b) || b < 7)
        throw new Error("Invalid QR Code version");
      let x = b << 12;
      for (; s.getBCHDigit(x) - d >= 0; )
        x ^= c << s.getBCHDigit(x) - d;
      return b << 12 | x;
    };
  })(qe)), qe;
}
var Oe = {}, Ut;
function Za() {
  if (Ut) return Oe;
  Ut = 1;
  const t = Y(), s = 1335, o = 21522, a = t.getBCHDigit(s);
  return Oe.getEncodedBits = function(r, c) {
    const d = r.bit << 3 | c;
    let u = d << 10;
    for (; t.getBCHDigit(u) - a >= 0; )
      u ^= s << t.getBCHDigit(u) - a;
    return (d << 10 | u) ^ o;
  }, Oe;
}
var Ve = {}, ze, Ot;
function es() {
  if (Ot) return ze;
  Ot = 1;
  const t = J();
  function s(o) {
    this.mode = t.NUMERIC, this.data = o.toString();
  }
  return s.getBitsLength = function(a) {
    return 10 * Math.floor(a / 3) + (a % 3 ? a % 3 * 3 + 1 : 0);
  }, s.prototype.getLength = function() {
    return this.data.length;
  }, s.prototype.getBitsLength = function() {
    return s.getBitsLength(this.data.length);
  }, s.prototype.write = function(a) {
    let i, r, c;
    for (i = 0; i + 3 <= this.data.length; i += 3)
      r = this.data.substr(i, 3), c = parseInt(r, 10), a.put(c, 10);
    const d = this.data.length - i;
    d > 0 && (r = this.data.substr(i), c = parseInt(r, 10), a.put(c, d * 3 + 1));
  }, ze = s, ze;
}
var He, Vt;
function ts() {
  if (Vt) return He;
  Vt = 1;
  const t = J(), s = [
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
  return o.getBitsLength = function(i) {
    return 11 * Math.floor(i / 2) + 6 * (i % 2);
  }, o.prototype.getLength = function() {
    return this.data.length;
  }, o.prototype.getBitsLength = function() {
    return o.getBitsLength(this.data.length);
  }, o.prototype.write = function(i) {
    let r;
    for (r = 0; r + 2 <= this.data.length; r += 2) {
      let c = s.indexOf(this.data[r]) * 45;
      c += s.indexOf(this.data[r + 1]), i.put(c, 11);
    }
    this.data.length % 2 && i.put(s.indexOf(this.data[r]), 6);
  }, He = o, He;
}
var Ke, zt;
function ns() {
  if (zt) return Ke;
  zt = 1;
  const t = J();
  function s(o) {
    this.mode = t.BYTE, typeof o == "string" ? this.data = new TextEncoder().encode(o) : this.data = new Uint8Array(o);
  }
  return s.getBitsLength = function(a) {
    return a * 8;
  }, s.prototype.getLength = function() {
    return this.data.length;
  }, s.prototype.getBitsLength = function() {
    return s.getBitsLength(this.data.length);
  }, s.prototype.write = function(o) {
    for (let a = 0, i = this.data.length; a < i; a++)
      o.put(this.data[a], 8);
  }, Ke = s, Ke;
}
var Ye, Ht;
function as() {
  if (Ht) return Ye;
  Ht = 1;
  const t = J(), s = Y();
  function o(a) {
    this.mode = t.KANJI, this.data = a;
  }
  return o.getBitsLength = function(i) {
    return i * 13;
  }, o.prototype.getLength = function() {
    return this.data.length;
  }, o.prototype.getBitsLength = function() {
    return o.getBitsLength(this.data.length);
  }, o.prototype.write = function(a) {
    let i;
    for (i = 0; i < this.data.length; i++) {
      let r = s.toSJIS(this.data[i]);
      if (r >= 33088 && r <= 40956)
        r -= 33088;
      else if (r >= 57408 && r <= 60351)
        r -= 49472;
      else
        throw new Error(
          "Invalid SJIS character: " + this.data[i] + `
Make sure your charset is UTF-8`
        );
      r = (r >>> 8 & 255) * 192 + (r & 255), a.put(r, 13);
    }
  }, Ye = o, Ye;
}
var Je = { exports: {} }, Kt;
function ss() {
  return Kt || (Kt = 1, (function(t) {
    var s = {
      single_source_shortest_paths: function(o, a, i) {
        var r = {}, c = {};
        c[a] = 0;
        var d = s.PriorityQueue.make();
        d.push(a, 0);
        for (var u, f, g, p, h, b, x, y, P; !d.empty(); ) {
          u = d.pop(), f = u.value, p = u.cost, h = o[f] || {};
          for (g in h)
            h.hasOwnProperty(g) && (b = h[g], x = p + b, y = c[g], P = typeof c[g] > "u", (P || y > x) && (c[g] = x, d.push(g, x), r[g] = f));
        }
        if (typeof i < "u" && typeof c[i] > "u") {
          var m = ["Could not find a path from ", a, " to ", i, "."].join("");
          throw new Error(m);
        }
        return r;
      },
      extract_shortest_path_from_predecessor_list: function(o, a) {
        for (var i = [], r = a; r; )
          i.push(r), o[r], r = o[r];
        return i.reverse(), i;
      },
      find_path: function(o, a, i) {
        var r = s.single_source_shortest_paths(o, a, i);
        return s.extract_shortest_path_from_predecessor_list(
          r,
          i
        );
      },
      /**
       * A very naive priority queue implementation.
       */
      PriorityQueue: {
        make: function(o) {
          var a = s.PriorityQueue, i = {}, r;
          o = o || {};
          for (r in a)
            a.hasOwnProperty(r) && (i[r] = a[r]);
          return i.queue = [], i.sorter = o.sorter || a.default_sorter, i;
        },
        default_sorter: function(o, a) {
          return o.cost - a.cost;
        },
        /**
         * Add a new item to the queue and ensure the highest priority element
         * is at the front of the queue.
         */
        push: function(o, a) {
          var i = { value: o, cost: a };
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
    t.exports = s;
  })(Je)), Je.exports;
}
var Yt;
function is() {
  return Yt || (Yt = 1, (function(t) {
    const s = J(), o = es(), a = ts(), i = ns(), r = as(), c = bn(), d = Y(), u = ss();
    function f(m) {
      return unescape(encodeURIComponent(m)).length;
    }
    function g(m, C, w) {
      const v = [];
      let E;
      for (; (E = m.exec(w)) !== null; )
        v.push({
          data: E[0],
          index: E.index,
          mode: C,
          length: E[0].length
        });
      return v;
    }
    function p(m) {
      const C = g(c.NUMERIC, s.NUMERIC, m), w = g(c.ALPHANUMERIC, s.ALPHANUMERIC, m);
      let v, E;
      return d.isKanjiModeEnabled() ? (v = g(c.BYTE, s.BYTE, m), E = g(c.KANJI, s.KANJI, m)) : (v = g(c.BYTE_KANJI, s.BYTE, m), E = []), C.concat(w, v, E).sort(function(S, N) {
        return S.index - N.index;
      }).map(function(S) {
        return {
          data: S.data,
          mode: S.mode,
          length: S.length
        };
      });
    }
    function h(m, C) {
      switch (C) {
        case s.NUMERIC:
          return o.getBitsLength(m);
        case s.ALPHANUMERIC:
          return a.getBitsLength(m);
        case s.KANJI:
          return r.getBitsLength(m);
        case s.BYTE:
          return i.getBitsLength(m);
      }
    }
    function b(m) {
      return m.reduce(function(C, w) {
        const v = C.length - 1 >= 0 ? C[C.length - 1] : null;
        return v && v.mode === w.mode ? (C[C.length - 1].data += w.data, C) : (C.push(w), C);
      }, []);
    }
    function x(m) {
      const C = [];
      for (let w = 0; w < m.length; w++) {
        const v = m[w];
        switch (v.mode) {
          case s.NUMERIC:
            C.push([
              v,
              { data: v.data, mode: s.ALPHANUMERIC, length: v.length },
              { data: v.data, mode: s.BYTE, length: v.length }
            ]);
            break;
          case s.ALPHANUMERIC:
            C.push([
              v,
              { data: v.data, mode: s.BYTE, length: v.length }
            ]);
            break;
          case s.KANJI:
            C.push([
              v,
              { data: v.data, mode: s.BYTE, length: f(v.data) }
            ]);
            break;
          case s.BYTE:
            C.push([
              { data: v.data, mode: s.BYTE, length: f(v.data) }
            ]);
        }
      }
      return C;
    }
    function y(m, C) {
      const w = {}, v = { start: {} };
      let E = ["start"];
      for (let k = 0; k < m.length; k++) {
        const S = m[k], N = [];
        for (let T = 0; T < S.length; T++) {
          const A = S[T], B = "" + k + T;
          N.push(B), w[B] = { node: A, lastCount: 0 }, v[B] = {};
          for (let _ = 0; _ < E.length; _++) {
            const I = E[_];
            w[I] && w[I].node.mode === A.mode ? (v[I][B] = h(w[I].lastCount + A.length, A.mode) - h(w[I].lastCount, A.mode), w[I].lastCount += A.length) : (w[I] && (w[I].lastCount = A.length), v[I][B] = h(A.length, A.mode) + 4 + s.getCharCountIndicator(A.mode, C));
          }
        }
        E = N;
      }
      for (let k = 0; k < E.length; k++)
        v[E[k]].end = 0;
      return { map: v, table: w };
    }
    function P(m, C) {
      let w;
      const v = s.getBestModeForData(m);
      if (w = s.from(C, v), w !== s.BYTE && w.bit < v.bit)
        throw new Error('"' + m + '" cannot be encoded with mode ' + s.toString(w) + `.
 Suggested mode is: ` + s.toString(v));
      switch (w === s.KANJI && !d.isKanjiModeEnabled() && (w = s.BYTE), w) {
        case s.NUMERIC:
          return new o(m);
        case s.ALPHANUMERIC:
          return new a(m);
        case s.KANJI:
          return new r(m);
        case s.BYTE:
          return new i(m);
      }
    }
    t.fromArray = function(C) {
      return C.reduce(function(w, v) {
        return typeof v == "string" ? w.push(P(v, null)) : v.data && w.push(P(v.data, v.mode)), w;
      }, []);
    }, t.fromString = function(C, w) {
      const v = p(C, d.isKanjiModeEnabled()), E = x(v), k = y(E, w), S = u.find_path(k.map, "start", "end"), N = [];
      for (let T = 1; T < S.length - 1; T++)
        N.push(k.table[S[T]].node);
      return t.fromArray(b(N));
    }, t.rawSplit = function(C) {
      return t.fromArray(
        p(C, d.isKanjiModeEnabled())
      );
    };
  })(Ve)), Ve;
}
var Jt;
function rs() {
  if (Jt) return Ie;
  Jt = 1;
  const t = Y(), s = ft(), o = za(), a = Ha(), i = Ka(), r = Ya(), c = Ja(), d = pn(), u = Qa(), f = Xa(), g = Za(), p = J(), h = is();
  function b(k, S) {
    const N = k.size, T = r.getPositions(S);
    for (let A = 0; A < T.length; A++) {
      const B = T[A][0], _ = T[A][1];
      for (let I = -1; I <= 7; I++)
        if (!(B + I <= -1 || N <= B + I))
          for (let j = -1; j <= 7; j++)
            _ + j <= -1 || N <= _ + j || (I >= 0 && I <= 6 && (j === 0 || j === 6) || j >= 0 && j <= 6 && (I === 0 || I === 6) || I >= 2 && I <= 4 && j >= 2 && j <= 4 ? k.set(B + I, _ + j, !0, !0) : k.set(B + I, _ + j, !1, !0));
    }
  }
  function x(k) {
    const S = k.size;
    for (let N = 8; N < S - 8; N++) {
      const T = N % 2 === 0;
      k.set(N, 6, T, !0), k.set(6, N, T, !0);
    }
  }
  function y(k, S) {
    const N = i.getPositions(S);
    for (let T = 0; T < N.length; T++) {
      const A = N[T][0], B = N[T][1];
      for (let _ = -2; _ <= 2; _++)
        for (let I = -2; I <= 2; I++)
          _ === -2 || _ === 2 || I === -2 || I === 2 || _ === 0 && I === 0 ? k.set(A + _, B + I, !0, !0) : k.set(A + _, B + I, !1, !0);
    }
  }
  function P(k, S) {
    const N = k.size, T = f.getEncodedBits(S);
    let A, B, _;
    for (let I = 0; I < 18; I++)
      A = Math.floor(I / 3), B = I % 3 + N - 8 - 3, _ = (T >> I & 1) === 1, k.set(A, B, _, !0), k.set(B, A, _, !0);
  }
  function m(k, S, N) {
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
  function w(k, S, N) {
    const T = new o();
    N.forEach(function(j) {
      T.put(j.mode.bit, 4), T.put(j.getLength(), p.getCharCountIndicator(j.mode, k)), j.write(T);
    });
    const A = t.getSymbolTotalCodewords(k), B = d.getTotalCodewordsCount(k, S), _ = (A - B) * 8;
    for (T.getLengthInBits() + 4 <= _ && T.put(0, 4); T.getLengthInBits() % 8 !== 0; )
      T.putBit(0);
    const I = (_ - T.getLengthInBits()) / 8;
    for (let j = 0; j < I; j++)
      T.put(j % 2 ? 17 : 236, 8);
    return v(T, k, S);
  }
  function v(k, S, N) {
    const T = t.getSymbolTotalCodewords(S), A = d.getTotalCodewordsCount(S, N), B = T - A, _ = d.getBlocksCount(S, N), I = T % _, j = _ - I, R = Math.floor(T / _), D = Math.floor(B / _), ve = D + 1, ht = R - D, vn = new u(ht);
    let ye = 0;
    const le = new Array(_), gt = new Array(_);
    let we = 0;
    const yn = new Uint8Array(k.buffer);
    for (let G = 0; G < _; G++) {
      const ke = G < j ? D : ve;
      le[G] = yn.slice(ye, ye + ke), gt[G] = vn.encode(le[G]), ye += ke, we = Math.max(we, ke);
    }
    const je = new Uint8Array(T);
    let pt = 0, F, U;
    for (F = 0; F < we; F++)
      for (U = 0; U < _; U++)
        F < le[U].length && (je[pt++] = le[U][F]);
    for (F = 0; F < ht; F++)
      for (U = 0; U < _; U++)
        je[pt++] = gt[U][F];
    return je;
  }
  function E(k, S, N, T) {
    let A;
    if (Array.isArray(k))
      A = h.fromArray(k);
    else if (typeof k == "string") {
      let R = S;
      if (!R) {
        const D = h.rawSplit(k);
        R = f.getBestVersionForData(D, N);
      }
      A = h.fromString(k, R || 40);
    } else
      throw new Error("Invalid data");
    const B = f.getBestVersionForData(A, N);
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
    const _ = w(S, N, A), I = t.getSymbolSize(S), j = new a(I);
    return b(j, S), x(j), y(j, S), m(j, N, 0), S >= 7 && P(j, S), C(j, _), isNaN(T) && (T = c.getBestMask(
      j,
      m.bind(null, j, N)
    )), c.applyMask(T, j), m(j, N, T), {
      modules: j,
      version: S,
      errorCorrectionLevel: N,
      maskPattern: T,
      segments: A
    };
  }
  return Ie.create = function(S, N) {
    if (typeof S > "u" || S === "")
      throw new Error("No input text");
    let T = s.M, A, B;
    return typeof N < "u" && (T = s.from(N.errorCorrectionLevel, s.M), A = f.from(N.version), B = c.from(N.maskPattern), N.toSJISFunc && t.setToSJISFunction(N.toSJISFunc)), E(S, A, T, B);
  }, Ie;
}
var Ge = {}, We = {}, Gt;
function xn() {
  return Gt || (Gt = 1, (function(t) {
    function s(o) {
      if (typeof o == "number" && (o = o.toString()), typeof o != "string")
        throw new Error("Color should be defined as hex string");
      let a = o.slice().replace("#", "").split("");
      if (a.length < 3 || a.length === 5 || a.length > 8)
        throw new Error("Invalid hex color: " + o);
      (a.length === 3 || a.length === 4) && (a = Array.prototype.concat.apply([], a.map(function(r) {
        return [r, r];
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
      const i = typeof a.margin > "u" || a.margin === null || a.margin < 0 ? 4 : a.margin, r = a.width && a.width >= 21 ? a.width : void 0, c = a.scale || 4;
      return {
        width: r,
        scale: r ? 4 : c,
        margin: i,
        color: {
          dark: s(a.color.dark || "#000000ff"),
          light: s(a.color.light || "#ffffffff")
        },
        type: a.type,
        rendererOpts: a.rendererOpts || {}
      };
    }, t.getScale = function(a, i) {
      return i.width && i.width >= a + i.margin * 2 ? i.width / (a + i.margin * 2) : i.scale;
    }, t.getImageWidth = function(a, i) {
      const r = t.getScale(a, i);
      return Math.floor((a + i.margin * 2) * r);
    }, t.qrToImageData = function(a, i, r) {
      const c = i.modules.size, d = i.modules.data, u = t.getScale(c, r), f = Math.floor((c + r.margin * 2) * u), g = r.margin * u, p = [r.color.light, r.color.dark];
      for (let h = 0; h < f; h++)
        for (let b = 0; b < f; b++) {
          let x = (h * f + b) * 4, y = r.color.light;
          if (h >= g && b >= g && h < f - g && b < f - g) {
            const P = Math.floor((h - g) / u), m = Math.floor((b - g) / u);
            y = p[d[P * c + m] ? 1 : 0];
          }
          a[x++] = y.r, a[x++] = y.g, a[x++] = y.b, a[x] = y.a;
        }
    };
  })(We)), We;
}
var Wt;
function ls() {
  return Wt || (Wt = 1, (function(t) {
    const s = xn();
    function o(i, r, c) {
      i.clearRect(0, 0, r.width, r.height), r.style || (r.style = {}), r.height = c, r.width = c, r.style.height = c + "px", r.style.width = c + "px";
    }
    function a() {
      try {
        return document.createElement("canvas");
      } catch {
        throw new Error("You need to specify a canvas element");
      }
    }
    t.render = function(r, c, d) {
      let u = d, f = c;
      typeof u > "u" && (!c || !c.getContext) && (u = c, c = void 0), c || (f = a()), u = s.getOptions(u);
      const g = s.getImageWidth(r.modules.size, u), p = f.getContext("2d"), h = p.createImageData(g, g);
      return s.qrToImageData(h.data, r, u), o(p, f, g), p.putImageData(h, 0, 0), f;
    }, t.renderToDataURL = function(r, c, d) {
      let u = d;
      typeof u > "u" && (!c || !c.getContext) && (u = c, c = void 0), u || (u = {});
      const f = t.render(r, c, u), g = u.type || "image/png", p = u.rendererOpts || {};
      return f.toDataURL(g, p.quality);
    };
  })(Ge)), Ge;
}
var Qe = {}, Qt;
function os() {
  if (Qt) return Qe;
  Qt = 1;
  const t = xn();
  function s(i, r) {
    const c = i.a / 255, d = r + '="' + i.hex + '"';
    return c < 1 ? d + " " + r + '-opacity="' + c.toFixed(2).slice(1) + '"' : d;
  }
  function o(i, r, c) {
    let d = i + r;
    return typeof c < "u" && (d += " " + c), d;
  }
  function a(i, r, c) {
    let d = "", u = 0, f = !1, g = 0;
    for (let p = 0; p < i.length; p++) {
      const h = Math.floor(p % r), b = Math.floor(p / r);
      !h && !f && (f = !0), i[p] ? (g++, p > 0 && h > 0 && i[p - 1] || (d += f ? o("M", h + c, 0.5 + b + c) : o("m", u, 0), u = 0, f = !1), h + 1 < r && i[p + 1] || (d += o("h", g), g = 0)) : u++;
    }
    return d;
  }
  return Qe.render = function(r, c, d) {
    const u = t.getOptions(c), f = r.modules.size, g = r.modules.data, p = f + u.margin * 2, h = u.color.light.a ? "<path " + s(u.color.light, "fill") + ' d="M0 0h' + p + "v" + p + 'H0z"/>' : "", b = "<path " + s(u.color.dark, "stroke") + ' d="' + a(g, f, u.margin) + '"/>', x = 'viewBox="0 0 ' + p + " " + p + '"', P = '<svg xmlns="http://www.w3.org/2000/svg" ' + (u.width ? 'width="' + u.width + '" height="' + u.width + '" ' : "") + x + ' shape-rendering="crispEdges">' + h + b + `</svg>
`;
    return typeof d == "function" && d(null, P), P;
  }, Qe;
}
var Xt;
function cs() {
  if (Xt) return ee;
  Xt = 1;
  const t = Va(), s = rs(), o = ls(), a = os();
  function i(r, c, d, u, f) {
    const g = [].slice.call(arguments, 1), p = g.length, h = typeof g[p - 1] == "function";
    if (!h && !t())
      throw new Error("Callback required as last argument");
    if (h) {
      if (p < 2)
        throw new Error("Too few arguments provided");
      p === 2 ? (f = d, d = c, c = u = void 0) : p === 3 && (c.getContext && typeof f > "u" ? (f = u, u = void 0) : (f = u, u = d, d = c, c = void 0));
    } else {
      if (p < 1)
        throw new Error("Too few arguments provided");
      return p === 1 ? (d = c, c = u = void 0) : p === 2 && !c.getContext && (u = d, d = c, c = void 0), new Promise(function(b, x) {
        try {
          const y = s.create(d, u);
          b(r(y, c, u));
        } catch (y) {
          x(y);
        }
      });
    }
    try {
      const b = s.create(d, u);
      f(null, r(b, c, u));
    } catch (b) {
      f(b);
    }
  }
  return ee.create = s.create, ee.toCanvas = i.bind(null, o.render), ee.toDataURL = i.bind(null, o.renderToDataURL), ee.toString = i.bind(null, function(r, c, d) {
    return a.render(r, d);
  }), ee;
}
var ds = cs();
function us(t) {
  const s = t.settings.display ?? {}, o = s.mode ?? "inline", a = (o === "launcher" || o === "popup") && s.launcher?.position === "left" ? ' position="left"' : "";
  return `<x-chatflow::form :id="${t.id}" mode="${o}"${a} />`;
}
function fs(t, s) {
  return !t.id || t.version < 1 || !t.slug ? null : `${(s.siteUrl ?? location.origin).replace(/\/+$/, "")}/${(s.fullpageBase ?? "chat").replace(/^\/+|\/+$/g, "")}/${encodeURIComponent(t.slug)}/`;
}
function hs(t, s, o) {
  const a = new URL(t);
  if (!["https:", "http:"].includes(a.protocol) || a.username || a.password) throw new TypeError("Invalid share URL");
  for (const i of o.steps) {
    const r = s[i.key];
    !["hidden", "calculated", "file_upload", "consent", "statement", "summary", "media"].includes(i.type) && r && r.length <= 2e3 && a.searchParams.set(`cff_prefill[${i.key}]`, r);
  }
  return a.href;
}
const gs = ["hidden", "calculated", "file_upload", "consent", "statement", "summary", "media", "address"];
function ps({ form: t, config: s }) {
  const o = fs(t, s), [a, i] = M.useState({}), [r, c] = M.useState(""), d = M.useMemo(() => o ? hs(o, a, t.schema) : "", [o, a, t.schema]);
  M.useEffect(() => {
    let g = !0;
    return c(""), d && ds.toDataURL(d, { width: 240, margin: 2, errorCorrectionLevel: "M" }).then((p) => g && c(p)).catch(() => {
    }), () => {
      g = !1;
    };
  }, [d]);
  const u = async (g, p) => {
    try {
      await navigator.clipboard.writeText(g), l.toast.success(p);
    } catch {
      l.toast.error(n("Could not copy. Select the text and copy it instead."));
    }
  }, f = us(t);
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    /* @__PURE__ */ e.jsxs(l.Card, { children: [
      /* @__PURE__ */ e.jsxs(l.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(l.CardTitle, { children: n("Link") }),
        /* @__PURE__ */ e.jsx(l.CardDescription, { children: o ? n("The form on its own page.") : n("Publish the form to get its link and QR code.") })
      ] }),
      o && /* @__PURE__ */ e.jsxs(l.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-2", children: [
          /* @__PURE__ */ e.jsx(l.Input, { readOnly: !0, value: d, "aria-label": n("Form link"), onFocus: (g) => g.target.select() }),
          /* @__PURE__ */ e.jsxs(l.Button, { variant: "outline", onClick: () => {
            u(d, n("Link copied."));
          }, children: [
            /* @__PURE__ */ e.jsx(et, {}),
            " ",
            n("Copy")
          ] }),
          /* @__PURE__ */ e.jsx(l.Button, { variant: "outline", asChild: !0, children: /* @__PURE__ */ e.jsxs("a", { href: d, target: "_blank", rel: "noopener noreferrer", children: [
            /* @__PURE__ */ e.jsx(rn, {}),
            " ",
            n("Open")
          ] }) })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-wrap cf:items-start cf:gap-6", children: [
          r && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:items-start cf:gap-2", children: [
            /* @__PURE__ */ e.jsx("img", { src: r, width: 160, height: 160, alt: n("QR code for the form link"), className: "cf:rounded-md cf:border cf:bg-white" }),
            /* @__PURE__ */ e.jsx(l.Button, { variant: "outline", size: "sm", asChild: !0, children: /* @__PURE__ */ e.jsxs("a", { href: r, download: "chatflow-qr.png", children: [
              /* @__PURE__ */ e.jsx($n, {}),
              " ",
              n("Download QR code")
            ] }) })
          ] }),
          /* @__PURE__ */ e.jsxs("details", { className: "cf:min-w-64 cf:flex-1 cf:text-sm", children: [
            /* @__PURE__ */ e.jsx("summary", { className: "cf:cursor-pointer cf:font-medium", children: n("Prefill answers in the link") }),
            /* @__PURE__ */ e.jsx("p", { className: "cf:my-2 cf:text-xs cf:text-muted-foreground", children: n("Visitors see these as suggested answers they can change. Links end up in browser history and logs: never put personal or secret data in them.") }),
            /* @__PURE__ */ e.jsx("div", { className: "cf:grid cf:gap-3 cf:sm:grid-cols-2", children: t.schema.steps.filter((g) => !gs.includes(g.type)).map((g) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(l.Label, { children: g.label || g.key }),
              /* @__PURE__ */ e.jsx(l.Input, { value: a[g.key] ?? "", onChange: (p) => i({ ...a, [g.key]: p.target.value }) })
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
        /* @__PURE__ */ e.jsx(l.Input, { readOnly: !0, value: f, className: "cf:font-mono cf:text-xs", "aria-label": n("Embed code"), onFocus: (g) => g.target.select() }),
        /* @__PURE__ */ e.jsxs(l.Button, { variant: "outline", onClick: () => {
          u(f, n("Embed code copied."));
        }, children: [
          /* @__PURE__ */ e.jsx(et, {}),
          " ",
          n("Copy")
        ] })
      ] })
    ] })
  ] });
}
const ue = {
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
}, ms = {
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
};
function bs({ form: t, locale: s, onChange: o }) {
  const [a, i] = M.useState(""), r = t.settings.language ?? "site", c = r === "id" || r === "site" && /^id(?:[-_]|$)/i.test(s) ? ms : ue, d = t.settings.phrases ?? {}, u = a.trim().toLowerCase(), f = Object.keys(ue).filter((p) => !u || [c[p], ue[p], d[p]].some((h) => h?.toLowerCase().includes(u))).sort((p, h) => +(h in d) - +(p in d)), g = (p, h) => {
    const b = { ...d };
    h.trim() ? b[p] = h : delete b[p], o({ ...t, settings: { ...t.settings, phrases: b } });
  };
  return /* @__PURE__ */ e.jsxs(l.Card, { children: [
    /* @__PURE__ */ e.jsxs(l.CardHeader, { children: [
      /* @__PURE__ */ e.jsx(l.CardTitle, { children: n("Chat texts") }),
      /* @__PURE__ */ e.jsx(l.CardDescription, { children: L(n("%d changed. Empty fields use the built-in text, shown in grey."), Object.keys(d).length) })
    ] }),
    /* @__PURE__ */ e.jsxs(l.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
      /* @__PURE__ */ e.jsx(l.Input, { "aria-label": n("Search texts"), placeholder: n("Search texts…"), value: a, onChange: (p) => i(p.target.value), className: "cf:max-w-sm" }),
      /* @__PURE__ */ e.jsx("div", { className: "cf:grid cf:gap-3 cf:sm:grid-cols-2", children: f.map((p) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
        /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-phrase-${p}`, className: "cf:font-normal cf:text-muted-foreground", children: ue[p] }),
        /* @__PURE__ */ e.jsx(l.Input, { id: `cf-phrase-${p}`, value: d[p] ?? "", placeholder: c[p], onChange: (h) => g(p, h.target.value) })
      ] }, p)) }),
      Object.keys(d).length > 0 && /* @__PURE__ */ e.jsx(l.Button, { variant: "outline", size: "sm", className: "cf:self-start", onClick: () => o({ ...t, settings: { ...t.settings, phrases: {} } }), children: n("Reset all texts") })
    ] })
  ] });
}
const xs = 3e3, vs = 6e4;
function ys(t, s) {
  const o = M.useMemo(() => new Bn(t, s), [t, s]), a = M.useSyncExternalStore(o.subscribe, o.snapshot), [i, r] = M.useState(""), [c, d] = M.useState(null), u = o.dirty();
  M.useEffect(() => {
    let h = !0;
    const b = () => t.request(`admin/forms/${s.id}/lock`, "POST", {}).then(() => h && r("")).catch((y) => h && r(te(y)));
    b();
    const x = window.setInterval(() => {
      b();
    }, vs);
    return () => {
      h = !1, window.clearInterval(x);
    };
  }, [t, s.id]);
  const f = M.useCallback(() => {
    !i && !o.state.conflict && !o.state.saving && o.save().catch(() => {
    });
  }, [o, i]);
  M.useEffect(() => {
    const h = window.setInterval(() => {
      const b = o.state;
      !i && !b.conflict && !b.error && !b.saving && o.dirty() && o.save().catch(() => {
      });
    }, xs);
    return () => window.clearInterval(h);
  }, [o, i]);
  const g = M.useRef(!1);
  M.useEffect(() => {
    g.current && !a.saving && !a.error && d(/* @__PURE__ */ new Date()), g.current = a.saving;
  }, [a.saving, a.error]), l.useUnsavedChanges(u, f);
  const p = M.useCallback((h) => o.edit(h), [o]);
  return { controller: o, state: a, form: a.form, dirty: u, savedAt: c, lockError: i, edit: p, saveNow: f };
}
const Zt = 500;
function As({ formId: t, title: s, config: o }) {
  const a = jn(o), [i, r] = M.useState(null), [c, d] = M.useState("");
  return l.useBreadcrumbs([{ label: n("Forms"), href: se.forms() }, { label: i?.title ?? s }]), M.useEffect(() => {
    a.request(`admin/forms/${t}`).then(r).catch((u) => d(te(u)));
  }, [a, t]), i ? /* @__PURE__ */ e.jsx(ws, { api: a, initial: i }) : /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-6", children: [
    /* @__PURE__ */ e.jsx(tn.Head, { title: s }),
    /* @__PURE__ */ e.jsx(l.PageHeader, { title: s, back: { href: se.forms(), label: n("Forms") } }),
    /* @__PURE__ */ e.jsx("p", { className: c ? "cf:text-sm cf:text-destructive" : "cf:text-sm cf:text-muted-foreground", role: c ? "alert" : "status", children: c || n("Loading…") })
  ] });
}
function ws({ api: t, initial: s }) {
  const o = ys(t, s), { controller: a, state: i, form: r, dirty: c, edit: d } = o, u = r.schema;
  l.useBreadcrumbs([{ label: n("Forms"), href: se.forms() }, { label: r.title || s.title }]);
  const [f, g] = qn(), [p, h] = M.useState(u.steps[0]?.id ?? ""), [b, x] = M.useState(!1), [y, P] = M.useState("build"), [m, C] = M.useState(null), w = u.steps.find((j) => j.id === p);
  M.useEffect(() => {
    !w && u.steps[0] && h(u.steps[0].id);
  }, [w, u.steps]), M.useEffect(() => {
    if (!r.version) return;
    let j = !0;
    return t.request(`admin/forms/${r.id}/published`).then((R) => j && C(R)).catch(() => j && C(null)), () => {
      j = !1;
    };
  }, [t, r.id, r.version]);
  const v = M.useMemo(() => In(m, r), [m, r]), E = M.useMemo(() => Zn(r, t.config.siteUrl, t.config.features.turnstile, t.config.defaults?.spam?.captcha), [r, t.config]), k = r.version > 0 && m !== null && v.length > 0, S = (j) => d((R) => ({ ...R, schema: j })), N = (j) => S({ ...u, steps: u.steps.map((R) => R.id === j.id ? j : R) }), T = (j) => {
    const R = u.steps.findIndex((ve) => ve.id === p), D = R >= 0 ? [...u.steps.slice(0, R + 1), j, ...u.steps.slice(R + 1)] : [...u.steps, j];
    S({ ...u, steps: D }), h(j.id);
  }, A = (j) => T(Pn(j, u.steps, a.reservedKeys())), B = async (j) => {
    u.steps.length <= 1 || await f({
      title: L(n("Delete “%s”?"), j.label || j.key),
      description: n("Rules that use it are removed, and notifications that depend on it are switched off. You can undo this."),
      confirmLabel: n("Delete field"),
      destructive: !0
    }) && d((R) => Rn(R, j.id));
  }, _ = async () => {
    try {
      await a.publish(), x(!1), l.toast.success(n("Published. Visitors now get this version."));
    } catch (j) {
      l.toast.error(te(j));
    }
  }, I = i.saving ? n("Saving…") : i.error ? n("Not saved") : c ? n("Unsaved changes") : o.savedAt ? L(n("Saved %s"), o.savedAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })) : n("Saved");
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-6", children: [
    /* @__PURE__ */ e.jsx(tn.Head, { title: r.title }),
    g,
    /* @__PURE__ */ e.jsxs(
      l.PageHeader,
      {
        title: r.title || n("Untitled form"),
        back: { href: se.forms(), label: n("Forms") },
        menu: [
          ...r.slug && r.version > 0 && t.config.fullpageBase ? [{ label: n("Open live form"), icon: /* @__PURE__ */ e.jsx(rn, {}), href: `${t.config.siteUrl ?? "/"}${t.config.fullpageBase}/${r.slug}/`, external: !0 }] : [],
          { label: n("Submissions"), href: se.submissions({ formId: r.id }) }
        ],
        actions: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsx(l.Button, { variant: "ghost", size: "icon", "aria-label": n("Undo"), disabled: !i.history.length || i.saving, onClick: () => a.undo(), children: /* @__PURE__ */ e.jsx(Vn, {}) }),
          /* @__PURE__ */ e.jsx(l.Button, { variant: "ghost", size: "icon", "aria-label": n("Redo"), disabled: !i.future.length || i.saving, onClick: () => a.redo(), children: /* @__PURE__ */ e.jsx(Un, {}) })
        ] }),
        primary: /* @__PURE__ */ e.jsx(l.Button, { onClick: () => x(!0), disabled: !!i.conflict || !!o.lockError, children: n("Publish") }),
        children: [
          /* @__PURE__ */ e.jsx(l.Badge, { variant: "outline", role: "status", children: I }),
          r.version > 0 ? /* @__PURE__ */ e.jsx(l.Badge, { children: L(n("Live · v%d"), r.version) }) : /* @__PURE__ */ e.jsx(l.Badge, { variant: "secondary", children: n("Not published") }),
          k && /* @__PURE__ */ e.jsx(l.Badge, { variant: "secondary", children: n("Unpublished changes") })
        ]
      }
    ),
    /* @__PURE__ */ e.jsx(ks, { draft: o }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:max-w-xl cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsx(l.Label, { htmlFor: "cf-form-title", children: n("Form name") }),
      /* @__PURE__ */ e.jsx(l.Input, { id: "cf-form-title", value: r.title, maxLength: 500, onChange: (j) => d((R) => ({ ...R, title: j.target.value })) })
    ] }),
    /* @__PURE__ */ e.jsxs(l.Tabs, { value: y, onValueChange: P, children: [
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
            /* @__PURE__ */ e.jsx("h2", { className: "cf:text-sm cf:font-medium", children: L(n("Conversation · %d fields"), u.steps.length) }),
            /* @__PURE__ */ e.jsx(js, { available: t.config.features.fieldTypes, disabled: u.steps.length >= Zt, onAdd: A })
          ] }),
          /* @__PURE__ */ e.jsx(
            l.SortableList,
            {
              items: u.steps,
              getId: (j) => j.id,
              getLabel: (j) => j.label || j.key,
              onReorder: (j) => S({ ...u, steps: j }),
              children: (j, { handle: R, index: D }) => /* @__PURE__ */ e.jsxs("div", { className: `cf:flex cf:items-center cf:gap-2 cf:rounded-md cf:border cf:bg-card cf:p-2 ${j.id === p ? "cf:border-primary cf:ring-1 cf:ring-primary" : ""}`, children: [
                /* @__PURE__ */ e.jsx(l.SortableHandle, { ...R, label: L(n("Move %s"), j.label || j.key) }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    "data-step-id": j.id,
                    "aria-pressed": j.id === p,
                    onClick: () => h(j.id),
                    className: "cf:flex cf:min-w-0 cf:flex-1 cf:flex-col cf:items-start cf:text-left",
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "cf:flex cf:w-full cf:items-center cf:gap-2", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "cf:text-xs cf:text-muted-foreground cf:tabular-nums", children: String(D + 1).padStart(2, "0") }),
                        /* @__PURE__ */ e.jsx("span", { className: "cf:truncate cf:font-medium", children: j.label || j.key })
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "cf:text-xs cf:text-muted-foreground", children: [
                        dt(j.type),
                        j.required ? ` · ${n("Required")}` : "",
                        j.hiddenByDefault ? ` · ${n("Hidden")}` : "",
                        j.showIf ? ` · ${n("Only if…")}` : ""
                      ] })
                    ]
                  }
                )
              ] })
            }
          )
        ] }),
        w ? /* @__PURE__ */ e.jsx(
          Sa,
          {
            step: w,
            schema: u,
            reservedValues: a.reservedOptionValues(w.id),
            onChange: N,
            onRenameKey: (j) => d((R) => Mn(R, w.id, j)),
            onRenameOption: (j, R) => d((D) => _n(D, w.id, j, R)),
            actions: /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-1", children: [
              /* @__PURE__ */ e.jsx(
                l.Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "cf:size-8",
                  "aria-label": n("Duplicate field"),
                  disabled: u.steps.length >= Zt,
                  onClick: () => T(An(w, u.steps, a.reservedKeys())),
                  children: /* @__PURE__ */ e.jsx(et, {})
                }
              ),
              /* @__PURE__ */ e.jsx(
                l.Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "cf:size-8 cf:text-destructive",
                  "aria-label": n("Delete field"),
                  disabled: u.steps.length <= 1,
                  onClick: () => {
                    B(w);
                  },
                  children: /* @__PURE__ */ e.jsx(V, {})
                }
              )
            ] })
          },
          w.id
        ) : /* @__PURE__ */ e.jsx(l.Card, { children: /* @__PURE__ */ e.jsx(l.CardContent, { className: "cf:text-muted-foreground", children: n("Add a field to start.") }) })
      ] }) }),
      /* @__PURE__ */ e.jsx(l.TabsContent, { value: "endings", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(ea, { form: r, siteUrl: t.config.siteUrl, onChange: (j) => d(() => j) }) }),
      /* @__PURE__ */ e.jsx(l.TabsContent, { value: "design", className: "cf:mt-4", children: /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-6 cf:xl:grid-cols-[minmax(0,1fr)_26rem]", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
          /* @__PURE__ */ e.jsx(qa, { form: r, onChange: (j) => d(() => j) }),
          /* @__PURE__ */ e.jsx(Ct, { form: r, group: "design", defaults: t.config.defaults, languages: t.config.languages, locale: t.config.locale, onChange: (j) => d(() => j) })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "cf:xl:sticky cf:xl:top-4 cf:xl:self-start", children: /* @__PURE__ */ e.jsx(jt, { form: r, config: t.config }) })
      ] }) }),
      /* @__PURE__ */ e.jsx(l.TabsContent, { value: "settings", className: "cf:mt-4", children: /* @__PURE__ */ e.jsxs(l.Tabs, { defaultValue: "general", children: [
        /* @__PURE__ */ e.jsxs(l.TabsList, { children: [
          /* @__PURE__ */ e.jsx(l.TabsTrigger, { value: "general", children: n("General") }),
          /* @__PURE__ */ e.jsx(l.TabsTrigger, { value: "privacy", children: n("Privacy") }),
          /* @__PURE__ */ e.jsx(l.TabsTrigger, { value: "spam", children: n("Spam") }),
          /* @__PURE__ */ e.jsx(l.TabsTrigger, { value: "wording", children: n("Texts") })
        ] }),
        ["general", "privacy", "spam"].map((j) => /* @__PURE__ */ e.jsx(l.TabsContent, { value: j, className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(Ct, { form: r, group: j, defaults: t.config.defaults, languages: t.config.languages, locale: t.config.locale, onChange: (R) => d(() => R) }) }, j)),
        /* @__PURE__ */ e.jsx(l.TabsContent, { value: "wording", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(bs, { form: r, locale: t.config.locale, onChange: (j) => d(() => j) }) })
      ] }) }),
      /* @__PURE__ */ e.jsx(l.TabsContent, { value: "emails", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(Ra, { api: t, form: r, onChange: (j) => d(() => j), save: () => a.save() }) }),
      /* @__PURE__ */ e.jsx(l.TabsContent, { value: "share", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(ps, { form: r, config: t.config }) }),
      /* @__PURE__ */ e.jsx(l.TabsContent, { value: "preview", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx("div", { className: "cf:mx-auto cf:w-full cf:max-w-3xl", children: /* @__PURE__ */ e.jsx(jt, { form: r, config: t.config, height: 680 }) }) }),
      /* @__PURE__ */ e.jsx(l.TabsContent, { value: "logic", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(Ma, { form: r, onChange: (j) => d(() => j), onOpenStep: (j) => {
        h(j), P("build");
      } }) })
    ] }),
    /* @__PURE__ */ e.jsx(l.Dialog, { open: b, onOpenChange: x, children: /* @__PURE__ */ e.jsxs(l.DialogContent, { children: [
      /* @__PURE__ */ e.jsxs(l.DialogHeader, { children: [
        /* @__PURE__ */ e.jsx(l.DialogTitle, { children: r.version > 0 ? n("Publish a new version?") : n("Publish this form?") }),
        /* @__PURE__ */ e.jsx(l.DialogDescription, { children: r.version > 0 ? n("Visitors who start the form from now on get the new version. Conversations in progress keep the one they started with.") : n("The form becomes available to visitors. Later edits stay in the draft until you publish again.") })
      ] }),
      r.version > 0 && (v.length ? /* @__PURE__ */ e.jsx("ul", { className: "cf:list-disc cf:pl-5 cf:text-sm", children: v.map((j) => /* @__PURE__ */ e.jsx("li", { children: j }, j)) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: n("Nothing changed since the live version.") })),
      E.length > 0 && /* @__PURE__ */ e.jsxs("div", { role: "status", className: "cf:rounded-md cf:border cf:border-amber-500/50 cf:bg-amber-500/5 cf:p-3 cf:text-sm", children: [
        /* @__PURE__ */ e.jsx("p", { className: "cf:font-medium", children: n("Check before you publish") }),
        /* @__PURE__ */ e.jsx("ul", { className: "cf:mt-1 cf:list-disc cf:pl-5", children: E.map((j) => /* @__PURE__ */ e.jsx("li", { children: j.text }, j.text)) })
      ] }),
      /* @__PURE__ */ e.jsxs(l.DialogFooter, { children: [
        /* @__PURE__ */ e.jsx(l.Button, { variant: "outline", onClick: () => x(!1), children: n("Cancel") }),
        /* @__PURE__ */ e.jsx(l.Button, { onClick: () => {
          _();
        }, disabled: i.saving, children: i.saving ? n("Publishing…") : r.version > 0 ? n("Publish new version") : n("Publish") })
      ] })
    ] }) })
  ] });
}
function js({ available: t, disabled: s, onAdd: o }) {
  return /* @__PURE__ */ e.jsxs(l.DropdownMenu, { children: [
    /* @__PURE__ */ e.jsx(l.DropdownMenuTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsxs(l.Button, { size: "sm", disabled: s, children: [
      /* @__PURE__ */ e.jsx(q, {}),
      " ",
      n("Add field")
    ] }) }),
    /* @__PURE__ */ e.jsx(l.DropdownMenuContent, { align: "end", className: "cf:max-h-96 cf:overflow-y-auto", children: va(t).map((a, i) => /* @__PURE__ */ e.jsxs("div", { children: [
      i > 0 && /* @__PURE__ */ e.jsx(l.DropdownMenuSeparator, {}),
      /* @__PURE__ */ e.jsx(l.DropdownMenuLabel, { children: a.label }),
      a.types.map((r) => /* @__PURE__ */ e.jsx(l.DropdownMenuItem, { onSelect: () => o(r), children: dt(r) }, r))
    ] }, a.label)) })
  ] });
}
function ks({ draft: t }) {
  const { controller: s, state: o } = t;
  return o.conflict ? /* @__PURE__ */ e.jsxs(
    Xe,
    {
      tone: "error",
      title: n("Someone else saved this form"),
      text: n("Your edits are kept here but not saved. Load their version (your edits are lost), or keep yours and save over it."),
      children: [
        /* @__PURE__ */ e.jsx(l.Button, { variant: "outline", size: "sm", onClick: () => {
          s.reload();
        }, children: n("Load their version") }),
        /* @__PURE__ */ e.jsx(l.Button, { size: "sm", onClick: () => {
          s.rebaseLocal().then(() => t.saveNow());
        }, children: n("Keep mine") })
      ]
    }
  ) : t.lockError ? /* @__PURE__ */ e.jsx(Xe, { tone: "warning", title: n("Another admin is editing this form"), text: t.lockError }) : o.error ? /* @__PURE__ */ e.jsxs(Xe, { tone: "error", title: n("The draft was not saved"), text: o.error, children: [
    /* @__PURE__ */ e.jsx(l.Button, { variant: "outline", size: "sm", onClick: () => t.saveNow(), children: n("Try again") }),
    o.issues.length > 0 && /* @__PURE__ */ e.jsx("ul", { className: "cf:mt-2 cf:w-full cf:list-disc cf:pl-5 cf:text-sm", children: o.issues.slice(0, 10).map((a, i) => /* @__PURE__ */ e.jsx("li", { children: a.message }, i)) })
  ] }) : null;
}
function Xe({ tone: t, title: s, text: o, children: a }) {
  return /* @__PURE__ */ e.jsxs("div", { role: "alert", className: `cf:flex cf:flex-wrap cf:items-center cf:gap-3 cf:rounded-lg cf:border cf:p-4 ${t === "error" ? "cf:border-destructive/50 cf:bg-destructive/5" : "cf:border-amber-500/50 cf:bg-amber-500/5"}`, children: [
    /* @__PURE__ */ e.jsxs("div", { className: "cf:min-w-0 cf:flex-1", children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:font-medium", children: s }),
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: o })
    ] }),
    a
  ] });
}
export {
  As as default
};
