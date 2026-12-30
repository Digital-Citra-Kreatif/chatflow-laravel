import { c as x, u as a, _ as t, a as _, j as e, r as i, b as n, s as d, e as H } from "./urls-DE4r5kZG.js";
import { d as L } from "./formIO-BDqgwKyW.js";
import { f as v, a as F, r as R, b as P } from "./format-6SpT_Q-a.js";
import { P as U } from "./plus-PFWkia4-.js";
import { T as g } from "./trash-D8jIcyLF.js";
import { R as E } from "./rotate-ccw-DDJHzNAI.js";
const w = {
  name: "arrow-down",
  size: 24,
  node: [
    ["path", { d: "M12 5v14", key: "s699le" }],
    ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }]
  ]
};
w.node;
const q = x(w);
const y = {
  name: "arrow-up-down",
  size: 24,
  node: [
    ["path", { d: "m21 16-4 4-4-4", key: "f6ql7i" }],
    ["path", { d: "M17 20V4", key: "1ejh1v" }],
    ["path", { d: "m3 8 4-4 4 4", key: "11wl7u" }],
    ["path", { d: "M7 4v16", key: "1glfcx" }]
  ]
};
y.node;
const V = x(y);
const N = {
  name: "arrow-up",
  size: 24,
  node: [
    ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
    ["path", { d: "M12 19V5", key: "x0mq9r" }]
  ]
};
N.node;
const $ = x(N);
const T = {
  name: "ellipsis",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
    ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
    ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
  ],
  aliases: ["more-horizontal"]
};
T.node;
const J = x(T);
function Z({ forms: m, filters: l, counts: u, config: S }) {
  a.useBreadcrumbs([{ label: t("Forms") }]);
  const c = { ...m, data: m.data.map((s) => ({ ...s, name: s.name.trim() || t("Untitled form") })) }, C = _(S), [j, k] = a.useConfirm(), r = l.status === "trash", p = (s) => {
    const o = { ...l, page: 1, ...s };
    return n.forms({
      status: o.status,
      search: o.search,
      sort: o.sort === "title" ? "title" : void 0,
      order: o.sort === "title" ? o.order : void 0,
      page: o.page > 1 ? o.page : void 0
    });
  }, h = (s) => i.router.get(p(s), {}, { preserveState: !0, preserveScroll: !0, replace: !0 }), D = () => h({ sort: "title", order: l.sort === "title" && l.order === "asc" ? "desc" : "asc" }), f = (s) => i.router.post(s, {}, { preserveScroll: !0 }), M = async (s) => {
    try {
      L(await C.request(`admin/forms/${s.id}`));
    } catch (o) {
      a.toast.error(H(o));
    }
  }, B = async (s) => {
    try {
      await navigator.clipboard.writeText(s.embed), a.toast.success(t("Embed code copied."));
    } catch {
      a.toast.error(t("The embed code could not be copied."));
    }
  }, I = (s) => {
    const o = () => f(n.formAction(s.id, "trash"));
    s.status !== "publish" ? o() : j(d(t("Move “%s” to the trash? It is live: new visitors can’t start it any more. Its submissions are kept, and you can restore it."), s.name), o, { label: t("Move to trash"), destructive: !0 });
  }, A = (s) => j(
    d(t("Permanently delete “%s”? This can’t be undone. A form that still has submissions can’t be deleted."), s.name),
    () => i.router.delete(n.form(s.id), { preserveScroll: !0 }),
    { label: t("Permanently delete"), destructive: !0 }
  ), z = /* @__PURE__ */ new Date(), b = !!l.search || l.status === "draft" || l.status === "publish";
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-6", children: [
    /* @__PURE__ */ e.jsx(i.Head, { title: t("Forms") }),
    k,
    /* @__PURE__ */ e.jsx(
      a.PageHeader,
      {
        title: r ? /* @__PURE__ */ e.jsx(a.TrashTitle, { children: t("Forms") }) : t("Forms"),
        description: r ? void 0 : t("Conversational forms that feel like a chat. Draft here, publish when you are ready to share."),
        primary: !r && /* @__PURE__ */ e.jsx(a.Button, { asChild: !0, children: /* @__PURE__ */ e.jsxs(i.Link, { href: n.createForm(), children: [
          /* @__PURE__ */ e.jsx(U, {}),
          " ",
          t("New form")
        ] }) })
      }
    ),
    r && /* @__PURE__ */ e.jsx(a.TrashBanner, { items: t("forms"), onBack: () => h({ status: "" }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-wrap cf:items-center cf:gap-2", children: [
      /* @__PURE__ */ e.jsx(a.SearchInput, { value: l.search, onSearch: (s) => h({ search: s }), placeholder: t("Search forms…"), "aria-label": t("Search forms") }),
      !r && /* @__PURE__ */ e.jsxs(a.Select, { value: l.status || "all", onValueChange: (s) => h({ status: s === "all" ? "" : s }), children: [
        /* @__PURE__ */ e.jsx(a.SelectTrigger, { className: "cf:w-auto cf:min-w-40 cf:max-w-full", "aria-label": t("Status"), children: /* @__PURE__ */ e.jsx(a.SelectValue, {}) }),
        /* @__PURE__ */ e.jsxs(a.SelectContent, { children: [
          /* @__PURE__ */ e.jsx(a.SelectItem, { value: "all", children: d(t("Status: all (%d)"), u.all) }),
          /* @__PURE__ */ e.jsx(a.SelectItem, { value: "publish", children: d(t("Live (%d)"), u.publish) }),
          /* @__PURE__ */ e.jsx(a.SelectItem, { value: "draft", children: d(t("Draft (%d)"), u.draft) })
        ] })
      ] }),
      !r && u.trash > 0 && /* @__PURE__ */ e.jsxs(a.Button, { variant: "ghost", className: "cf:ml-auto", onClick: () => h({ status: "trash" }), children: [
        /* @__PURE__ */ e.jsx(g, {}),
        " ",
        t("Trash")
      ] })
    ] }),
    /* @__PURE__ */ e.jsxs(a.Card, { className: "cf:gap-0 cf:overflow-hidden cf:py-0", children: [
      /* @__PURE__ */ e.jsxs(a.Table, { className: "sunrice-resource-table", role: "table", children: [
        /* @__PURE__ */ e.jsx(a.TableHeader, { className: "cf:bg-muted/60", role: "rowgroup", children: /* @__PURE__ */ e.jsxs(a.TableRow, { className: "cf:hover:bg-transparent", role: "row", children: [
          /* @__PURE__ */ e.jsx(a.TableHead, { role: "columnheader", "data-col": "sort", "aria-sort": l.sort !== "title" ? void 0 : l.order === "asc" ? "ascending" : "descending", children: /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              onClick: D,
              className: "cf:-ml-2 cf:inline-flex cf:h-8 cf:items-center cf:gap-1 cf:rounded-md cf:px-2 cf:hover:bg-accent cf:hover:text-accent-foreground",
              children: [
                t("Name"),
                l.sort !== "title" ? /* @__PURE__ */ e.jsx(V, { className: "cf:size-3 cf:opacity-40" }) : l.order === "asc" ? /* @__PURE__ */ e.jsx($, { className: "cf:size-3" }) : /* @__PURE__ */ e.jsx(q, { className: "cf:size-3" })
              ]
            }
          ) }),
          /* @__PURE__ */ e.jsx(a.TableHead, { role: "columnheader", children: t("Status") }),
          /* @__PURE__ */ e.jsx(a.TableHead, { role: "columnheader", className: "cf:text-right", children: t("Submissions") }),
          /* @__PURE__ */ e.jsx(a.TableHead, { role: "columnheader", className: "cf:text-right", children: t("Completion") }),
          /* @__PURE__ */ e.jsx(a.TableHead, { role: "columnheader", children: t("Last submission") }),
          /* @__PURE__ */ e.jsx(a.TableHead, { role: "columnheader", className: "cf:w-px", children: /* @__PURE__ */ e.jsx("span", { className: "cf:sr-only", children: t("Actions") }) })
        ] }) }),
        /* @__PURE__ */ e.jsxs(a.TableBody, { role: "rowgroup", children: [
          c.data.map((s) => /* @__PURE__ */ e.jsxs(a.TableRow, { role: "row", className: r ? "cf:text-muted-foreground" : void 0, children: [
            /* @__PURE__ */ e.jsx(a.TableCell, { role: "cell", "data-col": "title", children: /* @__PURE__ */ e.jsx("div", { className: "cf:max-w-80 cf:truncate cf:max-lg:max-w-none cf:max-lg:whitespace-normal", children: r ? /* @__PURE__ */ e.jsx("span", { className: "cf:font-medium", children: s.name }) : /* @__PURE__ */ e.jsx(i.Link, { href: n.form(s.id), className: "cf:font-medium cf:underline-offset-4 cf:hover:underline", children: s.name }) }) }),
            /* @__PURE__ */ e.jsx(a.TableCell, { role: "cell", "data-col": "field", "data-label": t("Status"), children: /* @__PURE__ */ e.jsx(O, { form: s }) }),
            /* @__PURE__ */ e.jsx(a.TableCell, { role: "cell", "data-col": "field", "data-label": t("Submissions"), className: "cf:text-right cf:tabular-nums", children: s.completed > 0 && !r ? /* @__PURE__ */ e.jsx(i.Link, { href: n.submissions({ formId: s.id }), className: "cf:underline-offset-4 cf:hover:underline", children: v(s.completed) }) : v(s.completed) }),
            /* @__PURE__ */ e.jsx(a.TableCell, { role: "cell", "data-col": "field", "data-label": t("Completion"), className: "cf:text-right cf:tabular-nums", children: s.started > 0 ? F(s.completionRate) : "—" }),
            /* @__PURE__ */ e.jsx(a.TableCell, { role: "cell", "data-col": "field", "data-label": t("Last submission"), className: "cf:whitespace-nowrap", title: s.lastSubmissionAt ? P(s.lastSubmissionAt) : void 0, children: R(s.lastSubmissionAt, z) || "—" }),
            /* @__PURE__ */ e.jsx(a.TableCell, { role: "cell", "data-col": r ? "trash-actions" : "actions", className: "cf:w-px cf:text-right", children: r ? /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:justify-end cf:gap-2", children: [
              /* @__PURE__ */ e.jsxs(a.Button, { variant: "outline", size: "sm", "aria-label": d(t("Restore %s"), s.name), onClick: () => f(n.formAction(s.id, "restore")), children: [
                /* @__PURE__ */ e.jsx(E, {}),
                " ",
                t("Restore")
              ] }),
              /* @__PURE__ */ e.jsxs(a.Button, { variant: "ghost", size: "sm", className: "cf:text-destructive cf:hover:text-destructive", "aria-label": d(t("Permanently delete %s"), s.name), onClick: () => A(s), children: [
                /* @__PURE__ */ e.jsx(g, {}),
                " ",
                t("Permanently delete")
              ] })
            ] }) : /* @__PURE__ */ e.jsxs(a.DropdownMenu, { children: [
              /* @__PURE__ */ e.jsx(a.DropdownMenuTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsx(a.Button, { variant: "ghost", size: "icon", className: "cf:size-8", "aria-label": d(t("Actions for %s"), s.name), children: /* @__PURE__ */ e.jsx(J, {}) }) }),
              /* @__PURE__ */ e.jsxs(a.DropdownMenuContent, { align: "end", children: [
                /* @__PURE__ */ e.jsx(a.DropdownMenuItem, { asChild: !0, children: /* @__PURE__ */ e.jsx(i.Link, { href: n.form(s.id), children: t("Edit") }) }),
                s.shareUrl && /* @__PURE__ */ e.jsx(a.DropdownMenuItem, { asChild: !0, children: /* @__PURE__ */ e.jsx("a", { href: s.shareUrl, target: "_blank", rel: "noopener noreferrer", children: t("Open live form") }) }),
                /* @__PURE__ */ e.jsx(a.DropdownMenuItem, { onSelect: () => {
                  B(s);
                }, children: t("Copy embed code") }),
                /* @__PURE__ */ e.jsx(a.DropdownMenuItem, { onSelect: () => f(n.formAction(s.id, "duplicate")), children: t("Duplicate") }),
                /* @__PURE__ */ e.jsx(a.DropdownMenuItem, { onSelect: () => {
                  M(s);
                }, children: t("Export JSON") }),
                /* @__PURE__ */ e.jsx(a.DropdownMenuSeparator, {}),
                /* @__PURE__ */ e.jsx(a.DropdownMenuItem, { variant: "destructive", onSelect: () => I(s), children: t("Move to trash") })
              ] })
            ] }) })
          ] }, s.id)),
          c.data.length === 0 && /* @__PURE__ */ e.jsx(a.TableRow, { role: "row", children: /* @__PURE__ */ e.jsx(a.TableCell, { role: "cell", "data-col": "empty", colSpan: 6, className: "cf:h-24 cf:text-center cf:text-muted-foreground", children: /* @__PURE__ */ e.jsxs("span", { className: "cf:flex cf:flex-col cf:items-center cf:gap-1", children: [
            b ? /* @__PURE__ */ e.jsx(a.NothingMatches, { onClear: () => h({ search: "", status: r ? "trash" : "" }) }) : r ? t("The trash is empty.") : t("No forms yet. Create one from a template or start blank."),
            !r && !b && /* @__PURE__ */ e.jsx(a.TrashHint, { count: u.trash, onShow: () => h({ status: "trash" }) })
          ] }) }) })
        ] })
      ] }),
      /* @__PURE__ */ e.jsx(
        a.ListFooter,
        {
          from: c.from,
          to: c.to,
          total: c.total,
          page: c.page,
          pages: c.pages,
          prevUrl: c.page > 1 ? p({ page: c.page - 1 }) : null,
          nextUrl: c.page < c.pages ? p({ page: c.page + 1 }) : null
        }
      )
    ] })
  ] });
}
function O({ form: m }) {
  return m.status === "trash" ? /* @__PURE__ */ e.jsx(a.Badge, { variant: "destructive", children: t("Trash") }) : m.status === "publish" ? /* @__PURE__ */ e.jsx(a.Badge, { variant: "success", children: t("Live") }) : /* @__PURE__ */ e.jsx(a.Badge, { variant: "secondary", children: t("Draft") });
}
export {
  Z as default
};
