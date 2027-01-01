import { c as J, d as u, _ as t, j as e, u as s, s as g, e as Q, a as be, h as q, r as W, b as de } from "./urls-N6zK0isY.js";
import { e as Se, s as ne, S as ye, d as we, a as Ce, b as Ne, c as Te, o as Ie } from "./status-BFlAQDwv.js";
import { C as oe, D as fe } from "./download-BYYst1Lt.js";
import { c as F, b as ke, d as Pe, a as De } from "./format-DVuK4nP2.js";
import { T as O } from "./trash-B5iz444y.js";
import { R as ce } from "./rotate-ccw-D2G7hRbX.js";
const ue = {
  name: "chevrons-up-down",
  size: 24,
  node: [
    ["path", { d: "m7 15 5 5 5-5", key: "1hf1tw" }],
    ["path", { d: "m7 9 5-5 5 5", key: "sgt6xg" }]
  ]
};
ue.node;
const Ee = J(ue);
const me = {
  name: "list-filter",
  size: 24,
  node: [
    ["path", { d: "M2 5h20", key: "1fs1ex" }],
    ["path", { d: "M6 12h12", key: "8npq4p" }],
    ["path", { d: "M9 19h6", key: "456am0" }]
  ]
};
me.node;
const Me = J(me);
const he = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
he.node;
const Re = J(he);
function xe({ id: n, api: o, value: l, label: d, onChange: c, allLabel: h, className: r }) {
  const [S, j] = u.useState(!1), [y, T] = u.useState(""), [v, i] = u.useState([]), [M, C] = u.useState(!1);
  u.useEffect(() => {
    if (!S) return;
    const x = new AbortController(), E = window.setTimeout(() => {
      C(!0), o.request(`admin/analytics/forms?page=1&search=${encodeURIComponent(y)}`, "GET", void 0, x.signal).then((B) => i(B.items.map((k) => ({ ...k, title: k.title.trim() || t("Untitled form") })))).catch(() => !x.signal.aborted && i([])).finally(() => !x.signal.aborted && C(!1));
    }, y ? 250 : 0);
    return () => {
      window.clearTimeout(E), x.abort();
    };
  }, [o, S, y]);
  const R = l ? v.find((x) => x.id === l)?.title ?? d ?? `#${l}` : h ?? t("Choose a form");
  return /* @__PURE__ */ e.jsxs(s.Popover, { open: S, onOpenChange: j, children: [
    /* @__PURE__ */ e.jsx(s.PopoverTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsxs(s.Button, { variant: "outline", role: "combobox", "aria-expanded": S, id: n, "aria-label": n ? void 0 : t("Form"), className: r ?? "cf:w-56 cf:justify-between", children: [
      /* @__PURE__ */ e.jsx("span", { className: "cf:truncate", children: R }),
      /* @__PURE__ */ e.jsx(Ee, { className: "cf:opacity-50" })
    ] }) }),
    /* @__PURE__ */ e.jsx(s.PopoverContent, { className: "cf:w-72 cf:p-0", align: "start", children: /* @__PURE__ */ e.jsxs(s.Command, { shouldFilter: !1, children: [
      /* @__PURE__ */ e.jsx(s.CommandInput, { placeholder: t("Search forms…"), value: y, onValueChange: T }),
      /* @__PURE__ */ e.jsxs(s.CommandList, { children: [
        /* @__PURE__ */ e.jsx(s.CommandEmpty, { children: M ? t("Loading…") : t("No forms found.") }),
        /* @__PURE__ */ e.jsxs(s.CommandGroup, { children: [
          h && !y && /* @__PURE__ */ e.jsxs(s.CommandItem, { value: "__all", onSelect: () => {
            c(void 0), j(!1);
          }, children: [
            /* @__PURE__ */ e.jsx(oe, { className: l ? "cf:opacity-0" : void 0 }),
            " ",
            h
          ] }),
          v.map((x) => /* @__PURE__ */ e.jsxs(s.CommandItem, { value: String(x.id), onSelect: () => {
            c(x.id, x.title), j(!1);
          }, children: [
            /* @__PURE__ */ e.jsx(oe, { className: l === x.id ? void 0 : "cf:opacity-0" }),
            /* @__PURE__ */ e.jsx("span", { className: "cf:truncate", children: x.title })
          ] }, x.id))
        ] })
      ] })
    ] }) })
  ] });
}
function Be({ api: n, open: o, onOpenChange: l, filters: d, ids: c, formTitle: h }) {
  const [r, S] = u.useState(d.formId), [j, y] = u.useState(h), [T, v] = u.useState("labels"), [i, M] = u.useState(","), [C, R] = u.useState(null), [x, E] = u.useState(!1), [B, k] = u.useState("");
  u.useEffect(() => {
    o && (S(d.formId), y(h), R(null), k(""));
  }, [o, d.formId, h]);
  const b = async () => {
    if (r) {
      E(!0), k("");
      try {
        R(await n.request("admin/submissions/export", "POST", Se({ ...d, formId: r }, c, [], T, i)));
      } catch (w) {
        k(Q(w));
      } finally {
        E(!1);
      }
    }
  };
  return /* @__PURE__ */ e.jsx(s.Dialog, { open: o, onOpenChange: l, children: /* @__PURE__ */ e.jsxs(s.DialogContent, { children: [
    /* @__PURE__ */ e.jsxs(s.DialogHeader, { children: [
      /* @__PURE__ */ e.jsx(s.DialogTitle, { children: t("Export submissions") }),
      /* @__PURE__ */ e.jsx(s.DialogDescription, { children: c.length ? g(t("The %d selected submissions, as a CSV file."), c.length) : t("The submissions the inbox shows with its current filters, as a CSV file.") })
    ] }),
    C?.status === "ready" && C.downloadUrl ? /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3", children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm", children: g(t("%d rows are ready. The link works for you only and expires in 24 hours."), C.rowCount ?? 0) }),
      /* @__PURE__ */ e.jsx(s.Button, { asChild: !0, children: /* @__PURE__ */ e.jsxs("a", { href: C.downloadUrl, download: !0, children: [
        /* @__PURE__ */ e.jsx(fe, {}),
        " ",
        t("Download CSV")
      ] }) })
    ] }) : /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2", children: [
        /* @__PURE__ */ e.jsx(s.Label, { htmlFor: "cf-export-form", children: t("Form") }),
        /* @__PURE__ */ e.jsx(
          xe,
          {
            id: "cf-export-form",
            api: n,
            value: r,
            label: j,
            className: "cf:w-full cf:justify-between",
            onChange: (w, L) => {
              S(w), y(L);
            }
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: t("One form per file, so the columns are its questions.") })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-1 cf:gap-4 cf:sm:grid-cols-2", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2", children: [
          /* @__PURE__ */ e.jsx(s.Label, { htmlFor: "cf-export-headers", children: t("Column headers") }),
          /* @__PURE__ */ e.jsxs(s.Select, { value: T, onValueChange: (w) => v(w), children: [
            /* @__PURE__ */ e.jsx(s.SelectTrigger, { id: "cf-export-headers", children: /* @__PURE__ */ e.jsx(s.SelectValue, {}) }),
            /* @__PURE__ */ e.jsxs(s.SelectContent, { children: [
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: "labels", children: t("Question labels") }),
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: "keys", children: t("Field keys") })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2", children: [
          /* @__PURE__ */ e.jsx(s.Label, { htmlFor: "cf-export-delimiter", children: t("Separator") }),
          /* @__PURE__ */ e.jsxs(s.Select, { value: i, onValueChange: (w) => M(w), children: [
            /* @__PURE__ */ e.jsx(s.SelectTrigger, { id: "cf-export-delimiter", children: /* @__PURE__ */ e.jsx(s.SelectValue, {}) }),
            /* @__PURE__ */ e.jsxs(s.SelectContent, { children: [
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: ",", children: t("Comma") }),
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: ";", children: t("Semicolon (Excel in many locales)") })
            ] })
          ] })
        ] })
      ] }),
      d.formId && r !== d.formId && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", children: t("The inbox is filtered to another form: choose that one, or clear the form filter first.") }),
      C && C.status !== "ready" && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", children: C.message ?? t("The export failed. Please try again.") }),
      B && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", role: "alert", children: B })
    ] }),
    /* @__PURE__ */ e.jsxs(s.DialogFooter, { children: [
      /* @__PURE__ */ e.jsx(s.Button, { variant: "outline", onClick: () => l(!1), children: t("Close") }),
      C?.status !== "ready" && /* @__PURE__ */ e.jsx(s.Button, { onClick: () => {
        b();
      }, disabled: x || !r || !!(d.formId && r !== d.formId), children: x ? t("Exporting…") : t("Create export") })
    ] })
  ] }) });
}
const A = [20, 50, 100], Fe = ["completed", "partial", "abandoned", "spam", "trash"], Le = ["eq", "neq", "contains", "gt", "gte", "lt", "lte", "is_empty", "is_not_empty"], _e = /^\d{4}-\d{2}-\d{2}$/;
function Ve(n) {
  const o = new URLSearchParams(n), l = {}, d = o.get("status"), c = o.get("delivery");
  (c === "failed" || c === "retrying") && (l.delivery = c), Fe.includes(d) ? l.status = d : l.delivery || (l.status = "completed");
  const h = Number(o.get("formId"));
  Number.isSafeInteger(h) && h > 0 && (l.formId = h);
  for (const v of ["from", "to"]) {
    const i = o.get(v);
    i && _e.test(i) && (l[v] = i);
  }
  const r = o.get("search");
  r && (l.search = r.slice(0, 255));
  for (const v of ["isRead", "isStarred"]) {
    const i = o.get(v);
    (i === "1" || i === "0") && (l[v] = i === "1");
  }
  const S = o.get("fieldKey"), j = o.get("operator");
  if (l.formId && S && /^[a-z][a-z0-9_]{0,63}$/.test(S) && j && Le.includes(j)) {
    l.fieldKey = S, l.operator = j;
    const v = o.get("value");
    v !== null && !j.startsWith("is_") && (l.value = v.slice(0, 255));
  }
  const y = Number(o.get("page")), T = Number(o.get("perPage"));
  return {
    filters: l,
    page: Number.isSafeInteger(y) && y > 1 ? y : 1,
    perPage: A.includes(T) ? T : A[0]
  };
}
function Y(n, o = !1) {
  const l = new URLSearchParams();
  for (const [d, c] of Object.entries(n.filters))
    c === void 0 || c === "" || !o && d === "status" && c === "completed" && !n.filters.delivery || l.set(d, typeof c == "boolean" ? c ? "1" : "0" : String(c));
  return (o || n.page > 1) && l.set("page", String(n.page)), (o || n.perPage !== A[0]) && l.set("perPage", String(n.perPage)), l.toString();
}
function ie(n) {
  return Object.entries(n).some(([o, l]) => o !== "status" && l !== void 0 && l !== "");
}
function $e(n, o) {
  if (n) return Object.keys(n).slice(0, 3);
  const l = /* @__PURE__ */ new Map();
  for (const d of o) for (const c of Object.keys(d.answers)) l.set(c, (l.get(c) ?? 0) + 1);
  return [...l].sort((d, c) => c[1] - d[1]).slice(0, 3).map(([d]) => d);
}
const Oe = ["completed", "partial", "abandoned", "spam"];
function Qe({ config: n }) {
  s.useBreadcrumbs([{ label: t("Submissions") }]);
  const o = be(n), [l, d] = s.useConfirm(), [c, h] = u.useState(() => Ve(window.location.search)), [r, S] = u.useState(null), [j, y] = u.useState(!0), [T, v] = u.useState(""), [i, M] = u.useState([]), [C, R] = u.useState(0), [x, E] = u.useState(), [B, k] = u.useState(!1), { filters: b } = c, w = q(n, "edit_submissions"), L = q(n, "delete_submissions"), X = q(n, "export_submissions"), V = w || X, U = u.useRef(c);
  U.current = c;
  const I = u.useCallback((a, f = {}) => {
    const p = U.current, m = { filters: { ...p.filters, ...a }, page: f.page ?? 1, perPage: f.perPage ?? p.perPage };
    for (const _ of Object.keys(m.filters))
      (m.filters[_] === void 0 || m.filters[_] === "") && delete m.filters[_];
    !m.filters.status && !m.filters.delivery && (m.filters.status = "completed"), W.router.replace({ url: G(m), preserveState: !0, preserveScroll: !0 }), U.current = m, h(m);
  }, []);
  u.useEffect(() => {
    const a = new AbortController();
    return y(!0), v(""), o.request(`admin/submissions?${Y(c, !0)}`, "GET", void 0, a.signal).then((f) => {
      if (!f.items.length && f.total > 0 && c.page > 1) {
        I({}, { page: Math.max(1, Math.ceil(f.total / c.perPage)) });
        return;
      }
      if (S(f), M([]), b.formId) {
        const p = Object.entries(f.forms).find(([m]) => m.startsWith(`${b.formId}:`));
        p && E((m) => m ?? p[1].title);
      }
    }).catch((f) => !a.signal.aborted && v(Q(f))).finally(() => !a.signal.aborted && y(!1)), () => a.abort();
  }, [o, c, C]);
  const $ = u.useMemo(() => {
    if (!b.formId || !r) return;
    const a = Object.entries(r.forms).filter(([f]) => f.startsWith(`${b.formId}:`));
    return a.length ? Object.assign({}, ...a.map(([, f]) => f.labels)) : void 0;
  }, [b.formId, r]), z = u.useMemo(() => $e($, r?.items ?? []), [$, r]), Z = (a) => $?.[a] ?? Object.values(r?.forms ?? {}).find((f) => f.labels[a])?.labels[a] ?? a, P = async (a, f, p) => {
    try {
      f === "permanent" && a.length === 1 ? await o.request(`admin/submissions/${a[0]}`, "DELETE", { permanent: !0, confirmation: "DELETE" }) : await o.request("admin/submissions/bulk", "POST", f === "permanent" ? { ids: a, permanent: !0, confirmation: "DELETE" } : { ids: a, changes: f }), s.toast.success(p ?? g(t("%d submissions updated."), a.length));
    } catch (m) {
      s.toast.error(Q(m));
    } finally {
      R((m) => m + 1);
    }
  }, pe = () => l(
    Ne(i.length),
    () => {
      P(i, { status: "spam" });
    },
    { label: t("Mark as spam"), destructive: !0 }
  ), ge = () => l(
    i.length === 1 ? g(t("Move %s to the trash? You can restore it."), F(i[0])) : g(t("Move %d submissions to the trash? You can restore them."), i.length),
    () => {
      P(i, { status: "trash" }, t("Moved to the trash."));
    },
    { label: t("Move to trash"), destructive: !0 }
  ), ee = (a) => {
    P(a, { status: "restore" }, a.length === 1 ? t("Submission restored.") : g(t("%d submissions restored."), a.length));
  }, se = (a) => l(
    a.length === 1 ? g(t("Permanently delete %s? Its answers, notes and email history are erased. This can’t be undone."), F(a[0])) : g(t("Permanently delete %d submissions? Their answers, notes and email history are erased. This can’t be undone."), a.length),
    () => {
      P(a, "permanent", a.length === 1 ? t("Submission permanently deleted.") : g(t("%d submissions permanently deleted."), a.length));
    },
    { label: t("Permanently delete"), destructive: !0 }
  ), je = () => l(
    g(t("Send the emails of %d submissions again? Your team and the visitors get them once more."), i.length),
    async () => {
      const a = crypto.randomUUID(), p = (await Promise.allSettled(i.map((m) => o.request(`admin/submissions/${m}/resend`, "POST", { requestId: a })))).filter((m) => m.status === "rejected").length;
      return p ? s.toast.error(g(t("Sent again for %1$d of %2$d submissions; %3$d failed."), i.length - p, i.length, p)) : s.toast.success(t("The emails are on their way.")), !0;
    },
    { label: t("Send again") }
  ), te = () => {
    E(void 0), I({ formId: void 0, from: void 0, to: void 0, search: void 0, isRead: void 0, isStarred: void 0, delivery: void 0, fieldKey: void 0, operator: void 0, value: void 0 });
  }, D = r?.items ?? [], ve = D.length > 0 && i.length === D.length, ae = r ? Math.max(1, Math.ceil(r.total / r.perPage)) : 1, re = Y(c), N = b.status === "trash", K = N && (w || L), le = 3 + z.length + (V ? 1 : 0) + (K ? 1 : 0), H = r && D.length ? (r.page - 1) * r.perPage + 1 : null;
  return /* @__PURE__ */ e.jsxs("div", { className: "chatflow-page cf:flex cf:flex-col cf:gap-6", children: [
    /* @__PURE__ */ e.jsx(W.Head, { title: t("Submissions") }),
    d,
    /* @__PURE__ */ e.jsx(
      s.PageHeader,
      {
        title: N ? /* @__PURE__ */ e.jsx(s.TrashTitle, { children: t("Submissions") }) : t("Submissions"),
        primary: X && !N && /* @__PURE__ */ e.jsxs(s.Button, { variant: "outline", onClick: () => k(!0), children: [
          /* @__PURE__ */ e.jsx(fe, {}),
          " ",
          t("Export CSV")
        ] })
      }
    ),
    N && /* @__PURE__ */ e.jsx(s.TrashBanner, { items: t("submissions"), onBack: () => I({ status: void 0 }) }),
    !N && /* @__PURE__ */ e.jsx(Ae, { api: o, revision: C, onShow: (a) => I({ delivery: a, status: void 0 }) }),
    !N && /* @__PURE__ */ e.jsx(s.Tabs, { value: b.status ?? "", onValueChange: (a) => I({ status: a }), children: /* @__PURE__ */ e.jsx(s.TabsList, { className: "cf:h-auto! cf:flex-wrap cf:justify-start! cf:gap-y-1 cf:*:min-h-8", children: Oe.map((a) => /* @__PURE__ */ e.jsx(s.TabsTrigger, { value: a, "aria-controls": void 0, children: ne(a) }, a)) }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-wrap cf:items-center cf:gap-2", children: [
      /* @__PURE__ */ e.jsx(s.SearchInput, { value: b.search, onSearch: (a) => I({ search: a }), placeholder: t("Search answers…"), "aria-label": t("Search answers") }),
      /* @__PURE__ */ e.jsx(
        xe,
        {
          api: o,
          value: b.formId,
          label: x,
          allLabel: t("All forms"),
          onChange: (a, f) => {
            E(f), I({ formId: a, fieldKey: void 0, operator: void 0, value: void 0 });
          }
        }
      ),
      /* @__PURE__ */ e.jsx(Ue, { filters: b, labels: $, onChange: I }),
      ie(b) && /* @__PURE__ */ e.jsxs(s.Button, { variant: "ghost", size: "sm", onClick: te, children: [
        /* @__PURE__ */ e.jsx(Re, {}),
        " ",
        t("Clear filters")
      ] }),
      !N && /* @__PURE__ */ e.jsxs(s.Button, { variant: "ghost", className: "cf:ml-auto", onClick: () => I({ status: "trash", delivery: void 0 }), children: [
        /* @__PURE__ */ e.jsx(O, {}),
        " ",
        t("Trash")
      ] }),
      i.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:w-full cf:flex-wrap cf:items-center cf:gap-2", role: "toolbar", "aria-label": t("Bulk actions"), children: [
        /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:text-muted-foreground", children: g(t("%d selected"), i.length) }),
        w && !N && /* @__PURE__ */ e.jsxs(s.DropdownMenu, { children: [
          /* @__PURE__ */ e.jsx(s.DropdownMenuTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsx(s.Button, { variant: "outline", children: t("Mark as…") }) }),
          /* @__PURE__ */ e.jsxs(s.DropdownMenuContent, { align: "start", children: [
            /* @__PURE__ */ e.jsx(s.DropdownMenuItem, { onSelect: () => {
              P(i, { isRead: !0 });
            }, children: t("Read") }),
            /* @__PURE__ */ e.jsx(s.DropdownMenuItem, { onSelect: () => {
              P(i, { isRead: !1 });
            }, children: t("Unread") }),
            /* @__PURE__ */ e.jsx(s.DropdownMenuSeparator, {}),
            /* @__PURE__ */ e.jsx(s.DropdownMenuItem, { onSelect: () => {
              P(i, { isStarred: !0 });
            }, children: t("Starred") }),
            /* @__PURE__ */ e.jsx(s.DropdownMenuItem, { onSelect: () => {
              P(i, { isStarred: !1 });
            }, children: t("Not starred") }),
            /* @__PURE__ */ e.jsx(s.DropdownMenuSeparator, {}),
            b.status === "spam" ? /* @__PURE__ */ e.jsx(s.DropdownMenuItem, { onSelect: () => {
              P(i, { status: "completed" });
            }, children: t("Not spam") }) : /* @__PURE__ */ e.jsx(s.DropdownMenuItem, { onSelect: pe, children: t("Spam") })
          ] })
        ] }),
        w && D.every((a) => a.status === "completed" || !i.includes(a.id)) && /* @__PURE__ */ e.jsx(s.Button, { variant: "outline", onClick: je, children: t("Resend emails") }),
        w && N && /* @__PURE__ */ e.jsxs(s.Button, { variant: "outline", onClick: () => ee(i), children: [
          /* @__PURE__ */ e.jsx(ce, {}),
          " ",
          t("Restore")
        ] }),
        w && L && (N ? /* @__PURE__ */ e.jsxs(s.Button, { variant: "destructive", onClick: () => se(i), children: [
          /* @__PURE__ */ e.jsx(O, {}),
          " ",
          t("Permanently delete")
        ] }) : /* @__PURE__ */ e.jsxs(s.Button, { variant: "destructive", onClick: ge, children: [
          /* @__PURE__ */ e.jsx(O, {}),
          " ",
          t("Move to trash")
        ] }))
      ] })
    ] }),
    T && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", role: "alert", children: T }),
    /* @__PURE__ */ e.jsxs(s.Card, { className: "cf:gap-0 cf:overflow-hidden cf:py-0", children: [
      /* @__PURE__ */ e.jsxs(s.Table, { className: "sunrice-resource-table", role: "table", children: [
        /* @__PURE__ */ e.jsx(s.TableHeader, { className: "cf:bg-muted/60", role: "rowgroup", children: /* @__PURE__ */ e.jsxs(s.TableRow, { className: "cf:hover:bg-transparent", role: "row", children: [
          V && /* @__PURE__ */ e.jsx(s.TableHead, { role: "columnheader", "data-col": "select", className: "cf:w-8", children: /* @__PURE__ */ e.jsx(
            s.Checkbox,
            {
              "aria-label": t("Select all rows"),
              checked: ve,
              disabled: j || !D.length,
              onCheckedChange: (a) => M(a ? D.map((f) => f.id) : [])
            }
          ) }),
          /* @__PURE__ */ e.jsx(s.TableHead, { role: "columnheader", children: t("Submission") }),
          /* @__PURE__ */ e.jsx(s.TableHead, { role: "columnheader", children: t("Date") }),
          z.map((a) => /* @__PURE__ */ e.jsx(s.TableHead, { role: "columnheader", children: Z(a) }, a)),
          /* @__PURE__ */ e.jsx(s.TableHead, { role: "columnheader", children: t("Status") }),
          K && /* @__PURE__ */ e.jsx(s.TableHead, { role: "columnheader", className: "cf:w-px", children: /* @__PURE__ */ e.jsx("span", { className: "cf:sr-only", children: t("Actions") }) })
        ] }) }),
        /* @__PURE__ */ e.jsxs(s.TableBody, { role: "rowgroup", children: [
          j && !r && Array.from({ length: 3 }, (a, f) => /* @__PURE__ */ e.jsx(s.TableRow, { "aria-hidden": "true", children: Array.from({ length: le }, (p, m) => /* @__PURE__ */ e.jsx(s.TableCell, { children: /* @__PURE__ */ e.jsx(s.Skeleton, { className: "cf:h-4 cf:w-24" }) }, m)) }, `skeleton-${f}`)),
          D.map((a) => {
            const f = r?.forms[`${a.formId}:${a.formVersion}`];
            return /* @__PURE__ */ e.jsxs(s.TableRow, { role: "row", "data-selectable": V ? "" : void 0, "data-state": i.includes(a.id) ? "selected" : void 0, className: j ? "cf:opacity-60" : void 0, children: [
              V && /* @__PURE__ */ e.jsx(s.TableCell, { role: "cell", "data-col": "select", children: /* @__PURE__ */ e.jsx(
                s.Checkbox,
                {
                  "aria-label": g(t("Select %s"), F(a.id)),
                  checked: i.includes(a.id),
                  disabled: j,
                  onCheckedChange: (p) => M((m) => p ? [...m, a.id] : m.filter((_) => _ !== a.id))
                }
              ) }),
              /* @__PURE__ */ e.jsxs(s.TableCell, { role: "cell", "data-col": "title", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:gap-2", children: [
                  !a.isRead && /* @__PURE__ */ e.jsx("span", { className: "cf:size-2 cf:shrink-0 cf:rounded-full cf:bg-primary", children: /* @__PURE__ */ e.jsx("span", { className: "cf:sr-only", children: t("Unread") }) }),
                  /* @__PURE__ */ e.jsx(
                    W.Link,
                    {
                      href: de.submission(a.id) + (re ? `?back=${encodeURIComponent(re)}` : ""),
                      className: `cf:underline-offset-4 cf:hover:underline ${a.isRead ? "cf:font-medium" : "cf:font-semibold"}`,
                      children: F(a.id)
                    }
                  ),
                  a.isStarred && /* @__PURE__ */ e.jsx(ye, { role: "img", className: "cf:size-3.5 cf:fill-current cf:text-amber-500", "aria-label": t("Starred") })
                ] }),
                /* @__PURE__ */ e.jsx("div", { className: "cf:text-xs cf:text-muted-foreground", children: f ? f.title.trim() || t("Untitled form") : t("Deleted form") })
              ] }),
              /* @__PURE__ */ e.jsx(s.TableCell, { role: "cell", "data-col": "field", "data-label": t("Date"), className: "cf:whitespace-nowrap", children: ke(a.createdAt) }),
              z.map((p) => /* @__PURE__ */ e.jsx(s.TableCell, { role: "cell", "data-col": "field", "data-label": Z(p), children: /* @__PURE__ */ e.jsx("div", { className: "cf:max-w-56 cf:truncate cf:max-lg:max-w-none cf:max-lg:whitespace-normal cf:max-lg:[overflow-wrap:anywhere]", children: Pe(a.answers[p], we, f?.options?.[p]) || "—" }) }, p)),
              /* @__PURE__ */ e.jsx(s.TableCell, { role: "cell", "data-col": "field", "data-label": t("Status"), className: "cf:whitespace-nowrap", children: /* @__PURE__ */ e.jsxs("div", { children: [
                /* @__PURE__ */ e.jsx(s.Badge, { variant: Ce(a.status), children: ne(a.status) }),
                a.progress < 100 && /* @__PURE__ */ e.jsx("span", { className: "cf:ml-2 cf:text-xs cf:text-muted-foreground cf:tabular-nums", children: g(t("%s answered"), De(a.progress)) })
              ] }) }),
              K && /* @__PURE__ */ e.jsx(s.TableCell, { role: "cell", "data-col": "trash-actions", className: "cf:w-px", children: /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:justify-end cf:gap-2", children: [
                w && /* @__PURE__ */ e.jsxs(s.Button, { variant: "outline", size: "sm", "aria-label": g(t("Restore %s"), F(a.id)), onClick: () => ee([a.id]), children: [
                  /* @__PURE__ */ e.jsx(ce, {}),
                  " ",
                  t("Restore")
                ] }),
                L && /* @__PURE__ */ e.jsxs(s.Button, { variant: "ghost", size: "sm", className: "cf:text-destructive cf:hover:text-destructive", "aria-label": g(t("Permanently delete %s"), F(a.id)), onClick: () => se([a.id]), children: [
                  /* @__PURE__ */ e.jsx(O, {}),
                  " ",
                  t("Permanently delete")
                ] })
              ] }) })
            ] }, a.id);
          }),
          !j && r && !D.length && /* @__PURE__ */ e.jsx(s.TableRow, { role: "row", children: /* @__PURE__ */ e.jsx(s.TableCell, { role: "cell", "data-col": "empty", colSpan: le, className: "cf:h-24 cf:text-center cf:text-muted-foreground", children: ie(b) ? /* @__PURE__ */ e.jsx(s.NothingMatches, { onClear: te }) : N ? t("The trash is empty.") : t("No submissions here yet.") }) })
        ] })
      ] }),
      r && /* @__PURE__ */ e.jsx(
        s.ListFooter,
        {
          from: H,
          to: H === null ? null : H + D.length - 1,
          total: r.total,
          page: c.page,
          pages: ae,
          prevUrl: c.page > 1 ? G({ ...c, page: c.page - 1 }) : null,
          nextUrl: c.page < ae ? G({ ...c, page: c.page + 1 }) : null,
          perPage: { value: c.perPage, options: [...A], onChange: (a) => I({}, { perPage: a }) }
        }
      )
    ] }),
    /* @__PURE__ */ e.jsx(Be, { api: o, open: B, onOpenChange: k, filters: b, ids: i, formTitle: x })
  ] });
}
function G(n) {
  const o = Y(n);
  return de.submissions() + (o ? `?${o}` : "");
}
function Ae({ api: n, revision: o, onShow: l }) {
  const [d, c] = u.useState({ failed: 0, retrying: 0, days: 0 });
  if (u.useEffect(() => {
    const r = new AbortController();
    return n.request("admin/notifications/summary", "GET", void 0, r.signal).then(c).catch(() => {
    }), () => r.abort();
  }, [n, o]), !d.failed && !d.retrying) return null;
  const h = "cf:flex cf:flex-wrap cf:items-center cf:justify-between cf:gap-x-4 cf:gap-y-2";
  return /* @__PURE__ */ e.jsxs("div", { role: "status", className: `cf:flex cf:flex-col cf:gap-2 cf:rounded-lg cf:border cf:p-3 cf:text-sm ${d.failed ? "cf:border-destructive cf:text-destructive" : "cf:border-amber-500/40 cf:bg-amber-500/10"}`, children: [
    d.failed > 0 && /* @__PURE__ */ e.jsxs("div", { className: h, children: [
      /* @__PURE__ */ e.jsx("span", { children: g(t("Submissions with an email that could not be sent in the last %1$d days: %2$d."), d.days, d.failed) }),
      /* @__PURE__ */ e.jsx(s.Button, { variant: "outline", size: "sm", onClick: () => l("failed"), children: t("Show the ones not sent") })
    ] }),
    d.retrying > 0 && /* @__PURE__ */ e.jsxs("div", { className: h, children: [
      /* @__PURE__ */ e.jsx("span", { children: g(t("Submissions with an email that failed and is being tried again: %d."), d.retrying) }),
      /* @__PURE__ */ e.jsx(s.Button, { variant: "outline", size: "sm", onClick: () => l("retrying"), children: t("Show the ones being tried again") })
    ] })
  ] });
}
function Ue({ filters: n, labels: o, onChange: l }) {
  const d = [n.from, n.to, n.isRead, n.isStarred, n.delivery, n.fieldKey].filter((r) => r !== void 0).length, c = (r) => r === void 0 ? "any" : r ? "yes" : "no", h = (r) => r === "any" ? void 0 : r === "yes";
  return /* @__PURE__ */ e.jsxs(s.Popover, { children: [
    /* @__PURE__ */ e.jsx(s.PopoverTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsxs(s.Button, { variant: "outline", children: [
      /* @__PURE__ */ e.jsx(Me, {}),
      " ",
      t("Filters"),
      d > 0 && /* @__PURE__ */ e.jsx(s.Badge, { variant: "secondary", className: "cf:ml-1", children: d })
    ] }) }),
    /* @__PURE__ */ e.jsxs(s.PopoverContent, { className: "cf:flex cf:w-80 cf:flex-col cf:gap-4", align: "start", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-2 cf:gap-2", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(s.Label, { htmlFor: "cf-filter-from", children: t("From") }),
          /* @__PURE__ */ e.jsx(s.DatePicker, { id: "cf-filter-from", value: n.from ?? null, onChange: (r) => l({ from: r ?? void 0 }) })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(s.Label, { htmlFor: "cf-filter-to", children: t("To") }),
          /* @__PURE__ */ e.jsx(s.DatePicker, { id: "cf-filter-to", value: n.to ?? null, onChange: (r) => l({ to: r ?? void 0 }) })
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-2 cf:gap-2", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(s.Label, { htmlFor: "cf-filter-read", children: t("Read") }),
          /* @__PURE__ */ e.jsxs(s.Select, { value: c(n.isRead), onValueChange: (r) => l({ isRead: h(r) }), children: [
            /* @__PURE__ */ e.jsx(s.SelectTrigger, { id: "cf-filter-read", children: /* @__PURE__ */ e.jsx(s.SelectValue, {}) }),
            /* @__PURE__ */ e.jsxs(s.SelectContent, { children: [
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: "any", children: t("All") }),
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: "no", children: t("Unread") }),
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: "yes", children: t("Read") })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(s.Label, { htmlFor: "cf-filter-starred", children: t("Starred") }),
          /* @__PURE__ */ e.jsxs(s.Select, { value: c(n.isStarred), onValueChange: (r) => l({ isStarred: h(r) }), children: [
            /* @__PURE__ */ e.jsx(s.SelectTrigger, { id: "cf-filter-starred", children: /* @__PURE__ */ e.jsx(s.SelectValue, {}) }),
            /* @__PURE__ */ e.jsxs(s.SelectContent, { children: [
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: "any", children: t("All") }),
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: "yes", children: t("Starred") }),
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: "no", children: t("Not starred") })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
        /* @__PURE__ */ e.jsx(s.Label, { htmlFor: "cf-filter-emails", children: t("Emails") }),
        /* @__PURE__ */ e.jsxs(s.Select, { value: n.delivery ?? "any", onValueChange: (r) => l({ delivery: r === "any" ? void 0 : r }), children: [
          /* @__PURE__ */ e.jsx(s.SelectTrigger, { id: "cf-filter-emails", children: /* @__PURE__ */ e.jsx(s.SelectValue, {}) }),
          /* @__PURE__ */ e.jsxs(s.SelectContent, { children: [
            /* @__PURE__ */ e.jsx(s.SelectItem, { value: "any", children: t("All") }),
            /* @__PURE__ */ e.jsx(s.SelectItem, { value: "failed", children: t("Sending failed") }),
            /* @__PURE__ */ e.jsx(s.SelectItem, { value: "retrying", children: t("Being tried again") })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
        /* @__PURE__ */ e.jsx(s.Label, { htmlFor: o ? "cf-filter-answer" : void 0, children: t("Answer") }),
        o ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsxs(s.Select, { value: n.fieldKey ?? "none", onValueChange: (r) => l(r === "none" ? { fieldKey: void 0, operator: void 0, value: void 0 } : { fieldKey: r, operator: n.operator ?? "eq" }), children: [
            /* @__PURE__ */ e.jsx(s.SelectTrigger, { id: "cf-filter-answer", children: /* @__PURE__ */ e.jsx(s.SelectValue, {}) }),
            /* @__PURE__ */ e.jsxs(s.SelectContent, { children: [
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: "none", children: t("Any answer") }),
              Object.entries(o).map(([r, S]) => /* @__PURE__ */ e.jsx(s.SelectItem, { value: r, children: S }, r))
            ] })
          ] }),
          n.fieldKey && /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-2 cf:gap-2", children: [
            /* @__PURE__ */ e.jsxs(s.Select, { value: n.operator ?? "eq", onValueChange: (r) => l({ operator: r, value: r.startsWith("is_") ? void 0 : n.value }), children: [
              /* @__PURE__ */ e.jsx(s.SelectTrigger, { "aria-label": t("Condition"), children: /* @__PURE__ */ e.jsx(s.SelectValue, {}) }),
              /* @__PURE__ */ e.jsx(s.SelectContent, { children: Te.map((r) => /* @__PURE__ */ e.jsx(s.SelectItem, { value: r, children: Ie(r) }, r)) })
            ] }),
            !n.operator?.startsWith("is_") && /* @__PURE__ */ e.jsx(
              s.Input,
              {
                "aria-label": t("Value"),
                defaultValue: n.value ?? "",
                onBlur: (r) => r.target.value !== (n.value ?? "") && l({ value: r.target.value }),
                onKeyDown: (r) => r.key === "Enter" && l({ value: r.currentTarget.value })
              }
            )
          ] })
        ] }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: t("Choose a form to filter by an answer.") })
      ] })
    ] })
  ] });
}
export {
  Qe as default
};
