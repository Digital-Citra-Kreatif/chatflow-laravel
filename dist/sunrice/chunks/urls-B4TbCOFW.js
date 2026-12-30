import { t as U, a as m } from "./main-8dfq6LL3.js";
const C = globalThis.Sunrice;
if (!C) throw new Error("[sunrice] This bundle needs the Sunrice admin panel (window.Sunrice is missing).");
const re = C.modules["react/jsx-runtime"], E = globalThis.Sunrice;
if (!E) throw new Error("[sunrice] This bundle needs the Sunrice admin panel (window.Sunrice is missing).");
const u = E.modules.react, N = globalThis.Sunrice;
if (!N) throw new Error("[sunrice] This bundle needs the Sunrice admin panel (window.Sunrice is missing).");
const ie = N.modules["@inertiajs/react"], T = globalThis.Sunrice;
if (!T) throw new Error("[sunrice] This bundle needs the Sunrice admin panel (window.Sunrice is missing).");
const oe = T.modules["@imajiner/admin-sdk/ui"];
const q = (t) => t?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
function D(t, e, s = []) {
  if (e == null)
    throw new Error("[lucide]: iconNode is required when icon name is used");
  return {
    name: q(t),
    size: 24,
    node: e,
    ...s.length > 0 ? { aliases: s } : {}
  };
}
const G = (t) => {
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
const K = (t) => {
  const e = G(t);
  return e.charAt(0).toUpperCase() + e.slice(1);
};
const x = (...t) => t.filter((e, s, n) => !!e && e.trim() !== "" && n.indexOf(e) === s).join(" ").trim();
const h = {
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
  const s = e.attributeNames ?? {}, n = (c) => s[c] ?? c, i = t.size ?? t.width ?? h.width, r = t.size ?? t.height ?? h.height, o = t.aliases?.filter((c) => typeof c == "string" && c.trim() !== "").map((c) => `lucide-${c}`) ?? [], a = [...t.name ? [`lucide-${t.name}`] : [], ...o], l = e.className?.split(" ").filter(Boolean) ?? [], w = e.includeDefaultClasses === !1 ? x(...l) : x("lucide", ...a, ...l), k = e.absoluteStrokeWidth ? Number(e.strokeWidth ?? h["stroke-width"]) * Number(t.size ?? t.width ?? h.width) / Number(e.size ?? e.width ?? h.width) : e.strokeWidth ?? h["stroke-width"];
  return [
    "svg",
    {
      ...Object.entries(h).reduce((c, [d, f]) => (c[n(d)] = f, c), {}),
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
      ...w && {
        [n("class")]: w
      },
      [n("viewBox")]: `0 0 ${i} ${r}`,
      ...e.hasA11yProp === !1 ? {
        [n("aria-hidden")]: "true"
      } : {},
      ..."attributes" in e && e.attributes
    },
    t.node.map((c) => {
      const [d, f, g] = c, b = e.nonScalingStroke ? { [n("vector-effect")]: "non-scaling-stroke", ...f } : f;
      return g ? [d, b, g] : [d, b];
    })
  ];
}
function O(t, e = {}) {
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
const Y = (t) => {
  for (const e in t)
    if (e.startsWith("aria-") || e === "role" || e === "title")
      return !0;
  return !1;
}, H = u.createContext({}), J = () => u.useContext(H), Q = u.forwardRef(
  ({
    color: t,
    size: e,
    width: s,
    height: n,
    strokeWidth: i,
    absoluteStrokeWidth: r,
    nonScalingStroke: o,
    className: a = "",
    children: l,
    iconNode: w = [],
    icon: k = {
      node: w,
      aliases: [],
      size: 24
    },
    ...y
  }, c) => {
    const {
      size: d = 24,
      strokeWidth: f = 2,
      absoluteStrokeWidth: g = !1,
      nonScalingStroke: b = !1,
      color: j = "currentColor",
      className: L = ""
    } = J() ?? {}, z = !!l || Y(y), [W, F, I = []] = O(k, {
      color: t ?? j,
      width: s ?? e ?? d,
      height: n ?? e ?? d,
      strokeWidth: i ?? f,
      absoluteStrokeWidth: r ?? g,
      nonScalingStroke: o ?? b,
      className: x(L, a),
      hasA11yProp: z,
      attributes: y
    });
    return u.createElement(
      W,
      {
        ref: c,
        ...F
      },
      [
        ...I.map(([B, R]) => u.createElement(B, R)),
        ...Array.isArray(l) ? l : [l]
      ]
    );
  }
);
function ce(t, e = [], s = []) {
  const n = typeof t == "string" ? D(t, e, s) : t, i = u.forwardRef(
    ({ className: r, ...o }, a) => u.createElement(Q, {
      ref: a,
      icon: n,
      className: r,
      ...o
    })
  );
  return n.name && (i.displayName = K(n.name)), i;
}
function V(t) {
  try {
    return U(t);
  } catch {
    return t;
  }
}
function p(t, e) {
  return V(t);
}
function X(t, ...e) {
  let s = 0;
  return t.replace(/%(?:(\d+)\$)?([sd%])/g, (n, i, r) => {
    if (r === "%") return "%";
    const o = e[i ? Number(i) - 1 : s++];
    return String(r === "d" ? Math.trunc(Number(o)) : o ?? "");
  });
}
const Z = ["short_text", "long_text", "email", "phone", "number", "rating", "scale", "nps", "slider", "date", "single_choice", "multi_choice", "yes_no", "consent", "hidden", "statement", "summary"], v = [...Z, "address", "media", "file_upload", "calculated"], P = /* @__PURE__ */ new Set();
function ee(t) {
  for (const e of t) /^[a-z][a-z0-9_]{0,63}$/.test(e) && !v.includes(e) && P.add(e);
}
const ae = (t) => v.includes(t) || P.has(t), ue = (t) => ["statement", "summary", "media"].includes(t);
function le(t, e) {
  return t.capabilities?.[e] === !0;
}
class S extends Error {
  constructor(e, s, n, i = {}) {
    super(s), this.code = e, this.status = n, this.data = i;
  }
}
class te {
  constructor(e, s = (n, i) => globalThis.fetch(n, i)) {
    this.config = e, this.transport = s, ee(e.features?.fieldTypes ?? []);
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
      const a = o && typeof o == "object" ? o : {};
      throw new S(
        String(a.code ?? "cff_http_error"),
        String(a.message ?? p("The request failed. Please try again.")),
        r.status,
        a.data ?? {}
      );
    }
    return o;
  }
}
function de(t) {
  if (!(t instanceof Error)) return p("An unexpected error occurred.");
  const e = t instanceof S && Array.isArray(t.data.errors) ? t.data.errors : [], s = e.find((r) => r && typeof r.message == "string");
  if (!s) return t.message;
  const n = typeof s.path == "string" && s.path ? `${s.path}: ` : "", i = e.length > 1 ? ` ${X(p("(and %d more)"), e.length - 1)}` : "";
  return `${t.message} ${n}${String(s.message)}${i}`;
}
class se extends te {
  async request(e, s = "GET", n, i) {
    if (s === "PUT" && /^admin\/forms\/\d+$/.test(e) && !String(n.title ?? "").trim())
      throw _("/title", "missing_title", p("Give the form a name."));
    try {
      return await super.request(e, s, n, i);
    } catch (r) {
      throw r instanceof S && r.code === "cff_immutable_id" && typeof r.data.path == "string" ? _(r.data.path, "immutable", r.message) : r;
    }
  }
}
function _(t, e, s) {
  return new S("cff_invalid_schema", s, 422, { errors: [{ path: t, code: e, message: s }] });
}
function he(t) {
  return u.useMemo(() => new se(t), [t]);
}
const fe = {
  forms: (t = {}) => A(m("chatflow/forms"), t),
  createForm: () => m("chatflow/forms/create"),
  form: (t) => m(`chatflow/forms/${t}`),
  formAction: (t, e) => m(`chatflow/forms/${t}/${e}`),
  submissions: (t = {}) => A(m("chatflow/submissions"), t),
  submission: (t) => m(`chatflow/submissions/${t}`)
};
function A(t, e) {
  const s = new URLSearchParams();
  for (const [i, r] of Object.entries(e))
    r !== void 0 && r !== "" && s.set(i, String(r));
  const n = s.toString();
  return n ? `${t}?${n}` : t;
}
export {
  S as A,
  p as _,
  he as a,
  u as b,
  ce as c,
  fe as d,
  de as e,
  ue as f,
  le as g,
  ae as i,
  re as j,
  ie as r,
  X as s,
  oe as u
};
