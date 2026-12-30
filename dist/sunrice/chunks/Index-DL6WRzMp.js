import { c as fe, i as Mn, _ as n, s as P, f as hn, d as A, j as e, u as c, e as Ie, A as yt, r as wt, a as Pn, b as be } from "./urls-DE4r5kZG.js";
import { e as H, r as Ln, u as dt, n as mn, c as Rn, w as Dn, a as Fn, m as Tt, d as Et, f as qn, g as Un, D as On, p as Vn, h as zn, i as Hn, j as Kn, k as Wn, l as Yn } from "./model-BvbQJIx1.js";
import { i as gn, n as me, r as Bt, C as ut } from "./value-DHegwGnj.js";
import { T as J } from "./trash-D8jIcyLF.js";
import { P as z } from "./plus-PFWkia4-.js";
import { R as Jn } from "./rotate-ccw-DDJHzNAI.js";
import { C as Gn, D as Qn } from "./download-Bg7m04IK.js";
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
const Xn = fe(pn);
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
const vn = {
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
vn.node;
const Zn = fe(vn);
const yn = {
  name: "redo-2",
  size: 24,
  node: [
    ["path", { d: "m15 14 5-5-5-5", key: "12vg1m" }],
    ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13", key: "6uklza" }]
  ]
};
yn.node;
const es = fe(yn);
const wn = {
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
wn.node;
const ts = fe(wn);
const jn = {
  name: "undo-2",
  size: 24,
  node: [
    ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
    ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11", key: "f3b9sd" }]
  ]
};
jn.node;
const ns = fe(jn), ft = 1e12;
function Re(t) {
  if (!Number.isFinite(t) || Math.abs(t) > ft) throw new Error("Invalid calculation.");
  return t;
}
function ss(t, i = {}, s = {}, a = !1) {
  if (!t.length || t.length > 512 || /[^\t\n\r\f\v -~]/.test(t)) throw new Error("Invalid calculation.");
  const r = t.match(/(?:answer|variable)\.[a-z][a-z0-9_]{0,63}|[0-9]+(?:\.[0-9]+)?|[()+*/-]|[^\t\n\r\f\v ]/g) ?? [];
  if (r.length > 128) throw new Error("Invalid calculation.");
  let l = 0;
  const d = (u = 0, o = 0) => {
    if (o > 16) throw new Error("Invalid calculation.");
    const h = r[l++];
    let m;
    if (h === "+" || h === "-") m = (h === "-" ? -1 : 1) * d(3, o + 1);
    else if (h === "(") {
      if (m = d(0, o + 1), r[l++] !== ")") throw new Error("Invalid calculation.");
    } else if (h && /^(answer|variable)\.[a-z][a-z0-9_]{0,63}$/.test(h)) {
      const [g, b] = h.split("."), v = (g === "answer" ? i : s)[b];
      if (v != null && typeof v != "number") throw new Error("Invalid calculation.");
      m = v ?? 0;
    } else if (h && /^[0-9]+(?:\.[0-9]+)?$/.test(h)) m = Number(h);
    else throw new Error("Invalid calculation.");
    for (Re(m); l < r.length; ) {
      const g = r[l], b = g === "+" || g === "-" ? 1 : g === "*" || g === "/" ? 2 : 0;
      if (!b || b < u) break;
      l++;
      const v = d(b + 1, o + 1);
      m = a ? 1 : Re(g === "+" ? m + v : g === "-" ? m - v : g === "*" ? m * v : m / v);
    }
    return Re(m);
  }, f = d();
  if (l !== r.length) throw new Error("Invalid calculation.");
  return Math.floor(f * 1e6 + 0.5) / 1e6 || 0;
}
function as(t) {
  const i = [...t.matchAll(/(answer|variable)\.([a-z][a-z0-9_]{0,63})/g)].map((r) => ({ source: r[1], key: r[2] })), s = {}, a = {};
  for (const r of i) (r.source === "answer" ? s : a)[r.key] = 1;
  return ss(t, s, a, !0), i;
}
function is(t, i) {
  const s = JSON.parse(JSON.stringify(t));
  delete s.experiments;
  for (const a of i.copy ?? []) {
    const r = s.steps.find((l) => l.id === a.stepId);
    if (!r) throw new Error("Invalid variant.");
    r.messages = [...a.messages];
  }
  if (i.stepOrder) {
    if (i.stepOrder.length !== s.steps.length || new Set(i.stepOrder).size !== s.steps.length) throw new Error("Invalid variant.");
    s.steps = i.stepOrder.map((a) => {
      const r = s.steps.find((l) => l.id === a);
      if (!r) throw new Error("Invalid variant.");
      return r;
    });
  }
  return s;
}
function rs(t) {
  const i = [], s = new Map(t.steps.map((o, h) => [o.key, { step: o, index: h }])), a = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set([...t.steps.map((o) => o.id), ...t.endings.map((o) => o.id)]), l = new Map((t.variables ?? []).map((o) => [o.key, o.type])), d = (o, h) => i.push(gn(o, "invalid_power", h));
  for (const [o, h] of (t.flowPositions ?? []).entries())
    (!r.has(h.id) || a.has(h.id)) && d(`/flowPositions/${o}`, "Graph positions must reference unique existing nodes."), a.add(h.id);
  for (const [o, h] of (t.variables ?? []).entries()) typeof h.default == "number" && Math.abs(h.default) > ft && d(`/variables/${o}`, "Numeric variables are limited to +/- 1e12.");
  t.steps.forEach((o, h) => {
    for (const m of [...o.logic ?? [], ...(o.options ?? []).flatMap((g) => g.logic ?? [])]) m.then.action === "set_variable" && typeof m.then.value == "number" && Math.abs(m.then.value) > ft && d(`/steps/${h}/logic`, "Numeric variables are limited to +/- 1e12.");
    if (o.type === "calculated")
      try {
        for (const m of as(o.settings?.expression ?? ""))
          if (m.source === "variable")
            l.get(m.key) !== "number" && d(`/steps/${h}/settings/expression`, "Calculations reference numeric variables only.");
          else {
            const g = s.get(m.key);
            (!g || g.index >= h || !["number", "rating", "scale", "nps", "slider", "calculated"].includes(g.step.type)) && d(`/steps/${h}/settings/expression`, "Calculations reference earlier numeric answers only.");
          }
      } catch {
        d(`/steps/${h}/settings/expression`, "Use bounded arithmetic with answer.key or variable.key.");
      }
  });
  const f = (o, h, m = 0) => {
    if (m > 16) {
      d(h, "Outcome conditions may nest at most 16 levels.");
      return;
    }
    if ("all" in o || "any" in o)
      for (const g of "all" in o ? o.all : o.any) f(g, h, m + 1);
    else ((o.source ?? "answer") === "answer" ? !s.has(o.field) : o.source === "variable" && !l.has(o.field)) && d(h, "Outcome references a missing answer or variable.");
  };
  (t.outcomes ?? []).forEach((o, h) => {
    t.endings.some((m) => m.id === o.endingId) || d(`/outcomes/${h}`, "Outcome references a missing ending."), f(o.if, `/outcomes/${h}/if`);
  });
  const u = /* @__PURE__ */ new Set();
  return (t.experiments ?? []).forEach((o, h) => {
    u.has(o.id) && d(`/experiments/${h}`, "Experiment IDs must be unique."), u.add(o.id);
    const m = /* @__PURE__ */ new Set();
    o.variants.forEach((g, b) => {
      const v = `/experiments/${h}/variants/${b}`;
      `${o.id}:${g.id}`.length > 64 && d(v, "Combined experiment and variant identifier must fit 64 ASCII characters."), m.has(g.id) && d(v, "Variant IDs must be unique."), m.add(g.id);
      const N = /* @__PURE__ */ new Set();
      for (const k of g.copy ?? [])
        (!t.steps.some((p) => p.id === k.stepId) || N.has(k.stepId)) && d(v, "Copy references must be unique existing steps."), N.add(k.stepId);
      if (g.stepOrder) {
        const k = /* @__PURE__ */ new Set(["hidden", "summary", "calculated"]), p = new Set(t.steps.flatMap((x) => [...x.logic ?? [], ...(x.options ?? []).flatMap((w) => w.logic ?? [])].filter((w) => w.then.action === "jump").map((w) => "to" in w.then ? w.then.to : "")));
        t.steps.forEach((x, w) => {
          if (x.logic?.length || x.showIf || x.options?.some((T) => T.logic?.length) || x.hiddenByDefault || k.has(x.type) || p.has(x.id)) {
            g.stepOrder[w] !== x.id && d(v, "Order variants must keep branching, hidden, summary and calculated steps fixed.");
            const T = new Set(t.steps.slice(0, w).map((M) => M.id));
            g.stepOrder.slice(0, w).some((M) => !T.has(M)) && d(v, "Order variants cannot cross a dependency boundary.");
          }
        });
        try {
          is(t, g);
        } catch {
          d(v, "Step order must be an exact permutation of all steps.");
        }
      }
    });
  }), i;
}
const ls = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "campaign", "tracking", "cff_locale", "cff_theme"], os = "Cookie sources are restricted to supported attribution/preference cookies.";
function cs(t) {
  return ls.some((i) => i === t);
}
function kn(t) {
  const i = [], s = (p, x, w) => {
    i.push(gn(p, x, w));
  };
  if (!Array.isArray(t.steps) || !t.steps.length || t.steps.length > 500 || !Array.isArray(t.endings) || !t.endings.length)
    return s("", "invalid_schema", "The schema needs 1–500 steps and an ending."), i;
  const a = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), d = new Map((t.variables ?? []).map((p) => [p.key, p.type])), f = /* @__PURE__ */ new Set();
  (t.variables ?? []).forEach((p, x) => {
    f.has(p.key) && s(`/variables/${x}/key`, "duplicate_key", "Variable keys must be unique."), f.add(p.key), (p.type === "number" ? !me(p.default) : typeof p.default !== p.type) && s(`/variables/${x}/default`, "invalid_variable", "The variable default has an invalid type.");
  });
  const u = new Set(t.endings.map((p) => p.id)), o = (p, x) => {
    a.has(p) && s(x, "duplicate_id", "IDs must be globally unique."), a.add(p);
  };
  t.steps.forEach((p, x) => {
    p.type === "hidden" && p.settings?.source === "cookie" && !cs(p.settings.sourceKey ?? p.key) && s(`/steps/${x}/settings/sourceKey`, "restricted_cookie", os), r.has(p.key) && s(`/steps/${x}/key`, "duplicate_key", "Field keys must be unique."), r.set(p.key, x), l.set(p.id, x), o(p.id, `/steps/${x}/id`);
    const w = /* @__PURE__ */ new Set();
    (p.options ?? []).forEach((T, M) => {
      o(T.id, `/steps/${x}/options/${M}/id`), w.has(T.value) && s(`/steps/${x}/options/${M}/value`, "duplicate_value", "Option values must be unique."), w.add(T.value);
    });
  }), t.endings.forEach((p, x) => {
    o(p.id, `/endings/${x}/id`), (p.buttons ?? []).forEach((w, T) => o(w.id, `/endings/${x}/buttons/${T}/id`));
  }), (t.groups ?? []).forEach((p, x) => {
    o(p.id, `/groups/${x}/id`), p.stepIds.forEach((w, T) => {
      l.has(w) || s(`/groups/${x}/stepIds/${T}`, "missing_reference", "The referenced step does not exist.");
    });
  });
  const h = (p, x, w, T = 0) => {
    if (T > 64) {
      s(x, "condition_depth", "Conditions may nest at most 64 levels.");
      return;
    }
    if ("all" in p || "any" in p) {
      const C = "all" in p ? "all" : "any";
      ("all" in p ? p.all : p.any).forEach((E, B) => h(E, `${x}/${C}/${B}`, w, T + 1));
      return;
    }
    const M = p.source ?? "answer";
    M === "answer" ? r.has(p.field) ? r.get(p.field) > w && s(x + "/field", "later_reference", "This condition references a later answer.") : s(x + "/field", "missing_reference", "The referenced answer does not exist.") : M === "variable" && !d.has(p.field) && s(x + "/field", "missing_reference", "The referenced variable does not exist."), p.op === "matches" && !Bt(p.value) && s(x + "/value", "invalid_pattern", "The validation pattern is not supported.");
  }, m = (p, x) => {
    if (p.action === "set_variable") {
      const w = d.get(p.key);
      w ? (p.value !== null && typeof p.value !== w || p.operation !== "set" && (w !== "number" || typeof p.value != "number")) && s(x, "invalid_variable", "The variable action has an invalid type.") : s(x + "/key", "missing_reference", "The referenced variable does not exist.");
    } else (p.action === "end" ? u : l).has(p.to) || s(x + "/to", "missing_reference", "The navigation or visibility target does not exist.");
  }, g = /* @__PURE__ */ new Map(), b = t.steps.flatMap((p) => [...p.logic ?? [], ...(p.options ?? []).flatMap((x) => x.logic ?? [])]), v = /* @__PURE__ */ new Set([...t.steps.filter((p) => p.hiddenByDefault || p.showIf).map((p) => p.id), ...b.filter((p) => p.then.action === "hide").map((p) => p.then.to)]);
  t.steps.forEach((p, x) => {
    const w = `/steps/${x}`;
    Mn(p.type) || s(w + "/type", "unsupported_type", "This field type is not supported."), p.validation?.pattern !== void 0 && !Bt(p.validation.pattern) && s(w + "/validation/pattern", "invalid_pattern", "The validation pattern is not supported."), p.validation?.mxCheck && s(w + "/validation/mxCheck", "unsupported_validation", "MX checking is not enabled."), ["single_choice", "multi_choice"].includes(p.type) && !p.options?.length && s(w + "/options", "missing_options", "Choice fields need at least one option."), p.showIf && h(p.showIf, w + "/showIf", x - 1), [...p.logic ?? [], ...(p.options ?? []).flatMap((y) => y.logic ?? [])].forEach((y) => {
      if (y.then.action === "jump") {
        const E = g.get(p.id) ?? /* @__PURE__ */ new Set();
        E.add(y.then.to), g.set(p.id, E);
      }
    });
    const M = (y, E) => {
      y.length > 100 && s(E, "invalid_schema", "A field may have at most 100 rules."), y.forEach((B, _) => {
        h(B.if, `${E}/${_}/if`, x), m(B.then, `${E}/${_}/then`);
      });
    };
    M(p.logic ?? [], w + "/logic"), (p.options ?? []).forEach((y, E) => M(y.logic ?? [], `${w}/options/${E}/logic`)), p.options && p.options.length > 200 && s(w + "/options", "invalid_schema", "A field may have at most 200 options.");
    const C = p.validation ?? {};
    if (["rating", "scale", "nps"].includes(p.type) && (C.min !== void 0 || C.max !== void 0 || C.step !== void 0) && s(w + "/validation", "unsupported_validation", "Score fields use a fixed numeric range."), p.type === "slider") {
      const y = C.min ?? 0, E = C.max ?? 100, B = C.step ?? 1;
      (!me(y) || !me(E) || !me(B) || Math.abs(Number(y)) > 1e4 || Math.abs(Number(E)) > 1e4 || Number(y) >= Number(E) || Number(B) <= 0 || Number(B) > Number(E) - Number(y)) && s(w + "/validation", "invalid_range", "Slider bounds and increment must form a valid finite range.");
    }
    for (const [y, E] of [[C.minLength, C.maxLength], [C.minSelections, C.maxSelections], [C.min, C.max]])
      y !== void 0 && E !== void 0 && typeof y == typeof E && y > E && s(w + "/validation", "invalid_range", "Minimum must not exceed maximum.");
    if (C.step !== void 0 && (!me(C.step) || C.step <= 0) && s(w + "/validation/step", "invalid_range", "The numeric increment must be positive."), p.type !== "single_choice" && p.options?.some((y) => y.isOther) && s(w + "/options", "unsupported_other", "Other free text is only supported for single-choice fields."), t.steps[x + 1] && (v.has(p.id) || !p.logic?.some((y) => ["jump", "end"].includes(y.then.action) && "all" in y.if && !y.if.all.length))) {
      const y = g.get(p.id) ?? /* @__PURE__ */ new Set();
      y.add(t.steps[x + 1].id), g.set(p.id, y);
    }
  }), t.steps.forEach((p, x) => {
    if (i.some((M) => M.code === "duplicate_id")) return;
    const w = [...g.get(p.id) ?? []], T = /* @__PURE__ */ new Set();
    for (; w.length; ) {
      const M = w.shift();
      if (M === p.id) {
        s(`/steps/${x}/logic`, "potential_loop", "Navigation rules may revisit this step.");
        break;
      }
      T.has(M) || (T.add(M), w.push(...g.get(M) ?? []));
    }
  });
  const N = /* @__PURE__ */ new Set(), k = [0];
  for (; k.length; ) {
    const p = k.shift();
    if (N.has(p) || !t.steps[p]) continue;
    N.add(p);
    const x = t.steps[p];
    let w = !0;
    for (const T of x.logic ?? []) {
      if (T.then.action === "jump") {
        const M = l.get(T.then.to);
        M !== void 0 && k.push(M);
      }
      if ((T.then.action === "jump" || T.then.action === "end") && "all" in T.if && !T.if.all.length) {
        w = !1;
        break;
      }
    }
    for (const T of x.options ?? []) for (const M of T.logic ?? []) if (M.then.action === "jump") {
      const C = l.get(M.then.to);
      C !== void 0 && k.push(C);
    }
    (w || v.has(x.id)) && k.push(p + 1);
  }
  return t.steps.forEach((p, x) => {
    N.has(x) || s(`/steps/${x}`, "unreachable_step", "No possible navigation path reaches this step.");
  }), [...i, ...rs(t)];
}
function ht(t, i = "", s = []) {
  if (/[\x00-\x1f\x7f\\]|%(?:0[ad]|5c)/i.test(t)) return n("The address has a line break or a backslash in it.");
  if (!t || /^\/(?!\/)/.test(t)) return "";
  const a = /^https?:\/\/([^/?#]*)/i.exec(t)?.[1];
  if (a === "") return n("This is not a complete web address.");
  if (a === void 0) return n("Start the address with https://");
  if (a.includes("@")) return n("The address must not contain a user name or password.");
  if (/[{}]/.test(a)) return s.length ? "" : n("Type the website’s address in full: an answer can only fill in what comes after it.");
  let r;
  try {
    r = new URL(t.replace(/\{\{[^{}]*\}\}/g, "x"));
  } catch {
    return n("This is not a complete web address.");
  }
  return r.protocol === "http:" && !i.startsWith(`${r.origin}/`) ? n("Use an https:// address: visitors are not sent to an insecure one.") : "";
}
const It = ["all_answers", "meta_table", "form_title", "submission_id", "site_name", "date"];
function jt(t, i, s = []) {
  const a = /* @__PURE__ */ new Set([...i.steps.filter((l) => !hn(l.type)).map((l) => l.key), ...s]), r = t.flatMap((l) => [...(l ?? "").matchAll(/\{\{\s*([^{}]*?)\s*\}\}/g)].map((d) => d[1]));
  return [...new Set(r.filter((l) => {
    const d = l.split("|")[0].trim();
    return !/^meta:[a-z][a-z0-9_]*$/.test(d) && !a.has(d.replace(/^answer:/, ""));
  }))].map((l) => `{{${l}}}`);
}
function Te(t, i) {
  if (!t) return !1;
  if ("all" in t) return t.all.some((r) => Te(r, i));
  if ("any" in t) return t.any.some((r) => Te(r, i));
  if (t.op === "is_empty" || t.op === "is_not_empty") return !1;
  const { value: s } = t, a = (t.source ?? "answer") === "answer" ? i.steps.find((r) => r.key === t.field) : void 0;
  return (a?.type === "yes_no" || a?.type === "consent") && (t.op === "eq" || t.op === "neq") ? typeof s != "boolean" : t.op === "between" ? !Array.isArray(s) || s.length < 2 || s.includes("") : s == null || s === "" || Array.isArray(s) && !s.length;
}
function ds(t) {
  const i = kn(t), s = (a, r) => a.id !== r && [...a.logic ?? [], ...(a.options ?? []).flatMap((l) => l.logic ?? [])].some((l) => l.then.action === "show" && l.then.to === r);
  return t.steps.flatMap((a, r) => {
    const l = a.label || a.key, d = [], f = (o, h) => i.some((m) => m.code === o && m.path?.startsWith(h));
    (i.some((o) => o.code === "unreachable_step" && o.path === `/steps/${r}`) || a.hiddenByDefault && !t.steps.some((o) => s(o, a.id))) && d.push(P(n("“%s” is never asked: no path leads to it."), l)), (f("later_reference", `/steps/${r}/showIf`) || f("missing_reference", `/steps/${r}/showIf`)) && d.push(P(n("“%s” is shown only if an answer matches, but that answer is not given before it."), l)), [a.showIf, ...(a.logic ?? []).map((o) => o.if), ...(a.options ?? []).flatMap((o) => (o.logic ?? []).map((h) => h.if))].some((o) => Te(o, t)) && d.push(P(n("“%s” has a condition without a value to compare with."), l));
    const u = jt([...a.messages, a.helpText], t);
    return u.length && d.push(kt(l, u)), d;
  });
}
const kt = (t, i) => P(n("“%1$s” uses %2$s, but no question has that key: it stays empty."), t, i.join(", "));
function us({ schema: t, settings: i }) {
  const { admin: s = [], autoresponders: a = [] } = i.notifications ?? {}, r = [...s, ...a].filter((l) => l.enabled).flatMap((l) => {
    const d = s.includes(l), f = jt([l.subject, l.body], t, d ? [...It, "admin_link"] : It);
    return [
      ...f.length ? [kt(l.subject, f)] : [],
      ...Te(l.conditions, t) ? [P(n("“%s” has a condition without a value to compare with."), l.subject)] : []
    ];
  });
  return s.some((l) => l.enabled && l.to?.length) || r.push(n("No email goes to your team: new submissions only show in the inbox.")), r;
}
function fs(t, i = "", s = !0, a = "none") {
  const r = ds(t.schema).map((o) => ({ text: o }));
  (t.settings.spam?.captcha ?? a) === "turnstile" && !s && r.push({ text: n("Cloudflare Turnstile is on for this form but does nothing yet: add the site’s keys in Settings → ChatFlow.") });
  const { showOn: l, pages: d, elsewhere: f } = t.settings.display?.launcher ?? {};
  l === "only" && !d?.length && r.push({ text: n("Show on is set to “Only these pages”, but the list is empty. Add a page address first, or choose “All pages”.") }), (l ?? "all") !== "all" && f?.show === "button" && !(f.label?.trim() && f.url) && r.push({ text: n("The button for other pages needs a label and a link before you can publish.") });
  const u = t.settings.completion?.allowedRedirectHosts ?? [];
  return t.schema.endings.forEach((o, h) => {
    const m = o.type === "redirect" ? ht(o.url ?? "", i, u) : "";
    m && r.push({ text: P(n("%1$s: visitors will not be redirected. %2$s"), H(o, h), m) });
    for (const b of o.buttons ?? []) {
      const v = b.action === "link" ? ht(b.url ?? "", i, u) : "";
      v && r.push({ text: P(n("%1$s: the button “%2$s” will not show. %3$s"), H(o, h), b.label, v) });
    }
    const g = jt([...o.messages ?? [], o.url, ...(o.buttons ?? []).flatMap((b) => [b.label, b.url])], t.schema);
    g.length && r.push({ text: kt(H(o, h), g) });
  }), [...r, ...us(t).map((o) => ({ text: o }))];
}
const _e = A.createContext({ problems: [], readOnly: !1 });
function O({ children: t }) {
  return /* @__PURE__ */ e.jsx("fieldset", { disabled: A.useContext(_e).readOnly, className: "cf:contents", children: t });
}
function ue(t, i = !1) {
  const s = A.useId(), a = A.useContext(_e).problems.filter((r) => t && (r.path === t || !i && r.path.startsWith(`${t}.`)));
  return a.length ? {
    field: { "aria-invalid": !0, "aria-describedby": s },
    error: /* @__PURE__ */ e.jsx("p", { id: s, role: "alert", "data-problem": a.map((r) => r.path).join(" "), className: "cf:text-sm cf:text-destructive", children: [...new Set(a.map((r) => r.text))].join(" ") })
  } : { field: {}, error: null };
}
function D({ path: t, exact: i, children: s }) {
  const { field: a, error: r } = ue(t, i);
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    s?.(a),
    r
  ] });
}
function Q({ on: t }) {
  return A.useContext(_e).problems.some(t) ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(Xn, { className: "cf:size-3.5 cf:shrink-0 cf:text-destructive", "aria-hidden": "true" }),
    /* @__PURE__ */ e.jsx("span", { className: "cf:sr-only", children: n("has a field to fix") })
  ] }) : null;
}
function hs(t) {
  const i = document.querySelector(`[data-problem~="${CSS.escape(t)}"]`);
  if (!i) return;
  for (let a = i.closest("details"); a; a = a.parentElement?.closest("details") ?? null) a.open = !0;
  const s = document.querySelector(`[aria-describedby~="${CSS.escape(i.id)}"]`) ?? i;
  s === i && (i.tabIndex = -1), s.focus({ preventScroll: !0 }), s.scrollIntoView({ block: "center" });
}
function ms({ form: t, siteUrl: i, onChange: s }) {
  const { schema: a } = t, r = t.settings.completion, l = r?.defaultEndingId ?? a.endings[0]?.id ?? "", d = (o) => s({
    ...t,
    schema: { ...a, endings: a.endings.map((h) => h.id === o.id ? o : h) }
  }), f = (o) => s({
    ...t,
    settings: { ...t.settings, completion: { ...r, defaultEndingId: l, ...o } }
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
          /* @__PURE__ */ e.jsxs(c.Select, { value: l, onValueChange: (o) => f({ defaultEndingId: o }), children: [
            /* @__PURE__ */ e.jsx(D, { path: "settings.completion", children: (o) => /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: "cf-default-ending", ...o, children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }) }),
            /* @__PURE__ */ e.jsx(c.SelectContent, { children: a.endings.map((o, h) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o.id, children: H(o, h) }, o.id)) })
          ] }),
          /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("Used unless a rule chooses another ending.") })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(c.Label, { htmlFor: "cf-review", children: n("After the last question") }),
          /* @__PURE__ */ e.jsxs(c.Select, { value: r?.review ?? "off", onValueChange: (o) => f({ review: o }), children: [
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
    a.endings.map((o, h) => {
      const m = ht(o.url ?? "", i, r?.allowedRedirectHosts);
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
              disabled: a.endings.length <= 1,
              onClick: () => s(Ln(t, o.id)),
              children: /* @__PURE__ */ e.jsx(J, {})
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
            /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-ending-type-${o.id}`, children: n("Ending type") }),
            /* @__PURE__ */ e.jsxs(c.Select, { value: o.type, onValueChange: (g) => d({ ...o, type: g }), children: [
              /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: `cf-ending-type-${o.id}`, children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
              /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
                /* @__PURE__ */ e.jsx(c.SelectItem, { value: "message", children: n("Show a thank-you message") }),
                /* @__PURE__ */ e.jsx(c.SelectItem, { value: "redirect", children: n("Go to a page or WhatsApp") })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
            /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-ending-messages-${o.id}`, children: n("Messages (one per line)") }),
            /* @__PURE__ */ e.jsx(D, { path: `schema.endings.${o.id}.messages`, children: (g) => /* @__PURE__ */ e.jsx(
              c.Textarea,
              {
                id: `cf-ending-messages-${o.id}`,
                ...g,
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
              /* @__PURE__ */ e.jsx(D, { path: `schema.endings.${o.id}.url`, children: (g) => /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                /* @__PURE__ */ e.jsx(
                  c.Input,
                  {
                    id: `cf-ending-url-${o.id}`,
                    type: "url",
                    value: o.url ?? "",
                    placeholder: "https://",
                    ...g,
                    "aria-describedby": [`cf-ending-url-help-${o.id}`, g["aria-describedby"]].filter(Boolean).join(" "),
                    onChange: (b) => d({ ...o, url: b.target.value })
                  }
                ),
                m && !g["aria-invalid"] && /* @__PURE__ */ e.jsx("p", { role: "status", className: "cf:text-sm cf:text-destructive", children: P(n("Visitors will not be redirected. %s"), m) }),
                /* @__PURE__ */ e.jsx("p", { id: `cf-ending-url-help-${o.id}`, className: "cf:text-xs cf:text-muted-foreground", children: n("The submission is saved before the visitor leaves. A wa.me link opens WhatsApp with a message the visitor still sends.") })
              ] }) })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-ending-append-${o.id}`, children: n("Add answers to the link") }),
              /* @__PURE__ */ e.jsx(c.Switch, { id: `cf-ending-append-${o.id}`, checked: !!o.appendQuery, onCheckedChange: (g) => d({ ...o, appendQuery: g }) })
            ] }),
            o.appendQuery && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-ending-keys-${o.id}`, children: n("Answers to add (field keys, comma separated)") }),
              /* @__PURE__ */ e.jsx(D, { path: `schema.endings.${o.id}.queryKeys`, children: (g) => /* @__PURE__ */ e.jsx(
                c.Input,
                {
                  id: `cf-ending-keys-${o.id}`,
                  ...g,
                  value: o.queryKeys?.join(", ") ?? "",
                  onChange: (b) => d({ ...o, queryKeys: b.target.value.split(",").map((v) => v.trim()).filter(Boolean).slice(0, 100) })
                }
              ) })
            ] })
          ] })
        ] })
      ] }, o.id);
    }),
    /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", className: "cf:self-start", disabled: a.endings.length >= 20, onClick: u, children: [
      /* @__PURE__ */ e.jsx(z, {}),
      " ",
      n("Add ending")
    ] })
  ] });
}
function Ae({ label: t, value: i, validate: s, onCommit: a, help: r, path: l }) {
  const d = A.useId(), f = ue(l), [u, o] = A.useState(i), [h, m] = A.useState("");
  A.useEffect(() => {
    o(i), m("");
  }, [i]);
  const g = () => {
    if (u === i) return;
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
        "aria-invalid": h || f.error ? !0 : void 0,
        "aria-describedby": [`${d}-help`, f.field["aria-describedby"]].filter(Boolean).join(" "),
        onChange: (b) => o(b.target.value),
        onBlur: g,
        onKeyDown: (b) => {
          b.key === "Enter" && g(), b.key === "Escape" && (o(i), m(""));
        }
      }
    ),
    /* @__PURE__ */ e.jsx("p", { id: `${d}-help`, className: h ? "cf:text-xs cf:text-destructive" : "cf:text-xs cf:text-muted-foreground", children: h || r }),
    !h && f.error
  ] });
}
const gs = [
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
function Cn(t) {
  return { answer: n("Answer"), variable: n("Form variable"), hidden: n("Hidden value"), url: n("URL parameter") }[t];
}
function Ce(t) {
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
const gt = (t) => t === "is_empty" || t === "is_not_empty", ie = (t) => t === "in" || t === "not_in", De = (t) => t === "between";
function de(t) {
  return "field" in t;
}
function Ee(t) {
  return t.steps.filter((i) => !hn(i.type));
}
const pt = (t) => t?.type === "yes_no" || t?.type === "consent";
function X(t, i) {
  const s = Ee(t), a = s.find((r) => r.id === i || r.key === i) ?? s[0] ?? t.steps[0];
  return { field: a?.key ?? "field", source: "answer", op: "eq", value: pt(a) ? !0 : "" };
}
function ps(t, i) {
  return { if: { all: [X(t, i)] }, then: mn(t, "jump", i) };
}
function Sn(t, i) {
  if (Array.isArray(t)) return t.map((a) => Sn(a, i)).join(", ");
  if (typeof t == "boolean") return t ? n("Yes") : n("No");
  const s = i?.options?.find((a) => a.value === t);
  return s ? s.label : t == null ? "" : String(t);
}
function Be(t, i) {
  if ("all" in t || "any" in t) {
    const l = "all" in t ? t.all : t.any;
    return l.length ? l.map((f) => de(f) ? Be(f, i) : `(${Be(f, i)})`).join("all" in t ? ` ${n("and")} ` : ` ${n("or")} `) : n("always");
  }
  const s = t.source ?? "answer", a = s === "answer" ? i.steps.find((l) => l.key === t.field) : void 0, r = s === "answer" ? a?.label || t.field : `${Cn(s)} ${t.field}`;
  return gt(t.op) ? `${r} ${mt(t.op)}` : `${r} ${mt(t.op)} ${Sn(t.value, a)}`;
}
function bs(t, i) {
  if (t.action === "set_variable") {
    const a = t.operation === "add" ? "+" : t.operation === "subtract" ? "−" : "=";
    return `${Ce("set_variable")} ${t.key} ${a} ${String(t.value)}`;
  }
  if (t.action === "end") {
    const a = i.endings.findIndex((r) => r.id === t.to);
    return a >= 0 ? P(n("End with ending %d"), a + 1) : `${Ce("end")} ${t.to}`;
  }
  const s = i.steps.find((a) => a.id === t.to);
  return `${Ce(t.action)} ${s ? s.label || s.key : t.to}`;
}
const xs = 50;
function vs({ at: t, schema: i, rules: s, onChange: a, after: r, actions: l = ["jump", "show", "hide", "require", "unrequire", "end", "set_variable"] }) {
  const d = (f, u) => a(s.map((o, h) => h === f ? u : o));
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3", children: [
    s.map((f, u) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3 cf:rounded-md cf:border cf:p-3", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
        /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("If") }),
        /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", className: "cf:size-8", "aria-label": P(n("Remove rule %d"), u + 1), onClick: () => a(s.filter((o, h) => h !== u)), children: /* @__PURE__ */ e.jsx(J, {}) })
      ] }),
      /* @__PURE__ */ e.jsx(xe, { at: `${t}.${u}.if`, schema: i, value: f.if, onChange: (o) => d(u, { ...f, if: o }) }),
      /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("Then") }),
      /* @__PURE__ */ e.jsx(ws, { at: `${t}.${u}.then`, schema: i, value: f.then, actions: l, after: r, onChange: (o) => d(u, { ...f, then: o }) })
    ] }, u)),
    /* @__PURE__ */ e.jsx(D, { path: t, exact: !0 }),
    /* @__PURE__ */ e.jsxs(
      c.Button,
      {
        variant: "outline",
        size: "sm",
        className: "cf:self-start",
        disabled: s.length >= xs || !i.steps.length,
        onClick: () => a([...s, ps(i, r)]),
        children: [
          /* @__PURE__ */ e.jsx(z, {}),
          " ",
          n("Add rule")
        ]
      }
    )
  ] });
}
function xe({ at: t, schema: i, value: s, onChange: a, near: r, depth: l = 0 }) {
  const d = de(s) ? { all: [s] } : s, f = "any" in d ? "any" : "all", u = "any" in d ? d.any : d.all, o = (h) => a(f === "any" ? { any: h } : { all: h });
  return /* @__PURE__ */ e.jsxs("div", { className: `cf:flex cf:flex-col cf:gap-2 ${l ? "cf:rounded-md cf:border-l-2 cf:pl-3" : ""}`, children: [
    u.length > 1 && /* @__PURE__ */ e.jsxs(c.Select, { value: f, onValueChange: (h) => a(h === "any" ? { any: u } : { all: u }), children: [
      /* @__PURE__ */ e.jsx(c.SelectTrigger, { className: "cf:w-48", "aria-label": n("Applies when"), children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
      /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
        /* @__PURE__ */ e.jsx(c.SelectItem, { value: "all", children: n("All of these are true") }),
        /* @__PURE__ */ e.jsx(c.SelectItem, { value: "any", children: n("Any of these is true") })
      ] })
    ] }),
    u.map((h, m) => {
      const g = de(s) ? t : `${t}.${f}.${m}`;
      return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-start cf:gap-2", children: [
        /* @__PURE__ */ e.jsx("div", { className: "cf:min-w-0 cf:flex-1", children: de(h) ? /* @__PURE__ */ e.jsx(ys, { at: g, schema: i, value: h, onChange: (b) => o(u.map((v, N) => N === m ? b : v)) }) : /* @__PURE__ */ e.jsx(xe, { at: g, schema: i, value: h, near: r, depth: l + 1, onChange: (b) => o(u.map((v, N) => N === m ? b : v)) }) }),
        /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", className: "cf:size-8 cf:shrink-0", "aria-label": P(n("Remove condition %d"), m + 1), onClick: () => o(u.filter((b, v) => v !== m)), children: /* @__PURE__ */ e.jsx(J, {}) })
      ] }, m);
    }),
    !de(s) && /* @__PURE__ */ e.jsx(D, { path: t, exact: !0 }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-2", children: [
      /* @__PURE__ */ e.jsxs(c.Button, { variant: "ghost", size: "sm", onClick: () => o([...u, X(i, r)]), children: [
        /* @__PURE__ */ e.jsx(z, {}),
        " ",
        n("Condition")
      ] }),
      l < 2 && /* @__PURE__ */ e.jsxs(c.Button, { variant: "ghost", size: "sm", onClick: () => o([...u, { any: [X(i, r)] }]), children: [
        /* @__PURE__ */ e.jsx(z, {}),
        " ",
        n("Group")
      ] })
    ] }),
    !u.length && /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("No conditions: the rule always applies.") })
  ] });
}
function ys({ at: t, schema: i, value: s, onChange: a }) {
  const r = s.source ?? "answer", l = r === "answer" ? i.steps.find((o) => o.key === s.field) : void 0, d = l?.options?.length ? l.options : null, f = ue(`${t}.field`), u = ue(`${t}.value`);
  return (
    // Sized by the inspector it stands in, not by the window: four columns only when there is room for them.
    /* @__PURE__ */ e.jsxs("div", { className: "cf:@container cf:flex cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-1 cf:gap-2 cf:@sm:grid-cols-2 cf:@2xl:grid-cols-[8rem_minmax(0,1fr)_10rem_minmax(0,1fr)]", children: [
        /* @__PURE__ */ e.jsxs(c.Select, { value: r, onValueChange: (o) => {
          const h = o, m = h === "answer" ? Ee(i)[0]?.key : h === "variable" ? i.variables?.[0]?.key : "";
          a({ ...s, source: h, field: m ?? "", value: "" });
        }, children: [
          /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Compare"), children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
          /* @__PURE__ */ e.jsx(c.SelectContent, { children: ["answer", "variable", "hidden", "url"].map((o) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o, children: Cn(o) }, o)) })
        ] }),
        r === "answer" || r === "variable" ? /* @__PURE__ */ e.jsxs(c.Select, { value: s.field, onValueChange: (o) => a({ ...s, field: o, value: ie(s.op) || De(s.op) ? [] : r === "answer" ? X(i, o).value : "" }), children: [
          /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": r === "answer" ? n("Question") : n("Form variable"), ...f.field, children: /* @__PURE__ */ e.jsx(c.SelectValue, { placeholder: n("Choose…") }) }),
          /* @__PURE__ */ e.jsx(c.SelectContent, { children: r === "answer" ? i.steps.filter((o) => Ee(i).includes(o) || o.key === s.field).map((o) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o.key, children: o.label || o.key }, o.id)) : (i.variables ?? []).map((o) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o.key, children: o.key }, o.key)) })
        ] }) : /* @__PURE__ */ e.jsx(
          c.Input,
          {
            "aria-label": n("Name"),
            ...f.field,
            value: s.field,
            placeholder: r === "url" ? "utm_source" : "field_key",
            onChange: (o) => a({ ...s, field: o.target.value })
          }
        ),
        /* @__PURE__ */ e.jsxs(c.Select, { value: s.op, onValueChange: (o) => {
          const h = o;
          a({ ...s, op: h, value: gt(h) ? void 0 : ie(h) || De(h) ? [] : pt(l) ? !0 : "" });
        }, children: [
          /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Operator"), children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
          /* @__PURE__ */ e.jsx(c.SelectContent, { children: gs.map((o) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o, children: mt(o) }, o)) })
        ] }),
        !gt(s.op) && (De(s.op) ? /* @__PURE__ */ e.jsx("div", { className: "cf:grid cf:grid-cols-2 cf:gap-2", children: [0, 1].map((o) => /* @__PURE__ */ e.jsx(
          c.Input,
          {
            "aria-label": o ? n("To") : n("From"),
            ...u.field,
            value: String((Array.isArray(s.value) ? s.value : [])[o] ?? ""),
            onChange: (h) => {
              const m = [...Array.isArray(s.value) ? s.value : [], "", ""].slice(0, 2);
              m[o] = bt(h.target.value), a({ ...s, value: m });
            }
          },
          o
        )) }) : d && !ie(s.op) ? /* @__PURE__ */ e.jsxs(c.Select, { value: String(s.value ?? ""), onValueChange: (o) => a({ ...s, value: o }), children: [
          /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Value"), ...u.field, children: /* @__PURE__ */ e.jsx(c.SelectValue, { placeholder: n("Choose…") }) }),
          /* @__PURE__ */ e.jsx(c.SelectContent, { children: d.map((o) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o.value, children: o.label }, o.id)) })
        ] }) : pt(l) && !ie(s.op) ? /* @__PURE__ */ e.jsxs(c.Select, { value: typeof s.value == "boolean" ? String(s.value) : "", onValueChange: (o) => a({ ...s, value: o === "true" }), children: [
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
            placeholder: ie(s.op) ? n("a, b, c") : "",
            onChange: (o) => a({
              ...s,
              value: ie(s.op) ? o.target.value.split(",").map((h) => h.trim()).filter(Boolean) : bt(o.target.value)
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
function ws({ at: t, schema: i, value: s, actions: a, after: r, onChange: l }) {
  const d = (o) => {
    o === "set_variable" ? l({ action: o, key: i.variables?.[0]?.key ?? "", operation: "set", value: "" }) : o !== "end" && "to" in s && s.action !== "end" ? l({ action: o, to: s.to }) : l(mn(i, o, r));
  }, { field: f, error: u } = ue(t);
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-1 cf:gap-2 cf:sm:grid-cols-[10rem_minmax(0,1fr)]", children: [
      /* @__PURE__ */ e.jsxs(c.Select, { value: s.action, onValueChange: (o) => d(o), children: [
        /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Action"), children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
        /* @__PURE__ */ e.jsx(c.SelectContent, { children: a.map((o) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o, children: Ce(o) }, o)) })
      ] }),
      s.action === "set_variable" ? /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-3 cf:gap-2", children: [
        /* @__PURE__ */ e.jsxs(c.Select, { value: s.key, onValueChange: (o) => l({ ...s, key: o }), children: [
          /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Form variable"), ...f, children: /* @__PURE__ */ e.jsx(c.SelectValue, { placeholder: n("Form variable") }) }),
          /* @__PURE__ */ e.jsx(c.SelectContent, { children: (i.variables ?? []).map((o) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o.key, children: o.key }, o.key)) })
        ] }),
        /* @__PURE__ */ e.jsxs(c.Select, { value: s.operation, onValueChange: (o) => l({ ...s, operation: o }), children: [
          /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Operation"), children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
          /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
            /* @__PURE__ */ e.jsx(c.SelectItem, { value: "set", children: n("to") }),
            /* @__PURE__ */ e.jsx(c.SelectItem, { value: "add", children: n("plus") }),
            /* @__PURE__ */ e.jsx(c.SelectItem, { value: "subtract", children: n("minus") })
          ] })
        ] }),
        /* @__PURE__ */ e.jsx(c.Input, { "aria-label": n("Value"), value: String(s.value ?? ""), onChange: (o) => l({ ...s, value: bt(o.target.value) }) })
      ] }) : /* @__PURE__ */ e.jsxs(c.Select, { value: s.to, onValueChange: (o) => l({ ...s, to: o }), children: [
        /* @__PURE__ */ e.jsx(c.SelectTrigger, { "aria-label": n("Target"), ...f, children: /* @__PURE__ */ e.jsx(c.SelectValue, { placeholder: n("Choose…") }) }),
        /* @__PURE__ */ e.jsx(c.SelectContent, { children: s.action === "end" ? i.endings.map((o, h) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o.id, children: H(o, h) }, o.id)) : i.steps.map((o) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o.id, children: o.label || o.key }, o.id)) })
      ] })
    ] }),
    u
  ] });
}
const js = () => [
  { value: "all", label: n("All pages") },
  { value: "only", label: n("Only these pages") },
  { value: "except", label: n("All pages except these") }
], ks = () => n("/ is the homepage, /pricing is one page, /blog/* is /blog and everything under it. Each language has its own address: add both /pricing and /en/pricing."), Cs = () => [
  { value: "nothing", label: n("Nothing") },
  { value: "button", label: n("Custom button") }
], Ss = () => [
  { value: "whatsapp", label: n("WhatsApp") },
  { value: "phone", label: n("Phone") },
  { value: "email", label: n("Email") },
  { value: "chat", label: n("Chat bubble") },
  { value: "none", label: n("No icon, show the label") }
], Ns = 80, Ts = () => n("With an icon, visitors see the label when they point at the button, and screen readers read it out."), Es = () => n("For example https://wa.me/6281234567890, tel:+6281234567890, mailto:hello@example.com, or a page on this site such as /contact.");
function Bs(t) {
  return !t || /^(?:\/(?!\/)[^\\\s\x00-\x1f]*|https:\/\/[^/?#\s@\\]+(?:[/?#][^\s\\\x00-\x1f]*)?|mailto:[^\s\\\x00-\x1f]+|tel:[+0-9().\s-]{3,40})$/i.test(t) ? "" : n("This link can’t be used. Start it with https://, tel: or mailto:, or with / for a page on this site.");
}
const _t = 100, Is = 500;
function _s(t) {
  const i = t.trim(), s = i.replace(/^https?:\/\/[^/?#]+/i, ""), a = s.replace(/[?#].*$/s, "") || (s === i ? "" : "/");
  return a.length > Is || !/^\/(?!\/)[^*\\\x00-\x1f]*$/.test(a.replace(/\/\*\/*$/, "/")) ? null : a.replace(/\/+$/, "") || "/";
}
function As(t) {
  const i = /* @__PURE__ */ new Set();
  for (const s of t.split(`
`).filter((a) => a.trim())) {
    const a = _s(s);
    if (!a) return { pages: [], problem: P(n("“%s” is not a page address. Write it like /pricing or /blog/*, or paste the full link."), s.trim()) };
    i.add(a);
  }
  return i.size > _t ? { pages: [], problem: P(n("The list can hold up to %d pages."), _t) } : { pages: [...i], problem: "" };
}
function $s(t) {
  const i = /^([+-])(\d{2}):(\d{2})$/.exec(t);
  return i ? (i[1] === "-" ? -1 : 1) * (Number(i[2]) * 60 + Number(i[3])) : null;
}
function xt(t, i) {
  const s = $s(t);
  if (s !== null) return s;
  try {
    const a = Object.fromEntries(
      new Intl.DateTimeFormat("en-US", { timeZone: t, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" }).formatToParts(new Date(i)).map((l) => [l.type, l.value])
    ), r = Date.UTC(Number(a.year), Number(a.month) - 1, Number(a.day), Number(a.hour), Number(a.minute), Number(a.second));
    return Math.round((r - Math.floor(i / 1e3) * 1e3) / 6e4);
  } catch {
    return 0;
  }
}
function Ms(t, i = "UTC") {
  const s = t ? Date.parse(t) : NaN;
  return Number.isNaN(s) ? "" : new Date(s + xt(i, s) * 6e4).toISOString().slice(0, 16);
}
function Ps(t, i = "UTC") {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(t)) return null;
  const s = Date.parse(`${t}:00Z`);
  if (Number.isNaN(s)) return null;
  let a = s - xt(i, s) * 6e4;
  return a = s - xt(i, a) * 6e4, new Date(a).toISOString().replace(".000Z", "Z");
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
function Ls(t) {
  const i = [
    { label: n("Basic"), types: ["statement", "short_text", "long_text", "email", "phone", "number", "date"] },
    { label: n("Choices"), types: ["single_choice", "multi_choice", "yes_no", "consent"] },
    { label: n("Ratings"), types: ["rating", "scale", "nps", "slider"] },
    { label: n("Advanced"), types: ["address", "media", "file_upload", "calculated", "hidden", "summary"] }
  ], s = new Set(i.flatMap((a) => a.types));
  return [
    ...i.map((a) => ({ ...a, types: a.types.filter((r) => t.includes(r)) })),
    { label: n("Other"), types: t.filter((a) => !s.has(a)) }
  ].filter((a) => a.types.length > 0);
}
function Nn(t) {
  return !["statement", "summary", "media", "hidden", "calculated"].includes(t);
}
const ye = ["short_text", "long_text", "email", "phone"];
function Rs() {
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
    { path: "validation.minLength", label: n("Minimum length"), kind: "number", section: "validation", min: 0, types: ye },
    { path: "validation.maxLength", label: n("Maximum length"), kind: "number", section: "validation", min: 0, max: 1e5, types: ye },
    {
      path: "validation.format",
      label: n("Format"),
      kind: "select",
      section: "validation",
      types: ye,
      fallback: "text",
      options: () => [{ value: "text", label: n("Any text") }, { value: "url", label: n("URL") }, { value: "email", label: n("Email address") }]
    },
    { path: "validation.pattern", label: n("Custom pattern (regular expression)"), kind: "text", section: "validation", types: ye },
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
function Se(t, i) {
  return Rs().filter((s) => s.section === i && (s.types === "all" || (s.types === "input" ? Nn(t) : s.types.includes(t))));
}
function St(t, i) {
  return i.split(".").reduce((s, a) => s && typeof s == "object" ? s[a] : void 0, t);
}
function Ds(t, i, s) {
  const a = i.split("."), r = (l, d) => {
    const f = { ...l ?? {} }, u = a[d];
    if (d === a.length - 1)
      s === void 0 || s === "" ? delete f[u] : f[u] = s;
    else {
      const o = r(f[u], d + 1);
      o && Object.keys(o).length ? f[u] = o : delete f[u];
    }
    return f;
  };
  return r(t, 0);
}
const re = "__inherit";
function Ne({ target: t, setting: i, at: s, onChange: a }) {
  const r = A.useId(), l = s ? `${s}.${i.path}` : i.path, { field: d, error: f } = ue(l), u = St(t, i.path), o = u ?? i.fallback, h = (k) => a(Ds(t, i.path, k)), m = i.help?.(), g = i.inherited?.(), b = g === void 0 ? "" : typeof g == "boolean" ? g ? n("Yes") : n("No") : i.options?.().find((k) => k.value === g)?.label ?? String(g), v = P(n("Site default (%s)"), b || n("empty"));
  if (i.kind === "toggle" && i.inherited)
    return /* @__PURE__ */ e.jsx(At, { id: r, label: i.label, help: m, error: f, children: /* @__PURE__ */ e.jsxs(c.Select, { value: u === void 0 ? re : u ? "on" : "off", onValueChange: (k) => h(k === re ? void 0 : k === "on"), children: [
      /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: r, ...d, children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
      /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
        /* @__PURE__ */ e.jsx(c.SelectItem, { value: re, children: v }),
        /* @__PURE__ */ e.jsx(c.SelectItem, { value: "on", children: n("Yes") }),
        /* @__PURE__ */ e.jsx(c.SelectItem, { value: "off", children: n("No") })
      ] })
    ] }) });
  if (i.kind === "toggle") {
    const k = i.invert ? o === !1 : !!o;
    return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-start cf:justify-between cf:gap-4", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1", children: [
        /* @__PURE__ */ e.jsx(c.Label, { htmlFor: r, children: i.label }),
        m && /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: m }),
        f
      ] }),
      /* @__PURE__ */ e.jsx(c.Switch, { id: r, ...d, checked: k, onCheckedChange: (p) => h(i.invert ? !p : p) })
    ] });
  }
  if (i.kind === "checklist") {
    const k = Array.isArray(o) ? o : [];
    return /* @__PURE__ */ e.jsxs("fieldset", { className: "cf:flex cf:flex-col cf:gap-2", children: [
      /* @__PURE__ */ e.jsx("legend", { className: "cf:mb-1 cf:text-sm cf:font-medium", children: i.label }),
      i.options?.().map((p) => /* @__PURE__ */ e.jsxs("label", { className: "cf:flex cf:items-center cf:gap-2 cf:text-sm", children: [
        /* @__PURE__ */ e.jsx(
          c.Checkbox,
          {
            checked: k.includes(p.value),
            onCheckedChange: (x) => h(x ? [...k.filter((w) => w !== p.value), p.value] : k.filter((w) => w !== p.value))
          }
        ),
        p.label
      ] }, p.value)),
      f
    ] });
  }
  if (i.kind === "link")
    return /* @__PURE__ */ e.jsx(Ae, { label: i.label, path: l, value: String(u ?? ""), validate: (k) => i.validate?.(k.trim()) ?? "", onCommit: (k) => h(k.trim()), ...m ? { help: m } : {} });
  const N = i.inherited ? v : i.fallback !== void 0 && typeof i.fallback != "object" ? String(i.fallback) : void 0;
  return /* @__PURE__ */ e.jsx(At, { id: r, label: i.label, help: m, error: f, children: i.kind === "select" ? /* @__PURE__ */ e.jsxs(c.Select, { value: u === void 0 && i.inherited ? re : String(o ?? ""), onValueChange: (k) => h(k === re ? void 0 : k), children: [
    /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: r, ...d, children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
    /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
      i.inherited && /* @__PURE__ */ e.jsx(c.SelectItem, { value: re, children: v }),
      i.options?.().map((k) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: k.value, children: k.label }, k.value))
    ] })
  ] }) : i.kind === "textarea" ? /* @__PURE__ */ e.jsx(c.Textarea, { id: r, ...d, rows: 3, value: String(u ?? ""), placeholder: N, onChange: (k) => h(k.target.value) }) : i.kind === "pages" ? /* @__PURE__ */ e.jsx(Fs, { id: r, field: d, pages: Array.isArray(u) ? u : [], onChange: h }) : i.kind === "number" ? /* @__PURE__ */ e.jsx(qs, { id: r, field: d, value: typeof u == "number" ? u : void 0, placeholder: N, min: i.min, max: i.max, onChange: h }) : i.kind === "datetime" ? /* @__PURE__ */ e.jsx(
    c.Input,
    {
      id: r,
      ...d,
      type: "datetime-local",
      value: Ms(typeof u == "string" ? u : null, i.timezone),
      onChange: (k) => h(Ps(k.target.value, i.timezone) ?? void 0)
    }
  ) : i.kind === "list" ? /* @__PURE__ */ e.jsx(
    c.Input,
    {
      id: r,
      ...d,
      value: Array.isArray(u) ? u.join(", ") : "",
      onChange: (k) => h(k.target.value.split(",").map((p) => p.trim()).filter(Boolean))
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
        onChange: (k) => h(k.target.value)
      }
    ),
    /* @__PURE__ */ e.jsx(c.Input, { id: r, ...d, value: String(u ?? ""), placeholder: N ?? n("Default"), onChange: (k) => h(k.target.value) })
  ] }) : /* @__PURE__ */ e.jsx(
    c.Input,
    {
      id: r,
      ...d,
      type: i.kind === "date" ? "date" : "text",
      value: String(u ?? ""),
      placeholder: N,
      maxLength: i.max,
      onChange: (k) => h(i.upper ? k.target.value.toUpperCase() : k.target.value)
    }
  ) });
}
function At({ id: t, label: i, help: s, error: a, children: r }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(c.Label, { htmlFor: t, children: i }),
    r,
    s && /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: s }),
    a
  ] });
}
function Fs({ id: t, field: i, pages: s, onChange: a }) {
  const r = s.join(`
`), [l, d] = A.useState(r), [f, u] = A.useState("");
  A.useEffect(() => {
    d(r), u("");
  }, [r]);
  const o = () => {
    const h = As(l);
    u(h.problem), !h.problem && (d(h.pages.join(`
`)), h.pages.join(`
`) !== r && a(h.pages.length ? h.pages : void 0));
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
        ...f ? { "aria-invalid": !0, "aria-describedby": `${t}-problem` } : {},
        onChange: (h) => d(h.target.value),
        onBlur: o
      }
    ),
    f && /* @__PURE__ */ e.jsx("p", { id: `${t}-problem`, role: "alert", className: "cf:text-xs cf:text-destructive", children: f })
  ] });
}
function qs({ id: t, field: i, value: s, placeholder: a, min: r, max: l, onChange: d }) {
  const [f, u] = A.useState(s === void 0 ? "" : String(s));
  return A.useEffect(() => u(s === void 0 ? "" : String(s)), [s]), /* @__PURE__ */ e.jsx(
    c.Input,
    {
      id: t,
      ...i,
      type: "number",
      inputMode: "decimal",
      value: f,
      placeholder: a,
      min: r,
      max: l,
      onChange: (o) => {
        u(o.target.value), o.target.value === "" ? d(void 0) : Number.isFinite(Number(o.target.value)) && d(Number(o.target.value));
      }
    }
  );
}
const Us = /^[a-z][a-z0-9_]{0,63}$/, Fe = 200;
function Os({ step: t, tab: i, onTab: s, schema: a, reservedValues: r, onChange: l, onRenameKey: d, onRenameOption: f, actions: u }) {
  const o = Nn(t.type), h = Se(t.type, "validation"), m = `schema.steps.${t.id}`, g = (b) => /* @__PURE__ */ e.jsx(Q, { on: (v) => v.stepId === t.id && v.part === b });
  return /* @__PURE__ */ e.jsxs(c.Card, { className: "cf:gap-4", children: [
    /* @__PURE__ */ e.jsxs(c.CardHeader, { className: "cf:flex cf:flex-row cf:items-start cf:justify-between cf:gap-2", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:min-w-0", children: [
        /* @__PURE__ */ e.jsx(c.CardTitle, { className: "cf:truncate", children: t.label || t.key }),
        /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: Ct(t.type) }),
        /* @__PURE__ */ e.jsx(D, { path: `${m}.type` })
      ] }),
      /* @__PURE__ */ e.jsx(O, { children: u })
    ] }),
    /* @__PURE__ */ e.jsx(c.CardContent, { children: /* @__PURE__ */ e.jsxs(c.Tabs, { value: i, onValueChange: s, children: [
      /* @__PURE__ */ e.jsxs(c.TabsList, { className: "cf:justify-start!", children: [
        /* @__PURE__ */ e.jsxs(c.TabsTrigger, { value: "content", children: [
          n("Content"),
          g("content")
        ] }),
        h.length > 0 && /* @__PURE__ */ e.jsxs(c.TabsTrigger, { value: "validation", children: [
          n("Validation"),
          g("validation")
        ] }),
        /* @__PURE__ */ e.jsxs(c.TabsTrigger, { value: "logic", children: [
          n("Rules"),
          (t.logic?.length ?? 0) + (t.showIf ? 1 : 0) ? ` · ${(t.logic?.length ?? 0) + (t.showIf ? 1 : 0)}` : "",
          g("logic")
        ] }),
        /* @__PURE__ */ e.jsxs(c.TabsTrigger, { value: "advanced", children: [
          n("Advanced"),
          g("advanced")
        ] })
      ] }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "logic", className: "cf:mt-4 cf:flex cf:flex-col cf:gap-3", children: /* @__PURE__ */ e.jsxs(O, { children: [
        /* @__PURE__ */ e.jsx(Vs, { step: t, schema: a, onChange: l }),
        /* @__PURE__ */ e.jsx("h3", { className: "cf:mt-2 cf:text-sm cf:font-medium", children: n("After the answer") }),
        /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("Rules run after this question is answered, in order. A choice can also lead somewhere on its own (Content → option → More).") }),
        /* @__PURE__ */ e.jsx(vs, { at: `${m}.logic`, schema: a, rules: t.logic ?? [], after: t.id, onChange: (b) => l({ ...t, logic: b }) })
      ] }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "content", className: "cf:mt-4 cf:flex cf:flex-col cf:gap-4", children: /* @__PURE__ */ e.jsxs(O, { children: [
        /* @__PURE__ */ e.jsx(zs, { step: t, onChange: l }),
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
        Se(t.type, "content").map((b) => /* @__PURE__ */ e.jsx(Ne, { at: m, target: t, setting: b, onChange: l }, b.path)),
        (t.type === "single_choice" || t.type === "multi_choice") && /* @__PURE__ */ e.jsx(Hs, { step: t, schema: a, reservedValues: r, onChange: l, onRenameOption: f }),
        ["rating", "scale", "nps"].includes(t.type) && /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("Rating: 1–5, scale: 1–10, NPS: 0–10. Answers are stored as numbers.") })
      ] }) }),
      h.length > 0 && /* @__PURE__ */ e.jsx(c.TabsContent, { value: "validation", className: "cf:mt-4 cf:flex cf:flex-col cf:gap-4", children: /* @__PURE__ */ e.jsx(O, { children: h.map((b) => /* @__PURE__ */ e.jsx(Ne, { at: m, target: t, setting: b, onChange: l }, `${b.path}-${b.label}`)) }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "advanced", className: "cf:mt-4 cf:flex cf:flex-col cf:gap-4", children: /* @__PURE__ */ e.jsxs(O, { children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-label-${t.id}`, children: n("Label") }),
          /* @__PURE__ */ e.jsx(D, { path: `${m}.label`, children: (b) => /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsx(c.Input, { id: `cf-label-${t.id}`, ...b, value: t.label, onChange: (v) => l({ ...t, label: v.target.value }) }),
            /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("How the question is named in the inbox, exports and emails. Follows the first message until you change it.") })
          ] }) })
        ] }),
        /* @__PURE__ */ e.jsx(
          Ae,
          {
            label: n("Field key"),
            path: `${m}.key`,
            value: t.key,
            onCommit: d,
            validate: (b) => Us.test(b) ? a.steps.some((v) => v.id !== t.id && v.key === b) ? n("Another field already uses this key.") : "" : n("Start with a lowercase letter; use only lowercase letters, numbers and underscores (64 max)."),
            help: n("Applied when you leave the field. Rules, merge tags, formulas and notifications that use the old key are updated.")
          }
        ),
        Se(t.type, "advanced").map((b) => /* @__PURE__ */ e.jsx(Ne, { at: m, target: t, setting: b, onChange: l }, b.path))
      ] }) })
    ] }) })
  ] });
}
function Vs({ step: t, schema: i, onChange: s }) {
  const a = i.steps.findIndex((u) => u.id === t.id), r = i.steps.filter((u, o) => o < a || Rn(t.showIf, u.key)), l = { ...i, steps: r }, d = Ee(l).at(-1)?.id, f = (u) => s(Dn(t, u));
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
function zs({ step: t, onChange: i }) {
  const s = (a) => i(Fn(t, a));
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3", children: [
    t.messages.map((a, r) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
        /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-message-${t.id}-${r}`, children: t.messages.length > 1 ? P(n("Message %d"), r + 1) : n("Bot message") }),
        t.messages.length > 1 && /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "sm", className: "cf:h-7 cf:text-destructive", "aria-label": P(n("Remove message %d"), r + 1), onClick: () => s(t.messages.filter((l, d) => d !== r)), children: n("Remove") })
      ] }),
      /* @__PURE__ */ e.jsx(D, { path: `schema.steps.${t.id}.messages.${r}`, children: (l) => /* @__PURE__ */ e.jsx(
        c.Textarea,
        {
          id: `cf-message-${t.id}-${r}`,
          ...l,
          rows: 2,
          value: a,
          onChange: (d) => s(t.messages.map((f, u) => u === r ? d.target.value : f))
        }
      ) })
    ] }, r)),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between cf:gap-2", children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("Use {{field_key}} to repeat an earlier answer.") }),
      /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", size: "sm", disabled: t.messages.length >= 20, onClick: () => s([...t.messages, ""]), children: [
        /* @__PURE__ */ e.jsx(z, {}),
        " ",
        n("Add message")
      ] })
    ] })
  ] });
}
function Hs({ step: t, schema: i, reservedValues: s, onChange: a, onRenameOption: r }) {
  const l = t.options ?? [], [d, f] = A.useState(""), u = (g) => a({ ...t, options: g }), o = () => [...s, ...l.map((g) => g.value)], h = () => {
    const g = P(n("Option %d"), l.length + 1);
    u([...l, Tt(Et(g, o()), g)]);
  }, m = () => {
    const g = o(), b = d.split(`
`).map((v) => v.trim()).filter(Boolean).slice(0, Fe - l.length).map((v) => {
      const N = Et(v, g);
      return g.push(N), Tt(N, v);
    });
    u([...l, ...b]), f("");
  };
  return /* @__PURE__ */ e.jsxs("fieldset", { className: "cf:flex cf:flex-col cf:gap-3", children: [
    /* @__PURE__ */ e.jsx("legend", { className: "cf:mb-1 cf:text-sm cf:font-medium", children: n("Options") }),
    /* @__PURE__ */ e.jsx(D, { path: `schema.steps.${t.id}.options`, exact: !0 }),
    /* @__PURE__ */ e.jsx(c.SortableList, { items: l, getId: (g) => g.id, getLabel: (g) => g.label, onReorder: (g) => u(g), children: (g, { handle: b, index: v }) => {
      const N = `schema.steps.${t.id}.options.${g.id}`, k = (p) => u(l.map((x) => x.id === g.id ? { ...x, ...p } : x));
      return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2 cf:rounded-md cf:border cf:p-3", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:gap-2", children: [
          /* @__PURE__ */ e.jsx(c.SortableHandle, { ...b, label: P(n("Move %s"), g.label) }),
          /* @__PURE__ */ e.jsx("div", { className: "cf:min-w-0 cf:flex-1", children: /* @__PURE__ */ e.jsx(D, { path: `${N}.label`, children: (p) => /* @__PURE__ */ e.jsx(c.Input, { "aria-label": P(n("Option %d"), v + 1), ...p, value: g.label, onChange: (x) => k({ label: x.target.value }) }) }) }),
          /* @__PURE__ */ e.jsx(
            c.Button,
            {
              variant: "ghost",
              size: "icon",
              className: "cf:size-8 cf:shrink-0",
              "aria-label": P(n("Remove %s"), g.label || P(n("Option %d"), v + 1)),
              disabled: l.length <= 1,
              onClick: () => u(l.filter((p) => p.id !== g.id)),
              children: /* @__PURE__ */ e.jsx(J, {})
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("details", { className: "cf:text-sm", children: [
          /* @__PURE__ */ e.jsx("summary", { className: "cf:cursor-pointer cf:text-muted-foreground", children: n("More") }),
          /* @__PURE__ */ e.jsxs("div", { className: "cf:mt-2 cf:flex cf:flex-col cf:gap-3", children: [
            /* @__PURE__ */ e.jsx(
              Ae,
              {
                label: n("Stored value"),
                path: `${N}.value`,
                value: g.value,
                onCommit: (p) => r(g.id, p),
                validate: (p) => p.trim() ? p.length > 255 ? n("Use 255 characters or fewer.") : l.some((x) => x.id !== g.id && x.value === p) || s.includes(p) ? n("Another option already uses this value.") : "" : n("Enter a stored value."),
                help: n("What exports and rules see. Rules that compare against it are updated.")
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-2 cf:gap-2", children: [
              /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
                /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-emoji-${g.id}`, children: n("Emoji") }),
                /* @__PURE__ */ e.jsx(D, { path: `${N}.emoji`, children: (p) => /* @__PURE__ */ e.jsx(c.Input, { id: `cf-emoji-${g.id}`, ...p, value: g.emoji ?? "", onChange: (x) => k({ emoji: x.target.value }) }) })
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
                /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-reaction-${g.id}`, children: n("Reaction text") }),
                /* @__PURE__ */ e.jsx(D, { path: `${N}.reaction`, children: (p) => /* @__PURE__ */ e.jsx(c.Input, { id: `cf-reaction-${g.id}`, ...p, value: g.reaction ?? "", onChange: (x) => k({ reaction: x.target.value }) }) })
              ] })
            ] }),
            /* @__PURE__ */ e.jsxs("label", { className: "cf:flex cf:items-center cf:gap-2", children: [
              /* @__PURE__ */ e.jsx(c.Checkbox, { checked: !!g.isExclusive, onCheckedChange: (p) => k({ isExclusive: p }) }),
              n("Exclusive (none of the above)")
            ] }),
            /* @__PURE__ */ e.jsx(
              Ks,
              {
                option: g,
                step: t,
                schema: i,
                onChange: (p) => k({ logic: p })
              }
            ),
            t.type === "single_choice" && /* @__PURE__ */ e.jsxs("label", { className: "cf:flex cf:items-center cf:gap-2", children: [
              /* @__PURE__ */ e.jsx(c.Checkbox, { checked: !!g.isOther, onCheckedChange: (p) => k({ isOther: p }) }),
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
      /* @__PURE__ */ e.jsx(c.Textarea, { id: `cf-bulk-${t.id}`, rows: 3, value: d, onChange: (g) => f(g.target.value) }),
      /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: !d.trim() || l.length >= Fe, onClick: m, children: n("Add these options") })
    ] })
  ] });
}
function Ks({ option: t, step: i, schema: s, onChange: a }) {
  const r = t.logic ?? [], l = r.length === 1 ? r[0] : null, d = l && "all" in l.if && l.if.all.length === 0 && l.then.action === "jump" ? l.then.to : "", f = `schema.steps.${i.id}.options.${t.id}.logic`;
  if (r.length && !d)
    return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: P(n("This choice has %d rules of its own."), r.length) }),
      /* @__PURE__ */ e.jsx(D, { path: f })
    ] });
  const u = s.steps.slice(s.steps.findIndex((o) => o.id === i.id) + 1);
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-path-${t.id}`, children: n("When chosen, continue to") }),
    /* @__PURE__ */ e.jsxs(c.Select, { value: d || "next", onValueChange: (o) => a(o === "next" ? [] : [{ if: { all: [] }, then: { action: "jump", to: o } }]), children: [
      /* @__PURE__ */ e.jsx(D, { path: f, children: (o) => /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: `cf-path-${t.id}`, ...o, children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }) }),
      /* @__PURE__ */ e.jsxs(c.SelectContent, { children: [
        /* @__PURE__ */ e.jsx(c.SelectItem, { value: "next", children: n("The next question") }),
        u.map((o) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: o.id, children: o.label || o.key }, o.id))
      ] })
    ] })
  ] });
}
function Ws(t) {
  return t.runtimeUrl || `${t.pluginUrl}build/runtime/runtime.js`;
}
function Ys(t, i) {
  const s = t.settings.sessions ?? {};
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
        savePartial: s.savePartial ?? !0,
        resumeEnabled: s.resumeEnabled ?? !0,
        resumePrompt: s.resumePrompt ?? !0,
        resumeDays: s.resumeDays ?? 30,
        storageNotice: s.storageNotice ?? !1
      },
      completion: { review: t.settings.completion?.review ?? "off" },
      language: t.settings.language ?? "site"
    },
    features: { ...i.features, engagement: !1 }
  };
}
function Js(t) {
  typeof t == "function" ? t() : t?.unmount ? t.unmount() : t?.destroy?.();
}
function $t({ form: t, config: i, height: s = 560 }) {
  const a = A.useRef(null), [r, l] = A.useState(""), [d, f] = A.useState(0), { flowPositions: u, ...o } = t.schema, h = JSON.stringify({ title: t.title, schema: o, settings: t.settings });
  return A.useEffect(() => {
    let m, g = !0;
    const b = window.setTimeout(async () => {
      try {
        const v = await import(
          /* @vite-ignore */
          Ws(i)
        );
        if (!g || !a.current) return;
        a.current.replaceChildren(), m = v.mountRuntime(a.current, {
          form: Ys(t, i),
          preview: !0,
          locale: i.locale,
          context: { now: (/* @__PURE__ */ new Date()).toISOString(), ...t.settings.completion?.defaultEndingId ? { defaultEndingId: t.settings.completion.defaultEndingId } : {} }
        }), l("");
      } catch (v) {
        g && l(Ie(v));
      }
    }, 500);
    return () => {
      g = !1, window.clearTimeout(b), Js(m);
    };
  }, [h, d, i]), /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: n("Preview: answers are not sent or saved.") }),
      /* @__PURE__ */ e.jsxs(c.Button, { variant: "ghost", size: "sm", onClick: () => f((m) => m + 1), children: [
        /* @__PURE__ */ e.jsx(Jn, {}),
        " ",
        n("Start over")
      ] })
    ] }),
    r && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", role: "alert", children: r }),
    /* @__PURE__ */ e.jsx("div", { ref: a, "data-testid": "chat-preview", className: "cf:overflow-auto cf:rounded-lg cf:border cf:bg-background", style: { height: s } })
  ] });
}
function Gs({ form: t, onChange: i, onOpenStep: s }) {
  const { schema: a } = t, r = A.useMemo(() => kn(a), [a]), l = (h) => i({ ...t, schema: { ...a, ...h } }), d = a.variables ?? [], f = a.outcomes ?? [], u = (h) => P(n("if %1$s: %2$s"), Be(h.if, a), bs(h.then, a)), o = a.steps.flatMap((h) => [
    ...h.showIf ? [{ step: h, option: "", text: P(n("only if %s"), Be(h.showIf, a)) }] : [],
    ...(h.logic ?? []).map((m) => ({ step: h, option: "", text: u(m) })),
    ...(h.options ?? []).flatMap((m) => (m.logic ?? []).map((g) => ({ step: h, option: m.label, text: u(g) })))
  ]);
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    r.length > 0 && /* @__PURE__ */ e.jsxs(c.Card, { className: "cf:border-amber-500/50", children: [
      /* @__PURE__ */ e.jsx(c.CardHeader, { children: /* @__PURE__ */ e.jsx(c.CardTitle, { children: P(n("%d problems to check"), r.length) }) }),
      /* @__PURE__ */ e.jsx(c.CardContent, { children: /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-1 cf:text-sm", children: r.slice(0, 20).map((h, m) => {
        const g = /^\/steps\/(\d+)/.exec(h.path ?? ""), b = g ? a.steps[Number(g[1])] : void 0;
        return /* @__PURE__ */ e.jsxs("li", { children: [
          b ? /* @__PURE__ */ e.jsx("button", { type: "button", className: "cf:underline cf:underline-offset-4", onClick: () => s(b.id), children: b.label || b.key }) : null,
          b ? ": " : "",
          h.message
        ] }, m);
      }) }) })
    ] }),
    /* @__PURE__ */ e.jsxs(c.Card, { children: [
      /* @__PURE__ */ e.jsxs(c.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(c.CardTitle, { children: n("Rules") }),
        /* @__PURE__ */ e.jsx(c.CardDescription, { children: n("When a question is asked, and what happens after its answer. Edit them on the question, under Rules.") })
      ] }),
      /* @__PURE__ */ e.jsx(c.CardContent, { children: o.length ? /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-2 cf:text-sm", children: o.map(({ step: h, option: m, text: g }, b) => /* @__PURE__ */ e.jsxs("li", { className: "cf:flex cf:flex-wrap cf:items-baseline cf:gap-x-2", children: [
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "cf:font-medium cf:underline-offset-4 cf:hover:underline", onClick: () => s(h.id), children: h.label || h.key }),
        m && /* @__PURE__ */ e.jsx(c.Badge, { variant: "outline", children: m }),
        /* @__PURE__ */ e.jsx("span", { className: "cf:text-muted-foreground", children: g })
      ] }, b)) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: n("No rules yet: every visitor gets the questions in order.") }) })
    ] }),
    /* @__PURE__ */ e.jsxs(O, { children: [
      /* @__PURE__ */ e.jsxs(c.Card, { children: [
        /* @__PURE__ */ e.jsxs(c.CardHeader, { children: [
          /* @__PURE__ */ e.jsx(c.CardTitle, { children: n("Variables") }),
          /* @__PURE__ */ e.jsx(c.CardDescription, { children: n("Values rules can set and add to (a score, a tag), usable in conditions, and in formulas as variable.key.") })
        ] }),
        /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:flex cf:flex-col cf:gap-3", children: [
          d.map((h, m) => /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-1 cf:items-start cf:gap-2 cf:sm:grid-cols-[minmax(0,1fr)_9rem_minmax(0,1fr)_auto]", children: [
            /* @__PURE__ */ e.jsx(
              Ae,
              {
                label: n("Key"),
                path: `schema.variables.${m}.key`,
                value: h.key,
                validate: (g) => /^[a-z][a-z0-9_]{0,63}$/.test(g) ? d.some((b) => b !== h && b.key === g) ? n("Already used.") : "" : n("Lowercase letters, numbers and underscores."),
                onCommit: (g) => i(qn(t, h.key, g))
              }
            ),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-variable-type-${m}`, children: n("Type") }),
              /* @__PURE__ */ e.jsxs(c.Select, { value: h.type, onValueChange: (g) => l({ variables: d.map((b) => b === h ? { ...b, type: g, default: g === "number" ? 0 : g === "boolean" ? !1 : "" } : b) }), children: [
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
                  value: String(h.default ?? ""),
                  onChange: (b) => l({
                    variables: d.map((v) => v === h ? {
                      ...v,
                      default: h.type === "number" ? Number(b.target.value) || 0 : h.type === "boolean" ? b.target.value === "true" : b.target.value
                    } : v)
                  })
                }
              ) }),
              /* @__PURE__ */ e.jsx(D, { path: `schema.variables.${m}`, exact: !0 })
            ] }),
            /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", className: "cf:sm:mt-5", "aria-label": P(n("Remove %s"), h.key), onClick: () => i(Un(t, h.key)), children: /* @__PURE__ */ e.jsx(J, {}) })
          ] }, h.key)),
          /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: d.length >= 50, onClick: () => {
            let h = d.length + 1;
            for (; d.some((m) => m.key === `score_${h}`); ) h++;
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
          f.map((h, m) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2 cf:rounded-md cf:border cf:p-3", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between cf:gap-2", children: [
              /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("End with") }),
              /* @__PURE__ */ e.jsxs(c.Select, { value: h.endingId, onValueChange: (g) => l({ outcomes: f.map((b, v) => v === m ? { ...b, endingId: g } : b) }), children: [
                /* @__PURE__ */ e.jsx(c.SelectTrigger, { className: "cf:max-w-xs", "aria-label": n("Ending"), children: /* @__PURE__ */ e.jsx(c.SelectValue, {}) }),
                /* @__PURE__ */ e.jsx(c.SelectContent, { children: a.endings.map((g, b) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: g.id, children: H(g, b) }, g.id)) })
              ] }),
              /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", "aria-label": P(n("Remove outcome %d"), m + 1), onClick: () => l({ outcomes: f.filter((g, b) => b !== m) }), children: /* @__PURE__ */ e.jsx(J, {}) })
            ] }),
            /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:font-medium", children: n("when") }),
            /* @__PURE__ */ e.jsx(xe, { at: `schema.outcomes.${m}.if`, schema: a, value: h.if, onChange: (g) => l({ outcomes: f.map((b, v) => v === m ? { ...b, if: g } : b) }) }),
            /* @__PURE__ */ e.jsx(D, { path: `schema.outcomes.${m}`, exact: !0 })
          ] }, m)),
          /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: f.length >= 50, onClick: () => l({
            outcomes: [...f, { if: { all: [X(a)] }, endingId: a.endings[0].id }]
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
}, Qs = {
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
function Xs(t, i, s) {
  const a = (() => {
    try {
      return new Intl.DisplayNames([i.replace("_", "-"), "en"], { type: "language" });
    } catch {
      return null;
    }
  })(), r = { en: "English", id: "Bahasa Indonesia" }, l = (f) => {
    try {
      return a?.of(f.replace("_", "-")) ?? f;
    } catch {
      return f;
    }
  }, d = (f) => r[f] ?? (l(f) === f ? f : `${l(f)} (${f})`);
  return [{ value: "site", label: s }, ...(t?.length ? t : ["en", "id"]).map((f) => ({ value: f, label: d(f) }))];
}
const vt = (t) => ["only", "except"].includes(String(St(t, "settings.display.launcher.showOn"))), we = (t) => vt(t) && St(t, "settings.display.launcher.elsewhere.show") === "button", oe = (t) => typeof t == "boolean" ? t : void 0;
function Tn(t = {}, i, s = "en", a = "UTC") {
  const r = n("Look"), l = n("Colours"), d = n("Text"), f = n("Bot"), u = n("Extras"), o = n("Where it shows"), h = n("Sessions and resume"), m = n("Limits"), g = n("Privacy and retention"), b = n("Spam protection"), v = (p, x) => ({ path: `settings.appearance.${p}`, label: x, kind: "color", group: "design", heading: l }), N = t.privacy ?? {}, k = t.spam ?? {};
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
    v("headerBackground", n("Header")),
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
      options: js,
      help: () => n("For the floating chat button and the pop-up. A form placed inside a page always shows there.")
    },
    {
      path: "settings.display.launcher.pages",
      label: n("Page addresses, one per line"),
      kind: "pages",
      group: "general",
      heading: o,
      help: ks,
      when: vt
    },
    {
      path: "settings.display.launcher.elsewhere.show",
      label: n("On other pages"),
      kind: "select",
      group: "general",
      heading: o,
      fallback: "nothing",
      options: Cs,
      when: vt,
      help: () => n("What visitors see in the chat button’s place on pages where the chat isn’t shown.")
    },
    { path: "settings.display.launcher.elsewhere.label", label: n("Button label"), kind: "text", group: "general", heading: o, max: Ns, help: Ts, when: we },
    { path: "settings.display.launcher.elsewhere.url", label: n("Button link"), kind: "link", group: "general", heading: o, help: Es, validate: Bs, when: we },
    { path: "settings.display.launcher.elsewhere.icon", label: n("Button icon"), kind: "select", group: "general", heading: o, fallback: "whatsapp", options: Ss, when: we },
    { path: "settings.display.launcher.elsewhere.newTab", label: n("Open the link in a new tab"), kind: "toggle", group: "general", heading: o, fallback: !1, when: we },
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
      options: () => Xs(i, s, n("The site’s language"))
    },
    { path: "settings.sessions.savePartial", label: n("Save answers before the form is finished"), kind: "toggle", group: "general", heading: h, fallback: !0 },
    { path: "settings.sessions.resumeEnabled", label: n("Let visitors continue where they left off"), kind: "toggle", group: "general", heading: h, fallback: !0 },
    { path: "settings.sessions.resumePrompt", label: n("Ask before continuing"), kind: "toggle", group: "general", heading: h, fallback: !0 },
    { path: "settings.sessions.resumeDays", label: n("Keep a conversation resumable for (days)"), kind: "number", group: "general", heading: h, min: 1, max: 90, fallback: 30 },
    { path: "settings.sessions.abandonDays", label: n("Mark unfinished as abandoned after (days)"), kind: "number", group: "general", heading: h, min: 1, max: 90, fallback: 30 },
    { path: "settings.sessions.deletePartialOnRestart", label: n("Delete the unfinished answers when a visitor starts over"), kind: "toggle", group: "general", heading: h, fallback: !1 },
    { path: "settings.sessions.storageNotice", label: n("Tell visitors their answers are kept on their device"), kind: "toggle", group: "general", heading: h, fallback: !1 },
    { path: "settings.limits.total", label: n("Close after this many submissions"), kind: "number", group: "general", heading: m, min: 1 },
    { path: "settings.limits.closesAt", label: n("Close on"), kind: "datetime", timezone: a, group: "general", heading: m, help: () => P(n("In the site’s time zone (%s)."), a) },
    { path: "settings.privacy.storeMeta", label: n("Store tracking details"), kind: "toggle", group: "privacy", heading: g, inherited: () => oe(N.storeMeta), help: () => n("Page, referrer, landing page, UTM, ad click IDs and the query string. Values that look like a password, code or token are left out.") },
    {
      path: "settings.privacy.ipMode",
      label: n("IP addresses"),
      kind: "select",
      group: "privacy",
      heading: g,
      inherited: () => N.ipMode,
      options: () => [{ value: "full", label: n("Store in full") }, { value: "anonymized", label: n("Store anonymized") }, { value: "none", label: n("Do not store") }]
    },
    { path: "settings.privacy.storeUserAgent", label: n("Store browser and device"), kind: "toggle", group: "privacy", heading: g, inherited: () => oe(N.storeUserAgent) },
    { path: "settings.privacy.respectDnt", label: n("Respect Do Not Track"), kind: "toggle", group: "privacy", heading: g, inherited: () => oe(N.respectDnt) },
    { path: "settings.privacy.retentionEnabled", label: n("Delete old submissions automatically"), kind: "toggle", group: "privacy", heading: g, inherited: () => oe(N.retentionEnabled) },
    { path: "settings.privacy.retentionDays", label: n("Keep submissions for (days)"), kind: "number", group: "privacy", heading: g, min: 1, max: 36500, inherited: () => N.retentionDays },
    { path: "settings.privacy.partialRetentionDays", label: n("Keep partial and abandoned ones for (days)"), kind: "number", group: "privacy", heading: g, min: 1, max: 36500, inherited: () => N.partialRetentionDays ?? void 0 },
    {
      path: "settings.spam.captcha",
      label: n("Cloudflare Turnstile"),
      kind: "select",
      group: "spam",
      heading: b,
      inherited: () => oe(k.captcha === "turnstile"),
      options: () => [{ value: "turnstile", label: n("Yes") }, { value: "none", label: n("No") }],
      help: () => n("Checks on submit that the visitor is a person, usually without a puzzle. Needs the site’s keys in Settings → ChatFlow.")
    },
    { path: "settings.spam.honeypotEnabled", label: n("Hidden honeypot field"), kind: "toggle", group: "spam", heading: b, inherited: () => oe(k.honeypotEnabled) },
    { path: "settings.spam.minSeconds", label: n("Minimum seconds to answer"), kind: "number", group: "spam", heading: b, min: 0, max: 60, inherited: () => k.minSeconds },
    { path: "settings.spam.rateLimit", label: n("Submissions per visitor IP per window"), kind: "number", group: "spam", heading: b, min: 1, max: 1e3, inherited: () => k.rateLimit },
    { path: "settings.spam.rateWindowSeconds", label: n("Rate window (seconds)"), kind: "number", group: "spam", heading: b, min: 1, max: 86400, inherited: () => k.rateWindowSeconds }
  ];
}
function Zs(t, i, s, a, r) {
  const l = /* @__PURE__ */ new Map();
  for (const { group: d, heading: f, ...u } of Tn(i, s, a, r))
    d === t && l.set(f, [...l.get(f) ?? [], { ...u, section: "content", types: "all" }]);
  return [...l].map(([d, f]) => ({ heading: d, settings: f }));
}
function En(t) {
  return { build: n("Questions"), endings: n("Endings"), logic: n("Logic"), design: n("Design"), settings: n("Settings"), emails: n("Emails") }[t];
}
const Mt = [null, "build", "endings", "logic", "design", "settings", "emails"], ea = ["bot", "steps", "groups", "endings", "outcomes", "variables", "flowPositions", "experiments", "schemaVersion"];
function K(t, i) {
  return i.split(".").reduce((s, a) => Array.isArray(s) ? s.find((r) => r?.id === a) ?? s[Number(a)] : s && typeof s == "object" ? s[a] : void 0, t);
}
function ta(t, i) {
  const s = i.split("/").filter(Boolean);
  if (s[0] === "title" || !s.length) return s.join(".");
  const a = ea.includes(s[0]) ? "schema" : "settings";
  let r = t[a];
  return [a, ...s.map((l) => {
    const d = r?.[l], f = Array.isArray(r) ? d?.id : void 0;
    return r = d, f ?? l;
  })].join(".");
}
function na(t, i, s) {
  if (i.missing?.length) return [s, i.missing[0]].filter(Boolean).join(".");
  if (i.code === "incomplete_button") return `${s}.${K(t, `${s}.label`) ? "url" : "label"}`;
  if (i.code !== "invalid_range") return s;
  const a = K(t, s) ?? {};
  if ((a.minLength ?? 0) > (a.maxLength ?? 1 / 0)) return `${s}.maxLength`;
  if ((a.minSelections ?? 0) > (a.maxSelections ?? 1 / 0)) return `${s}.maxSelections`;
  const r = K(t, s.replace(/\.validation$/, "")), [l, d] = [a.min ?? 0, a.max ?? 100];
  return r?.type === "slider" && l < d && Math.abs(l) <= 1e4 && Math.abs(d) <= 1e4 ? `${s}.step` : `${s}.max`;
}
function sa(t, i, s, a) {
  const r = s.startsWith("schema.steps.") ? K(t, s.split(".").slice(0, 3).join(".")) : void 0;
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
    case "invalid_page":
    case "too_many_pages":
    case "no_pages":
    case "invalid_button_link":
    case "incomplete_button":
      return i.message;
    case "invalid_power":
      if (s.endsWith(".settings.expression")) return n("Use numbers, + - * / and brackets, with answer.key for an earlier question that gives a number, and variable.key for a number variable.");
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
      if (typeof K(t, a) == "number") return n("Enter a whole number.");
      break;
    case "pattern":
      if (!K(t, a)) return n("Fill this in.");
      if (/\.(key|field|queryKeys\.\d+)$/.test(s)) return n("Start with a lowercase letter; use only lowercase letters, numbers and underscores (64 max).");
  }
  return n("This can’t be saved as it is. Check it and change it.");
}
function aa(t, i) {
  const [s, a, r, ...l] = i.split("."), d = (u, o, ...h) => ({ tab: u, part: o, stepId: "", names: h.filter((m) => !!m) });
  if (i === "title") return d(null, "", n("Form name"));
  if (s === "schema" && a === "steps") {
    const u = K(t, `schema.steps.${r}`);
    if (!u) return d("build", "");
    const o = l.join("."), m = ["content", "validation", "advanced"].flatMap((v) => Se(u.type, v)).find((v) => v.path === o || o.startsWith(`${v.path}.`)), g = { label: n("Label"), key: n("Field key"), messages: n("Bot message"), options: n("Options") }, b = ["logic", "showIf"].includes(l[0]) ? "logic" : ["label", "key"].includes(l[0]) ? "advanced" : m?.section ?? "content";
    return { ...d("build", b, u.label || u.key, m?.label ?? (b === "logic" ? n("Rules") : g[l[0]])), stepId: u.id };
  }
  if (s === "schema" && a === "endings") {
    const u = t.schema.endings.findIndex((o) => o.id === r);
    return d("endings", "", u < 0 ? "" : H(t.schema.endings[u], u));
  }
  if (a === "completion") return d("endings", "", n("Finishing"));
  if (a === "variables") return d("logic", "", n("Variables"), t.schema.variables?.[Number(r)]?.key);
  if (a === "outcomes") return d("logic", "", P(n("Outcome %d"), Number(r) + 1));
  if (a === "phrases") return d("settings", "wording", pe[[r, ...l].join(".")]);
  if (a === "notifications") {
    const u = r === "admin" ? "admin" : "autoresponders", o = t.settings.notifications?.[u] ?? [], h = o.findIndex((m) => m.id === l[0]);
    return d("emails", "", u === "admin" ? n("Admin notifications") : n("Autoresponders"), h < 0 ? "" : o[h].subject || P(n("Email %d"), h + 1));
  }
  const f = Tn().find((u) => u.path === i || i.startsWith(`${u.path}.`));
  return f ? d(f.group === "design" ? "design" : "settings", f.group === "design" ? "" : f.group, f.label) : d(null, "", i);
}
function ia(t, i) {
  return i.map((s) => {
    const a = ta(t, s.path), r = na(t, s, a), { names: l, ...d } = aa(t, r);
    return { path: r, watch: a, text: sa(t, s, r, a), ...d, where: [d.tab ? En(d.tab) : "", ...l].filter(Boolean).join(" · ") };
  }).sort((s, a) => Mt.indexOf(s.tab) - Mt.indexOf(a.tab));
}
function ra(t, i, s) {
  return t.filter(({ watch: a }) => JSON.stringify(K(s, a)) === JSON.stringify(K(i, a)));
}
function Bn(t) {
  return t instanceof yt && Array.isArray(t.data.errors) ? n("Check the marked fields.") : Ie(t);
}
const la = 20, qe = (t) => t.split(",").map((i) => i.trim()).filter(Boolean).slice(0, 15);
function oa({ api: t, form: i, siteEmails: s, onChange: a, save: r }) {
  const l = i.settings.notifications ?? {}, d = (x) => a({ ...i, settings: { ...i.settings, notifications: x } }), f = (x, w) => d({ ...l, [x]: w }), u = i.schema.steps.filter((x) => x.type === "email"), [o, h] = A.useState(null), [m, g] = A.useState(null), b = (x) => f(x, [...l[x] ?? [], x === "admin" ? { id: dt("mail"), enabled: !0, to: [], subject: n("New submission"), body: "{{all_answers}}" } : { id: dt("reply"), enabled: !0, emailField: u[0]?.key, subject: n("Thank you for your submission"), body: "{{all_answers}}" }]), v = async (x) => {
    try {
      const w = await r();
      h(await t.request("admin/notifications/preview", "POST", { formId: w.id, notificationId: x.id, answers: {} }));
    } catch (w) {
      c.toast.error(Bn(w));
    }
  }, N = (x, w, T) => {
    const M = l[x] ?? [], C = (y) => f(x, M.map((E) => E.id === y.id ? y : E));
    return /* @__PURE__ */ e.jsxs(c.Card, { children: [
      /* @__PURE__ */ e.jsxs(c.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(c.CardTitle, { children: w }),
        /* @__PURE__ */ e.jsx(c.CardDescription, { children: T })
      ] }),
      /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
        M.map((y, E) => {
          const B = y.subject || P(n("Email %d"), E + 1), _ = `settings.notifications.${x}.${y.id}`;
          return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3 cf:rounded-md cf:border cf:p-4", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-wrap cf:items-center cf:justify-between cf:gap-2", children: [
              /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:min-w-0 cf:items-center cf:gap-2", children: [
                /* @__PURE__ */ e.jsx(c.Switch, { checked: y.enabled, "aria-label": P(n("Send “%s”"), B), onCheckedChange: (S) => C({ ...y, enabled: S }) }),
                /* @__PURE__ */ e.jsx("span", { className: "cf:font-medium", children: B })
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-1", children: [
                /* @__PURE__ */ e.jsxs(c.Button, { variant: "ghost", size: "sm", onClick: () => {
                  v(y);
                }, children: [
                  /* @__PURE__ */ e.jsx(Zn, {}),
                  " ",
                  n("Preview")
                ] }),
                /* @__PURE__ */ e.jsxs(c.Button, { variant: "ghost", size: "sm", onClick: () => g(y), children: [
                  /* @__PURE__ */ e.jsx(ts, {}),
                  " ",
                  n("Send a test")
                ] }),
                /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", className: "cf:size-8", "aria-label": P(n("Remove “%s”"), B), onClick: () => f(x, M.filter((S) => S.id !== y.id)), children: /* @__PURE__ */ e.jsx(J, {}) })
              ] })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-1 cf:gap-3 cf:sm:grid-cols-3", children: [
              x === "admin" ? /* @__PURE__ */ e.jsx(G, { at: `${_}.to`, label: n("To"), value: (y.to ?? []).join(", "), placeholder: "team@example.com", onChange: (S) => C({ ...y, to: qe(S) }) }) : /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
                /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-email-field-${y.id}`, children: n("Send to the address in") }),
                /* @__PURE__ */ e.jsxs(c.Select, { value: y.emailField ?? "", onValueChange: (S) => C({ ...y, emailField: S }), children: [
                  /* @__PURE__ */ e.jsx(D, { path: `${_}.emailField`, children: (S) => /* @__PURE__ */ e.jsx(c.SelectTrigger, { id: `cf-email-field-${y.id}`, ...S, children: /* @__PURE__ */ e.jsx(c.SelectValue, { placeholder: n("Choose an email question") }) }) }),
                  /* @__PURE__ */ e.jsx(c.SelectContent, { children: u.map((S) => /* @__PURE__ */ e.jsx(c.SelectItem, { value: S.key, children: S.label || S.key }, S.id)) })
                ] })
              ] }),
              /* @__PURE__ */ e.jsx(G, { at: `${_}.cc`, label: n("Cc"), value: (y.cc ?? []).join(", "), onChange: (S) => C({ ...y, cc: qe(S) }) }),
              /* @__PURE__ */ e.jsx(G, { at: `${_}.bcc`, label: n("Bcc"), value: (y.bcc ?? []).join(", "), onChange: (S) => C({ ...y, bcc: qe(S) }) })
            ] }),
            /* @__PURE__ */ e.jsx(G, { at: `${_}.subject`, label: n("Subject"), value: y.subject, onChange: (S) => C({ ...y, subject: S }) }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-body-${y.id}`, children: n("Message") }),
              /* @__PURE__ */ e.jsx(D, { path: `${_}.body`, children: (S) => /* @__PURE__ */ e.jsx(c.Textarea, { id: `cf-body-${y.id}`, ...S, rows: 6, value: y.body, onChange: (I) => C({ ...y, body: I.target.value }) }) }),
              /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: x === "admin" ? n("Merge tags: {{all_answers}}, {{field_key}}, {{form_title}}, {{submission_id}}, {{site_name}}, {{date}}, {{admin_link}}, {{meta_table}}") : n("Merge tags: {{all_answers}}, {{field_key}}, {{form_title}}, {{submission_id}}, {{site_name}}, {{date}}") })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-1 cf:gap-3 cf:sm:grid-cols-3", children: [
              /* @__PURE__ */ e.jsx(G, { at: `${_}.replyTo`, label: n("Reply-to"), value: y.replyTo ?? "", onChange: (S) => C({ ...y, replyTo: S }) }),
              /* @__PURE__ */ e.jsx(G, { at: `${_}.fromName`, label: n("From name"), value: y.fromName ?? "", placeholder: n("Site default"), onChange: (S) => C({ ...y, fromName: S }) }),
              /* @__PURE__ */ e.jsx(
                G,
                {
                  at: `${_}.delaySeconds`,
                  label: n("Delay (seconds)"),
                  value: y.delaySeconds ? String(y.delaySeconds) : "",
                  placeholder: "0",
                  onChange: (S) => C({ ...y, delaySeconds: Math.max(0, Math.min(86400, Number(S) || 0)) })
                }
              )
            ] }),
            /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-conditions-${y.id}`, children: n("Only when the answers match") }),
              /* @__PURE__ */ e.jsx(
                c.Switch,
                {
                  id: `cf-conditions-${y.id}`,
                  checked: !!y.conditions,
                  onCheckedChange: (S) => C(S ? { ...y, conditions: { all: [X(i.schema)] } } : (({ conditions: I, ...$ }) => $)(y))
                }
              )
            ] }),
            y.conditions && /* @__PURE__ */ e.jsx(xe, { at: `${_}.conditions`, schema: i.schema, value: y.conditions, onChange: (S) => C({ ...y, conditions: S }) })
          ] }, y.id);
        }),
        /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", size: "sm", className: "cf:self-start", disabled: M.length >= la, onClick: () => b(x), children: [
          /* @__PURE__ */ e.jsx(z, {}),
          " ",
          x === "admin" ? n("Add admin email") : n("Add autoresponder")
        ] })
      ] })
    ] });
  }, [k, p] = n("These emails are sent for this form only. For one email about several forms, or all of them, make a rule under %s.").split("%s");
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    s && /* @__PURE__ */ e.jsxs("p", { className: "cf:text-sm cf:text-muted-foreground", children: [
      k,
      /* @__PURE__ */ e.jsx(wt.Link, { href: s, className: "cf:font-medium cf:text-foreground cf:underline cf:underline-offset-4", children: n("Settings → Email notifications") }),
      p
    ] }),
    N("admin", n("Admin notifications"), n("Sent to you or your team when someone submits.")),
    /* @__PURE__ */ e.jsx(c.Card, { children: /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:flex cf:items-center cf:justify-between cf:gap-4 cf:pt-6", children: [
      /* @__PURE__ */ e.jsx(c.Label, { htmlFor: "cf-notify-abandoned", children: n("Also notify when a visitor leaves contact details but does not finish") }),
      /* @__PURE__ */ e.jsx(c.Switch, { id: "cf-notify-abandoned", checked: !!l.notifyAbandoned, onCheckedChange: (x) => d({ ...l, notifyAbandoned: x }) })
    ] }) }),
    N("autoresponders", n("Autoresponders"), n("Sent to the visitor, at the email address they typed.")),
    /* @__PURE__ */ e.jsx(c.Card, { children: /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:flex cf:items-center cf:justify-between cf:gap-4 cf:pt-6", children: [
      /* @__PURE__ */ e.jsx(c.Label, { htmlFor: "cf-first-match", children: n("Send only the first autoresponder that matches") }),
      /* @__PURE__ */ e.jsx(c.Switch, { id: "cf-first-match", checked: !!l.firstMatchOnly, onCheckedChange: (x) => d({ ...l, firstMatchOnly: x }) })
    ] }) }),
    /* @__PURE__ */ e.jsx(c.Dialog, { open: o !== null, onOpenChange: (x) => !x && h(null), children: /* @__PURE__ */ e.jsxs(c.DialogContent, { className: "cf:max-w-3xl", children: [
      /* @__PURE__ */ e.jsxs(c.DialogHeader, { children: [
        /* @__PURE__ */ e.jsx(c.DialogTitle, { children: o?.subject }),
        /* @__PURE__ */ e.jsx(c.DialogDescription, { children: n("With sample answers. Links and buttons are not clickable here.") })
      ] }),
      /* @__PURE__ */ e.jsx("iframe", { title: n("Email preview"), sandbox: "", srcDoc: o?.html ?? "", className: "cf:h-[60vh] cf:w-full cf:rounded-md cf:border cf:bg-white" }),
      /* @__PURE__ */ e.jsx(c.DialogFooter, { children: /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", onClick: () => h(null), children: n("Close") }) })
    ] }) }),
    /* @__PURE__ */ e.jsx(ca, { api: t, form: i, notification: m, onClose: () => g(null) })
  ] });
}
function G({ at: t, label: i, value: s, placeholder: a, onChange: r }) {
  const l = A.useId();
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
    /* @__PURE__ */ e.jsx(c.Label, { htmlFor: l, children: i }),
    /* @__PURE__ */ e.jsx(D, { path: t, children: (d) => /* @__PURE__ */ e.jsx(c.Input, { id: l, ...d, value: s, placeholder: a, onChange: (f) => r(f.target.value) }) })
  ] });
}
function ca({ api: t, form: i, notification: s, onClose: a }) {
  const [r, l] = A.useState(""), [d, f] = A.useState(!1), [u, o] = A.useState("");
  A.useEffect(() => o(""), [s]);
  const h = async () => {
    f(!0), o("");
    try {
      await t.request("admin/notifications/test", "POST", { formId: i.id, notificationId: s.id, to: r }), c.toast.success(P(n("Test email sent to %s."), r)), a();
    } catch (m) {
      o(Ie(m));
    } finally {
      f(!1);
    }
  };
  return /* @__PURE__ */ e.jsx(c.Dialog, { open: s !== null, onOpenChange: (m) => !m && a(), children: /* @__PURE__ */ e.jsxs(c.DialogContent, { children: [
    /* @__PURE__ */ e.jsxs(c.DialogHeader, { children: [
      /* @__PURE__ */ e.jsx(c.DialogTitle, { children: n("Send a test email") }),
      /* @__PURE__ */ e.jsx(c.DialogDescription, { children: n("Uses the published version of this email, with sample answers. Publish first to test your latest changes.") })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsx(c.Label, { htmlFor: "cf-test-to", children: n("Send the test to") }),
      /* @__PURE__ */ e.jsx(c.Input, { id: "cf-test-to", type: "email", placeholder: "you@example.com", value: r, onChange: (m) => l(m.target.value) })
    ] }),
    u && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", role: "alert", children: u }),
    /* @__PURE__ */ e.jsxs(c.DialogFooter, { children: [
      /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", onClick: a, children: n("Cancel") }),
      /* @__PURE__ */ e.jsx(c.Button, { disabled: d || !r.includes("@") || i.version < 1, onClick: () => {
        h();
      }, children: n("Send test") })
    ] })
  ] }) });
}
const da = {
  primary: "#3390ec",
  headerBackground: "#ffffff",
  headerText: "#000000",
  chatBackground: "#dbe6ee",
  botBubbleBackground: "#ffffff",
  textColor: "#000000",
  userBubbleBackground: "#e1fec6",
  userTextColor: "#000000"
}, Pt = () => [
  { id: "sky", label: n("Sky"), theme: "light", wallpaper: "doodle", colors: { ...da, primary: "#2271b1" } },
  { id: "meadow", label: n("Meadow"), theme: "light", wallpaper: "doodle", colors: { primary: "#008069", headerBackground: "#008069", headerText: "#ffffff", chatBackground: "#efe7de", botBubbleBackground: "#ffffff", textColor: "#111b21", userBubbleBackground: "#d9fdd3", userTextColor: "#111b21" } },
  { id: "lavender", label: n("Lavender"), theme: "light", wallpaper: "gradient", colors: { primary: "#6a46ff", headerBackground: "#ffffff", headerText: "#1e1b3a", chatBackground: "#ece8ff", botBubbleBackground: "#ffffff", textColor: "#1e1b3a", userBubbleBackground: "#6a46ff", userTextColor: "#ffffff" } },
  { id: "sunset", label: n("Sunset"), theme: "light", wallpaper: "dots", colors: { primary: "#c2410c", headerBackground: "#fff4ec", headerText: "#3a1d0e", chatBackground: "#fde6d5", botBubbleBackground: "#ffffff", textColor: "#3a1d0e", userBubbleBackground: "#c2410c", userTextColor: "#ffffff" } },
  { id: "graphite", label: n("Graphite"), theme: "light", wallpaper: "none", colors: { primary: "#18181b", headerBackground: "#ffffff", headerText: "#18181b", chatBackground: "#f4f4f5", botBubbleBackground: "#ffffff", textColor: "#18181b", userBubbleBackground: "#18181b", userTextColor: "#ffffff" } },
  { id: "night", label: n("Night"), theme: "dark", wallpaper: "doodle", colors: { primary: "#5eb5f7", headerBackground: "#17212b", headerText: "#f5f5f5", chatBackground: "#0e1621", botBubbleBackground: "#182533", textColor: "#f5f5f5", userBubbleBackground: "#2b5278", userTextColor: "#ffffff" } }
];
function ua(t, i) {
  return { ...t, ...i.colors, style: "messaging", theme: i.theme, wallpaper: i.wallpaper };
}
function fa({ form: t, onChange: i }) {
  const s = t.settings.appearance ?? {}, a = Pt().find((r) => s.style === "messaging" && Object.entries(r.colors).every(([l, d]) => s[l] === d));
  return /* @__PURE__ */ e.jsxs(c.Card, { children: [
    /* @__PURE__ */ e.jsxs(c.CardHeader, { children: [
      /* @__PURE__ */ e.jsx(c.CardTitle, { children: n("Palettes") }),
      /* @__PURE__ */ e.jsx(c.CardDescription, { children: n("A ready-made Messaging look. You can still change any colour below.") })
    ] }),
    /* @__PURE__ */ e.jsx(c.CardContent, { className: "cf:grid cf:grid-cols-2 cf:gap-3 cf:sm:grid-cols-3", children: Pt().map((r) => /* @__PURE__ */ e.jsxs(
      "button",
      {
        type: "button",
        "aria-pressed": a?.id === r.id,
        onClick: () => i({ ...t, settings: { ...t.settings, appearance: ua(s, r) } }),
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
            a?.id === r.id && /* @__PURE__ */ e.jsx(Gn, { className: "cf:size-4", "aria-hidden": "true" })
          ] })
        ]
      },
      r.id
    )) })
  ] });
}
function Lt({ form: t, group: i, defaults: s, languages: a, locale: r, timezone: l, onChange: d }) {
  return /* @__PURE__ */ e.jsx("div", { className: "cf:flex cf:flex-col cf:gap-4", children: Zs(i, s, a, r, l).map(({ heading: f, settings: u }) => /* @__PURE__ */ e.jsxs(c.Card, { children: [
    /* @__PURE__ */ e.jsx(c.CardHeader, { children: /* @__PURE__ */ e.jsx(c.CardTitle, { children: f }) }),
    /* @__PURE__ */ e.jsx(c.CardContent, { className: "cf:grid cf:grid-cols-1 cf:gap-4 cf:sm:grid-cols-2", children: u.filter((o) => o.when?.(t) ?? !0).map((o) => /* @__PURE__ */ e.jsx(Ne, { target: t, setting: o, onChange: d }, o.path)) })
  ] }, f)) });
}
var ce = {}, Ue, Rt;
function ha() {
  return Rt || (Rt = 1, Ue = function() {
    return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
  }), Ue;
}
var Oe = {}, Y = {}, Dt;
function Z() {
  if (Dt) return Y;
  Dt = 1;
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
  return Y.getSymbolSize = function(a) {
    if (!a) throw new Error('"version" cannot be null or undefined');
    if (a < 1 || a > 40) throw new Error('"version" should be in range from 1 to 40');
    return a * 4 + 17;
  }, Y.getSymbolTotalCodewords = function(a) {
    return i[a];
  }, Y.getBCHDigit = function(s) {
    let a = 0;
    for (; s !== 0; )
      a++, s >>>= 1;
    return a;
  }, Y.setToSJISFunction = function(a) {
    if (typeof a != "function")
      throw new Error('"toSJISFunc" is not a valid function.');
    t = a;
  }, Y.isKanjiModeEnabled = function() {
    return typeof t < "u";
  }, Y.toSJIS = function(a) {
    return t(a);
  }, Y;
}
var Ve = {}, Ft;
function Nt() {
  return Ft || (Ft = 1, (function(t) {
    t.L = { bit: 1 }, t.M = { bit: 0 }, t.Q = { bit: 3 }, t.H = { bit: 2 };
    function i(s) {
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
    }, t.from = function(a, r) {
      if (t.isValid(a))
        return a;
      try {
        return i(a);
      } catch {
        return r;
      }
    };
  })(Ve)), Ve;
}
var ze, qt;
function ma() {
  if (qt) return ze;
  qt = 1;
  function t() {
    this.buffer = [], this.length = 0;
  }
  return t.prototype = {
    get: function(i) {
      const s = Math.floor(i / 8);
      return (this.buffer[s] >>> 7 - i % 8 & 1) === 1;
    },
    put: function(i, s) {
      for (let a = 0; a < s; a++)
        this.putBit((i >>> s - a - 1 & 1) === 1);
    },
    getLengthInBits: function() {
      return this.length;
    },
    putBit: function(i) {
      const s = Math.floor(this.length / 8);
      this.buffer.length <= s && this.buffer.push(0), i && (this.buffer[s] |= 128 >>> this.length % 8), this.length++;
    }
  }, ze = t, ze;
}
var He, Ut;
function ga() {
  if (Ut) return He;
  Ut = 1;
  function t(i) {
    if (!i || i < 1)
      throw new Error("BitMatrix size must be defined and greater than 0");
    this.size = i, this.data = new Uint8Array(i * i), this.reservedBit = new Uint8Array(i * i);
  }
  return t.prototype.set = function(i, s, a, r) {
    const l = i * this.size + s;
    this.data[l] = a, r && (this.reservedBit[l] = !0);
  }, t.prototype.get = function(i, s) {
    return this.data[i * this.size + s];
  }, t.prototype.xor = function(i, s, a) {
    this.data[i * this.size + s] ^= a;
  }, t.prototype.isReserved = function(i, s) {
    return this.reservedBit[i * this.size + s];
  }, He = t, He;
}
var Ke = {}, Ot;
function pa() {
  return Ot || (Ot = 1, (function(t) {
    const i = Z().getSymbolSize;
    t.getRowColCoords = function(a) {
      if (a === 1) return [];
      const r = Math.floor(a / 7) + 2, l = i(a), d = l === 145 ? 26 : Math.ceil((l - 13) / (2 * r - 2)) * 2, f = [l - 7];
      for (let u = 1; u < r - 1; u++)
        f[u] = f[u - 1] - d;
      return f.push(6), f.reverse();
    }, t.getPositions = function(a) {
      const r = [], l = t.getRowColCoords(a), d = l.length;
      for (let f = 0; f < d; f++)
        for (let u = 0; u < d; u++)
          f === 0 && u === 0 || // top-left
          f === 0 && u === d - 1 || // bottom-left
          f === d - 1 && u === 0 || r.push([l[f], l[u]]);
      return r;
    };
  })(Ke)), Ke;
}
var We = {}, Vt;
function ba() {
  if (Vt) return We;
  Vt = 1;
  const t = Z().getSymbolSize, i = 7;
  return We.getPositions = function(a) {
    const r = t(a);
    return [
      // top-left
      [0, 0],
      // top-right
      [r - i, 0],
      // bottom-left
      [0, r - i]
    ];
  }, We;
}
var Ye = {}, zt;
function xa() {
  return zt || (zt = 1, (function(t) {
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
      let d = 0, f = 0, u = 0, o = null, h = null;
      for (let m = 0; m < l; m++) {
        f = u = 0, o = h = null;
        for (let g = 0; g < l; g++) {
          let b = r.get(m, g);
          b === o ? f++ : (f >= 5 && (d += i.N1 + (f - 5)), o = b, f = 1), b = r.get(g, m), b === h ? u++ : (u >= 5 && (d += i.N1 + (u - 5)), h = b, u = 1);
        }
        f >= 5 && (d += i.N1 + (f - 5)), u >= 5 && (d += i.N1 + (u - 5));
      }
      return d;
    }, t.getPenaltyN2 = function(r) {
      const l = r.size;
      let d = 0;
      for (let f = 0; f < l - 1; f++)
        for (let u = 0; u < l - 1; u++) {
          const o = r.get(f, u) + r.get(f, u + 1) + r.get(f + 1, u) + r.get(f + 1, u + 1);
          (o === 4 || o === 0) && d++;
        }
      return d * i.N2;
    }, t.getPenaltyN3 = function(r) {
      const l = r.size;
      let d = 0, f = 0, u = 0;
      for (let o = 0; o < l; o++) {
        f = u = 0;
        for (let h = 0; h < l; h++)
          f = f << 1 & 2047 | r.get(o, h), h >= 10 && (f === 1488 || f === 93) && d++, u = u << 1 & 2047 | r.get(h, o), h >= 10 && (u === 1488 || u === 93) && d++;
      }
      return d * i.N3;
    }, t.getPenaltyN4 = function(r) {
      let l = 0;
      const d = r.data.length;
      for (let u = 0; u < d; u++) l += r.data[u];
      return Math.abs(Math.ceil(l * 100 / d / 5) - 10) * i.N4;
    };
    function s(a, r, l) {
      switch (a) {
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
          throw new Error("bad maskPattern:" + a);
      }
    }
    t.applyMask = function(r, l) {
      const d = l.size;
      for (let f = 0; f < d; f++)
        for (let u = 0; u < d; u++)
          l.isReserved(u, f) || l.xor(u, f, s(r, u, f));
    }, t.getBestMask = function(r, l) {
      const d = Object.keys(t.Patterns).length;
      let f = 0, u = 1 / 0;
      for (let o = 0; o < d; o++) {
        l(o), t.applyMask(o, r);
        const h = t.getPenaltyN1(r) + t.getPenaltyN2(r) + t.getPenaltyN3(r) + t.getPenaltyN4(r);
        t.applyMask(o, r), h < u && (u = h, f = o);
      }
      return f;
    };
  })(Ye)), Ye;
}
var je = {}, Ht;
function In() {
  if (Ht) return je;
  Ht = 1;
  const t = Nt(), i = [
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
  return je.getBlocksCount = function(r, l) {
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
  }, je.getTotalCodewordsCount = function(r, l) {
    switch (l) {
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
  }, je;
}
var Je = {}, ge = {}, Kt;
function va() {
  if (Kt) return ge;
  Kt = 1;
  const t = new Uint8Array(512), i = new Uint8Array(256);
  return (function() {
    let a = 1;
    for (let r = 0; r < 255; r++)
      t[r] = a, i[a] = r, a <<= 1, a & 256 && (a ^= 285);
    for (let r = 255; r < 512; r++)
      t[r] = t[r - 255];
  })(), ge.log = function(a) {
    if (a < 1) throw new Error("log(" + a + ")");
    return i[a];
  }, ge.exp = function(a) {
    return t[a];
  }, ge.mul = function(a, r) {
    return a === 0 || r === 0 ? 0 : t[i[a] + i[r]];
  }, ge;
}
var Wt;
function ya() {
  return Wt || (Wt = 1, (function(t) {
    const i = va();
    t.mul = function(a, r) {
      const l = new Uint8Array(a.length + r.length - 1);
      for (let d = 0; d < a.length; d++)
        for (let f = 0; f < r.length; f++)
          l[d + f] ^= i.mul(a[d], r[f]);
      return l;
    }, t.mod = function(a, r) {
      let l = new Uint8Array(a);
      for (; l.length - r.length >= 0; ) {
        const d = l[0];
        for (let u = 0; u < r.length; u++)
          l[u] ^= i.mul(r[u], d);
        let f = 0;
        for (; f < l.length && l[f] === 0; ) f++;
        l = l.slice(f);
      }
      return l;
    }, t.generateECPolynomial = function(a) {
      let r = new Uint8Array([1]);
      for (let l = 0; l < a; l++)
        r = t.mul(r, new Uint8Array([1, i.exp(l)]));
      return r;
    };
  })(Je)), Je;
}
var Ge, Yt;
function wa() {
  if (Yt) return Ge;
  Yt = 1;
  const t = ya();
  function i(s) {
    this.genPoly = void 0, this.degree = s, this.degree && this.initialize(this.degree);
  }
  return i.prototype.initialize = function(a) {
    this.degree = a, this.genPoly = t.generateECPolynomial(this.degree);
  }, i.prototype.encode = function(a) {
    if (!this.genPoly)
      throw new Error("Encoder not initialized");
    const r = new Uint8Array(a.length + this.degree);
    r.set(a);
    const l = t.mod(r, this.genPoly), d = this.degree - l.length;
    if (d > 0) {
      const f = new Uint8Array(this.degree);
      return f.set(l, d), f;
    }
    return l;
  }, Ge = i, Ge;
}
var Qe = {}, Xe = {}, Ze = {}, Jt;
function _n() {
  return Jt || (Jt = 1, Ze.isValid = function(i) {
    return !isNaN(i) && i >= 1 && i <= 40;
  }), Ze;
}
var V = {}, Gt;
function An() {
  if (Gt) return V;
  Gt = 1;
  const t = "[0-9]+", i = "[A-Z $%*+\\-./:]+";
  let s = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
  s = s.replace(/u/g, "\\u");
  const a = "(?:(?![A-Z0-9 $%*+\\-./:]|" + s + `)(?:.|[\r
]))+`;
  V.KANJI = new RegExp(s, "g"), V.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g"), V.BYTE = new RegExp(a, "g"), V.NUMERIC = new RegExp(t, "g"), V.ALPHANUMERIC = new RegExp(i, "g");
  const r = new RegExp("^" + s + "$"), l = new RegExp("^" + t + "$"), d = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
  return V.testKanji = function(u) {
    return r.test(u);
  }, V.testNumeric = function(u) {
    return l.test(u);
  }, V.testAlphanumeric = function(u) {
    return d.test(u);
  }, V;
}
var Qt;
function ee() {
  return Qt || (Qt = 1, (function(t) {
    const i = _n(), s = An();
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
      return s.testNumeric(l) ? t.NUMERIC : s.testAlphanumeric(l) ? t.ALPHANUMERIC : s.testKanji(l) ? t.KANJI : t.BYTE;
    }, t.toString = function(l) {
      if (l && l.id) return l.id;
      throw new Error("Invalid mode");
    }, t.isValid = function(l) {
      return l && l.bit && l.ccBits;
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
    t.from = function(l, d) {
      if (t.isValid(l))
        return l;
      try {
        return a(l);
      } catch {
        return d;
      }
    };
  })(Xe)), Xe;
}
var Xt;
function ja() {
  return Xt || (Xt = 1, (function(t) {
    const i = Z(), s = In(), a = Nt(), r = ee(), l = _n(), d = 7973, f = i.getBCHDigit(d);
    function u(g, b, v) {
      for (let N = 1; N <= 40; N++)
        if (b <= t.getCapacity(N, v, g))
          return N;
    }
    function o(g, b) {
      return r.getCharCountIndicator(g, b) + 4;
    }
    function h(g, b) {
      let v = 0;
      return g.forEach(function(N) {
        const k = o(N.mode, b);
        v += k + N.getBitsLength();
      }), v;
    }
    function m(g, b) {
      for (let v = 1; v <= 40; v++)
        if (h(g, v) <= t.getCapacity(v, b, r.MIXED))
          return v;
    }
    t.from = function(b, v) {
      return l.isValid(b) ? parseInt(b, 10) : v;
    }, t.getCapacity = function(b, v, N) {
      if (!l.isValid(b))
        throw new Error("Invalid QR Code version");
      typeof N > "u" && (N = r.BYTE);
      const k = i.getSymbolTotalCodewords(b), p = s.getTotalCodewordsCount(b, v), x = (k - p) * 8;
      if (N === r.MIXED) return x;
      const w = x - o(N, b);
      switch (N) {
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
      let N;
      const k = a.from(v, a.M);
      if (Array.isArray(b)) {
        if (b.length > 1)
          return m(b, k);
        if (b.length === 0)
          return 1;
        N = b[0];
      } else
        N = b;
      return u(N.mode, N.getLength(), k);
    }, t.getEncodedBits = function(b) {
      if (!l.isValid(b) || b < 7)
        throw new Error("Invalid QR Code version");
      let v = b << 12;
      for (; i.getBCHDigit(v) - f >= 0; )
        v ^= d << i.getBCHDigit(v) - f;
      return b << 12 | v;
    };
  })(Qe)), Qe;
}
var et = {}, Zt;
function ka() {
  if (Zt) return et;
  Zt = 1;
  const t = Z(), i = 1335, s = 21522, a = t.getBCHDigit(i);
  return et.getEncodedBits = function(l, d) {
    const f = l.bit << 3 | d;
    let u = f << 10;
    for (; t.getBCHDigit(u) - a >= 0; )
      u ^= i << t.getBCHDigit(u) - a;
    return (f << 10 | u) ^ s;
  }, et;
}
var tt = {}, nt, en;
function Ca() {
  if (en) return nt;
  en = 1;
  const t = ee();
  function i(s) {
    this.mode = t.NUMERIC, this.data = s.toString();
  }
  return i.getBitsLength = function(a) {
    return 10 * Math.floor(a / 3) + (a % 3 ? a % 3 * 3 + 1 : 0);
  }, i.prototype.getLength = function() {
    return this.data.length;
  }, i.prototype.getBitsLength = function() {
    return i.getBitsLength(this.data.length);
  }, i.prototype.write = function(a) {
    let r, l, d;
    for (r = 0; r + 3 <= this.data.length; r += 3)
      l = this.data.substr(r, 3), d = parseInt(l, 10), a.put(d, 10);
    const f = this.data.length - r;
    f > 0 && (l = this.data.substr(r), d = parseInt(l, 10), a.put(d, f * 3 + 1));
  }, nt = i, nt;
}
var st, tn;
function Sa() {
  if (tn) return st;
  tn = 1;
  const t = ee(), i = [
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
  return s.getBitsLength = function(r) {
    return 11 * Math.floor(r / 2) + 6 * (r % 2);
  }, s.prototype.getLength = function() {
    return this.data.length;
  }, s.prototype.getBitsLength = function() {
    return s.getBitsLength(this.data.length);
  }, s.prototype.write = function(r) {
    let l;
    for (l = 0; l + 2 <= this.data.length; l += 2) {
      let d = i.indexOf(this.data[l]) * 45;
      d += i.indexOf(this.data[l + 1]), r.put(d, 11);
    }
    this.data.length % 2 && r.put(i.indexOf(this.data[l]), 6);
  }, st = s, st;
}
var at, nn;
function Na() {
  if (nn) return at;
  nn = 1;
  const t = ee();
  function i(s) {
    this.mode = t.BYTE, typeof s == "string" ? this.data = new TextEncoder().encode(s) : this.data = new Uint8Array(s);
  }
  return i.getBitsLength = function(a) {
    return a * 8;
  }, i.prototype.getLength = function() {
    return this.data.length;
  }, i.prototype.getBitsLength = function() {
    return i.getBitsLength(this.data.length);
  }, i.prototype.write = function(s) {
    for (let a = 0, r = this.data.length; a < r; a++)
      s.put(this.data[a], 8);
  }, at = i, at;
}
var it, sn;
function Ta() {
  if (sn) return it;
  sn = 1;
  const t = ee(), i = Z();
  function s(a) {
    this.mode = t.KANJI, this.data = a;
  }
  return s.getBitsLength = function(r) {
    return r * 13;
  }, s.prototype.getLength = function() {
    return this.data.length;
  }, s.prototype.getBitsLength = function() {
    return s.getBitsLength(this.data.length);
  }, s.prototype.write = function(a) {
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
      l = (l >>> 8 & 255) * 192 + (l & 255), a.put(l, 13);
    }
  }, it = s, it;
}
var rt = { exports: {} }, an;
function Ea() {
  return an || (an = 1, (function(t) {
    var i = {
      single_source_shortest_paths: function(s, a, r) {
        var l = {}, d = {};
        d[a] = 0;
        var f = i.PriorityQueue.make();
        f.push(a, 0);
        for (var u, o, h, m, g, b, v, N, k; !f.empty(); ) {
          u = f.pop(), o = u.value, m = u.cost, g = s[o] || {};
          for (h in g)
            g.hasOwnProperty(h) && (b = g[h], v = m + b, N = d[h], k = typeof d[h] > "u", (k || N > v) && (d[h] = v, f.push(h, v), l[h] = o));
        }
        if (typeof r < "u" && typeof d[r] > "u") {
          var p = ["Could not find a path from ", a, " to ", r, "."].join("");
          throw new Error(p);
        }
        return l;
      },
      extract_shortest_path_from_predecessor_list: function(s, a) {
        for (var r = [], l = a; l; )
          r.push(l), s[l], l = s[l];
        return r.reverse(), r;
      },
      find_path: function(s, a, r) {
        var l = i.single_source_shortest_paths(s, a, r);
        return i.extract_shortest_path_from_predecessor_list(
          l,
          r
        );
      },
      /**
       * A very naive priority queue implementation.
       */
      PriorityQueue: {
        make: function(s) {
          var a = i.PriorityQueue, r = {}, l;
          s = s || {};
          for (l in a)
            a.hasOwnProperty(l) && (r[l] = a[l]);
          return r.queue = [], r.sorter = s.sorter || a.default_sorter, r;
        },
        default_sorter: function(s, a) {
          return s.cost - a.cost;
        },
        /**
         * Add a new item to the queue and ensure the highest priority element
         * is at the front of the queue.
         */
        push: function(s, a) {
          var r = { value: s, cost: a };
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
  })(rt)), rt.exports;
}
var rn;
function Ba() {
  return rn || (rn = 1, (function(t) {
    const i = ee(), s = Ca(), a = Sa(), r = Na(), l = Ta(), d = An(), f = Z(), u = Ea();
    function o(p) {
      return unescape(encodeURIComponent(p)).length;
    }
    function h(p, x, w) {
      const T = [];
      let M;
      for (; (M = p.exec(w)) !== null; )
        T.push({
          data: M[0],
          index: M.index,
          mode: x,
          length: M[0].length
        });
      return T;
    }
    function m(p) {
      const x = h(d.NUMERIC, i.NUMERIC, p), w = h(d.ALPHANUMERIC, i.ALPHANUMERIC, p);
      let T, M;
      return f.isKanjiModeEnabled() ? (T = h(d.BYTE, i.BYTE, p), M = h(d.KANJI, i.KANJI, p)) : (T = h(d.BYTE_KANJI, i.BYTE, p), M = []), x.concat(w, T, M).sort(function(y, E) {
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
        case i.NUMERIC:
          return s.getBitsLength(p);
        case i.ALPHANUMERIC:
          return a.getBitsLength(p);
        case i.KANJI:
          return l.getBitsLength(p);
        case i.BYTE:
          return r.getBitsLength(p);
      }
    }
    function b(p) {
      return p.reduce(function(x, w) {
        const T = x.length - 1 >= 0 ? x[x.length - 1] : null;
        return T && T.mode === w.mode ? (x[x.length - 1].data += w.data, x) : (x.push(w), x);
      }, []);
    }
    function v(p) {
      const x = [];
      for (let w = 0; w < p.length; w++) {
        const T = p[w];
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
    function N(p, x) {
      const w = {}, T = { start: {} };
      let M = ["start"];
      for (let C = 0; C < p.length; C++) {
        const y = p[C], E = [];
        for (let B = 0; B < y.length; B++) {
          const _ = y[B], S = "" + C + B;
          E.push(S), w[S] = { node: _, lastCount: 0 }, T[S] = {};
          for (let I = 0; I < M.length; I++) {
            const $ = M[I];
            w[$] && w[$].node.mode === _.mode ? (T[$][S] = g(w[$].lastCount + _.length, _.mode) - g(w[$].lastCount, _.mode), w[$].lastCount += _.length) : (w[$] && (w[$].lastCount = _.length), T[$][S] = g(_.length, _.mode) + 4 + i.getCharCountIndicator(_.mode, x));
          }
        }
        M = E;
      }
      for (let C = 0; C < M.length; C++)
        T[M[C]].end = 0;
      return { map: T, table: w };
    }
    function k(p, x) {
      let w;
      const T = i.getBestModeForData(p);
      if (w = i.from(x, T), w !== i.BYTE && w.bit < T.bit)
        throw new Error('"' + p + '" cannot be encoded with mode ' + i.toString(w) + `.
 Suggested mode is: ` + i.toString(T));
      switch (w === i.KANJI && !f.isKanjiModeEnabled() && (w = i.BYTE), w) {
        case i.NUMERIC:
          return new s(p);
        case i.ALPHANUMERIC:
          return new a(p);
        case i.KANJI:
          return new l(p);
        case i.BYTE:
          return new r(p);
      }
    }
    t.fromArray = function(x) {
      return x.reduce(function(w, T) {
        return typeof T == "string" ? w.push(k(T, null)) : T.data && w.push(k(T.data, T.mode)), w;
      }, []);
    }, t.fromString = function(x, w) {
      const T = m(x, f.isKanjiModeEnabled()), M = v(T), C = N(M, w), y = u.find_path(C.map, "start", "end"), E = [];
      for (let B = 1; B < y.length - 1; B++)
        E.push(C.table[y[B]].node);
      return t.fromArray(b(E));
    }, t.rawSplit = function(x) {
      return t.fromArray(
        m(x, f.isKanjiModeEnabled())
      );
    };
  })(tt)), tt;
}
var ln;
function Ia() {
  if (ln) return Oe;
  ln = 1;
  const t = Z(), i = Nt(), s = ma(), a = ga(), r = pa(), l = ba(), d = xa(), f = In(), u = wa(), o = ja(), h = ka(), m = ee(), g = Ba();
  function b(C, y) {
    const E = C.size, B = l.getPositions(y);
    for (let _ = 0; _ < B.length; _++) {
      const S = B[_][0], I = B[_][1];
      for (let $ = -1; $ <= 7; $++)
        if (!(S + $ <= -1 || E <= S + $))
          for (let L = -1; L <= 7; L++)
            I + L <= -1 || E <= I + L || ($ >= 0 && $ <= 6 && (L === 0 || L === 6) || L >= 0 && L <= 6 && ($ === 0 || $ === 6) || $ >= 2 && $ <= 4 && L >= 2 && L <= 4 ? C.set(S + $, I + L, !0, !0) : C.set(S + $, I + L, !1, !0));
    }
  }
  function v(C) {
    const y = C.size;
    for (let E = 8; E < y - 8; E++) {
      const B = E % 2 === 0;
      C.set(E, 6, B, !0), C.set(6, E, B, !0);
    }
  }
  function N(C, y) {
    const E = r.getPositions(y);
    for (let B = 0; B < E.length; B++) {
      const _ = E[B][0], S = E[B][1];
      for (let I = -2; I <= 2; I++)
        for (let $ = -2; $ <= 2; $++)
          I === -2 || I === 2 || $ === -2 || $ === 2 || I === 0 && $ === 0 ? C.set(_ + I, S + $, !0, !0) : C.set(_ + I, S + $, !1, !0);
    }
  }
  function k(C, y) {
    const E = C.size, B = o.getEncodedBits(y);
    let _, S, I;
    for (let $ = 0; $ < 18; $++)
      _ = Math.floor($ / 3), S = $ % 3 + E - 8 - 3, I = (B >> $ & 1) === 1, C.set(_, S, I, !0), C.set(S, _, I, !0);
  }
  function p(C, y, E) {
    const B = C.size, _ = h.getEncodedBits(y, E);
    let S, I;
    for (S = 0; S < 15; S++)
      I = (_ >> S & 1) === 1, S < 6 ? C.set(S, 8, I, !0) : S < 8 ? C.set(S + 1, 8, I, !0) : C.set(B - 15 + S, 8, I, !0), S < 8 ? C.set(8, B - S - 1, I, !0) : S < 9 ? C.set(8, 15 - S - 1 + 1, I, !0) : C.set(8, 15 - S - 1, I, !0);
    C.set(B - 8, 8, 1, !0);
  }
  function x(C, y) {
    const E = C.size;
    let B = -1, _ = E - 1, S = 7, I = 0;
    for (let $ = E - 1; $ > 0; $ -= 2)
      for ($ === 6 && $--; ; ) {
        for (let L = 0; L < 2; L++)
          if (!C.isReserved(_, $ - L)) {
            let U = !1;
            I < y.length && (U = (y[I] >>> S & 1) === 1), C.set(_, $ - L, U), S--, S === -1 && (I++, S = 7);
          }
        if (_ += B, _ < 0 || E <= _) {
          _ -= B, B = -B;
          break;
        }
      }
  }
  function w(C, y, E) {
    const B = new s();
    E.forEach(function(L) {
      B.put(L.mode.bit, 4), B.put(L.getLength(), m.getCharCountIndicator(L.mode, C)), L.write(B);
    });
    const _ = t.getSymbolTotalCodewords(C), S = f.getTotalCodewordsCount(C, y), I = (_ - S) * 8;
    for (B.getLengthInBits() + 4 <= I && B.put(0, 4); B.getLengthInBits() % 8 !== 0; )
      B.putBit(0);
    const $ = (I - B.getLengthInBits()) / 8;
    for (let L = 0; L < $; L++)
      B.put(L % 2 ? 17 : 236, 8);
    return T(B, C, y);
  }
  function T(C, y, E) {
    const B = t.getSymbolTotalCodewords(y), _ = f.getTotalCodewordsCount(y, E), S = B - _, I = f.getBlocksCount(y, E), $ = B % I, L = I - $, U = Math.floor(B / I), W = Math.floor(S / I), $e = W + 1, te = U - W, Me = new u(te);
    let ne = 0;
    const se = new Array(I), ve = new Array(I);
    let he = 0;
    const Pe = new Uint8Array(C.buffer);
    for (let ae = 0; ae < I; ae++) {
      const Le = ae < L ? W : $e;
      se[ae] = Pe.slice(ne, ne + Le), ve[ae] = Me.encode(se[ae]), ne += Le, he = Math.max(he, Le);
    }
    const j = new Uint8Array(B);
    let R = 0, F, q;
    for (F = 0; F < he; F++)
      for (q = 0; q < I; q++)
        F < se[q].length && (j[R++] = se[q][F]);
    for (F = 0; F < te; F++)
      for (q = 0; q < I; q++)
        j[R++] = ve[q][F];
    return j;
  }
  function M(C, y, E, B) {
    let _;
    if (Array.isArray(C))
      _ = g.fromArray(C);
    else if (typeof C == "string") {
      let U = y;
      if (!U) {
        const W = g.rawSplit(C);
        U = o.getBestVersionForData(W, E);
      }
      _ = g.fromString(C, U || 40);
    } else
      throw new Error("Invalid data");
    const S = o.getBestVersionForData(_, E);
    if (!S)
      throw new Error("The amount of data is too big to be stored in a QR Code");
    if (!y)
      y = S;
    else if (y < S)
      throw new Error(
        `
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: ` + S + `.
`
      );
    const I = w(y, E, _), $ = t.getSymbolSize(y), L = new a($);
    return b(L, y), v(L), N(L, y), p(L, E, 0), y >= 7 && k(L, y), x(L, I), isNaN(B) && (B = d.getBestMask(
      L,
      p.bind(null, L, E)
    )), d.applyMask(B, L), p(L, E, B), {
      modules: L,
      version: y,
      errorCorrectionLevel: E,
      maskPattern: B,
      segments: _
    };
  }
  return Oe.create = function(y, E) {
    if (typeof y > "u" || y === "")
      throw new Error("No input text");
    let B = i.M, _, S;
    return typeof E < "u" && (B = i.from(E.errorCorrectionLevel, i.M), _ = o.from(E.version), S = d.from(E.maskPattern), E.toSJISFunc && t.setToSJISFunction(E.toSJISFunc)), M(y, _, B, S);
  }, Oe;
}
var lt = {}, ot = {}, on;
function $n() {
  return on || (on = 1, (function(t) {
    function i(s) {
      if (typeof s == "number" && (s = s.toString()), typeof s != "string")
        throw new Error("Color should be defined as hex string");
      let a = s.slice().replace("#", "").split("");
      if (a.length < 3 || a.length === 5 || a.length > 8)
        throw new Error("Invalid hex color: " + s);
      (a.length === 3 || a.length === 4) && (a = Array.prototype.concat.apply([], a.map(function(l) {
        return [l, l];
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
      const r = typeof a.margin > "u" || a.margin === null || a.margin < 0 ? 4 : a.margin, l = a.width && a.width >= 21 ? a.width : void 0, d = a.scale || 4;
      return {
        width: l,
        scale: l ? 4 : d,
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
      const l = t.getScale(a, r);
      return Math.floor((a + r.margin * 2) * l);
    }, t.qrToImageData = function(a, r, l) {
      const d = r.modules.size, f = r.modules.data, u = t.getScale(d, l), o = Math.floor((d + l.margin * 2) * u), h = l.margin * u, m = [l.color.light, l.color.dark];
      for (let g = 0; g < o; g++)
        for (let b = 0; b < o; b++) {
          let v = (g * o + b) * 4, N = l.color.light;
          if (g >= h && b >= h && g < o - h && b < o - h) {
            const k = Math.floor((g - h) / u), p = Math.floor((b - h) / u);
            N = m[f[k * d + p] ? 1 : 0];
          }
          a[v++] = N.r, a[v++] = N.g, a[v++] = N.b, a[v] = N.a;
        }
    };
  })(ot)), ot;
}
var cn;
function _a() {
  return cn || (cn = 1, (function(t) {
    const i = $n();
    function s(r, l, d) {
      r.clearRect(0, 0, l.width, l.height), l.style || (l.style = {}), l.height = d, l.width = d, l.style.height = d + "px", l.style.width = d + "px";
    }
    function a() {
      try {
        return document.createElement("canvas");
      } catch {
        throw new Error("You need to specify a canvas element");
      }
    }
    t.render = function(l, d, f) {
      let u = f, o = d;
      typeof u > "u" && (!d || !d.getContext) && (u = d, d = void 0), d || (o = a()), u = i.getOptions(u);
      const h = i.getImageWidth(l.modules.size, u), m = o.getContext("2d"), g = m.createImageData(h, h);
      return i.qrToImageData(g.data, l, u), s(m, o, h), m.putImageData(g, 0, 0), o;
    }, t.renderToDataURL = function(l, d, f) {
      let u = f;
      typeof u > "u" && (!d || !d.getContext) && (u = d, d = void 0), u || (u = {});
      const o = t.render(l, d, u), h = u.type || "image/png", m = u.rendererOpts || {};
      return o.toDataURL(h, m.quality);
    };
  })(lt)), lt;
}
var ct = {}, dn;
function Aa() {
  if (dn) return ct;
  dn = 1;
  const t = $n();
  function i(r, l) {
    const d = r.a / 255, f = l + '="' + r.hex + '"';
    return d < 1 ? f + " " + l + '-opacity="' + d.toFixed(2).slice(1) + '"' : f;
  }
  function s(r, l, d) {
    let f = r + l;
    return typeof d < "u" && (f += " " + d), f;
  }
  function a(r, l, d) {
    let f = "", u = 0, o = !1, h = 0;
    for (let m = 0; m < r.length; m++) {
      const g = Math.floor(m % l), b = Math.floor(m / l);
      !g && !o && (o = !0), r[m] ? (h++, m > 0 && g > 0 && r[m - 1] || (f += o ? s("M", g + d, 0.5 + b + d) : s("m", u, 0), u = 0, o = !1), g + 1 < l && r[m + 1] || (f += s("h", h), h = 0)) : u++;
    }
    return f;
  }
  return ct.render = function(l, d, f) {
    const u = t.getOptions(d), o = l.modules.size, h = l.modules.data, m = o + u.margin * 2, g = u.color.light.a ? "<path " + i(u.color.light, "fill") + ' d="M0 0h' + m + "v" + m + 'H0z"/>' : "", b = "<path " + i(u.color.dark, "stroke") + ' d="' + a(h, o, u.margin) + '"/>', v = 'viewBox="0 0 ' + m + " " + m + '"', k = '<svg xmlns="http://www.w3.org/2000/svg" ' + (u.width ? 'width="' + u.width + '" height="' + u.width + '" ' : "") + v + ' shape-rendering="crispEdges">' + g + b + `</svg>
`;
    return typeof f == "function" && f(null, k), k;
  }, ct;
}
var un;
function $a() {
  if (un) return ce;
  un = 1;
  const t = ha(), i = Ia(), s = _a(), a = Aa();
  function r(l, d, f, u, o) {
    const h = [].slice.call(arguments, 1), m = h.length, g = typeof h[m - 1] == "function";
    if (!g && !t())
      throw new Error("Callback required as last argument");
    if (g) {
      if (m < 2)
        throw new Error("Too few arguments provided");
      m === 2 ? (o = f, f = d, d = u = void 0) : m === 3 && (d.getContext && typeof o > "u" ? (o = u, u = void 0) : (o = u, u = f, f = d, d = void 0));
    } else {
      if (m < 1)
        throw new Error("Too few arguments provided");
      return m === 1 ? (f = d, d = u = void 0) : m === 2 && !d.getContext && (u = f, f = d, d = void 0), new Promise(function(b, v) {
        try {
          const N = i.create(f, u);
          b(l(N, d, u));
        } catch (N) {
          v(N);
        }
      });
    }
    try {
      const b = i.create(f, u);
      o(null, l(b, d, u));
    } catch (b) {
      o(b);
    }
  }
  return ce.create = i.create, ce.toCanvas = r.bind(null, s.render), ce.toDataURL = r.bind(null, s.renderToDataURL), ce.toString = r.bind(null, function(l, d, f) {
    return a.render(l, f);
  }), ce;
}
var Ma = $a();
function Pa(t) {
  const i = t.settings.display ?? {}, s = i.mode ?? "inline", a = (s === "launcher" || s === "popup") && i.launcher?.position === "left" ? ' position="left"' : "";
  return `<x-chatflow::form :id="${t.id}" mode="${s}"${a} />`;
}
function La(t, i) {
  return !t.id || t.version < 1 || !t.slug ? null : `${(i.siteUrl ?? location.origin).replace(/\/+$/, "")}/${(i.fullpageBase ?? "chat").replace(/^\/+|\/+$/g, "")}/${encodeURIComponent(t.slug)}/`;
}
function Ra(t, i, s) {
  const a = new URL(t);
  if (!["https:", "http:"].includes(a.protocol) || a.username || a.password) throw new TypeError("Invalid share URL");
  for (const r of s.steps) {
    const l = i[r.key];
    !["hidden", "calculated", "file_upload", "consent", "statement", "summary", "media"].includes(r.type) && l && l.length <= 2e3 && a.searchParams.set(`cff_prefill[${r.key}]`, l);
  }
  return a.href;
}
const Da = ["hidden", "calculated", "file_upload", "consent", "statement", "summary", "media", "address"];
function Fa({ form: t, config: i }) {
  const s = La(t, i), [a, r] = A.useState({}), [l, d] = A.useState(""), f = A.useMemo(() => s ? Ra(s, a, t.schema) : "", [s, a, t.schema]);
  A.useEffect(() => {
    let h = !0;
    return d(""), f && Ma.toDataURL(f, { width: 240, margin: 2, errorCorrectionLevel: "M" }).then((m) => h && d(m)).catch(() => {
    }), () => {
      h = !1;
    };
  }, [f]);
  const u = async (h, m) => {
    try {
      await navigator.clipboard.writeText(h), c.toast.success(m);
    } catch {
      c.toast.error(n("Could not copy. Select the text and copy it instead."));
    }
  }, o = Pa(t);
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
    /* @__PURE__ */ e.jsxs(c.Card, { children: [
      /* @__PURE__ */ e.jsxs(c.CardHeader, { children: [
        /* @__PURE__ */ e.jsx(c.CardTitle, { children: n("Link") }),
        /* @__PURE__ */ e.jsx(c.CardDescription, { children: s ? n("The form on its own page.") : n("Publish the form to get its link and QR code.") })
      ] }),
      s && /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-wrap cf:gap-2", children: [
          /* @__PURE__ */ e.jsx(c.Input, { readOnly: !0, value: f, className: "cf:min-w-48 cf:flex-1", "aria-label": n("Form link"), onFocus: (h) => h.target.select() }),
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
            /* @__PURE__ */ e.jsx("div", { className: "cf:grid cf:gap-3 cf:sm:grid-cols-2", children: t.schema.steps.filter((h) => !Da.includes(h.type)).map((h) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
              /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-prefill-${h.id}`, children: h.label || h.key }),
              /* @__PURE__ */ e.jsx(c.Input, { id: `cf-prefill-${h.id}`, value: a[h.key] ?? "", onChange: (m) => r({ ...a, [h.key]: m.target.value }) })
            ] }, h.id)) })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e.jsx(c.CollapsibleCard, { title: n("For developers"), description: n("The code that puts the form in a page of the website."), defaultOpen: !1, children: /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3", children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: n('Paste this Blade component into any view of your Laravel app. It shows the form as Settings → General has it now (inline, button or pop-up). Leave out mode="…" and it follows that setting when it changes.') }),
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-2", children: [
        /* @__PURE__ */ e.jsx(c.Input, { readOnly: !0, value: o, className: "cf:min-w-0 cf:font-mono", "aria-label": n("Embed code"), onFocus: (h) => h.target.select() }),
        /* @__PURE__ */ e.jsxs(c.Button, { variant: "outline", onClick: () => {
          u(o, n("Embed code copied."));
        }, children: [
          /* @__PURE__ */ e.jsx(ut, {}),
          " ",
          n("Copy")
        ] })
      ] })
    ] }) })
  ] });
}
function qa({ form: t, locale: i, onChange: s }) {
  const [a, r] = A.useState(""), l = t.settings.language ?? "site", d = l === "id" || l === "site" && /^id(?:[-_]|$)/i.test(i) ? Qs : pe, f = t.settings.phrases ?? {}, u = a.trim().toLowerCase(), o = Object.keys(pe).filter((m) => !u || [d[m], pe[m], f[m]].some((g) => g?.toLowerCase().includes(u))).sort((m, g) => +(g in f) - +(m in f)), h = (m, g) => {
    const b = { ...f };
    g.trim() ? b[m] = g : delete b[m], s({ ...t, settings: { ...t.settings, phrases: b } });
  };
  return /* @__PURE__ */ e.jsxs(c.Card, { children: [
    /* @__PURE__ */ e.jsxs(c.CardHeader, { children: [
      /* @__PURE__ */ e.jsx(c.CardTitle, { children: n("Chat texts") }),
      /* @__PURE__ */ e.jsx(c.CardDescription, { children: P(n("%d changed. Empty fields use the built-in text, shown in grey."), Object.keys(f).length) })
    ] }),
    /* @__PURE__ */ e.jsxs(c.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
      /* @__PURE__ */ e.jsx(c.Input, { "aria-label": n("Search texts"), placeholder: n("Search texts…"), value: a, onChange: (m) => r(m.target.value), className: "cf:max-w-sm" }),
      /* @__PURE__ */ e.jsx("div", { className: "cf:grid cf:gap-3 cf:sm:grid-cols-2", children: o.map((m) => /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
        /* @__PURE__ */ e.jsx(c.Label, { htmlFor: `cf-phrase-${m}`, className: "cf:font-normal cf:text-muted-foreground", children: pe[m] }),
        /* @__PURE__ */ e.jsx(D, { path: `settings.phrases.${m}`, children: (g) => /* @__PURE__ */ e.jsx(c.Input, { id: `cf-phrase-${m}`, ...g, value: f[m] ?? "", placeholder: d[m], onChange: (b) => h(m, b.target.value) }) })
      ] }, m)) }),
      Object.keys(f).length > 0 && /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", size: "sm", className: "cf:self-start", onClick: () => s({ ...t, settings: { ...t.settings, phrases: {} } }), children: n("Reset all texts") })
    ] })
  ] });
}
const Ua = 6e4, Oa = 1e4;
function Va(t, i, s) {
  const a = `admin/forms/${i}/lock`, r = `chatflow-left-${i}`;
  let l = !0, d = !1, f = !1, u = 0, o, h = Promise.resolve();
  const m = async () => {
    let x = Ua;
    u++;
    try {
      await t.request(a, "POST", {}), d = !0, f ? v() : l && await s.acquired();
    } catch (w) {
      w instanceof yt && w.code === "cff_form_locked" && (d = !1, x = Oa), l && !f && s.refused(w);
    } finally {
      u--;
    }
    l && !f && b(x);
  }, g = () => {
    h = m();
  }, b = (x) => {
    clearTimeout(o), o = setTimeout(g, x);
  }, v = () => {
    if (d) {
      d = !1, t.leave(a);
      try {
        localStorage.setItem(r, String(Date.now()));
      } catch {
      }
    }
  }, N = () => {
    f = !0, clearTimeout(o), u > 0 && (d = !0), v();
  }, k = (x) => {
    x.persisted && (f = !1, g());
  }, p = (x) => {
    x.key === r && !f && b(1e3);
  };
  return window.addEventListener("pagehide", N), window.addEventListener("pageshow", k), window.addEventListener("storage", p), g(), () => {
    l = !1, clearTimeout(o), window.removeEventListener("pagehide", N), window.removeEventListener("pageshow", k), window.removeEventListener("storage", p), Promise.all([h, s.idle()]).then(v);
  };
}
function za(t) {
  return new Promise((i) => {
    if (!t.state.saving) return i();
    const s = t.subscribe(() => {
      t.state.saving || (s(), i());
    });
  });
}
const Ha = 3e3;
function Ka(t, i) {
  const s = A.useMemo(() => new On(t, i), [t, i]), a = A.useSyncExternalStore(s.subscribe, s.snapshot), [r, l] = A.useState(!1), d = r || a.locked, [f, u] = A.useState(null), o = s.dirty(), h = A.useRef(i), [m, g] = A.useState(null);
  A.useEffect(() => {
    let k = !1;
    return s.subscribe(() => {
      const { form: p, issues: x, error: w, saving: T } = s.state;
      T && !k && (h.current = p), !T && k && (w || u(/* @__PURE__ */ new Date()), g(x.length ? { form: h.current, problems: ia(h.current, x) } : null)), k = T;
    });
  }, [s]), A.useEffect(() => {
    let k = !1;
    return Va(t, i.id, {
      idle: () => za(s),
      acquired: async () => {
        const p = k || s.state.locked;
        p && !s.dirty() && await s.reload(), k = !1, l(!1), p && s.dirty() && await s.save();
      },
      refused: (p) => {
        !(p instanceof yt) || p.code !== "cff_form_locked" || (!k && document.activeElement instanceof HTMLElement && document.activeElement.blur(), k = !0, l(!0));
      }
    });
  }, [t, s, i.id]);
  const b = A.useCallback(() => {
    !d && !s.state.conflict && !s.state.saving && s.save().catch(() => {
    });
  }, [s, d]);
  A.useEffect(() => {
    const k = window.setInterval(() => {
      const p = s.state;
      !d && !p.conflict && !(p.error && p.form === h.current) && !p.saving && s.dirty() && s.save().catch(() => {
      });
    }, Ha);
    return () => window.clearInterval(k);
  }, [s, d]);
  const v = A.useMemo(() => m ? ra(m.problems, m.form, a.form) : [], [m, a.form]);
  c.useUnsavedChanges(o, b);
  const N = A.useCallback((k) => s.edit(k), [s]);
  return { controller: s, state: a, form: a.form, dirty: o, savedAt: f, locked: d, problems: v, edit: N, saveNow: b };
}
const fn = 500;
function si({ formId: t, title: i, config: s, siteEmails: a }) {
  const r = Pn(s), [l, d] = A.useState(null), [f, u] = A.useState("");
  return c.useBreadcrumbs([{ label: n("Forms"), href: be.forms() }, { label: (l?.title ?? i) || n("Untitled form") }]), A.useEffect(() => {
    r.request(`admin/forms/${t}`).then(d).catch((o) => u(Ie(o)));
  }, [r, t]), l ? /* @__PURE__ */ e.jsx(Wa, { api: r, initial: l, siteEmails: a }) : /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-6", children: [
    /* @__PURE__ */ e.jsx(wt.Head, { title: i || n("Untitled form") }),
    /* @__PURE__ */ e.jsx(c.PageHeader, { title: i || n("Untitled form"), back: { href: be.forms(), label: n("Forms") } }),
    /* @__PURE__ */ e.jsx("p", { className: f ? "cf:text-sm cf:text-destructive" : "cf:text-sm cf:text-muted-foreground", role: f ? "alert" : "status", children: f || n("Loading…") })
  ] });
}
function Wa({ api: t, initial: i, siteEmails: s }) {
  const a = Ka(t, i), { controller: r, state: l, form: d, dirty: f, edit: u, locked: o, problems: h } = a, m = d.schema;
  c.useBreadcrumbs([{ label: n("Forms"), href: be.forms() }, { label: d.title || n("Untitled form") }]);
  const [g, b] = c.useConfirm(), [v, N] = A.useState(m.steps[0]?.id ?? ""), [k, p] = A.useState(!1), [x, w] = A.useState("build"), [T, M] = A.useState("general"), [C, y] = A.useState("content"), [E, B] = A.useState(null), [_, S] = A.useState(null), I = m.steps.find((j) => j.id === v), $ = (j) => {
    N(j), y("content");
  }, L = (j) => {
    j.tab && w(j.tab), j.tab === "settings" && M(j.part), j.stepId && (N(j.stepId), y(j.part)), B(j);
  };
  A.useEffect(() => {
    if (!E) return;
    const j = requestAnimationFrame(() => {
      hs(E.path), B(null);
    });
    return () => cancelAnimationFrame(j);
  }, [E]), A.useEffect(() => {
    !I && m.steps[0] && N(m.steps[0].id);
  }, [I, m.steps]), A.useEffect(() => {
    if (!d.version) return;
    let j = !0;
    return t.request(`admin/forms/${d.id}/published`).then((R) => j && S(R)).catch(() => j && S(null)), () => {
      j = !1;
    };
  }, [t, d.id, d.version]);
  const U = A.useMemo(() => Vn(_, d), [_, d]), W = A.useMemo(() => fs(d, t.config.siteUrl, t.config.features.turnstile, t.config.defaults?.spam?.captcha), [d, t.config]), $e = d.version > 0 && _ !== null && U.length > 0, te = (j) => u((R) => ({ ...R, schema: j })), Me = (j) => te({ ...m, steps: m.steps.map((R) => R.id === j.id ? j : R) }), ne = (j) => {
    const R = m.steps.findIndex((q) => q.id === v), F = R >= 0 ? [...m.steps.slice(0, R + 1), j, ...m.steps.slice(R + 1)] : [...m.steps, j];
    te({ ...m, steps: F }), $(j.id);
  }, se = (j) => ne(Wn(j, m.steps, r.reservedKeys())), ve = (j) => {
    m.steps.length <= 1 || g(
      P(n("Delete “%s”? Rules that use it are removed, and emails that depend on it are switched off. You can undo this."), j.label || j.key),
      () => u((R) => Yn(R, j.id)),
      { label: n("Delete field"), destructive: !0 }
    );
  }, he = async () => {
    try {
      await r.publish(), p(!1), c.toast.success(n("Published. Visitors now get this version."));
    } catch (j) {
      r.state.issues.length && p(!1), c.toast.error(Bn(j));
    }
  }, Pe = l.saving ? n("Saving…") : f && (l.error || h.length) ? n("Not saved") : f ? n("Unsaved changes") : a.savedAt ? P(n("Saved %s"), c.formatTime(a.savedAt)) : n("Saved");
  return /* @__PURE__ */ e.jsx(_e, { value: { problems: h, readOnly: o }, children: /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-6", children: [
    /* @__PURE__ */ e.jsx(wt.Head, { title: d.title || n("Untitled form") }),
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
          /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", "aria-label": n("Undo"), disabled: !l.history.length || l.saving || o, onClick: () => r.undo(), children: /* @__PURE__ */ e.jsx(ns, {}) }),
          /* @__PURE__ */ e.jsx(c.Button, { variant: "ghost", size: "icon", "aria-label": n("Redo"), disabled: !l.future.length || l.saving || o, onClick: () => r.redo(), children: /* @__PURE__ */ e.jsx(es, {}) })
        ] }),
        primary: /* @__PURE__ */ e.jsx(c.Button, { onClick: () => p(!0), disabled: !!l.conflict || o, children: n("Publish") }),
        children: [
          /* @__PURE__ */ e.jsx(c.Badge, { variant: "outline", role: "status", children: Pe }),
          d.version > 0 ? /* @__PURE__ */ e.jsx(c.Badge, { variant: "success", children: n("Live") }) : /* @__PURE__ */ e.jsx(c.Badge, { variant: "secondary", children: n("Not published") }),
          $e && /* @__PURE__ */ e.jsx(c.Badge, { variant: "warning", children: n("Unpublished changes") })
        ]
      }
    ),
    /* @__PURE__ */ e.jsx(Ja, { draft: a, onShow: L }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:max-w-xl cf:flex-col cf:gap-1.5", children: [
      /* @__PURE__ */ e.jsxs(c.Label, { htmlFor: "cf-form-title", children: [
        n("Form name"),
        " ",
        /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", className: "cf:text-destructive", children: "*" })
      ] }),
      /* @__PURE__ */ e.jsx(D, { path: "title", children: (j) => /* @__PURE__ */ e.jsx(
        c.Input,
        {
          id: "cf-form-title",
          value: d.title,
          maxLength: 500,
          "aria-required": "true",
          disabled: o,
          ...j,
          onChange: (R) => u((F) => ({ ...F, title: R.target.value }))
        }
      ) })
    ] }),
    /* @__PURE__ */ e.jsxs(c.Tabs, { value: x, onValueChange: w, children: [
      /* @__PURE__ */ e.jsxs(c.TabsList, { className: "cf:justify-start!", children: [
        ["build", "endings", "logic", "design", "settings", "emails"].map((j) => /* @__PURE__ */ e.jsxs(c.TabsTrigger, { value: j, children: [
          En(j),
          /* @__PURE__ */ e.jsx(Q, { on: (R) => R.tab === j })
        ] }, j)),
        /* @__PURE__ */ e.jsx(c.TabsTrigger, { value: "share", children: n("Share") }),
        /* @__PURE__ */ e.jsx(c.TabsTrigger, { value: "preview", children: n("Preview") })
      ] }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "build", className: "cf:mt-4", children: /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-1 cf:gap-6 cf:lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-between", children: [
            /* @__PURE__ */ e.jsx("h2", { className: "cf:text-sm cf:font-medium", children: P(n("Conversation · %d fields"), m.steps.length) }),
            /* @__PURE__ */ e.jsx(Ya, { available: t.config.features.fieldTypes, disabled: o || m.steps.length >= fn, onAdd: se })
          ] }),
          /* @__PURE__ */ e.jsx(
            c.SortableList,
            {
              items: m.steps,
              disabled: o,
              getId: (j) => j.id,
              getLabel: (j) => j.label || j.key,
              onReorder: (j) => te({ ...m, steps: j }),
              children: (j, { handle: R, index: F }) => /* @__PURE__ */ e.jsxs("div", { className: `cf:flex cf:items-center cf:gap-2 cf:rounded-md cf:border cf:bg-card cf:p-2 ${j.id === v ? "cf:border-primary cf:ring-1 cf:ring-primary" : ""}`, children: [
                /* @__PURE__ */ e.jsx(c.SortableHandle, { ...R, label: P(n("Move %s"), j.label || j.key) }),
                /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    "data-step-id": j.id,
                    "aria-pressed": j.id === v,
                    onClick: () => $(j.id),
                    className: "cf:flex cf:min-w-0 cf:flex-1 cf:flex-col cf:items-start cf:text-left",
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { className: "cf:flex cf:w-full cf:items-center cf:gap-2", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "cf:text-xs cf:text-muted-foreground cf:tabular-nums", children: String(F + 1).padStart(2, "0") }),
                        /* @__PURE__ */ e.jsx("span", { className: "cf:truncate cf:font-medium", children: j.label || j.key }),
                        /* @__PURE__ */ e.jsx(Q, { on: (q) => q.stepId === j.id })
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { className: "cf:text-xs cf:text-muted-foreground", children: [
                        Ct(j.type),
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
        I ? /* @__PURE__ */ e.jsx(
          Os,
          {
            step: I,
            tab: C,
            onTab: y,
            schema: m,
            reservedValues: r.reservedOptionValues(I.id),
            onChange: Me,
            onRenameKey: (j) => u((R) => Kn(R, I.id, j)),
            onRenameOption: (j, R) => u((F) => Hn(F, I.id, j, R)),
            actions: /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-1", children: [
              /* @__PURE__ */ e.jsx(
                c.Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "cf:size-8",
                  "aria-label": P(n("Duplicate “%s”"), I.label || I.key),
                  disabled: m.steps.length >= fn,
                  onClick: () => ne(zn(I, m.steps, r.reservedKeys())),
                  children: /* @__PURE__ */ e.jsx(ut, {})
                }
              ),
              /* @__PURE__ */ e.jsx(
                c.Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "cf:size-8 cf:text-destructive",
                  "aria-label": P(n("Delete “%s”"), I.label || I.key),
                  disabled: m.steps.length <= 1,
                  onClick: () => ve(I),
                  children: /* @__PURE__ */ e.jsx(J, {})
                }
              )
            ] })
          },
          I.id
        ) : /* @__PURE__ */ e.jsx(c.Card, { children: /* @__PURE__ */ e.jsx(c.CardContent, { className: "cf:text-muted-foreground", children: n("Add a field to start.") }) })
      ] }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "endings", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(O, { children: /* @__PURE__ */ e.jsx(ms, { form: d, siteUrl: t.config.siteUrl, onChange: (j) => u(() => j) }) }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "design", className: "cf:mt-4", children: /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-[minmax(0,1fr)] cf:gap-6 cf:xl:grid-cols-[minmax(0,1fr)_26rem]", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
          /* @__PURE__ */ e.jsx(O, { children: /* @__PURE__ */ e.jsx(fa, { form: d, onChange: (j) => u(() => j) }) }),
          /* @__PURE__ */ e.jsx(O, { children: /* @__PURE__ */ e.jsx(Lt, { form: d, group: "design", defaults: t.config.defaults, languages: t.config.languages, locale: t.config.locale, onChange: (j) => u(() => j) }) })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "cf:xl:sticky cf:xl:top-4 cf:xl:self-start", children: /* @__PURE__ */ e.jsx($t, { form: d, config: t.config }) })
      ] }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "settings", className: "cf:mt-4", children: /* @__PURE__ */ e.jsxs(c.Tabs, { value: T, onValueChange: M, children: [
        /* @__PURE__ */ e.jsxs(c.TabsList, { className: "cf:justify-start!", children: [
          /* @__PURE__ */ e.jsxs(c.TabsTrigger, { value: "general", children: [
            n("General"),
            /* @__PURE__ */ e.jsx(Q, { on: (j) => j.part === "general" })
          ] }),
          /* @__PURE__ */ e.jsxs(c.TabsTrigger, { value: "privacy", children: [
            n("Privacy"),
            /* @__PURE__ */ e.jsx(Q, { on: (j) => j.part === "privacy" })
          ] }),
          /* @__PURE__ */ e.jsxs(c.TabsTrigger, { value: "spam", children: [
            n("Spam"),
            /* @__PURE__ */ e.jsx(Q, { on: (j) => j.part === "spam" })
          ] }),
          /* @__PURE__ */ e.jsxs(c.TabsTrigger, { value: "wording", children: [
            n("Texts"),
            /* @__PURE__ */ e.jsx(Q, { on: (j) => j.part === "wording" })
          ] })
        ] }),
        ["general", "privacy", "spam"].map((j) => /* @__PURE__ */ e.jsx(c.TabsContent, { value: j, className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(O, { children: /* @__PURE__ */ e.jsx(Lt, { form: d, group: j, defaults: t.config.defaults, languages: t.config.languages, locale: t.config.locale, timezone: t.config.timezone, onChange: (R) => u(() => R) }) }) }, j)),
        /* @__PURE__ */ e.jsx(c.TabsContent, { value: "wording", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(O, { children: /* @__PURE__ */ e.jsx(qa, { form: d, locale: t.config.locale, onChange: (j) => u(() => j) }) }) })
      ] }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "emails", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(O, { children: /* @__PURE__ */ e.jsx(oa, { api: t, form: d, siteEmails: s, onChange: (j) => u(() => j), save: () => r.save() }) }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "share", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(Fa, { form: d, config: t.config }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "preview", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx("div", { className: "cf:mx-auto cf:w-full cf:max-w-3xl", children: /* @__PURE__ */ e.jsx($t, { form: d, config: t.config, height: 680 }) }) }),
      /* @__PURE__ */ e.jsx(c.TabsContent, { value: "logic", className: "cf:mt-4", children: /* @__PURE__ */ e.jsx(Gs, { form: d, onChange: (j) => u(() => j), onOpenStep: (j) => {
        $(j), w("build");
      } }) })
    ] }),
    /* @__PURE__ */ e.jsx(c.Dialog, { open: k, onOpenChange: p, children: /* @__PURE__ */ e.jsxs(c.DialogContent, { children: [
      /* @__PURE__ */ e.jsxs(c.DialogHeader, { children: [
        /* @__PURE__ */ e.jsx(c.DialogTitle, { children: d.version > 0 ? n("Publish a new version?") : n("Publish this form?") }),
        /* @__PURE__ */ e.jsx(c.DialogDescription, { children: d.version > 0 ? n("Visitors who start the form from now on get the new version. Conversations in progress keep the one they started with.") : n("The form becomes available to visitors. Later edits stay in the draft until you publish again.") })
      ] }),
      d.version > 0 && (U.length ? /* @__PURE__ */ e.jsx("ul", { className: "cf:list-disc cf:pl-5 cf:text-sm", children: U.map((j) => /* @__PURE__ */ e.jsx("li", { children: j }, j)) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: n("Nothing changed since the live version.") })),
      W.length > 0 && /* @__PURE__ */ e.jsxs("div", { role: "status", className: "cf:rounded-md cf:border cf:border-amber-500/50 cf:bg-amber-500/5 cf:p-3 cf:text-sm", children: [
        /* @__PURE__ */ e.jsx("p", { className: "cf:font-medium", children: n("Check before you publish") }),
        /* @__PURE__ */ e.jsx("ul", { className: "cf:mt-1 cf:list-disc cf:pl-5", children: W.map((j) => /* @__PURE__ */ e.jsx("li", { children: j.text }, j.text)) })
      ] }),
      /* @__PURE__ */ e.jsxs(c.DialogFooter, { children: [
        /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", onClick: () => p(!1), children: n("Cancel") }),
        /* @__PURE__ */ e.jsx(c.Button, { onClick: () => {
          he();
        }, disabled: l.saving || o, children: l.saving ? n("Publishing…") : d.version > 0 ? n("Publish new version") : n("Publish") })
      ] })
    ] }) })
  ] }) });
}
function Ya({ available: t, disabled: i, onAdd: s }) {
  return /* @__PURE__ */ e.jsxs(c.DropdownMenu, { children: [
    /* @__PURE__ */ e.jsx(c.DropdownMenuTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsxs(c.Button, { size: "sm", disabled: i, children: [
      /* @__PURE__ */ e.jsx(z, {}),
      " ",
      n("Add a field")
    ] }) }),
    /* @__PURE__ */ e.jsx(c.DropdownMenuContent, { align: "end", className: "cf:max-h-96 cf:overflow-y-auto", children: Ls(t).map((a, r) => /* @__PURE__ */ e.jsxs("div", { children: [
      r > 0 && /* @__PURE__ */ e.jsx(c.DropdownMenuSeparator, {}),
      /* @__PURE__ */ e.jsx(c.DropdownMenuLabel, { children: a.label }),
      a.types.map((l) => /* @__PURE__ */ e.jsx(c.DropdownMenuItem, { onSelect: () => s(l), children: Ct(l) }, l))
    ] }, a.label)) })
  ] });
}
function Ja({ draft: t, onShow: i }) {
  const { controller: s, state: a, problems: r } = t;
  return t.locked ? /* @__PURE__ */ e.jsx(
    ke,
    {
      tone: "warning",
      title: n("Another admin is editing this form"),
      text: n("You can look around, but not change anything yet. What you typed before is kept. Once they close the form, you can edit it here, usually within seconds.")
    }
  ) : a.conflict ? /* @__PURE__ */ e.jsxs(
    ke,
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
  ) : r.length ? /* @__PURE__ */ e.jsx(ke, { tone: "error", title: t.dirty ? n("The draft was not saved") : n("The form was not published"), text: n("Check the marked fields. What you typed is kept."), children: /* @__PURE__ */ e.jsx("ul", { className: "cf:w-full cf:list-disc cf:pl-5 cf:text-sm", children: r.slice(0, 10).map((l, d) => /* @__PURE__ */ e.jsxs("li", { children: [
    /* @__PURE__ */ e.jsx("button", { type: "button", className: "cf:text-left cf:font-medium cf:underline cf:underline-offset-4", onClick: () => i(l), children: l.where || n("Form") }),
    ": ",
    l.text
  ] }, d)) }) }) : a.error && !a.issues.length ? /* @__PURE__ */ e.jsx(ke, { tone: "error", title: n("The draft was not saved"), text: a.error, children: /* @__PURE__ */ e.jsx(c.Button, { variant: "outline", size: "sm", onClick: () => t.saveNow(), children: n("Try again") }) }) : null;
}
function ke({ tone: t, title: i, text: s, children: a }) {
  return /* @__PURE__ */ e.jsxs("div", { role: "alert", className: `cf:flex cf:flex-wrap cf:items-center cf:gap-3 cf:rounded-lg cf:border cf:p-4 ${t === "error" ? "cf:border-destructive/50 cf:bg-destructive/5" : "cf:border-amber-500/50 cf:bg-amber-500/5"}`, children: [
    /* @__PURE__ */ e.jsxs("div", { className: "cf:min-w-0 cf:flex-1", children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:font-medium", children: i }),
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: s })
    ] }),
    a
  ] });
}
export {
  si as default
};
