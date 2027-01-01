import { c as x, u as s, b as c, _ as a, a as k, d as u, j as e, r as h, s as N, A as w, e as F } from "./urls-DjdYiCu7.js";
import { i as _ } from "./formIO-VApYjiqA.js";
import { b as T } from "./model-B0h7DIhe.js";
import { l as S } from "./format-CAY7axTz.js";
const p = {
  name: "file-plus-corner",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M11.35 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v5.35",
        key: "17jvcc"
      }
    ],
    ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
    ["path", { d: "M14 19h6", key: "bvotb8" }],
    ["path", { d: "M17 16v6", key: "18yu1i" }]
  ],
  aliases: ["file-plus-2"]
};
p.node;
const A = x(p);
const j = {
  name: "upload",
  size: 24,
  node: [
    ["path", { d: "M12 3v12", key: "1x0j5s" }],
    ["path", { d: "m17 8-5-5-5 5", key: "7q97r8" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }]
  ]
};
j.node;
const B = x(j);
function D({ templates: C, config: d }) {
  s.useBreadcrumbs([{ label: a("Forms"), href: c.forms() }, { label: a("New form") }]);
  const o = k(d), [i, f] = u.useState(null), m = u.useRef(null), l = async (r, n) => {
    if (!i) {
      f(r);
      try {
        const t = await n();
        h.router.visit(c.form(t.id));
      } catch (t) {
        const y = t instanceof SyntaxError || t instanceof w && t.code === "cff_invalid_schema";
        s.toast.error(y ? a("Invalid ChatFlow form file.") : F(t)), f(null);
      }
    }
  }, g = () => l("blank", () => {
    const r = T(d.defaults);
    return o.request("admin/forms", "POST", { title: r.title, schema: r.schema, settings: r.settings });
  }), b = (r) => l(r.id, () => o.request(`admin/templates/${r.id}`, "POST", {})), v = (r) => l("import", async () => _(await r.text(), o));
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-6", children: [
    /* @__PURE__ */ e.jsx(h.Head, { title: a("New form") }),
    /* @__PURE__ */ e.jsx(
      s.PageHeader,
      {
        title: a("New form"),
        description: a("Start blank, from a template, or from a form you exported. You can edit every question before publishing."),
        back: { href: c.forms(), label: a("Forms") }
      }
    ),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-4 cf:sm:grid-cols-2", children: [
      /* @__PURE__ */ e.jsxs(s.Card, { children: [
        /* @__PURE__ */ e.jsxs(s.CardHeader, { children: [
          /* @__PURE__ */ e.jsx(s.CardTitle, { children: a("Blank form") }),
          /* @__PURE__ */ e.jsx(s.CardDescription, { children: a("A welcome message and an ending, ready for your questions.") })
        ] }),
        /* @__PURE__ */ e.jsx(s.CardContent, { children: /* @__PURE__ */ e.jsxs(s.Button, { onClick: () => {
          g();
        }, disabled: i !== null, children: [
          /* @__PURE__ */ e.jsx(A, {}),
          " ",
          i === "blank" ? a("Creating…") : a("Start blank")
        ] }) })
      ] }),
      /* @__PURE__ */ e.jsxs(s.Card, { children: [
        /* @__PURE__ */ e.jsxs(s.CardHeader, { children: [
          /* @__PURE__ */ e.jsx(s.CardTitle, { children: a("Import a form") }),
          /* @__PURE__ */ e.jsx(s.CardDescription, { children: a("A file exported from ChatFlow. It becomes a new draft; connections to other systems come in turned off.") })
        ] }),
        /* @__PURE__ */ e.jsxs(s.CardContent, { children: [
          /* @__PURE__ */ e.jsx(
            s.Input,
            {
              ref: m,
              type: "file",
              accept: ".json,application/json",
              hidden: !0,
              "aria-label": a("Form JSON file"),
              onChange: (r) => {
                const n = r.currentTarget.files?.[0];
                r.currentTarget.value = "", n && v(n);
              }
            }
          ),
          /* @__PURE__ */ e.jsxs(s.Button, { variant: "outline", onClick: () => m.current?.click(), disabled: i !== null, children: [
            /* @__PURE__ */ e.jsx(B, {}),
            " ",
            i === "import" ? a("Importing…") : a("Choose a file")
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e.jsxs("section", { className: "cf:flex cf:flex-col cf:gap-3", children: [
      /* @__PURE__ */ e.jsx("h2", { className: "cf:text-lg cf:font-semibold", children: a("Templates") }),
      /* @__PURE__ */ e.jsx("div", { className: "cf:grid cf:gap-4 cf:sm:grid-cols-2 cf:xl:grid-cols-3", children: C.map((r) => /* @__PURE__ */ e.jsxs(s.Card, { className: "cf:flex cf:flex-col", children: [
        /* @__PURE__ */ e.jsxs(s.CardHeader, { children: [
          /* @__PURE__ */ e.jsx(s.CardTitle, { children: r.title }),
          /* @__PURE__ */ e.jsx(s.CardDescription, { children: r.description })
        ] }),
        /* @__PURE__ */ e.jsxs(s.CardContent, { className: "cf:mt-auto cf:flex cf:items-center cf:justify-between cf:gap-2", children: [
          /* @__PURE__ */ e.jsx(s.Badge, { variant: "outline", children: S(r.locale) }),
          /* @__PURE__ */ e.jsx(
            s.Button,
            {
              variant: "outline",
              onClick: () => {
                b(r);
              },
              disabled: i !== null,
              "aria-label": N(a("Use template: %s"), r.title),
              children: i === r.id ? a("Creating…") : a("Use template")
            }
          )
        ] })
      ] }, r.id)) })
    ] })
  ] });
}
export {
  D as default
};
