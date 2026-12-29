import { c as ie, i as bn, _ as n, s as L, f as Wt, j as e, u as l, b as M, e as te, a as xn, d as se, r as Qt } from "./urls-vTKajMVn.js";
import { e as H, r as vn, u as Qe, n as Xt, c as yn, w as jn, a as wn, m as ht, d as gt, f as kn, g as Cn, D as Sn, p as Nn, h as Tn, i as En, j as Bn, k as In, l as _n } from "./model-CoLZdFey.js";
import { i as Zt, n as ne, r as mt, C as Xe } from "./value-Jx9nP9-X.js";
import { T as O } from "./trash-DQ8zWpC4.js";
import { P as q, R as An } from "./rotate-ccw-CURf5mrk.js";
import { C as Mn, D as Pn } from "./download-DK-_OFDJ.js";
import { u as Rn } from "./useConfirm-DRpEQiWM.js";
const en = {
  name: "external-link",
  size: 24,
  node: [
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
    ["path", { d: "M10 14 21 3", key: "gplh6r" }],
    ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
  ]
};
en.node;
const tn = ie(en);
const nn = {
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
nn.node;
const Ln = ie(nn);
const an = {
  name: "redo-2",
  size: 24,
  node: [
    ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
    ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
  ]
};
an.node;
const Dn = ie(an);
const sn = {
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
sn.node;
const $n = ie(sn);
const rn = {
  name: "undo-2",
  size: 24,
  node: [
    ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
    ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
  ]
};
rn.node;
const qn = ie(rn), Ze = 1e12;
function we(t) {
  if (!Number.isFinite(t) || Math.abs(t) > Ze) throw new Error("Invalid calculation.");
  return t;
}
function Fn(t, s = {}, o = {}, a = !1) {
  if (!t.length || t.length > 512 || /[^\t\n\r\f\v -~]/.test(t)) throw new Error("Invalid calculation.");
  const r = t.match(/(?:answer|variable)\.[a-z][a-z0-9_]{0,63}|[0-9]+(?:\.[0-9]+)?|[()+*/-]|[^\t\n\r\f\v ]/g) ?? [];
  if (r.length > 128) throw new Error("Invalid calculation.");
  let i = 0;
  const c = (u = 0, f = 0) => {
    if (f > 16) throw new Error("Invalid calculation.");
    const g = r[i++];
    let m;
    if (g === "+" || g === "-") m = (g === "-" ? -1 : 1) * c(3, f + 1);
    else if (g === "(") {
      if (m = c(0, f + 1), r[i++] !== ")") throw new Error("Invalid calculation.");
    } else if (g && /^(answer|variable)\.[a-z][a-z0-9_]{0,63}$/.test(g)) {
      const [h, b] = g.split("."), j = (h === "answer" ? s : o)[b];
      if (j != null && typeof j != "number") throw new Error("Invalid calculation.");
      m = j ?? 0;
    } else if (g && /^[0-9]+(?:\.[0-9]+)?$/.test(g)) m = Number(g);
    else throw new Error("Invalid calculation.");
    for (we(m); i < r.length; ) {
      const h = r[i], b = h === "+" || h === "-" ? 1 : h === "*" || h === "/" ? 2 : 0;
      if (!b || b < u) break;
      i++;
      const j = c(b + 1, f + 1);
      m = a ? 1 : we(h === "+" ? m + j : h === "-" ? m - j : h === "*" ? m * j : m / j);
    }
    return we(m);
  }, d = c();
  if (i !== r.length) throw new Error("Invalid calculation.");
  return Math.floor(d * 1e6 + 0.5) / 1e6 || 0;
}
function Un(t) {
  const s = [...t.matchAll(/(answer|variable)\.([a-z][a-z0-9_]{0,63})/g)].map((r) => ({ source: r[1], key: r[2] })), o = {}, a = {};
  for (const r of s) (r.source === "answer" ? o : a)[r.key] = 1;
  return Fn(t, o, a, !0), s;
}
function Vn(t, s) {
  const o = JSON.parse(JSON.stringify(t));
  delete o.experiments;
  for (const a of s.copy ?? []) {
    const r = o.steps.find((i) => i.id === a.stepId);
    if (!r) throw new Error("Invalid variant.");
    r.messages = [...a.messages];
  }
  if (s.stepOrder) {
    if (s.stepOrder.length !== o.steps.length || new Set(s.stepOrder).size !== o.steps.length) throw new Error("Invalid variant.");
    o.steps = s.stepOrder.map((a) => {
      const r = o.steps.find((i) => i.id === a);
      if (!r) throw new Error("Invalid variant.");
      return r;
    });
  }
  return o;
}
function On(t) {
  const s = [], o = new Map(t.steps.map((f, g) => [f.key, { step: f, index: g }])), a = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set([...t.steps.map((f) => f.id), ...t.endings.map((f) => f.id)]), i = new Map((t.variables ?? []).map((f) => [f.key, f.type])), c = (f, g) => s.push(Zt(f, "invalid_power", g));
  for (const [f, g] of (t.flowPositions ?? []).entries())
    (!r.has(g.id) || a.has(g.id)) && c(`/flowPositions/${f}`, "Graph positions must reference unique existing nodes."), a.add(g.id);
  for (const [f, g] of (t.variables ?? []).entries()) typeof g.default == "number" && Math.abs(g.default) > Ze && c(`/variables/${f}`, "Numeric variables are limited to +/- 1e12.");
  t.steps.forEach((f, g) => {
    for (const m of [...f.logic ?? [], ...(f.options ?? []).flatMap((h) => h.logic ?? [])]) m.then.action === "set_variable" && typeof m.then.value == "number" && Math.abs(m.then.value) > Ze && c(`/steps/${g}/logic`, "Numeric variables are limited to +/- 1e12.");
    if (f.type === "calculated")
      try {
        for (const m of Un(f.settings?.expression ?? ""))
          if (m.source === "variable")
            i.get(m.key) !== "number" && c(`/steps/${g}/settings/expression`, "Calculations reference numeric variables only.");
          else {
            const h = o.get(m.key);
            (!h || h.index >= g || !["number", "rating", "scale", "nps", "slider", "calculated"].includes(h.step.type)) && c(`/steps/${g}/settings/expression`, "Calculations reference earlier numeric answers only.");
          }
      } catch {
        c(`/steps/${g}/settings/expression`, "Use bounded arithmetic with answer.key or variable.key.");
      }
  });
  const d = (f, g, m = 0) => {
    if (m > 16) {
      c(g, "Outcome conditions may nest at most 16 levels.");
      return;
    }
    if ("all" in f || "any" in f)
      for (const h of "all" in f ? f.all : f.any) d(h, g, m + 1);
    else ((f.source ?? "answer") === "answer" ? !o.has(f.field) : f.source === "variable" && !i.has(f.field)) && c(g, "Outcome references a missing answer or variable.");
  };
  (t.outcomes ?? []).forEach((f, g) => {
    t.endings.some((m) => m.id === f.endingId) || c(`/outcomes/${g}`, "Outcome references a missing ending."), d(f.if, `/outcomes/${g}/if`);
  });
  const u = /* @__PURE__ */ new Set();
  return (t.experiments ?? []).forEach((f, g) => {
    u.has(f.id) && c(`/experiments/${g}`, "Experiment IDs must be unique."), u.add(f.id);
    const m = /* @__PURE__ */ new Set();
    f.variants.forEach((h, b) => {
      const j = `/experiments/${g}/variants/${b}`;
      `${f.id}:${h.id}`.length > 64 && c(j, "Combined experiment and variant identifier must fit 64 ASCII characters."), m.has(h.id) && c(j, "Variant IDs must be unique."), m.add(h.id);
      const v = /* @__PURE__ */ new Set();
      for (const P of h.copy ?? [])
        (!t.steps.some((p) => p.id === P.stepId) || v.has(P.stepId)) && c(j, "Copy references must be unique existing steps."), v.add(P.stepId);
      if (h.stepOrder) {
        const P = /* @__PURE__ */ new Set(["hidden", "summary", "calculated"]), p = new Set(t.steps.flatMap((C) => [...C.logic ?? [], ...(C.options ?? []).flatMap((y) => y.logic ?? [])].filter((y) => y.then.action === "jump").map((y) => "to" in y.then ? y.then.to : "")));
        t.steps.forEach((C, y) => {
          if (C.logic?.length || C.showIf || C.options?.some((x) => x.logic?.length) || C.hiddenByDefault || P.has(C.type) || p.has(C.id)) {
            h.stepOrder[y] !== C.id && c(j, "Order variants must keep branching, hidden, summary and calculated steps fixed.");
            const x = new Set(t.steps.slice(0, y).map((E) => E.id));
            h.stepOrder.slice(0, y).some((E) => !x.has(E)) && c(j, "Order variants cannot cross a dependency boundary.");
          }
        });
        try {
          Vn(t, h);
        } catch {
          c(j, "Step order must be an exact permutation of all steps.");
        }
      }
    });
  }), s;
}
const zn = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "campaign", "tracking", "cff_locale", "cff_theme"], Hn = "Cookie sources are restricted to supported attribution/preference cookies.";
function Kn(t) {
  return zn.some((s) => s === t);
}
function ln(t) {
  const s = [], o = (p, C, y) => {
    s.push(Zt(p, C, y));
  };
  if (!Array.isArray(t.steps) || !t.steps.length || t.steps.length > 500 || !Array.isArray(t.endings) || !t.endings.length)
    return o("", "invalid_schema", "The schema needs 1–500 steps and an ending."), s;
  const a = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), c = new Map((t.variables ?? []).map((p) => [p.key, p.type])), d = /* @__PURE__ */ new Set();
  (t.variables ?? []).forEach((p, C) => {
    d.has(p.key) && o(`/variables/${C}/key`, "duplicate_key", "Variable keys must be unique."), d.add(p.key), (p.type === "number" ? !ne(p.default) : typeof p.default !== p.type) && o(`/variables/${C}/default`, "invalid_variable", "The variable default has an invalid type.");
  });
  const u = new Set(t.endings.map((p) => p.id)), f = (p, C) => {
    a.has(p) && o(C, "duplicate_id", "IDs must be globally unique."), a.add(p);
  };
  t.steps.forEach((p, C) => {
    p.type === "hidden" && p.settings?.source === "cookie" && !Kn(p.settings.sourceKey ?? p.key) && o(`/steps/${C}/settings/sourceKey`, "restricted_cookie", Hn), r.has(p.key) && o(`/steps/${C}/key`, "duplicate_key", "Field keys must be unique."), r.set(p.key, C), i.set(p.id, C), f(p.id, `/steps/${C}/id`);
    const y = /* @__PURE__ */ new Set();
    (p.options ?? []).forEach((x, E) => {
      f(x.id, `/steps/${C}/options/${E}/id`), y.has(x.value) && o(`/steps/${C}/options/${E}/value`, "duplicate_value", "Option values must be unique."), y.add(x.value);
    });
  }), t.endings.forEach((p, C) => {
    f(p.id, `/endings/${C}/id`), (p.buttons ?? []).forEach((y, x) => f(y.id, `/endings/${C}/buttons/${x}/id`));
  }), (t.groups ?? []).forEach((p, C) => {
    f(p.id, `/groups/${C}/id`), p.stepIds.forEach((y, x) => {
      i.has(y) || o(`/groups/${C}/stepIds/${x}`, "missing_reference", "The referenced step does not exist.");
    });
  });
  const g = (p, C, y, x = 0) => {
    if (x > 64) {
      o(C, "condition_depth", "Conditions may nest at most 64 levels.");
      return;
    }
    if ("all" in p || "any" in p) {
      const k = "all" in p ? "all" : "any";
      ("all" in p ? p.all : p.any).forEach((N, T) => g(N, `${C}/${k}/${T}`, y, x + 1));
      return;
    }
    const E = p.source ?? "answer";
    E === "answer" ? r.has(p.field) ? r.get(p.field) > y && o(C + "/field", "later_reference", "This condition references a later answer.") : o(C + "/field", "missing_reference", "The referenced answer does not exist.") : E === "variable" && !c.has(p.field) && o(C + "/field", "missing_reference", "The referenced variable does not exist."), p.op === "matches" && !mt(p.value) && o(C + "/value", "invalid_pattern", "The validation pattern is not supported.");
  }, m = (p, C) => {
    if (p.action === "set_variable") {
      const y = c.get(p.key);
      y ? (p.value !== null && typeof p.value !== y || p.operation !== "set" && (y !== "number" || typeof p.value != "number")) && o(C, "invalid_variable", "The variable action has an invalid type.") : o(C + "/key", "missing_reference", "The referenced variable does not exist.");
    } else (p.action === "end" ? u : i).has(p.to) || o(C + "/to", "missing_reference", "The navigation or visibility target does not exist.");
  }, h = /* @__PURE__ */ new Map(), b = t.steps.flatMap((p) => [...p.logic ?? [], ...(p.options ?? []).flatMap((C) => C.logic ?? [])]), j = /* @__PURE__ */ new Set([...t.steps.filter((p) => p.hiddenByDefault || p.showIf).map((p) => p.id), ...b.filter((p) => p.then.action === "hide").map((p) => p.then.to)]);
  t.steps.forEach((p, C) => {
    const y = `/steps/${C}`;
    bn(p.type) || o(y + "/type", "unsupported_type", "This field type is not supported."), p.validation?.pattern !== void 0 && !mt(p.validation.pattern) && o(y + "/validation/pattern", "invalid_pattern", "The validation pattern is not supported."), p.validation?.mxCheck && o(y + "/validation/mxCheck", "unsupported_validation", "MX checking is not enabled."), ["single_choice", "multi_choice"].includes(p.type) && !p.options?.length && o(y + "/options", "missing_options", "Choice fields need at least one option."), p.showIf && g(p.showIf, y + "/showIf", C - 1), [...p.logic ?? [], ...(p.options ?? []).flatMap((S) => S.logic ?? [])].forEach((S) => {
      if (S.then.action === "jump") {
        const N = h.get(p.id) ?? /* @__PURE__ */ new Set();
        N.add(S.then.to), h.set(p.id, N);
      }
    });
    const E = (S, N) => {
      S.length > 100 && o(N, "invalid_schema", "A field may have at most 100 rules."), S.forEach((T, _) => {
        g(T.if, `${N}/${_}/if`, C), m(T.then, `${N}/${_}/then`);
      });
    };
    E(p.logic ?? [], y + "/logic"), (p.options ?? []).forEach((S, N) => E(S.logic ?? [], `${y}/options/${N}/logic`)), p.options && p.options.length > 200 && o(y + "/options", "invalid_schema", "A field may have at most 200 options.");
    const k = p.validation ?? {};
    if (["rating", "scale", "nps"].includes(p.type) && (k.min !== void 0 || k.max !== void 0 || k.step !== void 0) && o(y + "/validation", "unsupported_validation", "Score fields use a fixed numeric range."), p.type === "slider") {
      const S = k.min ?? 0, N = k.max ?? 100, T = k.step ?? 1;
      (!ne(S) || !ne(N) || !ne(T) || Math.abs(Number(S)) > 1e4 || Math.abs(Number(N)) > 1e4 || Number(S) >= Number(N) || Number(T) <= 0 || Number(T) > Number(N) - Number(S)) && o(y + "/validation", "invalid_range", "Slider bounds and increment must form a valid finite range.");
    }
    for (const [S, N] of [[k.minLength, k.maxLength], [k.minSelections, k.maxSelections], [k.min, k.max]])
      S !== void 0 && N !== void 0 && typeof S == typeof N && S > N && o(y + "/validation", "invalid_range", "Minimum must not exceed maximum.");
    if (k.step !== void 0 && (!ne(k.step) || k.step <= 0) && o(y + "/validation/step", "invalid_range", "The numeric increment must be positive."), p.type !== "single_choice" && p.options?.some((S) => S.isOther) && o(y + "/options", "unsupported_other", "Other free text is only supported for single-choice fields."), t.steps[C + 1] && (j.has(p.id) || !p.logic?.some((S) => ["jump", "end"].includes(S.then.action) && "all" in S.if && !S.if.all.length))) {
      const S = h.get(p.id) ?? /* @__PURE__ */ new Set();
      S.add(t.steps[C + 1].id), h.set(p.id, S);
    }
  }), t.steps.forEach((p, C) => {
    if (s.some((E) => E.code === "duplicate_id")) return;
    const y = [...h.get(p.id) ?? []], x = /* @__PURE__ */ new Set();
    for (; y.length; ) {
      const E = y.shift();
      if (E === p.id) {
        o(`/steps/${C}/logic`, "potential_loop", "Navigation rules may revisit this step.");
        break;
      }
      x.has(E) || (x.add(E), y.push(...h.get(E) ?? []));
    }
  });
  const v = /* @__PURE__ */ new Set(), P = [0];
  for (; P.length; ) {
    const p = P.shift();
    if (v.has(p) || !t.steps[p]) continue;
    v.add(p);
    const C = t.steps[p];
    let y = !0;
    for (const x of C.logic ?? []) {
      if (x.then.action === "jump") {
        const E = i.get(x.then.to);
        E !== void 0 && P.push(E);
      }
      if ((x.then.action === "jump" || x.then.action === "end") && "all" in x.if && !x.if.all.length) {
        y = !1;
        break;
      }
    }
    for (const x of C.options ?? []) for (const E of x.logic ?? []) if (E.then.action === "jump") {
      const k = i.get(E.then.to);
      k !== void 0 && P.push(k);
    }
    (y || j.has(C.id)) && P.push(p + 1);
  }
  return t.steps.forEach((p, C) => {
    v.has(C) || o(`/steps/${C}`, "unreachable_step", "No possible navigation path reaches this step.");
  }), [...s, ...On(t)];
}
function et(t, s = "", o = []) {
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
  return r.protocol === "http:" && !s.startsWith(`${r.origin}/`) ? n("Use an https:// address: visitors are not sent to an insecure one.") : "";
}
const pt = ["all_answers", "meta_table", "form_title", "submission_id", "site_name", "date"];
function it(t, s, o = []) {
  const a = /* @__PURE__ */ new Set([...s.steps.filter((i) => !Wt(i.type)).map((i) => i.key), ...o]), r = t.flatMap((i) => [...(i ?? "").matchAll(/\{\{\s*([^{}]*?)\s*\}\}/g)].map((c) => c[1]));
  return [...new Set(r.filter((i) => {
    const c = i.split("|")[0].trim();
    return !/^meta:[a-z][a-z0-9_]*$/.test(c) && !a.has(c.replace(/^answer:/, ""));
  }))].map((i) => `{{${i}}}`);
}
function he(t, s) {
  if (!t) return !1;
  if ("all" in t) return t.all.some((r) => he(r, s));
  if ("any" in t) return t.any.some((r) => he(r, s));
  if (t.op === "is_empty" || t.op === "is_not_empty") return !1;
  const { value: o } = t, a = (t.source ?? "answer") === "answer" ? s.steps.find((r) => r.key === t.field) : void 0;
  return (a?.type === "yes_no" || a?.type === "consent") && (t.op === "eq" || t.op === "neq") ? typeof o != "boolean" : t.op === "between" ? !Array.isArray(o) || o.length < 2 || o.includes("") : o == null || o === "" || Array.isArray(o) && !o.length;
}
function Yn(t) {
  const s = ln(t), o = (a, r) => a.id !== r && [...a.logic ?? [], ...(a.options ?? []).flatMap((i) => i.logic ?? [])].some((i) => i.then.action === "show" && i.then.to === r);
  return t.steps.flatMap((a, r) => {
    const i = a.label || a.key, c = [], d = (f, g) => s.some((m) => m.code === f && m.path?.startsWith(g));
    (s.some((f) => f.code === "unreachable_step" && f.path === `/steps/${r}`) || a.hiddenByDefault && !t.steps.some((f) => o(f, a.id))) && c.push(L(n("“%s” is never asked: no path leads to it."), i)), (d("later_reference", `/steps/${r}/showIf`) || d("missing_reference", `/steps/${r}/showIf`)) && c.push(L(n("“%s” is shown only if an answer matches, but that answer is not given before it."), i)), [a.showIf, ...(a.logic ?? []).map((f) => f.if), ...(a.options ?? []).flatMap((f) => (f.logic ?? []).map((g) => g.if))].some((f) => he(f, t)) && c.push(L(n("“%s” has a condition without a value to compare with."), i));
    const u = it([...a.messages, a.helpText], t);
    return u.length && c.push(rt(i, u)), c;
  });
}
const rt = (t, s) => L(n("“%1$s” uses %2$s, but no question has that key: it stays empty."), t, s.join(", "));
function Jn({ schema: t, settings: s }) {
  const { admin: o = [], autoresponders: a = [] } = s.notifications ?? {}, r = [...o, ...a].filter((i) => i.enabled).flatMap((i) => {
    const c = o.includes(i), d = it([i.subject, i.body], t, c ? [...pt, "admin_link"] : pt);
    return [
      ...d.length ? [rt(i.subject, d)] : [],
      ...he(i.conditions, t) ? [L(n("“%s” has a condition without a value to compare with."), i.subject)] : []
    ];
  });
  return o.some((i) => i.enabled && i.to?.length) || r.push(n("No email goes to your team: new submissions only show in the inbox.")), r;
}
function Gn(t, s = "", o = !0) {
  const a = Yn(t.schema).map((i) => ({ text: i }));
  t.settings.spam?.captcha === "turnstile" && !o && a.push({ text: n("Cloudflare Turnstile is on for this form but does nothing yet: add the site’s keys in Settings → ChatFlow.") });
  const r = t.settings.completion?.allowedRedirectHosts ?? [];
  return t.schema.endings.forEach((i, c) => {
    const d = i.type === "redirect" ? et(i.url ?? "", s, r) : "";
    d && a.push({ text: L(n("%1$s: visitors will not be redirected. %2$s"), H(i, c), d) });
    for (const f of i.buttons ?? []) {
      const g = f.action === "link" ? et(f.url ?? "", s, r) : "";
      g && a.push({ text: L(n("%1$s: the button “%2$s” will not show. %3$s"), H(i, c), f.label, g) });
    }
    const u = it([...i.messages ?? [], i.url, ...(i.buttons ?? []).flatMap((f) => [f.label, f.url])], t.schema);
    u.length && a.push({ text: rt(H(i, c), u) });
  }), [...a, ...Jn(t).map((i) => ({ text: i }))];
}
function Wn({ form: t, siteUrl: s, onChange: o }) {
  const { schema: a } = t, r = t.settings.completion, i = r?.defaultEndingId ?? a.endings[0]?.id ?? "", c = (f) => o({
    ...t,
    schema: { ...a, endings: a.endings.map((g) => g.id === f.id ? f : g) }
  }), d = (f) => o({
    ...t,
    settings: { ...t.settings, completion: { ...r, defaultEndingId: i, ...f } }
  }), u = () => o({
    ...t,
    schema: { ...a, endings: [...a.endings, { id: Qe("end"), type: "message", messages: [n("Thank you!")] }] }
  });
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    /* @__PURE__ */ e.jsxs(l.Card, { children: [
      /* @__PURE__ */ e.jsx(l.CardHeader, { children: /* @__PURE__ */ e.jsx(l.CardTitle, { children: n("Finishing") }) }),
      /* @__PURE__ */ e.jsxs(l.CardContent, { className: "cf:grid cf:gap-4 cf:sm:grid-cols-2", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(l.Label, { htmlFor: "cf-default-ending", children: n("Default ending") }),
          /* @__PURE__ */ e.jsxs(l.Select, { value: i, onValueChange: (f) => d({ defaultEndingId: f }), children: [
            /* @__PURE__ */ e.jsx(l.SelectTrigger, { id: "cf-default-ending", children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
            /* @__PURE__ */ e.jsx(l.SelectContent, { children: a.endings.map((f, g) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: f.id, children: H(f, g) }, f.id)) })
          ] }),
          /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("Used unless a rule chooses another ending.") })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(l.Label, { htmlFor: "cf-review", children: n("After the last question") }),
          /* @__PURE__ */ e.jsxs(l.Select, { value: r?.review ?? "off", onValueChange: (f) => d({ review: f }), children: [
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
      const m = et(f.url ?? "", s, r?.allowedRedirectHosts);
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
              onClick: () => o(vn(t, f.id)),
              children: /* @__PURE__ */ e.jsx(O, {})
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
              m && /* @__PURE__ */ e.jsx("p", { role: "status", className: "cf:text-sm cf:text-destructive", children: L(n("Visitors will not be redirected. %s"), m) }),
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
function lt({ label: t, value: s, validate: o, onCommit: a, help: r }) {
  const i = M.useId(), [c, d] = M.useState(s), [u, f] = M.useState("");
  M.useEffect(() => {
    d(s), f("");
  }, [s]);
  const g = () => {
    if (c === s) return;
    const m = o(c);
    f(m), m || a(c);
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(l.Label, { htmlFor: i, children: t }),
    /* @__PURE__ */ e.jsx(
      l.Input,
      {
        id: i,
        value: c,
        "aria-invalid": u ? !0 : void 0,
        "aria-describedby": `${i}-help`,
        onChange: (m) => d(m.target.value),
        onBlur: g,
        onKeyDown: (m) => {
          m.key === "Enter" && g(), m.key === "Escape" && (d(s), f(""));
        }
      }
    ),
    /* @__PURE__ */ e.jsx("p", { id: `${i}-help`, className: u ? "cf:text-xs cf:text-destructive" : "cf:text-xs cf:text-muted-foreground", children: u || r })
  ] });
}
const Qn = [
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
function tt(t) {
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
function on(t) {
  return { answer: n("Answer"), variable: n("Variable"), hidden: n("Hidden value"), url: n("URL parameter") }[t];
}
function ue(t) {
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
const nt = (t) => t === "is_empty" || t === "is_not_empty", W = (t) => t === "in" || t === "not_in", ke = (t) => t === "between";
function ge(t) {
  return "field" in t;
}
function me(t) {
  return t.steps.filter((s) => !Wt(s.type));
}
const at = (t) => t?.type === "yes_no" || t?.type === "consent";
function K(t, s) {
  const o = me(t), a = o.find((r) => r.id === s || r.key === s) ?? o[0] ?? t.steps[0];
  return { field: a?.key ?? "field", source: "answer", op: "eq", value: at(a) ? !0 : "" };
}
function Xn(t, s) {
  return { if: { all: [K(t, s)] }, then: Xt(t, "jump", s) };
}
function cn(t, s) {
  if (Array.isArray(t)) return t.map((a) => cn(a, s)).join(", ");
  if (typeof t == "boolean") return t ? n("Yes") : n("No");
  const o = s?.options?.find((a) => a.value === t);
  return o ? o.label : t == null ? "" : String(t);
}
function pe(t, s) {
  if ("all" in t || "any" in t) {
    const i = "all" in t ? t.all : t.any;
    return i.length ? i.map((d) => ge(d) ? pe(d, s) : `(${pe(d, s)})`).join("all" in t ? ` ${n("and")} ` : ` ${n("or")} `) : n("always");
  }
  const o = t.source ?? "answer", a = o === "answer" ? s.steps.find((i) => i.key === t.field) : void 0, r = o === "answer" ? a?.label || t.field : `${on(o)} ${t.field}`;
  return nt(t.op) ? `${r} ${tt(t.op)}` : `${r} ${tt(t.op)} ${cn(t.value, a)}`;
}
function Zn(t, s) {
  if (t.action === "set_variable") {
    const a = t.operation === "add" ? "+" : t.operation === "subtract" ? "−" : "=";
    return `${ue("set_variable")} ${t.key} ${a} ${String(t.value)}`;
  }
  if (t.action === "end") {
    const a = s.endings.findIndex((r) => r.id === t.to);
    return `${ue("end")} ${a >= 0 ? L(n("ending %d"), a + 1) : t.to}`;
  }
  const o = s.steps.find((a) => a.id === t.to);
  return `${ue(t.action)} ${o ? o.label || o.key : t.to}`;
}
const ea = 50;
function ta({ schema: t, rules: s, onChange: o, after: a, actions: r = ["jump", "show", "hide", "require", "unrequire", "end", "set_variable"] }) {
  const i = (c, d) => o(s.map((u, f) => f === c ? d : u));
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3", children: [
    s.map((c, d) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3 cf:rounded-md cf:border cf:p-3", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
        /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("If") }),
        /* @__PURE__ */ e.jsx(l.Button, { variant: "ghost", size: "icon", className: "cf:size-8", "aria-label": n("Remove rule"), onClick: () => o(s.filter((u, f) => f !== d)), children: /* @__PURE__ */ e.jsx(O, {}) })
      ] }),
      /* @__PURE__ */ e.jsx(re, { schema: t, value: c.if, onChange: (u) => i(d, { ...c, if: u }) }),
      /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("Then") }),
      /* @__PURE__ */ e.jsx(aa, { schema: t, value: c.then, actions: r, after: a, onChange: (u) => i(d, { ...c, then: u }) })
    ] }, d)),
    /* @__PURE__ */ e.jsxs(
      l.Button,
      {
        variant: "outline",
        size: "sm",
        className: "cf:self-start",
        disabled: s.length >= ea || !t.steps.length,
        onClick: () => o([...s, Xn(t, a)]),
        children: [
          /* @__PURE__ */ e.jsx(q, {}),
          " ",
          n("Add rule")
        ]
      }
    )
  ] });
}
function re({ schema: t, value: s, onChange: o, near: a, depth: r = 0 }) {
  const i = ge(s) ? { all: [s] } : s, c = "any" in i ? "any" : "all", d = "any" in i ? i.any : i.all, u = (f) => o(c === "any" ? { any: f } : { all: f });
  return /* @__PURE__ */ e.jsxs("div", { className: `cf:flex cf:flex-col cf:gap-2 ${r ? "cf:rounded-md cf:border-l-2 cf:pl-3" : ""}`, children: [
    d.length > 1 && /* @__PURE__ */ e.jsxs(l.Select, { value: c, onValueChange: (f) => o(f === "any" ? { any: d } : { all: d }), children: [
      /* @__PURE__ */ e.jsx(l.SelectTrigger, { className: "cf:w-48", "aria-label": n("Match"), children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
      /* @__PURE__ */ e.jsxs(l.SelectContent, { children: [
        /* @__PURE__ */ e.jsx(l.SelectItem, { value: "all", children: n("All of these are true") }),
        /* @__PURE__ */ e.jsx(l.SelectItem, { value: "any", children: n("Any of these is true") })
      ] })
    ] }),
    d.map((f, g) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-start cf:gap-2", children: [
      /* @__PURE__ */ e.jsx("div", { className: "cf:min-w-0 cf:flex-1", children: ge(f) ? /* @__PURE__ */ e.jsx(na, { schema: t, value: f, onChange: (m) => u(d.map((h, b) => b === g ? m : h)) }) : /* @__PURE__ */ e.jsx(re, { schema: t, value: f, near: a, depth: r + 1, onChange: (m) => u(d.map((h, b) => b === g ? m : h)) }) }),
      /* @__PURE__ */ e.jsx(l.Button, { variant: "ghost", size: "icon", className: "cf:size-8 cf:shrink-0", "aria-label": n("Remove condition"), onClick: () => u(d.filter((m, h) => h !== g)), children: /* @__PURE__ */ e.jsx(O, {}) })
    ] }, g)),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-2", children: [
      /* @__PURE__ */ e.jsxs(l.Button, { variant: "ghost", size: "sm", onClick: () => u([...d, K(t, a)]), children: [
        /* @__PURE__ */ e.jsx(q, {}),
        " ",
        n("Condition")
      ] }),
      r < 2 && /* @__PURE__ */ e.jsxs(l.Button, { variant: "ghost", size: "sm", onClick: () => u([...d, { any: [K(t, a)] }]), children: [
        /* @__PURE__ */ e.jsx(q, {}),
        " ",
        n("Group")
      ] })
    ] }),
    !d.length && /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("No conditions: the rule always applies.") })
  ] });
}
function na({ schema: t, value: s, onChange: o }) {
  const a = s.source ?? "answer", r = a === "answer" ? t.steps.find((c) => c.key === s.field) : void 0, i = r?.options?.length ? r.options : null;
  return (
    // Sized by the inspector it stands in, not by the window: four columns only when there is room for them.
    /* @__PURE__ */ e.jsx("div", { className: "cf:@container", children: /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-2 cf:@sm:grid-cols-2 cf:@2xl:grid-cols-[8rem_minmax(0,1fr)_10rem_minmax(0,1fr)]", children: [
      /* @__PURE__ */ e.jsxs(l.Select, { value: a, onValueChange: (c) => {
        const d = c, u = d === "answer" ? me(t)[0]?.key : d === "variable" ? t.variables?.[0]?.key : "";
        o({ ...s, source: d, field: u ?? "", value: "" });
      }, children: [
        /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": n("Compare"), children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
        /* @__PURE__ */ e.jsx(l.SelectContent, { children: ["answer", "variable", "hidden", "url"].map((c) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: c, children: on(c) }, c)) })
      ] }),
      a === "answer" || a === "variable" ? /* @__PURE__ */ e.jsxs(l.Select, { value: s.field, onValueChange: (c) => o({ ...s, field: c, value: W(s.op) || ke(s.op) ? [] : a === "answer" ? K(t, c).value : "" }), children: [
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
        o({ ...s, op: d, value: nt(d) ? void 0 : W(d) || ke(d) ? [] : at(r) ? !0 : "" });
      }, children: [
        /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": n("Operator"), children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
        /* @__PURE__ */ e.jsx(l.SelectContent, { children: Qn.map((c) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: c, children: tt(c) }, c)) })
      ] }),
      !nt(s.op) && (ke(s.op) ? /* @__PURE__ */ e.jsx("div", { className: "cf:grid cf:grid-cols-2 cf:gap-2", children: [0, 1].map((c) => /* @__PURE__ */ e.jsx(
        l.Input,
        {
          "aria-label": c ? n("To") : n("From"),
          value: String((Array.isArray(s.value) ? s.value : [])[c] ?? ""),
          onChange: (d) => {
            const u = [...Array.isArray(s.value) ? s.value : [], "", ""].slice(0, 2);
            u[c] = st(d.target.value), o({ ...s, value: u });
          }
        },
        c
      )) }) : i && !W(s.op) ? /* @__PURE__ */ e.jsxs(l.Select, { value: String(s.value ?? ""), onValueChange: (c) => o({ ...s, value: c }), children: [
        /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": n("Value"), children: /* @__PURE__ */ e.jsx(l.SelectValue, { placeholder: n("Choose…") }) }),
        /* @__PURE__ */ e.jsx(l.SelectContent, { children: i.map((c) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: c.value, children: c.label }, c.id)) })
      ] }) : at(r) && !W(s.op) ? /* @__PURE__ */ e.jsxs(l.Select, { value: typeof s.value == "boolean" ? String(s.value) : "", onValueChange: (c) => o({ ...s, value: c === "true" }), children: [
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
            value: W(s.op) ? c.target.value.split(",").map((d) => d.trim()).filter(Boolean) : st(c.target.value)
          })
        }
      ))
    ] }) })
  );
}
function st(t) {
  return t.trim() !== "" && Number.isFinite(Number(t)) && !/^0\d/.test(t.trim()) ? Number(t) : t;
}
function aa({ schema: t, value: s, actions: o, after: a, onChange: r }) {
  const i = (c) => {
    c === "set_variable" ? r({ action: c, key: t.variables?.[0]?.key ?? "", operation: "set", value: "" }) : c !== "end" && "to" in s && s.action !== "end" ? r({ action: c, to: s.to }) : r(Xt(t, c, a));
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-2 cf:sm:grid-cols-[10rem_minmax(0,1fr)]", children: [
    /* @__PURE__ */ e.jsxs(l.Select, { value: s.action, onValueChange: (c) => i(c), children: [
      /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": n("Action"), children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
      /* @__PURE__ */ e.jsx(l.SelectContent, { children: o.map((c) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: c, children: ue(c) }, c)) })
    ] }),
    s.action === "set_variable" ? /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-3 cf:gap-2", children: [
      /* @__PURE__ */ e.jsxs(l.Select, { value: s.key, onValueChange: (c) => r({ ...s, key: c }), children: [
        /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": n("Variable"), children: /* @__PURE__ */ e.jsx(l.SelectValue, { placeholder: n("Variable") }) }),
        /* @__PURE__ */ e.jsx(l.SelectContent, { children: (t.variables ?? []).map((c) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: c.key, children: c.key }, c.key)) })
      ] }),
      /* @__PURE__ */ e.jsxs(l.Select, { value: s.operation, onValueChange: (c) => r({ ...s, operation: c }), children: [
        /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": n("Operation"), children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
        /* @__PURE__ */ e.jsxs(l.SelectContent, { children: [
          /* @__PURE__ */ e.jsx(l.SelectItem, { value: "set", children: n("to") }),
          /* @__PURE__ */ e.jsx(l.SelectItem, { value: "add", children: n("plus") }),
          /* @__PURE__ */ e.jsx(l.SelectItem, { value: "subtract", children: n("minus") })
        ] })
      ] }),
      /* @__PURE__ */ e.jsx(l.Input, { "aria-label": n("Value"), value: String(s.value ?? ""), onChange: (c) => r({ ...s, value: st(c.target.value) }) })
    ] }) : /* @__PURE__ */ e.jsxs(l.Select, { value: s.to, onValueChange: (c) => r({ ...s, to: c }), children: [
      /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": n("Target"), children: /* @__PURE__ */ e.jsx(l.SelectValue, { placeholder: n("Choose…") }) }),
      /* @__PURE__ */ e.jsx(l.SelectContent, { children: s.action === "end" ? t.endings.map((c, d) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: c.id, children: H(c, d) }, c.id)) : t.steps.map((c) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: c.id, children: c.label || c.key }, c.id)) })
    ] })
  ] });
}
function ot(t) {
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
function sa(t) {
  const s = [
    { label: n("Basic"), types: ["statement", "short_text", "long_text", "email", "phone", "number", "date"] },
    { label: n("Choices"), types: ["single_choice", "multi_choice", "yes_no", "consent"] },
    { label: n("Ratings"), types: ["rating", "scale", "nps", "slider"] },
    { label: n("Advanced"), types: ["address", "media", "file_upload", "calculated", "hidden", "summary"] }
  ], o = new Set(s.flatMap((a) => a.types));
  return [
    ...s.map((a) => ({ ...a, types: a.types.filter((r) => t.includes(r)) })),
    { label: n("Other"), types: t.filter((a) => !o.has(a)) }
  ].filter((a) => a.types.length > 0);
}
function dn(t) {
  return !["statement", "summary", "media", "hidden", "calculated"].includes(t);
}
const oe = ["short_text", "long_text", "email", "phone"];
function ia() {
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
function Ce(t, s) {
  return ia().filter((o) => o.section === s && (o.types === "all" || (o.types === "input" ? dn(t) : o.types.includes(t))));
}
function ra(t, s) {
  return s.split(".").reduce((o, a) => o && typeof o == "object" ? o[a] : void 0, t);
}
function la(t, s, o) {
  const a = s.split("."), r = (i, c) => {
    const d = { ...i ?? {} }, u = a[c];
    if (c === a.length - 1)
      o === void 0 || o === "" ? delete d[u] : d[u] = o;
    else {
      const f = r(d[u], c + 1);
      f && Object.keys(f).length ? d[u] = f : delete d[u];
    }
    return d;
  };
  return r(t, 0);
}
const Q = "__inherit";
function fe({ target: t, setting: s, onChange: o }) {
  const a = M.useId(), r = ra(t, s.path), i = r ?? s.fallback, c = (h) => o(la(t, s.path, h)), d = s.help?.(), u = s.inherited?.(), f = u === void 0 ? "" : typeof u == "boolean" ? u ? n("On") : n("Off") : String(u), g = L(n("Site default (%s)"), f || n("empty"));
  if (s.kind === "toggle" && s.inherited)
    return /* @__PURE__ */ e.jsx(bt, { id: a, label: s.label, help: d, children: /* @__PURE__ */ e.jsxs(l.Select, { value: r === void 0 ? Q : r ? "on" : "off", onValueChange: (h) => c(h === Q ? void 0 : h === "on"), children: [
      /* @__PURE__ */ e.jsx(l.SelectTrigger, { id: a, children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
      /* @__PURE__ */ e.jsxs(l.SelectContent, { children: [
        /* @__PURE__ */ e.jsx(l.SelectItem, { value: Q, children: g }),
        /* @__PURE__ */ e.jsx(l.SelectItem, { value: "on", children: n("On") }),
        /* @__PURE__ */ e.jsx(l.SelectItem, { value: "off", children: n("Off") })
      ] })
    ] }) });
  if (s.kind === "toggle") {
    const h = s.invert ? i === !1 : !!i;
    return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-start cf:justify-between cf:gap-4", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1", children: [
        /* @__PURE__ */ e.jsx(l.Label, { htmlFor: a, children: s.label }),
        d && /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: d })
      ] }),
      /* @__PURE__ */ e.jsx(l.Switch, { id: a, checked: h, onCheckedChange: (b) => c(s.invert ? !b : b) })
    ] });
  }
  if (s.kind === "checklist") {
    const h = Array.isArray(i) ? i : [];
    return /* @__PURE__ */ e.jsxs("fieldset", { className: "cf:flex cf:flex-col cf:gap-2", children: [
      /* @__PURE__ */ e.jsx("legend", { className: "cf:mb-1 cf:text-sm cf:font-medium", children: s.label }),
      s.options?.().map((b) => /* @__PURE__ */ e.jsxs("label", { className: "cf:flex cf:items-center cf:gap-2 cf:text-sm", children: [
        /* @__PURE__ */ e.jsx(
          l.Checkbox,
          {
            checked: h.includes(b.value),
            onCheckedChange: (j) => c(j ? [...h.filter((v) => v !== b.value), b.value] : h.filter((v) => v !== b.value))
          }
        ),
        b.label
      ] }, b.value))
    ] });
  }
  const m = s.inherited ? g : s.fallback !== void 0 && typeof s.fallback != "object" ? String(s.fallback) : void 0;
  return /* @__PURE__ */ e.jsx(bt, { id: a, label: s.label, help: d, children: s.kind === "select" ? /* @__PURE__ */ e.jsxs(l.Select, { value: r === void 0 && s.inherited ? Q : String(i ?? ""), onValueChange: (h) => c(h === Q ? void 0 : h), children: [
    /* @__PURE__ */ e.jsx(l.SelectTrigger, { id: a, children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
    /* @__PURE__ */ e.jsxs(l.SelectContent, { children: [
      s.inherited && /* @__PURE__ */ e.jsx(l.SelectItem, { value: Q, children: g }),
      s.options?.().map((h) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: h.value, children: h.label }, h.value))
    ] })
  ] }) : s.kind === "textarea" ? /* @__PURE__ */ e.jsx(l.Textarea, { id: a, rows: 3, value: String(r ?? ""), placeholder: m, onChange: (h) => c(h.target.value) }) : s.kind === "number" ? /* @__PURE__ */ e.jsx(oa, { id: a, value: typeof r == "number" ? r : void 0, placeholder: m, min: s.min, max: s.max, onChange: c }) : s.kind === "list" ? /* @__PURE__ */ e.jsx(
    l.Input,
    {
      id: a,
      value: Array.isArray(r) ? r.join(", ") : "",
      onChange: (h) => c(h.target.value.split(",").map((b) => b.trim()).filter(Boolean))
    }
  ) : s.kind === "color" ? /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-2", children: [
    /* @__PURE__ */ e.jsx(
      "input",
      {
        type: "color",
        "aria-label": L(n("%s colour picker"), s.label),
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
      type: s.kind === "date" ? "date" : "text",
      value: String(r ?? ""),
      placeholder: m,
      onChange: (h) => c(s.upper ? h.target.value.toUpperCase() : h.target.value)
    }
  ) });
}
function bt({ id: t, label: s, help: o, children: a }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(l.Label, { htmlFor: t, children: s }),
    a,
    o && /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: o })
  ] });
}
function oa({ id: t, value: s, placeholder: o, min: a, max: r, onChange: i }) {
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
      max: r,
      onChange: (u) => {
        d(u.target.value), u.target.value === "" ? i(void 0) : Number.isFinite(Number(u.target.value)) && i(Number(u.target.value));
      }
    }
  );
}
const ca = /^[a-z][a-z0-9_]{0,63}$/, Se = 200;
function da({ step: t, schema: s, reservedValues: o, onChange: a, onRenameKey: r, onRenameOption: i, actions: c }) {
  const d = dn(t.type), u = Ce(t.type, "validation");
  return /* @__PURE__ */ e.jsxs(l.Card, { className: "cf:gap-4", children: [
    /* @__PURE__ */ e.jsxs(l.CardHeader, { className: "cf:flex cf:flex-row cf:items-start cf:justify-between cf:gap-2", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:min-w-0", children: [
        /* @__PURE__ */ e.jsx(l.CardTitle, { className: "cf:truncate", children: t.label || t.key }),
        /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: ot(t.type) })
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
        /* @__PURE__ */ e.jsx(ua, { step: t, schema: s, onChange: a }),
        /* @__PURE__ */ e.jsx("h3", { className: "cf:mt-2 cf:text-sm cf:font-medium", children: n("After the answer") }),
        /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("Rules run after this question is answered, in order. A choice can also lead somewhere on its own (Content → option → More).") }),
        /* @__PURE__ */ e.jsx(ta, { schema: s, rules: t.logic ?? [], after: t.id, onChange: (f) => a({ ...t, logic: f }) })
      ] }),
      /* @__PURE__ */ e.jsxs(l.TabsContent, { value: "content", className: "cf:mt-4 cf:flex cf:flex-col cf:gap-4", children: [
        /* @__PURE__ */ e.jsx(fa, { step: t, onChange: a }),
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
        Ce(t.type, "content").map((f) => /* @__PURE__ */ e.jsx(fe, { target: t, setting: f, onChange: a }, f.path)),
        (t.type === "single_choice" || t.type === "multi_choice") && /* @__PURE__ */ e.jsx(ha, { step: t, schema: s, reservedValues: o, onChange: a, onRenameOption: i }),
        ["rating", "scale", "nps"].includes(t.type) && /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("Rating: 1–5, scale: 1–10, NPS: 0–10. Answers are stored as numbers.") })
      ] }),
      u.length > 0 && /* @__PURE__ */ e.jsx(l.TabsContent, { value: "validation", className: "cf:mt-4 cf:flex cf:flex-col cf:gap-4", children: u.map((f) => /* @__PURE__ */ e.jsx(fe, { target: t, setting: f, onChange: a }, `${f.path}-${f.label}`)) }),
      /* @__PURE__ */ e.jsxs(l.TabsContent, { value: "advanced", className: "cf:mt-4 cf:flex cf:flex-col cf:gap-4", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-label-${t.id}`, children: n("Label") }),
          /* @__PURE__ */ e.jsx(l.Input, { id: `cf-label-${t.id}`, value: t.label, onChange: (f) => a({ ...t, label: f.target.value }) }),
          /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("How the question is named in the inbox, exports and emails. Follows the first message until you change it.") })
        ] }),
        /* @__PURE__ */ e.jsx(
          lt,
          {
            label: n("Field key"),
            value: t.key,
            onCommit: r,
            validate: (f) => ca.test(f) ? s.steps.some((g) => g.id !== t.id && g.key === f) ? n("Another field already uses this key.") : "" : n("Start with a lowercase letter; use only lowercase letters, numbers and underscores (64 max)."),
            help: n("Applied when you leave the field. Rules, merge tags, formulas and notifications that use the old key are updated.")
          }
        ),
        Ce(t.type, "advanced").map((f) => /* @__PURE__ */ e.jsx(fe, { target: t, setting: f, onChange: a }, f.path))
      ] })
    ] }, t.id) })
  ] });
}
function ua({ step: t, schema: s, onChange: o }) {
  const a = s.steps.findIndex((u) => u.id === t.id), r = s.steps.filter((u, f) => f < a || yn(t.showIf, u.key)), i = { ...s, steps: r }, c = me(i).at(-1)?.id, d = (u) => o(jn(t, u));
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3 cf:rounded-md cf:border cf:p-3", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between cf:gap-3", children: [
      /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-show-if-${t.id}`, children: n("Show this question only if…") }),
      /* @__PURE__ */ e.jsx(
        l.Switch,
        {
          id: `cf-show-if-${t.id}`,
          checked: !!t.showIf,
          disabled: !t.showIf && !c,
          onCheckedChange: (u) => d(u ? { all: [K(i, c)] } : null)
        }
      )
    ] }),
    t.showIf ? /* @__PURE__ */ e.jsx(re, { schema: i, value: t.showIf, near: c, onChange: (u) => d(ge(u) || ("any" in u ? u.any : u.all).length ? u : null) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: c ? n("Off: every visitor who gets here is asked.") : n("Add a question before this one to use its answer here.") })
  ] });
}
function fa({ step: t, onChange: s }) {
  const o = (a) => s(wn(t, a));
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3", children: [
    t.messages.map((a, r) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
        /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-message-${t.id}-${r}`, children: t.messages.length > 1 ? L(n("Message %d"), r + 1) : n("Bot message") }),
        t.messages.length > 1 && /* @__PURE__ */ e.jsx(l.Button, { variant: "ghost", size: "sm", className: "cf:h-7 cf:text-destructive", onClick: () => o(t.messages.filter((i, c) => c !== r)), children: n("Remove") })
      ] }),
      /* @__PURE__ */ e.jsx(
        l.Textarea,
        {
          id: `cf-message-${t.id}-${r}`,
          rows: 2,
          value: a,
          onChange: (i) => o(t.messages.map((c, d) => d === r ? i.target.value : c))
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
function ha({ step: t, schema: s, reservedValues: o, onChange: a, onRenameOption: r }) {
  const i = t.options ?? [], [c, d] = M.useState(""), u = (h) => a({ ...t, options: h }), f = () => [...o, ...i.map((h) => h.value)], g = () => {
    const h = L(n("Option %d"), i.length + 1);
    u([...i, ht(gt(h, f()), h)]);
  }, m = () => {
    const h = f(), b = c.split(`
`).map((j) => j.trim()).filter(Boolean).slice(0, Se - i.length).map((j) => {
      const v = gt(j, h);
      return h.push(v), ht(v, j);
    });
    u([...i, ...b]), d("");
  };
  return /* @__PURE__ */ e.jsxs("fieldset", { className: "cf:flex cf:flex-col cf:gap-3", children: [
    /* @__PURE__ */ e.jsx("legend", { className: "cf:mb-1 cf:text-sm cf:font-medium", children: n("Options") }),
    /* @__PURE__ */ e.jsx(l.SortableList, { items: i, getId: (h) => h.id, getLabel: (h) => h.label, onReorder: (h) => u(h), children: (h, { handle: b }) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2 cf:rounded-md cf:border cf:p-3", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:gap-2", children: [
        /* @__PURE__ */ e.jsx(l.SortableHandle, { ...b, label: L(n("Move %s"), h.label) }),
        /* @__PURE__ */ e.jsx(
          l.Input,
          {
            "aria-label": n("Option label"),
            value: h.label,
            onChange: (j) => u(i.map((v) => v.id === h.id ? { ...v, label: j.target.value } : v))
          }
        ),
        /* @__PURE__ */ e.jsx(
          l.Button,
          {
            variant: "ghost",
            size: "icon",
            className: "cf:size-8 cf:shrink-0",
            "aria-label": L(n("Remove %s"), h.label),
            disabled: i.length <= 1,
            onClick: () => u(i.filter((j) => j.id !== h.id)),
            children: /* @__PURE__ */ e.jsx(O, {})
          }
        )
      ] }),
      /* @__PURE__ */ e.jsxs("details", { className: "cf:text-sm", children: [
        /* @__PURE__ */ e.jsx("summary", { className: "cf:cursor-pointer cf:text-muted-foreground", children: n("More") }),
        /* @__PURE__ */ e.jsxs("div", { className: "cf:mt-2 cf:flex cf:flex-col cf:gap-3", children: [
          /* @__PURE__ */ e.jsx(
            lt,
            {
              label: n("Stored value"),
              value: h.value,
              onCommit: (j) => r(h.id, j),
              validate: (j) => j.trim() ? j.length > 255 ? n("Use 255 characters or fewer.") : i.some((v) => v.id !== h.id && v.value === j) || o.includes(j) ? n("Another option already uses this value.") : "" : n("Enter a stored value."),
              help: n("What exports and rules see. Rules that compare against it are updated.")
            }
          ),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-2 cf:gap-2", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(l.Label, { children: n("Emoji") }),
              /* @__PURE__ */ e.jsx(l.Input, { value: h.emoji ?? "", onChange: (j) => u(i.map((v) => v.id === h.id ? { ...v, emoji: j.target.value } : v)) })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(l.Label, { children: n("Reaction text") }),
              /* @__PURE__ */ e.jsx(l.Input, { value: h.reaction ?? "", onChange: (j) => u(i.map((v) => v.id === h.id ? { ...v, reaction: j.target.value } : v)) })
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("label", { className: "cf:flex cf:items-center cf:gap-2", children: [
            /* @__PURE__ */ e.jsx(l.Checkbox, { checked: !!h.isExclusive, onCheckedChange: (j) => u(i.map((v) => v.id === h.id ? { ...v, isExclusive: j } : v)) }),
            n("Exclusive (none of the above)")
          ] }),
          /* @__PURE__ */ e.jsx(
            ga,
            {
              option: h,
              step: t,
              schema: s,
              onChange: (j) => u(i.map((v) => v.id === h.id ? { ...v, logic: j } : v))
            }
          ),
          t.type === "single_choice" && /* @__PURE__ */ e.jsxs("label", { className: "cf:flex cf:items-center cf:gap-2", children: [
            /* @__PURE__ */ e.jsx(l.Checkbox, { checked: !!h.isOther, onCheckedChange: (j) => u(i.map((v) => v.id === h.id ? { ...v, isOther: j } : v)) }),
            n("“Other”: lets the visitor type an answer")
          ] })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ e.jsxs(l.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: i.length >= Se, onClick: g, children: [
      /* @__PURE__ */ e.jsx(q, {}),
      " ",
      n("Add option")
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-bulk-${t.id}`, children: n("Add several (one per line)") }),
      /* @__PURE__ */ e.jsx(l.Textarea, { id: `cf-bulk-${t.id}`, rows: 3, value: c, onChange: (h) => d(h.target.value) }),
      /* @__PURE__ */ e.jsx(l.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: !c.trim() || i.length >= Se, onClick: m, children: n("Add these options") })
    ] })
  ] });
}
function ga({ option: t, step: s, schema: o, onChange: a }) {
  const r = t.logic ?? [], i = r.length === 1 ? r[0] : null, c = i && "all" in i.if && i.if.all.length === 0 && i.then.action === "jump" ? i.then.to : "";
  if (r.length && !c)
    return /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: L(n("This choice has %d rules of its own."), r.length) });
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
function ma(t) {
  return t.runtimeUrl || `${t.pluginUrl}build/runtime/runtime.js`;
}
function pa(t, s) {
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
function ba(t) {
  typeof t == "function" ? t() : t?.unmount ? t.unmount() : t?.destroy?.();
}
function xt({ form: t, config: s, height: o = 560 }) {
  const a = M.useRef(null), [r, i] = M.useState(""), [c, d] = M.useState(0), { flowPositions: u, ...f } = t.schema, g = JSON.stringify({ title: t.title, schema: f, settings: t.settings });
  return M.useEffect(() => {
    let m, h = !0;
    const b = window.setTimeout(async () => {
      try {
        const j = await import(
          /* @vite-ignore */
          ma(s)
        );
        if (!h || !a.current) return;
        a.current.replaceChildren(), m = j.mountRuntime(a.current, {
          form: pa(t, s),
          preview: !0,
          locale: s.locale,
          context: { now: (/* @__PURE__ */ new Date()).toISOString(), ...t.settings.completion?.defaultEndingId ? { defaultEndingId: t.settings.completion.defaultEndingId } : {} }
        }), i("");
      } catch (j) {
        h && i(te(j));
      }
    }, 500);
    return () => {
      h = !1, window.clearTimeout(b), ba(m);
    };
  }, [g, c, s]), /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("Preview: answers are not sent or saved.") }),
      /* @__PURE__ */ e.jsxs(l.Button, { variant: "ghost", size: "sm", onClick: () => d((m) => m + 1), children: [
        /* @__PURE__ */ e.jsx(An, {}),
        " ",
        n("Start over")
      ] })
    ] }),
    r && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", role: "alert", children: r }),
    /* @__PURE__ */ e.jsx("div", { ref: a, "data-testid": "chat-preview", className: "cf:overflow-auto cf:rounded-lg cf:border cf:bg-background", style: { height: o } })
  ] });
}
function xa({ form: t, onChange: s, onOpenStep: o }) {
  const { schema: a } = t, r = M.useMemo(() => ln(a), [a]), i = (g) => s({ ...t, schema: { ...a, ...g } }), c = a.variables ?? [], d = a.outcomes ?? [], u = (g) => `${n("if")} ${pe(g.if, a)}: ${Zn(g.then, a)}`, f = a.steps.flatMap((g) => [
    ...g.showIf ? [{ step: g, option: "", text: L(n("only if %s"), pe(g.showIf, a)) }] : [],
    ...(g.logic ?? []).map((m) => ({ step: g, option: "", text: u(m) })),
    ...(g.options ?? []).flatMap((m) => (m.logic ?? []).map((h) => ({ step: g, option: m.label, text: u(h) })))
  ]);
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    r.length > 0 && /* @__PURE__ */ e.jsxs(l.Card, { className: "cf:border-amber-500/50", children: [
      /* @__PURE__ */ e.jsx(l.CardHeader, { children: /* @__PURE__ */ e.jsx(l.CardTitle, { children: L(n("%d problems to check"), r.length) }) }),
      /* @__PURE__ */ e.jsx(l.CardContent, { children: /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-1 cf:text-sm", children: r.slice(0, 20).map((g, m) => {
        const h = /^\/steps\/(\d+)/.exec(g.path ?? ""), b = h ? a.steps[Number(h[1])] : void 0;
        return /* @__PURE__ */ e.jsxs("li", { children: [
          b ? /* @__PURE__ */ e.jsx("button", { type: "button", className: "cf:underline cf:underline-offset-4", onClick: () => o(b.id), children: b.label || b.key }) : null,
          b ? ": " : "",
          g.message
        ] }, m);
      }) }) })
    ] }),
    /* @__PURE__ */ e.jsxs(l.Card, { children: [
      /* @__PURE__ */ e.jsxs(l.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(l.CardTitle, { children: n("Rules") }),
        /* @__PURE__ */ e.jsx(l.CardDescription, { children: n("When a question is asked, and what happens after its answer. Edit them on the question, under Rules.") })
      ] }),
      /* @__PURE__ */ e.jsx(l.CardContent, { children: f.length ? /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-2 cf:text-sm", children: f.map(({ step: g, option: m, text: h }, b) => /* @__PURE__ */ e.jsxs("li", { className: "cf:flex cf:flex-wrap cf:items-baseline cf:gap-x-2", children: [
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "cf:font-medium cf:underline-offset-4 cf:hover:underline", onClick: () => o(g.id), children: g.label || g.key }),
        m && /* @__PURE__ */ e.jsx(l.Badge, { variant: "outline", children: m }),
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
            lt,
            {
              label: n("Key"),
              value: g.key,
              validate: (m) => /^[a-z][a-z0-9_]{0,63}$/.test(m) ? c.some((h) => h !== g && h.key === m) ? n("Already used.") : "" : n("Lowercase letters, numbers and underscores."),
              onCommit: (m) => s(kn(t, g.key, m))
            }
          ),
          /* @__PURE__ */ e.jsxs(l.Select, { value: g.type, onValueChange: (m) => i({ variables: c.map((h) => h === g ? { ...h, type: m, default: m === "number" ? 0 : m === "boolean" ? !1 : "" } : h) }), children: [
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
              onChange: (m) => i({
                variables: c.map((h) => h === g ? {
                  ...h,
                  default: g.type === "number" ? Number(m.target.value) || 0 : g.type === "boolean" ? m.target.value === "true" : m.target.value
                } : h)
              })
            }
          ),
          /* @__PURE__ */ e.jsx(l.Button, { variant: "ghost", size: "icon", "aria-label": L(n("Remove %s"), g.key), onClick: () => s(Cn(t, g.key)), children: /* @__PURE__ */ e.jsx(O, {}) })
        ] }, g.key)),
        /* @__PURE__ */ e.jsxs(l.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: c.length >= 50, onClick: () => {
          let g = c.length + 1;
          for (; c.some((m) => m.key === `score_${g}`); ) g++;
          i({ variables: [...c, { key: c.length ? `score_${g}` : "score", type: "number", default: 0 }] });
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
        d.map((g, m) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2 cf:rounded-md cf:border cf:p-3", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between cf:gap-2", children: [
            /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("End with") }),
            /* @__PURE__ */ e.jsxs(l.Select, { value: g.endingId, onValueChange: (h) => i({ outcomes: d.map((b, j) => j === m ? { ...b, endingId: h } : b) }), children: [
              /* @__PURE__ */ e.jsx(l.SelectTrigger, { className: "cf:max-w-xs", "aria-label": n("Ending"), children: /* @__PURE__ */ e.jsx(l.SelectValue, {}) }),
              /* @__PURE__ */ e.jsx(l.SelectContent, { children: a.endings.map((h, b) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: h.id, children: H(h, b) }, h.id)) })
            ] }),
            /* @__PURE__ */ e.jsx(l.Button, { variant: "ghost", size: "icon", "aria-label": n("Remove outcome"), onClick: () => i({ outcomes: d.filter((h, b) => b !== m) }), children: /* @__PURE__ */ e.jsx(O, {}) })
          ] }),
          /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("when") }),
          /* @__PURE__ */ e.jsx(re, { schema: a, value: g.if, onChange: (h) => i({ outcomes: d.map((b, j) => j === m ? { ...b, if: h } : b) }) })
        ] }, m)),
        /* @__PURE__ */ e.jsxs(l.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: d.length >= 50, onClick: () => i({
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
const va = 20, Ne = (t) => t.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 15);
function ya({ api: t, form: s, onChange: o, save: a }) {
  const r = s.settings.notifications ?? {}, i = (v) => o({ ...s, settings: { ...s.settings, notifications: v } }), c = (v, P) => i({ ...r, [v]: P }), d = s.schema.steps.filter((v) => v.type === "email"), [u, f] = M.useState(null), [g, m] = M.useState(null), h = (v) => c(v, [...r[v] ?? [], v === "admin" ? { id: Qe("mail"), enabled: !0, to: [], subject: n("New submission"), body: "{{all_answers}}" } : { id: Qe("reply"), enabled: !0, emailField: d[0]?.key, subject: n("Thank you for your submission"), body: "{{all_answers}}" }]), b = async (v) => {
    try {
      const P = await a();
      f(await t.request("admin/notifications/preview", "POST", { formId: P.id, notificationId: v.id, answers: {} }));
    } catch (P) {
      l.toast.error(te(P));
    }
  }, j = (v, P, p) => {
    const C = r[v] ?? [], y = (x) => c(v, C.map((E) => E.id === x.id ? x : E));
    return /* @__PURE__ */ e.jsxs(l.Card, { children: [
      /* @__PURE__ */ e.jsxs(l.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(l.CardTitle, { children: P }),
        /* @__PURE__ */ e.jsx(l.CardDescription, { children: p })
      ] }),
      /* @__PURE__ */ e.jsxs(l.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
        C.map((x, E) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3 cf:rounded-md cf:border cf:p-4", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between cf:gap-2", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:gap-2", children: [
              /* @__PURE__ */ e.jsx(l.Switch, { checked: x.enabled, "aria-label": n("Enabled"), onCheckedChange: (k) => y({ ...x, enabled: k }) }),
              /* @__PURE__ */ e.jsx("span", { className: "cf:font-medium", children: x.subject || L(n("Email %d"), E + 1) })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-1", children: [
              /* @__PURE__ */ e.jsxs(l.Button, { variant: "ghost", size: "sm", onClick: () => {
                b(x);
              }, children: [
                /* @__PURE__ */ e.jsx(Ln, {}),
                " ",
                n("Preview")
              ] }),
              /* @__PURE__ */ e.jsxs(l.Button, { variant: "ghost", size: "sm", onClick: () => m(x), children: [
                /* @__PURE__ */ e.jsx($n, {}),
                " ",
                n("Send a test")
              ] }),
              /* @__PURE__ */ e.jsx(l.Button, { variant: "ghost", size: "icon", className: "cf:size-8", "aria-label": n("Remove email"), onClick: () => c(v, C.filter((k) => k.id !== x.id)), children: /* @__PURE__ */ e.jsx(O, {}) })
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-3 cf:sm:grid-cols-3", children: [
            v === "admin" ? /* @__PURE__ */ e.jsx(z, { label: n("To"), value: (x.to ?? []).join(", "), placeholder: "team@example.com", onChange: (k) => y({ ...x, to: Ne(k) }) }) : /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(l.Label, { children: n("Send to the address in") }),
              /* @__PURE__ */ e.jsxs(l.Select, { value: x.emailField ?? "", onValueChange: (k) => y({ ...x, emailField: k }), children: [
                /* @__PURE__ */ e.jsx(l.SelectTrigger, { "aria-label": n("Email question"), children: /* @__PURE__ */ e.jsx(l.SelectValue, { placeholder: n("Choose an email question") }) }),
                /* @__PURE__ */ e.jsx(l.SelectContent, { children: d.map((k) => /* @__PURE__ */ e.jsx(l.SelectItem, { value: k.key, children: k.label || k.key }, k.id)) })
              ] })
            ] }),
            /* @__PURE__ */ e.jsx(z, { label: n("Cc"), value: (x.cc ?? []).join(", "), onChange: (k) => y({ ...x, cc: Ne(k) }) }),
            /* @__PURE__ */ e.jsx(z, { label: n("Bcc"), value: (x.bcc ?? []).join(", "), onChange: (k) => y({ ...x, bcc: Ne(k) }) })
          ] }),
          /* @__PURE__ */ e.jsx(z, { label: n("Subject"), value: x.subject, onChange: (k) => y({ ...x, subject: k }) }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
            /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-body-${x.id}`, children: n("Message") }),
            /* @__PURE__ */ e.jsx(l.Textarea, { id: `cf-body-${x.id}`, rows: 6, value: x.body, onChange: (k) => y({ ...x, body: k.target.value }) }),
            /* @__PURE__ */ e.jsxs("p", { className: "cf:text-xs cf:text-muted-foreground", children: [
              n("Merge tags: {{all_answers}}, {{field_key}}, {{form_title}}, {{submission_id}}, {{site_name}}, {{date}}"),
              v === "admin" ? ", {{admin_link}}, {{meta_table}}" : ""
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-3 cf:sm:grid-cols-3", children: [
            /* @__PURE__ */ e.jsx(z, { label: n("Reply-to"), value: x.replyTo ?? "", onChange: (k) => y({ ...x, replyTo: k }) }),
            /* @__PURE__ */ e.jsx(z, { label: n("From name"), value: x.fromName ?? "", placeholder: n("Site default"), onChange: (k) => y({ ...x, fromName: k }) }),
            /* @__PURE__ */ e.jsx(
              z,
              {
                label: n("Delay (seconds)"),
                value: x.delaySeconds ? String(x.delaySeconds) : "",
                placeholder: "0",
                onChange: (k) => y({ ...x, delaySeconds: Math.max(0, Math.min(86400, Number(k) || 0)) })
              }
            )
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
            /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-conditions-${x.id}`, children: n("Only when the answers match") }),
            /* @__PURE__ */ e.jsx(
              l.Switch,
              {
                id: `cf-conditions-${x.id}`,
                checked: !!x.conditions,
                onCheckedChange: (k) => y(k ? { ...x, conditions: { all: [K(s.schema)] } } : (({ conditions: S, ...N }) => N)(x))
              }
            )
          ] }),
          x.conditions && /* @__PURE__ */ e.jsx(re, { schema: s.schema, value: x.conditions, onChange: (k) => y({ ...x, conditions: k }) })
        ] }, x.id)),
        /* @__PURE__ */ e.jsxs(l.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: C.length >= va, onClick: () => h(v), children: [
          /* @__PURE__ */ e.jsx(q, {}),
          " ",
          v === "admin" ? n("Add admin email") : n("Add autoresponder")
        ] })
      ] })
    ] });
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    j("admin", n("Admin notifications"), n("Sent to you or your team when someone submits.")),
    /* @__PURE__ */ e.jsx(l.Card, { children: /* @__PURE__ */ e.jsxs(l.CardContent, { className: "cf:flex cf:items-center cf:justify-between cf:gap-4 cf:pt-6", children: [
      /* @__PURE__ */ e.jsx(l.Label, { htmlFor: "cf-notify-abandoned", children: n("Also notify when a visitor leaves contact details but does not finish") }),
      /* @__PURE__ */ e.jsx(l.Switch, { id: "cf-notify-abandoned", checked: !!r.notifyAbandoned, onCheckedChange: (v) => i({ ...r, notifyAbandoned: v }) })
    ] }) }),
    j("autoresponders", n("Autoresponders"), n("Sent to the visitor, at the email address they typed.")),
    /* @__PURE__ */ e.jsx(l.Card, { children: /* @__PURE__ */ e.jsxs(l.CardContent, { className: "cf:flex cf:items-center cf:justify-between cf:gap-4 cf:pt-6", children: [
      /* @__PURE__ */ e.jsx(l.Label, { htmlFor: "cf-first-match", children: n("Send only the first autoresponder that matches") }),
      /* @__PURE__ */ e.jsx(l.Switch, { id: "cf-first-match", checked: !!r.firstMatchOnly, onCheckedChange: (v) => i({ ...r, firstMatchOnly: v }) })
    ] }) }),
    /* @__PURE__ */ e.jsx(l.Dialog, { open: u !== null, onOpenChange: (v) => !v && f(null), children: /* @__PURE__ */ e.jsxs(l.DialogContent, { className: "cf:max-w-3xl", children: [
      /* @__PURE__ */ e.jsxs(l.DialogHeader, { children: [
        /* @__PURE__ */ e.jsx(l.DialogTitle, { children: u?.subject }),
        /* @__PURE__ */ e.jsx(l.DialogDescription, { children: n("With sample answers. Links and buttons are not clickable here.") })
      ] }),
      /* @__PURE__ */ e.jsx("iframe", { title: n("Email preview"), sandbox: "", srcDoc: u?.html ?? "", className: "cf:h-[60vh] cf:w-full cf:rounded-md cf:border cf:bg-white" }),
      /* @__PURE__ */ e.jsx(l.DialogFooter, { children: /* @__PURE__ */ e.jsx(l.Button, { variant: "outline", onClick: () => f(null), children: n("Close") }) })
    ] }) }),
    /* @__PURE__ */ e.jsx(ja, { api: t, form: s, notification: g, onClose: () => m(null) })
  ] });
}
function z({ label: t, value: s, placeholder: o, onChange: a }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(l.Label, { children: t }),
    /* @__PURE__ */ e.jsx(l.Input, { "aria-label": t, value: s, placeholder: o, onChange: (r) => a(r.target.value) })
  ] });
}
function ja({ api: t, form: s, notification: o, onClose: a }) {
  const [r, i] = M.useState(""), [c, d] = M.useState(!1), [u, f] = M.useState("");
  M.useEffect(() => f(""), [o]);
  const g = async () => {
    d(!0), f("");
    try {
      await t.request("admin/notifications/test", "POST", { formId: s.id, notificationId: o.id, to: r }), l.toast.success(L(n("Test email sent to %s."), r)), a();
    } catch (m) {
      f(te(m));
    } finally {
      d(!1);
    }
  };
  return /* @__PURE__ */ e.jsx(l.Dialog, { open: o !== null, onOpenChange: (m) => !m && a(), children: /* @__PURE__ */ e.jsxs(l.DialogContent, { children: [
    /* @__PURE__ */ e.jsxs(l.DialogHeader, { children: [
      /* @__PURE__ */ e.jsx(l.DialogTitle, { children: n("Send a test email") }),
      /* @__PURE__ */ e.jsx(l.DialogDescription, { children: n("Uses the published version of this email, with sample answers. Publish first to test your latest changes.") })
    ] }),
    /* @__PURE__ */ e.jsx(l.Input, { type: "email", "aria-label": n("Send the test to"), placeholder: "you@example.com", value: r, onChange: (m) => i(m.target.value) }),
    u && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", role: "alert", children: u }),
    /* @__PURE__ */ e.jsxs(l.DialogFooter, { children: [
      /* @__PURE__ */ e.jsx(l.Button, { variant: "outline", onClick: a, children: n("Cancel") }),
      /* @__PURE__ */ e.jsx(l.Button, { disabled: c || !r.includes("@") || s.version < 1, onClick: () => {
        g();
      }, children: n("Send test") })
    ] })
  ] }) });
}
const wa = {
  primary: "#3390ec",
  headerBackground: "#ffffff",
  headerText: "#000000",
  chatBackground: "#dbe6ee",
  botBubbleBackground: "#ffffff",
  textColor: "#000000",
  userBubbleBackground: "#e1fec6",
  userTextColor: "#000000"
}, vt = () => [
  { id: "sky", label: n("Sky"), theme: "light", wallpaper: "doodle", colors: { ...wa, primary: "#2271b1" } },
  { id: "meadow", label: n("Meadow"), theme: "light", wallpaper: "doodle", colors: { primary: "#008069", headerBackground: "#008069", headerText: "#ffffff", chatBackground: "#efe7de", botBubbleBackground: "#ffffff", textColor: "#111b21", userBubbleBackground: "#d9fdd3", userTextColor: "#111b21" } },
  { id: "lavender", label: n("Lavender"), theme: "light", wallpaper: "gradient", colors: { primary: "#6a46ff", headerBackground: "#ffffff", headerText: "#1e1b3a", chatBackground: "#ece8ff", botBubbleBackground: "#ffffff", textColor: "#1e1b3a", userBubbleBackground: "#6a46ff", userTextColor: "#ffffff" } },
  { id: "sunset", label: n("Sunset"), theme: "light", wallpaper: "dots", colors: { primary: "#c2410c", headerBackground: "#fff4ec", headerText: "#3a1d0e", chatBackground: "#fde6d5", botBubbleBackground: "#ffffff", textColor: "#3a1d0e", userBubbleBackground: "#c2410c", userTextColor: "#ffffff" } },
  { id: "graphite", label: n("Graphite"), theme: "light", wallpaper: "none", colors: { primary: "#18181b", headerBackground: "#ffffff", headerText: "#18181b", chatBackground: "#f4f4f5", botBubbleBackground: "#ffffff", textColor: "#18181b", userBubbleBackground: "#18181b", userTextColor: "#ffffff" } },
  { id: "night", label: n("Night"), theme: "dark", wallpaper: "doodle", colors: { primary: "#5eb5f7", headerBackground: "#17212b", headerText: "#f5f5f5", chatBackground: "#0e1621", botBubbleBackground: "#182533", textColor: "#f5f5f5", userBubbleBackground: "#2b5278", userTextColor: "#ffffff" } }
];
function ka(t, s) {
  return { ...t, ...s.colors, style: "messaging", theme: s.theme, wallpaper: s.wallpaper };
}
function Ca({ form: t, onChange: s }) {
  const o = t.settings.appearance ?? {}, a = vt().find((r) => o.style === "messaging" && Object.entries(r.colors).every(([i, c]) => o[i] === c));
  return /* @__PURE__ */ e.jsxs(l.Card, { children: [
    /* @__PURE__ */ e.jsxs(l.CardHeader, { children: [
      /* @__PURE__ */ e.jsx(l.CardTitle, { children: n("Palettes") }),
      /* @__PURE__ */ e.jsx(l.CardDescription, { children: n("A ready-made Messaging look. You can still change any colour below.") })
    ] }),
    /* @__PURE__ */ e.jsx(l.CardContent, { className: "cf:grid cf:grid-cols-2 cf:gap-3 cf:sm:grid-cols-3", children: vt().map((r) => /* @__PURE__ */ e.jsxs(
      "button",
      {
        type: "button",
        "aria-pressed": a?.id === r.id,
        onClick: () => s({ ...t, settings: { ...t.settings, appearance: ka(o, r) } }),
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
            a?.id === r.id && /* @__PURE__ */ e.jsx(Mn, { className: "cf:size-4", "aria-hidden": "true" })
          ] })
        ]
      },
      r.id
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
function Sa(t, s, o) {
  const a = (() => {
    try {
      return new Intl.DisplayNames([s.replace("_", "-"), "en"], { type: "language" });
    } catch {
      return null;
    }
  })(), r = { en: "English", id: "Bahasa Indonesia" }, i = (d) => {
    try {
      return a?.of(d.replace("_", "-")) ?? d;
    } catch {
      return d;
    }
  }, c = (d) => r[d] ?? (i(d) === d ? d : `${i(d)} (${d})`);
  return [{ value: "site", label: o }, ...(t?.length ? t : ["en", "id"]).map((d) => ({ value: d, label: c(d) }))];
}
const Z = (t) => typeof t == "boolean" ? t : void 0;
function Na(t = {}, s, o = "en") {
  const a = n("Look"), r = n("Colours"), i = n("Text"), c = n("Bot"), d = n("Extras"), u = n("Where it shows"), f = n("Sessions and resume"), g = n("Limits"), m = n("Privacy and retention"), h = n("Spam protection"), b = (P, p) => ({ path: `settings.appearance.${P}`, label: p, kind: "color", group: "design", heading: r }), j = t.privacy ?? {}, v = t.spam ?? {};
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
      heading: i,
      fallback: "system",
      options: () => [{ value: "system", label: n("Device default (no external requests)") }, { value: "Inter", label: "Inter" }, { value: "Roboto", label: "Roboto" }, { value: "Open Sans", label: "Open Sans" }],
      help: () => n("Inter, Roboto and Open Sans load from Google Fonts in the visitor’s browser.")
    },
    { path: "settings.appearance.inheritFont", label: n("Use the page’s font instead"), kind: "toggle", group: "design", heading: i, fallback: !1 },
    { path: "settings.appearance.font", label: n("Custom font stack (CSS font-family)"), kind: "text", group: "design", heading: i },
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
      options: () => Sa(s, o, n("The site’s language"))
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
    { path: "settings.privacy.storeMeta", label: n("Store tracking details"), kind: "toggle", group: "privacy", heading: m, inherited: () => Z(j.storeMeta), help: () => n("Page, referrer, landing page, UTM, ad click IDs and the query string. Values that look like a password, code or token are left out.") },
    {
      path: "settings.privacy.ipMode",
      label: n("IP addresses"),
      kind: "select",
      group: "privacy",
      heading: m,
      inherited: () => j.ipMode,
      options: () => [{ value: "full", label: n("Store in full") }, { value: "anonymized", label: n("Store anonymized") }, { value: "none", label: n("Do not store") }]
    },
    { path: "settings.privacy.storeUserAgent", label: n("Store browser and device"), kind: "toggle", group: "privacy", heading: m, inherited: () => Z(j.storeUserAgent) },
    { path: "settings.privacy.respectDnt", label: n("Respect Do Not Track"), kind: "toggle", group: "privacy", heading: m, inherited: () => Z(j.respectDnt) },
    { path: "settings.privacy.retentionEnabled", label: n("Delete old submissions automatically"), kind: "toggle", group: "privacy", heading: m, inherited: () => Z(j.retentionEnabled) },
    { path: "settings.privacy.retentionDays", label: n("Keep submissions for (days)"), kind: "number", group: "privacy", heading: m, min: 1, max: 36500, inherited: () => j.retentionDays },
    { path: "settings.privacy.partialRetentionDays", label: n("Keep partial and abandoned ones for (days)"), kind: "number", group: "privacy", heading: m, min: 1, max: 36500, inherited: () => j.partialRetentionDays ?? void 0 },
    {
      path: "settings.spam.captcha",
      label: n("Cloudflare Turnstile"),
      kind: "select",
      group: "spam",
      heading: h,
      inherited: () => Z(v.captcha === "turnstile"),
      options: () => [{ value: "turnstile", label: n("On") }, { value: "none", label: n("Off") }],
      help: () => n("Checks on submit that the visitor is a person, usually without a puzzle. Needs the site’s keys in Settings → ChatFlow.")
    },
    { path: "settings.spam.honeypotEnabled", label: n("Hidden honeypot field"), kind: "toggle", group: "spam", heading: h, inherited: () => Z(v.honeypotEnabled) },
    { path: "settings.spam.minSeconds", label: n("Minimum seconds to answer"), kind: "number", group: "spam", heading: h, min: 0, max: 3600, inherited: () => v.minSeconds },
    { path: "settings.spam.rateLimit", label: n("Submissions per visitor IP per window"), kind: "number", group: "spam", heading: h, min: 1, max: 1e4, inherited: () => v.rateLimit },
    { path: "settings.spam.rateWindowSeconds", label: n("Rate window (seconds)"), kind: "number", group: "spam", heading: h, min: 1, max: 86400, inherited: () => v.rateWindowSeconds }
  ];
}
function Ta(t, s, o, a) {
  const r = /* @__PURE__ */ new Map();
  for (const { group: i, heading: c, ...d } of Na(s, o, a))
    i === t && r.set(c, [...r.get(c) ?? [], { ...d, section: "content", types: "all" }]);
  return [...r].map(([i, c]) => ({ heading: i, settings: c }));
}
function yt({ form: t, group: s, defaults: o, languages: a, locale: r, onChange: i }) {
  return /* @__PURE__ */ e.jsx("div", { className: "cf:flex cf:flex-col cf:gap-4", children: Ta(s, o, a, r).map(({ heading: c, settings: d }) => /* @__PURE__ */ e.jsxs(l.Card, { children: [
    /* @__PURE__ */ e.jsx(l.CardHeader, { children: /* @__PURE__ */ e.jsx(l.CardTitle, { children: c }) }),
    /* @__PURE__ */ e.jsx(l.CardContent, { className: "cf:grid cf:gap-4 cf:sm:grid-cols-2", children: d.map((u) => /* @__PURE__ */ e.jsx(fe, { target: t, setting: u, onChange: i }, u.path)) })
  ] }, c)) });
}
var ee = {}, Te, jt;
function Ea() {
  return jt || (jt = 1, Te = function() {
    return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
  }), Te;
}
var Ee = {}, V = {}, wt;
function Y() {
  if (wt) return V;
  wt = 1;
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
  return V.getSymbolSize = function(a) {
    if (!a) throw new Error('"version" cannot be null or undefined');
    if (a < 1 || a > 40) throw new Error('"version" should be in range from 1 to 40');
    return a * 4 + 17;
  }, V.getSymbolTotalCodewords = function(a) {
    return s[a];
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
var Be = {}, kt;
function ct() {
  return kt || (kt = 1, (function(t) {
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
    }, t.from = function(a, r) {
      if (t.isValid(a))
        return a;
      try {
        return s(a);
      } catch {
        return r;
      }
    };
  })(Be)), Be;
}
var Ie, Ct;
function Ba() {
  if (Ct) return Ie;
  Ct = 1;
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
  }, Ie = t, Ie;
}
var _e, St;
function Ia() {
  if (St) return _e;
  St = 1;
  function t(s) {
    if (!s || s < 1)
      throw new Error("BitMatrix size must be defined and greater than 0");
    this.size = s, this.data = new Uint8Array(s * s), this.reservedBit = new Uint8Array(s * s);
  }
  return t.prototype.set = function(s, o, a, r) {
    const i = s * this.size + o;
    this.data[i] = a, r && (this.reservedBit[i] = !0);
  }, t.prototype.get = function(s, o) {
    return this.data[s * this.size + o];
  }, t.prototype.xor = function(s, o, a) {
    this.data[s * this.size + o] ^= a;
  }, t.prototype.isReserved = function(s, o) {
    return this.reservedBit[s * this.size + o];
  }, _e = t, _e;
}
var Ae = {}, Nt;
function _a() {
  return Nt || (Nt = 1, (function(t) {
    const s = Y().getSymbolSize;
    t.getRowColCoords = function(a) {
      if (a === 1) return [];
      const r = Math.floor(a / 7) + 2, i = s(a), c = i === 145 ? 26 : Math.ceil((i - 13) / (2 * r - 2)) * 2, d = [i - 7];
      for (let u = 1; u < r - 1; u++)
        d[u] = d[u - 1] - c;
      return d.push(6), d.reverse();
    }, t.getPositions = function(a) {
      const r = [], i = t.getRowColCoords(a), c = i.length;
      for (let d = 0; d < c; d++)
        for (let u = 0; u < c; u++)
          d === 0 && u === 0 || // top-left
          d === 0 && u === c - 1 || // bottom-left
          d === c - 1 && u === 0 || r.push([i[d], i[u]]);
      return r;
    };
  })(Ae)), Ae;
}
var Me = {}, Tt;
function Aa() {
  if (Tt) return Me;
  Tt = 1;
  const t = Y().getSymbolSize, s = 7;
  return Me.getPositions = function(a) {
    const r = t(a);
    return [
      // top-left
      [0, 0],
      // top-right
      [r - s, 0],
      // bottom-left
      [0, r - s]
    ];
  }, Me;
}
var Pe = {}, Et;
function Ma() {
  return Et || (Et = 1, (function(t) {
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
    t.isValid = function(r) {
      return r != null && r !== "" && !isNaN(r) && r >= 0 && r <= 7;
    }, t.from = function(r) {
      return t.isValid(r) ? parseInt(r, 10) : void 0;
    }, t.getPenaltyN1 = function(r) {
      const i = r.size;
      let c = 0, d = 0, u = 0, f = null, g = null;
      for (let m = 0; m < i; m++) {
        d = u = 0, f = g = null;
        for (let h = 0; h < i; h++) {
          let b = r.get(m, h);
          b === f ? d++ : (d >= 5 && (c += s.N1 + (d - 5)), f = b, d = 1), b = r.get(h, m), b === g ? u++ : (u >= 5 && (c += s.N1 + (u - 5)), g = b, u = 1);
        }
        d >= 5 && (c += s.N1 + (d - 5)), u >= 5 && (c += s.N1 + (u - 5));
      }
      return c;
    }, t.getPenaltyN2 = function(r) {
      const i = r.size;
      let c = 0;
      for (let d = 0; d < i - 1; d++)
        for (let u = 0; u < i - 1; u++) {
          const f = r.get(d, u) + r.get(d, u + 1) + r.get(d + 1, u) + r.get(d + 1, u + 1);
          (f === 4 || f === 0) && c++;
        }
      return c * s.N2;
    }, t.getPenaltyN3 = function(r) {
      const i = r.size;
      let c = 0, d = 0, u = 0;
      for (let f = 0; f < i; f++) {
        d = u = 0;
        for (let g = 0; g < i; g++)
          d = d << 1 & 2047 | r.get(f, g), g >= 10 && (d === 1488 || d === 93) && c++, u = u << 1 & 2047 | r.get(g, f), g >= 10 && (u === 1488 || u === 93) && c++;
      }
      return c * s.N3;
    }, t.getPenaltyN4 = function(r) {
      let i = 0;
      const c = r.data.length;
      for (let u = 0; u < c; u++) i += r.data[u];
      return Math.abs(Math.ceil(i * 100 / c / 5) - 10) * s.N4;
    };
    function o(a, r, i) {
      switch (a) {
        case t.Patterns.PATTERN000:
          return (r + i) % 2 === 0;
        case t.Patterns.PATTERN001:
          return r % 2 === 0;
        case t.Patterns.PATTERN010:
          return i % 3 === 0;
        case t.Patterns.PATTERN011:
          return (r + i) % 3 === 0;
        case t.Patterns.PATTERN100:
          return (Math.floor(r / 2) + Math.floor(i / 3)) % 2 === 0;
        case t.Patterns.PATTERN101:
          return r * i % 2 + r * i % 3 === 0;
        case t.Patterns.PATTERN110:
          return (r * i % 2 + r * i % 3) % 2 === 0;
        case t.Patterns.PATTERN111:
          return (r * i % 3 + (r + i) % 2) % 2 === 0;
        default:
          throw new Error("bad maskPattern:" + a);
      }
    }
    t.applyMask = function(r, i) {
      const c = i.size;
      for (let d = 0; d < c; d++)
        for (let u = 0; u < c; u++)
          i.isReserved(u, d) || i.xor(u, d, o(r, u, d));
    }, t.getBestMask = function(r, i) {
      const c = Object.keys(t.Patterns).length;
      let d = 0, u = 1 / 0;
      for (let f = 0; f < c; f++) {
        i(f), t.applyMask(f, r);
        const g = t.getPenaltyN1(r) + t.getPenaltyN2(r) + t.getPenaltyN3(r) + t.getPenaltyN4(r);
        t.applyMask(f, r), g < u && (u = g, d = f);
      }
      return d;
    };
  })(Pe)), Pe;
}
var ce = {}, Bt;
function un() {
  if (Bt) return ce;
  Bt = 1;
  const t = ct(), s = [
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
  return ce.getBlocksCount = function(r, i) {
    switch (i) {
      case t.L:
        return s[(r - 1) * 4 + 0];
      case t.M:
        return s[(r - 1) * 4 + 1];
      case t.Q:
        return s[(r - 1) * 4 + 2];
      case t.H:
        return s[(r - 1) * 4 + 3];
      default:
        return;
    }
  }, ce.getTotalCodewordsCount = function(r, i) {
    switch (i) {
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
  }, ce;
}
var Re = {}, ae = {}, It;
function Pa() {
  if (It) return ae;
  It = 1;
  const t = new Uint8Array(512), s = new Uint8Array(256);
  return (function() {
    let a = 1;
    for (let r = 0; r < 255; r++)
      t[r] = a, s[a] = r, a <<= 1, a & 256 && (a ^= 285);
    for (let r = 255; r < 512; r++)
      t[r] = t[r - 255];
  })(), ae.log = function(a) {
    if (a < 1) throw new Error("log(" + a + ")");
    return s[a];
  }, ae.exp = function(a) {
    return t[a];
  }, ae.mul = function(a, r) {
    return a === 0 || r === 0 ? 0 : t[s[a] + s[r]];
  }, ae;
}
var _t;
function Ra() {
  return _t || (_t = 1, (function(t) {
    const s = Pa();
    t.mul = function(a, r) {
      const i = new Uint8Array(a.length + r.length - 1);
      for (let c = 0; c < a.length; c++)
        for (let d = 0; d < r.length; d++)
          i[c + d] ^= s.mul(a[c], r[d]);
      return i;
    }, t.mod = function(a, r) {
      let i = new Uint8Array(a);
      for (; i.length - r.length >= 0; ) {
        const c = i[0];
        for (let u = 0; u < r.length; u++)
          i[u] ^= s.mul(r[u], c);
        let d = 0;
        for (; d < i.length && i[d] === 0; ) d++;
        i = i.slice(d);
      }
      return i;
    }, t.generateECPolynomial = function(a) {
      let r = new Uint8Array([1]);
      for (let i = 0; i < a; i++)
        r = t.mul(r, new Uint8Array([1, s.exp(i)]));
      return r;
    };
  })(Re)), Re;
}
var Le, At;
function La() {
  if (At) return Le;
  At = 1;
  const t = Ra();
  function s(o) {
    this.genPoly = void 0, this.degree = o, this.degree && this.initialize(this.degree);
  }
  return s.prototype.initialize = function(a) {
    this.degree = a, this.genPoly = t.generateECPolynomial(this.degree);
  }, s.prototype.encode = function(a) {
    if (!this.genPoly)
      throw new Error("Encoder not initialized");
    const r = new Uint8Array(a.length + this.degree);
    r.set(a);
    const i = t.mod(r, this.genPoly), c = this.degree - i.length;
    if (c > 0) {
      const d = new Uint8Array(this.degree);
      return d.set(i, c), d;
    }
    return i;
  }, Le = s, Le;
}
var De = {}, $e = {}, qe = {}, Mt;
function fn() {
  return Mt || (Mt = 1, qe.isValid = function(s) {
    return !isNaN(s) && s >= 1 && s <= 40;
  }), qe;
}
var $ = {}, Pt;
function hn() {
  if (Pt) return $;
  Pt = 1;
  const t = "[0-9]+", s = "[A-Z $%*+\\-./:]+";
  let o = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
  o = o.replace(/u/g, "\\u");
  const a = "(?:(?![A-Z0-9 $%*+\\-./:]|" + o + `)(?:.|[\r
]))+`;
  $.KANJI = new RegExp(o, "g"), $.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g"), $.BYTE = new RegExp(a, "g"), $.NUMERIC = new RegExp(t, "g"), $.ALPHANUMERIC = new RegExp(s, "g");
  const r = new RegExp("^" + o + "$"), i = new RegExp("^" + t + "$"), c = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
  return $.testKanji = function(u) {
    return r.test(u);
  }, $.testNumeric = function(u) {
    return i.test(u);
  }, $.testAlphanumeric = function(u) {
    return c.test(u);
  }, $;
}
var Rt;
function J() {
  return Rt || (Rt = 1, (function(t) {
    const s = fn(), o = hn();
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
    }, t.getCharCountIndicator = function(i, c) {
      if (!i.ccBits) throw new Error("Invalid mode: " + i);
      if (!s.isValid(c))
        throw new Error("Invalid version: " + c);
      return c >= 1 && c < 10 ? i.ccBits[0] : c < 27 ? i.ccBits[1] : i.ccBits[2];
    }, t.getBestModeForData = function(i) {
      return o.testNumeric(i) ? t.NUMERIC : o.testAlphanumeric(i) ? t.ALPHANUMERIC : o.testKanji(i) ? t.KANJI : t.BYTE;
    }, t.toString = function(i) {
      if (i && i.id) return i.id;
      throw new Error("Invalid mode");
    }, t.isValid = function(i) {
      return i && i.bit && i.ccBits;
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
    t.from = function(i, c) {
      if (t.isValid(i))
        return i;
      try {
        return a(i);
      } catch {
        return c;
      }
    };
  })($e)), $e;
}
var Lt;
function Da() {
  return Lt || (Lt = 1, (function(t) {
    const s = Y(), o = un(), a = ct(), r = J(), i = fn(), c = 7973, d = s.getBCHDigit(c);
    function u(h, b, j) {
      for (let v = 1; v <= 40; v++)
        if (b <= t.getCapacity(v, j, h))
          return v;
    }
    function f(h, b) {
      return r.getCharCountIndicator(h, b) + 4;
    }
    function g(h, b) {
      let j = 0;
      return h.forEach(function(v) {
        const P = f(v.mode, b);
        j += P + v.getBitsLength();
      }), j;
    }
    function m(h, b) {
      for (let j = 1; j <= 40; j++)
        if (g(h, j) <= t.getCapacity(j, b, r.MIXED))
          return j;
    }
    t.from = function(b, j) {
      return i.isValid(b) ? parseInt(b, 10) : j;
    }, t.getCapacity = function(b, j, v) {
      if (!i.isValid(b))
        throw new Error("Invalid QR Code version");
      typeof v > "u" && (v = r.BYTE);
      const P = s.getSymbolTotalCodewords(b), p = o.getTotalCodewordsCount(b, j), C = (P - p) * 8;
      if (v === r.MIXED) return C;
      const y = C - f(v, b);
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
    }, t.getBestVersionForData = function(b, j) {
      let v;
      const P = a.from(j, a.M);
      if (Array.isArray(b)) {
        if (b.length > 1)
          return m(b, P);
        if (b.length === 0)
          return 1;
        v = b[0];
      } else
        v = b;
      return u(v.mode, v.getLength(), P);
    }, t.getEncodedBits = function(b) {
      if (!i.isValid(b) || b < 7)
        throw new Error("Invalid QR Code version");
      let j = b << 12;
      for (; s.getBCHDigit(j) - d >= 0; )
        j ^= c << s.getBCHDigit(j) - d;
      return b << 12 | j;
    };
  })(De)), De;
}
var Fe = {}, Dt;
function $a() {
  if (Dt) return Fe;
  Dt = 1;
  const t = Y(), s = 1335, o = 21522, a = t.getBCHDigit(s);
  return Fe.getEncodedBits = function(i, c) {
    const d = i.bit << 3 | c;
    let u = d << 10;
    for (; t.getBCHDigit(u) - a >= 0; )
      u ^= s << t.getBCHDigit(u) - a;
    return (d << 10 | u) ^ o;
  }, Fe;
}
var Ue = {}, Ve, $t;
function qa() {
  if ($t) return Ve;
  $t = 1;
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
    let r, i, c;
    for (r = 0; r + 3 <= this.data.length; r += 3)
      i = this.data.substr(r, 3), c = parseInt(i, 10), a.put(c, 10);
    const d = this.data.length - r;
    d > 0 && (i = this.data.substr(r), c = parseInt(i, 10), a.put(c, d * 3 + 1));
  }, Ve = s, Ve;
}
var Oe, qt;
function Fa() {
  if (qt) return Oe;
  qt = 1;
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
  return o.getBitsLength = function(r) {
    return 11 * Math.floor(r / 2) + 6 * (r % 2);
  }, o.prototype.getLength = function() {
    return this.data.length;
  }, o.prototype.getBitsLength = function() {
    return o.getBitsLength(this.data.length);
  }, o.prototype.write = function(r) {
    let i;
    for (i = 0; i + 2 <= this.data.length; i += 2) {
      let c = s.indexOf(this.data[i]) * 45;
      c += s.indexOf(this.data[i + 1]), r.put(c, 11);
    }
    this.data.length % 2 && r.put(s.indexOf(this.data[i]), 6);
  }, Oe = o, Oe;
}
var ze, Ft;
function Ua() {
  if (Ft) return ze;
  Ft = 1;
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
    for (let a = 0, r = this.data.length; a < r; a++)
      o.put(this.data[a], 8);
  }, ze = s, ze;
}
var He, Ut;
function Va() {
  if (Ut) return He;
  Ut = 1;
  const t = J(), s = Y();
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
      let i = s.toSJIS(this.data[r]);
      if (i >= 33088 && i <= 40956)
        i -= 33088;
      else if (i >= 57408 && i <= 60351)
        i -= 49472;
      else
        throw new Error(
          "Invalid SJIS character: " + this.data[r] + `
Make sure your charset is UTF-8`
        );
      i = (i >>> 8 & 255) * 192 + (i & 255), a.put(i, 13);
    }
  }, He = o, He;
}
var Ke = { exports: {} }, Vt;
function Oa() {
  return Vt || (Vt = 1, (function(t) {
    var s = {
      single_source_shortest_paths: function(o, a, r) {
        var i = {}, c = {};
        c[a] = 0;
        var d = s.PriorityQueue.make();
        d.push(a, 0);
        for (var u, f, g, m, h, b, j, v, P; !d.empty(); ) {
          u = d.pop(), f = u.value, m = u.cost, h = o[f] || {};
          for (g in h)
            h.hasOwnProperty(g) && (b = h[g], j = m + b, v = c[g], P = typeof c[g] > "u", (P || v > j) && (c[g] = j, d.push(g, j), i[g] = f));
        }
        if (typeof r < "u" && typeof c[r] > "u") {
          var p = ["Could not find a path from ", a, " to ", r, "."].join("");
          throw new Error(p);
        }
        return i;
      },
      extract_shortest_path_from_predecessor_list: function(o, a) {
        for (var r = [], i = a; i; )
          r.push(i), o[i], i = o[i];
        return r.reverse(), r;
      },
      find_path: function(o, a, r) {
        var i = s.single_source_shortest_paths(o, a, r);
        return s.extract_shortest_path_from_predecessor_list(
          i,
          r
        );
      },
      /**
       * A very naive priority queue implementation.
       */
      PriorityQueue: {
        make: function(o) {
          var a = s.PriorityQueue, r = {}, i;
          o = o || {};
          for (i in a)
            a.hasOwnProperty(i) && (r[i] = a[i]);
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
    t.exports = s;
  })(Ke)), Ke.exports;
}
var Ot;
function za() {
  return Ot || (Ot = 1, (function(t) {
    const s = J(), o = qa(), a = Fa(), r = Ua(), i = Va(), c = hn(), d = Y(), u = Oa();
    function f(p) {
      return unescape(encodeURIComponent(p)).length;
    }
    function g(p, C, y) {
      const x = [];
      let E;
      for (; (E = p.exec(y)) !== null; )
        x.push({
          data: E[0],
          index: E.index,
          mode: C,
          length: E[0].length
        });
      return x;
    }
    function m(p) {
      const C = g(c.NUMERIC, s.NUMERIC, p), y = g(c.ALPHANUMERIC, s.ALPHANUMERIC, p);
      let x, E;
      return d.isKanjiModeEnabled() ? (x = g(c.BYTE, s.BYTE, p), E = g(c.KANJI, s.KANJI, p)) : (x = g(c.BYTE_KANJI, s.BYTE, p), E = []), C.concat(y, x, E).sort(function(S, N) {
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
        case s.NUMERIC:
          return o.getBitsLength(p);
        case s.ALPHANUMERIC:
          return a.getBitsLength(p);
        case s.KANJI:
          return i.getBitsLength(p);
        case s.BYTE:
          return r.getBitsLength(p);
      }
    }
    function b(p) {
      return p.reduce(function(C, y) {
        const x = C.length - 1 >= 0 ? C[C.length - 1] : null;
        return x && x.mode === y.mode ? (C[C.length - 1].data += y.data, C) : (C.push(y), C);
      }, []);
    }
    function j(p) {
      const C = [];
      for (let y = 0; y < p.length; y++) {
        const x = p[y];
        switch (x.mode) {
          case s.NUMERIC:
            C.push([
              x,
              { data: x.data, mode: s.ALPHANUMERIC, length: x.length },
              { data: x.data, mode: s.BYTE, length: x.length }
            ]);
            break;
          case s.ALPHANUMERIC:
            C.push([
              x,
              { data: x.data, mode: s.BYTE, length: x.length }
            ]);
            break;
          case s.KANJI:
            C.push([
              x,
              { data: x.data, mode: s.BYTE, length: f(x.data) }
            ]);
            break;
          case s.BYTE:
            C.push([
              { data: x.data, mode: s.BYTE, length: f(x.data) }
            ]);
        }
      }
      return C;
    }
    function v(p, C) {
      const y = {}, x = { start: {} };
      let E = ["start"];
      for (let k = 0; k < p.length; k++) {
        const S = p[k], N = [];
        for (let T = 0; T < S.length; T++) {
          const _ = S[T], B = "" + k + T;
          N.push(B), y[B] = { node: _, lastCount: 0 }, x[B] = {};
          for (let A = 0; A < E.length; A++) {
            const I = E[A];
            y[I] && y[I].node.mode === _.mode ? (x[I][B] = h(y[I].lastCount + _.length, _.mode) - h(y[I].lastCount, _.mode), y[I].lastCount += _.length) : (y[I] && (y[I].lastCount = _.length), x[I][B] = h(_.length, _.mode) + 4 + s.getCharCountIndicator(_.mode, C));
          }
        }
        E = N;
      }
      for (let k = 0; k < E.length; k++)
        x[E[k]].end = 0;
      return { map: x, table: y };
    }
    function P(p, C) {
      let y;
      const x = s.getBestModeForData(p);
      if (y = s.from(C, x), y !== s.BYTE && y.bit < x.bit)
        throw new Error('"' + p + '" cannot be encoded with mode ' + s.toString(y) + `.
 Suggested mode is: ` + s.toString(x));
      switch (y === s.KANJI && !d.isKanjiModeEnabled() && (y = s.BYTE), y) {
        case s.NUMERIC:
          return new o(p);
        case s.ALPHANUMERIC:
          return new a(p);
        case s.KANJI:
          return new i(p);
        case s.BYTE:
          return new r(p);
      }
    }
    t.fromArray = function(C) {
      return C.reduce(function(y, x) {
        return typeof x == "string" ? y.push(P(x, null)) : x.data && y.push(P(x.data, x.mode)), y;
      }, []);
    }, t.fromString = function(C, y) {
      const x = m(C, d.isKanjiModeEnabled()), E = j(x), k = v(E, y), S = u.find_path(k.map, "start", "end"), N = [];
      for (let T = 1; T < S.length - 1; T++)
        N.push(k.table[S[T]].node);
      return t.fromArray(b(N));
    }, t.rawSplit = function(C) {
      return t.fromArray(
        m(C, d.isKanjiModeEnabled())
      );
    };
  })(Ue)), Ue;
}
var zt;
function Ha() {
  if (zt) return Ee;
  zt = 1;
  const t = Y(), s = ct(), o = Ba(), a = Ia(), r = _a(), i = Aa(), c = Ma(), d = un(), u = La(), f = Da(), g = $a(), m = J(), h = za();
  function b(k, S) {
    const N = k.size, T = i.getPositions(S);
    for (let _ = 0; _ < T.length; _++) {
      const B = T[_][0], A = T[_][1];
      for (let I = -1; I <= 7; I++)
        if (!(B + I <= -1 || N <= B + I))
          for (let w = -1; w <= 7; w++)
            A + w <= -1 || N <= A + w || (I >= 0 && I <= 6 && (w === 0 || w === 6) || w >= 0 && w <= 6 && (I === 0 || I === 6) || I >= 2 && I <= 4 && w >= 2 && w <= 4 ? k.set(B + I, A + w, !0, !0) : k.set(B + I, A + w, !1, !0));
    }
  }
  function j(k) {
    const S = k.size;
    for (let N = 8; N < S - 8; N++) {
      const T = N % 2 === 0;
      k.set(N, 6, T, !0), k.set(6, N, T, !0);
    }
  }
  function v(k, S) {
    const N = r.getPositions(S);
    for (let T = 0; T < N.length; T++) {
      const _ = N[T][0], B = N[T][1];
      for (let A = -2; A <= 2; A++)
        for (let I = -2; I <= 2; I++)
          A === -2 || A === 2 || I === -2 || I === 2 || A === 0 && I === 0 ? k.set(_ + A, B + I, !0, !0) : k.set(_ + A, B + I, !1, !0);
    }
  }
  function P(k, S) {
    const N = k.size, T = f.getEncodedBits(S);
    let _, B, A;
    for (let I = 0; I < 18; I++)
      _ = Math.floor(I / 3), B = I % 3 + N - 8 - 3, A = (T >> I & 1) === 1, k.set(_, B, A, !0), k.set(B, _, A, !0);
  }
  function p(k, S, N) {
    const T = k.size, _ = g.getEncodedBits(S, N);
    let B, A;
    for (B = 0; B < 15; B++)
      A = (_ >> B & 1) === 1, B < 6 ? k.set(B, 8, A, !0) : B < 8 ? k.set(B + 1, 8, A, !0) : k.set(T - 15 + B, 8, A, !0), B < 8 ? k.set(8, T - B - 1, A, !0) : B < 9 ? k.set(8, 15 - B - 1 + 1, A, !0) : k.set(8, 15 - B - 1, A, !0);
    k.set(T - 8, 8, 1, !0);
  }
  function C(k, S) {
    const N = k.size;
    let T = -1, _ = N - 1, B = 7, A = 0;
    for (let I = N - 1; I > 0; I -= 2)
      for (I === 6 && I--; ; ) {
        for (let w = 0; w < 2; w++)
          if (!k.isReserved(_, I - w)) {
            let R = !1;
            A < S.length && (R = (S[A] >>> B & 1) === 1), k.set(_, I - w, R), B--, B === -1 && (A++, B = 7);
          }
        if (_ += T, _ < 0 || N <= _) {
          _ -= T, T = -T;
          break;
        }
      }
  }
  function y(k, S, N) {
    const T = new o();
    N.forEach(function(w) {
      T.put(w.mode.bit, 4), T.put(w.getLength(), m.getCharCountIndicator(w.mode, k)), w.write(T);
    });
    const _ = t.getSymbolTotalCodewords(k), B = d.getTotalCodewordsCount(k, S), A = (_ - B) * 8;
    for (T.getLengthInBits() + 4 <= A && T.put(0, 4); T.getLengthInBits() % 8 !== 0; )
      T.putBit(0);
    const I = (A - T.getLengthInBits()) / 8;
    for (let w = 0; w < I; w++)
      T.put(w % 2 ? 17 : 236, 8);
    return x(T, k, S);
  }
  function x(k, S, N) {
    const T = t.getSymbolTotalCodewords(S), _ = d.getTotalCodewordsCount(S, N), B = T - _, A = d.getBlocksCount(S, N), I = T % A, w = A - I, R = Math.floor(T / A), D = Math.floor(B / A), be = D + 1, dt = R - D, mn = new u(dt);
    let xe = 0;
    const le = new Array(A), ut = new Array(A);
    let ve = 0;
    const pn = new Uint8Array(k.buffer);
    for (let G = 0; G < A; G++) {
      const je = G < w ? D : be;
      le[G] = pn.slice(xe, xe + je), ut[G] = mn.encode(le[G]), xe += je, ve = Math.max(ve, je);
    }
    const ye = new Uint8Array(T);
    let ft = 0, F, U;
    for (F = 0; F < ve; F++)
      for (U = 0; U < A; U++)
        F < le[U].length && (ye[ft++] = le[U][F]);
    for (F = 0; F < dt; F++)
      for (U = 0; U < A; U++)
        ye[ft++] = ut[U][F];
    return ye;
  }
  function E(k, S, N, T) {
    let _;
    if (Array.isArray(k))
      _ = h.fromArray(k);
    else if (typeof k == "string") {
      let R = S;
      if (!R) {
        const D = h.rawSplit(k);
        R = f.getBestVersionForData(D, N);
      }
      _ = h.fromString(k, R || 40);
    } else
      throw new Error("Invalid data");
    const B = f.getBestVersionForData(_, N);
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
    const A = y(S, N, _), I = t.getSymbolSize(S), w = new a(I);
    return b(w, S), j(w), v(w, S), p(w, N, 0), S >= 7 && P(w, S), C(w, A), isNaN(T) && (T = c.getBestMask(
      w,
      p.bind(null, w, N)
    )), c.applyMask(T, w), p(w, N, T), {
      modules: w,
      version: S,
      errorCorrectionLevel: N,
      maskPattern: T,
      segments: _
    };
  }
  return Ee.create = function(S, N) {
    if (typeof S > "u" || S === "")
      throw new Error("No input text");
    let T = s.M, _, B;
    return typeof N < "u" && (T = s.from(N.errorCorrectionLevel, s.M), _ = f.from(N.version), B = c.from(N.maskPattern), N.toSJISFunc && t.setToSJISFunction(N.toSJISFunc)), E(S, _, T, B);
  }, Ee;
}
var Ye = {}, Je = {}, Ht;
function gn() {
  return Ht || (Ht = 1, (function(t) {
    function s(o) {
      if (typeof o == "number" && (o = o.toString()), typeof o != "string")
        throw new Error("Color should be defined as hex string");
      let a = o.slice().replace("#", "").split("");
      if (a.length < 3 || a.length === 5 || a.length > 8)
        throw new Error("Invalid hex color: " + o);
      (a.length === 3 || a.length === 4) && (a = Array.prototype.concat.apply([], a.map(function(i) {
        return [i, i];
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
      const r = typeof a.margin > "u" || a.margin === null || a.margin < 0 ? 4 : a.margin, i = a.width && a.width >= 21 ? a.width : void 0, c = a.scale || 4;
      return {
        width: i,
        scale: i ? 4 : c,
        margin: r,
        color: {
          dark: s(a.color.dark || "#000000ff"),
          light: s(a.color.light || "#ffffffff")
        },
        type: a.type,
        rendererOpts: a.rendererOpts || {}
      };
    }, t.getScale = function(a, r) {
      return r.width && r.width >= a + r.margin * 2 ? r.width / (a + r.margin * 2) : r.scale;
    }, t.getImageWidth = function(a, r) {
      const i = t.getScale(a, r);
      return Math.floor((a + r.margin * 2) * i);
    }, t.qrToImageData = function(a, r, i) {
      const c = r.modules.size, d = r.modules.data, u = t.getScale(c, i), f = Math.floor((c + i.margin * 2) * u), g = i.margin * u, m = [i.color.light, i.color.dark];
      for (let h = 0; h < f; h++)
        for (let b = 0; b < f; b++) {
          let j = (h * f + b) * 4, v = i.color.light;
          if (h >= g && b >= g && h < f - g && b < f - g) {
            const P = Math.floor((h - g) / u), p = Math.floor((b - g) / u);
            v = m[d[P * c + p] ? 1 : 0];
          }
          a[j++] = v.r, a[j++] = v.g, a[j++] = v.b, a[j] = v.a;
        }
    };
  })(Je)), Je;
}
var Kt;
function Ka() {
  return Kt || (Kt = 1, (function(t) {
    const s = gn();
    function o(r, i, c) {
      r.clearRect(0, 0, i.width, i.height), i.style || (i.style = {}), i.height = c, i.width = c, i.style.height = c + "px", i.style.width = c + "px";
    }
    function a() {
      try {
        return document.createElement("canvas");
      } catch {
        throw new Error("You need to specify a canvas element");
      }
    }
    t.render = function(i, c, d) {
      let u = d, f = c;
      typeof u > "u" && (!c || !c.getContext) && (u = c, c = void 0), c || (f = a()), u = s.getOptions(u);
      const g = s.getImageWidth(i.modules.size, u), m = f.getContext("2d"), h = m.createImageData(g, g);
      return s.qrToImageData(h.data, i, u), o(m, f, g), m.putImageData(h, 0, 0), f;
    }, t.renderToDataURL = function(i, c, d) {
      let u = d;
      typeof u > "u" && (!c || !c.getContext) && (u = c, c = void 0), u || (u = {});
      const f = t.render(i, c, u), g = u.type || "image/png", m = u.rendererOpts || {};
      return f.toDataURL(g, m.quality);
    };
  })(Ye)), Ye;
}
var Ge = {}, Yt;
function Ya() {
  if (Yt) return Ge;
  Yt = 1;
  const t = gn();
  function s(r, i) {
    const c = r.a / 255, d = i + '="' + r.hex + '"';
    return c < 1 ? d + " " + i + '-opacity="' + c.toFixed(2).slice(1) + '"' : d;
  }
  function o(r, i, c) {
    let d = r + i;
    return typeof c < "u" && (d += " " + c), d;
  }
  function a(r, i, c) {
    let d = "", u = 0, f = !1, g = 0;
    for (let m = 0; m < r.length; m++) {
      const h = Math.floor(m % i), b = Math.floor(m / i);
      !h && !f && (f = !0), r[m] ? (g++, m > 0 && h > 0 && r[m - 1] || (d += f ? o("M", h + c, 0.5 + b + c) : o("m", u, 0), u = 0, f = !1), h + 1 < i && r[m + 1] || (d += o("h", g), g = 0)) : u++;
    }
    return d;
  }
  return Ge.render = function(i, c, d) {
    const u = t.getOptions(c), f = i.modules.size, g = i.modules.data, m = f + u.margin * 2, h = u.color.light.a ? "<path " + s(u.color.light, "fill") + ' d="M0 0h' + m + "v" + m + 'H0z"/>' : "", b = "<path " + s(u.color.dark, "stroke") + ' d="' + a(g, f, u.margin) + '"/>', j = 'viewBox="0 0 ' + m + " " + m + '"', P = '<svg xmlns="http://www.w3.org/2000/svg" ' + (u.width ? 'width="' + u.width + '" height="' + u.width + '" ' : "") + j + ' shape-rendering="crispEdges">' + h + b + `</svg>
`;
    return typeof d == "function" && d(null, P), P;
  }, Ge;
}
var Jt;
function Ja() {
  if (Jt) return ee;
  Jt = 1;
  const t = Ea(), s = Ha(), o = Ka(), a = Ya();
  function r(i, c, d, u, f) {
    const g = [].slice.call(arguments, 1), m = g.length, h = typeof g[m - 1] == "function";
    if (!h && !t())
      throw new Error("Callback required as last argument");
    if (h) {
      if (m < 2)
        throw new Error("Too few arguments provided");
      m === 2 ? (f = d, d = c, c = u = void 0) : m === 3 && (c.getContext && typeof f > "u" ? (f = u, u = void 0) : (f = u, u = d, d = c, c = void 0));
    } else {
      if (m < 1)
        throw new Error("Too few arguments provided");
      return m === 1 ? (d = c, c = u = void 0) : m === 2 && !c.getContext && (u = d, d = c, c = void 0), new Promise(function(b, j) {
        try {
          const v = s.create(d, u);
          b(i(v, c, u));
        } catch (v) {
          j(v);
        }
      });
    }
    try {
      const b = s.create(d, u);
      f(null, i(b, c, u));
    } catch (b) {
      f(b);
    }
  }
  return ee.create = s.create, ee.toCanvas = r.bind(null, o.render), ee.toDataURL = r.bind(null, o.renderToDataURL), ee.toString = r.bind(null, function(i, c, d) {
    return a.render(i, d);
  }), ee;
}
var Ga = Ja();
function Wa(t) {
  const s = t.settings.display ?? {}, o = s.mode ?? "inline", a = (o === "launcher" || o === "popup") && s.launcher?.position === "left" ? ' position="left"' : "";
  return `<x-chatflow::form :id="${t.id}" mode="${o}"${a} />`;
}
function Qa(t, s) {
  return !t.id || t.version < 1 || !t.slug ? null : `${(s.siteUrl ?? location.origin).replace(/\/+$/, "")}/${(s.fullpageBase ?? "chat").replace(/^\/+|\/+$/g, "")}/${encodeURIComponent(t.slug)}/`;
}
function Xa(t, s, o) {
  const a = new URL(t);
  if (!["https:", "http:"].includes(a.protocol) || a.username || a.password) throw new TypeError("Invalid share URL");
  for (const r of o.steps) {
    const i = s[r.key];
    !["hidden", "calculated", "file_upload", "consent", "statement", "summary", "media"].includes(r.type) && i && i.length <= 2e3 && a.searchParams.set(`cff_prefill[${r.key}]`, i);
  }
  return a.href;
}
const Za = ["hidden", "calculated", "file_upload", "consent", "statement", "summary", "media", "address"];
function es({ form: t, config: s }) {
  const o = Qa(t, s), [a, r] = M.useState({}), [i, c] = M.useState(""), d = M.useMemo(() => o ? Xa(o, a, t.schema) : "", [o, a, t.schema]);
  M.useEffect(() => {
    let g = !0;
    return c(""), d && Ga.toDataURL(d, { width: 240, margin: 2, errorCorrectionLevel: "M" }).then((m) => g && c(m)).catch(() => {
    }), () => {
      g = !1;
    };
  }, [d]);
  const u = async (g, m) => {
    try {
      await navigator.clipboard.writeText(g), l.toast.success(m);
    } catch {
      l.toast.error(n("Could not copy. Select the text and copy it instead."));
    }
  }, f = Wa(t);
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
            /* @__PURE__ */ e.jsx(Xe, {}),
            " ",
            n("Copy")
          ] }),
          /* @__PURE__ */ e.jsx(l.Button, { variant: "outline", asChild: !0, children: /* @__PURE__ */ e.jsxs("a", { href: d, target: "_blank", rel: "noopener noreferrer", children: [
            /* @__PURE__ */ e.jsx(tn, {}),
            " ",
            n("Open")
          ] }) })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-wrap cf:items-start cf:gap-6", children: [
          i && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:items-start cf:gap-2", children: [
            /* @__PURE__ */ e.jsx("img", { src: i, width: 160, height: 160, alt: n("QR code for the form link"), className: "cf:rounded-md cf:border cf:bg-white" }),
            /* @__PURE__ */ e.jsx(l.Button, { variant: "outline", size: "sm", asChild: !0, children: /* @__PURE__ */ e.jsxs("a", { href: i, download: "chatflow-qr.png", children: [
              /* @__PURE__ */ e.jsx(Pn, {}),
              " ",
              n("Download QR code")
            ] }) })
          ] }),
          /* @__PURE__ */ e.jsxs("details", { className: "cf:min-w-64 cf:flex-1 cf:text-sm", children: [
            /* @__PURE__ */ e.jsx("summary", { className: "cf:cursor-pointer cf:font-medium", children: n("Prefill answers in the link") }),
            /* @__PURE__ */ e.jsx("p", { className: "cf:my-2 cf:text-xs cf:text-muted-foreground", children: n("Visitors see these as suggested answers they can change. Links end up in browser history and logs: never put personal or secret data in them.") }),
            /* @__PURE__ */ e.jsx("div", { className: "cf:grid cf:gap-3 cf:sm:grid-cols-2", children: t.schema.steps.filter((g) => !Za.includes(g.type)).map((g) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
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
        /* @__PURE__ */ e.jsx(l.Input, { readOnly: !0, value: f, className: "cf:font-mono cf:text-xs", "aria-label": n("Embed code"), onFocus: (g) => g.target.select() }),
        /* @__PURE__ */ e.jsxs(l.Button, { variant: "outline", onClick: () => {
          u(f, n("Embed code copied."));
        }, children: [
          /* @__PURE__ */ e.jsx(Xe, {}),
          " ",
          n("Copy")
        ] })
      ] })
    ] })
  ] });
}
const de = {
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
}, ts = {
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
function ns({ form: t, locale: s, onChange: o }) {
  const [a, r] = M.useState(""), i = t.settings.language ?? "site", c = i === "id" || i === "site" && /^id(?:[-_]|$)/i.test(s) ? ts : de, d = t.settings.phrases ?? {}, u = a.trim().toLowerCase(), f = Object.keys(de).filter((m) => !u || [c[m], de[m], d[m]].some((h) => h?.toLowerCase().includes(u))).sort((m, h) => +(h in d) - +(m in d)), g = (m, h) => {
    const b = { ...d };
    h.trim() ? b[m] = h : delete b[m], o({ ...t, settings: { ...t.settings, phrases: b } });
  };
  return /* @__PURE__ */ e.jsxs(l.Card, { children: [
    /* @__PURE__ */ e.jsxs(l.CardHeader, { children: [
      /* @__PURE__ */ e.jsx(l.CardTitle, { children: n("Chat texts") }),
      /* @__PURE__ */ e.jsx(l.CardDescription, { children: L(n("%d changed. Empty fields use the built-in text, shown in grey."), Object.keys(d).length) })
    ] }),
    /* @__PURE__ */ e.jsxs(l.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
      /* @__PURE__ */ e.jsx(l.Input, { "aria-label": n("Search texts"), placeholder: n("Search texts…"), value: a, onChange: (m) => r(m.target.value), className: "cf:max-w-sm" }),
      /* @__PURE__ */ e.jsx("div", { className: "cf:grid cf:gap-3 cf:sm:grid-cols-2", children: f.map((m) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
        /* @__PURE__ */ e.jsx(l.Label, { htmlFor: `cf-phrase-${m}`, className: "cf:font-normal cf:text-muted-foreground", children: de[m] }),
        /* @__PURE__ */ e.jsx(l.Input, { id: `cf-phrase-${m}`, value: d[m] ?? "", placeholder: c[m], onChange: (h) => g(m, h.target.value) })
      ] }, m)) }),
      Object.keys(d).length > 0 && /* @__PURE__ */ e.jsx(l.Button, { variant: "outline", size: "sm", className: "cf:self-start", onClick: () => o({ ...t, settings: { ...t.settings, phrases: {} } }), children: n("Reset all texts") })
    ] })
  ] });
}
const as = 3e3, ss = 6e4;
function is(t, s) {
  const o = M.useMemo(() => new Sn(t, s), [t, s]), a = M.useSyncExternalStore(o.subscribe, o.snapshot), [r, i] = M.useState(""), [c, d] = M.useState(null), u = o.dirty();
  M.useEffect(() => {
    let h = !0;
    const b = () => t.request(`admin/forms/${s.id}/lock`, "POST", {}).then(() => h && i("")).catch((v) => h && i(te(v)));
    b();
    const j = window.setInterval(() => {
      b();
    }, ss);
    return () => {
      h = !1, window.clearInterval(j);
    };
  }, [t, s.id]);
  const f = M.useCallback(() => {
    !r && !o.state.conflict && !o.state.saving && o.save().catch(() => {
    });
  }, [o, r]);
  M.useEffect(() => {
    const h = window.setInterval(() => {
      const b = o.state;
      !r && !b.conflict && !b.error && !b.saving && o.dirty() && o.save().catch(() => {
      });
    }, as);
    return () => window.clearInterval(h);
  }, [o, r]);
  const g = M.useRef(!1);
  M.useEffect(() => {
    g.current && !a.saving && !a.error && d(/* @__PURE__ */ new Date()), g.current = a.saving;
  }, [a.saving, a.error]), l.useUnsavedChanges(u, f);
  const m = M.useCallback((h) => o.edit(h), [o]);
  return { controller: o, state: a, form: a.form, dirty: u, savedAt: c, lockError: r, edit: m, saveNow: f };
}
const Gt = 500;
function ps({ formId: t, title: s, config: o }) {
  const a = xn(o), [r, i] = M.useState(null), [c, d] = M.useState("");
  return l.useBreadcrumbs([{ label: n("Forms"), href: se.forms() }, { label: r?.title ?? s }]), M.useEffect(() => {
    a.request(`admin/forms/${t}`).then(i).catch((u) => d(te(u)));
  }, [a, t]), r ? /* @__PURE__ */ e.jsx(rs, { api: a, initial: r }) : /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-6", children: [
    /* @__PURE__ */ e.jsx(Qt.Head, { title: s }),
    /* @__PURE__ */ e.jsx(l.PageHeader, { title: s, back: { href: se.forms(), label: n("Forms") } }),
    /* @__PURE__ */ e.jsx("p", { className: c ? "cf:text-sm cf:text-destructive" : "cf:text-sm cf:text-muted-foreground", role: c ? "alert" : "status", children: c || n("Loading…") })
  ] });
}
function rs({ api: t, initial: s }) {
  const o = is(t, s), { controller: a, state: r, form: i, dirty: c, edit: d } = o, u = i.schema;
  l.useBreadcrumbs([{ label: n("Forms"), href: se.forms() }, { label: i.title || s.title }]);
  const [f, g] = Rn(), [m, h] = M.useState(u.steps[0]?.id ?? ""), [b, j] = M.useState(!1), [v, P] = M.useState("build"), [p, C] = M.useState(null), y = u.steps.find((w) => w.id === m);
  M.useEffect(() => {
    !y && u.steps[0] && h(u.steps[0].id);
  }, [y, u.steps]), M.useEffect(() => {
    if (!i.version) return;
    let w = !0;
    return t.request(`admin/forms/${i.id}/published`).then((R) => w && C(R)).catch(() => w && C(null)), () => {
      w = !1;
    };
  }, [t, i.id, i.version]);
  const x = M.useMemo(() => Nn(p, i), [p, i]), E = M.useMemo(() => Gn(i, t.config.siteUrl, t.config.features.turnstile), [i, t.config]), k = i.version > 0 && p !== null && x.length > 0, S = (w) => d((R) => ({ ...R, schema: w })), N = (w) => S({ ...u, steps: u.steps.map((R) => R.id === w.id ? w : R) }), T = (w) => {
    const R = u.steps.findIndex((be) => be.id === m), D = R >= 0 ? [...u.steps.slice(0, R + 1), w, ...u.steps.slice(R + 1)] : [...u.steps, w];
    S({ ...u, steps: D }), h(w.id);
  }, _ = (w) => T(In(w, u.steps, a.reservedKeys())), B = async (w) => {
    u.steps.length <= 1 || await f({
      title: L(n("Delete “%s”?"), w.label || w.key),
      description: n("Rules that use it are removed, and notifications that depend on it are switched off. You can undo this."),
      confirmLabel: n("Delete field"),
      destructive: !0
    }) && d((R) => _n(R, w.id));
  }, A = async () => {
    try {
      await a.publish(), j(!1), l.toast.success(n("Published. Visitors now get this version."));
    } catch (w) {
      l.toast.error(te(w));
    }
  }, I = r.saving ? n("Saving…") : r.error ? n("Not saved") : c ? n("Unsaved changes") : o.savedAt ? L(n("Saved %s"), o.savedAt.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })) : n("Saved");
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-6", children: [
    /* @__PURE__ */ e.jsx(Qt.Head, { title: i.title }),
    g,
    /* @__PURE__ */ e.jsxs(
      l.PageHeader,
      {
        title: i.title || n("Untitled form"),
        back: { href: se.forms(), label: n("Forms") },
        menu: [
          ...i.slug && i.version > 0 && t.config.fullpageBase ? [{ label: n("Open live form"), icon: /* @__PURE__ */ e.jsx(tn, {}), href: `${t.config.siteUrl ?? "/"}${t.config.fullpageBase}/${i.slug}/`, external: !0 }] : [],
          { label: n("Submissions"), href: se.submissions({ formId: i.id }) }
        ],
        actions: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsx(l.Button, { variant: "ghost", size: "icon", "aria-label": n("Undo"), disabled: !r.history.length || r.saving, onClick: () => a.undo(), children: /* @__PURE__ */ e.jsx(qn, {}) }),
          /* @__PURE__ */ e.jsx(l.Button, { variant: "ghost", size: "icon", "aria-label": n("Redo"), disabled: !r.future.length || r.saving, onClick: () => a.redo(), children: /* @__PURE__ */ e.jsx(Dn, {}) })
        ] }),
        primary: /* @__PURE__ */ e.jsx(l.Button, { onClick: () => j(!0), disabled: !!r.conflict || !!o.lockError, children: n("Publish") }),
        children: [
          /* @__PURE__ */ e.jsx(l.Badge, { variant: "outline", role: "status", children: I }),
          i.version > 0 ? /* @__PURE__ */ e.jsx(l.Badge, { children: L(n("Live · v%d"), i.version) }) : /* @__PURE__ */ e.jsx(l.Badge, { variant: "secondary", children: n("Not published") }),
          k && /* @__PURE__ */ e.jsx(l.Badge, { variant: "secondary", children: n("Unpublished changes") })
        ]
      }
    ),
    /* @__PURE__ */ e.jsx(os, { draft: o }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:max-w-xl cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsx(l.Label, { htmlFor: "cf-form-title", children: n("Form name") }),
      /* @__PURE__ */ e.jsx(l.Input, { id: "cf-form-title", value: i.title, maxLength: 500, onChange: (w) => d((R) => ({ ...R, title: w.target.value })) })
    ] }),
    /* @__PURE__ */ e.jsxs(l.Tabs, { value: v, onValueChange: P, children: [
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
            /* @__PURE__ */ e.jsx(ls, { available: t.config.features.fieldTypes, disabled: u.steps.length >= Gt, onAdd: _ })
          ] }),
          /* @__PURE__ */ e.jsx(
            l.SortableList,
            {
              items: u.steps,
              getId: (w) => w.id,
              getLabel: (w) => w.label || w.key,
              onReorder: (w) => S({ ...u, steps: w }),
              children: (w, { handle: R, index: D }) => /* @__PURE__ */ e.jsxs("div", { className: `cf:flex cf:items-center cf:gap-2 cf:rounded-md cf:border cf:bg-card cf:p-2 ${w.id === m ? "cf:border-primary cf:ring-1 cf:ring-primary" : ""}`, children: [
                /* @__PURE__ */ e.jsx(l.SortableHandle, { ...R, label: L(n("Move %s"), w.label || w.key) }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    "data-step-id": w.id,
                    "aria-pressed": w.id === m,
                    onClick: () => h(w.id),
                    className: "cf:flex cf:min-w-0 cf:flex-1 cf:flex-col cf:items-start cf:text-left",
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "cf:flex cf:w-full cf:items-center cf:gap-2", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "cf:text-xs cf:text-muted-foreground cf:tabular-nums", children: String(D + 1).padStart(2, "0") }),
                        /* @__PURE__ */ e.jsx("span", { className: "cf:truncate cf:font-medium", children: w.label || w.key })
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "cf:text-xs cf:text-muted-foreground", children: [
                        ot(w.type),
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
        y ? /* @__PURE__ */ e.jsx(
          da,
          {
            step: y,
            schema: u,
            reservedValues: a.reservedOptionValues(y.id),
            onChange: N,
            onRenameKey: (w) => d((R) => Bn(R, y.id, w)),
            onRenameOption: (w, R) => d((D) => En(D, y.id, w, R)),
            actions: /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-1", children: [
              /* @__PURE__ */ e.jsx(
                l.Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "cf:size-8",
                  "aria-label": n("Duplicate field"),
                  disabled: u.steps.length >= Gt,
                  onClick: () => T(Tn(y, u.steps, a.reservedKeys())),
                  children: /* @__PURE__ */ e.jsx(Xe, {})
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
      /* @__PURE__ */ e.jsx(l.TabsContent, { value: "endings", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(Wn, { form: i, siteUrl: t.config.siteUrl, onChange: (w) => d(() => w) }) }),
      /* @__PURE__ */ e.jsx(l.TabsContent, { value: "design", className: "cf:mt-4", children: /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-6 cf:xl:grid-cols-[minmax(0,1fr)_26rem]", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
          /* @__PURE__ */ e.jsx(Ca, { form: i, onChange: (w) => d(() => w) }),
          /* @__PURE__ */ e.jsx(yt, { form: i, group: "design", defaults: t.config.defaults, languages: t.config.languages, locale: t.config.locale, onChange: (w) => d(() => w) })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "cf:xl:sticky cf:xl:top-4 cf:xl:self-start", children: /* @__PURE__ */ e.jsx(xt, { form: i, config: t.config }) })
      ] }) }),
      /* @__PURE__ */ e.jsx(l.TabsContent, { value: "settings", className: "cf:mt-4", children: /* @__PURE__ */ e.jsxs(l.Tabs, { defaultValue: "general", children: [
        /* @__PURE__ */ e.jsxs(l.TabsList, { children: [
          /* @__PURE__ */ e.jsx(l.TabsTrigger, { value: "general", children: n("General") }),
          /* @__PURE__ */ e.jsx(l.TabsTrigger, { value: "privacy", children: n("Privacy") }),
          /* @__PURE__ */ e.jsx(l.TabsTrigger, { value: "spam", children: n("Spam") }),
          /* @__PURE__ */ e.jsx(l.TabsTrigger, { value: "wording", children: n("Texts") })
        ] }),
        ["general", "privacy", "spam"].map((w) => /* @__PURE__ */ e.jsx(l.TabsContent, { value: w, className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(yt, { form: i, group: w, defaults: t.config.defaults, languages: t.config.languages, locale: t.config.locale, onChange: (R) => d(() => R) }) }, w)),
        /* @__PURE__ */ e.jsx(l.TabsContent, { value: "wording", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(ns, { form: i, locale: t.config.locale, onChange: (w) => d(() => w) }) })
      ] }) }),
      /* @__PURE__ */ e.jsx(l.TabsContent, { value: "emails", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(ya, { api: t, form: i, onChange: (w) => d(() => w), save: () => a.save() }) }),
      /* @__PURE__ */ e.jsx(l.TabsContent, { value: "share", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(es, { form: i, config: t.config }) }),
      /* @__PURE__ */ e.jsx(l.TabsContent, { value: "preview", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx("div", { className: "cf:mx-auto cf:w-full cf:max-w-3xl", children: /* @__PURE__ */ e.jsx(xt, { form: i, config: t.config, height: 680 }) }) }),
      /* @__PURE__ */ e.jsx(l.TabsContent, { value: "logic", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(xa, { form: i, onChange: (w) => d(() => w), onOpenStep: (w) => {
        h(w), P("build");
      } }) })
    ] }),
    /* @__PURE__ */ e.jsx(l.Dialog, { open: b, onOpenChange: j, children: /* @__PURE__ */ e.jsxs(l.DialogContent, { children: [
      /* @__PURE__ */ e.jsxs(l.DialogHeader, { children: [
        /* @__PURE__ */ e.jsx(l.DialogTitle, { children: i.version > 0 ? n("Publish a new version?") : n("Publish this form?") }),
        /* @__PURE__ */ e.jsx(l.DialogDescription, { children: i.version > 0 ? n("Visitors who start the form from now on get the new version. Conversations in progress keep the one they started with.") : n("The form becomes available to visitors. Later edits stay in the draft until you publish again.") })
      ] }),
      i.version > 0 && (x.length ? /* @__PURE__ */ e.jsx("ul", { className: "cf:list-disc cf:pl-5 cf:text-sm", children: x.map((w) => /* @__PURE__ */ e.jsx("li", { children: w }, w)) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: n("Nothing changed since the live version.") })),
      E.length > 0 && /* @__PURE__ */ e.jsxs("div", { role: "status", className: "cf:rounded-md cf:border cf:border-amber-500/50 cf:bg-amber-500/5 cf:p-3 cf:text-sm", children: [
        /* @__PURE__ */ e.jsx("p", { className: "cf:font-medium", children: n("Check before you publish") }),
        /* @__PURE__ */ e.jsx("ul", { className: "cf:mt-1 cf:list-disc cf:pl-5", children: E.map((w) => /* @__PURE__ */ e.jsx("li", { children: w.text }, w.text)) })
      ] }),
      /* @__PURE__ */ e.jsxs(l.DialogFooter, { children: [
        /* @__PURE__ */ e.jsx(l.Button, { variant: "outline", onClick: () => j(!1), children: n("Cancel") }),
        /* @__PURE__ */ e.jsx(l.Button, { onClick: () => {
          A();
        }, disabled: r.saving, children: r.saving ? n("Publishing…") : i.version > 0 ? n("Publish new version") : n("Publish") })
      ] })
    ] }) })
  ] });
}
function ls({ available: t, disabled: s, onAdd: o }) {
  return /* @__PURE__ */ e.jsxs(l.DropdownMenu, { children: [
    /* @__PURE__ */ e.jsx(l.DropdownMenuTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsxs(l.Button, { size: "sm", disabled: s, children: [
      /* @__PURE__ */ e.jsx(q, {}),
      " ",
      n("Add field")
    ] }) }),
    /* @__PURE__ */ e.jsx(l.DropdownMenuContent, { align: "end", className: "cf:max-h-96 cf:overflow-y-auto", children: sa(t).map((a, r) => /* @__PURE__ */ e.jsxs("div", { children: [
      r > 0 && /* @__PURE__ */ e.jsx(l.DropdownMenuSeparator, {}),
      /* @__PURE__ */ e.jsx(l.DropdownMenuLabel, { children: a.label }),
      a.types.map((i) => /* @__PURE__ */ e.jsx(l.DropdownMenuItem, { onSelect: () => o(i), children: ot(i) }, i))
    ] }, a.label)) })
  ] });
}
function os({ draft: t }) {
  const { controller: s, state: o } = t;
  return o.conflict ? /* @__PURE__ */ e.jsxs(
    We,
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
  ) : t.lockError ? /* @__PURE__ */ e.jsx(We, { tone: "warning", title: n("Another admin is editing this form"), text: t.lockError }) : o.error ? /* @__PURE__ */ e.jsxs(We, { tone: "error", title: n("The draft was not saved"), text: o.error, children: [
    /* @__PURE__ */ e.jsx(l.Button, { variant: "outline", size: "sm", onClick: () => t.saveNow(), children: n("Try again") }),
    o.issues.length > 0 && /* @__PURE__ */ e.jsx("ul", { className: "cf:mt-2 cf:w-full cf:list-disc cf:pl-5 cf:text-sm", children: o.issues.slice(0, 10).map((a, r) => /* @__PURE__ */ e.jsx("li", { children: a.message }, r)) })
  ] }) : null;
}
function We({ tone: t, title: s, text: o, children: a }) {
  return /* @__PURE__ */ e.jsxs("div", { role: "alert", className: `cf:flex cf:flex-wrap cf:items-center cf:gap-3 cf:rounded-lg cf:border cf:p-4 ${t === "error" ? "cf:border-destructive/50 cf:bg-destructive/5" : "cf:border-amber-500/50 cf:bg-amber-500/5"}`, children: [
    /* @__PURE__ */ e.jsxs("div", { className: "cf:min-w-0 cf:flex-1", children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:font-medium", children: s }),
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: o })
    ] }),
    a
  ] });
}
export {
  ps as default
};
