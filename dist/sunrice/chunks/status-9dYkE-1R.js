import { c as l, _ as e } from "./urls-CgN0d7qD.js";
const r = {
  name: "star",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
        key: "r04s7s"
      }
    ]
  ]
};
r.node;
const u = l(r), d = ["completed", "partial", "abandoned", "spam", "trash"];
function f(t) {
  return {
    completed: e("Completed"),
    partial: e("Incomplete"),
    abandoned: e("Abandoned"),
    spam: e("Spam"),
    trash: e("Trash")
  }[t] ?? t;
}
function b(t) {
  return t.status === "failed" || t.status === "sent" || t.status === "pending" && t.attempts > 0;
}
const _ = [
  "eq",
  "neq",
  "contains",
  "gt",
  "gte",
  "lt",
  "lte",
  "is_empty",
  "is_not_empty"
];
function s(t) {
  return t == null ? "" : Array.isArray(t) ? t.map(s).join(", ") : typeof t == "object" ? Object.entries(t).map(([n, a]) => `${n}: ${s(a)}`).join(", ") : String(t);
}
function p(t) {
  return Object.fromEntries(
    Object.entries(t).filter(([, n]) => n !== void 0 && n !== "")
  );
}
function h(t, n, a, o, i, c = "csv") {
  return {
    ...t.formId ? { formId: t.formId } : {},
    filters: p(t),
    ...n.length ? { ids: [...n] } : {},
    columns: [...a],
    headerStyle: o,
    delimiter: i,
    format: c
  };
}
function y(t) {
  return {
    eq: e("Equals"),
    neq: e("Does not equal"),
    contains: e("Contains"),
    gt: e("Greater than"),
    gte: e("Greater than or equal to"),
    lt: e("Less than"),
    lte: e("Less than or equal to"),
    is_empty: e("Is empty"),
    is_not_empty: e("Is not empty")
  }[t] ?? t;
}
function q(t) {
  return t === "completed" ? "success" : t === "spam" || t === "trash" ? "destructive" : "secondary";
}
export {
  u as S,
  q as a,
  _ as b,
  d as c,
  s as d,
  h as e,
  y as o,
  b as r,
  f as s
};
