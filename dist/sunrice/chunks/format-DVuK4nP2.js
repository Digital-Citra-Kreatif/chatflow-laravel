import { s as l, _ as s, u as p } from "./urls-N6zK0isY.js";
function m(t) {
  if (!t) return null;
  const n = new Date(/[zZ]|[+-]\d\d:?\d\d$/.test(t) ? t : `${t.replace(" ", "T")}Z`);
  return Number.isNaN(n.getTime()) ? null : n;
}
function g(t) {
  return p.formatDateTime(m(t));
}
function a() {
  const t = document.documentElement.lang || "en";
  return t === "en" ? "en-GB" : t;
}
function h(t) {
  const n = Math.max(0, Math.round(t / 1e3)), r = (n < 3600 ? [["minute", Math.floor(n / 60)], ["second", n % 60]] : [["hour", Math.floor(n / 3600)], ["minute", Math.floor(n % 3600 / 60)]]).filter(([, o]) => o > 0);
  return (r.length ? r : [["second", 0]]).map(([o, i]) => new Intl.NumberFormat(a(), { style: "unit", unit: o, unitDisplay: "long" }).format(i)).join(" ");
}
function y(t) {
  const n = t.split(/[-_]/)[0];
  try {
    return new Intl.DisplayNames([a()], { type: "language" }).of(n) ?? t;
  } catch {
    return t;
  }
}
function b(t) {
  return l(s("Response #%d"), t);
}
function w(t, n = /* @__PURE__ */ new Date()) {
  const e = m(t);
  if (!e) return "";
  const r = Math.round((e.getTime() - n.getTime()) / 1e3), o = [["year", 31536e3], ["month", 2592e3], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60]], i = new Intl.RelativeTimeFormat(a(), { numeric: "auto" });
  for (const [c, f] of o)
    if (Math.abs(r) >= f) return i.format(Math.round(r / f), c);
  return i.format(0, "minute");
}
function N(t) {
  return new Intl.NumberFormat(a(), { style: "percent", maximumFractionDigits: 1 }).format(t / 100);
}
function T(t) {
  return new Intl.NumberFormat(a()).format(t);
}
function D(t) {
  return t?.options?.length ? Object.fromEntries(t.options.map((n) => [n.value, n.label])) : void 0;
}
function M(t, n, e) {
  return t === !0 ? s("Yes") : t === !1 ? s("No") : n(e ? u(t, e) : t);
}
function u(t, n) {
  if (typeof t == "string") return Object.prototype.hasOwnProperty.call(n, t) ? n[t] : t;
  if (Array.isArray(t)) return t.map((e) => u(e, n));
  if (t && typeof t == "object") {
    const e = t;
    if (typeof e.value == "string" && typeof e.other == "string") return `${u(e.value, n)}: ${e.other}`;
  }
  return t;
}
export {
  N as a,
  g as b,
  b as c,
  M as d,
  h as e,
  T as f,
  y as l,
  D as o,
  w as r
};
