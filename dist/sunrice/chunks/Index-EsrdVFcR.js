import { c as re, i as wn, _ as n, s as R, f as tn, j as e, u as o, b as P, e as ne, r as ct, a as jn, d as ie } from "./urls-DuaWvf77.js";
import { e as K, r as kn, u as et, n as nn, c as Cn, w as Sn, a as Nn, m as bt, d as xt, f as Tn, g as En, D as Bn, p as In, h as An, i as _n, j as Mn, k as Pn, l as Ln } from "./model-BlMzLuAj.js";
import { i as an, n as ae, r as vt, C as tt } from "./value-B2ediK2_.js";
import { T as V } from "./trash-DH2-Lvej.js";
import { P as q, R as Rn } from "./rotate-ccw-QfWkCryN.js";
import { C as Dn, D as $n } from "./download-CidUOUBF.js";
import { u as qn } from "./useConfirm-CRjwZ0Mh.js";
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
const rn = re(sn);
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
const Fn = re(ln);
const on = {
  name: "redo-2",
  size: 24,
  node: [
    ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
    ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
  ]
};
on.node;
const Un = re(on);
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
const On = re(cn);
const dn = {
  name: "undo-2",
  size: 24,
  node: [
    ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
    ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
  ]
};
dn.node;
const Vn = re(dn), nt = 1e12;
function Se(t) {
  if (!Number.isFinite(t) || Math.abs(t) > nt) throw new Error("Invalid calculation.");
  return t;
}
function zn(t, a = {}, c = {}, s = !1) {
  if (!t.length || t.length > 512 || /[^\t\n\r\f\v -~]/.test(t)) throw new Error("Invalid calculation.");
  const i = t.match(/(?:answer|variable)\.[a-z][a-z0-9_]{0,63}|[0-9]+(?:\.[0-9]+)?|[()+*/-]|[^\t\n\r\f\v ]/g) ?? [];
  if (i.length > 128) throw new Error("Invalid calculation.");
  let l = 0;
  const r = (f = 0, d = 0) => {
    if (d > 16) throw new Error("Invalid calculation.");
    const g = i[l++];
    let p;
    if (g === "+" || g === "-") p = (g === "-" ? -1 : 1) * r(3, d + 1);
    else if (g === "(") {
      if (p = r(0, d + 1), i[l++] !== ")") throw new Error("Invalid calculation.");
    } else if (g && /^(answer|variable)\.[a-z][a-z0-9_]{0,63}$/.test(g)) {
      const [h, b] = g.split("."), x = (h === "answer" ? a : c)[b];
      if (x != null && typeof x != "number") throw new Error("Invalid calculation.");
      p = x ?? 0;
    } else if (g && /^[0-9]+(?:\.[0-9]+)?$/.test(g)) p = Number(g);
    else throw new Error("Invalid calculation.");
    for (Se(p); l < i.length; ) {
      const h = i[l], b = h === "+" || h === "-" ? 1 : h === "*" || h === "/" ? 2 : 0;
      if (!b || b < f) break;
      l++;
      const x = r(b + 1, d + 1);
      p = s ? 1 : Se(h === "+" ? p + x : h === "-" ? p - x : h === "*" ? p * x : p / x);
    }
    return Se(p);
  }, u = r();
  if (l !== i.length) throw new Error("Invalid calculation.");
  return Math.floor(u * 1e6 + 0.5) / 1e6 || 0;
}
function Hn(t) {
  const a = [...t.matchAll(/(answer|variable)\.([a-z][a-z0-9_]{0,63})/g)].map((i) => ({ source: i[1], key: i[2] })), c = {}, s = {};
  for (const i of a) (i.source === "answer" ? c : s)[i.key] = 1;
  return zn(t, c, s, !0), a;
}
function Kn(t, a) {
  const c = JSON.parse(JSON.stringify(t));
  delete c.experiments;
  for (const s of a.copy ?? []) {
    const i = c.steps.find((l) => l.id === s.stepId);
    if (!i) throw new Error("Invalid variant.");
    i.messages = [...s.messages];
  }
  if (a.stepOrder) {
    if (a.stepOrder.length !== c.steps.length || new Set(a.stepOrder).size !== c.steps.length) throw new Error("Invalid variant.");
    c.steps = a.stepOrder.map((s) => {
      const i = c.steps.find((l) => l.id === s);
      if (!i) throw new Error("Invalid variant.");
      return i;
    });
  }
  return c;
}
function Yn(t) {
  const a = [], c = new Map(t.steps.map((d, g) => [d.key, { step: d, index: g }])), s = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set([...t.steps.map((d) => d.id), ...t.endings.map((d) => d.id)]), l = new Map((t.variables ?? []).map((d) => [d.key, d.type])), r = (d, g) => a.push(an(d, "invalid_power", g));
  for (const [d, g] of (t.flowPositions ?? []).entries())
    (!i.has(g.id) || s.has(g.id)) && r(`/flowPositions/${d}`, "Graph positions must reference unique existing nodes."), s.add(g.id);
  for (const [d, g] of (t.variables ?? []).entries()) typeof g.default == "number" && Math.abs(g.default) > nt && r(`/variables/${d}`, "Numeric variables are limited to +/- 1e12.");
  t.steps.forEach((d, g) => {
    for (const p of [...d.logic ?? [], ...(d.options ?? []).flatMap((h) => h.logic ?? [])]) p.then.action === "set_variable" && typeof p.then.value == "number" && Math.abs(p.then.value) > nt && r(`/steps/${g}/logic`, "Numeric variables are limited to +/- 1e12.");
    if (d.type === "calculated")
      try {
        for (const p of Hn(d.settings?.expression ?? ""))
          if (p.source === "variable")
            l.get(p.key) !== "number" && r(`/steps/${g}/settings/expression`, "Calculations reference numeric variables only.");
          else {
            const h = c.get(p.key);
            (!h || h.index >= g || !["number", "rating", "scale", "nps", "slider", "calculated"].includes(h.step.type)) && r(`/steps/${g}/settings/expression`, "Calculations reference earlier numeric answers only.");
          }
      } catch {
        r(`/steps/${g}/settings/expression`, "Use bounded arithmetic with answer.key or variable.key.");
      }
  });
  const u = (d, g, p = 0) => {
    if (p > 16) {
      r(g, "Outcome conditions may nest at most 16 levels.");
      return;
    }
    if ("all" in d || "any" in d)
      for (const h of "all" in d ? d.all : d.any) u(h, g, p + 1);
    else ((d.source ?? "answer") === "answer" ? !c.has(d.field) : d.source === "variable" && !l.has(d.field)) && r(g, "Outcome references a missing answer or variable.");
  };
  (t.outcomes ?? []).forEach((d, g) => {
    t.endings.some((p) => p.id === d.endingId) || r(`/outcomes/${g}`, "Outcome references a missing ending."), u(d.if, `/outcomes/${g}/if`);
  });
  const f = /* @__PURE__ */ new Set();
  return (t.experiments ?? []).forEach((d, g) => {
    f.has(d.id) && r(`/experiments/${g}`, "Experiment IDs must be unique."), f.add(d.id);
    const p = /* @__PURE__ */ new Set();
    d.variants.forEach((h, b) => {
      const x = `/experiments/${g}/variants/${b}`;
      `${d.id}:${h.id}`.length > 64 && r(x, "Combined experiment and variant identifier must fit 64 ASCII characters."), p.has(h.id) && r(x, "Variant IDs must be unique."), p.add(h.id);
      const k = /* @__PURE__ */ new Set();
      for (const B of h.copy ?? [])
        (!t.steps.some((m) => m.id === B.stepId) || k.has(B.stepId)) && r(x, "Copy references must be unique existing steps."), k.add(B.stepId);
      if (h.stepOrder) {
        const B = /* @__PURE__ */ new Set(["hidden", "summary", "calculated"]), m = new Set(t.steps.flatMap((y) => [...y.logic ?? [], ...(y.options ?? []).flatMap((w) => w.logic ?? [])].filter((w) => w.then.action === "jump").map((w) => "to" in w.then ? w.then.to : "")));
        t.steps.forEach((y, w) => {
          if (y.logic?.length || y.showIf || y.options?.some((j) => j.logic?.length) || y.hiddenByDefault || B.has(y.type) || m.has(y.id)) {
            h.stepOrder[w] !== y.id && r(x, "Order variants must keep branching, hidden, summary and calculated steps fixed.");
            const j = new Set(t.steps.slice(0, w).map((C) => C.id));
            h.stepOrder.slice(0, w).some((C) => !j.has(C)) && r(x, "Order variants cannot cross a dependency boundary.");
          }
        });
        try {
          Kn(t, h);
        } catch {
          r(x, "Step order must be an exact permutation of all steps.");
        }
      }
    });
  }), a;
}
const Jn = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "campaign", "tracking", "cff_locale", "cff_theme"], Gn = "Cookie sources are restricted to supported attribution/preference cookies.";
function Wn(t) {
  return Jn.some((a) => a === t);
}
function un(t) {
  const a = [], c = (m, y, w) => {
    a.push(an(m, y, w));
  };
  if (!Array.isArray(t.steps) || !t.steps.length || t.steps.length > 500 || !Array.isArray(t.endings) || !t.endings.length)
    return c("", "invalid_schema", "The schema needs 1–500 steps and an ending."), a;
  const s = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), r = new Map((t.variables ?? []).map((m) => [m.key, m.type])), u = /* @__PURE__ */ new Set();
  (t.variables ?? []).forEach((m, y) => {
    u.has(m.key) && c(`/variables/${y}/key`, "duplicate_key", "Variable keys must be unique."), u.add(m.key), (m.type === "number" ? !ae(m.default) : typeof m.default !== m.type) && c(`/variables/${y}/default`, "invalid_variable", "The variable default has an invalid type.");
  });
  const f = new Set(t.endings.map((m) => m.id)), d = (m, y) => {
    s.has(m) && c(y, "duplicate_id", "IDs must be globally unique."), s.add(m);
  };
  t.steps.forEach((m, y) => {
    m.type === "hidden" && m.settings?.source === "cookie" && !Wn(m.settings.sourceKey ?? m.key) && c(`/steps/${y}/settings/sourceKey`, "restricted_cookie", Gn), i.has(m.key) && c(`/steps/${y}/key`, "duplicate_key", "Field keys must be unique."), i.set(m.key, y), l.set(m.id, y), d(m.id, `/steps/${y}/id`);
    const w = /* @__PURE__ */ new Set();
    (m.options ?? []).forEach((j, C) => {
      d(j.id, `/steps/${y}/options/${C}/id`), w.has(j.value) && c(`/steps/${y}/options/${C}/value`, "duplicate_value", "Option values must be unique."), w.add(j.value);
    });
  }), t.endings.forEach((m, y) => {
    d(m.id, `/endings/${y}/id`), (m.buttons ?? []).forEach((w, j) => d(w.id, `/endings/${y}/buttons/${j}/id`));
  }), (t.groups ?? []).forEach((m, y) => {
    d(m.id, `/groups/${y}/id`), m.stepIds.forEach((w, j) => {
      l.has(w) || c(`/groups/${y}/stepIds/${j}`, "missing_reference", "The referenced step does not exist.");
    });
  });
  const g = (m, y, w, j = 0) => {
    if (j > 64) {
      c(y, "condition_depth", "Conditions may nest at most 64 levels.");
      return;
    }
    if ("all" in m || "any" in m) {
      const S = "all" in m ? "all" : "any";
      ("all" in m ? m.all : m.any).forEach((T, E) => g(T, `${y}/${S}/${E}`, w, j + 1));
      return;
    }
    const C = m.source ?? "answer";
    C === "answer" ? i.has(m.field) ? i.get(m.field) > w && c(y + "/field", "later_reference", "This condition references a later answer.") : c(y + "/field", "missing_reference", "The referenced answer does not exist.") : C === "variable" && !r.has(m.field) && c(y + "/field", "missing_reference", "The referenced variable does not exist."), m.op === "matches" && !vt(m.value) && c(y + "/value", "invalid_pattern", "The validation pattern is not supported.");
  }, p = (m, y) => {
    if (m.action === "set_variable") {
      const w = r.get(m.key);
      w ? (m.value !== null && typeof m.value !== w || m.operation !== "set" && (w !== "number" || typeof m.value != "number")) && c(y, "invalid_variable", "The variable action has an invalid type.") : c(y + "/key", "missing_reference", "The referenced variable does not exist.");
    } else (m.action === "end" ? f : l).has(m.to) || c(y + "/to", "missing_reference", "The navigation or visibility target does not exist.");
  }, h = /* @__PURE__ */ new Map(), b = t.steps.flatMap((m) => [...m.logic ?? [], ...(m.options ?? []).flatMap((y) => y.logic ?? [])]), x = /* @__PURE__ */ new Set([...t.steps.filter((m) => m.hiddenByDefault || m.showIf).map((m) => m.id), ...b.filter((m) => m.then.action === "hide").map((m) => m.then.to)]);
  t.steps.forEach((m, y) => {
    const w = `/steps/${y}`;
    wn(m.type) || c(w + "/type", "unsupported_type", "This field type is not supported."), m.validation?.pattern !== void 0 && !vt(m.validation.pattern) && c(w + "/validation/pattern", "invalid_pattern", "The validation pattern is not supported."), m.validation?.mxCheck && c(w + "/validation/mxCheck", "unsupported_validation", "MX checking is not enabled."), ["single_choice", "multi_choice"].includes(m.type) && !m.options?.length && c(w + "/options", "missing_options", "Choice fields need at least one option."), m.showIf && g(m.showIf, w + "/showIf", y - 1), [...m.logic ?? [], ...(m.options ?? []).flatMap((v) => v.logic ?? [])].forEach((v) => {
      if (v.then.action === "jump") {
        const T = h.get(m.id) ?? /* @__PURE__ */ new Set();
        T.add(v.then.to), h.set(m.id, T);
      }
    });
    const C = (v, T) => {
      v.length > 100 && c(T, "invalid_schema", "A field may have at most 100 rules."), v.forEach((E, _) => {
        g(E.if, `${T}/${_}/if`, y), p(E.then, `${T}/${_}/then`);
      });
    };
    C(m.logic ?? [], w + "/logic"), (m.options ?? []).forEach((v, T) => C(v.logic ?? [], `${w}/options/${T}/logic`)), m.options && m.options.length > 200 && c(w + "/options", "invalid_schema", "A field may have at most 200 options.");
    const S = m.validation ?? {};
    if (["rating", "scale", "nps"].includes(m.type) && (S.min !== void 0 || S.max !== void 0 || S.step !== void 0) && c(w + "/validation", "unsupported_validation", "Score fields use a fixed numeric range."), m.type === "slider") {
      const v = S.min ?? 0, T = S.max ?? 100, E = S.step ?? 1;
      (!ae(v) || !ae(T) || !ae(E) || Math.abs(Number(v)) > 1e4 || Math.abs(Number(T)) > 1e4 || Number(v) >= Number(T) || Number(E) <= 0 || Number(E) > Number(T) - Number(v)) && c(w + "/validation", "invalid_range", "Slider bounds and increment must form a valid finite range.");
    }
    for (const [v, T] of [[S.minLength, S.maxLength], [S.minSelections, S.maxSelections], [S.min, S.max]])
      v !== void 0 && T !== void 0 && typeof v == typeof T && v > T && c(w + "/validation", "invalid_range", "Minimum must not exceed maximum.");
    if (S.step !== void 0 && (!ae(S.step) || S.step <= 0) && c(w + "/validation/step", "invalid_range", "The numeric increment must be positive."), m.type !== "single_choice" && m.options?.some((v) => v.isOther) && c(w + "/options", "unsupported_other", "Other free text is only supported for single-choice fields."), t.steps[y + 1] && (x.has(m.id) || !m.logic?.some((v) => ["jump", "end"].includes(v.then.action) && "all" in v.if && !v.if.all.length))) {
      const v = h.get(m.id) ?? /* @__PURE__ */ new Set();
      v.add(t.steps[y + 1].id), h.set(m.id, v);
    }
  }), t.steps.forEach((m, y) => {
    if (a.some((C) => C.code === "duplicate_id")) return;
    const w = [...h.get(m.id) ?? []], j = /* @__PURE__ */ new Set();
    for (; w.length; ) {
      const C = w.shift();
      if (C === m.id) {
        c(`/steps/${y}/logic`, "potential_loop", "Navigation rules may revisit this step.");
        break;
      }
      j.has(C) || (j.add(C), w.push(...h.get(C) ?? []));
    }
  });
  const k = /* @__PURE__ */ new Set(), B = [0];
  for (; B.length; ) {
    const m = B.shift();
    if (k.has(m) || !t.steps[m]) continue;
    k.add(m);
    const y = t.steps[m];
    let w = !0;
    for (const j of y.logic ?? []) {
      if (j.then.action === "jump") {
        const C = l.get(j.then.to);
        C !== void 0 && B.push(C);
      }
      if ((j.then.action === "jump" || j.then.action === "end") && "all" in j.if && !j.if.all.length) {
        w = !1;
        break;
      }
    }
    for (const j of y.options ?? []) for (const C of j.logic ?? []) if (C.then.action === "jump") {
      const S = l.get(C.then.to);
      S !== void 0 && B.push(S);
    }
    (w || x.has(y.id)) && B.push(m + 1);
  }
  return t.steps.forEach((m, y) => {
    k.has(y) || c(`/steps/${y}`, "unreachable_step", "No possible navigation path reaches this step.");
  }), [...a, ...Yn(t)];
}
function at(t, a = "", c = []) {
  if (/[\x00-\x1f\x7f\\]|%(?:0[ad]|5c)/i.test(t)) return n("The address has a line break or a backslash in it.");
  if (!t || /^\/(?!\/)/.test(t)) return "";
  const s = /^https?:\/\/([^/?#]*)/i.exec(t)?.[1];
  if (s === "") return n("This is not a complete web address.");
  if (s === void 0) return n("Start the address with https://");
  if (s.includes("@")) return n("The address must not contain a user name or password.");
  if (/[{}]/.test(s)) return c.length ? "" : n("Type the website’s address in full: an answer can only fill in what comes after it.");
  let i;
  try {
    i = new URL(t.replace(/\{\{[^{}]*\}\}/g, "x"));
  } catch {
    return n("This is not a complete web address.");
  }
  return i.protocol === "http:" && !a.startsWith(`${i.origin}/`) ? n("Use an https:// address: visitors are not sent to an insecure one.") : "";
}
const yt = ["all_answers", "meta_table", "form_title", "submission_id", "site_name", "date"];
function dt(t, a, c = []) {
  const s = /* @__PURE__ */ new Set([...a.steps.filter((l) => !tn(l.type)).map((l) => l.key), ...c]), i = t.flatMap((l) => [...(l ?? "").matchAll(/\{\{\s*([^{}]*?)\s*\}\}/g)].map((r) => r[1]));
  return [...new Set(i.filter((l) => {
    const r = l.split("|")[0].trim();
    return !/^meta:[a-z][a-z0-9_]*$/.test(r) && !s.has(r.replace(/^answer:/, ""));
  }))].map((l) => `{{${l}}}`);
}
function me(t, a) {
  if (!t) return !1;
  if ("all" in t) return t.all.some((i) => me(i, a));
  if ("any" in t) return t.any.some((i) => me(i, a));
  if (t.op === "is_empty" || t.op === "is_not_empty") return !1;
  const { value: c } = t, s = (t.source ?? "answer") === "answer" ? a.steps.find((i) => i.key === t.field) : void 0;
  return (s?.type === "yes_no" || s?.type === "consent") && (t.op === "eq" || t.op === "neq") ? typeof c != "boolean" : t.op === "between" ? !Array.isArray(c) || c.length < 2 || c.includes("") : c == null || c === "" || Array.isArray(c) && !c.length;
}
function Qn(t) {
  const a = un(t), c = (s, i) => s.id !== i && [...s.logic ?? [], ...(s.options ?? []).flatMap((l) => l.logic ?? [])].some((l) => l.then.action === "show" && l.then.to === i);
  return t.steps.flatMap((s, i) => {
    const l = s.label || s.key, r = [], u = (d, g) => a.some((p) => p.code === d && p.path?.startsWith(g));
    (a.some((d) => d.code === "unreachable_step" && d.path === `/steps/${i}`) || s.hiddenByDefault && !t.steps.some((d) => c(d, s.id))) && r.push(R(n("“%s” is never asked: no path leads to it."), l)), (u("later_reference", `/steps/${i}/showIf`) || u("missing_reference", `/steps/${i}/showIf`)) && r.push(R(n("“%s” is shown only if an answer matches, but that answer is not given before it."), l)), [s.showIf, ...(s.logic ?? []).map((d) => d.if), ...(s.options ?? []).flatMap((d) => (d.logic ?? []).map((g) => g.if))].some((d) => me(d, t)) && r.push(R(n("“%s” has a condition without a value to compare with."), l));
    const f = dt([...s.messages, s.helpText], t);
    return f.length && r.push(ut(l, f)), r;
  });
}
const ut = (t, a) => R(n("“%1$s” uses %2$s, but no question has that key: it stays empty."), t, a.join(", "));
function Xn({ schema: t, settings: a }) {
  const { admin: c = [], autoresponders: s = [] } = a.notifications ?? {}, i = [...c, ...s].filter((l) => l.enabled).flatMap((l) => {
    const r = c.includes(l), u = dt([l.subject, l.body], t, r ? [...yt, "admin_link"] : yt);
    return [
      ...u.length ? [ut(l.subject, u)] : [],
      ...me(l.conditions, t) ? [R(n("“%s” has a condition without a value to compare with."), l.subject)] : []
    ];
  });
  return c.some((l) => l.enabled && l.to?.length) || i.push(n("No email goes to your team: new submissions only show in the inbox.")), i;
}
function Zn(t, a = "", c = !0, s = "none") {
  const i = Qn(t.schema).map((d) => ({ text: d }));
  (t.settings.spam?.captcha ?? s) === "turnstile" && !c && i.push({ text: n("Cloudflare Turnstile is on for this form but does nothing yet: add the site’s keys in Settings → ChatFlow.") });
  const { showOn: l, pages: r, elsewhere: u } = t.settings.display?.launcher ?? {};
  l === "only" && !r?.length && i.push({ text: n("Show on is set to “Only these pages”, but the list is empty. Add a page address first, or choose “All pages”.") }), (l ?? "all") !== "all" && u?.show === "button" && !(u.label?.trim() && u.url) && i.push({ text: n("The button for other pages needs a label and a link before you can publish.") });
  const f = t.settings.completion?.allowedRedirectHosts ?? [];
  return t.schema.endings.forEach((d, g) => {
    const p = d.type === "redirect" ? at(d.url ?? "", a, f) : "";
    p && i.push({ text: R(n("%1$s: visitors will not be redirected. %2$s"), K(d, g), p) });
    for (const b of d.buttons ?? []) {
      const x = b.action === "link" ? at(b.url ?? "", a, f) : "";
      x && i.push({ text: R(n("%1$s: the button “%2$s” will not show. %3$s"), K(d, g), b.label, x) });
    }
    const h = dt([...d.messages ?? [], d.url, ...(d.buttons ?? []).flatMap((b) => [b.label, b.url])], t.schema);
    h.length && i.push({ text: ut(K(d, g), h) });
  }), [...i, ...Xn(t).map((d) => ({ text: d }))];
}
function ea({ form: t, siteUrl: a, onChange: c }) {
  const { schema: s } = t, i = t.settings.completion, l = i?.defaultEndingId ?? s.endings[0]?.id ?? "", r = (d) => c({
    ...t,
    schema: { ...s, endings: s.endings.map((g) => g.id === d.id ? d : g) }
  }), u = (d) => c({
    ...t,
    settings: { ...t.settings, completion: { ...i, defaultEndingId: l, ...d } }
  }), f = () => c({
    ...t,
    schema: { ...s, endings: [...s.endings, { id: et("end"), type: "message", messages: [n("Thank you!")] }] }
  });
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    /* @__PURE__ */ e.jsxs(o.Card, { children: [
      /* @__PURE__ */ e.jsx(o.CardHeader, { children: /* @__PURE__ */ e.jsx(o.CardTitle, { children: n("Finishing") }) }),
      /* @__PURE__ */ e.jsxs(o.CardContent, { className: "cf:grid cf:gap-4 cf:sm:grid-cols-2", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(o.Label, { htmlFor: "cf-default-ending", children: n("Default ending") }),
          /* @__PURE__ */ e.jsxs(o.Select, { value: l, onValueChange: (d) => u({ defaultEndingId: d }), children: [
            /* @__PURE__ */ e.jsx(o.SelectTrigger, { id: "cf-default-ending", children: /* @__PURE__ */ e.jsx(o.SelectValue, {}) }),
            /* @__PURE__ */ e.jsx(o.SelectContent, { children: s.endings.map((d, g) => /* @__PURE__ */ e.jsx(o.SelectItem, { value: d.id, children: K(d, g) }, d.id)) })
          ] }),
          /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("Used unless a rule chooses another ending.") })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(o.Label, { htmlFor: "cf-review", children: n("After the last question") }),
          /* @__PURE__ */ e.jsxs(o.Select, { value: i?.review ?? "off", onValueChange: (d) => u({ review: d }), children: [
            /* @__PURE__ */ e.jsx(o.SelectTrigger, { id: "cf-review", children: /* @__PURE__ */ e.jsx(o.SelectValue, {}) }),
            /* @__PURE__ */ e.jsxs(o.SelectContent, { children: [
              /* @__PURE__ */ e.jsx(o.SelectItem, { value: "off", children: n("Submit automatically") }),
              /* @__PURE__ */ e.jsx(o.SelectItem, { value: "button", children: n("Show a Submit button") }),
              /* @__PURE__ */ e.jsx(o.SelectItem, { value: "show", children: n("Show the answers for review, then Submit") })
            ] })
          ] })
        ] })
      ] })
    ] }),
    s.endings.map((d, g) => {
      const p = at(d.url ?? "", a, i?.allowedRedirectHosts);
      return /* @__PURE__ */ e.jsxs(o.Card, { children: [
        /* @__PURE__ */ e.jsxs(o.CardHeader, { className: "cf:flex cf:flex-row cf:items-center cf:justify-between cf:gap-2", children: [
          /* @__PURE__ */ e.jsx(o.CardTitle, { className: "cf:truncate", children: K(d, g) }),
          /* @__PURE__ */ e.jsx(
            o.Button,
            {
              variant: "ghost",
              size: "icon",
              className: "cf:size-8",
              "aria-label": n("Remove ending"),
              disabled: s.endings.length <= 1,
              onClick: () => c(kn(t, d.id)),
              children: /* @__PURE__ */ e.jsx(V, {})
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs(o.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
            /* @__PURE__ */ e.jsx(o.Label, { htmlFor: `cf-ending-type-${d.id}`, children: n("Ending type") }),
            /* @__PURE__ */ e.jsxs(o.Select, { value: d.type, onValueChange: (h) => r({ ...d, type: h }), children: [
              /* @__PURE__ */ e.jsx(o.SelectTrigger, { id: `cf-ending-type-${d.id}`, children: /* @__PURE__ */ e.jsx(o.SelectValue, {}) }),
              /* @__PURE__ */ e.jsxs(o.SelectContent, { children: [
                /* @__PURE__ */ e.jsx(o.SelectItem, { value: "message", children: n("Show a thank-you message") }),
                /* @__PURE__ */ e.jsx(o.SelectItem, { value: "redirect", children: n("Go to a page or WhatsApp") })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
            /* @__PURE__ */ e.jsx(o.Label, { htmlFor: `cf-ending-messages-${d.id}`, children: n("Messages (one per line)") }),
            /* @__PURE__ */ e.jsx(
              o.Textarea,
              {
                id: `cf-ending-messages-${d.id}`,
                rows: 3,
                value: d.messages?.join(`
`) ?? "",
                onChange: (h) => r({ ...d, messages: h.target.value.split(`
`).slice(0, 50) })
              }
            )
          ] }),
          d.type === "redirect" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(o.Label, { htmlFor: `cf-ending-url-${d.id}`, children: n("Redirect URL") }),
              /* @__PURE__ */ e.jsx(
                o.Input,
                {
                  id: `cf-ending-url-${d.id}`,
                  type: "url",
                  value: d.url ?? "",
                  placeholder: "https://",
                  "aria-describedby": `cf-ending-url-help-${d.id}`,
                  onChange: (h) => r({ ...d, url: h.target.value })
                }
              ),
              p && /* @__PURE__ */ e.jsx("p", { role: "status", className: "cf:text-sm cf:text-destructive", children: R(n("Visitors will not be redirected. %s"), p) }),
              /* @__PURE__ */ e.jsx("p", { id: `cf-ending-url-help-${d.id}`, className: "cf:text-xs cf:text-muted-foreground", children: n("The submission is saved before the visitor leaves. A wa.me link opens WhatsApp with a message the visitor still sends.") })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
              /* @__PURE__ */ e.jsx(o.Label, { htmlFor: `cf-ending-append-${d.id}`, children: n("Add answers to the link") }),
              /* @__PURE__ */ e.jsx(o.Switch, { id: `cf-ending-append-${d.id}`, checked: !!d.appendQuery, onCheckedChange: (h) => r({ ...d, appendQuery: h }) })
            ] }),
            d.appendQuery && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(o.Label, { htmlFor: `cf-ending-keys-${d.id}`, children: n("Answers to add (field keys, comma separated)") }),
              /* @__PURE__ */ e.jsx(
                o.Input,
                {
                  id: `cf-ending-keys-${d.id}`,
                  value: d.queryKeys?.join(", ") ?? "",
                  onChange: (h) => r({ ...d, queryKeys: h.target.value.split(",").map((b) => b.trim()).filter(Boolean).slice(0, 100) })
                }
              )
            ] })
          ] })
        ] })
      ] }, d.id);
    }),
    /* @__PURE__ */ e.jsxs(o.Button, { variant: "outline", className: "cf:self-start", disabled: s.endings.length >= 20, onClick: f, children: [
      /* @__PURE__ */ e.jsx(q, {}),
      " ",
      n("Add ending")
    ] })
  ] });
}
function ye({ label: t, value: a, validate: c, onCommit: s, help: i }) {
  const l = P.useId(), [r, u] = P.useState(a), [f, d] = P.useState("");
  P.useEffect(() => {
    u(a), d("");
  }, [a]);
  const g = () => {
    if (r === a) return;
    const p = c(r);
    d(p), p || s(r);
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(o.Label, { htmlFor: l, children: t }),
    /* @__PURE__ */ e.jsx(
      o.Input,
      {
        id: l,
        value: r,
        "aria-invalid": f ? !0 : void 0,
        "aria-describedby": `${l}-help`,
        onChange: (p) => u(p.target.value),
        onBlur: g,
        onKeyDown: (p) => {
          p.key === "Enter" && g(), p.key === "Escape" && (u(a), d(""));
        }
      }
    ),
    /* @__PURE__ */ e.jsx("p", { id: `${l}-help`, className: f ? "cf:text-xs cf:text-destructive" : "cf:text-xs cf:text-muted-foreground", children: f || i })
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
function st(t) {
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
function ge(t) {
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
const it = (t) => t === "is_empty" || t === "is_not_empty", Q = (t) => t === "in" || t === "not_in", Ne = (t) => t === "between";
function be(t) {
  return "field" in t;
}
function xe(t) {
  return t.steps.filter((a) => !tn(a.type));
}
const rt = (t) => t?.type === "yes_no" || t?.type === "consent";
function Y(t, a) {
  const c = xe(t), s = c.find((i) => i.id === a || i.key === a) ?? c[0] ?? t.steps[0];
  return { field: s?.key ?? "field", source: "answer", op: "eq", value: rt(s) ? !0 : "" };
}
function na(t, a) {
  return { if: { all: [Y(t, a)] }, then: nn(t, "jump", a) };
}
function hn(t, a) {
  if (Array.isArray(t)) return t.map((s) => hn(s, a)).join(", ");
  if (typeof t == "boolean") return t ? n("Yes") : n("No");
  const c = a?.options?.find((s) => s.value === t);
  return c ? c.label : t == null ? "" : String(t);
}
function ve(t, a) {
  if ("all" in t || "any" in t) {
    const l = "all" in t ? t.all : t.any;
    return l.length ? l.map((u) => be(u) ? ve(u, a) : `(${ve(u, a)})`).join("all" in t ? ` ${n("and")} ` : ` ${n("or")} `) : n("always");
  }
  const c = t.source ?? "answer", s = c === "answer" ? a.steps.find((l) => l.key === t.field) : void 0, i = c === "answer" ? s?.label || t.field : `${fn(c)} ${t.field}`;
  return it(t.op) ? `${i} ${st(t.op)}` : `${i} ${st(t.op)} ${hn(t.value, s)}`;
}
function aa(t, a) {
  if (t.action === "set_variable") {
    const s = t.operation === "add" ? "+" : t.operation === "subtract" ? "−" : "=";
    return `${ge("set_variable")} ${t.key} ${s} ${String(t.value)}`;
  }
  if (t.action === "end") {
    const s = a.endings.findIndex((i) => i.id === t.to);
    return `${ge("end")} ${s >= 0 ? R(n("ending %d"), s + 1) : t.to}`;
  }
  const c = a.steps.find((s) => s.id === t.to);
  return `${ge(t.action)} ${c ? c.label || c.key : t.to}`;
}
const sa = 50;
function ia({ schema: t, rules: a, onChange: c, after: s, actions: i = ["jump", "show", "hide", "require", "unrequire", "end", "set_variable"] }) {
  const l = (r, u) => c(a.map((f, d) => d === r ? u : f));
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3", children: [
    a.map((r, u) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3 cf:rounded-md cf:border cf:p-3", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
        /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("If") }),
        /* @__PURE__ */ e.jsx(o.Button, { variant: "ghost", size: "icon", className: "cf:size-8", "aria-label": n("Remove rule"), onClick: () => c(a.filter((f, d) => d !== u)), children: /* @__PURE__ */ e.jsx(V, {}) })
      ] }),
      /* @__PURE__ */ e.jsx(le, { schema: t, value: r.if, onChange: (f) => l(u, { ...r, if: f }) }),
      /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("Then") }),
      /* @__PURE__ */ e.jsx(la, { schema: t, value: r.then, actions: i, after: s, onChange: (f) => l(u, { ...r, then: f }) })
    ] }, u)),
    /* @__PURE__ */ e.jsxs(
      o.Button,
      {
        variant: "outline",
        size: "sm",
        className: "cf:self-start",
        disabled: a.length >= sa || !t.steps.length,
        onClick: () => c([...a, na(t, s)]),
        children: [
          /* @__PURE__ */ e.jsx(q, {}),
          " ",
          n("Add rule")
        ]
      }
    )
  ] });
}
function le({ schema: t, value: a, onChange: c, near: s, depth: i = 0 }) {
  const l = be(a) ? { all: [a] } : a, r = "any" in l ? "any" : "all", u = "any" in l ? l.any : l.all, f = (d) => c(r === "any" ? { any: d } : { all: d });
  return /* @__PURE__ */ e.jsxs("div", { className: `cf:flex cf:flex-col cf:gap-2 ${i ? "cf:rounded-md cf:border-l-2 cf:pl-3" : ""}`, children: [
    u.length > 1 && /* @__PURE__ */ e.jsxs(o.Select, { value: r, onValueChange: (d) => c(d === "any" ? { any: u } : { all: u }), children: [
      /* @__PURE__ */ e.jsx(o.SelectTrigger, { className: "cf:w-48", "aria-label": n("Match"), children: /* @__PURE__ */ e.jsx(o.SelectValue, {}) }),
      /* @__PURE__ */ e.jsxs(o.SelectContent, { children: [
        /* @__PURE__ */ e.jsx(o.SelectItem, { value: "all", children: n("All of these are true") }),
        /* @__PURE__ */ e.jsx(o.SelectItem, { value: "any", children: n("Any of these is true") })
      ] })
    ] }),
    u.map((d, g) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-start cf:gap-2", children: [
      /* @__PURE__ */ e.jsx("div", { className: "cf:min-w-0 cf:flex-1", children: be(d) ? /* @__PURE__ */ e.jsx(ra, { schema: t, value: d, onChange: (p) => f(u.map((h, b) => b === g ? p : h)) }) : /* @__PURE__ */ e.jsx(le, { schema: t, value: d, near: s, depth: i + 1, onChange: (p) => f(u.map((h, b) => b === g ? p : h)) }) }),
      /* @__PURE__ */ e.jsx(o.Button, { variant: "ghost", size: "icon", className: "cf:size-8 cf:shrink-0", "aria-label": n("Remove condition"), onClick: () => f(u.filter((p, h) => h !== g)), children: /* @__PURE__ */ e.jsx(V, {}) })
    ] }, g)),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-2", children: [
      /* @__PURE__ */ e.jsxs(o.Button, { variant: "ghost", size: "sm", onClick: () => f([...u, Y(t, s)]), children: [
        /* @__PURE__ */ e.jsx(q, {}),
        " ",
        n("Condition")
      ] }),
      i < 2 && /* @__PURE__ */ e.jsxs(o.Button, { variant: "ghost", size: "sm", onClick: () => f([...u, { any: [Y(t, s)] }]), children: [
        /* @__PURE__ */ e.jsx(q, {}),
        " ",
        n("Group")
      ] })
    ] }),
    !u.length && /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("No conditions: the rule always applies.") })
  ] });
}
function ra({ schema: t, value: a, onChange: c }) {
  const s = a.source ?? "answer", i = s === "answer" ? t.steps.find((r) => r.key === a.field) : void 0, l = i?.options?.length ? i.options : null;
  return (
    // Sized by the inspector it stands in, not by the window: four columns only when there is room for them.
    /* @__PURE__ */ e.jsx("div", { className: "cf:@container", children: /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-2 cf:@sm:grid-cols-2 cf:@2xl:grid-cols-[8rem_minmax(0,1fr)_10rem_minmax(0,1fr)]", children: [
      /* @__PURE__ */ e.jsxs(o.Select, { value: s, onValueChange: (r) => {
        const u = r, f = u === "answer" ? xe(t)[0]?.key : u === "variable" ? t.variables?.[0]?.key : "";
        c({ ...a, source: u, field: f ?? "", value: "" });
      }, children: [
        /* @__PURE__ */ e.jsx(o.SelectTrigger, { "aria-label": n("Compare"), children: /* @__PURE__ */ e.jsx(o.SelectValue, {}) }),
        /* @__PURE__ */ e.jsx(o.SelectContent, { children: ["answer", "variable", "hidden", "url"].map((r) => /* @__PURE__ */ e.jsx(o.SelectItem, { value: r, children: fn(r) }, r)) })
      ] }),
      s === "answer" || s === "variable" ? /* @__PURE__ */ e.jsxs(o.Select, { value: a.field, onValueChange: (r) => c({ ...a, field: r, value: Q(a.op) || Ne(a.op) ? [] : s === "answer" ? Y(t, r).value : "" }), children: [
        /* @__PURE__ */ e.jsx(o.SelectTrigger, { "aria-label": s === "answer" ? n("Question") : n("Variable"), children: /* @__PURE__ */ e.jsx(o.SelectValue, { placeholder: n("Choose…") }) }),
        /* @__PURE__ */ e.jsx(o.SelectContent, { children: s === "answer" ? t.steps.filter((r) => xe(t).includes(r) || r.key === a.field).map((r) => /* @__PURE__ */ e.jsx(o.SelectItem, { value: r.key, children: r.label || r.key }, r.id)) : (t.variables ?? []).map((r) => /* @__PURE__ */ e.jsx(o.SelectItem, { value: r.key, children: r.key }, r.key)) })
      ] }) : /* @__PURE__ */ e.jsx(
        o.Input,
        {
          "aria-label": n("Name"),
          value: a.field,
          placeholder: s === "url" ? "utm_source" : "field_key",
          onChange: (r) => c({ ...a, field: r.target.value })
        }
      ),
      /* @__PURE__ */ e.jsxs(o.Select, { value: a.op, onValueChange: (r) => {
        const u = r;
        c({ ...a, op: u, value: it(u) ? void 0 : Q(u) || Ne(u) ? [] : rt(i) ? !0 : "" });
      }, children: [
        /* @__PURE__ */ e.jsx(o.SelectTrigger, { "aria-label": n("Operator"), children: /* @__PURE__ */ e.jsx(o.SelectValue, {}) }),
        /* @__PURE__ */ e.jsx(o.SelectContent, { children: ta.map((r) => /* @__PURE__ */ e.jsx(o.SelectItem, { value: r, children: st(r) }, r)) })
      ] }),
      !it(a.op) && (Ne(a.op) ? /* @__PURE__ */ e.jsx("div", { className: "cf:grid cf:grid-cols-2 cf:gap-2", children: [0, 1].map((r) => /* @__PURE__ */ e.jsx(
        o.Input,
        {
          "aria-label": r ? n("To") : n("From"),
          value: String((Array.isArray(a.value) ? a.value : [])[r] ?? ""),
          onChange: (u) => {
            const f = [...Array.isArray(a.value) ? a.value : [], "", ""].slice(0, 2);
            f[r] = lt(u.target.value), c({ ...a, value: f });
          }
        },
        r
      )) }) : l && !Q(a.op) ? /* @__PURE__ */ e.jsxs(o.Select, { value: String(a.value ?? ""), onValueChange: (r) => c({ ...a, value: r }), children: [
        /* @__PURE__ */ e.jsx(o.SelectTrigger, { "aria-label": n("Value"), children: /* @__PURE__ */ e.jsx(o.SelectValue, { placeholder: n("Choose…") }) }),
        /* @__PURE__ */ e.jsx(o.SelectContent, { children: l.map((r) => /* @__PURE__ */ e.jsx(o.SelectItem, { value: r.value, children: r.label }, r.id)) })
      ] }) : rt(i) && !Q(a.op) ? /* @__PURE__ */ e.jsxs(o.Select, { value: typeof a.value == "boolean" ? String(a.value) : "", onValueChange: (r) => c({ ...a, value: r === "true" }), children: [
        /* @__PURE__ */ e.jsx(o.SelectTrigger, { "aria-label": n("Value"), children: /* @__PURE__ */ e.jsx(o.SelectValue, { placeholder: n("Choose…") }) }),
        /* @__PURE__ */ e.jsxs(o.SelectContent, { children: [
          /* @__PURE__ */ e.jsx(o.SelectItem, { value: "true", children: n("Yes") }),
          /* @__PURE__ */ e.jsx(o.SelectItem, { value: "false", children: n("No") })
        ] })
      ] }) : /* @__PURE__ */ e.jsx(
        o.Input,
        {
          "aria-label": n("Value"),
          value: Array.isArray(a.value) ? a.value.join(", ") : String(a.value ?? ""),
          placeholder: Q(a.op) ? n("a, b, c") : "",
          onChange: (r) => c({
            ...a,
            value: Q(a.op) ? r.target.value.split(",").map((u) => u.trim()).filter(Boolean) : lt(r.target.value)
          })
        }
      ))
    ] }) })
  );
}
function lt(t) {
  return t.trim() !== "" && Number.isFinite(Number(t)) && !/^0\d/.test(t.trim()) ? Number(t) : t;
}
function la({ schema: t, value: a, actions: c, after: s, onChange: i }) {
  const l = (r) => {
    r === "set_variable" ? i({ action: r, key: t.variables?.[0]?.key ?? "", operation: "set", value: "" }) : r !== "end" && "to" in a && a.action !== "end" ? i({ action: r, to: a.to }) : i(nn(t, r, s));
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-2 cf:sm:grid-cols-[10rem_minmax(0,1fr)]", children: [
    /* @__PURE__ */ e.jsxs(o.Select, { value: a.action, onValueChange: (r) => l(r), children: [
      /* @__PURE__ */ e.jsx(o.SelectTrigger, { "aria-label": n("Action"), children: /* @__PURE__ */ e.jsx(o.SelectValue, {}) }),
      /* @__PURE__ */ e.jsx(o.SelectContent, { children: c.map((r) => /* @__PURE__ */ e.jsx(o.SelectItem, { value: r, children: ge(r) }, r)) })
    ] }),
    a.action === "set_variable" ? /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-3 cf:gap-2", children: [
      /* @__PURE__ */ e.jsxs(o.Select, { value: a.key, onValueChange: (r) => i({ ...a, key: r }), children: [
        /* @__PURE__ */ e.jsx(o.SelectTrigger, { "aria-label": n("Variable"), children: /* @__PURE__ */ e.jsx(o.SelectValue, { placeholder: n("Variable") }) }),
        /* @__PURE__ */ e.jsx(o.SelectContent, { children: (t.variables ?? []).map((r) => /* @__PURE__ */ e.jsx(o.SelectItem, { value: r.key, children: r.key }, r.key)) })
      ] }),
      /* @__PURE__ */ e.jsxs(o.Select, { value: a.operation, onValueChange: (r) => i({ ...a, operation: r }), children: [
        /* @__PURE__ */ e.jsx(o.SelectTrigger, { "aria-label": n("Operation"), children: /* @__PURE__ */ e.jsx(o.SelectValue, {}) }),
        /* @__PURE__ */ e.jsxs(o.SelectContent, { children: [
          /* @__PURE__ */ e.jsx(o.SelectItem, { value: "set", children: n("to") }),
          /* @__PURE__ */ e.jsx(o.SelectItem, { value: "add", children: n("plus") }),
          /* @__PURE__ */ e.jsx(o.SelectItem, { value: "subtract", children: n("minus") })
        ] })
      ] }),
      /* @__PURE__ */ e.jsx(o.Input, { "aria-label": n("Value"), value: String(a.value ?? ""), onChange: (r) => i({ ...a, value: lt(r.target.value) }) })
    ] }) : /* @__PURE__ */ e.jsxs(o.Select, { value: a.to, onValueChange: (r) => i({ ...a, to: r }), children: [
      /* @__PURE__ */ e.jsx(o.SelectTrigger, { "aria-label": n("Target"), children: /* @__PURE__ */ e.jsx(o.SelectValue, { placeholder: n("Choose…") }) }),
      /* @__PURE__ */ e.jsx(o.SelectContent, { children: a.action === "end" ? t.endings.map((r, u) => /* @__PURE__ */ e.jsx(o.SelectItem, { value: r.id, children: K(r, u) }, r.id)) : t.steps.map((r) => /* @__PURE__ */ e.jsx(o.SelectItem, { value: r.id, children: r.label || r.key }, r.id)) })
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
const wt = 100, ma = 500;
function ba(t) {
  const a = t.trim(), c = a.replace(/^https?:\/\/[^/?#]+/i, ""), s = c.replace(/[?#].*$/s, "") || (c === a ? "" : "/");
  return s.length > ma || !/^\/(?!\/)[^*\\\x00-\x1f]*$/.test(s.replace(/\/\*\/*$/, "/")) ? null : s.replace(/\/+$/, "") || "/";
}
function xa(t) {
  const a = /* @__PURE__ */ new Set();
  for (const c of t.split(`
`).filter((s) => s.trim())) {
    const s = ba(c);
    if (!s) return { pages: [], problem: R(n("“%s” is not a page address. Write it like /pricing or /blog/*, or paste the full link."), c.trim()) };
    a.add(s);
  }
  return a.size > wt ? { pages: [], problem: R(n("The list can hold up to %d pages."), wt) } : { pages: [...a], problem: "" };
}
function ft(t) {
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
  const a = [
    { label: n("Basic"), types: ["statement", "short_text", "long_text", "email", "phone", "number", "date"] },
    { label: n("Choices"), types: ["single_choice", "multi_choice", "yes_no", "consent"] },
    { label: n("Ratings"), types: ["rating", "scale", "nps", "slider"] },
    { label: n("Advanced"), types: ["address", "media", "file_upload", "calculated", "hidden", "summary"] }
  ], c = new Set(a.flatMap((s) => s.types));
  return [
    ...a.map((s) => ({ ...s, types: s.types.filter((i) => t.includes(i)) })),
    { label: n("Other"), types: t.filter((s) => !c.has(s)) }
  ].filter((s) => s.types.length > 0);
}
function gn(t) {
  return !["statement", "summary", "media", "hidden", "calculated"].includes(t);
}
const de = ["short_text", "long_text", "email", "phone"];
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
    { path: "validation.minLength", label: n("Minimum length"), kind: "number", section: "validation", types: de },
    { path: "validation.maxLength", label: n("Maximum length"), kind: "number", section: "validation", types: de },
    {
      path: "validation.format",
      label: n("Format"),
      kind: "select",
      section: "validation",
      types: de,
      fallback: "text",
      options: () => [{ value: "text", label: n("Any text") }, { value: "url", label: n("URL") }, { value: "email", label: n("Email address") }]
    },
    { path: "validation.pattern", label: n("Custom pattern (regular expression)"), kind: "text", section: "validation", types: de },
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
function Te(t, a) {
  return ya().filter((c) => c.section === a && (c.types === "all" || (c.types === "input" ? gn(t) : c.types.includes(t))));
}
function ht(t, a) {
  return a.split(".").reduce((c, s) => c && typeof c == "object" ? c[s] : void 0, t);
}
function wa(t, a, c) {
  const s = a.split("."), i = (l, r) => {
    const u = { ...l ?? {} }, f = s[r];
    if (r === s.length - 1)
      c === void 0 || c === "" ? delete u[f] : u[f] = c;
    else {
      const d = i(u[f], r + 1);
      d && Object.keys(d).length ? u[f] = d : delete u[f];
    }
    return u;
  };
  return i(t, 0);
}
const X = "__inherit";
function pe({ target: t, setting: a, onChange: c }) {
  const s = P.useId(), i = ht(t, a.path), l = i ?? a.fallback, r = (h) => c(wa(t, a.path, h)), u = a.help?.(), f = a.inherited?.(), d = f === void 0 ? "" : typeof f == "boolean" ? f ? n("On") : n("Off") : String(f), g = R(n("Site default (%s)"), d || n("empty"));
  if (a.kind === "toggle" && a.inherited)
    return /* @__PURE__ */ e.jsx(jt, { id: s, label: a.label, help: u, children: /* @__PURE__ */ e.jsxs(o.Select, { value: i === void 0 ? X : i ? "on" : "off", onValueChange: (h) => r(h === X ? void 0 : h === "on"), children: [
      /* @__PURE__ */ e.jsx(o.SelectTrigger, { id: s, children: /* @__PURE__ */ e.jsx(o.SelectValue, {}) }),
      /* @__PURE__ */ e.jsxs(o.SelectContent, { children: [
        /* @__PURE__ */ e.jsx(o.SelectItem, { value: X, children: g }),
        /* @__PURE__ */ e.jsx(o.SelectItem, { value: "on", children: n("On") }),
        /* @__PURE__ */ e.jsx(o.SelectItem, { value: "off", children: n("Off") })
      ] })
    ] }) });
  if (a.kind === "toggle") {
    const h = a.invert ? l === !1 : !!l;
    return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-start cf:justify-between cf:gap-4", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1", children: [
        /* @__PURE__ */ e.jsx(o.Label, { htmlFor: s, children: a.label }),
        u && /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: u })
      ] }),
      /* @__PURE__ */ e.jsx(o.Switch, { id: s, checked: h, onCheckedChange: (b) => r(a.invert ? !b : b) })
    ] });
  }
  if (a.kind === "checklist") {
    const h = Array.isArray(l) ? l : [];
    return /* @__PURE__ */ e.jsxs("fieldset", { className: "cf:flex cf:flex-col cf:gap-2", children: [
      /* @__PURE__ */ e.jsx("legend", { className: "cf:mb-1 cf:text-sm cf:font-medium", children: a.label }),
      a.options?.().map((b) => /* @__PURE__ */ e.jsxs("label", { className: "cf:flex cf:items-center cf:gap-2 cf:text-sm", children: [
        /* @__PURE__ */ e.jsx(
          o.Checkbox,
          {
            checked: h.includes(b.value),
            onCheckedChange: (x) => r(x ? [...h.filter((k) => k !== b.value), b.value] : h.filter((k) => k !== b.value))
          }
        ),
        b.label
      ] }, b.value))
    ] });
  }
  if (a.kind === "link")
    return /* @__PURE__ */ e.jsx(ye, { label: a.label, value: String(i ?? ""), validate: (h) => a.validate?.(h.trim()) ?? "", onCommit: (h) => r(h.trim()), ...u ? { help: u } : {} });
  const p = a.inherited ? g : a.fallback !== void 0 && typeof a.fallback != "object" ? String(a.fallback) : void 0;
  return /* @__PURE__ */ e.jsx(jt, { id: s, label: a.label, help: u, children: a.kind === "select" ? /* @__PURE__ */ e.jsxs(o.Select, { value: i === void 0 && a.inherited ? X : String(l ?? ""), onValueChange: (h) => r(h === X ? void 0 : h), children: [
    /* @__PURE__ */ e.jsx(o.SelectTrigger, { id: s, children: /* @__PURE__ */ e.jsx(o.SelectValue, {}) }),
    /* @__PURE__ */ e.jsxs(o.SelectContent, { children: [
      a.inherited && /* @__PURE__ */ e.jsx(o.SelectItem, { value: X, children: g }),
      a.options?.().map((h) => /* @__PURE__ */ e.jsx(o.SelectItem, { value: h.value, children: h.label }, h.value))
    ] })
  ] }) : a.kind === "textarea" ? /* @__PURE__ */ e.jsx(o.Textarea, { id: s, rows: 3, value: String(i ?? ""), placeholder: p, onChange: (h) => r(h.target.value) }) : a.kind === "pages" ? /* @__PURE__ */ e.jsx(ja, { id: s, pages: Array.isArray(i) ? i : [], onChange: r }) : a.kind === "number" ? /* @__PURE__ */ e.jsx(ka, { id: s, value: typeof i == "number" ? i : void 0, placeholder: p, min: a.min, max: a.max, onChange: r }) : a.kind === "list" ? /* @__PURE__ */ e.jsx(
    o.Input,
    {
      id: s,
      value: Array.isArray(i) ? i.join(", ") : "",
      onChange: (h) => r(h.target.value.split(",").map((b) => b.trim()).filter(Boolean))
    }
  ) : a.kind === "color" ? /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-2", children: [
    /* @__PURE__ */ e.jsx(
      "input",
      {
        type: "color",
        "aria-label": R(n("%s colour picker"), a.label),
        className: "cf:h-9 cf:w-12 cf:shrink-0 cf:cursor-pointer cf:rounded-md cf:border cf:bg-transparent",
        style: /^#[0-9a-f]{6}$/i.test(String(i ?? "")) ? void 0 : { opacity: 0.35 },
        value: /^#[0-9a-f]{6}$/i.test(String(i ?? "")) ? String(i) : "#ffffff",
        onChange: (h) => r(h.target.value)
      }
    ),
    /* @__PURE__ */ e.jsx(o.Input, { id: s, value: String(i ?? ""), placeholder: p ?? n("Default"), onChange: (h) => r(h.target.value) })
  ] }) : /* @__PURE__ */ e.jsx(
    o.Input,
    {
      id: s,
      type: a.kind === "date" ? "date" : "text",
      value: String(i ?? ""),
      placeholder: p,
      maxLength: a.max,
      onChange: (h) => r(a.upper ? h.target.value.toUpperCase() : h.target.value)
    }
  ) });
}
function jt({ id: t, label: a, help: c, children: s }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(o.Label, { htmlFor: t, children: a }),
    s,
    c && /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: c })
  ] });
}
function ja({ id: t, pages: a, onChange: c }) {
  const s = a.join(`
`), [i, l] = P.useState(s), [r, u] = P.useState("");
  P.useEffect(() => {
    l(s), u("");
  }, [s]);
  const f = () => {
    const d = xa(i);
    u(d.problem), !d.problem && (l(d.pages.join(`
`)), d.pages.join(`
`) !== s && c(d.pages.length ? d.pages : void 0));
  };
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(
      o.Textarea,
      {
        id: t,
        rows: 4,
        value: i,
        placeholder: `/
/pricing
/blog/*`,
        spellCheck: !1,
        autoCapitalize: "none",
        "aria-invalid": r ? !0 : void 0,
        "aria-describedby": r ? `${t}-problem` : void 0,
        onChange: (d) => l(d.target.value),
        onBlur: f
      }
    ),
    r && /* @__PURE__ */ e.jsx("p", { id: `${t}-problem`, role: "alert", className: "cf:text-xs cf:text-destructive", children: r })
  ] });
}
function ka({ id: t, value: a, placeholder: c, min: s, max: i, onChange: l }) {
  const [r, u] = P.useState(a === void 0 ? "" : String(a));
  return P.useEffect(() => u(a === void 0 ? "" : String(a)), [a]), /* @__PURE__ */ e.jsx(
    o.Input,
    {
      id: t,
      type: "number",
      inputMode: "decimal",
      value: r,
      placeholder: c,
      min: s,
      max: i,
      onChange: (f) => {
        u(f.target.value), f.target.value === "" ? l(void 0) : Number.isFinite(Number(f.target.value)) && l(Number(f.target.value));
      }
    }
  );
}
const Ca = /^[a-z][a-z0-9_]{0,63}$/, Ee = 200;
function Sa({ step: t, schema: a, reservedValues: c, onChange: s, onRenameKey: i, onRenameOption: l, actions: r }) {
  const u = gn(t.type), f = Te(t.type, "validation");
  return /* @__PURE__ */ e.jsxs(o.Card, { className: "cf:gap-4", children: [
    /* @__PURE__ */ e.jsxs(o.CardHeader, { className: "cf:flex cf:flex-row cf:items-start cf:justify-between cf:gap-2", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:min-w-0", children: [
        /* @__PURE__ */ e.jsx(o.CardTitle, { className: "cf:truncate", children: t.label || t.key }),
        /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: ft(t.type) })
      ] }),
      r
    ] }),
    /* @__PURE__ */ e.jsx(o.CardContent, { children: /* @__PURE__ */ e.jsxs(o.Tabs, { defaultValue: "content", children: [
      /* @__PURE__ */ e.jsxs(o.TabsList, { children: [
        /* @__PURE__ */ e.jsx(o.TabsTrigger, { value: "content", children: n("Content") }),
        f.length > 0 && /* @__PURE__ */ e.jsx(o.TabsTrigger, { value: "validation", children: n("Validation") }),
        /* @__PURE__ */ e.jsxs(o.TabsTrigger, { value: "logic", children: [
          n("Rules"),
          (t.logic?.length ?? 0) + (t.showIf ? 1 : 0) ? ` · ${(t.logic?.length ?? 0) + (t.showIf ? 1 : 0)}` : ""
        ] }),
        /* @__PURE__ */ e.jsx(o.TabsTrigger, { value: "advanced", children: n("Advanced") })
      ] }),
      /* @__PURE__ */ e.jsxs(o.TabsContent, { value: "logic", className: "cf:mt-4 cf:flex cf:flex-col cf:gap-3", children: [
        /* @__PURE__ */ e.jsx(Na, { step: t, schema: a, onChange: s }),
        /* @__PURE__ */ e.jsx("h3", { className: "cf:mt-2 cf:text-sm cf:font-medium", children: n("After the answer") }),
        /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("Rules run after this question is answered, in order. A choice can also lead somewhere on its own (Content → option → More).") }),
        /* @__PURE__ */ e.jsx(ia, { schema: a, rules: t.logic ?? [], after: t.id, onChange: (d) => s({ ...t, logic: d }) })
      ] }),
      /* @__PURE__ */ e.jsxs(o.TabsContent, { value: "content", className: "cf:mt-4 cf:flex cf:flex-col cf:gap-4", children: [
        /* @__PURE__ */ e.jsx(Ta, { step: t, onChange: s }),
        u && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
          /* @__PURE__ */ e.jsx(o.Label, { htmlFor: `cf-required-${t.id}`, children: n("Required") }),
          /* @__PURE__ */ e.jsx(
            o.Switch,
            {
              id: `cf-required-${t.id}`,
              checked: t.required || t.type === "consent",
              disabled: t.type === "consent",
              onCheckedChange: (d) => s({ ...t, required: d })
            }
          )
        ] }),
        Te(t.type, "content").map((d) => /* @__PURE__ */ e.jsx(pe, { target: t, setting: d, onChange: s }, d.path)),
        (t.type === "single_choice" || t.type === "multi_choice") && /* @__PURE__ */ e.jsx(Ea, { step: t, schema: a, reservedValues: c, onChange: s, onRenameOption: l }),
        ["rating", "scale", "nps"].includes(t.type) && /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("Rating: 1–5, scale: 1–10, NPS: 0–10. Answers are stored as numbers.") })
      ] }),
      f.length > 0 && /* @__PURE__ */ e.jsx(o.TabsContent, { value: "validation", className: "cf:mt-4 cf:flex cf:flex-col cf:gap-4", children: f.map((d) => /* @__PURE__ */ e.jsx(pe, { target: t, setting: d, onChange: s }, `${d.path}-${d.label}`)) }),
      /* @__PURE__ */ e.jsxs(o.TabsContent, { value: "advanced", className: "cf:mt-4 cf:flex cf:flex-col cf:gap-4", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(o.Label, { htmlFor: `cf-label-${t.id}`, children: n("Label") }),
          /* @__PURE__ */ e.jsx(o.Input, { id: `cf-label-${t.id}`, value: t.label, onChange: (d) => s({ ...t, label: d.target.value }) }),
          /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("How the question is named in the inbox, exports and emails. Follows the first message until you change it.") })
        ] }),
        /* @__PURE__ */ e.jsx(
          ye,
          {
            label: n("Field key"),
            value: t.key,
            onCommit: i,
            validate: (d) => Ca.test(d) ? a.steps.some((g) => g.id !== t.id && g.key === d) ? n("Another field already uses this key.") : "" : n("Start with a lowercase letter; use only lowercase letters, numbers and underscores (64 max)."),
            help: n("Applied when you leave the field. Rules, merge tags, formulas and notifications that use the old key are updated.")
          }
        ),
        Te(t.type, "advanced").map((d) => /* @__PURE__ */ e.jsx(pe, { target: t, setting: d, onChange: s }, d.path))
      ] })
    ] }, t.id) })
  ] });
}
function Na({ step: t, schema: a, onChange: c }) {
  const s = a.steps.findIndex((f) => f.id === t.id), i = a.steps.filter((f, d) => d < s || Cn(t.showIf, f.key)), l = { ...a, steps: i }, r = xe(l).at(-1)?.id, u = (f) => c(Sn(t, f));
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3 cf:rounded-md cf:border cf:p-3", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between cf:gap-3", children: [
      /* @__PURE__ */ e.jsx(o.Label, { htmlFor: `cf-show-if-${t.id}`, children: n("Show this question only if…") }),
      /* @__PURE__ */ e.jsx(
        o.Switch,
        {
          id: `cf-show-if-${t.id}`,
          checked: !!t.showIf,
          disabled: !t.showIf && !r,
          onCheckedChange: (f) => u(f ? { all: [Y(l, r)] } : null)
        }
      )
    ] }),
    t.showIf ? /* @__PURE__ */ e.jsx(le, { schema: l, value: t.showIf, near: r, onChange: (f) => u(be(f) || ("any" in f ? f.any : f.all).length ? f : null) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: r ? n("Off: every visitor who gets here is asked.") : n("Add a question before this one to use its answer here.") })
  ] });
}
function Ta({ step: t, onChange: a }) {
  const c = (s) => a(Nn(t, s));
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3", children: [
    t.messages.map((s, i) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
        /* @__PURE__ */ e.jsx(o.Label, { htmlFor: `cf-message-${t.id}-${i}`, children: t.messages.length > 1 ? R(n("Message %d"), i + 1) : n("Bot message") }),
        t.messages.length > 1 && /* @__PURE__ */ e.jsx(o.Button, { variant: "ghost", size: "sm", className: "cf:h-7 cf:text-destructive", onClick: () => c(t.messages.filter((l, r) => r !== i)), children: n("Remove") })
      ] }),
      /* @__PURE__ */ e.jsx(
        o.Textarea,
        {
          id: `cf-message-${t.id}-${i}`,
          rows: 2,
          value: s,
          onChange: (l) => c(t.messages.map((r, u) => u === i ? l.target.value : r))
        }
      )
    ] }, i)),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between cf:gap-2", children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("Use {{field_key}} to repeat an earlier answer.") }),
      /* @__PURE__ */ e.jsxs(o.Button, { variant: "outline", size: "sm", disabled: t.messages.length >= 20, onClick: () => c([...t.messages, ""]), children: [
        /* @__PURE__ */ e.jsx(q, {}),
        " ",
        n("Add message")
      ] })
    ] })
  ] });
}
function Ea({ step: t, schema: a, reservedValues: c, onChange: s, onRenameOption: i }) {
  const l = t.options ?? [], [r, u] = P.useState(""), f = (h) => s({ ...t, options: h }), d = () => [...c, ...l.map((h) => h.value)], g = () => {
    const h = R(n("Option %d"), l.length + 1);
    f([...l, bt(xt(h, d()), h)]);
  }, p = () => {
    const h = d(), b = r.split(`
`).map((x) => x.trim()).filter(Boolean).slice(0, Ee - l.length).map((x) => {
      const k = xt(x, h);
      return h.push(k), bt(k, x);
    });
    f([...l, ...b]), u("");
  };
  return /* @__PURE__ */ e.jsxs("fieldset", { className: "cf:flex cf:flex-col cf:gap-3", children: [
    /* @__PURE__ */ e.jsx("legend", { className: "cf:mb-1 cf:text-sm cf:font-medium", children: n("Options") }),
    /* @__PURE__ */ e.jsx(o.SortableList, { items: l, getId: (h) => h.id, getLabel: (h) => h.label, onReorder: (h) => f(h), children: (h, { handle: b }) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2 cf:rounded-md cf:border cf:p-3", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:gap-2", children: [
        /* @__PURE__ */ e.jsx(o.SortableHandle, { ...b, label: R(n("Move %s"), h.label) }),
        /* @__PURE__ */ e.jsx(
          o.Input,
          {
            "aria-label": n("Option label"),
            value: h.label,
            onChange: (x) => f(l.map((k) => k.id === h.id ? { ...k, label: x.target.value } : k))
          }
        ),
        /* @__PURE__ */ e.jsx(
          o.Button,
          {
            variant: "ghost",
            size: "icon",
            className: "cf:size-8 cf:shrink-0",
            "aria-label": R(n("Remove %s"), h.label),
            disabled: l.length <= 1,
            onClick: () => f(l.filter((x) => x.id !== h.id)),
            children: /* @__PURE__ */ e.jsx(V, {})
          }
        )
      ] }),
      /* @__PURE__ */ e.jsxs("details", { className: "cf:text-sm", children: [
        /* @__PURE__ */ e.jsx("summary", { className: "cf:cursor-pointer cf:text-muted-foreground", children: n("More") }),
        /* @__PURE__ */ e.jsxs("div", { className: "cf:mt-2 cf:flex cf:flex-col cf:gap-3", children: [
          /* @__PURE__ */ e.jsx(
            ye,
            {
              label: n("Stored value"),
              value: h.value,
              onCommit: (x) => i(h.id, x),
              validate: (x) => x.trim() ? x.length > 255 ? n("Use 255 characters or fewer.") : l.some((k) => k.id !== h.id && k.value === x) || c.includes(x) ? n("Another option already uses this value.") : "" : n("Enter a stored value."),
              help: n("What exports and rules see. Rules that compare against it are updated.")
            }
          ),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-2 cf:gap-2", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(o.Label, { children: n("Emoji") }),
              /* @__PURE__ */ e.jsx(o.Input, { value: h.emoji ?? "", onChange: (x) => f(l.map((k) => k.id === h.id ? { ...k, emoji: x.target.value } : k)) })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(o.Label, { children: n("Reaction text") }),
              /* @__PURE__ */ e.jsx(o.Input, { value: h.reaction ?? "", onChange: (x) => f(l.map((k) => k.id === h.id ? { ...k, reaction: x.target.value } : k)) })
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "cf:flex cf:items-center cf:gap-2", children: [
            /* @__PURE__ */ e.jsx(o.Checkbox, { checked: !!h.isExclusive, onCheckedChange: (x) => f(l.map((k) => k.id === h.id ? { ...k, isExclusive: x } : k)) }),
            n("Exclusive (none of the above)")
          ] }),
          /* @__PURE__ */ e.jsx(
            Ba,
            {
              option: h,
              step: t,
              schema: a,
              onChange: (x) => f(l.map((k) => k.id === h.id ? { ...k, logic: x } : k))
            }
          ),
          t.type === "single_choice" && /* @__PURE__ */ e.jsxs("label", { className: "cf:flex cf:items-center cf:gap-2", children: [
            /* @__PURE__ */ e.jsx(o.Checkbox, { checked: !!h.isOther, onCheckedChange: (x) => f(l.map((k) => k.id === h.id ? { ...k, isOther: x } : k)) }),
            n("“Other”: lets the visitor type an answer")
          ] })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ e.jsxs(o.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: l.length >= Ee, onClick: g, children: [
      /* @__PURE__ */ e.jsx(q, {}),
      " ",
      n("Add option")
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsx(o.Label, { htmlFor: `cf-bulk-${t.id}`, children: n("Add several (one per line)") }),
      /* @__PURE__ */ e.jsx(o.Textarea, { id: `cf-bulk-${t.id}`, rows: 3, value: r, onChange: (h) => u(h.target.value) }),
      /* @__PURE__ */ e.jsx(o.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: !r.trim() || l.length >= Ee, onClick: p, children: n("Add these options") })
    ] })
  ] });
}
function Ba({ option: t, step: a, schema: c, onChange: s }) {
  const i = t.logic ?? [], l = i.length === 1 ? i[0] : null, r = l && "all" in l.if && l.if.all.length === 0 && l.then.action === "jump" ? l.then.to : "";
  if (i.length && !r)
    return /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: R(n("This choice has %d rules of its own."), i.length) });
  const u = c.steps.slice(c.steps.findIndex((f) => f.id === a.id) + 1);
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(o.Label, { children: n("When chosen, continue to") }),
    /* @__PURE__ */ e.jsxs(o.Select, { value: r || "next", onValueChange: (f) => s(f === "next" ? [] : [{ if: { all: [] }, then: { action: "jump", to: f } }]), children: [
      /* @__PURE__ */ e.jsx(o.SelectTrigger, { "aria-label": n("When chosen, continue to"), children: /* @__PURE__ */ e.jsx(o.SelectValue, {}) }),
      /* @__PURE__ */ e.jsxs(o.SelectContent, { children: [
        /* @__PURE__ */ e.jsx(o.SelectItem, { value: "next", children: n("The next question") }),
        u.map((f) => /* @__PURE__ */ e.jsx(o.SelectItem, { value: f.id, children: f.label || f.key }, f.id))
      ] })
    ] })
  ] });
}
function Ia(t) {
  return t.runtimeUrl || `${t.pluginUrl}build/runtime/runtime.js`;
}
function Aa(t, a) {
  const c = t.settings.sessions ?? {};
  return {
    form: {
      id: t.id || 1,
      title: t.title,
      slug: t.slug,
      version: t.version,
      schema: t.schema,
      appearance: t.settings.appearance ?? a.defaults?.appearance ?? {},
      phrases: t.settings.phrases ?? {},
      session: {
        savePartial: c.savePartial ?? !0,
        resumeEnabled: c.resumeEnabled ?? !0,
        resumePrompt: c.resumePrompt ?? !0,
        resumeDays: c.resumeDays ?? 30,
        storageNotice: c.storageNotice ?? !1
      },
      completion: { review: t.settings.completion?.review ?? "off" },
      language: t.settings.language ?? "site"
    },
    features: { ...a.features, engagement: !1 }
  };
}
function _a(t) {
  typeof t == "function" ? t() : t?.unmount ? t.unmount() : t?.destroy?.();
}
function kt({ form: t, config: a, height: c = 560 }) {
  const s = P.useRef(null), [i, l] = P.useState(""), [r, u] = P.useState(0), { flowPositions: f, ...d } = t.schema, g = JSON.stringify({ title: t.title, schema: d, settings: t.settings });
  return P.useEffect(() => {
    let p, h = !0;
    const b = window.setTimeout(async () => {
      try {
        const x = await import(
          /* @vite-ignore */
          Ia(a)
        );
        if (!h || !s.current) return;
        s.current.replaceChildren(), p = x.mountRuntime(s.current, {
          form: Aa(t, a),
          preview: !0,
          locale: a.locale,
          context: { now: (/* @__PURE__ */ new Date()).toISOString(), ...t.settings.completion?.defaultEndingId ? { defaultEndingId: t.settings.completion.defaultEndingId } : {} }
        }), l("");
      } catch (x) {
        h && l(ne(x));
      }
    }, 500);
    return () => {
      h = !1, window.clearTimeout(b), _a(p);
    };
  }, [g, r, a]), /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("Preview: answers are not sent or saved.") }),
      /* @__PURE__ */ e.jsxs(o.Button, { variant: "ghost", size: "sm", onClick: () => u((p) => p + 1), children: [
        /* @__PURE__ */ e.jsx(Rn, {}),
        " ",
        n("Start over")
      ] })
    ] }),
    i && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", role: "alert", children: i }),
    /* @__PURE__ */ e.jsx("div", { ref: s, "data-testid": "chat-preview", className: "cf:overflow-auto cf:rounded-lg cf:border cf:bg-background", style: { height: c } })
  ] });
}
function Ma({ form: t, onChange: a, onOpenStep: c }) {
  const { schema: s } = t, i = P.useMemo(() => un(s), [s]), l = (g) => a({ ...t, schema: { ...s, ...g } }), r = s.variables ?? [], u = s.outcomes ?? [], f = (g) => `${n("if")} ${ve(g.if, s)}: ${aa(g.then, s)}`, d = s.steps.flatMap((g) => [
    ...g.showIf ? [{ step: g, option: "", text: R(n("only if %s"), ve(g.showIf, s)) }] : [],
    ...(g.logic ?? []).map((p) => ({ step: g, option: "", text: f(p) })),
    ...(g.options ?? []).flatMap((p) => (p.logic ?? []).map((h) => ({ step: g, option: p.label, text: f(h) })))
  ]);
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    i.length > 0 && /* @__PURE__ */ e.jsxs(o.Card, { className: "cf:border-amber-500/50", children: [
      /* @__PURE__ */ e.jsx(o.CardHeader, { children: /* @__PURE__ */ e.jsx(o.CardTitle, { children: R(n("%d problems to check"), i.length) }) }),
      /* @__PURE__ */ e.jsx(o.CardContent, { children: /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-1 cf:text-sm", children: i.slice(0, 20).map((g, p) => {
        const h = /^\/steps\/(\d+)/.exec(g.path ?? ""), b = h ? s.steps[Number(h[1])] : void 0;
        return /* @__PURE__ */ e.jsxs("li", { children: [
          b ? /* @__PURE__ */ e.jsx("button", { type: "button", className: "cf:underline cf:underline-offset-4", onClick: () => c(b.id), children: b.label || b.key }) : null,
          b ? ": " : "",
          g.message
        ] }, p);
      }) }) })
    ] }),
    /* @__PURE__ */ e.jsxs(o.Card, { children: [
      /* @__PURE__ */ e.jsxs(o.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(o.CardTitle, { children: n("Rules") }),
        /* @__PURE__ */ e.jsx(o.CardDescription, { children: n("When a question is asked, and what happens after its answer. Edit them on the question, under Rules.") })
      ] }),
      /* @__PURE__ */ e.jsx(o.CardContent, { children: d.length ? /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-2 cf:text-sm", children: d.map(({ step: g, option: p, text: h }, b) => /* @__PURE__ */ e.jsxs("li", { className: "cf:flex cf:flex-wrap cf:items-baseline cf:gap-x-2", children: [
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "cf:font-medium cf:underline-offset-4 cf:hover:underline", onClick: () => c(g.id), children: g.label || g.key }),
        p && /* @__PURE__ */ e.jsx(o.Badge, { variant: "outline", children: p }),
        /* @__PURE__ */ e.jsx("span", { className: "cf:text-muted-foreground", children: h })
      ] }, b)) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: n("No rules yet: every visitor gets the questions in order.") }) })
    ] }),
    /* @__PURE__ */ e.jsxs(o.Card, { children: [
      /* @__PURE__ */ e.jsxs(o.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(o.CardTitle, { children: n("Variables") }),
        /* @__PURE__ */ e.jsx(o.CardDescription, { children: n("Values rules can set and add to (a score, a tag), usable in conditions, and in formulas as variable.key.") })
      ] }),
      /* @__PURE__ */ e.jsxs(o.CardContent, { className: "cf:flex cf:flex-col cf:gap-3", children: [
        r.map((g) => /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:items-end cf:gap-2 cf:sm:grid-cols-[minmax(0,1fr)_9rem_minmax(0,1fr)_auto]", children: [
          /* @__PURE__ */ e.jsx(
            ye,
            {
              label: n("Key"),
              value: g.key,
              validate: (p) => /^[a-z][a-z0-9_]{0,63}$/.test(p) ? r.some((h) => h !== g && h.key === p) ? n("Already used.") : "" : n("Lowercase letters, numbers and underscores."),
              onCommit: (p) => a(Tn(t, g.key, p))
            }
          ),
          /* @__PURE__ */ e.jsxs(o.Select, { value: g.type, onValueChange: (p) => l({ variables: r.map((h) => h === g ? { ...h, type: p, default: p === "number" ? 0 : p === "boolean" ? !1 : "" } : h) }), children: [
            /* @__PURE__ */ e.jsx(o.SelectTrigger, { "aria-label": n("Type"), children: /* @__PURE__ */ e.jsx(o.SelectValue, {}) }),
            /* @__PURE__ */ e.jsxs(o.SelectContent, { children: [
              /* @__PURE__ */ e.jsx(o.SelectItem, { value: "number", children: n("Number") }),
              /* @__PURE__ */ e.jsx(o.SelectItem, { value: "string", children: n("Text") }),
              /* @__PURE__ */ e.jsx(o.SelectItem, { value: "boolean", children: n("Yes / No") })
            ] })
          ] }),
          /* @__PURE__ */ e.jsx(
            o.Input,
            {
              "aria-label": n("Starting value"),
              value: String(g.default ?? ""),
              onChange: (p) => l({
                variables: r.map((h) => h === g ? {
                  ...h,
                  default: g.type === "number" ? Number(p.target.value) || 0 : g.type === "boolean" ? p.target.value === "true" : p.target.value
                } : h)
              })
            }
          ),
          /* @__PURE__ */ e.jsx(o.Button, { variant: "ghost", size: "icon", "aria-label": R(n("Remove %s"), g.key), onClick: () => a(En(t, g.key)), children: /* @__PURE__ */ e.jsx(V, {}) })
        ] }, g.key)),
        /* @__PURE__ */ e.jsxs(o.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: r.length >= 50, onClick: () => {
          let g = r.length + 1;
          for (; r.some((p) => p.key === `score_${g}`); ) g++;
          l({ variables: [...r, { key: r.length ? `score_${g}` : "score", type: "number", default: 0 }] });
        }, children: [
          /* @__PURE__ */ e.jsx(q, {}),
          " ",
          n("Add variable")
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e.jsxs(o.Card, { children: [
      /* @__PURE__ */ e.jsxs(o.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(o.CardTitle, { children: n("Outcomes") }),
        /* @__PURE__ */ e.jsx(o.CardDescription, { children: n("Choose the ending by the answers: the first outcome whose conditions match wins; otherwise the default ending is used.") })
      ] }),
      /* @__PURE__ */ e.jsxs(o.CardContent, { className: "cf:flex cf:flex-col cf:gap-3", children: [
        u.map((g, p) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2 cf:rounded-md cf:border cf:p-3", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between cf:gap-2", children: [
            /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("End with") }),
            /* @__PURE__ */ e.jsxs(o.Select, { value: g.endingId, onValueChange: (h) => l({ outcomes: u.map((b, x) => x === p ? { ...b, endingId: h } : b) }), children: [
              /* @__PURE__ */ e.jsx(o.SelectTrigger, { className: "cf:max-w-xs", "aria-label": n("Ending"), children: /* @__PURE__ */ e.jsx(o.SelectValue, {}) }),
              /* @__PURE__ */ e.jsx(o.SelectContent, { children: s.endings.map((h, b) => /* @__PURE__ */ e.jsx(o.SelectItem, { value: h.id, children: K(h, b) }, h.id)) })
            ] }),
            /* @__PURE__ */ e.jsx(o.Button, { variant: "ghost", size: "icon", "aria-label": n("Remove outcome"), onClick: () => l({ outcomes: u.filter((h, b) => b !== p) }), children: /* @__PURE__ */ e.jsx(V, {}) })
          ] }),
          /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("when") }),
          /* @__PURE__ */ e.jsx(le, { schema: s, value: g.if, onChange: (h) => l({ outcomes: u.map((b, x) => x === p ? { ...b, if: h } : b) }) })
        ] }, p)),
        /* @__PURE__ */ e.jsxs(o.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: u.length >= 50, onClick: () => l({
          outcomes: [...u, { if: { all: [Y(s)] }, endingId: s.endings[0].id }]
        }), children: [
          /* @__PURE__ */ e.jsx(q, {}),
          " ",
          n("Add outcome")
        ] })
      ] })
    ] })
  ] });
}
const Pa = 20, Be = (t) => t.split(",").map((a) => a.trim()).filter(Boolean).slice(0, 15);
function La({ api: t, form: a, siteEmails: c, onChange: s, save: i }) {
  const l = a.settings.notifications ?? {}, r = (B) => s({ ...a, settings: { ...a.settings, notifications: B } }), u = (B, m) => r({ ...l, [B]: m }), f = a.schema.steps.filter((B) => B.type === "email"), [d, g] = P.useState(null), [p, h] = P.useState(null), b = (B) => u(B, [...l[B] ?? [], B === "admin" ? { id: et("mail"), enabled: !0, to: [], subject: n("New submission"), body: "{{all_answers}}" } : { id: et("reply"), enabled: !0, emailField: f[0]?.key, subject: n("Thank you for your submission"), body: "{{all_answers}}" }]), x = async (B) => {
    try {
      const m = await i();
      g(await t.request("admin/notifications/preview", "POST", { formId: m.id, notificationId: B.id, answers: {} }));
    } catch (m) {
      o.toast.error(ne(m));
    }
  }, k = (B, m, y) => {
    const w = l[B] ?? [], j = (C) => u(B, w.map((S) => S.id === C.id ? C : S));
    return /* @__PURE__ */ e.jsxs(o.Card, { children: [
      /* @__PURE__ */ e.jsxs(o.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(o.CardTitle, { children: m }),
        /* @__PURE__ */ e.jsx(o.CardDescription, { children: y })
      ] }),
      /* @__PURE__ */ e.jsxs(o.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
        w.map((C, S) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3 cf:rounded-md cf:border cf:p-4", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between cf:gap-2", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:gap-2", children: [
              /* @__PURE__ */ e.jsx(o.Switch, { checked: C.enabled, "aria-label": n("Enabled"), onCheckedChange: (v) => j({ ...C, enabled: v }) }),
              /* @__PURE__ */ e.jsx("span", { className: "cf:font-medium", children: C.subject || R(n("Email %d"), S + 1) })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-1", children: [
              /* @__PURE__ */ e.jsxs(o.Button, { variant: "ghost", size: "sm", onClick: () => {
                x(C);
              }, children: [
                /* @__PURE__ */ e.jsx(Fn, {}),
                " ",
                n("Preview")
              ] }),
              /* @__PURE__ */ e.jsxs(o.Button, { variant: "ghost", size: "sm", onClick: () => h(C), children: [
                /* @__PURE__ */ e.jsx(On, {}),
                " ",
                n("Send a test")
              ] }),
              /* @__PURE__ */ e.jsx(o.Button, { variant: "ghost", size: "icon", className: "cf:size-8", "aria-label": n("Remove email"), onClick: () => u(B, w.filter((v) => v.id !== C.id)), children: /* @__PURE__ */ e.jsx(V, {}) })
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-3 cf:sm:grid-cols-3", children: [
            B === "admin" ? /* @__PURE__ */ e.jsx(H, { label: n("To"), value: (C.to ?? []).join(", "), placeholder: "team@example.com", onChange: (v) => j({ ...C, to: Be(v) }) }) : /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(o.Label, { children: n("Send to the address in") }),
              /* @__PURE__ */ e.jsxs(o.Select, { value: C.emailField ?? "", onValueChange: (v) => j({ ...C, emailField: v }), children: [
                /* @__PURE__ */ e.jsx(o.SelectTrigger, { "aria-label": n("Email question"), children: /* @__PURE__ */ e.jsx(o.SelectValue, { placeholder: n("Choose an email question") }) }),
                /* @__PURE__ */ e.jsx(o.SelectContent, { children: f.map((v) => /* @__PURE__ */ e.jsx(o.SelectItem, { value: v.key, children: v.label || v.key }, v.id)) })
              ] })
            ] }),
            /* @__PURE__ */ e.jsx(H, { label: n("Cc"), value: (C.cc ?? []).join(", "), onChange: (v) => j({ ...C, cc: Be(v) }) }),
            /* @__PURE__ */ e.jsx(H, { label: n("Bcc"), value: (C.bcc ?? []).join(", "), onChange: (v) => j({ ...C, bcc: Be(v) }) })
          ] }),
          /* @__PURE__ */ e.jsx(H, { label: n("Subject"), value: C.subject, onChange: (v) => j({ ...C, subject: v }) }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
            /* @__PURE__ */ e.jsx(o.Label, { htmlFor: `cf-body-${C.id}`, children: n("Message") }),
            /* @__PURE__ */ e.jsx(o.Textarea, { id: `cf-body-${C.id}`, rows: 6, value: C.body, onChange: (v) => j({ ...C, body: v.target.value }) }),
            /* @__PURE__ */ e.jsxs("p", { className: "cf:text-xs cf:text-muted-foreground", children: [
              n("Merge tags: {{all_answers}}, {{field_key}}, {{form_title}}, {{submission_id}}, {{site_name}}, {{date}}"),
              B === "admin" ? ", {{admin_link}}, {{meta_table}}" : ""
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-3 cf:sm:grid-cols-3", children: [
            /* @__PURE__ */ e.jsx(H, { label: n("Reply-to"), value: C.replyTo ?? "", onChange: (v) => j({ ...C, replyTo: v }) }),
            /* @__PURE__ */ e.jsx(H, { label: n("From name"), value: C.fromName ?? "", placeholder: n("Site default"), onChange: (v) => j({ ...C, fromName: v }) }),
            /* @__PURE__ */ e.jsx(
              H,
              {
                label: n("Delay (seconds)"),
                value: C.delaySeconds ? String(C.delaySeconds) : "",
                placeholder: "0",
                onChange: (v) => j({ ...C, delaySeconds: Math.max(0, Math.min(86400, Number(v) || 0)) })
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
            /* @__PURE__ */ e.jsx(o.Label, { htmlFor: `cf-conditions-${C.id}`, children: n("Only when the answers match") }),
            /* @__PURE__ */ e.jsx(
              o.Switch,
              {
                id: `cf-conditions-${C.id}`,
                checked: !!C.conditions,
                onCheckedChange: (v) => j(v ? { ...C, conditions: { all: [Y(a.schema)] } } : (({ conditions: T, ...E }) => E)(C))
              }
            )
          ] }),
          C.conditions && /* @__PURE__ */ e.jsx(le, { schema: a.schema, value: C.conditions, onChange: (v) => j({ ...C, conditions: v }) })
        ] }, C.id)),
        /* @__PURE__ */ e.jsxs(o.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: w.length >= Pa, onClick: () => b(B), children: [
          /* @__PURE__ */ e.jsx(q, {}),
          " ",
          B === "admin" ? n("Add admin email") : n("Add autoresponder")
        ] })
      ] })
    ] });
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    c && /* @__PURE__ */ e.jsxs("p", { className: "cf:text-sm cf:text-muted-foreground", children: [
      R(n("These emails belong to this form alone. A rule for all forms, or for this one with the condition form_id = %d, is made under"), a.id),
      " ",
      /* @__PURE__ */ e.jsx(ct.Link, { href: c, className: "cf:font-medium cf:text-foreground cf:underline cf:underline-offset-4", children: n("Settings → Email notifications") }),
      "."
    ] }),
    k("admin", n("Admin notifications"), n("Sent to you or your team when someone submits.")),
    /* @__PURE__ */ e.jsx(o.Card, { children: /* @__PURE__ */ e.jsxs(o.CardContent, { className: "cf:flex cf:items-center cf:justify-between cf:gap-4 cf:pt-6", children: [
      /* @__PURE__ */ e.jsx(o.Label, { htmlFor: "cf-notify-abandoned", children: n("Also notify when a visitor leaves contact details but does not finish") }),
      /* @__PURE__ */ e.jsx(o.Switch, { id: "cf-notify-abandoned", checked: !!l.notifyAbandoned, onCheckedChange: (B) => r({ ...l, notifyAbandoned: B }) })
    ] }) }),
    k("autoresponders", n("Autoresponders"), n("Sent to the visitor, at the email address they typed.")),
    /* @__PURE__ */ e.jsx(o.Card, { children: /* @__PURE__ */ e.jsxs(o.CardContent, { className: "cf:flex cf:items-center cf:justify-between cf:gap-4 cf:pt-6", children: [
      /* @__PURE__ */ e.jsx(o.Label, { htmlFor: "cf-first-match", children: n("Send only the first autoresponder that matches") }),
      /* @__PURE__ */ e.jsx(o.Switch, { id: "cf-first-match", checked: !!l.firstMatchOnly, onCheckedChange: (B) => r({ ...l, firstMatchOnly: B }) })
    ] }) }),
    /* @__PURE__ */ e.jsx(o.Dialog, { open: d !== null, onOpenChange: (B) => !B && g(null), children: /* @__PURE__ */ e.jsxs(o.DialogContent, { className: "cf:max-w-3xl", children: [
      /* @__PURE__ */ e.jsxs(o.DialogHeader, { children: [
        /* @__PURE__ */ e.jsx(o.DialogTitle, { children: d?.subject }),
        /* @__PURE__ */ e.jsx(o.DialogDescription, { children: n("With sample answers. Links and buttons are not clickable here.") })
      ] }),
      /* @__PURE__ */ e.jsx("iframe", { title: n("Email preview"), sandbox: "", srcDoc: d?.html ?? "", className: "cf:h-[60vh] cf:w-full cf:rounded-md cf:border cf:bg-white" }),
      /* @__PURE__ */ e.jsx(o.DialogFooter, { children: /* @__PURE__ */ e.jsx(o.Button, { variant: "outline", onClick: () => g(null), children: n("Close") }) })
    ] }) }),
    /* @__PURE__ */ e.jsx(Ra, { api: t, form: a, notification: p, onClose: () => h(null) })
  ] });
}
function H({ label: t, value: a, placeholder: c, onChange: s }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(o.Label, { children: t }),
    /* @__PURE__ */ e.jsx(o.Input, { "aria-label": t, value: a, placeholder: c, onChange: (i) => s(i.target.value) })
  ] });
}
function Ra({ api: t, form: a, notification: c, onClose: s }) {
  const [i, l] = P.useState(""), [r, u] = P.useState(!1), [f, d] = P.useState("");
  P.useEffect(() => d(""), [c]);
  const g = async () => {
    u(!0), d("");
    try {
      await t.request("admin/notifications/test", "POST", { formId: a.id, notificationId: c.id, to: i }), o.toast.success(R(n("Test email sent to %s."), i)), s();
    } catch (p) {
      d(ne(p));
    } finally {
      u(!1);
    }
  };
  return /* @__PURE__ */ e.jsx(o.Dialog, { open: c !== null, onOpenChange: (p) => !p && s(), children: /* @__PURE__ */ e.jsxs(o.DialogContent, { children: [
    /* @__PURE__ */ e.jsxs(o.DialogHeader, { children: [
      /* @__PURE__ */ e.jsx(o.DialogTitle, { children: n("Send a test email") }),
      /* @__PURE__ */ e.jsx(o.DialogDescription, { children: n("Uses the published version of this email, with sample answers. Publish first to test your latest changes.") })
    ] }),
    /* @__PURE__ */ e.jsx(o.Input, { type: "email", "aria-label": n("Send the test to"), placeholder: "you@example.com", value: i, onChange: (p) => l(p.target.value) }),
    f && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", role: "alert", children: f }),
    /* @__PURE__ */ e.jsxs(o.DialogFooter, { children: [
      /* @__PURE__ */ e.jsx(o.Button, { variant: "outline", onClick: s, children: n("Cancel") }),
      /* @__PURE__ */ e.jsx(o.Button, { disabled: r || !i.includes("@") || a.version < 1, onClick: () => {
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
}, Ct = () => [
  { id: "sky", label: n("Sky"), theme: "light", wallpaper: "doodle", colors: { ...Da, primary: "#2271b1" } },
  { id: "meadow", label: n("Meadow"), theme: "light", wallpaper: "doodle", colors: { primary: "#008069", headerBackground: "#008069", headerText: "#ffffff", chatBackground: "#efe7de", botBubbleBackground: "#ffffff", textColor: "#111b21", userBubbleBackground: "#d9fdd3", userTextColor: "#111b21" } },
  { id: "lavender", label: n("Lavender"), theme: "light", wallpaper: "gradient", colors: { primary: "#6a46ff", headerBackground: "#ffffff", headerText: "#1e1b3a", chatBackground: "#ece8ff", botBubbleBackground: "#ffffff", textColor: "#1e1b3a", userBubbleBackground: "#6a46ff", userTextColor: "#ffffff" } },
  { id: "sunset", label: n("Sunset"), theme: "light", wallpaper: "dots", colors: { primary: "#c2410c", headerBackground: "#fff4ec", headerText: "#3a1d0e", chatBackground: "#fde6d5", botBubbleBackground: "#ffffff", textColor: "#3a1d0e", userBubbleBackground: "#c2410c", userTextColor: "#ffffff" } },
  { id: "graphite", label: n("Graphite"), theme: "light", wallpaper: "none", colors: { primary: "#18181b", headerBackground: "#ffffff", headerText: "#18181b", chatBackground: "#f4f4f5", botBubbleBackground: "#ffffff", textColor: "#18181b", userBubbleBackground: "#18181b", userTextColor: "#ffffff" } },
  { id: "night", label: n("Night"), theme: "dark", wallpaper: "doodle", colors: { primary: "#5eb5f7", headerBackground: "#17212b", headerText: "#f5f5f5", chatBackground: "#0e1621", botBubbleBackground: "#182533", textColor: "#f5f5f5", userBubbleBackground: "#2b5278", userTextColor: "#ffffff" } }
];
function $a(t, a) {
  return { ...t, ...a.colors, style: "messaging", theme: a.theme, wallpaper: a.wallpaper };
}
function qa({ form: t, onChange: a }) {
  const c = t.settings.appearance ?? {}, s = Ct().find((i) => c.style === "messaging" && Object.entries(i.colors).every(([l, r]) => c[l] === r));
  return /* @__PURE__ */ e.jsxs(o.Card, { children: [
    /* @__PURE__ */ e.jsxs(o.CardHeader, { children: [
      /* @__PURE__ */ e.jsx(o.CardTitle, { children: n("Palettes") }),
      /* @__PURE__ */ e.jsx(o.CardDescription, { children: n("A ready-made Messaging look. You can still change any colour below.") })
    ] }),
    /* @__PURE__ */ e.jsx(o.CardContent, { className: "cf:grid cf:grid-cols-2 cf:gap-3 cf:sm:grid-cols-3", children: Ct().map((i) => /* @__PURE__ */ e.jsxs(
      "button",
      {
        type: "button",
        "aria-pressed": s?.id === i.id,
        onClick: () => a({ ...t, settings: { ...t.settings, appearance: $a(c, i) } }),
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
            s?.id === i.id && /* @__PURE__ */ e.jsx(Dn, { className: "cf:size-4", "aria-hidden": "true" })
          ] })
        ]
      },
      i.id
    )) })
  ] });
}
const Z = {
  style: "classic",
  wallpaper: "doodle",
  choiceStyle: "keyboard",
  bubbleTails: !0,
  radius: 12,
  width: 720
};
function Fa(t, a, c) {
  const s = (() => {
    try {
      return new Intl.DisplayNames([a.replace("_", "-"), "en"], { type: "language" });
    } catch {
      return null;
    }
  })(), i = { en: "English", id: "Bahasa Indonesia" }, l = (u) => {
    try {
      return s?.of(u.replace("_", "-")) ?? u;
    } catch {
      return u;
    }
  }, r = (u) => i[u] ?? (l(u) === u ? u : `${l(u)} (${u})`);
  return [{ value: "site", label: c }, ...(t?.length ? t : ["en", "id"]).map((u) => ({ value: u, label: r(u) }))];
}
const ot = (t) => ["only", "except"].includes(String(ht(t, "settings.display.launcher.showOn"))), ue = (t) => ot(t) && ht(t, "settings.display.launcher.elsewhere.show") === "button", ee = (t) => typeof t == "boolean" ? t : void 0;
function Ua(t = {}, a, c = "en") {
  const s = n("Look"), i = n("Colours"), l = n("Text"), r = n("Bot"), u = n("Extras"), f = n("Where it shows"), d = n("Sessions and resume"), g = n("Limits"), p = n("Privacy and retention"), h = n("Spam protection"), b = (B, m) => ({ path: `settings.appearance.${B}`, label: m, kind: "color", group: "design", heading: i }), x = t.privacy ?? {}, k = t.spam ?? {};
  return [
    {
      path: "settings.appearance.style",
      label: n("Style"),
      kind: "select",
      group: "design",
      heading: s,
      fallback: Z.style,
      options: () => [{ value: "classic", label: n("Classic: plain bubbles that blend into the page") }, { value: "messaging", label: n("Messaging: wallpaper, bubble tails, keyboard-style answers") }]
    },
    {
      path: "settings.appearance.theme",
      label: n("Light or dark"),
      kind: "select",
      group: "design",
      heading: s,
      inherited: () => t.appearance?.theme,
      options: () => [{ value: "light", label: n("Light") }, { value: "dark", label: n("Dark") }, { value: "auto", label: n("Follow the visitor’s device") }]
    },
    { path: "settings.appearance.radius", label: n("Corner radius (px)"), kind: "number", group: "design", heading: s, min: 0, max: 32, fallback: Z.radius },
    { path: "settings.appearance.width", label: n("Chat width (px)"), kind: "number", group: "design", heading: s, min: 320, max: 1200, fallback: Z.width },
    {
      path: "settings.appearance.wallpaper",
      label: n("Wallpaper (messaging style)"),
      kind: "select",
      group: "design",
      heading: s,
      fallback: Z.wallpaper,
      options: () => [{ value: "none", label: n("None") }, { value: "doodle", label: n("Doodle") }, { value: "dots", label: n("Dots") }, { value: "gradient", label: n("Gradient") }]
    },
    {
      path: "settings.appearance.choiceStyle",
      label: n("Answer buttons (messaging style)"),
      kind: "select",
      group: "design",
      heading: s,
      fallback: Z.choiceStyle,
      options: () => [{ value: "chips", label: n("Chips") }, { value: "keyboard", label: n("Keyboard") }]
    },
    { path: "settings.appearance.bubbleTails", label: n("Bubble tails"), kind: "toggle", group: "design", heading: s, fallback: Z.bubbleTails },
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
      heading: l,
      fallback: "system",
      options: () => [{ value: "system", label: n("Device default (no external requests)") }, { value: "Inter", label: "Inter" }, { value: "Roboto", label: "Roboto" }, { value: "Open Sans", label: "Open Sans" }],
      help: () => n("Inter, Roboto and Open Sans load from Google Fonts in the visitor’s browser.")
    },
    { path: "settings.appearance.inheritFont", label: n("Use the page’s font instead"), kind: "toggle", group: "design", heading: l, fallback: !1 },
    { path: "settings.appearance.font", label: n("Custom font stack (CSS font-family)"), kind: "text", group: "design", heading: l },
    { path: "schema.bot.name", label: n("Bot name"), kind: "text", group: "design", heading: r },
    {
      path: "schema.bot.typingSpeed",
      label: n("Typing speed"),
      kind: "select",
      group: "design",
      heading: r,
      fallback: "normal",
      options: () => [{ value: "off", label: n("Off (instant)") }, { value: "fast", label: n("Fast") }, { value: "normal", label: n("Normal") }, { value: "slow", label: n("Slow") }]
    },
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
      path: "settings.display.launcher.showOn",
      label: n("Show on"),
      kind: "select",
      group: "general",
      heading: f,
      fallback: "all",
      options: oa,
      help: () => n("For the floating chat button and the pop-up. A form placed inside a page always shows there.")
    },
    {
      path: "settings.display.launcher.pages",
      label: n("Page addresses, one per line"),
      kind: "pages",
      group: "general",
      heading: f,
      help: ca,
      when: ot
    },
    {
      path: "settings.display.launcher.elsewhere.show",
      label: n("On other pages"),
      kind: "select",
      group: "general",
      heading: f,
      fallback: "nothing",
      options: da,
      when: ot,
      help: () => n("What visitors see in the chat button’s place on pages where the chat isn’t shown.")
    },
    { path: "settings.display.launcher.elsewhere.label", label: n("Button label"), kind: "text", group: "general", heading: f, max: fa, help: ha, when: ue },
    { path: "settings.display.launcher.elsewhere.url", label: n("Button link"), kind: "link", group: "general", heading: f, help: ga, validate: pa, when: ue },
    { path: "settings.display.launcher.elsewhere.icon", label: n("Button icon"), kind: "select", group: "general", heading: f, fallback: "whatsapp", options: ua, when: ue },
    { path: "settings.display.launcher.elsewhere.newTab", label: n("Open the link in a new tab"), kind: "toggle", group: "general", heading: f, fallback: !1, when: ue },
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
      options: () => Fa(a, c, n("The site’s language"))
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
    { path: "settings.privacy.storeMeta", label: n("Store tracking details"), kind: "toggle", group: "privacy", heading: p, inherited: () => ee(x.storeMeta), help: () => n("Page, referrer, landing page, UTM, ad click IDs and the query string. Values that look like a password, code or token are left out.") },
    {
      path: "settings.privacy.ipMode",
      label: n("IP addresses"),
      kind: "select",
      group: "privacy",
      heading: p,
      inherited: () => x.ipMode,
      options: () => [{ value: "full", label: n("Store in full") }, { value: "anonymized", label: n("Store anonymized") }, { value: "none", label: n("Do not store") }]
    },
    { path: "settings.privacy.storeUserAgent", label: n("Store browser and device"), kind: "toggle", group: "privacy", heading: p, inherited: () => ee(x.storeUserAgent) },
    { path: "settings.privacy.respectDnt", label: n("Respect Do Not Track"), kind: "toggle", group: "privacy", heading: p, inherited: () => ee(x.respectDnt) },
    { path: "settings.privacy.retentionEnabled", label: n("Delete old submissions automatically"), kind: "toggle", group: "privacy", heading: p, inherited: () => ee(x.retentionEnabled) },
    { path: "settings.privacy.retentionDays", label: n("Keep submissions for (days)"), kind: "number", group: "privacy", heading: p, min: 1, max: 36500, inherited: () => x.retentionDays },
    { path: "settings.privacy.partialRetentionDays", label: n("Keep partial and abandoned ones for (days)"), kind: "number", group: "privacy", heading: p, min: 1, max: 36500, inherited: () => x.partialRetentionDays ?? void 0 },
    {
      path: "settings.spam.captcha",
      label: n("Cloudflare Turnstile"),
      kind: "select",
      group: "spam",
      heading: h,
      inherited: () => ee(k.captcha === "turnstile"),
      options: () => [{ value: "turnstile", label: n("On") }, { value: "none", label: n("Off") }],
      help: () => n("Checks on submit that the visitor is a person, usually without a puzzle. Needs the site’s keys in Settings → ChatFlow.")
    },
    { path: "settings.spam.honeypotEnabled", label: n("Hidden honeypot field"), kind: "toggle", group: "spam", heading: h, inherited: () => ee(k.honeypotEnabled) },
    { path: "settings.spam.minSeconds", label: n("Minimum seconds to answer"), kind: "number", group: "spam", heading: h, min: 0, max: 3600, inherited: () => k.minSeconds },
    { path: "settings.spam.rateLimit", label: n("Submissions per visitor IP per window"), kind: "number", group: "spam", heading: h, min: 1, max: 1e4, inherited: () => k.rateLimit },
    { path: "settings.spam.rateWindowSeconds", label: n("Rate window (seconds)"), kind: "number", group: "spam", heading: h, min: 1, max: 86400, inherited: () => k.rateWindowSeconds }
  ];
}
function Oa(t, a, c, s) {
  const i = /* @__PURE__ */ new Map();
  for (const { group: l, heading: r, ...u } of Ua(a, c, s))
    l === t && i.set(r, [...i.get(r) ?? [], { ...u, section: "content", types: "all" }]);
  return [...i].map(([l, r]) => ({ heading: l, settings: r }));
}
function St({ form: t, group: a, defaults: c, languages: s, locale: i, onChange: l }) {
  return /* @__PURE__ */ e.jsx("div", { className: "cf:flex cf:flex-col cf:gap-4", children: Oa(a, c, s, i).map(({ heading: r, settings: u }) => /* @__PURE__ */ e.jsxs(o.Card, { children: [
    /* @__PURE__ */ e.jsx(o.CardHeader, { children: /* @__PURE__ */ e.jsx(o.CardTitle, { children: r }) }),
    /* @__PURE__ */ e.jsx(o.CardContent, { className: "cf:grid cf:gap-4 cf:sm:grid-cols-2", children: u.filter((f) => f.when?.(t) ?? !0).map((f) => /* @__PURE__ */ e.jsx(pe, { target: t, setting: f, onChange: l }, f.path)) })
  ] }, r)) });
}
var te = {}, Ie, Nt;
function Va() {
  return Nt || (Nt = 1, Ie = function() {
    return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
  }), Ie;
}
var Ae = {}, O = {}, Tt;
function J() {
  if (Tt) return O;
  Tt = 1;
  let t;
  const a = [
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
  return O.getSymbolSize = function(s) {
    if (!s) throw new Error('"version" cannot be null or undefined');
    if (s < 1 || s > 40) throw new Error('"version" should be in range from 1 to 40');
    return s * 4 + 17;
  }, O.getSymbolTotalCodewords = function(s) {
    return a[s];
  }, O.getBCHDigit = function(c) {
    let s = 0;
    for (; c !== 0; )
      s++, c >>>= 1;
    return s;
  }, O.setToSJISFunction = function(s) {
    if (typeof s != "function")
      throw new Error('"toSJISFunc" is not a valid function.');
    t = s;
  }, O.isKanjiModeEnabled = function() {
    return typeof t < "u";
  }, O.toSJIS = function(s) {
    return t(s);
  }, O;
}
var _e = {}, Et;
function gt() {
  return Et || (Et = 1, (function(t) {
    t.L = { bit: 1 }, t.M = { bit: 0 }, t.Q = { bit: 3 }, t.H = { bit: 2 };
    function a(c) {
      if (typeof c != "string")
        throw new Error("Param is not a string");
      switch (c.toLowerCase()) {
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
          throw new Error("Unknown EC Level: " + c);
      }
    }
    t.isValid = function(s) {
      return s && typeof s.bit < "u" && s.bit >= 0 && s.bit < 4;
    }, t.from = function(s, i) {
      if (t.isValid(s))
        return s;
      try {
        return a(s);
      } catch {
        return i;
      }
    };
  })(_e)), _e;
}
var Me, Bt;
function za() {
  if (Bt) return Me;
  Bt = 1;
  function t() {
    this.buffer = [], this.length = 0;
  }
  return t.prototype = {
    get: function(a) {
      const c = Math.floor(a / 8);
      return (this.buffer[c] >>> 7 - a % 8 & 1) === 1;
    },
    put: function(a, c) {
      for (let s = 0; s < c; s++)
        this.putBit((a >>> c - s - 1 & 1) === 1);
    },
    getLengthInBits: function() {
      return this.length;
    },
    putBit: function(a) {
      const c = Math.floor(this.length / 8);
      this.buffer.length <= c && this.buffer.push(0), a && (this.buffer[c] |= 128 >>> this.length % 8), this.length++;
    }
  }, Me = t, Me;
}
var Pe, It;
function Ha() {
  if (It) return Pe;
  It = 1;
  function t(a) {
    if (!a || a < 1)
      throw new Error("BitMatrix size must be defined and greater than 0");
    this.size = a, this.data = new Uint8Array(a * a), this.reservedBit = new Uint8Array(a * a);
  }
  return t.prototype.set = function(a, c, s, i) {
    const l = a * this.size + c;
    this.data[l] = s, i && (this.reservedBit[l] = !0);
  }, t.prototype.get = function(a, c) {
    return this.data[a * this.size + c];
  }, t.prototype.xor = function(a, c, s) {
    this.data[a * this.size + c] ^= s;
  }, t.prototype.isReserved = function(a, c) {
    return this.reservedBit[a * this.size + c];
  }, Pe = t, Pe;
}
var Le = {}, At;
function Ka() {
  return At || (At = 1, (function(t) {
    const a = J().getSymbolSize;
    t.getRowColCoords = function(s) {
      if (s === 1) return [];
      const i = Math.floor(s / 7) + 2, l = a(s), r = l === 145 ? 26 : Math.ceil((l - 13) / (2 * i - 2)) * 2, u = [l - 7];
      for (let f = 1; f < i - 1; f++)
        u[f] = u[f - 1] - r;
      return u.push(6), u.reverse();
    }, t.getPositions = function(s) {
      const i = [], l = t.getRowColCoords(s), r = l.length;
      for (let u = 0; u < r; u++)
        for (let f = 0; f < r; f++)
          u === 0 && f === 0 || // top-left
          u === 0 && f === r - 1 || // bottom-left
          u === r - 1 && f === 0 || i.push([l[u], l[f]]);
      return i;
    };
  })(Le)), Le;
}
var Re = {}, _t;
function Ya() {
  if (_t) return Re;
  _t = 1;
  const t = J().getSymbolSize, a = 7;
  return Re.getPositions = function(s) {
    const i = t(s);
    return [
      // top-left
      [0, 0],
      // top-right
      [i - a, 0],
      // bottom-left
      [0, i - a]
    ];
  }, Re;
}
var De = {}, Mt;
function Ja() {
  return Mt || (Mt = 1, (function(t) {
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
    const a = {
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
      let r = 0, u = 0, f = 0, d = null, g = null;
      for (let p = 0; p < l; p++) {
        u = f = 0, d = g = null;
        for (let h = 0; h < l; h++) {
          let b = i.get(p, h);
          b === d ? u++ : (u >= 5 && (r += a.N1 + (u - 5)), d = b, u = 1), b = i.get(h, p), b === g ? f++ : (f >= 5 && (r += a.N1 + (f - 5)), g = b, f = 1);
        }
        u >= 5 && (r += a.N1 + (u - 5)), f >= 5 && (r += a.N1 + (f - 5));
      }
      return r;
    }, t.getPenaltyN2 = function(i) {
      const l = i.size;
      let r = 0;
      for (let u = 0; u < l - 1; u++)
        for (let f = 0; f < l - 1; f++) {
          const d = i.get(u, f) + i.get(u, f + 1) + i.get(u + 1, f) + i.get(u + 1, f + 1);
          (d === 4 || d === 0) && r++;
        }
      return r * a.N2;
    }, t.getPenaltyN3 = function(i) {
      const l = i.size;
      let r = 0, u = 0, f = 0;
      for (let d = 0; d < l; d++) {
        u = f = 0;
        for (let g = 0; g < l; g++)
          u = u << 1 & 2047 | i.get(d, g), g >= 10 && (u === 1488 || u === 93) && r++, f = f << 1 & 2047 | i.get(g, d), g >= 10 && (f === 1488 || f === 93) && r++;
      }
      return r * a.N3;
    }, t.getPenaltyN4 = function(i) {
      let l = 0;
      const r = i.data.length;
      for (let f = 0; f < r; f++) l += i.data[f];
      return Math.abs(Math.ceil(l * 100 / r / 5) - 10) * a.N4;
    };
    function c(s, i, l) {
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
      const r = l.size;
      for (let u = 0; u < r; u++)
        for (let f = 0; f < r; f++)
          l.isReserved(f, u) || l.xor(f, u, c(i, f, u));
    }, t.getBestMask = function(i, l) {
      const r = Object.keys(t.Patterns).length;
      let u = 0, f = 1 / 0;
      for (let d = 0; d < r; d++) {
        l(d), t.applyMask(d, i);
        const g = t.getPenaltyN1(i) + t.getPenaltyN2(i) + t.getPenaltyN3(i) + t.getPenaltyN4(i);
        t.applyMask(d, i), g < f && (f = g, u = d);
      }
      return u;
    };
  })(De)), De;
}
var fe = {}, Pt;
function pn() {
  if (Pt) return fe;
  Pt = 1;
  const t = gt(), a = [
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
  ], c = [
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
  return fe.getBlocksCount = function(i, l) {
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
  }, fe.getTotalCodewordsCount = function(i, l) {
    switch (l) {
      case t.L:
        return c[(i - 1) * 4 + 0];
      case t.M:
        return c[(i - 1) * 4 + 1];
      case t.Q:
        return c[(i - 1) * 4 + 2];
      case t.H:
        return c[(i - 1) * 4 + 3];
      default:
        return;
    }
  }, fe;
}
var $e = {}, se = {}, Lt;
function Ga() {
  if (Lt) return se;
  Lt = 1;
  const t = new Uint8Array(512), a = new Uint8Array(256);
  return (function() {
    let s = 1;
    for (let i = 0; i < 255; i++)
      t[i] = s, a[s] = i, s <<= 1, s & 256 && (s ^= 285);
    for (let i = 255; i < 512; i++)
      t[i] = t[i - 255];
  })(), se.log = function(s) {
    if (s < 1) throw new Error("log(" + s + ")");
    return a[s];
  }, se.exp = function(s) {
    return t[s];
  }, se.mul = function(s, i) {
    return s === 0 || i === 0 ? 0 : t[a[s] + a[i]];
  }, se;
}
var Rt;
function Wa() {
  return Rt || (Rt = 1, (function(t) {
    const a = Ga();
    t.mul = function(s, i) {
      const l = new Uint8Array(s.length + i.length - 1);
      for (let r = 0; r < s.length; r++)
        for (let u = 0; u < i.length; u++)
          l[r + u] ^= a.mul(s[r], i[u]);
      return l;
    }, t.mod = function(s, i) {
      let l = new Uint8Array(s);
      for (; l.length - i.length >= 0; ) {
        const r = l[0];
        for (let f = 0; f < i.length; f++)
          l[f] ^= a.mul(i[f], r);
        let u = 0;
        for (; u < l.length && l[u] === 0; ) u++;
        l = l.slice(u);
      }
      return l;
    }, t.generateECPolynomial = function(s) {
      let i = new Uint8Array([1]);
      for (let l = 0; l < s; l++)
        i = t.mul(i, new Uint8Array([1, a.exp(l)]));
      return i;
    };
  })($e)), $e;
}
var qe, Dt;
function Qa() {
  if (Dt) return qe;
  Dt = 1;
  const t = Wa();
  function a(c) {
    this.genPoly = void 0, this.degree = c, this.degree && this.initialize(this.degree);
  }
  return a.prototype.initialize = function(s) {
    this.degree = s, this.genPoly = t.generateECPolynomial(this.degree);
  }, a.prototype.encode = function(s) {
    if (!this.genPoly)
      throw new Error("Encoder not initialized");
    const i = new Uint8Array(s.length + this.degree);
    i.set(s);
    const l = t.mod(i, this.genPoly), r = this.degree - l.length;
    if (r > 0) {
      const u = new Uint8Array(this.degree);
      return u.set(l, r), u;
    }
    return l;
  }, qe = a, qe;
}
var Fe = {}, Ue = {}, Oe = {}, $t;
function mn() {
  return $t || ($t = 1, Oe.isValid = function(a) {
    return !isNaN(a) && a >= 1 && a <= 40;
  }), Oe;
}
var $ = {}, qt;
function bn() {
  if (qt) return $;
  qt = 1;
  const t = "[0-9]+", a = "[A-Z $%*+\\-./:]+";
  let c = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
  c = c.replace(/u/g, "\\u");
  const s = "(?:(?![A-Z0-9 $%*+\\-./:]|" + c + `)(?:.|[\r
]))+`;
  $.KANJI = new RegExp(c, "g"), $.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g"), $.BYTE = new RegExp(s, "g"), $.NUMERIC = new RegExp(t, "g"), $.ALPHANUMERIC = new RegExp(a, "g");
  const i = new RegExp("^" + c + "$"), l = new RegExp("^" + t + "$"), r = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
  return $.testKanji = function(f) {
    return i.test(f);
  }, $.testNumeric = function(f) {
    return l.test(f);
  }, $.testAlphanumeric = function(f) {
    return r.test(f);
  }, $;
}
var Ft;
function G() {
  return Ft || (Ft = 1, (function(t) {
    const a = mn(), c = bn();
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
    }, t.getCharCountIndicator = function(l, r) {
      if (!l.ccBits) throw new Error("Invalid mode: " + l);
      if (!a.isValid(r))
        throw new Error("Invalid version: " + r);
      return r >= 1 && r < 10 ? l.ccBits[0] : r < 27 ? l.ccBits[1] : l.ccBits[2];
    }, t.getBestModeForData = function(l) {
      return c.testNumeric(l) ? t.NUMERIC : c.testAlphanumeric(l) ? t.ALPHANUMERIC : c.testKanji(l) ? t.KANJI : t.BYTE;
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
    t.from = function(l, r) {
      if (t.isValid(l))
        return l;
      try {
        return s(l);
      } catch {
        return r;
      }
    };
  })(Ue)), Ue;
}
var Ut;
function Xa() {
  return Ut || (Ut = 1, (function(t) {
    const a = J(), c = pn(), s = gt(), i = G(), l = mn(), r = 7973, u = a.getBCHDigit(r);
    function f(h, b, x) {
      for (let k = 1; k <= 40; k++)
        if (b <= t.getCapacity(k, x, h))
          return k;
    }
    function d(h, b) {
      return i.getCharCountIndicator(h, b) + 4;
    }
    function g(h, b) {
      let x = 0;
      return h.forEach(function(k) {
        const B = d(k.mode, b);
        x += B + k.getBitsLength();
      }), x;
    }
    function p(h, b) {
      for (let x = 1; x <= 40; x++)
        if (g(h, x) <= t.getCapacity(x, b, i.MIXED))
          return x;
    }
    t.from = function(b, x) {
      return l.isValid(b) ? parseInt(b, 10) : x;
    }, t.getCapacity = function(b, x, k) {
      if (!l.isValid(b))
        throw new Error("Invalid QR Code version");
      typeof k > "u" && (k = i.BYTE);
      const B = a.getSymbolTotalCodewords(b), m = c.getTotalCodewordsCount(b, x), y = (B - m) * 8;
      if (k === i.MIXED) return y;
      const w = y - d(k, b);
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
    }, t.getBestVersionForData = function(b, x) {
      let k;
      const B = s.from(x, s.M);
      if (Array.isArray(b)) {
        if (b.length > 1)
          return p(b, B);
        if (b.length === 0)
          return 1;
        k = b[0];
      } else
        k = b;
      return f(k.mode, k.getLength(), B);
    }, t.getEncodedBits = function(b) {
      if (!l.isValid(b) || b < 7)
        throw new Error("Invalid QR Code version");
      let x = b << 12;
      for (; a.getBCHDigit(x) - u >= 0; )
        x ^= r << a.getBCHDigit(x) - u;
      return b << 12 | x;
    };
  })(Fe)), Fe;
}
var Ve = {}, Ot;
function Za() {
  if (Ot) return Ve;
  Ot = 1;
  const t = J(), a = 1335, c = 21522, s = t.getBCHDigit(a);
  return Ve.getEncodedBits = function(l, r) {
    const u = l.bit << 3 | r;
    let f = u << 10;
    for (; t.getBCHDigit(f) - s >= 0; )
      f ^= a << t.getBCHDigit(f) - s;
    return (u << 10 | f) ^ c;
  }, Ve;
}
var ze = {}, He, Vt;
function es() {
  if (Vt) return He;
  Vt = 1;
  const t = G();
  function a(c) {
    this.mode = t.NUMERIC, this.data = c.toString();
  }
  return a.getBitsLength = function(s) {
    return 10 * Math.floor(s / 3) + (s % 3 ? s % 3 * 3 + 1 : 0);
  }, a.prototype.getLength = function() {
    return this.data.length;
  }, a.prototype.getBitsLength = function() {
    return a.getBitsLength(this.data.length);
  }, a.prototype.write = function(s) {
    let i, l, r;
    for (i = 0; i + 3 <= this.data.length; i += 3)
      l = this.data.substr(i, 3), r = parseInt(l, 10), s.put(r, 10);
    const u = this.data.length - i;
    u > 0 && (l = this.data.substr(i), r = parseInt(l, 10), s.put(r, u * 3 + 1));
  }, He = a, He;
}
var Ke, zt;
function ts() {
  if (zt) return Ke;
  zt = 1;
  const t = G(), a = [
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
  function c(s) {
    this.mode = t.ALPHANUMERIC, this.data = s;
  }
  return c.getBitsLength = function(i) {
    return 11 * Math.floor(i / 2) + 6 * (i % 2);
  }, c.prototype.getLength = function() {
    return this.data.length;
  }, c.prototype.getBitsLength = function() {
    return c.getBitsLength(this.data.length);
  }, c.prototype.write = function(i) {
    let l;
    for (l = 0; l + 2 <= this.data.length; l += 2) {
      let r = a.indexOf(this.data[l]) * 45;
      r += a.indexOf(this.data[l + 1]), i.put(r, 11);
    }
    this.data.length % 2 && i.put(a.indexOf(this.data[l]), 6);
  }, Ke = c, Ke;
}
var Ye, Ht;
function ns() {
  if (Ht) return Ye;
  Ht = 1;
  const t = G();
  function a(c) {
    this.mode = t.BYTE, typeof c == "string" ? this.data = new TextEncoder().encode(c) : this.data = new Uint8Array(c);
  }
  return a.getBitsLength = function(s) {
    return s * 8;
  }, a.prototype.getLength = function() {
    return this.data.length;
  }, a.prototype.getBitsLength = function() {
    return a.getBitsLength(this.data.length);
  }, a.prototype.write = function(c) {
    for (let s = 0, i = this.data.length; s < i; s++)
      c.put(this.data[s], 8);
  }, Ye = a, Ye;
}
var Je, Kt;
function as() {
  if (Kt) return Je;
  Kt = 1;
  const t = G(), a = J();
  function c(s) {
    this.mode = t.KANJI, this.data = s;
  }
  return c.getBitsLength = function(i) {
    return i * 13;
  }, c.prototype.getLength = function() {
    return this.data.length;
  }, c.prototype.getBitsLength = function() {
    return c.getBitsLength(this.data.length);
  }, c.prototype.write = function(s) {
    let i;
    for (i = 0; i < this.data.length; i++) {
      let l = a.toSJIS(this.data[i]);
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
  }, Je = c, Je;
}
var Ge = { exports: {} }, Yt;
function ss() {
  return Yt || (Yt = 1, (function(t) {
    var a = {
      single_source_shortest_paths: function(c, s, i) {
        var l = {}, r = {};
        r[s] = 0;
        var u = a.PriorityQueue.make();
        u.push(s, 0);
        for (var f, d, g, p, h, b, x, k, B; !u.empty(); ) {
          f = u.pop(), d = f.value, p = f.cost, h = c[d] || {};
          for (g in h)
            h.hasOwnProperty(g) && (b = h[g], x = p + b, k = r[g], B = typeof r[g] > "u", (B || k > x) && (r[g] = x, u.push(g, x), l[g] = d));
        }
        if (typeof i < "u" && typeof r[i] > "u") {
          var m = ["Could not find a path from ", s, " to ", i, "."].join("");
          throw new Error(m);
        }
        return l;
      },
      extract_shortest_path_from_predecessor_list: function(c, s) {
        for (var i = [], l = s; l; )
          i.push(l), c[l], l = c[l];
        return i.reverse(), i;
      },
      find_path: function(c, s, i) {
        var l = a.single_source_shortest_paths(c, s, i);
        return a.extract_shortest_path_from_predecessor_list(
          l,
          i
        );
      },
      /**
       * A very naive priority queue implementation.
       */
      PriorityQueue: {
        make: function(c) {
          var s = a.PriorityQueue, i = {}, l;
          c = c || {};
          for (l in s)
            s.hasOwnProperty(l) && (i[l] = s[l]);
          return i.queue = [], i.sorter = c.sorter || s.default_sorter, i;
        },
        default_sorter: function(c, s) {
          return c.cost - s.cost;
        },
        /**
         * Add a new item to the queue and ensure the highest priority element
         * is at the front of the queue.
         */
        push: function(c, s) {
          var i = { value: c, cost: s };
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
    t.exports = a;
  })(Ge)), Ge.exports;
}
var Jt;
function is() {
  return Jt || (Jt = 1, (function(t) {
    const a = G(), c = es(), s = ts(), i = ns(), l = as(), r = bn(), u = J(), f = ss();
    function d(m) {
      return unescape(encodeURIComponent(m)).length;
    }
    function g(m, y, w) {
      const j = [];
      let C;
      for (; (C = m.exec(w)) !== null; )
        j.push({
          data: C[0],
          index: C.index,
          mode: y,
          length: C[0].length
        });
      return j;
    }
    function p(m) {
      const y = g(r.NUMERIC, a.NUMERIC, m), w = g(r.ALPHANUMERIC, a.ALPHANUMERIC, m);
      let j, C;
      return u.isKanjiModeEnabled() ? (j = g(r.BYTE, a.BYTE, m), C = g(r.KANJI, a.KANJI, m)) : (j = g(r.BYTE_KANJI, a.BYTE, m), C = []), y.concat(w, j, C).sort(function(v, T) {
        return v.index - T.index;
      }).map(function(v) {
        return {
          data: v.data,
          mode: v.mode,
          length: v.length
        };
      });
    }
    function h(m, y) {
      switch (y) {
        case a.NUMERIC:
          return c.getBitsLength(m);
        case a.ALPHANUMERIC:
          return s.getBitsLength(m);
        case a.KANJI:
          return l.getBitsLength(m);
        case a.BYTE:
          return i.getBitsLength(m);
      }
    }
    function b(m) {
      return m.reduce(function(y, w) {
        const j = y.length - 1 >= 0 ? y[y.length - 1] : null;
        return j && j.mode === w.mode ? (y[y.length - 1].data += w.data, y) : (y.push(w), y);
      }, []);
    }
    function x(m) {
      const y = [];
      for (let w = 0; w < m.length; w++) {
        const j = m[w];
        switch (j.mode) {
          case a.NUMERIC:
            y.push([
              j,
              { data: j.data, mode: a.ALPHANUMERIC, length: j.length },
              { data: j.data, mode: a.BYTE, length: j.length }
            ]);
            break;
          case a.ALPHANUMERIC:
            y.push([
              j,
              { data: j.data, mode: a.BYTE, length: j.length }
            ]);
            break;
          case a.KANJI:
            y.push([
              j,
              { data: j.data, mode: a.BYTE, length: d(j.data) }
            ]);
            break;
          case a.BYTE:
            y.push([
              { data: j.data, mode: a.BYTE, length: d(j.data) }
            ]);
        }
      }
      return y;
    }
    function k(m, y) {
      const w = {}, j = { start: {} };
      let C = ["start"];
      for (let S = 0; S < m.length; S++) {
        const v = m[S], T = [];
        for (let E = 0; E < v.length; E++) {
          const _ = v[E], I = "" + S + E;
          T.push(I), w[I] = { node: _, lastCount: 0 }, j[I] = {};
          for (let M = 0; M < C.length; M++) {
            const A = C[M];
            w[A] && w[A].node.mode === _.mode ? (j[A][I] = h(w[A].lastCount + _.length, _.mode) - h(w[A].lastCount, _.mode), w[A].lastCount += _.length) : (w[A] && (w[A].lastCount = _.length), j[A][I] = h(_.length, _.mode) + 4 + a.getCharCountIndicator(_.mode, y));
          }
        }
        C = T;
      }
      for (let S = 0; S < C.length; S++)
        j[C[S]].end = 0;
      return { map: j, table: w };
    }
    function B(m, y) {
      let w;
      const j = a.getBestModeForData(m);
      if (w = a.from(y, j), w !== a.BYTE && w.bit < j.bit)
        throw new Error('"' + m + '" cannot be encoded with mode ' + a.toString(w) + `.
 Suggested mode is: ` + a.toString(j));
      switch (w === a.KANJI && !u.isKanjiModeEnabled() && (w = a.BYTE), w) {
        case a.NUMERIC:
          return new c(m);
        case a.ALPHANUMERIC:
          return new s(m);
        case a.KANJI:
          return new l(m);
        case a.BYTE:
          return new i(m);
      }
    }
    t.fromArray = function(y) {
      return y.reduce(function(w, j) {
        return typeof j == "string" ? w.push(B(j, null)) : j.data && w.push(B(j.data, j.mode)), w;
      }, []);
    }, t.fromString = function(y, w) {
      const j = p(y, u.isKanjiModeEnabled()), C = x(j), S = k(C, w), v = f.find_path(S.map, "start", "end"), T = [];
      for (let E = 1; E < v.length - 1; E++)
        T.push(S.table[v[E]].node);
      return t.fromArray(b(T));
    }, t.rawSplit = function(y) {
      return t.fromArray(
        p(y, u.isKanjiModeEnabled())
      );
    };
  })(ze)), ze;
}
var Gt;
function rs() {
  if (Gt) return Ae;
  Gt = 1;
  const t = J(), a = gt(), c = za(), s = Ha(), i = Ka(), l = Ya(), r = Ja(), u = pn(), f = Qa(), d = Xa(), g = Za(), p = G(), h = is();
  function b(S, v) {
    const T = S.size, E = l.getPositions(v);
    for (let _ = 0; _ < E.length; _++) {
      const I = E[_][0], M = E[_][1];
      for (let A = -1; A <= 7; A++)
        if (!(I + A <= -1 || T <= I + A))
          for (let L = -1; L <= 7; L++)
            M + L <= -1 || T <= M + L || (A >= 0 && A <= 6 && (L === 0 || L === 6) || L >= 0 && L <= 6 && (A === 0 || A === 6) || A >= 2 && A <= 4 && L >= 2 && L <= 4 ? S.set(I + A, M + L, !0, !0) : S.set(I + A, M + L, !1, !0));
    }
  }
  function x(S) {
    const v = S.size;
    for (let T = 8; T < v - 8; T++) {
      const E = T % 2 === 0;
      S.set(T, 6, E, !0), S.set(6, T, E, !0);
    }
  }
  function k(S, v) {
    const T = i.getPositions(v);
    for (let E = 0; E < T.length; E++) {
      const _ = T[E][0], I = T[E][1];
      for (let M = -2; M <= 2; M++)
        for (let A = -2; A <= 2; A++)
          M === -2 || M === 2 || A === -2 || A === 2 || M === 0 && A === 0 ? S.set(_ + M, I + A, !0, !0) : S.set(_ + M, I + A, !1, !0);
    }
  }
  function B(S, v) {
    const T = S.size, E = d.getEncodedBits(v);
    let _, I, M;
    for (let A = 0; A < 18; A++)
      _ = Math.floor(A / 3), I = A % 3 + T - 8 - 3, M = (E >> A & 1) === 1, S.set(_, I, M, !0), S.set(I, _, M, !0);
  }
  function m(S, v, T) {
    const E = S.size, _ = g.getEncodedBits(v, T);
    let I, M;
    for (I = 0; I < 15; I++)
      M = (_ >> I & 1) === 1, I < 6 ? S.set(I, 8, M, !0) : I < 8 ? S.set(I + 1, 8, M, !0) : S.set(E - 15 + I, 8, M, !0), I < 8 ? S.set(8, E - I - 1, M, !0) : I < 9 ? S.set(8, 15 - I - 1 + 1, M, !0) : S.set(8, 15 - I - 1, M, !0);
    S.set(E - 8, 8, 1, !0);
  }
  function y(S, v) {
    const T = S.size;
    let E = -1, _ = T - 1, I = 7, M = 0;
    for (let A = T - 1; A > 0; A -= 2)
      for (A === 6 && A--; ; ) {
        for (let L = 0; L < 2; L++)
          if (!S.isReserved(_, A - L)) {
            let N = !1;
            M < v.length && (N = (v[M] >>> I & 1) === 1), S.set(_, A - L, N), I--, I === -1 && (M++, I = 7);
          }
        if (_ += E, _ < 0 || T <= _) {
          _ -= E, E = -E;
          break;
        }
      }
  }
  function w(S, v, T) {
    const E = new c();
    T.forEach(function(L) {
      E.put(L.mode.bit, 4), E.put(L.getLength(), p.getCharCountIndicator(L.mode, S)), L.write(E);
    });
    const _ = t.getSymbolTotalCodewords(S), I = u.getTotalCodewordsCount(S, v), M = (_ - I) * 8;
    for (E.getLengthInBits() + 4 <= M && E.put(0, 4); E.getLengthInBits() % 8 !== 0; )
      E.putBit(0);
    const A = (M - E.getLengthInBits()) / 8;
    for (let L = 0; L < A; L++)
      E.put(L % 2 ? 17 : 236, 8);
    return j(E, S, v);
  }
  function j(S, v, T) {
    const E = t.getSymbolTotalCodewords(v), _ = u.getTotalCodewordsCount(v, T), I = E - _, M = u.getBlocksCount(v, T), A = E % M, L = M - A, N = Math.floor(E / M), D = Math.floor(I / M), z = D + 1, oe = N - D, vn = new f(oe);
    let we = 0;
    const ce = new Array(M), pt = new Array(M);
    let je = 0;
    const yn = new Uint8Array(S.buffer);
    for (let W = 0; W < M; W++) {
      const Ce = W < L ? D : z;
      ce[W] = yn.slice(we, we + Ce), pt[W] = vn.encode(ce[W]), we += Ce, je = Math.max(je, Ce);
    }
    const ke = new Uint8Array(E);
    let mt = 0, F, U;
    for (F = 0; F < je; F++)
      for (U = 0; U < M; U++)
        F < ce[U].length && (ke[mt++] = ce[U][F]);
    for (F = 0; F < oe; F++)
      for (U = 0; U < M; U++)
        ke[mt++] = pt[U][F];
    return ke;
  }
  function C(S, v, T, E) {
    let _;
    if (Array.isArray(S))
      _ = h.fromArray(S);
    else if (typeof S == "string") {
      let N = v;
      if (!N) {
        const D = h.rawSplit(S);
        N = d.getBestVersionForData(D, T);
      }
      _ = h.fromString(S, N || 40);
    } else
      throw new Error("Invalid data");
    const I = d.getBestVersionForData(_, T);
    if (!I)
      throw new Error("The amount of data is too big to be stored in a QR Code");
    if (!v)
      v = I;
    else if (v < I)
      throw new Error(
        `
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: ` + I + `.
`
      );
    const M = w(v, T, _), A = t.getSymbolSize(v), L = new s(A);
    return b(L, v), x(L), k(L, v), m(L, T, 0), v >= 7 && B(L, v), y(L, M), isNaN(E) && (E = r.getBestMask(
      L,
      m.bind(null, L, T)
    )), r.applyMask(E, L), m(L, T, E), {
      modules: L,
      version: v,
      errorCorrectionLevel: T,
      maskPattern: E,
      segments: _
    };
  }
  return Ae.create = function(v, T) {
    if (typeof v > "u" || v === "")
      throw new Error("No input text");
    let E = a.M, _, I;
    return typeof T < "u" && (E = a.from(T.errorCorrectionLevel, a.M), _ = d.from(T.version), I = r.from(T.maskPattern), T.toSJISFunc && t.setToSJISFunction(T.toSJISFunc)), C(v, _, E, I);
  }, Ae;
}
var We = {}, Qe = {}, Wt;
function xn() {
  return Wt || (Wt = 1, (function(t) {
    function a(c) {
      if (typeof c == "number" && (c = c.toString()), typeof c != "string")
        throw new Error("Color should be defined as hex string");
      let s = c.slice().replace("#", "").split("");
      if (s.length < 3 || s.length === 5 || s.length > 8)
        throw new Error("Invalid hex color: " + c);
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
      const i = typeof s.margin > "u" || s.margin === null || s.margin < 0 ? 4 : s.margin, l = s.width && s.width >= 21 ? s.width : void 0, r = s.scale || 4;
      return {
        width: l,
        scale: l ? 4 : r,
        margin: i,
        color: {
          dark: a(s.color.dark || "#000000ff"),
          light: a(s.color.light || "#ffffffff")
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
      const r = i.modules.size, u = i.modules.data, f = t.getScale(r, l), d = Math.floor((r + l.margin * 2) * f), g = l.margin * f, p = [l.color.light, l.color.dark];
      for (let h = 0; h < d; h++)
        for (let b = 0; b < d; b++) {
          let x = (h * d + b) * 4, k = l.color.light;
          if (h >= g && b >= g && h < d - g && b < d - g) {
            const B = Math.floor((h - g) / f), m = Math.floor((b - g) / f);
            k = p[u[B * r + m] ? 1 : 0];
          }
          s[x++] = k.r, s[x++] = k.g, s[x++] = k.b, s[x] = k.a;
        }
    };
  })(Qe)), Qe;
}
var Qt;
function ls() {
  return Qt || (Qt = 1, (function(t) {
    const a = xn();
    function c(i, l, r) {
      i.clearRect(0, 0, l.width, l.height), l.style || (l.style = {}), l.height = r, l.width = r, l.style.height = r + "px", l.style.width = r + "px";
    }
    function s() {
      try {
        return document.createElement("canvas");
      } catch {
        throw new Error("You need to specify a canvas element");
      }
    }
    t.render = function(l, r, u) {
      let f = u, d = r;
      typeof f > "u" && (!r || !r.getContext) && (f = r, r = void 0), r || (d = s()), f = a.getOptions(f);
      const g = a.getImageWidth(l.modules.size, f), p = d.getContext("2d"), h = p.createImageData(g, g);
      return a.qrToImageData(h.data, l, f), c(p, d, g), p.putImageData(h, 0, 0), d;
    }, t.renderToDataURL = function(l, r, u) {
      let f = u;
      typeof f > "u" && (!r || !r.getContext) && (f = r, r = void 0), f || (f = {});
      const d = t.render(l, r, f), g = f.type || "image/png", p = f.rendererOpts || {};
      return d.toDataURL(g, p.quality);
    };
  })(We)), We;
}
var Xe = {}, Xt;
function os() {
  if (Xt) return Xe;
  Xt = 1;
  const t = xn();
  function a(i, l) {
    const r = i.a / 255, u = l + '="' + i.hex + '"';
    return r < 1 ? u + " " + l + '-opacity="' + r.toFixed(2).slice(1) + '"' : u;
  }
  function c(i, l, r) {
    let u = i + l;
    return typeof r < "u" && (u += " " + r), u;
  }
  function s(i, l, r) {
    let u = "", f = 0, d = !1, g = 0;
    for (let p = 0; p < i.length; p++) {
      const h = Math.floor(p % l), b = Math.floor(p / l);
      !h && !d && (d = !0), i[p] ? (g++, p > 0 && h > 0 && i[p - 1] || (u += d ? c("M", h + r, 0.5 + b + r) : c("m", f, 0), f = 0, d = !1), h + 1 < l && i[p + 1] || (u += c("h", g), g = 0)) : f++;
    }
    return u;
  }
  return Xe.render = function(l, r, u) {
    const f = t.getOptions(r), d = l.modules.size, g = l.modules.data, p = d + f.margin * 2, h = f.color.light.a ? "<path " + a(f.color.light, "fill") + ' d="M0 0h' + p + "v" + p + 'H0z"/>' : "", b = "<path " + a(f.color.dark, "stroke") + ' d="' + s(g, d, f.margin) + '"/>', x = 'viewBox="0 0 ' + p + " " + p + '"', B = '<svg xmlns="http://www.w3.org/2000/svg" ' + (f.width ? 'width="' + f.width + '" height="' + f.width + '" ' : "") + x + ' shape-rendering="crispEdges">' + h + b + `</svg>
`;
    return typeof u == "function" && u(null, B), B;
  }, Xe;
}
var Zt;
function cs() {
  if (Zt) return te;
  Zt = 1;
  const t = Va(), a = rs(), c = ls(), s = os();
  function i(l, r, u, f, d) {
    const g = [].slice.call(arguments, 1), p = g.length, h = typeof g[p - 1] == "function";
    if (!h && !t())
      throw new Error("Callback required as last argument");
    if (h) {
      if (p < 2)
        throw new Error("Too few arguments provided");
      p === 2 ? (d = u, u = r, r = f = void 0) : p === 3 && (r.getContext && typeof d > "u" ? (d = f, f = void 0) : (d = f, f = u, u = r, r = void 0));
    } else {
      if (p < 1)
        throw new Error("Too few arguments provided");
      return p === 1 ? (u = r, r = f = void 0) : p === 2 && !r.getContext && (f = u, u = r, r = void 0), new Promise(function(b, x) {
        try {
          const k = a.create(u, f);
          b(l(k, r, f));
        } catch (k) {
          x(k);
        }
      });
    }
    try {
      const b = a.create(u, f);
      d(null, l(b, r, f));
    } catch (b) {
      d(b);
    }
  }
  return te.create = a.create, te.toCanvas = i.bind(null, c.render), te.toDataURL = i.bind(null, c.renderToDataURL), te.toString = i.bind(null, function(l, r, u) {
    return s.render(l, u);
  }), te;
}
var ds = cs();
function us(t) {
  const a = t.settings.display ?? {}, c = a.mode ?? "inline", s = (c === "launcher" || c === "popup") && a.launcher?.position === "left" ? ' position="left"' : "";
  return `<x-chatflow::form :id="${t.id}" mode="${c}"${s} />`;
}
function fs(t, a) {
  return !t.id || t.version < 1 || !t.slug ? null : `${(a.siteUrl ?? location.origin).replace(/\/+$/, "")}/${(a.fullpageBase ?? "chat").replace(/^\/+|\/+$/g, "")}/${encodeURIComponent(t.slug)}/`;
}
function hs(t, a, c) {
  const s = new URL(t);
  if (!["https:", "http:"].includes(s.protocol) || s.username || s.password) throw new TypeError("Invalid share URL");
  for (const i of c.steps) {
    const l = a[i.key];
    !["hidden", "calculated", "file_upload", "consent", "statement", "summary", "media"].includes(i.type) && l && l.length <= 2e3 && s.searchParams.set(`cff_prefill[${i.key}]`, l);
  }
  return s.href;
}
const gs = ["hidden", "calculated", "file_upload", "consent", "statement", "summary", "media", "address"];
function ps({ form: t, config: a }) {
  const c = fs(t, a), [s, i] = P.useState({}), [l, r] = P.useState(""), u = P.useMemo(() => c ? hs(c, s, t.schema) : "", [c, s, t.schema]);
  P.useEffect(() => {
    let g = !0;
    return r(""), u && ds.toDataURL(u, { width: 240, margin: 2, errorCorrectionLevel: "M" }).then((p) => g && r(p)).catch(() => {
    }), () => {
      g = !1;
    };
  }, [u]);
  const f = async (g, p) => {
    try {
      await navigator.clipboard.writeText(g), o.toast.success(p);
    } catch {
      o.toast.error(n("Could not copy. Select the text and copy it instead."));
    }
  }, d = us(t);
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    /* @__PURE__ */ e.jsxs(o.Card, { children: [
      /* @__PURE__ */ e.jsxs(o.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(o.CardTitle, { children: n("Link") }),
        /* @__PURE__ */ e.jsx(o.CardDescription, { children: c ? n("The form on its own page.") : n("Publish the form to get its link and QR code.") })
      ] }),
      c && /* @__PURE__ */ e.jsxs(o.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-2", children: [
          /* @__PURE__ */ e.jsx(o.Input, { readOnly: !0, value: u, "aria-label": n("Form link"), onFocus: (g) => g.target.select() }),
          /* @__PURE__ */ e.jsxs(o.Button, { variant: "outline", onClick: () => {
            f(u, n("Link copied."));
          }, children: [
            /* @__PURE__ */ e.jsx(tt, {}),
            " ",
            n("Copy")
          ] }),
          /* @__PURE__ */ e.jsx(o.Button, { variant: "outline", asChild: !0, children: /* @__PURE__ */ e.jsxs("a", { href: u, target: "_blank", rel: "noopener noreferrer", children: [
            /* @__PURE__ */ e.jsx(rn, {}),
            " ",
            n("Open")
          ] }) })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-wrap cf:items-start cf:gap-6", children: [
          l && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:items-start cf:gap-2", children: [
            /* @__PURE__ */ e.jsx("img", { src: l, width: 160, height: 160, alt: n("QR code for the form link"), className: "cf:rounded-md cf:border cf:bg-white" }),
            /* @__PURE__ */ e.jsx(o.Button, { variant: "outline", size: "sm", asChild: !0, children: /* @__PURE__ */ e.jsxs("a", { href: l, download: "chatflow-qr.png", children: [
              /* @__PURE__ */ e.jsx($n, {}),
              " ",
              n("Download QR code")
            ] }) })
          ] }),
          /* @__PURE__ */ e.jsxs("details", { className: "cf:min-w-64 cf:flex-1 cf:text-sm", children: [
            /* @__PURE__ */ e.jsx("summary", { className: "cf:cursor-pointer cf:font-medium", children: n("Prefill answers in the link") }),
            /* @__PURE__ */ e.jsx("p", { className: "cf:my-2 cf:text-xs cf:text-muted-foreground", children: n("Visitors see these as suggested answers they can change. Links end up in browser history and logs: never put personal or secret data in them.") }),
            /* @__PURE__ */ e.jsx("div", { className: "cf:grid cf:gap-3 cf:sm:grid-cols-2", children: t.schema.steps.filter((g) => !gs.includes(g.type)).map((g) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(o.Label, { children: g.label || g.key }),
              /* @__PURE__ */ e.jsx(o.Input, { value: s[g.key] ?? "", onChange: (p) => i({ ...s, [g.key]: p.target.value }) })
            ] }, g.id)) })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e.jsxs(o.Card, { children: [
      /* @__PURE__ */ e.jsxs(o.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(o.CardTitle, { children: n("Embed in a page") }),
        /* @__PURE__ */ e.jsx(o.CardDescription, { children: n('Paste this Blade component into any view of your Laravel app. It shows the form as Settings → General has it now (inline, button or pop-up). Leave out mode="…" and it follows that setting when it changes.') })
      ] }),
      /* @__PURE__ */ e.jsxs(o.CardContent, { className: "cf:flex cf:gap-2", children: [
        /* @__PURE__ */ e.jsx(o.Input, { readOnly: !0, value: d, className: "cf:font-mono cf:text-xs", "aria-label": n("Embed code"), onFocus: (g) => g.target.select() }),
        /* @__PURE__ */ e.jsxs(o.Button, { variant: "outline", onClick: () => {
          f(d, n("Embed code copied."));
        }, children: [
          /* @__PURE__ */ e.jsx(tt, {}),
          " ",
          n("Copy")
        ] })
      ] })
    ] })
  ] });
}
const he = {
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
function bs({ form: t, locale: a, onChange: c }) {
  const [s, i] = P.useState(""), l = t.settings.language ?? "site", r = l === "id" || l === "site" && /^id(?:[-_]|$)/i.test(a) ? ms : he, u = t.settings.phrases ?? {}, f = s.trim().toLowerCase(), d = Object.keys(he).filter((p) => !f || [r[p], he[p], u[p]].some((h) => h?.toLowerCase().includes(f))).sort((p, h) => +(h in u) - +(p in u)), g = (p, h) => {
    const b = { ...u };
    h.trim() ? b[p] = h : delete b[p], c({ ...t, settings: { ...t.settings, phrases: b } });
  };
  return /* @__PURE__ */ e.jsxs(o.Card, { children: [
    /* @__PURE__ */ e.jsxs(o.CardHeader, { children: [
      /* @__PURE__ */ e.jsx(o.CardTitle, { children: n("Chat texts") }),
      /* @__PURE__ */ e.jsx(o.CardDescription, { children: R(n("%d changed. Empty fields use the built-in text, shown in grey."), Object.keys(u).length) })
    ] }),
    /* @__PURE__ */ e.jsxs(o.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
      /* @__PURE__ */ e.jsx(o.Input, { "aria-label": n("Search texts"), placeholder: n("Search texts…"), value: s, onChange: (p) => i(p.target.value), className: "cf:max-w-sm" }),
      /* @__PURE__ */ e.jsx("div", { className: "cf:grid cf:gap-3 cf:sm:grid-cols-2", children: d.map((p) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
        /* @__PURE__ */ e.jsx(o.Label, { htmlFor: `cf-phrase-${p}`, className: "cf:font-normal cf:text-muted-foreground", children: he[p] }),
        /* @__PURE__ */ e.jsx(o.Input, { id: `cf-phrase-${p}`, value: u[p] ?? "", placeholder: r[p], onChange: (h) => g(p, h.target.value) })
      ] }, p)) }),
      Object.keys(u).length > 0 && /* @__PURE__ */ e.jsx(o.Button, { variant: "outline", size: "sm", className: "cf:self-start", onClick: () => c({ ...t, settings: { ...t.settings, phrases: {} } }), children: n("Reset all texts") })
    ] })
  ] });
}
const xs = 3e3, vs = 6e4;
function ys(t, a) {
  const c = P.useMemo(() => new Bn(t, a), [t, a]), s = P.useSyncExternalStore(c.subscribe, c.snapshot), [i, l] = P.useState(""), [r, u] = P.useState(null), f = c.dirty();
  P.useEffect(() => {
    let h = !0;
    const b = () => t.request(`admin/forms/${a.id}/lock`, "POST", {}).then(() => h && l("")).catch((k) => h && l(ne(k)));
    b();
    const x = window.setInterval(() => {
      b();
    }, vs);
    return () => {
      h = !1, window.clearInterval(x);
    };
  }, [t, a.id]);
  const d = P.useCallback(() => {
    !i && !c.state.conflict && !c.state.saving && c.save().catch(() => {
    });
  }, [c, i]);
  P.useEffect(() => {
    const h = window.setInterval(() => {
      const b = c.state;
      !i && !b.conflict && !b.error && !b.saving && c.dirty() && c.save().catch(() => {
      });
    }, xs);
    return () => window.clearInterval(h);
  }, [c, i]);
  const g = P.useRef(!1);
  P.useEffect(() => {
    g.current && !s.saving && !s.error && u(/* @__PURE__ */ new Date()), g.current = s.saving;
  }, [s.saving, s.error]), o.useUnsavedChanges(f, d);
  const p = P.useCallback((h) => c.edit(h), [c]);
  return { controller: c, state: s, form: s.form, dirty: f, savedAt: r, lockError: i, edit: p, saveNow: d };
}
const en = 500;
function As({ formId: t, title: a, config: c, siteEmails: s }) {
  const i = jn(c), [l, r] = P.useState(null), [u, f] = P.useState("");
  return o.useBreadcrumbs([{ label: n("Forms"), href: ie.forms() }, { label: l?.title ?? a }]), P.useEffect(() => {
    i.request(`admin/forms/${t}`).then(r).catch((d) => f(ne(d)));
  }, [i, t]), l ? /* @__PURE__ */ e.jsx(ws, { api: i, initial: l, siteEmails: s }) : /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-6", children: [
    /* @__PURE__ */ e.jsx(ct.Head, { title: a }),
    /* @__PURE__ */ e.jsx(o.PageHeader, { title: a, back: { href: ie.forms(), label: n("Forms") } }),
    /* @__PURE__ */ e.jsx("p", { className: u ? "cf:text-sm cf:text-destructive" : "cf:text-sm cf:text-muted-foreground", role: u ? "alert" : "status", children: u || n("Loading…") })
  ] });
}
function ws({ api: t, initial: a, siteEmails: c }) {
  const s = ys(t, a), { controller: i, state: l, form: r, dirty: u, edit: f } = s, d = r.schema;
  o.useBreadcrumbs([{ label: n("Forms"), href: ie.forms() }, { label: r.title || a.title }]);
  const [g, p] = qn(), [h, b] = P.useState(d.steps[0]?.id ?? ""), [x, k] = P.useState(!1), [B, m] = P.useState("build"), [y, w] = P.useState(null), j = d.steps.find((N) => N.id === h);
  P.useEffect(() => {
    !j && d.steps[0] && b(d.steps[0].id);
  }, [j, d.steps]), P.useEffect(() => {
    if (!r.version) return;
    let N = !0;
    return t.request(`admin/forms/${r.id}/published`).then((D) => N && w(D)).catch(() => N && w(null)), () => {
      N = !1;
    };
  }, [t, r.id, r.version]);
  const C = P.useMemo(() => In(y, r), [y, r]), S = P.useMemo(() => Zn(r, t.config.siteUrl, t.config.features.turnstile, t.config.defaults?.spam?.captcha), [r, t.config]), v = r.version > 0 && y !== null && C.length > 0, T = (N) => f((D) => ({ ...D, schema: N })), E = (N) => T({ ...d, steps: d.steps.map((D) => D.id === N.id ? N : D) }), _ = (N) => {
    const D = d.steps.findIndex((oe) => oe.id === h), z = D >= 0 ? [...d.steps.slice(0, D + 1), N, ...d.steps.slice(D + 1)] : [...d.steps, N];
    T({ ...d, steps: z }), b(N.id);
  }, I = (N) => _(Pn(N, d.steps, i.reservedKeys())), M = async (N) => {
    d.steps.length <= 1 || await g({
      title: R(n("Delete “%s”?"), N.label || N.key),
      description: n("Rules that use it are removed, and notifications that depend on it are switched off. You can undo this."),
      confirmLabel: n("Delete field"),
      destructive: !0
    }) && f((D) => Ln(D, N.id));
  }, A = async () => {
    try {
      await i.publish(), k(!1), o.toast.success(n("Published. Visitors now get this version."));
    } catch (N) {
      o.toast.error(ne(N));
    }
  }, L = l.saving ? n("Saving…") : l.error ? n("Not saved") : u ? n("Unsaved changes") : s.savedAt ? R(n("Saved %s"), s.savedAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })) : n("Saved");
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-6", children: [
    /* @__PURE__ */ e.jsx(ct.Head, { title: r.title }),
    p,
    /* @__PURE__ */ e.jsxs(
      o.PageHeader,
      {
        title: r.title || n("Untitled form"),
        back: { href: ie.forms(), label: n("Forms") },
        menu: [
          ...r.slug && r.version > 0 && t.config.fullpageBase ? [{ label: n("Open live form"), icon: /* @__PURE__ */ e.jsx(rn, {}), href: `${t.config.siteUrl ?? "/"}${t.config.fullpageBase}/${r.slug}/`, external: !0 }] : [],
          { label: n("Submissions"), href: ie.submissions({ formId: r.id }) }
        ],
        actions: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsx(o.Button, { variant: "ghost", size: "icon", "aria-label": n("Undo"), disabled: !l.history.length || l.saving, onClick: () => i.undo(), children: /* @__PURE__ */ e.jsx(Vn, {}) }),
          /* @__PURE__ */ e.jsx(o.Button, { variant: "ghost", size: "icon", "aria-label": n("Redo"), disabled: !l.future.length || l.saving, onClick: () => i.redo(), children: /* @__PURE__ */ e.jsx(Un, {}) })
        ] }),
        primary: /* @__PURE__ */ e.jsx(o.Button, { onClick: () => k(!0), disabled: !!l.conflict || !!s.lockError, children: n("Publish") }),
        children: [
          /* @__PURE__ */ e.jsx(o.Badge, { variant: "outline", role: "status", children: L }),
          r.version > 0 ? /* @__PURE__ */ e.jsx(o.Badge, { children: R(n("Live · v%d"), r.version) }) : /* @__PURE__ */ e.jsx(o.Badge, { variant: "secondary", children: n("Not published") }),
          v && /* @__PURE__ */ e.jsx(o.Badge, { variant: "secondary", children: n("Unpublished changes") })
        ]
      }
    ),
    /* @__PURE__ */ e.jsx(ks, { draft: s }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:max-w-xl cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsx(o.Label, { htmlFor: "cf-form-title", children: n("Form name") }),
      /* @__PURE__ */ e.jsx(o.Input, { id: "cf-form-title", value: r.title, maxLength: 500, onChange: (N) => f((D) => ({ ...D, title: N.target.value })) })
    ] }),
    /* @__PURE__ */ e.jsxs(o.Tabs, { value: B, onValueChange: m, children: [
      /* @__PURE__ */ e.jsxs(o.TabsList, { children: [
        /* @__PURE__ */ e.jsx(o.TabsTrigger, { value: "build", children: n("Questions") }),
        /* @__PURE__ */ e.jsx(o.TabsTrigger, { value: "endings", children: n("Endings") }),
        /* @__PURE__ */ e.jsx(o.TabsTrigger, { value: "logic", children: n("Logic") }),
        /* @__PURE__ */ e.jsx(o.TabsTrigger, { value: "design", children: n("Design") }),
        /* @__PURE__ */ e.jsx(o.TabsTrigger, { value: "settings", children: n("Settings") }),
        /* @__PURE__ */ e.jsx(o.TabsTrigger, { value: "emails", children: n("Emails") }),
        /* @__PURE__ */ e.jsx(o.TabsTrigger, { value: "share", children: n("Share") }),
        /* @__PURE__ */ e.jsx(o.TabsTrigger, { value: "preview", children: n("Preview") })
      ] }),
      /* @__PURE__ */ e.jsx(o.TabsContent, { value: "build", className: "cf:mt-4", children: /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-6 cf:lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
            /* @__PURE__ */ e.jsx("h2", { className: "cf:text-sm cf:font-medium", children: R(n("Conversation · %d fields"), d.steps.length) }),
            /* @__PURE__ */ e.jsx(js, { available: t.config.features.fieldTypes, disabled: d.steps.length >= en, onAdd: I })
          ] }),
          /* @__PURE__ */ e.jsx(
            o.SortableList,
            {
              items: d.steps,
              getId: (N) => N.id,
              getLabel: (N) => N.label || N.key,
              onReorder: (N) => T({ ...d, steps: N }),
              children: (N, { handle: D, index: z }) => /* @__PURE__ */ e.jsxs("div", { className: `cf:flex cf:items-center cf:gap-2 cf:rounded-md cf:border cf:bg-card cf:p-2 ${N.id === h ? "cf:border-primary cf:ring-1 cf:ring-primary" : ""}`, children: [
                /* @__PURE__ */ e.jsx(o.SortableHandle, { ...D, label: R(n("Move %s"), N.label || N.key) }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    "data-step-id": N.id,
                    "aria-pressed": N.id === h,
                    onClick: () => b(N.id),
                    className: "cf:flex cf:min-w-0 cf:flex-1 cf:flex-col cf:items-start cf:text-left",
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "cf:flex cf:w-full cf:items-center cf:gap-2", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "cf:text-xs cf:text-muted-foreground cf:tabular-nums", children: String(z + 1).padStart(2, "0") }),
                        /* @__PURE__ */ e.jsx("span", { className: "cf:truncate cf:font-medium", children: N.label || N.key })
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "cf:text-xs cf:text-muted-foreground", children: [
                        ft(N.type),
                        N.required ? ` · ${n("Required")}` : "",
                        N.hiddenByDefault ? ` · ${n("Hidden")}` : "",
                        N.showIf ? ` · ${n("Only if…")}` : ""
                      ] })
                    ]
                  }
                )
              ] })
            }
          )
        ] }),
        j ? /* @__PURE__ */ e.jsx(
          Sa,
          {
            step: j,
            schema: d,
            reservedValues: i.reservedOptionValues(j.id),
            onChange: E,
            onRenameKey: (N) => f((D) => Mn(D, j.id, N)),
            onRenameOption: (N, D) => f((z) => _n(z, j.id, N, D)),
            actions: /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-1", children: [
              /* @__PURE__ */ e.jsx(
                o.Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "cf:size-8",
                  "aria-label": n("Duplicate field"),
                  disabled: d.steps.length >= en,
                  onClick: () => _(An(j, d.steps, i.reservedKeys())),
                  children: /* @__PURE__ */ e.jsx(tt, {})
                }
              ),
              /* @__PURE__ */ e.jsx(
                o.Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "cf:size-8 cf:text-destructive",
                  "aria-label": n("Delete field"),
                  disabled: d.steps.length <= 1,
                  onClick: () => {
                    M(j);
                  },
                  children: /* @__PURE__ */ e.jsx(V, {})
                }
              )
            ] })
          },
          j.id
        ) : /* @__PURE__ */ e.jsx(o.Card, { children: /* @__PURE__ */ e.jsx(o.CardContent, { className: "cf:text-muted-foreground", children: n("Add a field to start.") }) })
      ] }) }),
      /* @__PURE__ */ e.jsx(o.TabsContent, { value: "endings", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(ea, { form: r, siteUrl: t.config.siteUrl, onChange: (N) => f(() => N) }) }),
      /* @__PURE__ */ e.jsx(o.TabsContent, { value: "design", className: "cf:mt-4", children: /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-6 cf:xl:grid-cols-[minmax(0,1fr)_26rem]", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
          /* @__PURE__ */ e.jsx(qa, { form: r, onChange: (N) => f(() => N) }),
          /* @__PURE__ */ e.jsx(St, { form: r, group: "design", defaults: t.config.defaults, languages: t.config.languages, locale: t.config.locale, onChange: (N) => f(() => N) })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "cf:xl:sticky cf:xl:top-4 cf:xl:self-start", children: /* @__PURE__ */ e.jsx(kt, { form: r, config: t.config }) })
      ] }) }),
      /* @__PURE__ */ e.jsx(o.TabsContent, { value: "settings", className: "cf:mt-4", children: /* @__PURE__ */ e.jsxs(o.Tabs, { defaultValue: "general", children: [
        /* @__PURE__ */ e.jsxs(o.TabsList, { children: [
          /* @__PURE__ */ e.jsx(o.TabsTrigger, { value: "general", children: n("General") }),
          /* @__PURE__ */ e.jsx(o.TabsTrigger, { value: "privacy", children: n("Privacy") }),
          /* @__PURE__ */ e.jsx(o.TabsTrigger, { value: "spam", children: n("Spam") }),
          /* @__PURE__ */ e.jsx(o.TabsTrigger, { value: "wording", children: n("Texts") })
        ] }),
        ["general", "privacy", "spam"].map((N) => /* @__PURE__ */ e.jsx(o.TabsContent, { value: N, className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(St, { form: r, group: N, defaults: t.config.defaults, languages: t.config.languages, locale: t.config.locale, onChange: (D) => f(() => D) }) }, N)),
        /* @__PURE__ */ e.jsx(o.TabsContent, { value: "wording", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(bs, { form: r, locale: t.config.locale, onChange: (N) => f(() => N) }) })
      ] }) }),
      /* @__PURE__ */ e.jsx(o.TabsContent, { value: "emails", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(La, { api: t, form: r, siteEmails: c, onChange: (N) => f(() => N), save: () => i.save() }) }),
      /* @__PURE__ */ e.jsx(o.TabsContent, { value: "share", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(ps, { form: r, config: t.config }) }),
      /* @__PURE__ */ e.jsx(o.TabsContent, { value: "preview", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx("div", { className: "cf:mx-auto cf:w-full cf:max-w-3xl", children: /* @__PURE__ */ e.jsx(kt, { form: r, config: t.config, height: 680 }) }) }),
      /* @__PURE__ */ e.jsx(o.TabsContent, { value: "logic", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(Ma, { form: r, onChange: (N) => f(() => N), onOpenStep: (N) => {
        b(N), m("build");
      } }) })
    ] }),
    /* @__PURE__ */ e.jsx(o.Dialog, { open: x, onOpenChange: k, children: /* @__PURE__ */ e.jsxs(o.DialogContent, { children: [
      /* @__PURE__ */ e.jsxs(o.DialogHeader, { children: [
        /* @__PURE__ */ e.jsx(o.DialogTitle, { children: r.version > 0 ? n("Publish a new version?") : n("Publish this form?") }),
        /* @__PURE__ */ e.jsx(o.DialogDescription, { children: r.version > 0 ? n("Visitors who start the form from now on get the new version. Conversations in progress keep the one they started with.") : n("The form becomes available to visitors. Later edits stay in the draft until you publish again.") })
      ] }),
      r.version > 0 && (C.length ? /* @__PURE__ */ e.jsx("ul", { className: "cf:list-disc cf:pl-5 cf:text-sm", children: C.map((N) => /* @__PURE__ */ e.jsx("li", { children: N }, N)) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: n("Nothing changed since the live version.") })),
      S.length > 0 && /* @__PURE__ */ e.jsxs("div", { role: "status", className: "cf:rounded-md cf:border cf:border-amber-500/50 cf:bg-amber-500/5 cf:p-3 cf:text-sm", children: [
        /* @__PURE__ */ e.jsx("p", { className: "cf:font-medium", children: n("Check before you publish") }),
        /* @__PURE__ */ e.jsx("ul", { className: "cf:mt-1 cf:list-disc cf:pl-5", children: S.map((N) => /* @__PURE__ */ e.jsx("li", { children: N.text }, N.text)) })
      ] }),
      /* @__PURE__ */ e.jsxs(o.DialogFooter, { children: [
        /* @__PURE__ */ e.jsx(o.Button, { variant: "outline", onClick: () => k(!1), children: n("Cancel") }),
        /* @__PURE__ */ e.jsx(o.Button, { onClick: () => {
          A();
        }, disabled: l.saving, children: l.saving ? n("Publishing…") : r.version > 0 ? n("Publish new version") : n("Publish") })
      ] })
    ] }) })
  ] });
}
function js({ available: t, disabled: a, onAdd: c }) {
  return /* @__PURE__ */ e.jsxs(o.DropdownMenu, { children: [
    /* @__PURE__ */ e.jsx(o.DropdownMenuTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsxs(o.Button, { size: "sm", disabled: a, children: [
      /* @__PURE__ */ e.jsx(q, {}),
      " ",
      n("Add field")
    ] }) }),
    /* @__PURE__ */ e.jsx(o.DropdownMenuContent, { align: "end", className: "cf:max-h-96 cf:overflow-y-auto", children: va(t).map((s, i) => /* @__PURE__ */ e.jsxs("div", { children: [
      i > 0 && /* @__PURE__ */ e.jsx(o.DropdownMenuSeparator, {}),
      /* @__PURE__ */ e.jsx(o.DropdownMenuLabel, { children: s.label }),
      s.types.map((l) => /* @__PURE__ */ e.jsx(o.DropdownMenuItem, { onSelect: () => c(l), children: ft(l) }, l))
    ] }, s.label)) })
  ] });
}
function ks({ draft: t }) {
  const { controller: a, state: c } = t;
  return c.conflict ? /* @__PURE__ */ e.jsxs(
    Ze,
    {
      tone: "error",
      title: n("Someone else saved this form"),
      text: n("Your edits are kept here but not saved. Load their version (your edits are lost), or keep yours and save over it."),
      children: [
        /* @__PURE__ */ e.jsx(o.Button, { variant: "outline", size: "sm", onClick: () => {
          a.reload();
        }, children: n("Load their version") }),
        /* @__PURE__ */ e.jsx(o.Button, { size: "sm", onClick: () => {
          a.rebaseLocal().then(() => t.saveNow());
        }, children: n("Keep mine") })
      ]
    }
  ) : t.lockError ? /* @__PURE__ */ e.jsx(Ze, { tone: "warning", title: n("Another admin is editing this form"), text: t.lockError }) : c.error ? /* @__PURE__ */ e.jsxs(Ze, { tone: "error", title: n("The draft was not saved"), text: c.error, children: [
    /* @__PURE__ */ e.jsx(o.Button, { variant: "outline", size: "sm", onClick: () => t.saveNow(), children: n("Try again") }),
    c.issues.length > 0 && /* @__PURE__ */ e.jsx("ul", { className: "cf:mt-2 cf:w-full cf:list-disc cf:pl-5 cf:text-sm", children: c.issues.slice(0, 10).map((s, i) => /* @__PURE__ */ e.jsx("li", { children: s.message }, i)) })
  ] }) : null;
}
function Ze({ tone: t, title: a, text: c, children: s }) {
  return /* @__PURE__ */ e.jsxs("div", { role: "alert", className: `cf:flex cf:flex-wrap cf:items-center cf:gap-3 cf:rounded-lg cf:border cf:p-4 ${t === "error" ? "cf:border-destructive/50 cf:bg-destructive/5" : "cf:border-amber-500/50 cf:bg-amber-500/5"}`, children: [
    /* @__PURE__ */ e.jsxs("div", { className: "cf:min-w-0 cf:flex-1", children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:font-medium", children: a }),
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: c })
    ] }),
    s
  ] });
}
export {
  As as default
};
