import { c as p, u as s, b as c, _ as r, a as k, d as u, j as e, r as h, s as w, A as N, e as F } from "./urls-CVDvYub3.js";
import { i as _ } from "./formIO-nIgDcVvB.js";
import { b as T } from "./model-CVOJkZIt.js";
import { l as S } from "./format-Di19Uutk.js";
const x = {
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
x.node;
const A = p(x);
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
const B = p(j);
function D({ templates: C, config: d }) {
  s.useBreadcrumbs([{ label: r("Forms"), href: c.forms() }, { label: r("New form") }]);
  const o = k(d), [i, f] = u.useState(null), m = u.useRef(null), l = async (a, n) => {
    if (!i) {
      f(a);
      try {
        const t = await n();
        h.router.visit(c.form(t.id));
      } catch (t) {
        const y = t instanceof SyntaxError || t instanceof N && t.code === "cff_invalid_schema";
        s.toast.error(y ? r("Invalid ChatFlow form file.") : F(t)), f(null);
      }
    }
  }, g = () => l("blank", () => {
    const a = T(d.defaults);
    return o.request("admin/forms", "POST", { title: a.title, schema: a.schema, settings: a.settings });
  }), b = (a) => l(a.id, () => o.request(`admin/templates/${a.id}`, "POST", {})), v = (a) => l("import", async () => _(await a.text(), o));
  return /* @__PURE__ */ e.jsxs("div", { className: "chatflow-page cf:flex cf:flex-col cf:gap-6", children: [
    /* @__PURE__ */ e.jsx(h.Head, { title: r("New form") }),
    /* @__PURE__ */ e.jsx(
      s.PageHeader,
      {
        title: r("New form"),
        description: r("Start blank, from a template, or from a form you exported. You can edit every question before publishing."),
        back: { href: c.forms(), label: r("Forms") }
      }
    ),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-4 cf:sm:grid-cols-2", children: [
      /* @__PURE__ */ e.jsxs(s.Card, { children: [
        /* @__PURE__ */ e.jsxs(s.CardHeader, { children: [
          /* @__PURE__ */ e.jsx(s.CardTitle, { children: r("Blank form") }),
          /* @__PURE__ */ e.jsx(s.CardDescription, { children: r("A welcome message and an ending, ready for your questions.") })
        ] }),
        /* @__PURE__ */ e.jsx(s.CardContent, { children: /* @__PURE__ */ e.jsxs(s.Button, { onClick: () => {
          g();
        }, disabled: i !== null, children: [
          /* @__PURE__ */ e.jsx(A, {}),
          " ",
          i === "blank" ? r("Creating…") : r("Start blank")
        ] }) })
      ] }),
      /* @__PURE__ */ e.jsxs(s.Card, { children: [
        /* @__PURE__ */ e.jsxs(s.CardHeader, { children: [
          /* @__PURE__ */ e.jsx(s.CardTitle, { children: r("Import a form") }),
          /* @__PURE__ */ e.jsx(s.CardDescription, { children: r("A file exported from ChatFlow. It becomes a new draft; connections to other systems come in turned off.") })
        ] }),
        /* @__PURE__ */ e.jsxs(s.CardContent, { children: [
          /* @__PURE__ */ e.jsx(
            s.Input,
            {
              ref: m,
              type: "file",
              accept: ".json,application/json",
              hidden: !0,
              "aria-label": r("Form JSON file"),
              onChange: (a) => {
                const n = a.currentTarget.files?.[0];
                a.currentTarget.value = "", n && v(n);
              }
            }
          ),
          /* @__PURE__ */ e.jsxs(s.Button, { variant: "outline", onClick: () => m.current?.click(), disabled: i !== null, children: [
            /* @__PURE__ */ e.jsx(B, {}),
            " ",
            i === "import" ? r("Importing…") : r("Choose a file")
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e.jsxs("section", { className: "cf:flex cf:flex-col cf:gap-3", children: [
      /* @__PURE__ */ e.jsx("h2", { className: "cf:text-lg cf:font-semibold", children: r("Templates") }),
      /* @__PURE__ */ e.jsx("div", { className: "cf:grid cf:gap-4 cf:sm:grid-cols-2 cf:xl:grid-cols-3", children: C.map((a) => /* @__PURE__ */ e.jsxs(s.Card, { className: "cf:flex cf:flex-col", children: [
        /* @__PURE__ */ e.jsxs(s.CardHeader, { children: [
          /* @__PURE__ */ e.jsx(s.CardTitle, { children: a.title }),
          /* @__PURE__ */ e.jsx(s.CardDescription, { children: a.description })
        ] }),
        /* @__PURE__ */ e.jsxs(s.CardContent, { className: "cf:mt-auto cf:flex cf:items-center cf:justify-between cf:gap-2", children: [
          /* @__PURE__ */ e.jsx(s.Badge, { variant: "outline", children: S(a.locale) }),
          /* @__PURE__ */ e.jsx(
            s.Button,
            {
              variant: "outline",
              onClick: () => {
                b(a);
              },
              disabled: i !== null,
              "aria-label": w(r("Use template: %s"), a.title),
              children: i === a.id ? r("Creating…") : r("Use template")
            }
          )
        ] })
      ] }, a.id)) })
    ] })
  ] });
}
export {
  D as default
};
