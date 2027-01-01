import { t as q, a as m } from "./main-CI5MRZra.js";
const T = globalThis.Sunrice;
if (!T) throw new Error("[sunrice] This bundle needs the Sunrice admin panel (window.Sunrice is missing).");
const ie = T.modules["react/jsx-runtime"], _ = globalThis.Sunrice;
if (!_) throw new Error("[sunrice] This bundle needs the Sunrice admin panel (window.Sunrice is missing).");
const A = _.modules["@inertiajs/react"], v = globalThis.Sunrice;
if (!v) throw new Error("[sunrice] This bundle needs the Sunrice admin panel (window.Sunrice is missing).");
const oe = v.modules["@imajiner/admin-sdk/ui"], N = globalThis.Sunrice;
if (!N) throw new Error("[sunrice] This bundle needs the Sunrice admin panel (window.Sunrice is missing).");
const l = N.modules.react;
const D = (t) => t?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
function K(t, e, s = []) {
  if (e == null)
    throw new Error("[lucide]: iconNode is required when icon name is used");
  return {
    name: D(t),
    size: 24,
    node: e,
    ...s.length > 0 ? { aliases: s } : {}
  };
}
const O = (t) => {
  let e = "", s = !1;
  for (const n of t) {
    if (n === "-" || n === "_" || n <= " ") {
      s = e.length > 0;
      continue;
    }
    e.length === 0 ? e += n.toLowerCase() : e += s ? n.toUpperCase() : n, s = !1;
  }
  return e;
};
const G = (t) => {
  const e = O(t);
  return e.charAt(0).toUpperCase() + e.slice(1);
};
const x = (...t) => t.filter((e, s, n) => !!e && e.trim() !== "" && n.indexOf(e) === s).join(" ").trim();
const d = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};
function $(t) {
  return t != null;
}
function M(t, e = {}) {
  const s = e.attributeNames ?? {}, n = (a) => s[a] ?? a, i = t.size ?? t.width ?? d.width, r = t.size ?? t.height ?? d.height, o = t.aliases?.filter((a) => typeof a == "string" && a.trim() !== "").map((a) => `lucide-${a}`) ?? [], c = [...t.name ? [`lucide-${t.name}`] : [], ...o], u = e.className?.split(" ").filter(Boolean) ?? [], p = e.includeDefaultClasses === !1 ? x(...u) : x("lucide", ...c, ...u), k = e.absoluteStrokeWidth ? Number(e.strokeWidth ?? d["stroke-width"]) * Number(t.size ?? t.width ?? d.width) / Number(e.size ?? e.width ?? d.width) : e.strokeWidth ?? d["stroke-width"];
  return [
    "svg",
    {
      ...Object.entries(d).reduce((a, [h, f]) => (a[n(h)] = f, a), {}),
      ..."color" in e && e.color && {
        [n("stroke")]: e.color
      },
      ..."size" in e && $(e.size) && {
        [n("width")]: e.size,
        [n("height")]: e.size
      },
      ..."width" in e && $(e.width) && {
        [n("width")]: e.width
      },
      ..."height" in e && $(e.height) && {
        [n("height")]: e.height
      },
      [n("stroke-width")]: k,
      ...p && {
        [n("class")]: p
      },
      [n("viewBox")]: `0 0 ${i} ${r}`,
      ...e.hasA11yProp === !1 ? {
        [n("aria-hidden")]: "true"
      } : {},
      ..."attributes" in e && e.attributes
    },
    t.node.map((a) => {
      const [h, f, b] = a, S = e.nonScalingStroke ? { [n("vector-effect")]: "non-scaling-stroke", ...f } : f;
      return b ? [h, S, b] : [h, S];
    })
  ];
}
function V(t, e = {}) {
  return M(t, {
    ...e,
    attributeNames: {
      ...e.attributeNames,
      class: "className",
      "stroke-width": "strokeWidth",
      "stroke-linecap": "strokeLinecap",
      "stroke-linejoin": "strokeLinejoin",
      "vector-effect": "vectorEffect"
    }
  });
}
const X = (t) => {
  for (const e in t)
    if (e.startsWith("aria-") || e === "role" || e === "title")
      return !0;
  return !1;
}, Y = l.createContext({}), H = () => l.useContext(Y), J = l.forwardRef(
  ({
    color: t,
    size: e,
    width: s,
    height: n,
    strokeWidth: i,
    absoluteStrokeWidth: r,
    nonScalingStroke: o,
    className: c = "",
    children: u,
    iconNode: p = [],
    icon: k = {
      node: p,
      aliases: [],
      size: 24
    },
    ...y
  }, a) => {
    const {
      size: h = 24,
      strokeWidth: f = 2,
      absoluteStrokeWidth: b = !1,
      nonScalingStroke: S = !1,
      color: L = "currentColor",
      className: z = ""
    } = H() ?? {}, W = !!u || X(y), [F, I, R = []] = V(k, {
      color: t ?? L,
      width: s ?? e ?? h,
      height: n ?? e ?? h,
      strokeWidth: i ?? f,
      absoluteStrokeWidth: r ?? b,
      nonScalingStroke: o ?? S,
      className: x(z, c),
      hasA11yProp: W,
      attributes: y
    });
    return l.createElement(
      F,
      {
        ref: a,
        ...I
      },
      [
        ...R.map(([U, B]) => l.createElement(U, B)),
        ...Array.isArray(u) ? u : [u]
      ]
    );
  }
);
function ae(t, e = [], s = []) {
  const n = typeof t == "string" ? K(t, e, s) : t, i = l.forwardRef(
    ({ className: r, ...o }, c) => l.createElement(J, {
      ref: c,
      icon: n,
      className: r,
      ...o
    })
  );
  return n.name && (i.displayName = G(n.name)), i;
}
function Q(t) {
  try {
    return q(t);
  } catch {
    return t;
  }
}
function w(t, e) {
  return Q(t);
}
function Z(t, ...e) {
  let s = 0;
  return t.replace(/%(?:(\d+)\$)?([sd%])/g, (n, i, r) => {
    if (r === "%") return "%";
    const o = e[i ? Number(i) - 1 : s++];
    return String(r === "d" ? Math.trunc(Number(o)) : o ?? "");
  });
}
const ee = ["short_text", "long_text", "email", "phone", "number", "rating", "scale", "nps", "slider", "date", "single_choice", "multi_choice", "yes_no", "consent", "hidden", "statement", "summary"], P = [...ee, "address", "media", "file_upload", "calculated"], j = /* @__PURE__ */ new Set();
function te(t) {
  for (const e of t) /^[a-z][a-z0-9_]{0,63}$/.test(e) && !P.includes(e) && j.add(e);
}
const ce = (t) => P.includes(t) || j.has(t), le = (t) => ["statement", "summary", "media"].includes(t);
function ue(t, e) {
  return t.capabilities?.[e] === !0;
}
class g extends Error {
  constructor(e, s, n, i = {}) {
    super(s), this.code = e, this.status = n, this.data = i;
  }
}
class se {
  constructor(e, s = (n, i) => globalThis.fetch(n, i)) {
    this.config = e, this.transport = s, te(e.features?.fieldTypes ?? []);
  }
  /**
   * Build an admin REST URL for both pretty and plain permalinks. With plain
   * permalinks `restUrl` already contains `?rest_route=/cff/v1/`, so appending
   * `?page=1` directly would make the page parameter part of the route.
   */
  urlFor(e) {
    const s = new URL(this.config.restUrl, globalThis.location?.href ?? "https://localhost/"), [n, i = ""] = e.split("?");
    if (s.searchParams.has("rest_route")) {
      const r = (s.searchParams.get("rest_route") ?? "").replace(/\/$/, "");
      s.searchParams.set("rest_route", `${r}/${n}`);
    } else
      s.pathname = `${s.pathname.replace(/\/$/, "")}/${n}`;
    for (const [r, o] of new URLSearchParams(i)) s.searchParams.set(r, o);
    return s.href;
  }
  async request(e, s = "GET", n, i) {
    if (!e.startsWith("admin/") || e.includes("..") || e.includes("://") || /\\|%2e|%2f|%5c/i.test(e.split("?")[0] ?? ""))
      throw new Error("Invalid admin API path");
    const r = await this.transport(this.urlFor(e), {
      method: s,
      credentials: "same-origin",
      cache: "no-store",
      redirect: "error",
      // Laravel: CSRF token instead of the WordPress REST nonce; Accept makes errors come back as JSON.
      headers: { "X-CSRF-TOKEN": this.config.nonce, "Content-Type": "application/json", Accept: "application/json" },
      ...n === void 0 ? {} : { body: JSON.stringify(n) },
      ...i ? { signal: i } : {}
    }), o = await r.json().catch(() => null);
    if (!r.ok) {
      const c = o && typeof o == "object" ? o : {};
      throw new g(
        String(c.code ?? "cff_http_error"),
        String(c.message ?? w("The request failed. Please try again.")),
        r.status,
        c.data ?? {}
      );
    }
    return o;
  }
  /** Takes back what the page held, also while its tab closes: nobody waits for the answer. */
  leave(e) {
    this.transport(this.urlFor(e), {
      method: "DELETE",
      credentials: "same-origin",
      keepalive: !0,
      headers: { "X-CSRF-TOKEN": this.config.nonce, "Content-Type": "application/json", Accept: "application/json" }
    }).catch(() => {
    });
  }
}
function he(t) {
  if (!(t instanceof Error)) return w("An unexpected error occurred.");
  const e = t instanceof g && Array.isArray(t.data.errors) ? t.data.errors : [], s = e.find((r) => r && typeof r.message == "string");
  if (!s) return t.message;
  const n = typeof s.path == "string" && s.path ? `${s.path}: ` : "", i = e.length > 1 ? ` ${Z(w("(and %d more)"), e.length - 1)}` : "";
  return `${t.message} ${n}${String(s.message)}${i}`;
}
class ne extends se {
  async request(e, s = "GET", n, i) {
    if (s === "PUT" && /^admin\/forms\/\d+$/.test(e) && !String(n.title ?? "").trim())
      throw C("/title", "missing_title", w("Give the form a name."));
    try {
      return await super.request(e, s, n, i);
    } catch (r) {
      if (r instanceof g && r.code === "cff_immutable_id" && typeof r.data.path == "string") throw C(r.data.path, "immutable", r.message);
      if (r instanceof g) r.message = w(r.message);
      else if (r instanceof TypeError) throw new Error(w("The request failed. Please try again."));
      throw r;
    }
  }
}
function C(t, e, s) {
  return new g("cff_invalid_schema", s, 422, { errors: [{ path: t, code: e, message: s }] });
}
function de(t) {
  return l.useMemo(() => new ne(t), [t]);
}
const fe = {
  forms: (t = {}) => E(m("chatflow/forms"), t),
  createForm: () => m("chatflow/forms/create"),
  form: (t) => m(`chatflow/forms/${t}`),
  formAction: (t, e) => m(`chatflow/forms/${t}/${e}`),
  submissions: (t = {}) => E(m("chatflow/submissions"), t),
  submission: (t) => m(`chatflow/submissions/${t}`)
};
function E(t, e) {
  const s = new URLSearchParams();
  for (const [i, r] of Object.entries(e))
    r !== void 0 && r !== "" && s.set(i, String(r));
  const n = s.toString();
  return n ? `${t}?${n}` : t;
}
function me(t, e) {
  const s = new URL(A.usePage().url, window.location.origin), n = s.searchParams.get("tab") ?? "", i = (r) => {
    r === t ? s.searchParams.delete("tab") : s.searchParams.set("tab", r), A.router.replace({ url: s.pathname + s.search + s.hash, preserveState: !0, preserveScroll: !0 });
  };
  return { value: e.includes(n) ? n : t, onValueChange: i };
}
export {
  g as A,
  w as _,
  de as a,
  fe as b,
  ae as c,
  l as d,
  he as e,
  le as f,
  me as g,
  ue as h,
  ce as i,
  ie as j,
  A as r,
  Z as s,
  oe as u
};
