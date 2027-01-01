import { c as p, _ as n, s as r } from "./urls-CZGECuXm.js";
const o = {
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
o.node;
const b = p(o), h = ["completed", "partial", "abandoned", "spam", "trash"];
function u(t) {
  return {
    completed: n("Completed"),
    partial: n("Incomplete"),
    abandoned: n("Abandoned"),
    spam: n("Spam"),
    trash: n("Trash")
  }[t] ?? t;
}
function i(t) {
  return t + " " + n("This permanently deletes all attachments. Changing the status back won’t restore them.");
}
function g(t) {
  if (t === "spam" || t === "abandoned")
    return i(r(n("Change the status to “%s”?"), u(t)));
}
function y(t) {
  return i(r(t === 1 ? n("Mark %d submission as spam?") : n("Mark %d submissions as spam?"), t));
}
function _(t) {
  return t.status === "failed" || t.status === "sent" || t.status === "pending" && t.attempts > 0;
}
const q = [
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
  return t == null ? "" : Array.isArray(t) ? t.map(s).join(", ") : typeof t == "object" ? Object.entries(t).map(([a, e]) => `${a}: ${s(e)}`).join(", ") : String(t);
}
function d(t) {
  return Object.fromEntries(
    Object.entries(t).filter(([, a]) => a !== void 0 && a !== "")
  );
}
function I(t, a, e, c, l, m = "csv") {
  return {
    ...t.formId ? { formId: t.formId } : {},
    filters: d(t),
    ...a.length ? { ids: [...a] } : {},
    columns: [...e],
    headerStyle: c,
    delimiter: l,
    format: m
  };
}
function L(t) {
  return {
    eq: n("Equals"),
    neq: n("Does not equal"),
    contains: n("Contains"),
    gt: n("Greater than"),
    gte: n("Greater than or equal to"),
    lt: n("Less than"),
    lte: n("Less than or equal to"),
    is_empty: n("Is empty"),
    is_not_empty: n("Is not empty")
  }[t] ?? t;
}
function j(t) {
  return t === "completed" ? "success" : t === "spam" || t === "trash" ? "destructive" : "secondary";
}
export {
  b as S,
  j as a,
  y as b,
  q as c,
  s as d,
  I as e,
  h as f,
  g,
  L as o,
  _ as r,
  u as s
};
