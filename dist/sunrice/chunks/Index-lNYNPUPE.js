import { c as fe, i as Mn, _ as n, s as P, f as fn, b as A, j as e, u as c, e as Be, A as hn, r as vt, a as Pn, d as be } from "./urls-B4TbCOFW.js";
import { e as H, r as Ln, u as dt, n as gn, c as Rn, w as Dn, a as Fn, m as Nt, d as Tt, f as qn, g as Un, D as On, p as Vn, h as zn, i as Hn, j as Kn, k as Wn, l as Yn } from "./model-Bcw3GQqv.js";
import { i as mn, n as ge, r as Et, C as ut } from "./value-BBH5ZtQO.js";
import { T as J } from "./trash-BkBxTofk.js";
import { P as z, R as Jn } from "./rotate-ccw-BOuYAOPH.js";
import { C as Gn, D as Qn } from "./download-DJZqlfM8.js";
import { u as Xn } from "./useConfirm-kV3WYPuk.js";
const pn = {
  name: "circle-alert",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
  ],
  aliases: ["alert-circle"]
};
pn.node;
const Zn = fe(pn);
const bn = {
  name: "external-link",
  size: 24,
  node: [
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
    ["path", { d: "M10 14 21 3", key: "gplh6r" }],
    ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
  ]
};
bn.node;
const xn = fe(bn);
const yn = {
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
yn.node;
const ea = fe(yn);
const vn = {
  name: "redo-2",
  size: 24,
  node: [
    ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
    ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
  ]
};
vn.node;
const ta = fe(vn);
const jn = {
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
jn.node;
const na = fe(jn);
const wn = {
  name: "undo-2",
  size: 24,
  node: [
    ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
    ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
  ]
};
wn.node;
const aa = fe(wn), ft = 1e12;
function Re(t) {
  if (!Number.isFinite(t) || Math.abs(t) > ft) throw new Error("Invalid calculation.");
  return t;
}
function sa(t, r = {}, a = {}, s = !1) {
  if (!t.length || t.length > 512 || /[^\t\n\r\f\v -~]/.test(t)) throw new Error("Invalid calculation.");
  const i = t.match(/(?:answer|variable)\.[a-z][a-z0-9_]{0,63}|[0-9]+(?:\.[0-9]+)?|[()+*/-]|[^\t\n\r\f\v ]/g) ?? [];
  if (i.length > 128) throw new Error("Invalid calculation.");
  let l = 0;
  const d = (u = 0, o = 0) => {
    if (o > 16) throw new Error("Invalid calculation.");
    const h = i[l++];
    let g;
    if (h === "+" || h === "-") g = (h === "-" ? -1 : 1) * d(3, o + 1);
    else if (h === "(") {
      if (g = d(0, o + 1), i[l++] !== ")") throw new Error("Invalid calculation.");
    } else if (h && /^(answer|variable)\.[a-z][a-z0-9_]{0,63}$/.test(h)) {
      const [p, b] = h.split("."), x = (p === "answer" ? r : a)[b];
      if (x != null && typeof x != "number") throw new Error("Invalid calculation.");
      g = x ?? 0;
    } else if (h && /^[0-9]+(?:\.[0-9]+)?$/.test(h)) g = Number(h);
    else throw new Error("Invalid calculation.");
    for (Re(g); l < i.length; ) {
      const p = i[l], b = p === "+" || p === "-" ? 1 : p === "*" || p === "/" ? 2 : 0;
      if (!b || b < u) break;
      l++;
      const x = d(b + 1, o + 1);
      g = s ? 1 : Re(p === "+" ? g + x : p === "-" ? g - x : p === "*" ? g * x : g / x);
    }
    return Re(g);
  }, f = d();
  if (l !== i.length) throw new Error("Invalid calculation.");
  return Math.floor(f * 1e6 + 0.5) / 1e6 || 0;
}
function ia(t) {
  const r = [...t.matchAll(/(answer|variable)\.([a-z][a-z0-9_]{0,63})/g)].map((i) => ({ source: i[1], key: i[2] })), a = {}, s = {};
  for (const i of r) (i.source === "answer" ? a : s)[i.key] = 1;
  return sa(t, a, s, !0), r;
}
function ra(t, r) {
  const a = JSON.parse(JSON.stringify(t));
  delete a.experiments;
  for (const s of r.copy ?? []) {
    const i = a.steps.find((l) => l.id === s.stepId);
    if (!i) throw new Error("Invalid variant.");
    i.messages = [...s.messages];
  }
  if (r.stepOrder) {
    if (r.stepOrder.length !== a.steps.length || new Set(r.stepOrder).size !== a.steps.length) throw new Error("Invalid variant.");
    a.steps = r.stepOrder.map((s) => {
      const i = a.steps.find((l) => l.id === s);
      if (!i) throw new Error("Invalid variant.");
      return i;
    });
  }
  return a;
}
function la(t) {
  const r = [], a = new Map(t.steps.map((o, h) => [o.key, { step: o, index: h }])), s = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set([...t.steps.map((o) => o.id), ...t.endings.map((o) => o.id)]), l = new Map((t.variables ?? []).map((o) => [o.key, o.type])), d = (o, h) => r.push(mn(o, "invalid_power", h));
  for (const [o, h] of (t.flowPositions ?? []).entries())
    (!i.has(h.id) || s.has(h.id)) && d(`/flowPositions/${o}`, "Graph positions must reference unique existing nodes."), s.add(h.id);
  for (const [o, h] of (t.variables ?? []).entries()) typeof h.default == "number" && Math.abs(h.default) > ft && d(`/variables/${o}`, "Numeric variables are limited to +/- 1e12.");
  t.steps.forEach((o, h) => {
    for (const g of [...o.logic ?? [], ...(o.options ?? []).flatMap((p) => p.logic ?? [])]) g.then.action === "set_variable" && typeof g.then.value == "number" && Math.abs(g.then.value) > ft && d(`/steps/${h}/logic`, "Numeric variables are limited to +/- 1e12.");
    if (o.type === "calculated")
      try {
        for (const g of ia(o.settings?.expression ?? ""))
          if (g.source === "variable")
            l.get(g.key) !== "number" && d(`/steps/${h}/settings/expression`, "Calculations reference numeric variables only.");
          else {
            const p = a.get(g.key);
            (!p || p.index >= h || !["number", "rating", "scale", "nps", "slider", "calculated"].includes(p.step.type)) && d(`/steps/${h}/settings/expression`, "Calculations reference earlier numeric answers only.");
          }
      } catch {
        d(`/steps/${h}/settings/expression`, "Use bounded arithmetic with answer.key or variable.key.");
      }
  });
  const f = (o, h, g = 0) => {
    if (g > 16) {
      d(h, "Outcome conditions may nest at most 16 levels.");
      return;
    }
    if ("all" in o || "any" in o)
      for (const p of "all" in o ? o.all : o.any) f(p, h, g + 1);
    else ((o.source ?? "answer") === "answer" ? !a.has(o.field) : o.source === "variable" && !l.has(o.field)) && d(h, "Outcome references a missing answer or variable.");
  };
  (t.outcomes ?? []).forEach((o, h) => {
    t.endings.some((g) => g.id === o.endingId) || d(`/outcomes/${h}`, "Outcome references a missing ending."), f(o.if, `/outcomes/${h}/if`);
  });
  const u = /* @__PURE__ */ new Set();
  return (t.experiments ?? []).forEach((o, h) => {
    u.has(o.id) && d(`/experiments/${h}`, "Experiment IDs must be unique."), u.add(o.id);
    const g = /* @__PURE__ */ new Set();
    o.variants.forEach((p, b) => {
      const x = `/experiments/${h}/variants/${b}`;
      `${o.id}:${p.id}`.length > 64 && d(x, "Combined experiment and variant identifier must fit 64 ASCII characters."), g.has(p.id) && d(x, "Variant IDs must be unique."), g.add(p.id);
      const I = /* @__PURE__ */ new Set();
      for (const v of p.copy ?? [])
        (!t.steps.some((m) => m.id === v.stepId) || I.has(v.stepId)) && d(x, "Copy references must be unique existing steps."), I.add(v.stepId);
      if (p.stepOrder) {
        const v = /* @__PURE__ */ new Set(["hidden", "summary", "calculated"]), m = new Set(t.steps.flatMap((y) => [...y.logic ?? [], ...(y.options ?? []).flatMap((j) => j.logic ?? [])].filter((j) => j.then.action === "jump").map((j) => "to" in j.then ? j.then.to : "")));
        t.steps.forEach((y, j) => {
          if (y.logic?.length || y.showIf || y.options?.some((C) => C.logic?.length) || y.hiddenByDefault || v.has(y.type) || m.has(y.id)) {
            p.stepOrder[j] !== y.id && d(x, "Order variants must keep branching, hidden, summary and calculated steps fixed.");
            const C = new Set(t.steps.slice(0, j).map((S) => S.id));
            p.stepOrder.slice(0, j).some((S) => !C.has(S)) && d(x, "Order variants cannot cross a dependency boundary.");
          }
        });
        try {
          ra(t, p);
        } catch {
          d(x, "Step order must be an exact permutation of all steps.");
        }
      }
    });
  }), r;
}
const oa = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "campaign", "tracking", "cff_locale", "cff_theme"], ca = "Cookie sources are restricted to supported attribution/preference cookies.";
function da(t) {
  return oa.some((r) => r === t);
}
function kn(t) {
  const r = [], a = (m, y, j) => {
    r.push(mn(m, y, j));
  };
  if (!Array.isArray(t.steps) || !t.steps.length || t.steps.length > 500 || !Array.isArray(t.endings) || !t.endings.length)
    return a("", "invalid_schema", "The schema needs 1–500 steps and an ending."), r;
  const s = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), d = new Map((t.variables ?? []).map((m) => [m.key, m.type])), f = /* @__PURE__ */ new Set();
  (t.variables ?? []).forEach((m, y) => {
    f.has(m.key) && a(`/variables/${y}/key`, "duplicate_key", "Variable keys must be unique."), f.add(m.key), (m.type === "number" ? !ge(m.default) : typeof m.default !== m.type) && a(`/variables/${y}/default`, "invalid_variable", "The variable default has an invalid type.");
  });
  const u = new Set(t.endings.map((m) => m.id)), o = (m, y) => {
    s.has(m) && a(y, "duplicate_id", "IDs must be globally unique."), s.add(m);
  };
  t.steps.forEach((m, y) => {
    m.type === "hidden" && m.settings?.source === "cookie" && !da(m.settings.sourceKey ?? m.key) && a(`/steps/${y}/settings/sourceKey`, "restricted_cookie", ca), i.has(m.key) && a(`/steps/${y}/key`, "duplicate_key", "Field keys must be unique."), i.set(m.key, y), l.set(m.id, y), o(m.id, `/steps/${y}/id`);
    const j = /* @__PURE__ */ new Set();
    (m.options ?? []).forEach((C, S) => {
      o(C.id, `/steps/${y}/options/${S}/id`), j.has(C.value) && a(`/steps/${y}/options/${S}/value`, "duplicate_value", "Option values must be unique."), j.add(C.value);
    });
  }), t.endings.forEach((m, y) => {
    o(m.id, `/endings/${y}/id`), (m.buttons ?? []).forEach((j, C) => o(j.id, `/endings/${y}/buttons/${C}/id`));
  }), (t.groups ?? []).forEach((m, y) => {
    o(m.id, `/groups/${y}/id`), m.stepIds.forEach((j, C) => {
      l.has(j) || a(`/groups/${y}/stepIds/${C}`, "missing_reference", "The referenced step does not exist.");
    });
  });
  const h = (m, y, j, C = 0) => {
    if (C > 64) {
      a(y, "condition_depth", "Conditions may nest at most 64 levels.");
      return;
    }
    if ("all" in m || "any" in m) {
      const E = "all" in m ? "all" : "any";
      ("all" in m ? m.all : m.any).forEach((T, k) => h(T, `${y}/${E}/${k}`, j, C + 1));
      return;
    }
    const S = m.source ?? "answer";
    S === "answer" ? i.has(m.field) ? i.get(m.field) > j && a(y + "/field", "later_reference", "This condition references a later answer.") : a(y + "/field", "missing_reference", "The referenced answer does not exist.") : S === "variable" && !d.has(m.field) && a(y + "/field", "missing_reference", "The referenced variable does not exist."), m.op === "matches" && !Et(m.value) && a(y + "/value", "invalid_pattern", "The validation pattern is not supported.");
  }, g = (m, y) => {
    if (m.action === "set_variable") {
      const j = d.get(m.key);
      j ? (m.value !== null && typeof m.value !== j || m.operation !== "set" && (j !== "number" || typeof m.value != "number")) && a(y, "invalid_variable", "The variable action has an invalid type.") : a(y + "/key", "missing_reference", "The referenced variable does not exist.");
    } else (m.action === "end" ? u : l).has(m.to) || a(y + "/to", "missing_reference", "The navigation or visibility target does not exist.");
  }, p = /* @__PURE__ */ new Map(), b = t.steps.flatMap((m) => [...m.logic ?? [], ...(m.options ?? []).flatMap((y) => y.logic ?? [])]), x = /* @__PURE__ */ new Set([...t.steps.filter((m) => m.hiddenByDefault || m.showIf).map((m) => m.id), ...b.filter((m) => m.then.action === "hide").map((m) => m.then.to)]);
  t.steps.forEach((m, y) => {
    const j = `/steps/${y}`;
    Mn(m.type) || a(j + "/type", "unsupported_type", "This field type is not supported."), m.validation?.pattern !== void 0 && !Et(m.validation.pattern) && a(j + "/validation/pattern", "invalid_pattern", "The validation pattern is not supported."), m.validation?.mxCheck && a(j + "/validation/mxCheck", "unsupported_validation", "MX checking is not enabled."), ["single_choice", "multi_choice"].includes(m.type) && !m.options?.length && a(j + "/options", "missing_options", "Choice fields need at least one option."), m.showIf && h(m.showIf, j + "/showIf", y - 1), [...m.logic ?? [], ...(m.options ?? []).flatMap((N) => N.logic ?? [])].forEach((N) => {
      if (N.then.action === "jump") {
        const T = p.get(m.id) ?? /* @__PURE__ */ new Set();
        T.add(N.then.to), p.set(m.id, T);
      }
    });
    const S = (N, T) => {
      N.length > 100 && a(T, "invalid_schema", "A field may have at most 100 rules."), N.forEach((k, _) => {
        h(k.if, `${T}/${_}/if`, y), g(k.then, `${T}/${_}/then`);
      });
    };
    S(m.logic ?? [], j + "/logic"), (m.options ?? []).forEach((N, T) => S(N.logic ?? [], `${j}/options/${T}/logic`)), m.options && m.options.length > 200 && a(j + "/options", "invalid_schema", "A field may have at most 200 options.");
    const E = m.validation ?? {};
    if (["rating", "scale", "nps"].includes(m.type) && (E.min !== void 0 || E.max !== void 0 || E.step !== void 0) && a(j + "/validation", "unsupported_validation", "Score fields use a fixed numeric range."), m.type === "slider") {
      const N = E.min ?? 0, T = E.max ?? 100, k = E.step ?? 1;
      (!ge(N) || !ge(T) || !ge(k) || Math.abs(Number(N)) > 1e4 || Math.abs(Number(T)) > 1e4 || Number(N) >= Number(T) || Number(k) <= 0 || Number(k) > Number(T) - Number(N)) && a(j + "/validation", "invalid_range", "Slider bounds and increment must form a valid finite range.");
    }
    for (const [N, T] of [[E.minLength, E.maxLength], [E.minSelections, E.maxSelections], [E.min, E.max]])
      N !== void 0 && T !== void 0 && typeof N == typeof T && N > T && a(j + "/validation", "invalid_range", "Minimum must not exceed maximum.");
    if (E.step !== void 0 && (!ge(E.step) || E.step <= 0) && a(j + "/validation/step", "invalid_range", "The numeric increment must be positive."), m.type !== "single_choice" && m.options?.some((N) => N.isOther) && a(j + "/options", "unsupported_other", "Other free text is only supported for single-choice fields."), t.steps[y + 1] && (x.has(m.id) || !m.logic?.some((N) => ["jump", "end"].includes(N.then.action) && "all" in N.if && !N.if.all.length))) {
      const N = p.get(m.id) ?? /* @__PURE__ */ new Set();
      N.add(t.steps[y + 1].id), p.set(m.id, N);
    }
  }), t.steps.forEach((m, y) => {
    if (r.some((S) => S.code === "duplicate_id")) return;
    const j = [...p.get(m.id) ?? []], C = /* @__PURE__ */ new Set();
    for (; j.length; ) {
      const S = j.shift();
      if (S === m.id) {
        a(`/steps/${y}/logic`, "potential_loop", "Navigation rules may revisit this step.");
        break;
      }
      C.has(S) || (C.add(S), j.push(...p.get(S) ?? []));
    }
  });
  const I = /* @__PURE__ */ new Set(), v = [0];
  for (; v.length; ) {
    const m = v.shift();
    if (I.has(m) || !t.steps[m]) continue;
    I.add(m);
    const y = t.steps[m];
    let j = !0;
    for (const C of y.logic ?? []) {
      if (C.then.action === "jump") {
        const S = l.get(C.then.to);
        S !== void 0 && v.push(S);
      }
      if ((C.then.action === "jump" || C.then.action === "end") && "all" in C.if && !C.if.all.length) {
        j = !1;
        break;
      }
    }
    for (const C of y.options ?? []) for (const S of C.logic ?? []) if (S.then.action === "jump") {
      const E = l.get(S.then.to);
      E !== void 0 && v.push(E);
    }
    (j || x.has(y.id)) && v.push(m + 1);
  }
  return t.steps.forEach((m, y) => {
    I.has(y) || a(`/steps/${y}`, "unreachable_step", "No possible navigation path reaches this step.");
  }), [...r, ...la(t)];
}
function ht(t, r = "", a = []) {
  if (/[\x00-\x1f\x7f\\]|%(?:0[ad]|5c)/i.test(t)) return n("The address has a line break or a backslash in it.");
  if (!t || /^\/(?!\/)/.test(t)) return "";
  const s = /^https?:\/\/([^/?#]*)/i.exec(t)?.[1];
  if (s === "") return n("This is not a complete web address.");
  if (s === void 0) return n("Start the address with https://");
  if (s.includes("@")) return n("The address must not contain a user name or password.");
  if (/[{}]/.test(s)) return a.length ? "" : n("Type the website’s address in full: an answer can only fill in what comes after it.");
  let i;
  try {
    i = new URL(t.replace(/\{\{[^{}]*\}\}/g, "x"));
  } catch {
    return n("This is not a complete web address.");
  }
  return i.protocol === "http:" && !r.startsWith(`${i.origin}/`) ? n("Use an https:// address: visitors are not sent to an insecure one.") : "";
}
const It = ["all_answers", "meta_table", "form_title", "submission_id", "site_name", "date"];
function jt(t, r, a = []) {
  const s = /* @__PURE__ */ new Set([...r.steps.filter((l) => !fn(l.type)).map((l) => l.key), ...a]), i = t.flatMap((l) => [...(l ?? "").matchAll(/\{\{\s*([^{}]*?)\s*\}\}/g)].map((d) => d[1]));
  return [...new Set(i.filter((l) => {
    const d = l.split("|")[0].trim();
    return !/^meta:[a-z][a-z0-9_]*$/.test(d) && !s.has(d.replace(/^answer:/, ""));
  }))].map((l) => `{{${l}}}`);
}
function Te(t, r) {
  if (!t) return !1;
  if ("all" in t) return t.all.some((i) => Te(i, r));
  if ("any" in t) return t.any.some((i) => Te(i, r));
  if (t.op === "is_empty" || t.op === "is_not_empty") return !1;
  const { value: a } = t, s = (t.source ?? "answer") === "answer" ? r.steps.find((i) => i.key === t.field) : void 0;
  return (s?.type === "yes_no" || s?.type === "consent") && (t.op === "eq" || t.op === "neq") ? typeof a != "boolean" : t.op === "between" ? !Array.isArray(a) || a.length < 2 || a.includes("") : a == null || a === "" || Array.isArray(a) && !a.length;
}
function ua(t) {
  const r = kn(t), a = (s, i) => s.id !== i && [...s.logic ?? [], ...(s.options ?? []).flatMap((l) => l.logic ?? [])].some((l) => l.then.action === "show" && l.then.to === i);
  return t.steps.flatMap((s, i) => {
    const l = s.label || s.key, d = [], f = (o, h) => r.some((g) => g.code === o && g.path?.startsWith(h));
    (r.some((o) => o.code === "unreachable_step" && o.path === `/steps/${i}`) || s.hiddenByDefault && !t.steps.some((o) => a(o, s.id))) && d.push(P(n("“%s” is never asked: no path leads to it."), l)), (f("later_reference", `/steps/${i}/showIf`) || f("missing_reference", `/steps/${i}/showIf`)) && d.push(P(n("“%s” is shown only if an answer matches, but that answer is not given before it."), l)), [s.showIf, ...(s.logic ?? []).map((o) => o.if), ...(s.options ?? []).flatMap((o) => (o.logic ?? []).map((h) => h.if))].some((o) => Te(o, t)) && d.push(P(n("“%s” has a condition without a value to compare with."), l));
    const u = jt([...s.messages, s.helpText], t);
    return u.length && d.push(wt(l, u)), d;
  });
}
const wt = (t, r) => P(n("“%1$s” uses %2$s, but no question has that key: it stays empty."), t, r.join(", "));
function fa({ schema: t, settings: r }) {
  const { admin: a = [], autoresponders: s = [] } = r.notifications ?? {}, i = [...a, ...s].filter((l) => l.enabled).flatMap((l) => {
    const d = a.includes(l), f = jt([l.subject, l.body], t, d ? [...It, "admin_link"] : It);
    return [
      ...f.length ? [wt(l.subject, f)] : [],
      ...Te(l.conditions, t) ? [P(n("“%s” has a condition without a value to compare with."), l.subject)] : []
    ];
  });
  return a.some((l) => l.enabled && l.to?.length) || i.push(n("No email goes to your team: new submissions only show in the inbox.")), i;
}
function ha(t, r = "", a = !0, s = "none") {
  const i = ua(t.schema).map((o) => ({ text: o }));
  (t.settings.spam?.captcha ?? s) === "turnstile" && !a && i.push({ text: n("Cloudflare Turnstile is on for this form but does nothing yet: add the site’s keys in Settings → ChatFlow.") });
  const { showOn: l, pages: d, elsewhere: f } = t.settings.display?.launcher ?? {};
  l === "only" && !d?.length && i.push({ text: n("Show on is set to “Only these pages”, but the list is empty. Add a page address first, or choose “All pages”.") }), (l ?? "all") !== "all" && f?.show === "button" && !(f.label?.trim() && f.url) && i.push({ text: n("The button for other pages needs a label and a link before you can publish.") });
  const u = t.settings.completion?.allowedRedirectHosts ?? [];
  return t.schema.endings.forEach((o, h) => {
    const g = o.type === "redirect" ? ht(o.url ?? "", r, u) : "";
    g && i.push({ text: P(n("%1$s: visitors will not be redirected. %2$s"), H(o, h), g) });
    for (const b of o.buttons ?? []) {
      const x = b.action === "link" ? ht(b.url ?? "", r, u) : "";
      x && i.push({ text: P(n("%1$s: the button “%2$s” will not show. %3$s"), H(o, h), b.label, x) });
    }
    const p = jt([...o.messages ?? [], o.url, ...(o.buttons ?? []).flatMap((b) => [b.label, b.url])], t.schema);
    p.length && i.push({ text: wt(H(o, h), p) });
  }), [...i, ...fa(t).map((o) => ({ text: o }))];
}
const Ae = A.createContext({ problems: [], readOnly: !1 });
function O({ children: t }) {
  return /* @__PURE__ */ e.jsx("fieldset", { disabled: A.useContext(Ae).readOnly, className: "cf:contents", children: t });
}
function ue(t, r = !1) {
  const a = A.useId(), s = A.useContext(Ae).problems.filter((i) => t && (i.path === t || !r && i.path.startsWith(`${t}.`)));
  return s.length ? {
    field: { "aria-invalid": !0, "aria-describedby": a },
    error: /* @__PURE__ */ e.jsx("p", { id: a, role: "alert", "data-problem": s.map((i) => i.path).join(" "), className: "cf:text-sm cf:text-destructive", children: [...new Set(s.map((i) => i.text))].join(" ") })
  } : { field: {}, error: null };
}
function D({ path: t, exact: r, children: a }) {
  const { field: s, error: i } = ue(t, r);
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    a?.(s),
    i
  ] });
}
function Q({ on: t }) {
  return A.useContext(Ae).problems.some(t) ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(Zn, { className: "cf:size-3.5 cf:shrink-0 cf:text-destructive", "aria-hidden": "true" }),
    /* @__PURE__ */ e.jsx("span", { className: "cf:sr-only", children: n("has a field to fix") })
  ] }) : null;
}
function ga(t) {
  const r = document.querySelector(`[data-problem~="${CSS.escape(t)}"]`);
  if (!r) return;
  for (let s = r.closest("details"); s; s = s.parentElement?.closest("details") ?? null) s.open = !0;
  const a = document.querySelector(`[aria-describedby~="${CSS.escape(r.id)}"]`) ?? r;
  a === r && (r.tabIndex = -1), a.focus({ preventScroll: !0 }), a.scrollIntoView({ block: "center" });
}
function ma({ form: t, siteUrl: r, onChange: a }) {
  const { schema: s } = t, i = t.settings.completion, l = i?.defaultEndingId ?? s.endings[0]?.id ?? "", d = (o) => a({
    ...t,
    schema: { ...s, endings: s.endings.map((h) => h.id === o.id ? o : h) }
  }), f = (o) => a({
    ...t,
    settings: { ...t.settings, completion: { ...i, defaultEndingId: l, ...o } }
  }), u = () => a({
    ...t,
    schema: { ...s, endings: [...s.endings, { id: dt("end"), type: "message", messages: [n("Thank you!")] }] }
  });
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    /* @__PURE__ */ e.jsxs(c.Card, { children: [
      /* @__PURE__ */ e.jsx(c.CardHeader, { children: /* @__PURE__ */ e.jsx(c.CardTitle, { children: n("Finishing") }) }),
      /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:grid cf:gap-4 cf:sm:grid-cols-2", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(c.Label, { htmlFor: "cf-default-ending", children: n("Default ending") }),
          /* @__PURE__ */ e.jsxs(c.Select, { value: l, onValueChange: (o) => f({ defaultEndingId: o }), children: [
            /* @__PURE__ */ e.jsx(D, { path: "settings.completion", children: (o) => /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: "cf-default-ending", ...o, children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }) }),
            /* @__PURE__ */ e.jsx(c.SelectContent, { children: s.endings.map((o, h) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o.id, children: H(o, h) }, o.id)) })
          ] }),
          /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("Used unless a rule chooses another ending.") })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(c.Label, { htmlFor: "cf-review", children: n("After the last question") }),
          /* @__PURE__ */ e.jsxs(c.Select, { value: i?.review ?? "off", onValueChange: (o) => f({ review: o }), children: [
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
    s.endings.map((o, h) => {
      const g = ht(o.url ?? "", r, i?.allowedRedirectHosts);
      return /* @__PURE__ */ e.jsxs(c.Card, { children: [
        /* @__PURE__ */ e.jsxs(c.CardHeader, { className: "cf:flex cf:flex-row cf:items-center cf:justify-between cf:gap-2", children: [
          /* @__PURE__ */ e.jsx(c.CardTitle, { className: "cf:truncate", children: H(o, h) }),
          /* @__PURE__ */ e.jsx(
            c.Button,
            {
              variant: "ghost",
              size: "icon",
              className: "cf:size-8",
              "aria-label": P(n("Remove “%s”"), H(o, h)),
              disabled: s.endings.length <= 1,
              onClick: () => a(Ln(t, o.id)),
              children: /* @__PURE__ */ e.jsx(J, {})
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
            /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-ending-type-${o.id}`, children: n("Ending type") }),
            /* @__PURE__ */ e.jsxs(c.Select, { value: o.type, onValueChange: (p) => d({ ...o, type: p }), children: [
              /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: `cf-ending-type-${o.id}`, children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
              /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
                /* @__PURE__ */ e.jsx(c.SelectItem, { value: "message", children: n("Show a thank-you message") }),
                /* @__PURE__ */ e.jsx(c.SelectItem, { value: "redirect", children: n("Go to a page or WhatsApp") })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
            /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-ending-messages-${o.id}`, children: n("Messages (one per line)") }),
            /* @__PURE__ */ e.jsx(D, { path: `schema.endings.${o.id}.messages`, children: (p) => /* @__PURE__ */ e.jsx(
              c.Textarea,
              {
                id: `cf-ending-messages-${o.id}`,
                ...p,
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
              /* @__PURE__ */ e.jsx(D, { path: `schema.endings.${o.id}.url`, children: (p) => /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                /* @__PURE__ */ e.jsx(
                  c.Input,
                  {
                    id: `cf-ending-url-${o.id}`,
                    type: "url",
                    value: o.url ?? "",
                    placeholder: "https://",
                    ...p,
                    "aria-describedby": [`cf-ending-url-help-${o.id}`, p["aria-describedby"]].filter(Boolean).join(" "),
                    onChange: (b) => d({ ...o, url: b.target.value })
                  }
                ),
                g && !p["aria-invalid"] && /* @__PURE__ */ e.jsx("p", { role: "status", className: "cf:text-sm cf:text-destructive", children: P(n("Visitors will not be redirected. %s"), g) }),
                /* @__PURE__ */ e.jsx("p", { id: `cf-ending-url-help-${o.id}`, className: "cf:text-xs cf:text-muted-foreground", children: n("The submission is saved before the visitor leaves. A wa.me link opens WhatsApp with a message the visitor still sends.") })
              ] }) })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-ending-append-${o.id}`, children: n("Add answers to the link") }),
              /* @__PURE__ */ e.jsx(c.Switch, { id: `cf-ending-append-${o.id}`, checked: !!o.appendQuery, onCheckedChange: (p) => d({ ...o, appendQuery: p }) })
            ] }),
            o.appendQuery && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-ending-keys-${o.id}`, children: n("Answers to add (field keys, comma separated)") }),
              /* @__PURE__ */ e.jsx(D, { path: `schema.endings.${o.id}.queryKeys`, children: (p) => /* @__PURE__ */ e.jsx(
                c.Input,
                {
                  id: `cf-ending-keys-${o.id}`,
                  ...p,
                  value: o.queryKeys?.join(", ") ?? "",
                  onChange: (b) => d({ ...o, queryKeys: b.target.value.split(",").map((x) => x.trim()).filter(Boolean).slice(0, 100) })
                }
              ) })
            ] })
          ] })
        ] })
      ] }, o.id);
    }),
    /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", className: "cf:self-start", disabled: s.endings.length >= 20, onClick: u, children: [
      /* @__PURE__ */ e.jsx(z, {}),
      " ",
      n("Add ending")
    ] })
  ] });
}
function _e({ label: t, value: r, validate: a, onCommit: s, help: i, path: l }) {
  const d = A.useId(), f = ue(l), [u, o] = A.useState(r), [h, g] = A.useState("");
  A.useEffect(() => {
    o(r), g("");
  }, [r]);
  const p = () => {
    if (u === r) return;
    const b = a(u);
    g(b), b || s(u);
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(c.Label, { htmlFor: d, children: t }),
    /* @__PURE__ */ e.jsx(
      c.Input,
      {
        id: d,
        value: u,
        "aria-invalid": h || f.error ? !0 : void 0,
        "aria-describedby": [`${d}-help`, f.field["aria-describedby"]].filter(Boolean).join(" "),
        onChange: (b) => o(b.target.value),
        onBlur: p,
        onKeyDown: (b) => {
          b.key === "Enter" && p(), b.key === "Escape" && (o(r), g(""));
        }
      }
    ),
    /* @__PURE__ */ e.jsx("p", { id: `${d}-help`, className: h ? "cf:text-xs cf:text-destructive" : "cf:text-xs cf:text-muted-foreground", children: h || i }),
    !h && f.error
  ] });
}
const pa = [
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
function gt(t) {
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
function Cn(t) {
  return { answer: n("Answer"), variable: n("Variable"), hidden: n("Hidden value"), url: n("URL parameter") }[t];
}
function Ce(t) {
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
const mt = (t) => t === "is_empty" || t === "is_not_empty", ie = (t) => t === "in" || t === "not_in", De = (t) => t === "between";
function de(t) {
  return "field" in t;
}
function Ee(t) {
  return t.steps.filter((r) => !fn(r.type));
}
const pt = (t) => t?.type === "yes_no" || t?.type === "consent";
function X(t, r) {
  const a = Ee(t), s = a.find((i) => i.id === r || i.key === r) ?? a[0] ?? t.steps[0];
  return { field: s?.key ?? "field", source: "answer", op: "eq", value: pt(s) ? !0 : "" };
}
function ba(t, r) {
  return { if: { all: [X(t, r)] }, then: gn(t, "jump", r) };
}
function Sn(t, r) {
  if (Array.isArray(t)) return t.map((s) => Sn(s, r)).join(", ");
  if (typeof t == "boolean") return t ? n("Yes") : n("No");
  const a = r?.options?.find((s) => s.value === t);
  return a ? a.label : t == null ? "" : String(t);
}
function Ie(t, r) {
  if ("all" in t || "any" in t) {
    const l = "all" in t ? t.all : t.any;
    return l.length ? l.map((f) => de(f) ? Ie(f, r) : `(${Ie(f, r)})`).join("all" in t ? ` ${n("and")} ` : ` ${n("or")} `) : n("always");
  }
  const a = t.source ?? "answer", s = a === "answer" ? r.steps.find((l) => l.key === t.field) : void 0, i = a === "answer" ? s?.label || t.field : `${Cn(a)} ${t.field}`;
  return mt(t.op) ? `${i} ${gt(t.op)}` : `${i} ${gt(t.op)} ${Sn(t.value, s)}`;
}
function xa(t, r) {
  if (t.action === "set_variable") {
    const s = t.operation === "add" ? "+" : t.operation === "subtract" ? "−" : "=";
    return `${Ce("set_variable")} ${t.key} ${s} ${String(t.value)}`;
  }
  if (t.action === "end") {
    const s = r.endings.findIndex((i) => i.id === t.to);
    return `${Ce("end")} ${s >= 0 ? P(n("ending %d"), s + 1) : t.to}`;
  }
  const a = r.steps.find((s) => s.id === t.to);
  return `${Ce(t.action)} ${a ? a.label || a.key : t.to}`;
}
const ya = 50;
function va({ at: t, schema: r, rules: a, onChange: s, after: i, actions: l = ["jump", "show", "hide", "require", "unrequire", "end", "set_variable"] }) {
  const d = (f, u) => s(a.map((o, h) => h === f ? u : o));
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3", children: [
    a.map((f, u) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3 cf:rounded-md cf:border cf:p-3", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
        /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("If") }),
        /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", className: "cf:size-8", "aria-label": P(n("Remove rule %d"), u + 1), onClick: () => s(a.filter((o, h) => h !== u)), children: /* @__PURE__ */ e.jsx(J, {}) })
      ] }),
      /* @__PURE__ */ e.jsx(xe, { at: `${t}.${u}.if`, schema: r, value: f.if, onChange: (o) => d(u, { ...f, if: o }) }),
      /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("Then") }),
      /* @__PURE__ */ e.jsx(wa, { at: `${t}.${u}.then`, schema: r, value: f.then, actions: l, after: i, onChange: (o) => d(u, { ...f, then: o }) })
    ] }, u)),
    /* @__PURE__ */ e.jsx(D, { path: t, exact: !0 }),
    /* @__PURE__ */ e.jsxs(
      c.Button,
      {
        variant: "outline",
        size: "sm",
        className: "cf:self-start",
        disabled: a.length >= ya || !r.steps.length,
        onClick: () => s([...a, ba(r, i)]),
        children: [
          /* @__PURE__ */ e.jsx(z, {}),
          " ",
          n("Add rule")
        ]
      }
    )
  ] });
}
function xe({ at: t, schema: r, value: a, onChange: s, near: i, depth: l = 0 }) {
  const d = de(a) ? { all: [a] } : a, f = "any" in d ? "any" : "all", u = "any" in d ? d.any : d.all, o = (h) => s(f === "any" ? { any: h } : { all: h });
  return /* @__PURE__ */ e.jsxs("div", { className: `cf:flex cf:flex-col cf:gap-2 ${l ? "cf:rounded-md cf:border-l-2 cf:pl-3" : ""}`, children: [
    u.length > 1 && /* @__PURE__ */ e.jsxs(c.Select, { value: f, onValueChange: (h) => s(h === "any" ? { any: u } : { all: u }), children: [
      /* @__PURE__ */ e.jsx(c.SelectTrigger, { className: "cf:w-48", "aria-label": n("Match"), children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
      /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
        /* @__PURE__ */ e.jsx(c.SelectItem, { value: "all", children: n("All of these are true") }),
        /* @__PURE__ */ e.jsx(c.SelectItem, { value: "any", children: n("Any of these is true") })
      ] })
    ] }),
    u.map((h, g) => {
      const p = de(a) ? t : `${t}.${f}.${g}`;
      return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-start cf:gap-2", children: [
        /* @__PURE__ */ e.jsx("div", { className: "cf:min-w-0 cf:flex-1", children: de(h) ? /* @__PURE__ */ e.jsx(ja, { at: p, schema: r, value: h, onChange: (b) => o(u.map((x, I) => I === g ? b : x)) }) : /* @__PURE__ */ e.jsx(xe, { at: p, schema: r, value: h, near: i, depth: l + 1, onChange: (b) => o(u.map((x, I) => I === g ? b : x)) }) }),
        /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", className: "cf:size-8 cf:shrink-0", "aria-label": P(n("Remove condition %d"), g + 1), onClick: () => o(u.filter((b, x) => x !== g)), children: /* @__PURE__ */ e.jsx(J, {}) })
      ] }, g);
    }),
    !de(a) && /* @__PURE__ */ e.jsx(D, { path: t, exact: !0 }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-2", children: [
      /* @__PURE__ */ e.jsxs(c.Button, { variant: "ghost", size: "sm", onClick: () => o([...u, X(r, i)]), children: [
        /* @__PURE__ */ e.jsx(z, {}),
        " ",
        n("Condition")
      ] }),
      l < 2 && /* @__PURE__ */ e.jsxs(c.Button, { variant: "ghost", size: "sm", onClick: () => o([...u, { any: [X(r, i)] }]), children: [
        /* @__PURE__ */ e.jsx(z, {}),
        " ",
        n("Group")
      ] })
    ] }),
    !u.length && /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("No conditions: the rule always applies.") })
  ] });
}
function ja({ at: t, schema: r, value: a, onChange: s }) {
  const i = a.source ?? "answer", l = i === "answer" ? r.steps.find((o) => o.key === a.field) : void 0, d = l?.options?.length ? l.options : null, f = ue(`${t}.field`), u = ue(`${t}.value`);
  return (
    // Sized by the inspector it stands in, not by the window: four columns only when there is room for them.
    /* @__PURE__ */ e.jsxs("div", { className: "cf:@container cf:flex cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-2 cf:@sm:grid-cols-2 cf:@2xl:grid-cols-[8rem_minmax(0,1fr)_10rem_minmax(0,1fr)]", children: [
        /* @__PURE__ */ e.jsxs(c.Select, { value: i, onValueChange: (o) => {
          const h = o, g = h === "answer" ? Ee(r)[0]?.key : h === "variable" ? r.variables?.[0]?.key : "";
          s({ ...a, source: h, field: g ?? "", value: "" });
        }, children: [
          /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Compare"), children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
          /* @__PURE__ */ e.jsx(c.SelectContent, { children: ["answer", "variable", "hidden", "url"].map((o) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o, children: Cn(o) }, o)) })
        ] }),
        i === "answer" || i === "variable" ? /* @__PURE__ */ e.jsxs(c.Select, { value: a.field, onValueChange: (o) => s({ ...a, field: o, value: ie(a.op) || De(a.op) ? [] : i === "answer" ? X(r, o).value : "" }), children: [
          /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": i === "answer" ? n("Question") : n("Variable"), ...f.field, children: /* @__PURE__ */ e.jsx(c.SelectValue, { placeholder: n("Choose…") }) }),
          /* @__PURE__ */ e.jsx(c.SelectContent, { children: i === "answer" ? r.steps.filter((o) => Ee(r).includes(o) || o.key === a.field).map((o) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o.key, children: o.label || o.key }, o.id)) : (r.variables ?? []).map((o) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o.key, children: o.key }, o.key)) })
        ] }) : /* @__PURE__ */ e.jsx(
          c.Input,
          {
            "aria-label": n("Name"),
            ...f.field,
            value: a.field,
            placeholder: i === "url" ? "utm_source" : "field_key",
            onChange: (o) => s({ ...a, field: o.target.value })
          }
        ),
        /* @__PURE__ */ e.jsxs(c.Select, { value: a.op, onValueChange: (o) => {
          const h = o;
          s({ ...a, op: h, value: mt(h) ? void 0 : ie(h) || De(h) ? [] : pt(l) ? !0 : "" });
        }, children: [
          /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Operator"), children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
          /* @__PURE__ */ e.jsx(c.SelectContent, { children: pa.map((o) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o, children: gt(o) }, o)) })
        ] }),
        !mt(a.op) && (De(a.op) ? /* @__PURE__ */ e.jsx("div", { className: "cf:grid cf:grid-cols-2 cf:gap-2", children: [0, 1].map((o) => /* @__PURE__ */ e.jsx(
          c.Input,
          {
            "aria-label": o ? n("To") : n("From"),
            ...u.field,
            value: String((Array.isArray(a.value) ? a.value : [])[o] ?? ""),
            onChange: (h) => {
              const g = [...Array.isArray(a.value) ? a.value : [], "", ""].slice(0, 2);
              g[o] = bt(h.target.value), s({ ...a, value: g });
            }
          },
          o
        )) }) : d && !ie(a.op) ? /* @__PURE__ */ e.jsxs(c.Select, { value: String(a.value ?? ""), onValueChange: (o) => s({ ...a, value: o }), children: [
          /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Value"), ...u.field, children: /* @__PURE__ */ e.jsx(c.SelectValue, { placeholder: n("Choose…") }) }),
          /* @__PURE__ */ e.jsx(c.SelectContent, { children: d.map((o) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o.value, children: o.label }, o.id)) })
        ] }) : pt(l) && !ie(a.op) ? /* @__PURE__ */ e.jsxs(c.Select, { value: typeof a.value == "boolean" ? String(a.value) : "", onValueChange: (o) => s({ ...a, value: o === "true" }), children: [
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
              value: ie(a.op) ? o.target.value.split(",").map((h) => h.trim()).filter(Boolean) : bt(o.target.value)
            })
          }
        ))
      ] }),
      f.error,
      u.error,
      /* @__PURE__ */ e.jsx(D, { path: t, exact: !0 })
    ] })
  );
}
function bt(t) {
  return t.trim() !== "" && Number.isFinite(Number(t)) && !/^0\d/.test(t.trim()) ? Number(t) : t;
}
function wa({ at: t, schema: r, value: a, actions: s, after: i, onChange: l }) {
  const d = (o) => {
    o === "set_variable" ? l({ action: o, key: r.variables?.[0]?.key ?? "", operation: "set", value: "" }) : o !== "end" && "to" in a && a.action !== "end" ? l({ action: o, to: a.to }) : l(gn(r, o, i));
  }, { field: f, error: u } = ue(t);
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-2 cf:sm:grid-cols-[10rem_minmax(0,1fr)]", children: [
      /* @__PURE__ */ e.jsxs(c.Select, { value: a.action, onValueChange: (o) => d(o), children: [
        /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Action"), children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
        /* @__PURE__ */ e.jsx(c.SelectContent, { children: s.map((o) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o, children: Ce(o) }, o)) })
      ] }),
      a.action === "set_variable" ? /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-3 cf:gap-2", children: [
        /* @__PURE__ */ e.jsxs(c.Select, { value: a.key, onValueChange: (o) => l({ ...a, key: o }), children: [
          /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Variable"), ...f, children: /* @__PURE__ */ e.jsx(c.SelectValue, { placeholder: n("Variable") }) }),
          /* @__PURE__ */ e.jsx(c.SelectContent, { children: (r.variables ?? []).map((o) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o.key, children: o.key }, o.key)) })
        ] }),
        /* @__PURE__ */ e.jsxs(c.Select, { value: a.operation, onValueChange: (o) => l({ ...a, operation: o }), children: [
          /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Operation"), children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
          /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
            /* @__PURE__ */ e.jsx(c.SelectItem, { value: "set", children: n("to") }),
            /* @__PURE__ */ e.jsx(c.SelectItem, { value: "add", children: n("plus") }),
            /* @__PURE__ */ e.jsx(c.SelectItem, { value: "subtract", children: n("minus") })
          ] })
        ] }),
        /* @__PURE__ */ e.jsx(c.Input, { "aria-label": n("Value"), value: String(a.value ?? ""), onChange: (o) => l({ ...a, value: bt(o.target.value) }) })
      ] }) : /* @__PURE__ */ e.jsxs(c.Select, { value: a.to, onValueChange: (o) => l({ ...a, to: o }), children: [
        /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Target"), ...f, children: /* @__PURE__ */ e.jsx(c.SelectValue, { placeholder: n("Choose…") }) }),
        /* @__PURE__ */ e.jsx(c.SelectContent, { children: a.action === "end" ? r.endings.map((o, h) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o.id, children: H(o, h) }, o.id)) : r.steps.map((o) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o.id, children: o.label || o.key }, o.id)) })
      ] })
    ] }),
    u
  ] });
}
const ka = () => [
  { value: "all", label: n("All pages") },
  { value: "only", label: n("Only these pages") },
  { value: "except", label: n("All pages except these") }
], Ca = () => n("/ is the homepage, /pricing is one page, /blog/* is /blog and everything under it. Each language has its own address: add both /pricing and /en/pricing."), Sa = () => [
  { value: "nothing", label: n("Nothing") },
  { value: "button", label: n("Custom button") }
], Na = () => [
  { value: "whatsapp", label: n("WhatsApp") },
  { value: "phone", label: n("Phone") },
  { value: "email", label: n("Email") },
  { value: "chat", label: n("Chat bubble") },
  { value: "none", label: n("No icon, show the label") }
], Ta = 80, Ea = () => n("With an icon, visitors see the label when they point at the button, and screen readers read it out."), Ia = () => n("For example https://wa.me/6281234567890, tel:+6281234567890, mailto:hello@example.com, or a page on this site such as /contact.");
function Ba(t) {
  return !t || /^(?:\/(?!\/)[^\\\s\x00-\x1f]*|https:\/\/[^/?#\s@\\]+(?:[/?#][^\s\\\x00-\x1f]*)?|mailto:[^\s\\\x00-\x1f]+|tel:[+0-9().\s-]{3,40})$/i.test(t) ? "" : n("This link can’t be used. Start it with https://, tel: or mailto:, or with / for a page on this site.");
}
const Bt = 100, Aa = 500;
function _a(t) {
  const r = t.trim(), a = r.replace(/^https?:\/\/[^/?#]+/i, ""), s = a.replace(/[?#].*$/s, "") || (a === r ? "" : "/");
  return s.length > Aa || !/^\/(?!\/)[^*\\\x00-\x1f]*$/.test(s.replace(/\/\*\/*$/, "/")) ? null : s.replace(/\/+$/, "") || "/";
}
function $a(t) {
  const r = /* @__PURE__ */ new Set();
  for (const a of t.split(`
`).filter((s) => s.trim())) {
    const s = _a(a);
    if (!s) return { pages: [], problem: P(n("“%s” is not a page address. Write it like /pricing or /blog/*, or paste the full link."), a.trim()) };
    r.add(s);
  }
  return r.size > Bt ? { pages: [], problem: P(n("The list can hold up to %d pages."), Bt) } : { pages: [...r], problem: "" };
}
function Ma(t) {
  const r = /^([+-])(\d{2}):(\d{2})$/.exec(t);
  return r ? (r[1] === "-" ? -1 : 1) * (Number(r[2]) * 60 + Number(r[3])) : null;
}
function xt(t, r) {
  const a = Ma(t);
  if (a !== null) return a;
  try {
    const s = Object.fromEntries(
      new Intl.DateTimeFormat("en-US", { timeZone: t, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }).formatToParts(new Date(r)).map((l) => [l.type, l.value])
    ), i = Date.UTC(Number(s.year), Number(s.month) - 1, Number(s.day), Number(s.hour), Number(s.minute), Number(s.second));
    return Math.round((i - Math.floor(r / 1e3) * 1e3) / 6e4);
  } catch {
    return 0;
  }
}
function Pa(t, r = "UTC") {
  const a = t ? Date.parse(t) : NaN;
  return Number.isNaN(a) ? "" : new Date(a + xt(r, a) * 6e4).toISOString().slice(0, 16);
}
function La(t, r = "UTC") {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(t)) return null;
  const a = Date.parse(`${t}:00Z`);
  if (Number.isNaN(a)) return null;
  let s = a - xt(r, a) * 6e4;
  return s = a - xt(r, s) * 6e4, new Date(s).toISOString().replace(".000Z", "Z");
}
function kt(t) {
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
function Ra(t) {
  const r = [
    { label: n("Basic"), types: ["statement", "short_text", "long_text", "email", "phone", "number", "date"] },
    { label: n("Choices"), types: ["single_choice", "multi_choice", "yes_no", "consent"] },
    { label: n("Ratings"), types: ["rating", "scale", "nps", "slider"] },
    { label: n("Advanced"), types: ["address", "media", "file_upload", "calculated", "hidden", "summary"] }
  ], a = new Set(r.flatMap((s) => s.types));
  return [
    ...r.map((s) => ({ ...s, types: s.types.filter((i) => t.includes(i)) })),
    { label: n("Other"), types: t.filter((s) => !a.has(s)) }
  ].filter((s) => s.types.length > 0);
}
function Nn(t) {
  return !["statement", "summary", "media", "hidden", "calculated"].includes(t);
}
const ve = ["short_text", "long_text", "email", "phone"];
function Da() {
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
    { path: "validation.minLength", label: n("Minimum length"), kind: "number", section: "validation", types: ve },
    { path: "validation.maxLength", label: n("Maximum length"), kind: "number", section: "validation", types: ve },
    {
      path: "validation.format",
      label: n("Format"),
      kind: "select",
      section: "validation",
      types: ve,
      fallback: "text",
      options: () => [{ value: "text", label: n("Any text") }, { value: "url", label: n("URL") }, { value: "email", label: n("Email address") }]
    },
    { path: "validation.pattern", label: n("Custom pattern (regular expression)"), kind: "text", section: "validation", types: ve },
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
function Se(t, r) {
  return Da().filter((a) => a.section === r && (a.types === "all" || (a.types === "input" ? Nn(t) : a.types.includes(t))));
}
function Ct(t, r) {
  return r.split(".").reduce((a, s) => a && typeof a == "object" ? a[s] : void 0, t);
}
function Fa(t, r, a) {
  const s = r.split("."), i = (l, d) => {
    const f = { ...l ?? {} }, u = s[d];
    if (d === s.length - 1)
      a === void 0 || a === "" ? delete f[u] : f[u] = a;
    else {
      const o = i(f[u], d + 1);
      o && Object.keys(o).length ? f[u] = o : delete f[u];
    }
    return f;
  };
  return i(t, 0);
}
const re = "__inherit";
function Ne({ target: t, setting: r, at: a, onChange: s }) {
  const i = A.useId(), l = a ? `${a}.${r.path}` : r.path, { field: d, error: f } = ue(l), u = Ct(t, r.path), o = u ?? r.fallback, h = (v) => s(Fa(t, r.path, v)), g = r.help?.(), p = r.inherited?.(), b = p === void 0 ? "" : typeof p == "boolean" ? p ? n("On") : n("Off") : String(p), x = P(n("Site default (%s)"), b || n("empty"));
  if (r.kind === "toggle" && r.inherited)
    return /* @__PURE__ */ e.jsx(At, { id: i, label: r.label, help: g, error: f, children: /* @__PURE__ */ e.jsxs(c.Select, { value: u === void 0 ? re : u ? "on" : "off", onValueChange: (v) => h(v === re ? void 0 : v === "on"), children: [
      /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: i, ...d, children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
      /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
        /* @__PURE__ */ e.jsx(c.SelectItem, { value: re, children: x }),
        /* @__PURE__ */ e.jsx(c.SelectItem, { value: "on", children: n("On") }),
        /* @__PURE__ */ e.jsx(c.SelectItem, { value: "off", children: n("Off") })
      ] })
    ] }) });
  if (r.kind === "toggle") {
    const v = r.invert ? o === !1 : !!o;
    return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-start cf:justify-between cf:gap-4", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1", children: [
        /* @__PURE__ */ e.jsx(c.Label, { htmlFor: i, children: r.label }),
        g && /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: g }),
        f
      ] }),
      /* @__PURE__ */ e.jsx(c.Switch, { id: i, ...d, checked: v, onCheckedChange: (m) => h(r.invert ? !m : m) })
    ] });
  }
  if (r.kind === "checklist") {
    const v = Array.isArray(o) ? o : [];
    return /* @__PURE__ */ e.jsxs("fieldset", { className: "cf:flex cf:flex-col cf:gap-2", children: [
      /* @__PURE__ */ e.jsx("legend", { className: "cf:mb-1 cf:text-sm cf:font-medium", children: r.label }),
      r.options?.().map((m) => /* @__PURE__ */ e.jsxs("label", { className: "cf:flex cf:items-center cf:gap-2 cf:text-sm", children: [
        /* @__PURE__ */ e.jsx(
          c.Checkbox,
          {
            checked: v.includes(m.value),
            onCheckedChange: (y) => h(y ? [...v.filter((j) => j !== m.value), m.value] : v.filter((j) => j !== m.value))
          }
        ),
        m.label
      ] }, m.value)),
      f
    ] });
  }
  if (r.kind === "link")
    return /* @__PURE__ */ e.jsx(_e, { label: r.label, path: l, value: String(u ?? ""), validate: (v) => r.validate?.(v.trim()) ?? "", onCommit: (v) => h(v.trim()), ...g ? { help: g } : {} });
  const I = r.inherited ? x : r.fallback !== void 0 && typeof r.fallback != "object" ? String(r.fallback) : void 0;
  return /* @__PURE__ */ e.jsx(At, { id: i, label: r.label, help: g, error: f, children: r.kind === "select" ? /* @__PURE__ */ e.jsxs(c.Select, { value: u === void 0 && r.inherited ? re : String(o ?? ""), onValueChange: (v) => h(v === re ? void 0 : v), children: [
    /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: i, ...d, children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
    /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
      r.inherited && /* @__PURE__ */ e.jsx(c.SelectItem, { value: re, children: x }),
      r.options?.().map((v) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: v.value, children: v.label }, v.value))
    ] })
  ] }) : r.kind === "textarea" ? /* @__PURE__ */ e.jsx(c.Textarea, { id: i, ...d, rows: 3, value: String(u ?? ""), placeholder: I, onChange: (v) => h(v.target.value) }) : r.kind === "pages" ? /* @__PURE__ */ e.jsx(qa, { id: i, field: d, pages: Array.isArray(u) ? u : [], onChange: h }) : r.kind === "number" ? /* @__PURE__ */ e.jsx(Ua, { id: i, field: d, value: typeof u == "number" ? u : void 0, placeholder: I, min: r.min, max: r.max, onChange: h }) : r.kind === "datetime" ? /* @__PURE__ */ e.jsx(
    c.Input,
    {
      id: i,
      ...d,
      type: "datetime-local",
      value: Pa(typeof u == "string" ? u : null, r.timezone),
      onChange: (v) => h(La(v.target.value, r.timezone) ?? void 0)
    }
  ) : r.kind === "list" ? /* @__PURE__ */ e.jsx(
    c.Input,
    {
      id: i,
      ...d,
      value: Array.isArray(u) ? u.join(", ") : "",
      onChange: (v) => h(v.target.value.split(",").map((m) => m.trim()).filter(Boolean))
    }
  ) : r.kind === "color" ? /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-2", children: [
    /* @__PURE__ */ e.jsx(
      "input",
      {
        type: "color",
        "aria-label": P(n("%s colour picker"), r.label),
        className: "cf:h-9 cf:w-12 cf:shrink-0 cf:cursor-pointer cf:rounded-md cf:border cf:bg-transparent cf:disabled:cursor-not-allowed cf:disabled:opacity-50",
        style: /^#[0-9a-f]{6}$/i.test(String(u ?? "")) ? void 0 : { opacity: 0.35 },
        value: /^#[0-9a-f]{6}$/i.test(String(u ?? "")) ? String(u) : "#ffffff",
        onChange: (v) => h(v.target.value)
      }
    ),
    /* @__PURE__ */ e.jsx(c.Input, { id: i, ...d, value: String(u ?? ""), placeholder: I ?? n("Default"), onChange: (v) => h(v.target.value) })
  ] }) : /* @__PURE__ */ e.jsx(
    c.Input,
    {
      id: i,
      ...d,
      type: r.kind === "date" ? "date" : "text",
      value: String(u ?? ""),
      placeholder: I,
      maxLength: r.max,
      onChange: (v) => h(r.upper ? v.target.value.toUpperCase() : v.target.value)
    }
  ) });
}
function At({ id: t, label: r, help: a, error: s, children: i }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(c.Label, { htmlFor: t, children: r }),
    i,
    a && /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: a }),
    s
  ] });
}
function qa({ id: t, field: r, pages: a, onChange: s }) {
  const i = a.join(`
`), [l, d] = A.useState(i), [f, u] = A.useState("");
  A.useEffect(() => {
    d(i), u("");
  }, [i]);
  const o = () => {
    const h = $a(l);
    u(h.problem), !h.problem && (d(h.pages.join(`
`)), h.pages.join(`
`) !== i && s(h.pages.length ? h.pages : void 0));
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
        ...r,
        ...f ? { "aria-invalid": !0, "aria-describedby": `${t}-problem` } : {},
        onChange: (h) => d(h.target.value),
        onBlur: o
      }
    ),
    f && /* @__PURE__ */ e.jsx("p", { id: `${t}-problem`, role: "alert", className: "cf:text-xs cf:text-destructive", children: f })
  ] });
}
function Ua({ id: t, field: r, value: a, placeholder: s, min: i, max: l, onChange: d }) {
  const [f, u] = A.useState(a === void 0 ? "" : String(a));
  return A.useEffect(() => u(a === void 0 ? "" : String(a)), [a]), /* @__PURE__ */ e.jsx(
    c.Input,
    {
      id: t,
      ...r,
      type: "number",
      inputMode: "decimal",
      value: f,
      placeholder: s,
      min: i,
      max: l,
      onChange: (o) => {
        u(o.target.value), o.target.value === "" ? d(void 0) : Number.isFinite(Number(o.target.value)) && d(Number(o.target.value));
      }
    }
  );
}
const Oa = /^[a-z][a-z0-9_]{0,63}$/, Fe = 200;
function Va({ step: t, tab: r, onTab: a, schema: s, reservedValues: i, onChange: l, onRenameKey: d, onRenameOption: f, actions: u }) {
  const o = Nn(t.type), h = Se(t.type, "validation"), g = `schema.steps.${t.id}`, p = (b) => /* @__PURE__ */ e.jsx(Q, { on: (x) => x.stepId === t.id && x.part === b });
  return /* @__PURE__ */ e.jsxs(c.Card, { className: "cf:gap-4", children: [
    /* @__PURE__ */ e.jsxs(c.CardHeader, { className: "cf:flex cf:flex-row cf:items-start cf:justify-between cf:gap-2", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:min-w-0", children: [
        /* @__PURE__ */ e.jsx(c.CardTitle, { className: "cf:truncate", children: t.label || t.key }),
        /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: kt(t.type) }),
        /* @__PURE__ */ e.jsx(D, { path: `${g}.type` })
      ] }),
      /* @__PURE__ */ e.jsx(O, { children: u })
    ] }),
    /* @__PURE__ */ e.jsx(c.CardContent, { children: /* @__PURE__ */ e.jsxs(c.Tabs, { value: r, onValueChange: a, children: [
      /* @__PURE__ */ e.jsxs(c.TabsList, { children: [
        /* @__PURE__ */ e.jsxs(c.TabsTrigger, { value: "content", children: [
          n("Content"),
          p("content")
        ] }),
        h.length > 0 && /* @__PURE__ */ e.jsxs(c.TabsTrigger, { value: "validation", children: [
          n("Validation"),
          p("validation")
        ] }),
        /* @__PURE__ */ e.jsxs(c.TabsTrigger, { value: "logic", children: [
          n("Rules"),
          (t.logic?.length ?? 0) + (t.showIf ? 1 : 0) ? ` · ${(t.logic?.length ?? 0) + (t.showIf ? 1 : 0)}` : "",
          p("logic")
        ] }),
        /* @__PURE__ */ e.jsxs(c.TabsTrigger, { value: "advanced", children: [
          n("Advanced"),
          p("advanced")
        ] })
      ] }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "logic", className: "cf:mt-4 cf:flex cf:flex-col cf:gap-3", children: /* @__PURE__ */ e.jsxs(O, { children: [
        /* @__PURE__ */ e.jsx(za, { step: t, schema: s, onChange: l }),
        /* @__PURE__ */ e.jsx("h3", { className: "cf:mt-2 cf:text-sm cf:font-medium", children: n("After the answer") }),
        /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("Rules run after this question is answered, in order. A choice can also lead somewhere on its own (Content → option → More).") }),
        /* @__PURE__ */ e.jsx(va, { at: `${g}.logic`, schema: s, rules: t.logic ?? [], after: t.id, onChange: (b) => l({ ...t, logic: b }) })
      ] }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "content", className: "cf:mt-4 cf:flex cf:flex-col cf:gap-4", children: /* @__PURE__ */ e.jsxs(O, { children: [
        /* @__PURE__ */ e.jsx(Ha, { step: t, onChange: l }),
        o && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
          /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-required-${t.id}`, children: n("Required") }),
          /* @__PURE__ */ e.jsx(
            c.Switch,
            {
              id: `cf-required-${t.id}`,
              checked: t.required || t.type === "consent",
              disabled: t.type === "consent",
              onCheckedChange: (b) => l({ ...t, required: b })
            }
          )
        ] }),
        Se(t.type, "content").map((b) => /* @__PURE__ */ e.jsx(Ne, { at: g, target: t, setting: b, onChange: l }, b.path)),
        (t.type === "single_choice" || t.type === "multi_choice") && /* @__PURE__ */ e.jsx(Ka, { step: t, schema: s, reservedValues: i, onChange: l, onRenameOption: f }),
        ["rating", "scale", "nps"].includes(t.type) && /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("Rating: 1–5, scale: 1–10, NPS: 0–10. Answers are stored as numbers.") })
      ] }) }),
      h.length > 0 && /* @__PURE__ */ e.jsx(c.TabsContent, { value: "validation", className: "cf:mt-4 cf:flex cf:flex-col cf:gap-4", children: /* @__PURE__ */ e.jsx(O, { children: h.map((b) => /* @__PURE__ */ e.jsx(Ne, { at: g, target: t, setting: b, onChange: l }, `${b.path}-${b.label}`)) }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "advanced", className: "cf:mt-4 cf:flex cf:flex-col cf:gap-4", children: /* @__PURE__ */ e.jsxs(O, { children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-label-${t.id}`, children: n("Label") }),
          /* @__PURE__ */ e.jsx(D, { path: `${g}.label`, children: (b) => /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsx(c.Input, { id: `cf-label-${t.id}`, ...b, value: t.label, onChange: (x) => l({ ...t, label: x.target.value }) }),
            /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("How the question is named in the inbox, exports and emails. Follows the first message until you change it.") })
          ] }) })
        ] }),
        /* @__PURE__ */ e.jsx(
          _e,
          {
            label: n("Field key"),
            path: `${g}.key`,
            value: t.key,
            onCommit: d,
            validate: (b) => Oa.test(b) ? s.steps.some((x) => x.id !== t.id && x.key === b) ? n("Another field already uses this key.") : "" : n("Start with a lowercase letter; use only lowercase letters, numbers and underscores (64 max)."),
            help: n("Applied when you leave the field. Rules, merge tags, formulas and notifications that use the old key are updated.")
          }
        ),
        Se(t.type, "advanced").map((b) => /* @__PURE__ */ e.jsx(Ne, { at: g, target: t, setting: b, onChange: l }, b.path))
      ] }) })
    ] }) })
  ] });
}
function za({ step: t, schema: r, onChange: a }) {
  const s = r.steps.findIndex((u) => u.id === t.id), i = r.steps.filter((u, o) => o < s || Rn(t.showIf, u.key)), l = { ...r, steps: i }, d = Ee(l).at(-1)?.id, f = (u) => a(Dn(t, u));
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3 cf:rounded-md cf:border cf:p-3", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between cf:gap-3", children: [
      /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-show-if-${t.id}`, children: n("Show this question only if…") }),
      /* @__PURE__ */ e.jsx(
        c.Switch,
        {
          id: `cf-show-if-${t.id}`,
          checked: !!t.showIf,
          disabled: !t.showIf && !d,
          onCheckedChange: (u) => f(u ? { all: [X(l, d)] } : null)
        }
      )
    ] }),
    t.showIf ? /* @__PURE__ */ e.jsx(xe, { at: `schema.steps.${t.id}.showIf`, schema: l, value: t.showIf, near: d, onChange: (u) => f(de(u) || ("any" in u ? u.any : u.all).length ? u : null) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: d ? n("Off: every visitor who gets here is asked.") : n("Add a question before this one to use its answer here.") })
  ] });
}
function Ha({ step: t, onChange: r }) {
  const a = (s) => r(Fn(t, s));
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3", children: [
    t.messages.map((s, i) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
        /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-message-${t.id}-${i}`, children: t.messages.length > 1 ? P(n("Message %d"), i + 1) : n("Bot message") }),
        t.messages.length > 1 && /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "sm", className: "cf:h-7 cf:text-destructive", "aria-label": P(n("Remove message %d"), i + 1), onClick: () => a(t.messages.filter((l, d) => d !== i)), children: n("Remove") })
      ] }),
      /* @__PURE__ */ e.jsx(D, { path: `schema.steps.${t.id}.messages.${i}`, children: (l) => /* @__PURE__ */ e.jsx(
        c.Textarea,
        {
          id: `cf-message-${t.id}-${i}`,
          ...l,
          rows: 2,
          value: s,
          onChange: (d) => a(t.messages.map((f, u) => u === i ? d.target.value : f))
        }
      ) })
    ] }, i)),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between cf:gap-2", children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("Use {{field_key}} to repeat an earlier answer.") }),
      /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", size: "sm", disabled: t.messages.length >= 20, onClick: () => a([...t.messages, ""]), children: [
        /* @__PURE__ */ e.jsx(z, {}),
        " ",
        n("Add message")
      ] })
    ] })
  ] });
}
function Ka({ step: t, schema: r, reservedValues: a, onChange: s, onRenameOption: i }) {
  const l = t.options ?? [], [d, f] = A.useState(""), u = (p) => s({ ...t, options: p }), o = () => [...a, ...l.map((p) => p.value)], h = () => {
    const p = P(n("Option %d"), l.length + 1);
    u([...l, Nt(Tt(p, o()), p)]);
  }, g = () => {
    const p = o(), b = d.split(`
`).map((x) => x.trim()).filter(Boolean).slice(0, Fe - l.length).map((x) => {
      const I = Tt(x, p);
      return p.push(I), Nt(I, x);
    });
    u([...l, ...b]), f("");
  };
  return /* @__PURE__ */ e.jsxs("fieldset", { className: "cf:flex cf:flex-col cf:gap-3", children: [
    /* @__PURE__ */ e.jsx("legend", { className: "cf:mb-1 cf:text-sm cf:font-medium", children: n("Options") }),
    /* @__PURE__ */ e.jsx(D, { path: `schema.steps.${t.id}.options`, exact: !0 }),
    /* @__PURE__ */ e.jsx(c.SortableList, { items: l, getId: (p) => p.id, getLabel: (p) => p.label, onReorder: (p) => u(p), children: (p, { handle: b, index: x }) => {
      const I = `schema.steps.${t.id}.options.${p.id}`, v = (m) => u(l.map((y) => y.id === p.id ? { ...y, ...m } : y));
      return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2 cf:rounded-md cf:border cf:p-3", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:gap-2", children: [
          /* @__PURE__ */ e.jsx(c.SortableHandle, { ...b, label: P(n("Move %s"), p.label) }),
          /* @__PURE__ */ e.jsx("div", { className: "cf:min-w-0 cf:flex-1", children: /* @__PURE__ */ e.jsx(D, { path: `${I}.label`, children: (m) => /* @__PURE__ */ e.jsx(c.Input, { "aria-label": P(n("Option %d"), x + 1), ...m, value: p.label, onChange: (y) => v({ label: y.target.value }) }) }) }),
          /* @__PURE__ */ e.jsx(
            c.Button,
            {
              variant: "ghost",
              size: "icon",
              className: "cf:size-8 cf:shrink-0",
              "aria-label": P(n("Remove %s"), p.label || P(n("Option %d"), x + 1)),
              disabled: l.length <= 1,
              onClick: () => u(l.filter((m) => m.id !== p.id)),
              children: /* @__PURE__ */ e.jsx(J, {})
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("details", { className: "cf:text-sm", children: [
          /* @__PURE__ */ e.jsx("summary", { className: "cf:cursor-pointer cf:text-muted-foreground", children: n("More") }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:mt-2 cf:flex cf:flex-col cf:gap-3", children: [
            /* @__PURE__ */ e.jsx(
              _e,
              {
                label: n("Stored value"),
                path: `${I}.value`,
                value: p.value,
                onCommit: (m) => i(p.id, m),
                validate: (m) => m.trim() ? m.length > 255 ? n("Use 255 characters or fewer.") : l.some((y) => y.id !== p.id && y.value === m) || a.includes(m) ? n("Another option already uses this value.") : "" : n("Enter a stored value."),
                help: n("What exports and rules see. Rules that compare against it are updated.")
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-2 cf:gap-2", children: [
              /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
                /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-emoji-${p.id}`, children: n("Emoji") }),
                /* @__PURE__ */ e.jsx(D, { path: `${I}.emoji`, children: (m) => /* @__PURE__ */ e.jsx(c.Input, { id: `cf-emoji-${p.id}`, ...m, value: p.emoji ?? "", onChange: (y) => v({ emoji: y.target.value }) }) })
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
                /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-reaction-${p.id}`, children: n("Reaction text") }),
                /* @__PURE__ */ e.jsx(D, { path: `${I}.reaction`, children: (m) => /* @__PURE__ */ e.jsx(c.Input, { id: `cf-reaction-${p.id}`, ...m, value: p.reaction ?? "", onChange: (y) => v({ reaction: y.target.value }) }) })
              ] })
            ] }),
            /* @__PURE__ */ e.jsxs("label", { className: "cf:flex cf:items-center cf:gap-2", children: [
              /* @__PURE__ */ e.jsx(c.Checkbox, { checked: !!p.isExclusive, onCheckedChange: (m) => v({ isExclusive: m }) }),
              n("Exclusive (none of the above)")
            ] }),
            /* @__PURE__ */ e.jsx(
              Wa,
              {
                option: p,
                step: t,
                schema: r,
                onChange: (m) => v({ logic: m })
              }
            ),
            t.type === "single_choice" && /* @__PURE__ */ e.jsxs("label", { className: "cf:flex cf:items-center cf:gap-2", children: [
              /* @__PURE__ */ e.jsx(c.Checkbox, { checked: !!p.isOther, onCheckedChange: (m) => v({ isOther: m }) }),
              n("“Other”: lets the visitor type an answer")
            ] })
          ] })
        ] })
      ] });
    } }),
    /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: l.length >= Fe, onClick: h, children: [
      /* @__PURE__ */ e.jsx(z, {}),
      " ",
      n("Add option")
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-bulk-${t.id}`, children: n("Add several (one per line)") }),
      /* @__PURE__ */ e.jsx(c.Textarea, { id: `cf-bulk-${t.id}`, rows: 3, value: d, onChange: (p) => f(p.target.value) }),
      /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: !d.trim() || l.length >= Fe, onClick: g, children: n("Add these options") })
    ] })
  ] });
}
function Wa({ option: t, step: r, schema: a, onChange: s }) {
  const i = t.logic ?? [], l = i.length === 1 ? i[0] : null, d = l && "all" in l.if && l.if.all.length === 0 && l.then.action === "jump" ? l.then.to : "", f = `schema.steps.${r.id}.options.${t.id}.logic`;
  if (i.length && !d)
    return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: P(n("This choice has %d rules of its own."), i.length) }),
      /* @__PURE__ */ e.jsx(D, { path: f })
    ] });
  const u = a.steps.slice(a.steps.findIndex((o) => o.id === r.id) + 1);
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-path-${t.id}`, children: n("When chosen, continue to") }),
    /* @__PURE__ */ e.jsxs(c.Select, { value: d || "next", onValueChange: (o) => s(o === "next" ? [] : [{ if: { all: [] }, then: { action: "jump", to: o } }]), children: [
      /* @__PURE__ */ e.jsx(D, { path: f, children: (o) => /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: `cf-path-${t.id}`, ...o, children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }) }),
      /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
        /* @__PURE__ */ e.jsx(c.SelectItem, { value: "next", children: n("The next question") }),
        u.map((o) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o.id, children: o.label || o.key }, o.id))
      ] })
    ] })
  ] });
}
function Ya(t) {
  return t.runtimeUrl || `${t.pluginUrl}build/runtime/runtime.js`;
}
function Ja(t, r) {
  const a = t.settings.sessions ?? {};
  return {
    form: {
      id: t.id || 1,
      title: t.title,
      slug: t.slug,
      version: t.version,
      schema: t.schema,
      appearance: t.settings.appearance ?? r.defaults?.appearance ?? {},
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
    features: { ...r.features, engagement: !1 }
  };
}
function Ga(t) {
  typeof t == "function" ? t() : t?.unmount ? t.unmount() : t?.destroy?.();
}
function _t({ form: t, config: r, height: a = 560 }) {
  const s = A.useRef(null), [i, l] = A.useState(""), [d, f] = A.useState(0), { flowPositions: u, ...o } = t.schema, h = JSON.stringify({ title: t.title, schema: o, settings: t.settings });
  return A.useEffect(() => {
    let g, p = !0;
    const b = window.setTimeout(async () => {
      try {
        const x = await import(
          /* @vite-ignore */
          Ya(r)
        );
        if (!p || !s.current) return;
        s.current.replaceChildren(), g = x.mountRuntime(s.current, {
          form: Ja(t, r),
          preview: !0,
          locale: r.locale,
          context: { now: (/* @__PURE__ */ new Date()).toISOString(), ...t.settings.completion?.defaultEndingId ? { defaultEndingId: t.settings.completion.defaultEndingId } : {} }
        }), l("");
      } catch (x) {
        p && l(Be(x));
      }
    }, 500);
    return () => {
      p = !1, window.clearTimeout(b), Ga(g);
    };
  }, [h, d, r]), /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("Preview: answers are not sent or saved.") }),
      /* @__PURE__ */ e.jsxs(c.Button, { variant: "ghost", size: "sm", onClick: () => f((g) => g + 1), children: [
        /* @__PURE__ */ e.jsx(Jn, {}),
        " ",
        n("Start over")
      ] })
    ] }),
    i && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", role: "alert", children: i }),
    /* @__PURE__ */ e.jsx("div", { ref: s, "data-testid": "chat-preview", className: "cf:overflow-auto cf:rounded-lg cf:border cf:bg-background", style: { height: a } })
  ] });
}
function Qa({ form: t, onChange: r, onOpenStep: a }) {
  const { schema: s } = t, i = A.useMemo(() => kn(s), [s]), l = (h) => r({ ...t, schema: { ...s, ...h } }), d = s.variables ?? [], f = s.outcomes ?? [], u = (h) => `${n("if")} ${Ie(h.if, s)}: ${xa(h.then, s)}`, o = s.steps.flatMap((h) => [
    ...h.showIf ? [{ step: h, option: "", text: P(n("only if %s"), Ie(h.showIf, s)) }] : [],
    ...(h.logic ?? []).map((g) => ({ step: h, option: "", text: u(g) })),
    ...(h.options ?? []).flatMap((g) => (g.logic ?? []).map((p) => ({ step: h, option: g.label, text: u(p) })))
  ]);
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    i.length > 0 && /* @__PURE__ */ e.jsxs(c.Card, { className: "cf:border-amber-500/50", children: [
      /* @__PURE__ */ e.jsx(c.CardHeader, { children: /* @__PURE__ */ e.jsx(c.CardTitle, { children: P(n("%d problems to check"), i.length) }) }),
      /* @__PURE__ */ e.jsx(c.CardContent, { children: /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-1 cf:text-sm", children: i.slice(0, 20).map((h, g) => {
        const p = /^\/steps\/(\d+)/.exec(h.path ?? ""), b = p ? s.steps[Number(p[1])] : void 0;
        return /* @__PURE__ */ e.jsxs("li", { children: [
          b ? /* @__PURE__ */ e.jsx("button", { type: "button", className: "cf:underline cf:underline-offset-4", onClick: () => a(b.id), children: b.label || b.key }) : null,
          b ? ": " : "",
          h.message
        ] }, g);
      }) }) })
    ] }),
    /* @__PURE__ */ e.jsxs(c.Card, { children: [
      /* @__PURE__ */ e.jsxs(c.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(c.CardTitle, { children: n("Rules") }),
        /* @__PURE__ */ e.jsx(c.CardDescription, { children: n("When a question is asked, and what happens after its answer. Edit them on the question, under Rules.") })
      ] }),
      /* @__PURE__ */ e.jsx(c.CardContent, { children: o.length ? /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-2 cf:text-sm", children: o.map(({ step: h, option: g, text: p }, b) => /* @__PURE__ */ e.jsxs("li", { className: "cf:flex cf:flex-wrap cf:items-baseline cf:gap-x-2", children: [
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "cf:font-medium cf:underline-offset-4 cf:hover:underline", onClick: () => a(h.id), children: h.label || h.key }),
        g && /* @__PURE__ */ e.jsx(c.Badge, { variant: "outline", children: g }),
        /* @__PURE__ */ e.jsx("span", { className: "cf:text-muted-foreground", children: p })
      ] }, b)) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: n("No rules yet: every visitor gets the questions in order.") }) })
    ] }),
    /* @__PURE__ */ e.jsxs(O, { children: [
      /* @__PURE__ */ e.jsxs(c.Card, { children: [
        /* @__PURE__ */ e.jsxs(c.CardHeader, { children: [
          /* @__PURE__ */ e.jsx(c.CardTitle, { children: n("Variables") }),
          /* @__PURE__ */ e.jsx(c.CardDescription, { children: n("Values rules can set and add to (a score, a tag), usable in conditions, and in formulas as variable.key.") })
        ] }),
        /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:flex cf:flex-col cf:gap-3", children: [
          d.map((h, g) => /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:items-start cf:gap-2 cf:sm:grid-cols-[minmax(0,1fr)_9rem_minmax(0,1fr)_auto]", children: [
            /* @__PURE__ */ e.jsx(
              _e,
              {
                label: n("Key"),
                path: `schema.variables.${g}.key`,
                value: h.key,
                validate: (p) => /^[a-z][a-z0-9_]{0,63}$/.test(p) ? d.some((b) => b !== h && b.key === p) ? n("Already used.") : "" : n("Lowercase letters, numbers and underscores."),
                onCommit: (p) => r(qn(t, h.key, p))
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-variable-type-${g}`, children: n("Type") }),
              /* @__PURE__ */ e.jsxs(c.Select, { value: h.type, onValueChange: (p) => l({ variables: d.map((b) => b === h ? { ...b, type: p, default: p === "number" ? 0 : p === "boolean" ? !1 : "" } : b) }), children: [
                /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: `cf-variable-type-${g}`, children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
                /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
                  /* @__PURE__ */ e.jsx(c.SelectItem, { value: "number", children: n("Number") }),
                  /* @__PURE__ */ e.jsx(c.SelectItem, { value: "string", children: n("Text") }),
                  /* @__PURE__ */ e.jsx(c.SelectItem, { value: "boolean", children: n("Yes / No") })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-variable-default-${g}`, children: n("Starting value") }),
              /* @__PURE__ */ e.jsx(D, { path: `schema.variables.${g}.default`, children: (p) => /* @__PURE__ */ e.jsx(
                c.Input,
                {
                  id: `cf-variable-default-${g}`,
                  ...p,
                  value: String(h.default ?? ""),
                  onChange: (b) => l({
                    variables: d.map((x) => x === h ? {
                      ...x,
                      default: h.type === "number" ? Number(b.target.value) || 0 : h.type === "boolean" ? b.target.value === "true" : b.target.value
                    } : x)
                  })
                }
              ) }),
              /* @__PURE__ */ e.jsx(D, { path: `schema.variables.${g}`, exact: !0 })
            ] }),
            /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", className: "cf:sm:mt-5", "aria-label": P(n("Remove %s"), h.key), onClick: () => r(Un(t, h.key)), children: /* @__PURE__ */ e.jsx(J, {}) })
          ] }, h.key)),
          /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: d.length >= 50, onClick: () => {
            let h = d.length + 1;
            for (; d.some((g) => g.key === `score_${h}`); ) h++;
            l({ variables: [...d, { key: d.length ? `score_${h}` : "score", type: "number", default: 0 }] });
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
          f.map((h, g) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2 cf:rounded-md cf:border cf:p-3", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between cf:gap-2", children: [
              /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("End with") }),
              /* @__PURE__ */ e.jsxs(c.Select, { value: h.endingId, onValueChange: (p) => l({ outcomes: f.map((b, x) => x === g ? { ...b, endingId: p } : b) }), children: [
                /* @__PURE__ */ e.jsx(c.SelectTrigger, { className: "cf:max-w-xs", "aria-label": n("Ending"), children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
                /* @__PURE__ */ e.jsx(c.SelectContent, { children: s.endings.map((p, b) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: p.id, children: H(p, b) }, p.id)) })
              ] }),
              /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", "aria-label": P(n("Remove outcome %d"), g + 1), onClick: () => l({ outcomes: f.filter((p, b) => b !== g) }), children: /* @__PURE__ */ e.jsx(J, {}) })
            ] }),
            /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("when") }),
            /* @__PURE__ */ e.jsx(xe, { at: `schema.outcomes.${g}.if`, schema: s, value: h.if, onChange: (p) => l({ outcomes: f.map((b, x) => x === g ? { ...b, if: p } : b) }) }),
            /* @__PURE__ */ e.jsx(D, { path: `schema.outcomes.${g}`, exact: !0 })
          ] }, g)),
          /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: f.length >= 50, onClick: () => l({
            outcomes: [...f, { if: { all: [X(s)] }, endingId: s.endings[0].id }]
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
const pe = {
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
}, Xa = {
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
}, le = {
  style: "classic",
  wallpaper: "doodle",
  choiceStyle: "keyboard",
  bubbleTails: !0,
  radius: 12,
  width: 720
};
function Za(t, r, a) {
  const s = (() => {
    try {
      return new Intl.DisplayNames([r.replace("_", "-"), "en"], { type: "language" });
    } catch {
      return null;
    }
  })(), i = { en: "English", id: "Bahasa Indonesia" }, l = (f) => {
    try {
      return s?.of(f.replace("_", "-")) ?? f;
    } catch {
      return f;
    }
  }, d = (f) => i[f] ?? (l(f) === f ? f : `${l(f)} (${f})`);
  return [{ value: "site", label: a }, ...(t?.length ? t : ["en", "id"]).map((f) => ({ value: f, label: d(f) }))];
}
const yt = (t) => ["only", "except"].includes(String(Ct(t, "settings.display.launcher.showOn"))), je = (t) => yt(t) && Ct(t, "settings.display.launcher.elsewhere.show") === "button", oe = (t) => typeof t == "boolean" ? t : void 0;
function Tn(t = {}, r, a = "en", s = "UTC") {
  const i = n("Look"), l = n("Colours"), d = n("Text"), f = n("Bot"), u = n("Extras"), o = n("Where it shows"), h = n("Sessions and resume"), g = n("Limits"), p = n("Privacy and retention"), b = n("Spam protection"), x = (m, y) => ({ path: `settings.appearance.${m}`, label: y, kind: "color", group: "design", heading: l }), I = t.privacy ?? {}, v = t.spam ?? {};
  return [
    {
      path: "settings.appearance.style",
      label: n("Style"),
      kind: "select",
      group: "design",
      heading: i,
      fallback: le.style,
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
    { path: "settings.appearance.radius", label: n("Corner radius (px)"), kind: "number", group: "design", heading: i, min: 0, max: 32, fallback: le.radius },
    { path: "settings.appearance.width", label: n("Chat width (px)"), kind: "number", group: "design", heading: i, min: 320, max: 1200, fallback: le.width },
    {
      path: "settings.appearance.wallpaper",
      label: n("Wallpaper (messaging style)"),
      kind: "select",
      group: "design",
      heading: i,
      fallback: le.wallpaper,
      options: () => [{ value: "none", label: n("None") }, { value: "doodle", label: n("Doodle") }, { value: "dots", label: n("Dots") }, { value: "gradient", label: n("Gradient") }]
    },
    {
      path: "settings.appearance.choiceStyle",
      label: n("Answer buttons (messaging style)"),
      kind: "select",
      group: "design",
      heading: i,
      fallback: le.choiceStyle,
      options: () => [{ value: "chips", label: n("Chips") }, { value: "keyboard", label: n("Keyboard") }]
    },
    { path: "settings.appearance.bubbleTails", label: n("Bubble tails"), kind: "toggle", group: "design", heading: i, fallback: le.bubbleTails },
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
      heading: d,
      fallback: "system",
      options: () => [{ value: "system", label: n("Device default (no external requests)") }, { value: "Inter", label: "Inter" }, { value: "Roboto", label: "Roboto" }, { value: "Open Sans", label: "Open Sans" }],
      help: () => n("Inter, Roboto and Open Sans load from Google Fonts in the visitor’s browser.")
    },
    { path: "settings.appearance.inheritFont", label: n("Use the page’s font instead"), kind: "toggle", group: "design", heading: d, fallback: !1 },
    { path: "settings.appearance.font", label: n("Custom font stack (CSS font-family)"), kind: "text", group: "design", heading: d },
    { path: "schema.bot.name", label: n("Bot name"), kind: "text", group: "design", heading: f },
    {
      path: "schema.bot.typingSpeed",
      label: n("Typing speed"),
      kind: "select",
      group: "design",
      heading: f,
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
      options: ka,
      help: () => n("For the floating chat button and the pop-up. A form placed inside a page always shows there.")
    },
    {
      path: "settings.display.launcher.pages",
      label: n("Page addresses, one per line"),
      kind: "pages",
      group: "general",
      heading: o,
      help: Ca,
      when: yt
    },
    {
      path: "settings.display.launcher.elsewhere.show",
      label: n("On other pages"),
      kind: "select",
      group: "general",
      heading: o,
      fallback: "nothing",
      options: Sa,
      when: yt,
      help: () => n("What visitors see in the chat button’s place on pages where the chat isn’t shown.")
    },
    { path: "settings.display.launcher.elsewhere.label", label: n("Button label"), kind: "text", group: "general", heading: o, max: Ta, help: Ea, when: je },
    { path: "settings.display.launcher.elsewhere.url", label: n("Button link"), kind: "link", group: "general", heading: o, help: Ia, validate: Ba, when: je },
    { path: "settings.display.launcher.elsewhere.icon", label: n("Button icon"), kind: "select", group: "general", heading: o, fallback: "whatsapp", options: Na, when: je },
    { path: "settings.display.launcher.elsewhere.newTab", label: n("Open the link in a new tab"), kind: "toggle", group: "general", heading: o, fallback: !1, when: je },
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
      options: () => Za(r, a, n("The site’s language"))
    },
    { path: "settings.sessions.savePartial", label: n("Save answers before the form is finished"), kind: "toggle", group: "general", heading: h, fallback: !0 },
    { path: "settings.sessions.resumeEnabled", label: n("Let visitors continue where they left off"), kind: "toggle", group: "general", heading: h, fallback: !0 },
    { path: "settings.sessions.resumePrompt", label: n("Ask before continuing"), kind: "toggle", group: "general", heading: h, fallback: !0 },
    { path: "settings.sessions.resumeDays", label: n("Keep a conversation resumable for (days)"), kind: "number", group: "general", heading: h, min: 1, max: 365, fallback: 30 },
    { path: "settings.sessions.abandonDays", label: n("Mark unfinished as abandoned after (days)"), kind: "number", group: "general", heading: h, min: 1, max: 365, fallback: 30 },
    { path: "settings.sessions.deletePartialOnRestart", label: n("Delete the unfinished answers when a visitor starts over"), kind: "toggle", group: "general", heading: h, fallback: !1 },
    { path: "settings.sessions.storageNotice", label: n("Tell visitors their answers are kept on their device"), kind: "toggle", group: "general", heading: h, fallback: !1 },
    { path: "settings.limits.total", label: n("Close after this many submissions"), kind: "number", group: "general", heading: g, min: 1 },
    { path: "settings.limits.closesAt", label: n("Close on"), kind: "datetime", timezone: s, group: "general", heading: g, help: () => P(n("In the site’s time zone (%s)."), s) },
    { path: "settings.privacy.storeMeta", label: n("Store tracking details"), kind: "toggle", group: "privacy", heading: p, inherited: () => oe(I.storeMeta), help: () => n("Page, referrer, landing page, UTM, ad click IDs and the query string. Values that look like a password, code or token are left out.") },
    {
      path: "settings.privacy.ipMode",
      label: n("IP addresses"),
      kind: "select",
      group: "privacy",
      heading: p,
      inherited: () => I.ipMode,
      options: () => [{ value: "full", label: n("Store in full") }, { value: "anonymized", label: n("Store anonymized") }, { value: "none", label: n("Do not store") }]
    },
    { path: "settings.privacy.storeUserAgent", label: n("Store browser and device"), kind: "toggle", group: "privacy", heading: p, inherited: () => oe(I.storeUserAgent) },
    { path: "settings.privacy.respectDnt", label: n("Respect Do Not Track"), kind: "toggle", group: "privacy", heading: p, inherited: () => oe(I.respectDnt) },
    { path: "settings.privacy.retentionEnabled", label: n("Delete old submissions automatically"), kind: "toggle", group: "privacy", heading: p, inherited: () => oe(I.retentionEnabled) },
    { path: "settings.privacy.retentionDays", label: n("Keep submissions for (days)"), kind: "number", group: "privacy", heading: p, min: 1, max: 36500, inherited: () => I.retentionDays },
    { path: "settings.privacy.partialRetentionDays", label: n("Keep partial and abandoned ones for (days)"), kind: "number", group: "privacy", heading: p, min: 1, max: 36500, inherited: () => I.partialRetentionDays ?? void 0 },
    {
      path: "settings.spam.captcha",
      label: n("Cloudflare Turnstile"),
      kind: "select",
      group: "spam",
      heading: b,
      inherited: () => oe(v.captcha === "turnstile"),
      options: () => [{ value: "turnstile", label: n("On") }, { value: "none", label: n("Off") }],
      help: () => n("Checks on submit that the visitor is a person, usually without a puzzle. Needs the site’s keys in Settings → ChatFlow.")
    },
    { path: "settings.spam.honeypotEnabled", label: n("Hidden honeypot field"), kind: "toggle", group: "spam", heading: b, inherited: () => oe(v.honeypotEnabled) },
    { path: "settings.spam.minSeconds", label: n("Minimum seconds to answer"), kind: "number", group: "spam", heading: b, min: 0, max: 3600, inherited: () => v.minSeconds },
    { path: "settings.spam.rateLimit", label: n("Submissions per visitor IP per window"), kind: "number", group: "spam", heading: b, min: 1, max: 1e4, inherited: () => v.rateLimit },
    { path: "settings.spam.rateWindowSeconds", label: n("Rate window (seconds)"), kind: "number", group: "spam", heading: b, min: 1, max: 86400, inherited: () => v.rateWindowSeconds }
  ];
}
function es(t, r, a, s, i) {
  const l = /* @__PURE__ */ new Map();
  for (const { group: d, heading: f, ...u } of Tn(r, a, s, i))
    d === t && l.set(f, [...l.get(f) ?? [], { ...u, section: "content", types: "all" }]);
  return [...l].map(([d, f]) => ({ heading: d, settings: f }));
}
function En(t) {
  return { build: n("Questions"), endings: n("Endings"), logic: n("Logic"), design: n("Design"), settings: n("Settings"), emails: n("Emails") }[t];
}
const $t = [null, "build", "endings", "logic", "design", "settings", "emails"], ts = ["bot", "steps", "groups", "endings", "outcomes", "variables", "flowPositions", "experiments", "schemaVersion"];
function K(t, r) {
  return r.split(".").reduce((a, s) => Array.isArray(a) ? a.find((i) => i?.id === s) ?? a[Number(s)] : a && typeof a == "object" ? a[s] : void 0, t);
}
function ns(t, r) {
  const a = r.split("/").filter(Boolean);
  if (a[0] === "title" || !a.length) return a.join(".");
  const s = ts.includes(a[0]) ? "schema" : "settings";
  let i = t[s];
  return [s, ...a.map((l) => {
    const d = i?.[l], f = Array.isArray(i) ? d?.id : void 0;
    return i = d, f ?? l;
  })].join(".");
}
function as(t, r, a) {
  if (r.missing?.length) return [a, r.missing[0]].filter(Boolean).join(".");
  if (r.code === "incomplete_button") return `${a}.${K(t, `${a}.label`) ? "url" : "label"}`;
  if (r.code !== "invalid_range") return a;
  const s = K(t, a) ?? {};
  if ((s.minLength ?? 0) > (s.maxLength ?? 1 / 0)) return `${a}.maxLength`;
  if ((s.minSelections ?? 0) > (s.maxSelections ?? 1 / 0)) return `${a}.maxSelections`;
  const i = K(t, a.replace(/\.validation$/, "")), [l, d] = [s.min ?? 0, s.max ?? 100];
  return i?.type === "slider" && l < d && Math.abs(l) <= 1e4 && Math.abs(d) <= 1e4 ? `${a}.step` : `${a}.max`;
}
function ss(t, r, a, s) {
  const i = a.startsWith("schema.steps.") ? K(t, a.split(".").slice(0, 3).join(".")) : void 0;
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
    case "invalid_page":
    case "too_many_pages":
    case "no_pages":
    case "invalid_button_link":
    case "incomplete_button":
      return r.message;
    case "invalid_power":
      if (a.endsWith(".settings.expression")) return n("Use numbers, + - * / and brackets, with answer.key for an earlier question that gives a number, and variable.key for a number variable.");
  }
  const l = String(r.limit);
  switch (r.rule) {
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
      if (typeof K(t, s) == "number") return n("Enter a whole number.");
      break;
    case "pattern":
      if (!K(t, s)) return n("Fill this in.");
      if (/\.(key|field|queryKeys\.\d+)$/.test(a)) return n("Start with a lowercase letter; use only lowercase letters, numbers and underscores (64 max).");
  }
  return n("This can’t be saved as it is. Check it and change it.");
}
function is(t, r) {
  const [a, s, i, ...l] = r.split("."), d = (u, o, ...h) => ({ tab: u, part: o, stepId: "", names: h.filter((g) => !!g) });
  if (r === "title") return d(null, "", n("Form name"));
  if (a === "schema" && s === "steps") {
    const u = K(t, `schema.steps.${i}`);
    if (!u) return d("build", "");
    const o = l.join("."), g = ["content", "validation", "advanced"].flatMap((x) => Se(u.type, x)).find((x) => x.path === o || o.startsWith(`${x.path}.`)), p = { label: n("Label"), key: n("Field key"), messages: n("Bot message"), options: n("Options") }, b = ["logic", "showIf"].includes(l[0]) ? "logic" : ["label", "key"].includes(l[0]) ? "advanced" : g?.section ?? "content";
    return { ...d("build", b, u.label || u.key, g?.label ?? (b === "logic" ? n("Rules") : p[l[0]])), stepId: u.id };
  }
  if (a === "schema" && s === "endings") {
    const u = t.schema.endings.findIndex((o) => o.id === i);
    return d("endings", "", u < 0 ? "" : H(t.schema.endings[u], u));
  }
  if (s === "completion") return d("endings", "", n("Finishing"));
  if (s === "variables") return d("logic", "", n("Variables"), t.schema.variables?.[Number(i)]?.key);
  if (s === "outcomes") return d("logic", "", P(n("Outcome %d"), Number(i) + 1));
  if (s === "phrases") return d("settings", "wording", pe[[i, ...l].join(".")]);
  if (s === "notifications") {
    const u = i === "admin" ? "admin" : "autoresponders", o = t.settings.notifications?.[u] ?? [], h = o.findIndex((g) => g.id === l[0]);
    return d("emails", "", u === "admin" ? n("Admin notifications") : n("Autoresponders"), h < 0 ? "" : o[h].subject || P(n("Email %d"), h + 1));
  }
  const f = Tn().find((u) => u.path === r || r.startsWith(`${u.path}.`));
  return f ? d(f.group === "design" ? "design" : "settings", f.group === "design" ? "" : f.group, f.label) : d(null, "", r);
}
function rs(t, r) {
  return r.map((a) => {
    const s = ns(t, a.path), i = as(t, a, s), { names: l, ...d } = is(t, i);
    return { path: i, watch: s, text: ss(t, a, i, s), ...d, where: [d.tab ? En(d.tab) : "", ...l].filter(Boolean).join(" · ") };
  }).sort((a, s) => $t.indexOf(a.tab) - $t.indexOf(s.tab));
}
function ls(t, r, a) {
  return t.filter(({ watch: s }) => JSON.stringify(K(a, s)) === JSON.stringify(K(r, s)));
}
function In(t) {
  return t instanceof hn && Array.isArray(t.data.errors) ? n("Check the marked fields.") : Be(t);
}
const os = 20, qe = (t) => t.split(",").map((r) => r.trim()).filter(Boolean).slice(0, 15);
function cs({ api: t, form: r, siteEmails: a, onChange: s, save: i }) {
  const l = r.settings.notifications ?? {}, d = (v) => s({ ...r, settings: { ...r.settings, notifications: v } }), f = (v, m) => d({ ...l, [v]: m }), u = r.schema.steps.filter((v) => v.type === "email"), [o, h] = A.useState(null), [g, p] = A.useState(null), b = (v) => f(v, [...l[v] ?? [], v === "admin" ? { id: dt("mail"), enabled: !0, to: [], subject: n("New submission"), body: "{{all_answers}}" } : { id: dt("reply"), enabled: !0, emailField: u[0]?.key, subject: n("Thank you for your submission"), body: "{{all_answers}}" }]), x = async (v) => {
    try {
      const m = await i();
      h(await t.request("admin/notifications/preview", "POST", { formId: m.id, notificationId: v.id, answers: {} }));
    } catch (m) {
      c.toast.error(In(m));
    }
  }, I = (v, m, y) => {
    const j = l[v] ?? [], C = (S) => f(v, j.map((E) => E.id === S.id ? S : E));
    return /* @__PURE__ */ e.jsxs(c.Card, { children: [
      /* @__PURE__ */ e.jsxs(c.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(c.CardTitle, { children: m }),
        /* @__PURE__ */ e.jsx(c.CardDescription, { children: y })
      ] }),
      /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
        j.map((S, E) => {
          const N = S.subject || P(n("Email %d"), E + 1), T = `settings.notifications.${v}.${S.id}`;
          return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3 cf:rounded-md cf:border cf:p-4", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between cf:gap-2", children: [
              /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:gap-2", children: [
                /* @__PURE__ */ e.jsx(c.Switch, { checked: S.enabled, "aria-label": P(n("Send “%s”"), N), onCheckedChange: (k) => C({ ...S, enabled: k }) }),
                /* @__PURE__ */ e.jsx("span", { className: "cf:font-medium", children: N })
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-1", children: [
                /* @__PURE__ */ e.jsxs(c.Button, { variant: "ghost", size: "sm", onClick: () => {
                  x(S);
                }, children: [
                  /* @__PURE__ */ e.jsx(ea, {}),
                  " ",
                  n("Preview")
                ] }),
                /* @__PURE__ */ e.jsxs(c.Button, { variant: "ghost", size: "sm", onClick: () => p(S), children: [
                  /* @__PURE__ */ e.jsx(na, {}),
                  " ",
                  n("Send a test")
                ] }),
                /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", className: "cf:size-8", "aria-label": P(n("Remove “%s”"), N), onClick: () => f(v, j.filter((k) => k.id !== S.id)), children: /* @__PURE__ */ e.jsx(J, {}) })
              ] })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-3 cf:sm:grid-cols-3", children: [
              v === "admin" ? /* @__PURE__ */ e.jsx(G, { at: `${T}.to`, label: n("To"), value: (S.to ?? []).join(", "), placeholder: "team@example.com", onChange: (k) => C({ ...S, to: qe(k) }) }) : /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
                /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-email-field-${S.id}`, children: n("Send to the address in") }),
                /* @__PURE__ */ e.jsxs(c.Select, { value: S.emailField ?? "", onValueChange: (k) => C({ ...S, emailField: k }), children: [
                  /* @__PURE__ */ e.jsx(D, { path: `${T}.emailField`, children: (k) => /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: `cf-email-field-${S.id}`, ...k, children: /* @__PURE__ */ e.jsx(c.SelectValue, { placeholder: n("Choose an email question") }) }) }),
                  /* @__PURE__ */ e.jsx(c.SelectContent, { children: u.map((k) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: k.key, children: k.label || k.key }, k.id)) })
                ] })
              ] }),
              /* @__PURE__ */ e.jsx(G, { at: `${T}.cc`, label: n("Cc"), value: (S.cc ?? []).join(", "), onChange: (k) => C({ ...S, cc: qe(k) }) }),
              /* @__PURE__ */ e.jsx(G, { at: `${T}.bcc`, label: n("Bcc"), value: (S.bcc ?? []).join(", "), onChange: (k) => C({ ...S, bcc: qe(k) }) })
            ] }),
            /* @__PURE__ */ e.jsx(G, { at: `${T}.subject`, label: n("Subject"), value: S.subject, onChange: (k) => C({ ...S, subject: k }) }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-body-${S.id}`, children: n("Message") }),
              /* @__PURE__ */ e.jsx(D, { path: `${T}.body`, children: (k) => /* @__PURE__ */ e.jsx(c.Textarea, { id: `cf-body-${S.id}`, ...k, rows: 6, value: S.body, onChange: (_) => C({ ...S, body: _.target.value }) }) }),
              /* @__PURE__ */ e.jsxs("p", { className: "cf:text-xs cf:text-muted-foreground", children: [
                n("Merge tags: {{all_answers}}, {{field_key}}, {{form_title}}, {{submission_id}}, {{site_name}}, {{date}}"),
                v === "admin" ? ", {{admin_link}}, {{meta_table}}" : ""
              ] })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-3 cf:sm:grid-cols-3", children: [
              /* @__PURE__ */ e.jsx(G, { at: `${T}.replyTo`, label: n("Reply-to"), value: S.replyTo ?? "", onChange: (k) => C({ ...S, replyTo: k }) }),
              /* @__PURE__ */ e.jsx(G, { at: `${T}.fromName`, label: n("From name"), value: S.fromName ?? "", placeholder: n("Site default"), onChange: (k) => C({ ...S, fromName: k }) }),
              /* @__PURE__ */ e.jsx(
                G,
                {
                  at: `${T}.delaySeconds`,
                  label: n("Delay (seconds)"),
                  value: S.delaySeconds ? String(S.delaySeconds) : "",
                  placeholder: "0",
                  onChange: (k) => C({ ...S, delaySeconds: Math.max(0, Math.min(86400, Number(k) || 0)) })
                }
              )
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-conditions-${S.id}`, children: n("Only when the answers match") }),
              /* @__PURE__ */ e.jsx(
                c.Switch,
                {
                  id: `cf-conditions-${S.id}`,
                  checked: !!S.conditions,
                  onCheckedChange: (k) => C(k ? { ...S, conditions: { all: [X(r.schema)] } } : (({ conditions: _, ...$ }) => $)(S))
                }
              )
            ] }),
            S.conditions && /* @__PURE__ */ e.jsx(xe, { at: `${T}.conditions`, schema: r.schema, value: S.conditions, onChange: (k) => C({ ...S, conditions: k }) })
          ] }, S.id);
        }),
        /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: j.length >= os, onClick: () => b(v), children: [
          /* @__PURE__ */ e.jsx(z, {}),
          " ",
          v === "admin" ? n("Add admin email") : n("Add autoresponder")
        ] })
      ] })
    ] });
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    a && /* @__PURE__ */ e.jsxs("p", { className: "cf:text-sm cf:text-muted-foreground", children: [
      P(n("These emails belong to this form alone. A rule for all forms, or for this one with the condition form_id = %d, is made under"), r.id),
      " ",
      /* @__PURE__ */ e.jsx(vt.Link, { href: a, className: "cf:font-medium cf:text-foreground cf:underline cf:underline-offset-4", children: n("Settings → Email notifications") }),
      "."
    ] }),
    I("admin", n("Admin notifications"), n("Sent to you or your team when someone submits.")),
    /* @__PURE__ */ e.jsx(c.Card, { children: /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:flex cf:items-center cf:justify-between cf:gap-4 cf:pt-6", children: [
      /* @__PURE__ */ e.jsx(c.Label, { htmlFor: "cf-notify-abandoned", children: n("Also notify when a visitor leaves contact details but does not finish") }),
      /* @__PURE__ */ e.jsx(c.Switch, { id: "cf-notify-abandoned", checked: !!l.notifyAbandoned, onCheckedChange: (v) => d({ ...l, notifyAbandoned: v }) })
    ] }) }),
    I("autoresponders", n("Autoresponders"), n("Sent to the visitor, at the email address they typed.")),
    /* @__PURE__ */ e.jsx(c.Card, { children: /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:flex cf:items-center cf:justify-between cf:gap-4 cf:pt-6", children: [
      /* @__PURE__ */ e.jsx(c.Label, { htmlFor: "cf-first-match", children: n("Send only the first autoresponder that matches") }),
      /* @__PURE__ */ e.jsx(c.Switch, { id: "cf-first-match", checked: !!l.firstMatchOnly, onCheckedChange: (v) => d({ ...l, firstMatchOnly: v }) })
    ] }) }),
    /* @__PURE__ */ e.jsx(c.Dialog, { open: o !== null, onOpenChange: (v) => !v && h(null), children: /* @__PURE__ */ e.jsxs(c.DialogContent, { className: "cf:max-w-3xl", children: [
      /* @__PURE__ */ e.jsxs(c.DialogHeader, { children: [
        /* @__PURE__ */ e.jsx(c.DialogTitle, { children: o?.subject }),
        /* @__PURE__ */ e.jsx(c.DialogDescription, { children: n("With sample answers. Links and buttons are not clickable here.") })
      ] }),
      /* @__PURE__ */ e.jsx("iframe", { title: n("Email preview"), sandbox: "", srcDoc: o?.html ?? "", className: "cf:h-[60vh] cf:w-full cf:rounded-md cf:border cf:bg-white" }),
      /* @__PURE__ */ e.jsx(c.DialogFooter, { children: /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", onClick: () => h(null), children: n("Close") }) })
    ] }) }),
    /* @__PURE__ */ e.jsx(ds, { api: t, form: r, notification: g, onClose: () => p(null) })
  ] });
}
function G({ at: t, label: r, value: a, placeholder: s, onChange: i }) {
  const l = A.useId();
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(c.Label, { htmlFor: l, children: r }),
    /* @__PURE__ */ e.jsx(D, { path: t, children: (d) => /* @__PURE__ */ e.jsx(c.Input, { id: l, ...d, value: a, placeholder: s, onChange: (f) => i(f.target.value) }) })
  ] });
}
function ds({ api: t, form: r, notification: a, onClose: s }) {
  const [i, l] = A.useState(""), [d, f] = A.useState(!1), [u, o] = A.useState("");
  A.useEffect(() => o(""), [a]);
  const h = async () => {
    f(!0), o("");
    try {
      await t.request("admin/notifications/test", "POST", { formId: r.id, notificationId: a.id, to: i }), c.toast.success(P(n("Test email sent to %s."), i)), s();
    } catch (g) {
      o(Be(g));
    } finally {
      f(!1);
    }
  };
  return /* @__PURE__ */ e.jsx(c.Dialog, { open: a !== null, onOpenChange: (g) => !g && s(), children: /* @__PURE__ */ e.jsxs(c.DialogContent, { children: [
    /* @__PURE__ */ e.jsxs(c.DialogHeader, { children: [
      /* @__PURE__ */ e.jsx(c.DialogTitle, { children: n("Send a test email") }),
      /* @__PURE__ */ e.jsx(c.DialogDescription, { children: n("Uses the published version of this email, with sample answers. Publish first to test your latest changes.") })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsx(c.Label, { htmlFor: "cf-test-to", children: n("Send the test to") }),
      /* @__PURE__ */ e.jsx(c.Input, { id: "cf-test-to", type: "email", placeholder: "you@example.com", value: i, onChange: (g) => l(g.target.value) })
    ] }),
    u && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", role: "alert", children: u }),
    /* @__PURE__ */ e.jsxs(c.DialogFooter, { children: [
      /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", onClick: s, children: n("Cancel") }),
      /* @__PURE__ */ e.jsx(c.Button, { disabled: d || !i.includes("@") || r.version < 1, onClick: () => {
        h();
      }, children: n("Send test") })
    ] })
  ] }) });
}
const us = {
  primary: "#3390ec",
  headerBackground: "#ffffff",
  headerText: "#000000",
  chatBackground: "#dbe6ee",
  botBubbleBackground: "#ffffff",
  textColor: "#000000",
  userBubbleBackground: "#e1fec6",
  userTextColor: "#000000"
}, Mt = () => [
  { id: "sky", label: n("Sky"), theme: "light", wallpaper: "doodle", colors: { ...us, primary: "#2271b1" } },
  { id: "meadow", label: n("Meadow"), theme: "light", wallpaper: "doodle", colors: { primary: "#008069", headerBackground: "#008069", headerText: "#ffffff", chatBackground: "#efe7de", botBubbleBackground: "#ffffff", textColor: "#111b21", userBubbleBackground: "#d9fdd3", userTextColor: "#111b21" } },
  { id: "lavender", label: n("Lavender"), theme: "light", wallpaper: "gradient", colors: { primary: "#6a46ff", headerBackground: "#ffffff", headerText: "#1e1b3a", chatBackground: "#ece8ff", botBubbleBackground: "#ffffff", textColor: "#1e1b3a", userBubbleBackground: "#6a46ff", userTextColor: "#ffffff" } },
  { id: "sunset", label: n("Sunset"), theme: "light", wallpaper: "dots", colors: { primary: "#c2410c", headerBackground: "#fff4ec", headerText: "#3a1d0e", chatBackground: "#fde6d5", botBubbleBackground: "#ffffff", textColor: "#3a1d0e", userBubbleBackground: "#c2410c", userTextColor: "#ffffff" } },
  { id: "graphite", label: n("Graphite"), theme: "light", wallpaper: "none", colors: { primary: "#18181b", headerBackground: "#ffffff", headerText: "#18181b", chatBackground: "#f4f4f5", botBubbleBackground: "#ffffff", textColor: "#18181b", userBubbleBackground: "#18181b", userTextColor: "#ffffff" } },
  { id: "night", label: n("Night"), theme: "dark", wallpaper: "doodle", colors: { primary: "#5eb5f7", headerBackground: "#17212b", headerText: "#f5f5f5", chatBackground: "#0e1621", botBubbleBackground: "#182533", textColor: "#f5f5f5", userBubbleBackground: "#2b5278", userTextColor: "#ffffff" } }
];
function fs(t, r) {
  return { ...t, ...r.colors, style: "messaging", theme: r.theme, wallpaper: r.wallpaper };
}
function hs({ form: t, onChange: r }) {
  const a = t.settings.appearance ?? {}, s = Mt().find((i) => a.style === "messaging" && Object.entries(i.colors).every(([l, d]) => a[l] === d));
  return /* @__PURE__ */ e.jsxs(c.Card, { children: [
    /* @__PURE__ */ e.jsxs(c.CardHeader, { children: [
      /* @__PURE__ */ e.jsx(c.CardTitle, { children: n("Palettes") }),
      /* @__PURE__ */ e.jsx(c.CardDescription, { children: n("A ready-made Messaging look. You can still change any colour below.") })
    ] }),
    /* @__PURE__ */ e.jsx(c.CardContent, { className: "cf:grid cf:grid-cols-2 cf:gap-3 cf:sm:grid-cols-3", children: Mt().map((i) => /* @__PURE__ */ e.jsxs(
      "button",
      {
        type: "button",
        "aria-pressed": s?.id === i.id,
        onClick: () => r({ ...t, settings: { ...t.settings, appearance: fs(a, i) } }),
        className: "cf:flex cf:flex-col cf:gap-2 cf:rounded-lg cf:border cf:p-3 cf:text-left cf:hover:bg-accent cf:disabled:pointer-events-none cf:disabled:opacity-50 cf:aria-pressed:border-primary cf:aria-pressed:ring-1 cf:aria-pressed:ring-primary",
        children: [
          /* @__PURE__ */ e.jsxs("span", { className: "cf:flex cf:h-10 cf:overflow-hidden cf:rounded-md cf:border", "aria-hidden": "true", children: [
            /* @__PURE__ */ e.jsx("span", { className: "cf:flex-1", style: { background: i.colors.headerBackground } }),
            /* @__PURE__ */ e.jsx("span", { className: "cf:flex-1", style: { background: i.colors.chatBackground } }),
            /* @__PURE__ */ e.jsx("span", { className: "cf:flex-1", style: { background: i.colors.userBubbleBackground } }),
            /* @__PURE__ */ e.jsx("span", { className: "cf:flex-1", style: { background: i.colors.primary } })
          ] }),
          /* @__PURE__ */ e.jsxs("span", { className: "cf:flex cf:items-center cf:justify-between cf:text-sm cf:font-medium", children: [
            i.label,
            s?.id === i.id && /* @__PURE__ */ e.jsx(Gn, { className: "cf:size-4", "aria-hidden": "true" })
          ] })
        ]
      },
      i.id
    )) })
  ] });
}
function Pt({ form: t, group: r, defaults: a, languages: s, locale: i, timezone: l, onChange: d }) {
  return /* @__PURE__ */ e.jsx("div", { className: "cf:flex cf:flex-col cf:gap-4", children: es(r, a, s, i, l).map(({ heading: f, settings: u }) => /* @__PURE__ */ e.jsxs(c.Card, { children: [
    /* @__PURE__ */ e.jsx(c.CardHeader, { children: /* @__PURE__ */ e.jsx(c.CardTitle, { children: f }) }),
    /* @__PURE__ */ e.jsx(c.CardContent, { className: "cf:grid cf:gap-4 cf:sm:grid-cols-2", children: u.filter((o) => o.when?.(t) ?? !0).map((o) => /* @__PURE__ */ e.jsx(Ne, { target: t, setting: o, onChange: d }, o.path)) })
  ] }, f)) });
}
var ce = {}, Ue, Lt;
function gs() {
  return Lt || (Lt = 1, Ue = function() {
    return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
  }), Ue;
}
var Oe = {}, Y = {}, Rt;
function Z() {
  if (Rt) return Y;
  Rt = 1;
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
  return Y.getSymbolSize = function(s) {
    if (!s) throw new Error('"version" cannot be null or undefined');
    if (s < 1 || s > 40) throw new Error('"version" should be in range from 1 to 40');
    return s * 4 + 17;
  }, Y.getSymbolTotalCodewords = function(s) {
    return r[s];
  }, Y.getBCHDigit = function(a) {
    let s = 0;
    for (; a !== 0; )
      s++, a >>>= 1;
    return s;
  }, Y.setToSJISFunction = function(s) {
    if (typeof s != "function")
      throw new Error('"toSJISFunc" is not a valid function.');
    t = s;
  }, Y.isKanjiModeEnabled = function() {
    return typeof t < "u";
  }, Y.toSJIS = function(s) {
    return t(s);
  }, Y;
}
var Ve = {}, Dt;
function St() {
  return Dt || (Dt = 1, (function(t) {
    t.L = { bit: 1 }, t.M = { bit: 0 }, t.Q = { bit: 3 }, t.H = { bit: 2 };
    function r(a) {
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
    }, t.from = function(s, i) {
      if (t.isValid(s))
        return s;
      try {
        return r(s);
      } catch {
        return i;
      }
    };
  })(Ve)), Ve;
}
var ze, Ft;
function ms() {
  if (Ft) return ze;
  Ft = 1;
  function t() {
    this.buffer = [], this.length = 0;
  }
  return t.prototype = {
    get: function(r) {
      const a = Math.floor(r / 8);
      return (this.buffer[a] >>> 7 - r % 8 & 1) === 1;
    },
    put: function(r, a) {
      for (let s = 0; s < a; s++)
        this.putBit((r >>> a - s - 1 & 1) === 1);
    },
    getLengthInBits: function() {
      return this.length;
    },
    putBit: function(r) {
      const a = Math.floor(this.length / 8);
      this.buffer.length <= a && this.buffer.push(0), r && (this.buffer[a] |= 128 >>> this.length % 8), this.length++;
    }
  }, ze = t, ze;
}
var He, qt;
function ps() {
  if (qt) return He;
  qt = 1;
  function t(r) {
    if (!r || r < 1)
      throw new Error("BitMatrix size must be defined and greater than 0");
    this.size = r, this.data = new Uint8Array(r * r), this.reservedBit = new Uint8Array(r * r);
  }
  return t.prototype.set = function(r, a, s, i) {
    const l = r * this.size + a;
    this.data[l] = s, i && (this.reservedBit[l] = !0);
  }, t.prototype.get = function(r, a) {
    return this.data[r * this.size + a];
  }, t.prototype.xor = function(r, a, s) {
    this.data[r * this.size + a] ^= s;
  }, t.prototype.isReserved = function(r, a) {
    return this.reservedBit[r * this.size + a];
  }, He = t, He;
}
var Ke = {}, Ut;
function bs() {
  return Ut || (Ut = 1, (function(t) {
    const r = Z().getSymbolSize;
    t.getRowColCoords = function(s) {
      if (s === 1) return [];
      const i = Math.floor(s / 7) + 2, l = r(s), d = l === 145 ? 26 : Math.ceil((l - 13) / (2 * i - 2)) * 2, f = [l - 7];
      for (let u = 1; u < i - 1; u++)
        f[u] = f[u - 1] - d;
      return f.push(6), f.reverse();
    }, t.getPositions = function(s) {
      const i = [], l = t.getRowColCoords(s), d = l.length;
      for (let f = 0; f < d; f++)
        for (let u = 0; u < d; u++)
          f === 0 && u === 0 || // top-left
          f === 0 && u === d - 1 || // bottom-left
          f === d - 1 && u === 0 || i.push([l[f], l[u]]);
      return i;
    };
  })(Ke)), Ke;
}
var We = {}, Ot;
function xs() {
  if (Ot) return We;
  Ot = 1;
  const t = Z().getSymbolSize, r = 7;
  return We.getPositions = function(s) {
    const i = t(s);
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
function ys() {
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
      const l = i.size;
      let d = 0, f = 0, u = 0, o = null, h = null;
      for (let g = 0; g < l; g++) {
        f = u = 0, o = h = null;
        for (let p = 0; p < l; p++) {
          let b = i.get(g, p);
          b === o ? f++ : (f >= 5 && (d += r.N1 + (f - 5)), o = b, f = 1), b = i.get(p, g), b === h ? u++ : (u >= 5 && (d += r.N1 + (u - 5)), h = b, u = 1);
        }
        f >= 5 && (d += r.N1 + (f - 5)), u >= 5 && (d += r.N1 + (u - 5));
      }
      return d;
    }, t.getPenaltyN2 = function(i) {
      const l = i.size;
      let d = 0;
      for (let f = 0; f < l - 1; f++)
        for (let u = 0; u < l - 1; u++) {
          const o = i.get(f, u) + i.get(f, u + 1) + i.get(f + 1, u) + i.get(f + 1, u + 1);
          (o === 4 || o === 0) && d++;
        }
      return d * r.N2;
    }, t.getPenaltyN3 = function(i) {
      const l = i.size;
      let d = 0, f = 0, u = 0;
      for (let o = 0; o < l; o++) {
        f = u = 0;
        for (let h = 0; h < l; h++)
          f = f << 1 & 2047 | i.get(o, h), h >= 10 && (f === 1488 || f === 93) && d++, u = u << 1 & 2047 | i.get(h, o), h >= 10 && (u === 1488 || u === 93) && d++;
      }
      return d * r.N3;
    }, t.getPenaltyN4 = function(i) {
      let l = 0;
      const d = i.data.length;
      for (let u = 0; u < d; u++) l += i.data[u];
      return Math.abs(Math.ceil(l * 100 / d / 5) - 10) * r.N4;
    };
    function a(s, i, l) {
      switch (s) {
        case t.Patterns.PATTERN000:
          return (i + l) % 2 === 0;
        case t.Patterns.PATTERN001:
          return i % 2 === 0;
        case t.Patterns.PATTERN010:
          return l % 3 === 0;
        case t.Patterns.PATTERN011:
          return (i + l) % 3 === 0;
        case t.Patterns.PATTERN100:
          return (Math.floor(i / 2) + Math.floor(l / 3)) % 2 === 0;
        case t.Patterns.PATTERN101:
          return i * l % 2 + i * l % 3 === 0;
        case t.Patterns.PATTERN110:
          return (i * l % 2 + i * l % 3) % 2 === 0;
        case t.Patterns.PATTERN111:
          return (i * l % 3 + (i + l) % 2) % 2 === 0;
        default:
          throw new Error("bad maskPattern:" + s);
      }
    }
    t.applyMask = function(i, l) {
      const d = l.size;
      for (let f = 0; f < d; f++)
        for (let u = 0; u < d; u++)
          l.isReserved(u, f) || l.xor(u, f, a(i, u, f));
    }, t.getBestMask = function(i, l) {
      const d = Object.keys(t.Patterns).length;
      let f = 0, u = 1 / 0;
      for (let o = 0; o < d; o++) {
        l(o), t.applyMask(o, i);
        const h = t.getPenaltyN1(i) + t.getPenaltyN2(i) + t.getPenaltyN3(i) + t.getPenaltyN4(i);
        t.applyMask(o, i), h < u && (u = h, f = o);
      }
      return f;
    };
  })(Ye)), Ye;
}
var we = {}, zt;
function Bn() {
  if (zt) return we;
  zt = 1;
  const t = St(), r = [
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
  return we.getBlocksCount = function(i, l) {
    switch (l) {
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
  }, we.getTotalCodewordsCount = function(i, l) {
    switch (l) {
      case t.L:
        return a[(i - 1) * 4 + 0];
      case t.M:
        return a[(i - 1) * 4 + 1];
      case t.Q:
        return a[(i - 1) * 4 + 2];
      case t.H:
        return a[(i - 1) * 4 + 3];
      default:
        return;
    }
  }, we;
}
var Je = {}, me = {}, Ht;
function vs() {
  if (Ht) return me;
  Ht = 1;
  const t = new Uint8Array(512), r = new Uint8Array(256);
  return (function() {
    let s = 1;
    for (let i = 0; i < 255; i++)
      t[i] = s, r[s] = i, s <<= 1, s & 256 && (s ^= 285);
    for (let i = 255; i < 512; i++)
      t[i] = t[i - 255];
  })(), me.log = function(s) {
    if (s < 1) throw new Error("log(" + s + ")");
    return r[s];
  }, me.exp = function(s) {
    return t[s];
  }, me.mul = function(s, i) {
    return s === 0 || i === 0 ? 0 : t[r[s] + r[i]];
  }, me;
}
var Kt;
function js() {
  return Kt || (Kt = 1, (function(t) {
    const r = vs();
    t.mul = function(s, i) {
      const l = new Uint8Array(s.length + i.length - 1);
      for (let d = 0; d < s.length; d++)
        for (let f = 0; f < i.length; f++)
          l[d + f] ^= r.mul(s[d], i[f]);
      return l;
    }, t.mod = function(s, i) {
      let l = new Uint8Array(s);
      for (; l.length - i.length >= 0; ) {
        const d = l[0];
        for (let u = 0; u < i.length; u++)
          l[u] ^= r.mul(i[u], d);
        let f = 0;
        for (; f < l.length && l[f] === 0; ) f++;
        l = l.slice(f);
      }
      return l;
    }, t.generateECPolynomial = function(s) {
      let i = new Uint8Array([1]);
      for (let l = 0; l < s; l++)
        i = t.mul(i, new Uint8Array([1, r.exp(l)]));
      return i;
    };
  })(Je)), Je;
}
var Ge, Wt;
function ws() {
  if (Wt) return Ge;
  Wt = 1;
  const t = js();
  function r(a) {
    this.genPoly = void 0, this.degree = a, this.degree && this.initialize(this.degree);
  }
  return r.prototype.initialize = function(s) {
    this.degree = s, this.genPoly = t.generateECPolynomial(this.degree);
  }, r.prototype.encode = function(s) {
    if (!this.genPoly)
      throw new Error("Encoder not initialized");
    const i = new Uint8Array(s.length + this.degree);
    i.set(s);
    const l = t.mod(i, this.genPoly), d = this.degree - l.length;
    if (d > 0) {
      const f = new Uint8Array(this.degree);
      return f.set(l, d), f;
    }
    return l;
  }, Ge = r, Ge;
}
var Qe = {}, Xe = {}, Ze = {}, Yt;
function An() {
  return Yt || (Yt = 1, Ze.isValid = function(r) {
    return !isNaN(r) && r >= 1 && r <= 40;
  }), Ze;
}
var V = {}, Jt;
function _n() {
  if (Jt) return V;
  Jt = 1;
  const t = "[0-9]+", r = "[A-Z $%*+\\-./:]+";
  let a = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
  a = a.replace(/u/g, "\\u");
  const s = "(?:(?![A-Z0-9 $%*+\\-./:]|" + a + `)(?:.|[\r
]))+`;
  V.KANJI = new RegExp(a, "g"), V.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g"), V.BYTE = new RegExp(s, "g"), V.NUMERIC = new RegExp(t, "g"), V.ALPHANUMERIC = new RegExp(r, "g");
  const i = new RegExp("^" + a + "$"), l = new RegExp("^" + t + "$"), d = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
  return V.testKanji = function(u) {
    return i.test(u);
  }, V.testNumeric = function(u) {
    return l.test(u);
  }, V.testAlphanumeric = function(u) {
    return d.test(u);
  }, V;
}
var Gt;
function ee() {
  return Gt || (Gt = 1, (function(t) {
    const r = An(), a = _n();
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
      if (!r.isValid(d))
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
    function s(i) {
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
    t.from = function(l, d) {
      if (t.isValid(l))
        return l;
      try {
        return s(l);
      } catch {
        return d;
      }
    };
  })(Xe)), Xe;
}
var Qt;
function ks() {
  return Qt || (Qt = 1, (function(t) {
    const r = Z(), a = Bn(), s = St(), i = ee(), l = An(), d = 7973, f = r.getBCHDigit(d);
    function u(p, b, x) {
      for (let I = 1; I <= 40; I++)
        if (b <= t.getCapacity(I, x, p))
          return I;
    }
    function o(p, b) {
      return i.getCharCountIndicator(p, b) + 4;
    }
    function h(p, b) {
      let x = 0;
      return p.forEach(function(I) {
        const v = o(I.mode, b);
        x += v + I.getBitsLength();
      }), x;
    }
    function g(p, b) {
      for (let x = 1; x <= 40; x++)
        if (h(p, x) <= t.getCapacity(x, b, i.MIXED))
          return x;
    }
    t.from = function(b, x) {
      return l.isValid(b) ? parseInt(b, 10) : x;
    }, t.getCapacity = function(b, x, I) {
      if (!l.isValid(b))
        throw new Error("Invalid QR Code version");
      typeof I > "u" && (I = i.BYTE);
      const v = r.getSymbolTotalCodewords(b), m = a.getTotalCodewordsCount(b, x), y = (v - m) * 8;
      if (I === i.MIXED) return y;
      const j = y - o(I, b);
      switch (I) {
        case i.NUMERIC:
          return Math.floor(j / 10 * 3);
        case i.ALPHANUMERIC:
          return Math.floor(j / 11 * 2);
        case i.KANJI:
          return Math.floor(j / 13);
        case i.BYTE:
        default:
          return Math.floor(j / 8);
      }
    }, t.getBestVersionForData = function(b, x) {
      let I;
      const v = s.from(x, s.M);
      if (Array.isArray(b)) {
        if (b.length > 1)
          return g(b, v);
        if (b.length === 0)
          return 1;
        I = b[0];
      } else
        I = b;
      return u(I.mode, I.getLength(), v);
    }, t.getEncodedBits = function(b) {
      if (!l.isValid(b) || b < 7)
        throw new Error("Invalid QR Code version");
      let x = b << 12;
      for (; r.getBCHDigit(x) - f >= 0; )
        x ^= d << r.getBCHDigit(x) - f;
      return b << 12 | x;
    };
  })(Qe)), Qe;
}
var et = {}, Xt;
function Cs() {
  if (Xt) return et;
  Xt = 1;
  const t = Z(), r = 1335, a = 21522, s = t.getBCHDigit(r);
  return et.getEncodedBits = function(l, d) {
    const f = l.bit << 3 | d;
    let u = f << 10;
    for (; t.getBCHDigit(u) - s >= 0; )
      u ^= r << t.getBCHDigit(u) - s;
    return (f << 10 | u) ^ a;
  }, et;
}
var tt = {}, nt, Zt;
function Ss() {
  if (Zt) return nt;
  Zt = 1;
  const t = ee();
  function r(a) {
    this.mode = t.NUMERIC, this.data = a.toString();
  }
  return r.getBitsLength = function(s) {
    return 10 * Math.floor(s / 3) + (s % 3 ? s % 3 * 3 + 1 : 0);
  }, r.prototype.getLength = function() {
    return this.data.length;
  }, r.prototype.getBitsLength = function() {
    return r.getBitsLength(this.data.length);
  }, r.prototype.write = function(s) {
    let i, l, d;
    for (i = 0; i + 3 <= this.data.length; i += 3)
      l = this.data.substr(i, 3), d = parseInt(l, 10), s.put(d, 10);
    const f = this.data.length - i;
    f > 0 && (l = this.data.substr(i), d = parseInt(l, 10), s.put(d, f * 3 + 1));
  }, nt = r, nt;
}
var at, en;
function Ns() {
  if (en) return at;
  en = 1;
  const t = ee(), r = [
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
  return a.getBitsLength = function(i) {
    return 11 * Math.floor(i / 2) + 6 * (i % 2);
  }, a.prototype.getLength = function() {
    return this.data.length;
  }, a.prototype.getBitsLength = function() {
    return a.getBitsLength(this.data.length);
  }, a.prototype.write = function(i) {
    let l;
    for (l = 0; l + 2 <= this.data.length; l += 2) {
      let d = r.indexOf(this.data[l]) * 45;
      d += r.indexOf(this.data[l + 1]), i.put(d, 11);
    }
    this.data.length % 2 && i.put(r.indexOf(this.data[l]), 6);
  }, at = a, at;
}
var st, tn;
function Ts() {
  if (tn) return st;
  tn = 1;
  const t = ee();
  function r(a) {
    this.mode = t.BYTE, typeof a == "string" ? this.data = new TextEncoder().encode(a) : this.data = new Uint8Array(a);
  }
  return r.getBitsLength = function(s) {
    return s * 8;
  }, r.prototype.getLength = function() {
    return this.data.length;
  }, r.prototype.getBitsLength = function() {
    return r.getBitsLength(this.data.length);
  }, r.prototype.write = function(a) {
    for (let s = 0, i = this.data.length; s < i; s++)
      a.put(this.data[s], 8);
  }, st = r, st;
}
var it, nn;
function Es() {
  if (nn) return it;
  nn = 1;
  const t = ee(), r = Z();
  function a(s) {
    this.mode = t.KANJI, this.data = s;
  }
  return a.getBitsLength = function(i) {
    return i * 13;
  }, a.prototype.getLength = function() {
    return this.data.length;
  }, a.prototype.getBitsLength = function() {
    return a.getBitsLength(this.data.length);
  }, a.prototype.write = function(s) {
    let i;
    for (i = 0; i < this.data.length; i++) {
      let l = r.toSJIS(this.data[i]);
      if (l >= 33088 && l <= 40956)
        l -= 33088;
      else if (l >= 57408 && l <= 60351)
        l -= 49472;
      else
        throw new Error(
          "Invalid SJIS character: " + this.data[i] + `
Make sure your charset is UTF-8`
        );
      l = (l >>> 8 & 255) * 192 + (l & 255), s.put(l, 13);
    }
  }, it = a, it;
}
var rt = { exports: {} }, an;
function Is() {
  return an || (an = 1, (function(t) {
    var r = {
      single_source_shortest_paths: function(a, s, i) {
        var l = {}, d = {};
        d[s] = 0;
        var f = r.PriorityQueue.make();
        f.push(s, 0);
        for (var u, o, h, g, p, b, x, I, v; !f.empty(); ) {
          u = f.pop(), o = u.value, g = u.cost, p = a[o] || {};
          for (h in p)
            p.hasOwnProperty(h) && (b = p[h], x = g + b, I = d[h], v = typeof d[h] > "u", (v || I > x) && (d[h] = x, f.push(h, x), l[h] = o));
        }
        if (typeof i < "u" && typeof d[i] > "u") {
          var m = ["Could not find a path from ", s, " to ", i, "."].join("");
          throw new Error(m);
        }
        return l;
      },
      extract_shortest_path_from_predecessor_list: function(a, s) {
        for (var i = [], l = s; l; )
          i.push(l), a[l], l = a[l];
        return i.reverse(), i;
      },
      find_path: function(a, s, i) {
        var l = r.single_source_shortest_paths(a, s, i);
        return r.extract_shortest_path_from_predecessor_list(
          l,
          i
        );
      },
      /**
       * A very naive priority queue implementation.
       */
      PriorityQueue: {
        make: function(a) {
          var s = r.PriorityQueue, i = {}, l;
          a = a || {};
          for (l in s)
            s.hasOwnProperty(l) && (i[l] = s[l]);
          return i.queue = [], i.sorter = a.sorter || s.default_sorter, i;
        },
        default_sorter: function(a, s) {
          return a.cost - s.cost;
        },
        /**
         * Add a new item to the queue and ensure the highest priority element
         * is at the front of the queue.
         */
        push: function(a, s) {
          var i = { value: a, cost: s };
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
var sn;
function Bs() {
  return sn || (sn = 1, (function(t) {
    const r = ee(), a = Ss(), s = Ns(), i = Ts(), l = Es(), d = _n(), f = Z(), u = Is();
    function o(m) {
      return unescape(encodeURIComponent(m)).length;
    }
    function h(m, y, j) {
      const C = [];
      let S;
      for (; (S = m.exec(j)) !== null; )
        C.push({
          data: S[0],
          index: S.index,
          mode: y,
          length: S[0].length
        });
      return C;
    }
    function g(m) {
      const y = h(d.NUMERIC, r.NUMERIC, m), j = h(d.ALPHANUMERIC, r.ALPHANUMERIC, m);
      let C, S;
      return f.isKanjiModeEnabled() ? (C = h(d.BYTE, r.BYTE, m), S = h(d.KANJI, r.KANJI, m)) : (C = h(d.BYTE_KANJI, r.BYTE, m), S = []), y.concat(j, C, S).sort(function(N, T) {
        return N.index - T.index;
      }).map(function(N) {
        return {
          data: N.data,
          mode: N.mode,
          length: N.length
        };
      });
    }
    function p(m, y) {
      switch (y) {
        case r.NUMERIC:
          return a.getBitsLength(m);
        case r.ALPHANUMERIC:
          return s.getBitsLength(m);
        case r.KANJI:
          return l.getBitsLength(m);
        case r.BYTE:
          return i.getBitsLength(m);
      }
    }
    function b(m) {
      return m.reduce(function(y, j) {
        const C = y.length - 1 >= 0 ? y[y.length - 1] : null;
        return C && C.mode === j.mode ? (y[y.length - 1].data += j.data, y) : (y.push(j), y);
      }, []);
    }
    function x(m) {
      const y = [];
      for (let j = 0; j < m.length; j++) {
        const C = m[j];
        switch (C.mode) {
          case r.NUMERIC:
            y.push([
              C,
              { data: C.data, mode: r.ALPHANUMERIC, length: C.length },
              { data: C.data, mode: r.BYTE, length: C.length }
            ]);
            break;
          case r.ALPHANUMERIC:
            y.push([
              C,
              { data: C.data, mode: r.BYTE, length: C.length }
            ]);
            break;
          case r.KANJI:
            y.push([
              C,
              { data: C.data, mode: r.BYTE, length: o(C.data) }
            ]);
            break;
          case r.BYTE:
            y.push([
              { data: C.data, mode: r.BYTE, length: o(C.data) }
            ]);
        }
      }
      return y;
    }
    function I(m, y) {
      const j = {}, C = { start: {} };
      let S = ["start"];
      for (let E = 0; E < m.length; E++) {
        const N = m[E], T = [];
        for (let k = 0; k < N.length; k++) {
          const _ = N[k], $ = "" + E + k;
          T.push($), j[$] = { node: _, lastCount: 0 }, C[$] = {};
          for (let B = 0; B < S.length; B++) {
            const M = S[B];
            j[M] && j[M].node.mode === _.mode ? (C[M][$] = p(j[M].lastCount + _.length, _.mode) - p(j[M].lastCount, _.mode), j[M].lastCount += _.length) : (j[M] && (j[M].lastCount = _.length), C[M][$] = p(_.length, _.mode) + 4 + r.getCharCountIndicator(_.mode, y));
          }
        }
        S = T;
      }
      for (let E = 0; E < S.length; E++)
        C[S[E]].end = 0;
      return { map: C, table: j };
    }
    function v(m, y) {
      let j;
      const C = r.getBestModeForData(m);
      if (j = r.from(y, C), j !== r.BYTE && j.bit < C.bit)
        throw new Error('"' + m + '" cannot be encoded with mode ' + r.toString(j) + `.
 Suggested mode is: ` + r.toString(C));
      switch (j === r.KANJI && !f.isKanjiModeEnabled() && (j = r.BYTE), j) {
        case r.NUMERIC:
          return new a(m);
        case r.ALPHANUMERIC:
          return new s(m);
        case r.KANJI:
          return new l(m);
        case r.BYTE:
          return new i(m);
      }
    }
    t.fromArray = function(y) {
      return y.reduce(function(j, C) {
        return typeof C == "string" ? j.push(v(C, null)) : C.data && j.push(v(C.data, C.mode)), j;
      }, []);
    }, t.fromString = function(y, j) {
      const C = g(y, f.isKanjiModeEnabled()), S = x(C), E = I(S, j), N = u.find_path(E.map, "start", "end"), T = [];
      for (let k = 1; k < N.length - 1; k++)
        T.push(E.table[N[k]].node);
      return t.fromArray(b(T));
    }, t.rawSplit = function(y) {
      return t.fromArray(
        g(y, f.isKanjiModeEnabled())
      );
    };
  })(tt)), tt;
}
var rn;
function As() {
  if (rn) return Oe;
  rn = 1;
  const t = Z(), r = St(), a = ms(), s = ps(), i = bs(), l = xs(), d = ys(), f = Bn(), u = ws(), o = ks(), h = Cs(), g = ee(), p = Bs();
  function b(E, N) {
    const T = E.size, k = l.getPositions(N);
    for (let _ = 0; _ < k.length; _++) {
      const $ = k[_][0], B = k[_][1];
      for (let M = -1; M <= 7; M++)
        if (!($ + M <= -1 || T <= $ + M))
          for (let L = -1; L <= 7; L++)
            B + L <= -1 || T <= B + L || (M >= 0 && M <= 6 && (L === 0 || L === 6) || L >= 0 && L <= 6 && (M === 0 || M === 6) || M >= 2 && M <= 4 && L >= 2 && L <= 4 ? E.set($ + M, B + L, !0, !0) : E.set($ + M, B + L, !1, !0));
    }
  }
  function x(E) {
    const N = E.size;
    for (let T = 8; T < N - 8; T++) {
      const k = T % 2 === 0;
      E.set(T, 6, k, !0), E.set(6, T, k, !0);
    }
  }
  function I(E, N) {
    const T = i.getPositions(N);
    for (let k = 0; k < T.length; k++) {
      const _ = T[k][0], $ = T[k][1];
      for (let B = -2; B <= 2; B++)
        for (let M = -2; M <= 2; M++)
          B === -2 || B === 2 || M === -2 || M === 2 || B === 0 && M === 0 ? E.set(_ + B, $ + M, !0, !0) : E.set(_ + B, $ + M, !1, !0);
    }
  }
  function v(E, N) {
    const T = E.size, k = o.getEncodedBits(N);
    let _, $, B;
    for (let M = 0; M < 18; M++)
      _ = Math.floor(M / 3), $ = M % 3 + T - 8 - 3, B = (k >> M & 1) === 1, E.set(_, $, B, !0), E.set($, _, B, !0);
  }
  function m(E, N, T) {
    const k = E.size, _ = h.getEncodedBits(N, T);
    let $, B;
    for ($ = 0; $ < 15; $++)
      B = (_ >> $ & 1) === 1, $ < 6 ? E.set($, 8, B, !0) : $ < 8 ? E.set($ + 1, 8, B, !0) : E.set(k - 15 + $, 8, B, !0), $ < 8 ? E.set(8, k - $ - 1, B, !0) : $ < 9 ? E.set(8, 15 - $ - 1 + 1, B, !0) : E.set(8, 15 - $ - 1, B, !0);
    E.set(k - 8, 8, 1, !0);
  }
  function y(E, N) {
    const T = E.size;
    let k = -1, _ = T - 1, $ = 7, B = 0;
    for (let M = T - 1; M > 0; M -= 2)
      for (M === 6 && M--; ; ) {
        for (let L = 0; L < 2; L++)
          if (!E.isReserved(_, M - L)) {
            let U = !1;
            B < N.length && (U = (N[B] >>> $ & 1) === 1), E.set(_, M - L, U), $--, $ === -1 && (B++, $ = 7);
          }
        if (_ += k, _ < 0 || T <= _) {
          _ -= k, k = -k;
          break;
        }
      }
  }
  function j(E, N, T) {
    const k = new a();
    T.forEach(function(L) {
      k.put(L.mode.bit, 4), k.put(L.getLength(), g.getCharCountIndicator(L.mode, E)), L.write(k);
    });
    const _ = t.getSymbolTotalCodewords(E), $ = f.getTotalCodewordsCount(E, N), B = (_ - $) * 8;
    for (k.getLengthInBits() + 4 <= B && k.put(0, 4); k.getLengthInBits() % 8 !== 0; )
      k.putBit(0);
    const M = (B - k.getLengthInBits()) / 8;
    for (let L = 0; L < M; L++)
      k.put(L % 2 ? 17 : 236, 8);
    return C(k, E, N);
  }
  function C(E, N, T) {
    const k = t.getSymbolTotalCodewords(N), _ = f.getTotalCodewordsCount(N, T), $ = k - _, B = f.getBlocksCount(N, T), M = k % B, L = B - M, U = Math.floor(k / B), W = Math.floor($ / B), $e = W + 1, te = U - W, Me = new u(te);
    let ne = 0;
    const ae = new Array(B), ye = new Array(B);
    let he = 0;
    const Pe = new Uint8Array(E.buffer);
    for (let se = 0; se < B; se++) {
      const Le = se < L ? W : $e;
      ae[se] = Pe.slice(ne, ne + Le), ye[se] = Me.encode(ae[se]), ne += Le, he = Math.max(he, Le);
    }
    const w = new Uint8Array(k);
    let R = 0, F, q;
    for (F = 0; F < he; F++)
      for (q = 0; q < B; q++)
        F < ae[q].length && (w[R++] = ae[q][F]);
    for (F = 0; F < te; F++)
      for (q = 0; q < B; q++)
        w[R++] = ye[q][F];
    return w;
  }
  function S(E, N, T, k) {
    let _;
    if (Array.isArray(E))
      _ = p.fromArray(E);
    else if (typeof E == "string") {
      let U = N;
      if (!U) {
        const W = p.rawSplit(E);
        U = o.getBestVersionForData(W, T);
      }
      _ = p.fromString(E, U || 40);
    } else
      throw new Error("Invalid data");
    const $ = o.getBestVersionForData(_, T);
    if (!$)
      throw new Error("The amount of data is too big to be stored in a QR Code");
    if (!N)
      N = $;
    else if (N < $)
      throw new Error(
        `
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: ` + $ + `.
`
      );
    const B = j(N, T, _), M = t.getSymbolSize(N), L = new s(M);
    return b(L, N), x(L), I(L, N), m(L, T, 0), N >= 7 && v(L, N), y(L, B), isNaN(k) && (k = d.getBestMask(
      L,
      m.bind(null, L, T)
    )), d.applyMask(k, L), m(L, T, k), {
      modules: L,
      version: N,
      errorCorrectionLevel: T,
      maskPattern: k,
      segments: _
    };
  }
  return Oe.create = function(N, T) {
    if (typeof N > "u" || N === "")
      throw new Error("No input text");
    let k = r.M, _, $;
    return typeof T < "u" && (k = r.from(T.errorCorrectionLevel, r.M), _ = o.from(T.version), $ = d.from(T.maskPattern), T.toSJISFunc && t.setToSJISFunction(T.toSJISFunc)), S(N, _, k, $);
  }, Oe;
}
var lt = {}, ot = {}, ln;
function $n() {
  return ln || (ln = 1, (function(t) {
    function r(a) {
      if (typeof a == "number" && (a = a.toString()), typeof a != "string")
        throw new Error("Color should be defined as hex string");
      let s = a.slice().replace("#", "").split("");
      if (s.length < 3 || s.length === 5 || s.length > 8)
        throw new Error("Invalid hex color: " + a);
      (s.length === 3 || s.length === 4) && (s = Array.prototype.concat.apply([], s.map(function(l) {
        return [l, l];
      }))), s.length === 6 && s.push("F", "F");
      const i = parseInt(s.join(""), 16);
      return {
        r: i >> 24 & 255,
        g: i >> 16 & 255,
        b: i >> 8 & 255,
        a: i & 255,
        hex: "#" + s.slice(0, 6).join("")
      };
    }
    t.getOptions = function(s) {
      s || (s = {}), s.color || (s.color = {});
      const i = typeof s.margin > "u" || s.margin === null || s.margin < 0 ? 4 : s.margin, l = s.width && s.width >= 21 ? s.width : void 0, d = s.scale || 4;
      return {
        width: l,
        scale: l ? 4 : d,
        margin: i,
        color: {
          dark: r(s.color.dark || "#000000ff"),
          light: r(s.color.light || "#ffffffff")
        },
        type: s.type,
        rendererOpts: s.rendererOpts || {}
      };
    }, t.getScale = function(s, i) {
      return i.width && i.width >= s + i.margin * 2 ? i.width / (s + i.margin * 2) : i.scale;
    }, t.getImageWidth = function(s, i) {
      const l = t.getScale(s, i);
      return Math.floor((s + i.margin * 2) * l);
    }, t.qrToImageData = function(s, i, l) {
      const d = i.modules.size, f = i.modules.data, u = t.getScale(d, l), o = Math.floor((d + l.margin * 2) * u), h = l.margin * u, g = [l.color.light, l.color.dark];
      for (let p = 0; p < o; p++)
        for (let b = 0; b < o; b++) {
          let x = (p * o + b) * 4, I = l.color.light;
          if (p >= h && b >= h && p < o - h && b < o - h) {
            const v = Math.floor((p - h) / u), m = Math.floor((b - h) / u);
            I = g[f[v * d + m] ? 1 : 0];
          }
          s[x++] = I.r, s[x++] = I.g, s[x++] = I.b, s[x] = I.a;
        }
    };
  })(ot)), ot;
}
var on;
function _s() {
  return on || (on = 1, (function(t) {
    const r = $n();
    function a(i, l, d) {
      i.clearRect(0, 0, l.width, l.height), l.style || (l.style = {}), l.height = d, l.width = d, l.style.height = d + "px", l.style.width = d + "px";
    }
    function s() {
      try {
        return document.createElement("canvas");
      } catch {
        throw new Error("You need to specify a canvas element");
      }
    }
    t.render = function(l, d, f) {
      let u = f, o = d;
      typeof u > "u" && (!d || !d.getContext) && (u = d, d = void 0), d || (o = s()), u = r.getOptions(u);
      const h = r.getImageWidth(l.modules.size, u), g = o.getContext("2d"), p = g.createImageData(h, h);
      return r.qrToImageData(p.data, l, u), a(g, o, h), g.putImageData(p, 0, 0), o;
    }, t.renderToDataURL = function(l, d, f) {
      let u = f;
      typeof u > "u" && (!d || !d.getContext) && (u = d, d = void 0), u || (u = {});
      const o = t.render(l, d, u), h = u.type || "image/png", g = u.rendererOpts || {};
      return o.toDataURL(h, g.quality);
    };
  })(lt)), lt;
}
var ct = {}, cn;
function $s() {
  if (cn) return ct;
  cn = 1;
  const t = $n();
  function r(i, l) {
    const d = i.a / 255, f = l + '="' + i.hex + '"';
    return d < 1 ? f + " " + l + '-opacity="' + d.toFixed(2).slice(1) + '"' : f;
  }
  function a(i, l, d) {
    let f = i + l;
    return typeof d < "u" && (f += " " + d), f;
  }
  function s(i, l, d) {
    let f = "", u = 0, o = !1, h = 0;
    for (let g = 0; g < i.length; g++) {
      const p = Math.floor(g % l), b = Math.floor(g / l);
      !p && !o && (o = !0), i[g] ? (h++, g > 0 && p > 0 && i[g - 1] || (f += o ? a("M", p + d, 0.5 + b + d) : a("m", u, 0), u = 0, o = !1), p + 1 < l && i[g + 1] || (f += a("h", h), h = 0)) : u++;
    }
    return f;
  }
  return ct.render = function(l, d, f) {
    const u = t.getOptions(d), o = l.modules.size, h = l.modules.data, g = o + u.margin * 2, p = u.color.light.a ? "<path " + r(u.color.light, "fill") + ' d="M0 0h' + g + "v" + g + 'H0z"/>' : "", b = "<path " + r(u.color.dark, "stroke") + ' d="' + s(h, o, u.margin) + '"/>', x = 'viewBox="0 0 ' + g + " " + g + '"', v = '<svg xmlns="http://www.w3.org/2000/svg" ' + (u.width ? 'width="' + u.width + '" height="' + u.width + '" ' : "") + x + ' shape-rendering="crispEdges">' + p + b + `</svg>
`;
    return typeof f == "function" && f(null, v), v;
  }, ct;
}
var dn;
function Ms() {
  if (dn) return ce;
  dn = 1;
  const t = gs(), r = As(), a = _s(), s = $s();
  function i(l, d, f, u, o) {
    const h = [].slice.call(arguments, 1), g = h.length, p = typeof h[g - 1] == "function";
    if (!p && !t())
      throw new Error("Callback required as last argument");
    if (p) {
      if (g < 2)
        throw new Error("Too few arguments provided");
      g === 2 ? (o = f, f = d, d = u = void 0) : g === 3 && (d.getContext && typeof o > "u" ? (o = u, u = void 0) : (o = u, u = f, f = d, d = void 0));
    } else {
      if (g < 1)
        throw new Error("Too few arguments provided");
      return g === 1 ? (f = d, d = u = void 0) : g === 2 && !d.getContext && (u = f, f = d, d = void 0), new Promise(function(b, x) {
        try {
          const I = r.create(f, u);
          b(l(I, d, u));
        } catch (I) {
          x(I);
        }
      });
    }
    try {
      const b = r.create(f, u);
      o(null, l(b, d, u));
    } catch (b) {
      o(b);
    }
  }
  return ce.create = r.create, ce.toCanvas = i.bind(null, a.render), ce.toDataURL = i.bind(null, a.renderToDataURL), ce.toString = i.bind(null, function(l, d, f) {
    return s.render(l, f);
  }), ce;
}
var Ps = Ms();
function Ls(t) {
  const r = t.settings.display ?? {}, a = r.mode ?? "inline", s = (a === "launcher" || a === "popup") && r.launcher?.position === "left" ? ' position="left"' : "";
  return `<x-chatflow::form :id="${t.id}" mode="${a}"${s} />`;
}
function Rs(t, r) {
  return !t.id || t.version < 1 || !t.slug ? null : `${(r.siteUrl ?? location.origin).replace(/\/+$/, "")}/${(r.fullpageBase ?? "chat").replace(/^\/+|\/+$/g, "")}/${encodeURIComponent(t.slug)}/`;
}
function Ds(t, r, a) {
  const s = new URL(t);
  if (!["https:", "http:"].includes(s.protocol) || s.username || s.password) throw new TypeError("Invalid share URL");
  for (const i of a.steps) {
    const l = r[i.key];
    !["hidden", "calculated", "file_upload", "consent", "statement", "summary", "media"].includes(i.type) && l && l.length <= 2e3 && s.searchParams.set(`cff_prefill[${i.key}]`, l);
  }
  return s.href;
}
const Fs = ["hidden", "calculated", "file_upload", "consent", "statement", "summary", "media", "address"];
function qs({ form: t, config: r }) {
  const a = Rs(t, r), [s, i] = A.useState({}), [l, d] = A.useState(""), f = A.useMemo(() => a ? Ds(a, s, t.schema) : "", [a, s, t.schema]);
  A.useEffect(() => {
    let h = !0;
    return d(""), f && Ps.toDataURL(f, { width: 240, margin: 2, errorCorrectionLevel: "M" }).then((g) => h && d(g)).catch(() => {
    }), () => {
      h = !1;
    };
  }, [f]);
  const u = async (h, g) => {
    try {
      await navigator.clipboard.writeText(h), c.toast.success(g);
    } catch {
      c.toast.error(n("Could not copy. Select the text and copy it instead."));
    }
  }, o = Ls(t);
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    /* @__PURE__ */ e.jsxs(c.Card, { children: [
      /* @__PURE__ */ e.jsxs(c.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(c.CardTitle, { children: n("Link") }),
        /* @__PURE__ */ e.jsx(c.CardDescription, { children: a ? n("The form on its own page.") : n("Publish the form to get its link and QR code.") })
      ] }),
      a && /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-2", children: [
          /* @__PURE__ */ e.jsx(c.Input, { readOnly: !0, value: f, "aria-label": n("Form link"), onFocus: (h) => h.target.select() }),
          /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", onClick: () => {
            u(f, n("Link copied."));
          }, children: [
            /* @__PURE__ */ e.jsx(ut, {}),
            " ",
            n("Copy")
          ] }),
          /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", asChild: !0, children: /* @__PURE__ */ e.jsxs("a", { href: f, target: "_blank", rel: "noopener noreferrer", children: [
            /* @__PURE__ */ e.jsx(xn, {}),
            " ",
            n("Open")
          ] }) })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-wrap cf:items-start cf:gap-6", children: [
          l && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:items-start cf:gap-2", children: [
            /* @__PURE__ */ e.jsx("img", { src: l, width: 160, height: 160, alt: n("QR code for the form link"), className: "cf:rounded-md cf:border cf:bg-white" }),
            /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", size: "sm", asChild: !0, children: /* @__PURE__ */ e.jsxs("a", { href: l, download: "chatflow-qr.png", children: [
              /* @__PURE__ */ e.jsx(Qn, {}),
              " ",
              n("Download QR code")
            ] }) })
          ] }),
          /* @__PURE__ */ e.jsxs("details", { className: "cf:min-w-64 cf:flex-1 cf:text-sm", children: [
            /* @__PURE__ */ e.jsx("summary", { className: "cf:cursor-pointer cf:font-medium", children: n("Prefill answers in the link") }),
            /* @__PURE__ */ e.jsx("p", { className: "cf:my-2 cf:text-xs cf:text-muted-foreground", children: n("Visitors see these as suggested answers they can change. Links end up in browser history and logs: never put personal or secret data in them.") }),
            /* @__PURE__ */ e.jsx("div", { className: "cf:grid cf:gap-3 cf:sm:grid-cols-2", children: t.schema.steps.filter((h) => !Fs.includes(h.type)).map((h) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-prefill-${h.id}`, children: h.label || h.key }),
              /* @__PURE__ */ e.jsx(c.Input, { id: `cf-prefill-${h.id}`, value: s[h.key] ?? "", onChange: (g) => i({ ...s, [h.key]: g.target.value }) })
            ] }, h.id)) })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e.jsxs(c.Card, { children: [
      /* @__PURE__ */ e.jsxs(c.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(c.CardTitle, { children: n("Embed in a page") }),
        /* @__PURE__ */ e.jsx(c.CardDescription, { children: n('Paste this Blade component into any view of your Laravel app. It shows the form as Settings → General has it now (inline, button or pop-up). Leave out mode="…" and it follows that setting when it changes.') })
      ] }),
      /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:flex cf:gap-2", children: [
        /* @__PURE__ */ e.jsx(c.Input, { readOnly: !0, value: o, className: "cf:font-mono cf:text-xs", "aria-label": n("Embed code"), onFocus: (h) => h.target.select() }),
        /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", onClick: () => {
          u(o, n("Embed code copied."));
        }, children: [
          /* @__PURE__ */ e.jsx(ut, {}),
          " ",
          n("Copy")
        ] })
      ] })
    ] })
  ] });
}
function Us({ form: t, locale: r, onChange: a }) {
  const [s, i] = A.useState(""), l = t.settings.language ?? "site", d = l === "id" || l === "site" && /^id(?:[-_]|$)/i.test(r) ? Xa : pe, f = t.settings.phrases ?? {}, u = s.trim().toLowerCase(), o = Object.keys(pe).filter((g) => !u || [d[g], pe[g], f[g]].some((p) => p?.toLowerCase().includes(u))).sort((g, p) => +(p in f) - +(g in f)), h = (g, p) => {
    const b = { ...f };
    p.trim() ? b[g] = p : delete b[g], a({ ...t, settings: { ...t.settings, phrases: b } });
  };
  return /* @__PURE__ */ e.jsxs(c.Card, { children: [
    /* @__PURE__ */ e.jsxs(c.CardHeader, { children: [
      /* @__PURE__ */ e.jsx(c.CardTitle, { children: n("Chat texts") }),
      /* @__PURE__ */ e.jsx(c.CardDescription, { children: P(n("%d changed. Empty fields use the built-in text, shown in grey."), Object.keys(f).length) })
    ] }),
    /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
      /* @__PURE__ */ e.jsx(c.Input, { "aria-label": n("Search texts"), placeholder: n("Search texts…"), value: s, onChange: (g) => i(g.target.value), className: "cf:max-w-sm" }),
      /* @__PURE__ */ e.jsx("div", { className: "cf:grid cf:gap-3 cf:sm:grid-cols-2", children: o.map((g) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
        /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-phrase-${g}`, className: "cf:font-normal cf:text-muted-foreground", children: pe[g] }),
        /* @__PURE__ */ e.jsx(D, { path: `settings.phrases.${g}`, children: (p) => /* @__PURE__ */ e.jsx(c.Input, { id: `cf-phrase-${g}`, ...p, value: f[g] ?? "", placeholder: d[g], onChange: (b) => h(g, b.target.value) }) })
      ] }, g)) }),
      Object.keys(f).length > 0 && /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", size: "sm", className: "cf:self-start", onClick: () => a({ ...t, settings: { ...t.settings, phrases: {} } }), children: n("Reset all texts") })
    ] })
  ] });
}
const Os = 3e3, Vs = 6e4;
function zs(t, r) {
  const a = A.useMemo(() => new On(t, r), [t, r]), s = A.useSyncExternalStore(a.subscribe, a.snapshot), [i, l] = A.useState(!1), d = i || s.locked, [f, u] = A.useState(null), o = a.dirty(), h = A.useRef(r), [g, p] = A.useState(null);
  A.useEffect(() => {
    let v = !1;
    return a.subscribe(() => {
      const { form: m, issues: y, error: j, saving: C } = a.state;
      C && !v && (h.current = m), !C && v && (j || u(/* @__PURE__ */ new Date()), p(y.length ? { form: h.current, problems: rs(h.current, y) } : null)), v = C;
    });
  }, [a]), A.useEffect(() => {
    let v = !0, m = !1;
    const y = async () => {
      try {
        if (await t.request(`admin/forms/${r.id}/lock`, "POST", {}), !v) return;
        m && !a.dirty() && await a.reload();
        const C = m || a.state.locked;
        m = !1, l(!1), C && a.dirty() && await a.save();
      } catch (C) {
        if (!v || !(C instanceof hn) || C.code !== "cff_form_locked") return;
        !m && document.activeElement instanceof HTMLElement && document.activeElement.blur(), m = !0, l(!0);
      }
    };
    y();
    const j = window.setInterval(() => {
      y();
    }, Vs);
    return () => {
      v = !1, window.clearInterval(j);
    };
  }, [t, a, r.id]);
  const b = A.useCallback(() => {
    !d && !a.state.conflict && !a.state.saving && a.save().catch(() => {
    });
  }, [a, d]);
  A.useEffect(() => {
    const v = window.setInterval(() => {
      const m = a.state;
      !d && !m.conflict && !(m.error && m.form === h.current) && !m.saving && a.dirty() && a.save().catch(() => {
      });
    }, Os);
    return () => window.clearInterval(v);
  }, [a, d]);
  const x = A.useMemo(() => g ? ls(g.problems, g.form, s.form) : [], [g, s.form]);
  c.useUnsavedChanges(o, b);
  const I = A.useCallback((v) => a.edit(v), [a]);
  return { controller: a, state: s, form: s.form, dirty: o, savedAt: f, locked: d, problems: x, edit: I, saveNow: b };
}
const un = 500;
function ti({ formId: t, title: r, config: a, siteEmails: s }) {
  const i = Pn(a), [l, d] = A.useState(null), [f, u] = A.useState("");
  return c.useBreadcrumbs([{ label: n("Forms"), href: be.forms() }, { label: (l?.title ?? r) || n("Untitled form") }]), A.useEffect(() => {
    i.request(`admin/forms/${t}`).then(d).catch((o) => u(Be(o)));
  }, [i, t]), l ? /* @__PURE__ */ e.jsx(Hs, { api: i, initial: l, siteEmails: s }) : /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-6", children: [
    /* @__PURE__ */ e.jsx(vt.Head, { title: r || n("Untitled form") }),
    /* @__PURE__ */ e.jsx(c.PageHeader, { title: r || n("Untitled form"), back: { href: be.forms(), label: n("Forms") } }),
    /* @__PURE__ */ e.jsx("p", { className: f ? "cf:text-sm cf:text-destructive" : "cf:text-sm cf:text-muted-foreground", role: f ? "alert" : "status", children: f || n("Loading…") })
  ] });
}
function Hs({ api: t, initial: r, siteEmails: a }) {
  const s = zs(t, r), { controller: i, state: l, form: d, dirty: f, edit: u, locked: o, problems: h } = s, g = d.schema;
  c.useBreadcrumbs([{ label: n("Forms"), href: be.forms() }, { label: d.title || n("Untitled form") }]);
  const [p, b] = Xn(), [x, I] = A.useState(g.steps[0]?.id ?? ""), [v, m] = A.useState(!1), [y, j] = A.useState("build"), [C, S] = A.useState("general"), [E, N] = A.useState("content"), [T, k] = A.useState(null), [_, $] = A.useState(null), B = g.steps.find((w) => w.id === x), M = (w) => {
    I(w), N("content");
  }, L = (w) => {
    w.tab && j(w.tab), w.tab === "settings" && S(w.part), w.stepId && (I(w.stepId), N(w.part)), k(w);
  };
  A.useEffect(() => {
    if (!T) return;
    const w = requestAnimationFrame(() => {
      ga(T.path), k(null);
    });
    return () => cancelAnimationFrame(w);
  }, [T]), A.useEffect(() => {
    !B && g.steps[0] && I(g.steps[0].id);
  }, [B, g.steps]), A.useEffect(() => {
    if (!d.version) return;
    let w = !0;
    return t.request(`admin/forms/${d.id}/published`).then((R) => w && $(R)).catch(() => w && $(null)), () => {
      w = !1;
    };
  }, [t, d.id, d.version]);
  const U = A.useMemo(() => Vn(_, d), [_, d]), W = A.useMemo(() => ha(d, t.config.siteUrl, t.config.features.turnstile, t.config.defaults?.spam?.captcha), [d, t.config]), $e = d.version > 0 && _ !== null && U.length > 0, te = (w) => u((R) => ({ ...R, schema: w })), Me = (w) => te({ ...g, steps: g.steps.map((R) => R.id === w.id ? w : R) }), ne = (w) => {
    const R = g.steps.findIndex((q) => q.id === x), F = R >= 0 ? [...g.steps.slice(0, R + 1), w, ...g.steps.slice(R + 1)] : [...g.steps, w];
    te({ ...g, steps: F }), M(w.id);
  }, ae = (w) => ne(Wn(w, g.steps, i.reservedKeys())), ye = async (w) => {
    g.steps.length <= 1 || await p({
      title: P(n("Delete “%s”?"), w.label || w.key),
      description: n("Rules that use it are removed, and notifications that depend on it are switched off. You can undo this."),
      confirmLabel: n("Delete field"),
      destructive: !0
    }) && u((R) => Yn(R, w.id));
  }, he = async () => {
    try {
      await i.publish(), m(!1), c.toast.success(n("Published. Visitors now get this version."));
    } catch (w) {
      i.state.issues.length && m(!1), c.toast.error(In(w));
    }
  }, Pe = l.saving ? n("Saving…") : f && (l.error || h.length) ? n("Not saved") : f ? n("Unsaved changes") : s.savedAt ? P(n("Saved %s"), s.savedAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })) : n("Saved");
  return /* @__PURE__ */ e.jsx(Ae, { value: { problems: h, readOnly: o }, children: /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-6", children: [
    /* @__PURE__ */ e.jsx(vt.Head, { title: d.title || n("Untitled form") }),
    b,
    /* @__PURE__ */ e.jsxs(
      c.PageHeader,
      {
        title: d.title || n("Untitled form"),
        back: { href: be.forms(), label: n("Forms") },
        menu: [
          ...d.slug && d.version > 0 && t.config.fullpageBase ? [{ label: n("Open live form"), icon: /* @__PURE__ */ e.jsx(xn, {}), href: `${t.config.siteUrl ?? "/"}${t.config.fullpageBase}/${d.slug}/`, external: !0 }] : [],
          { label: n("Submissions"), href: be.submissions({ formId: d.id }) }
        ],
        actions: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", "aria-label": n("Undo"), disabled: !l.history.length || l.saving || o, onClick: () => i.undo(), children: /* @__PURE__ */ e.jsx(aa, {}) }),
          /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", "aria-label": n("Redo"), disabled: !l.future.length || l.saving || o, onClick: () => i.redo(), children: /* @__PURE__ */ e.jsx(ta, {}) })
        ] }),
        primary: /* @__PURE__ */ e.jsx(c.Button, { onClick: () => m(!0), disabled: !!l.conflict || o, children: n("Publish") }),
        children: [
          /* @__PURE__ */ e.jsx(c.Badge, { variant: "outline", role: "status", children: Pe }),
          d.version > 0 ? /* @__PURE__ */ e.jsx(c.Badge, { children: P(n("Live · v%d"), d.version) }) : /* @__PURE__ */ e.jsx(c.Badge, { variant: "secondary", children: n("Not published") }),
          $e && /* @__PURE__ */ e.jsx(c.Badge, { variant: "secondary", children: n("Unpublished changes") })
        ]
      }
    ),
    /* @__PURE__ */ e.jsx(Ws, { draft: s, onShow: L }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:max-w-xl cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsxs(c.Label, { htmlFor: "cf-form-title", children: [
        n("Form name"),
        " ",
        /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", className: "cf:text-destructive", children: "*" })
      ] }),
      /* @__PURE__ */ e.jsx(D, { path: "title", children: (w) => /* @__PURE__ */ e.jsx(
        c.Input,
        {
          id: "cf-form-title",
          value: d.title,
          maxLength: 500,
          "aria-required": "true",
          disabled: o,
          ...w,
          onChange: (R) => u((F) => ({ ...F, title: R.target.value }))
        }
      ) })
    ] }),
    /* @__PURE__ */ e.jsxs(c.Tabs, { value: y, onValueChange: j, children: [
      /* @__PURE__ */ e.jsxs(c.TabsList, { children: [
        ["build", "endings", "logic", "design", "settings", "emails"].map((w) => /* @__PURE__ */ e.jsxs(c.TabsTrigger, { value: w, children: [
          En(w),
          /* @__PURE__ */ e.jsx(Q, { on: (R) => R.tab === w })
        ] }, w)),
        /* @__PURE__ */ e.jsx(c.TabsTrigger, { value: "share", children: n("Share") }),
        /* @__PURE__ */ e.jsx(c.TabsTrigger, { value: "preview", children: n("Preview") })
      ] }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "build", className: "cf:mt-4", children: /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-6 cf:lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
            /* @__PURE__ */ e.jsx("h2", { className: "cf:text-sm cf:font-medium", children: P(n("Conversation · %d fields"), g.steps.length) }),
            /* @__PURE__ */ e.jsx(Ks, { available: t.config.features.fieldTypes, disabled: o || g.steps.length >= un, onAdd: ae })
          ] }),
          /* @__PURE__ */ e.jsx(
            c.SortableList,
            {
              items: g.steps,
              disabled: o,
              getId: (w) => w.id,
              getLabel: (w) => w.label || w.key,
              onReorder: (w) => te({ ...g, steps: w }),
              children: (w, { handle: R, index: F }) => /* @__PURE__ */ e.jsxs("div", { className: `cf:flex cf:items-center cf:gap-2 cf:rounded-md cf:border cf:bg-card cf:p-2 ${w.id === x ? "cf:border-primary cf:ring-1 cf:ring-primary" : ""}`, children: [
                /* @__PURE__ */ e.jsx(c.SortableHandle, { ...R, label: P(n("Move %s"), w.label || w.key) }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    "data-step-id": w.id,
                    "aria-pressed": w.id === x,
                    onClick: () => M(w.id),
                    className: "cf:flex cf:min-w-0 cf:flex-1 cf:flex-col cf:items-start cf:text-left",
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "cf:flex cf:w-full cf:items-center cf:gap-2", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "cf:text-xs cf:text-muted-foreground cf:tabular-nums", children: String(F + 1).padStart(2, "0") }),
                        /* @__PURE__ */ e.jsx("span", { className: "cf:truncate cf:font-medium", children: w.label || w.key }),
                        /* @__PURE__ */ e.jsx(Q, { on: (q) => q.stepId === w.id })
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "cf:text-xs cf:text-muted-foreground", children: [
                        kt(w.type),
                        w.required ? ` · ${n("Required")}` : "",
                        w.hiddenByDefault ? ` · ${n("Hidden")}` : "",
                        w.showIf ? ` · ${n("Only if…")}` : ""
                      ] })
                    ]
                  }
                )
              ] })
            }
          )
        ] }),
        B ? /* @__PURE__ */ e.jsx(
          Va,
          {
            step: B,
            tab: E,
            onTab: N,
            schema: g,
            reservedValues: i.reservedOptionValues(B.id),
            onChange: Me,
            onRenameKey: (w) => u((R) => Kn(R, B.id, w)),
            onRenameOption: (w, R) => u((F) => Hn(F, B.id, w, R)),
            actions: /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-1", children: [
              /* @__PURE__ */ e.jsx(
                c.Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "cf:size-8",
                  "aria-label": P(n("Duplicate “%s”"), B.label || B.key),
                  disabled: g.steps.length >= un,
                  onClick: () => ne(zn(B, g.steps, i.reservedKeys())),
                  children: /* @__PURE__ */ e.jsx(ut, {})
                }
              ),
              /* @__PURE__ */ e.jsx(
                c.Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "cf:size-8 cf:text-destructive",
                  "aria-label": P(n("Delete “%s”"), B.label || B.key),
                  disabled: g.steps.length <= 1,
                  onClick: () => {
                    ye(B);
                  },
                  children: /* @__PURE__ */ e.jsx(J, {})
                }
              )
            ] })
          },
          B.id
        ) : /* @__PURE__ */ e.jsx(c.Card, { children: /* @__PURE__ */ e.jsx(c.CardContent, { className: "cf:text-muted-foreground", children: n("Add a field to start.") }) })
      ] }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "endings", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(O, { children: /* @__PURE__ */ e.jsx(ma, { form: d, siteUrl: t.config.siteUrl, onChange: (w) => u(() => w) }) }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "design", className: "cf:mt-4", children: /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-6 cf:xl:grid-cols-[minmax(0,1fr)_26rem]", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
          /* @__PURE__ */ e.jsx(O, { children: /* @__PURE__ */ e.jsx(hs, { form: d, onChange: (w) => u(() => w) }) }),
          /* @__PURE__ */ e.jsx(O, { children: /* @__PURE__ */ e.jsx(Pt, { form: d, group: "design", defaults: t.config.defaults, languages: t.config.languages, locale: t.config.locale, onChange: (w) => u(() => w) }) })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "cf:xl:sticky cf:xl:top-4 cf:xl:self-start", children: /* @__PURE__ */ e.jsx(_t, { form: d, config: t.config }) })
      ] }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "settings", className: "cf:mt-4", children: /* @__PURE__ */ e.jsxs(c.Tabs, { value: C, onValueChange: S, children: [
        /* @__PURE__ */ e.jsxs(c.TabsList, { children: [
          /* @__PURE__ */ e.jsxs(c.TabsTrigger, { value: "general", children: [
            n("General"),
            /* @__PURE__ */ e.jsx(Q, { on: (w) => w.part === "general" })
          ] }),
          /* @__PURE__ */ e.jsxs(c.TabsTrigger, { value: "privacy", children: [
            n("Privacy"),
            /* @__PURE__ */ e.jsx(Q, { on: (w) => w.part === "privacy" })
          ] }),
          /* @__PURE__ */ e.jsxs(c.TabsTrigger, { value: "spam", children: [
            n("Spam"),
            /* @__PURE__ */ e.jsx(Q, { on: (w) => w.part === "spam" })
          ] }),
          /* @__PURE__ */ e.jsxs(c.TabsTrigger, { value: "wording", children: [
            n("Texts"),
            /* @__PURE__ */ e.jsx(Q, { on: (w) => w.part === "wording" })
          ] })
        ] }),
        ["general", "privacy", "spam"].map((w) => /* @__PURE__ */ e.jsx(c.TabsContent, { value: w, className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(O, { children: /* @__PURE__ */ e.jsx(Pt, { form: d, group: w, defaults: t.config.defaults, languages: t.config.languages, locale: t.config.locale, timezone: t.config.timezone, onChange: (R) => u(() => R) }) }) }, w)),
        /* @__PURE__ */ e.jsx(c.TabsContent, { value: "wording", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(O, { children: /* @__PURE__ */ e.jsx(Us, { form: d, locale: t.config.locale, onChange: (w) => u(() => w) }) }) })
      ] }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "emails", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(O, { children: /* @__PURE__ */ e.jsx(cs, { api: t, form: d, siteEmails: a, onChange: (w) => u(() => w), save: () => i.save() }) }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "share", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(qs, { form: d, config: t.config }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "preview", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx("div", { className: "cf:mx-auto cf:w-full cf:max-w-3xl", children: /* @__PURE__ */ e.jsx(_t, { form: d, config: t.config, height: 680 }) }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "logic", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(Qa, { form: d, onChange: (w) => u(() => w), onOpenStep: (w) => {
        M(w), j("build");
      } }) })
    ] }),
    /* @__PURE__ */ e.jsx(c.Dialog, { open: v, onOpenChange: m, children: /* @__PURE__ */ e.jsxs(c.DialogContent, { children: [
      /* @__PURE__ */ e.jsxs(c.DialogHeader, { children: [
        /* @__PURE__ */ e.jsx(c.DialogTitle, { children: d.version > 0 ? n("Publish a new version?") : n("Publish this form?") }),
        /* @__PURE__ */ e.jsx(c.DialogDescription, { children: d.version > 0 ? n("Visitors who start the form from now on get the new version. Conversations in progress keep the one they started with.") : n("The form becomes available to visitors. Later edits stay in the draft until you publish again.") })
      ] }),
      d.version > 0 && (U.length ? /* @__PURE__ */ e.jsx("ul", { className: "cf:list-disc cf:pl-5 cf:text-sm", children: U.map((w) => /* @__PURE__ */ e.jsx("li", { children: w }, w)) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: n("Nothing changed since the live version.") })),
      W.length > 0 && /* @__PURE__ */ e.jsxs("div", { role: "status", className: "cf:rounded-md cf:border cf:border-amber-500/50 cf:bg-amber-500/5 cf:p-3 cf:text-sm", children: [
        /* @__PURE__ */ e.jsx("p", { className: "cf:font-medium", children: n("Check before you publish") }),
        /* @__PURE__ */ e.jsx("ul", { className: "cf:mt-1 cf:list-disc cf:pl-5", children: W.map((w) => /* @__PURE__ */ e.jsx("li", { children: w.text }, w.text)) })
      ] }),
      /* @__PURE__ */ e.jsxs(c.DialogFooter, { children: [
        /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", onClick: () => m(!1), children: n("Cancel") }),
        /* @__PURE__ */ e.jsx(c.Button, { onClick: () => {
          he();
        }, disabled: l.saving || o, children: l.saving ? n("Publishing…") : d.version > 0 ? n("Publish new version") : n("Publish") })
      ] })
    ] }) })
  ] }) });
}
function Ks({ available: t, disabled: r, onAdd: a }) {
  return /* @__PURE__ */ e.jsxs(c.DropdownMenu, { children: [
    /* @__PURE__ */ e.jsx(c.DropdownMenuTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsxs(c.Button, { size: "sm", disabled: r, children: [
      /* @__PURE__ */ e.jsx(z, {}),
      " ",
      n("Add field")
    ] }) }),
    /* @__PURE__ */ e.jsx(c.DropdownMenuContent, { align: "end", className: "cf:max-h-96 cf:overflow-y-auto", children: Ra(t).map((s, i) => /* @__PURE__ */ e.jsxs("div", { children: [
      i > 0 && /* @__PURE__ */ e.jsx(c.DropdownMenuSeparator, {}),
      /* @__PURE__ */ e.jsx(c.DropdownMenuLabel, { children: s.label }),
      s.types.map((l) => /* @__PURE__ */ e.jsx(c.DropdownMenuItem, { onSelect: () => a(l), children: kt(l) }, l))
    ] }, s.label)) })
  ] });
}
function Ws({ draft: t, onShow: r }) {
  const { controller: a, state: s, problems: i } = t;
  return t.locked ? /* @__PURE__ */ e.jsx(
    ke,
    {
      tone: "warning",
      title: n("Another admin is editing this form"),
      text: n("You can look around, but not change anything yet. What you typed before is kept. A few minutes after they close the form, you can edit it here again.")
    }
  ) : s.conflict ? /* @__PURE__ */ e.jsxs(
    ke,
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
  ) : i.length ? /* @__PURE__ */ e.jsx(ke, { tone: "error", title: t.dirty ? n("The draft was not saved") : n("The form was not published"), text: n("Check the marked fields. What you typed is kept."), children: /* @__PURE__ */ e.jsx("ul", { className: "cf:w-full cf:list-disc cf:pl-5 cf:text-sm", children: i.slice(0, 10).map((l, d) => /* @__PURE__ */ e.jsxs("li", { children: [
    /* @__PURE__ */ e.jsx("button", { type: "button", className: "cf:text-left cf:font-medium cf:underline cf:underline-offset-4", onClick: () => r(l), children: l.where || n("Form") }),
    ": ",
    l.text
  ] }, d)) }) }) : s.error && !s.issues.length ? /* @__PURE__ */ e.jsx(ke, { tone: "error", title: n("The draft was not saved"), text: s.error, children: /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", size: "sm", onClick: () => t.saveNow(), children: n("Try again") }) }) : null;
}
function ke({ tone: t, title: r, text: a, children: s }) {
  return /* @__PURE__ */ e.jsxs("div", { role: "alert", className: `cf:flex cf:flex-wrap cf:items-center cf:gap-3 cf:rounded-lg cf:border cf:p-4 ${t === "error" ? "cf:border-destructive/50 cf:bg-destructive/5" : "cf:border-amber-500/50 cf:bg-amber-500/5"}`, children: [
    /* @__PURE__ */ e.jsxs("div", { className: "cf:min-w-0 cf:flex-1", children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:font-medium", children: r }),
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: a })
    ] }),
    s
  ] });
}
export {
  ti as default
};
