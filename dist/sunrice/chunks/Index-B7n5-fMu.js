import { c as x, u as s, _ as t, a as R, b as j, j as e, r as h, d as o, s as m, e as F } from "./urls-B4TbCOFW.js";
import { d as E } from "./formIO-C08TvvIM.js";
import { u as P } from "./useConfirm-kV3WYPuk.js";
import { f as $, r as U, a as q } from "./format-DXoaW3hS.js";
import { P as V, R as J } from "./rotate-ccw-BOuYAOPH.js";
import { S as O, C as G, a as K } from "./search-fLFiu7is.js";
import { T as w } from "./trash-BkBxTofk.js";
const T = {
  name: "arrow-down",
  size: 24,
  node: [
    ["path", { d: "M12 5v14", key: "s699le" }],
    ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
  ]
};
T.node;
const Q = x(T);
const N = {
  name: "arrow-up-down",
  size: 24,
  node: [
    ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
    ["path", { d: "M17 20V4", key: "1ejh1v" }],
    ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
    ["path", { d: "M7 4v16", key: "1glfcx" }]
  ]
};
N.node;
const W = x(N);
const y = {
  name: "arrow-up",
  size: 24,
  node: [
    ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
    ["path", { d: "M12 19V5", key: "x0mq9r" }]
  ]
};
y.node;
const X = x(y);
const C = {
  name: "ellipsis",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
    ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
  ],
  aliases: ["more-horizontal"]
};
C.node;
const Y = x(C);
function ie({ forms: l, filters: r, counts: u, config: k }) {
  s.useBreadcrumbs([{ label: t("Forms") }]);
  const n = { ...l, data: l.data.map((a) => ({ ...a, name: a.name.trim() || t("Untitled form") })) }, D = R(k), [b, S] = P(), [f, z] = j.useState(r.search), c = r.status === "trash", d = (a) => {
    const i = { ...r, page: 1, ...a };
    h.router.get(
      o.forms({
        status: i.status,
        search: i.search,
        sort: i.sort === "title" ? "title" : void 0,
        order: i.sort === "title" ? i.order : void 0,
        page: i.page > 1 ? i.page : void 0
      }),
      {},
      { preserveState: !0, preserveScroll: !0, replace: !0 }
    );
  }, g = j.useRef(!0);
  j.useEffect(() => {
    if (g.current) {
      g.current = !1;
      return;
    }
    const a = window.setTimeout(() => f !== r.search && d({ search: f }), 300);
    return () => window.clearTimeout(a);
  }, [f]);
  const M = () => d({ sort: "title", order: r.sort === "title" && r.order === "asc" ? "desc" : "asc" }), p = (a) => h.router.post(a, {}, { preserveScroll: !0 }), B = async (a) => {
    try {
      E(await D.request(`admin/forms/${a.id}`));
    } catch (i) {
      s.toast.error(F(i));
    }
  }, A = async (a) => {
    try {
      await navigator.clipboard.writeText(a.embed), s.toast.success(t("Embed code copied."));
    } catch {
      s.toast.error(t("The embed code could not be copied."));
    }
  }, _ = async (a) => {
    a.status === "publish" && !await b({
      title: m(t("Move “%s” to the trash?"), a.name),
      description: t("It is live: new visitors cannot start it afterwards. Its submissions are kept, and you can restore it from the trash."),
      confirmLabel: t("Move to trash"),
      destructive: !0
    }) || p(o.formAction(a.id, "trash"));
  }, I = async (a) => {
    await b({
      title: m(t("Delete “%s” permanently?"), a.name),
      description: t("This cannot be undone. Forms that still have submissions cannot be deleted."),
      confirmLabel: t("Delete permanently"),
      destructive: !0
    }) && h.router.delete(o.form(a.id), { preserveScroll: !0 });
  }, L = /* @__PURE__ */ new Date(), H = r.status === "trash" ? "" : r.status;
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-6", children: [
    /* @__PURE__ */ e.jsx(h.Head, { title: t("Forms") }),
    S,
    /* @__PURE__ */ e.jsx(
      s.PageHeader,
      {
        title: c ? /* @__PURE__ */ e.jsx(s.TrashTitle, { children: t("Forms") }) : t("Forms"),
        description: c ? void 0 : t("Conversational forms that feel like a chat. Draft here, publish when you are ready to share."),
        primary: !c && /* @__PURE__ */ e.jsx(s.Button, { asChild: !0, children: /* @__PURE__ */ e.jsxs(h.Link, { href: o.createForm(), children: [
          /* @__PURE__ */ e.jsx(V, {}),
          " ",
          t("New form")
        ] }) })
      }
    ),
    c && /* @__PURE__ */ e.jsx(s.TrashBanner, { items: t("forms"), onBack: () => d({ status: "" }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-wrap cf:items-center cf:gap-2", children: [
      !c && /* @__PURE__ */ e.jsx(s.Tabs, { value: H || "all", onValueChange: (a) => d({ status: a === "all" ? "" : a }), children: /* @__PURE__ */ e.jsxs(s.TabsList, { children: [
        /* @__PURE__ */ e.jsxs(s.TabsTrigger, { value: "all", "aria-controls": void 0, children: [
          t("All"),
          " ",
          /* @__PURE__ */ e.jsx(v, { value: u.all })
        ] }),
        /* @__PURE__ */ e.jsxs(s.TabsTrigger, { value: "publish", "aria-controls": void 0, children: [
          t("Live"),
          " ",
          /* @__PURE__ */ e.jsx(v, { value: u.publish })
        ] }),
        /* @__PURE__ */ e.jsxs(s.TabsTrigger, { value: "draft", "aria-controls": void 0, children: [
          t("Draft"),
          " ",
          /* @__PURE__ */ e.jsx(v, { value: u.draft })
        ] })
      ] }) }),
      /* @__PURE__ */ e.jsxs("div", { className: "cf:relative cf:w-full cf:max-w-xs", children: [
        /* @__PURE__ */ e.jsx(O, { className: "cf:pointer-events-none cf:absolute cf:top-1/2 cf:left-2.5 cf:size-4 cf:-translate-y-1/2 cf:text-muted-foreground" }),
        /* @__PURE__ */ e.jsx(
          s.Input,
          {
            className: "cf:pl-9",
            placeholder: t("Search forms…"),
            "aria-label": t("Search forms"),
            value: f,
            onChange: (a) => z(a.target.value)
          }
        )
      ] }),
      !c && u.trash > 0 && /* @__PURE__ */ e.jsxs(s.Button, { variant: "ghost", className: "cf:ml-auto", onClick: () => d({ status: "trash" }), children: [
        /* @__PURE__ */ e.jsx(w, {}),
        " ",
        t("Trash")
      ] })
    ] }),
    /* @__PURE__ */ e.jsx(s.Card, { className: "cf:gap-0 cf:overflow-hidden cf:py-0", children: /* @__PURE__ */ e.jsxs(s.Table, { children: [
      /* @__PURE__ */ e.jsx(s.TableHeader, { className: "cf:bg-muted/60", children: /* @__PURE__ */ e.jsxs(s.TableRow, { className: "cf:hover:bg-transparent", children: [
        /* @__PURE__ */ e.jsx(s.TableHead, { children: /* @__PURE__ */ e.jsxs(
          "button",
          {
            type: "button",
            onClick: M,
            className: "cf:-ml-2 cf:inline-flex cf:h-8 cf:items-center cf:gap-1 cf:rounded-md cf:px-2 cf:hover:bg-accent cf:hover:text-accent-foreground",
            children: [
              t("Name"),
              r.sort !== "title" ? /* @__PURE__ */ e.jsx(W, { className: "cf:size-3 cf:opacity-40" }) : r.order === "asc" ? /* @__PURE__ */ e.jsx(X, { className: "cf:size-3" }) : /* @__PURE__ */ e.jsx(Q, { className: "cf:size-3" })
            ]
          }
        ) }),
        /* @__PURE__ */ e.jsx(s.TableHead, { children: t("Status") }),
        /* @__PURE__ */ e.jsx(s.TableHead, { className: "cf:text-right", children: t("Submissions") }),
        /* @__PURE__ */ e.jsx(s.TableHead, { className: "cf:text-right", children: t("Completion") }),
        /* @__PURE__ */ e.jsx(s.TableHead, { children: t("Last submission") }),
        /* @__PURE__ */ e.jsx(s.TableHead, { className: "cf:w-px", children: /* @__PURE__ */ e.jsx("span", { className: "cf:sr-only", children: t("Actions") }) })
      ] }) }),
      /* @__PURE__ */ e.jsxs(s.TableBody, { children: [
        n.data.map((a) => /* @__PURE__ */ e.jsxs(s.TableRow, { className: c ? "cf:text-muted-foreground" : void 0, children: [
          /* @__PURE__ */ e.jsx(s.TableCell, { children: /* @__PURE__ */ e.jsx("div", { className: "cf:max-w-80 cf:truncate", children: c ? /* @__PURE__ */ e.jsx("span", { className: "cf:font-medium", children: a.name }) : /* @__PURE__ */ e.jsx(h.Link, { href: o.form(a.id), className: "cf:font-medium cf:underline-offset-4 cf:hover:underline", children: a.name }) }) }),
          /* @__PURE__ */ e.jsx(s.TableCell, { children: /* @__PURE__ */ e.jsx(Z, { form: a }) }),
          /* @__PURE__ */ e.jsx(s.TableCell, { className: "cf:text-right cf:tabular-nums", children: a.completed > 0 && !c ? /* @__PURE__ */ e.jsx(h.Link, { href: o.submissions({ formId: a.id }), className: "cf:underline-offset-4 cf:hover:underline", children: a.completed }) : a.completed }),
          /* @__PURE__ */ e.jsx(s.TableCell, { className: "cf:text-right cf:tabular-nums", children: a.started > 0 ? $(a.completionRate) : "—" }),
          /* @__PURE__ */ e.jsx(s.TableCell, { className: "cf:whitespace-nowrap", title: a.lastSubmissionAt ? q(a.lastSubmissionAt) : void 0, children: U(a.lastSubmissionAt, L) || "—" }),
          /* @__PURE__ */ e.jsx(s.TableCell, { className: "cf:w-px cf:text-right", children: c ? /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:justify-end cf:gap-2", children: [
            /* @__PURE__ */ e.jsxs(s.Button, { variant: "outline", size: "sm", onClick: () => p(o.formAction(a.id, "restore")), children: [
              /* @__PURE__ */ e.jsx(J, {}),
              " ",
              t("Restore")
            ] }),
            /* @__PURE__ */ e.jsxs(s.Button, { variant: "ghost", size: "sm", className: "cf:text-destructive cf:hover:text-destructive", onClick: () => {
              I(a);
            }, children: [
              /* @__PURE__ */ e.jsx(w, {}),
              " ",
              t("Delete permanently")
            ] })
          ] }) : /* @__PURE__ */ e.jsxs(s.DropdownMenu, { children: [
            /* @__PURE__ */ e.jsx(s.DropdownMenuTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsx(s.Button, { variant: "ghost", size: "icon", className: "cf:size-8", "aria-label": m(t("Actions for %s"), a.name), children: /* @__PURE__ */ e.jsx(Y, {}) }) }),
            /* @__PURE__ */ e.jsxs(s.DropdownMenuContent, { align: "end", children: [
              /* @__PURE__ */ e.jsx(s.DropdownMenuItem, { asChild: !0, children: /* @__PURE__ */ e.jsx(h.Link, { href: o.form(a.id), children: t("Edit") }) }),
              a.shareUrl && /* @__PURE__ */ e.jsx(s.DropdownMenuItem, { asChild: !0, children: /* @__PURE__ */ e.jsx("a", { href: a.shareUrl, target: "_blank", rel: "noopener noreferrer", children: t("Open live form") }) }),
              /* @__PURE__ */ e.jsx(s.DropdownMenuItem, { onSelect: () => {
                A(a);
              }, children: t("Copy embed code") }),
              /* @__PURE__ */ e.jsx(s.DropdownMenuItem, { onSelect: () => p(o.formAction(a.id, "duplicate")), children: t("Duplicate") }),
              /* @__PURE__ */ e.jsx(s.DropdownMenuItem, { onSelect: () => {
                B(a);
              }, children: t("Export JSON") }),
              /* @__PURE__ */ e.jsx(s.DropdownMenuSeparator, {}),
              /* @__PURE__ */ e.jsx(s.DropdownMenuItem, { variant: "destructive", onSelect: () => {
                _(a);
              }, children: t("Move to trash") })
            ] })
          ] }) })
        ] }, a.id)),
        n.data.length === 0 && /* @__PURE__ */ e.jsx(s.TableRow, { children: /* @__PURE__ */ e.jsx(s.TableCell, { colSpan: 6, className: "cf:h-24 cf:text-center cf:text-muted-foreground", children: /* @__PURE__ */ e.jsxs("span", { className: "cf:flex cf:flex-col cf:items-center cf:gap-1", children: [
          r.search || r.status === "draft" || r.status === "publish" ? t("Nothing matches.") : c ? t("The trash is empty.") : t("No forms yet. Create one from a template or start blank."),
          !c && /* @__PURE__ */ e.jsx(s.TrashHint, { count: u.trash, onShow: () => d({ status: "trash" }) })
        ] }) }) })
      ] })
    ] }) }),
    n.pages > 1 && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:justify-end cf:gap-2 cf:text-sm cf:text-muted-foreground", children: [
      /* @__PURE__ */ e.jsx("span", { children: m(t("Page %1$d of %2$d"), n.page, n.pages) }),
      /* @__PURE__ */ e.jsx(
        s.Button,
        {
          variant: "outline",
          size: "icon",
          className: "cf:size-8",
          "aria-label": t("Previous page"),
          disabled: n.page <= 1,
          onClick: () => d({ page: n.page - 1 }),
          children: /* @__PURE__ */ e.jsx(G, {})
        }
      ),
      /* @__PURE__ */ e.jsx(
        s.Button,
        {
          variant: "outline",
          size: "icon",
          className: "cf:size-8",
          "aria-label": t("Next page"),
          disabled: n.page >= n.pages,
          onClick: () => d({ page: n.page + 1 }),
          children: /* @__PURE__ */ e.jsx(K, {})
        }
      )
    ] })
  ] });
}
function v({ value: l }) {
  return /* @__PURE__ */ e.jsx("span", { className: "cf:ml-1 cf:text-xs cf:text-muted-foreground cf:tabular-nums", children: l });
}
function Z({ form: l }) {
  return l.status === "trash" ? /* @__PURE__ */ e.jsx(s.Badge, { variant: "outline", children: t("Trash") }) : l.status === "publish" ? /* @__PURE__ */ e.jsx(s.Badge, { children: m(t("Live · v%d"), l.version) }) : /* @__PURE__ */ e.jsx(s.Badge, { variant: "secondary", children: t("Draft") });
}
export {
  ie as default
};
