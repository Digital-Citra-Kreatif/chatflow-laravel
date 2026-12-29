import { c as G, b as d, _ as t, j as e, u as s, s as S, e as Q, a as me, g as K, r as H, d as Z } from "./urls-DuaWvf77.js";
import { e as he, s as ee, r as se, S as xe, d as pe, a as ge, o as je } from "./model-Cz5HqimC.js";
import { C as te, D as re } from "./download-CidUOUBF.js";
import { u as ve } from "./useConfirm-CRjwZ0Mh.js";
import { a as be, b as Se } from "./format-DgQsk7L2.js";
import { S as ye, C as we, a as Ce } from "./search-DW9_dpC-.js";
const ne = {
  name: "chevrons-up-down",
  size: 24,
  node: [
    ["path", { d: "m7 15 5 5 5-5", key: "1hf1tw" }],
    ["path", { d: "m7 9 5-5 5 5", key: "sgt6xg" }]
  ]
};
ne.node;
const Ne = G(ne);
const le = {
  name: "list-filter",
  size: 24,
  node: [
    ["path", { d: "M2 5h20", key: "1fs1ex" }],
    ["path", { d: "M6 12h12", key: "8npq4p" }],
    ["path", { d: "M9 19h6", key: "456am0" }]
  ]
};
le.node;
const Te = G(le);
const ie = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
ie.node;
const Ie = G(ie);
function ce({ api: n, value: c, label: l, onChange: o, allLabel: i, className: h }) {
  const [a, v] = d.useState(!1), [x, w] = d.useState(""), [C, g] = d.useState([]), [u, k] = d.useState(!1);
  d.useEffect(() => {
    if (!a) return;
    const p = new AbortController(), I = window.setTimeout(() => {
      k(!0), n.request(`admin/analytics/forms?page=1&search=${encodeURIComponent(x)}`, "GET", void 0, p.signal).then((E) => g(E.items)).catch(() => !p.signal.aborted && g([])).finally(() => !p.signal.aborted && k(!1));
    }, x ? 250 : 0);
    return () => {
      window.clearTimeout(I), p.abort();
    };
  }, [n, a, x]);
  const y = c ? C.find((p) => p.id === c)?.title ?? l ?? `#${c}` : i ?? t("Choose a form");
  return /* @__PURE__ */ e.jsxs(s.Popover, { open: a, onOpenChange: v, children: [
    /* @__PURE__ */ e.jsx(s.PopoverTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsxs(s.Button, { variant: "outline", role: "combobox", "aria-expanded": a, "aria-label": t("Form"), className: h ?? "cf:w-56 cf:justify-between", children: [
      /* @__PURE__ */ e.jsx("span", { className: "cf:truncate", children: y }),
      /* @__PURE__ */ e.jsx(Ne, { className: "cf:opacity-50" })
    ] }) }),
    /* @__PURE__ */ e.jsx(s.PopoverContent, { className: "cf:w-72 cf:p-0", align: "start", children: /* @__PURE__ */ e.jsxs(s.Command, { shouldFilter: !1, children: [
      /* @__PURE__ */ e.jsx(s.CommandInput, { placeholder: t("Search forms…"), value: x, onValueChange: w }),
      /* @__PURE__ */ e.jsxs(s.CommandList, { children: [
        /* @__PURE__ */ e.jsx(s.CommandEmpty, { children: u ? t("Loading…") : t("No forms found.") }),
        /* @__PURE__ */ e.jsxs(s.CommandGroup, { children: [
          i && !x && /* @__PURE__ */ e.jsxs(s.CommandItem, { value: "__all", onSelect: () => {
            o(void 0), v(!1);
          }, children: [
            /* @__PURE__ */ e.jsx(te, { className: c ? "cf:opacity-0" : void 0 }),
            " ",
            i
          ] }),
          C.map((p) => /* @__PURE__ */ e.jsxs(s.CommandItem, { value: String(p.id), onSelect: () => {
            o(p.id, p.title), v(!1);
          }, children: [
            /* @__PURE__ */ e.jsx(te, { className: c === p.id ? void 0 : "cf:opacity-0" }),
            /* @__PURE__ */ e.jsx("span", { className: "cf:truncate", children: p.title })
          ] }, p.id))
        ] })
      ] })
    ] }) })
  ] });
}
function De({ api: n, open: c, onOpenChange: l, filters: o, ids: i, formTitle: h }) {
  const [a, v] = d.useState(o.formId), [x, w] = d.useState(h), [C, g] = d.useState("labels"), [u, k] = d.useState(","), [y, p] = d.useState(null), [I, E] = d.useState(!1), [L, P] = d.useState("");
  d.useEffect(() => {
    c && (v(o.formId), w(h), p(null), P(""));
  }, [c, o.formId, h]);
  const $ = async () => {
    if (a) {
      E(!0), P("");
      try {
        p(await n.request("admin/submissions/export", "POST", he({ ...o, formId: a }, i, [], C, u)));
      } catch (N) {
        P(Q(N));
      } finally {
        E(!1);
      }
    }
  };
  return /* @__PURE__ */ e.jsx(s.Dialog, { open: c, onOpenChange: l, children: /* @__PURE__ */ e.jsxs(s.DialogContent, { children: [
    /* @__PURE__ */ e.jsxs(s.DialogHeader, { children: [
      /* @__PURE__ */ e.jsx(s.DialogTitle, { children: t("Export submissions") }),
      /* @__PURE__ */ e.jsx(s.DialogDescription, { children: i.length ? S(t("The %d selected submissions, as a CSV file."), i.length) : t("The submissions the inbox shows with its current filters, as a CSV file.") })
    ] }),
    y?.status === "ready" && y.downloadUrl ? /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3", children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm", children: S(t("%d rows are ready. The link works for you only and expires in 24 hours."), y.rowCount ?? 0) }),
      /* @__PURE__ */ e.jsx(s.Button, { asChild: !0, children: /* @__PURE__ */ e.jsxs("a", { href: y.downloadUrl, download: !0, children: [
        /* @__PURE__ */ e.jsx(re, {}),
        " ",
        t("Download CSV")
      ] }) })
    ] }) : /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2", children: [
        /* @__PURE__ */ e.jsx(s.Label, { children: t("Form") }),
        /* @__PURE__ */ e.jsx(
          ce,
          {
            api: n,
            value: a,
            label: x,
            className: "cf:w-full cf:justify-between",
            onChange: (N, O) => {
              v(N), w(O);
            }
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: t("One form per file, so the columns are its questions.") })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-4 cf:sm:grid-cols-2", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2", children: [
          /* @__PURE__ */ e.jsx(s.Label, { htmlFor: "cf-export-headers", children: t("Column headers") }),
          /* @__PURE__ */ e.jsxs(s.Select, { value: C, onValueChange: (N) => g(N), children: [
            /* @__PURE__ */ e.jsx(s.SelectTrigger, { id: "cf-export-headers", children: /* @__PURE__ */ e.jsx(s.SelectValue, {}) }),
            /* @__PURE__ */ e.jsxs(s.SelectContent, { children: [
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: "labels", children: t("Question labels") }),
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: "keys", children: t("Field keys") })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2", children: [
          /* @__PURE__ */ e.jsx(s.Label, { htmlFor: "cf-export-delimiter", children: t("Separator") }),
          /* @__PURE__ */ e.jsxs(s.Select, { value: u, onValueChange: (N) => k(N), children: [
            /* @__PURE__ */ e.jsx(s.SelectTrigger, { id: "cf-export-delimiter", children: /* @__PURE__ */ e.jsx(s.SelectValue, {}) }),
            /* @__PURE__ */ e.jsxs(s.SelectContent, { children: [
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: ",", children: t("Comma") }),
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: ";", children: t("Semicolon (Excel in many locales)") })
            ] })
          ] })
        ] })
      ] }),
      o.formId && a !== o.formId && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", children: t("The inbox is filtered to another form: choose that one, or clear the form filter first.") }),
      y && y.status !== "ready" && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", children: y.message ?? t("The export failed. Please try again.") }),
      L && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", role: "alert", children: L })
    ] }),
    /* @__PURE__ */ e.jsxs(s.DialogFooter, { children: [
      /* @__PURE__ */ e.jsx(s.Button, { variant: "outline", onClick: () => l(!1), children: t("Close") }),
      y?.status !== "ready" && /* @__PURE__ */ e.jsx(s.Button, { onClick: () => {
        $();
      }, disabled: I || !a || !!(o.formId && a !== o.formId), children: I ? t("Exporting…") : t("Create export") })
    ] })
  ] }) });
}
const _ = [20, 50, 100], ke = ["completed", "partial", "abandoned", "spam", "trash"], Ee = ["eq", "neq", "contains", "gt", "gte", "lt", "lte", "is_empty", "is_not_empty"], Pe = /^\d{4}-\d{2}-\d{2}$/;
function Re(n) {
  const c = new URLSearchParams(n), l = {}, o = c.get("status"), i = c.get("delivery");
  (i === "failed" || i === "retrying") && (l.delivery = i), ke.includes(o) ? l.status = o : l.delivery || (l.status = "completed");
  const h = Number(c.get("formId"));
  Number.isSafeInteger(h) && h > 0 && (l.formId = h);
  for (const g of ["from", "to"]) {
    const u = c.get(g);
    u && Pe.test(u) && (l[g] = u);
  }
  const a = c.get("search");
  a && (l.search = a.slice(0, 255));
  for (const g of ["isRead", "isStarred"]) {
    const u = c.get(g);
    (u === "1" || u === "0") && (l[g] = u === "1");
  }
  const v = c.get("fieldKey"), x = c.get("operator");
  if (l.formId && v && /^[a-z][a-z0-9_]{0,63}$/.test(v) && x && Ee.includes(x)) {
    l.fieldKey = v, l.operator = x;
    const g = c.get("value");
    g !== null && !x.startsWith("is_") && (l.value = g.slice(0, 255));
  }
  const w = Number(c.get("page")), C = Number(c.get("perPage"));
  return {
    filters: l,
    page: Number.isSafeInteger(w) && w > 1 ? w : 1,
    perPage: _.includes(C) ? C : _[0]
  };
}
function q(n, c = !1) {
  const l = new URLSearchParams();
  for (const [o, i] of Object.entries(n.filters))
    i === void 0 || i === "" || !c && o === "status" && i === "completed" && !n.filters.delivery || l.set(o, typeof i == "boolean" ? i ? "1" : "0" : String(i));
  return (c || n.page > 1) && l.set("page", String(n.page)), (c || n.perPage !== _[0]) && l.set("perPage", String(n.perPage)), l.toString();
}
function ae(n) {
  return Object.entries(n).some(([c, l]) => c !== "status" && l !== void 0 && l !== "");
}
function Le(n, c) {
  if (n) return Object.keys(n).slice(0, 3);
  const l = /* @__PURE__ */ new Map();
  for (const o of c) for (const i of Object.keys(o.answers)) l.set(i, (l.get(i) ?? 0) + 1);
  return [...l].sort((o, i) => i[1] - o[1]).slice(0, 3).map(([o]) => o);
}
const Be = ["completed", "partial", "abandoned", "spam", "trash"];
function Ke({ config: n }) {
  s.useBreadcrumbs([{ label: t("Submissions") }]);
  const c = me(n), [l, o] = ve(), [i, h] = d.useState(() => Re(window.location.search)), [a, v] = d.useState(null), [x, w] = d.useState(!0), [C, g] = d.useState(""), [u, k] = d.useState([]), [y, p] = d.useState(0), [I, E] = d.useState(i.filters.search ?? ""), [L, P] = d.useState(), [$, N] = d.useState(!1), [O, F] = d.useState(!1), { filters: b } = i, W = K(n, "edit_submissions"), J = K(n, "delete_submissions"), A = d.useRef(i);
  A.current = i;
  const T = d.useCallback((r, f = {}) => {
    const j = A.current, m = { filters: { ...j.filters, ...r }, page: f.page ?? 1, perPage: f.perPage ?? j.perPage };
    for (const z of Object.keys(m.filters))
      (m.filters[z] === void 0 || m.filters[z] === "") && delete m.filters[z];
    !m.filters.status && !m.filters.delivery && (m.filters.status = "completed");
    const V = q(m);
    H.router.replace({ url: Z.submissions() + (V ? `?${V}` : ""), preserveState: !0, preserveScroll: !0 }), A.current = m, h(m);
  }, []);
  d.useEffect(() => {
    const r = new AbortController();
    return w(!0), g(""), c.request(`admin/submissions?${q(i, !0)}`, "GET", void 0, r.signal).then((f) => {
      if (!f.items.length && f.total > 0 && i.page > 1) {
        T({}, { page: Math.max(1, Math.ceil(f.total / i.perPage)) });
        return;
      }
      if (v(f), k([]), b.formId) {
        const j = Object.entries(f.forms).find(([m]) => m.startsWith(`${b.formId}:`));
        j && P((m) => m ?? j[1].title);
      }
    }).catch((f) => !r.signal.aborted && g(Q(f))).finally(() => !r.signal.aborted && w(!1)), () => r.abort();
  }, [c, i, y]), d.useEffect(() => {
    if (I === (b.search ?? "")) return;
    const r = window.setTimeout(() => T({ search: I }), 300);
    return () => window.clearTimeout(r);
  }, [I]);
  const B = d.useMemo(() => {
    if (!b.formId || !a) return;
    const r = Object.entries(a.forms).filter(([f]) => f.startsWith(`${b.formId}:`));
    return r.length ? Object.assign({}, ...r.map(([, f]) => f.labels)) : void 0;
  }, [b.formId, a]), M = d.useMemo(() => Le(B, a?.items ?? []), [B, a]), oe = (r) => B?.[r] ?? Object.values(a?.forms ?? {}).find((f) => f.labels[r])?.labels[r] ?? r, D = async (r) => {
    try {
      await c.request("admin/submissions/bulk", "POST", r === "permanent" ? { ids: u, permanent: !0, confirmation: "DELETE" } : { ids: u, changes: r }), s.toast.success(S(t("%d submissions updated."), u.length));
    } catch (f) {
      s.toast.error(Q(f));
    } finally {
      p((f) => f + 1);
    }
  }, de = async () => {
    await l({ title: S(t("Move %d submissions to the trash?"), u.length), confirmLabel: t("Move to trash"), destructive: !0 }) && await D({ status: "trash" });
  }, fe = async () => {
    if (!await l({
      title: S(t("Resend emails for %d submissions?"), u.length),
      description: t("Every admin notification and autoresponder that matches each submission is sent again."),
      confirmLabel: t("Resend")
    })) return;
    const r = crypto.randomUUID(), j = (await Promise.allSettled(u.map((m) => c.request(`admin/submissions/${m}/resend`, "POST", { requestId: r })))).filter((m) => m.status === "rejected").length;
    j ? s.toast.error(S(t("Resent %1$d of %2$d submissions; %3$d failed."), u.length - j, u.length, j)) : s.toast.success(t("Emails queued."));
  }, R = a?.items ?? [], ue = R.length > 0 && u.length === R.length, X = a ? Math.max(1, Math.ceil(a.total / a.perPage)) : 1, Y = q(i), U = b.status === "trash";
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-6", children: [
    /* @__PURE__ */ e.jsx(H.Head, { title: t("Submissions") }),
    o,
    /* @__PURE__ */ e.jsx(
      s.PageHeader,
      {
        title: t("Submissions"),
        description: t("Read every response, follow up on partial conversations and export what you need."),
        primary: K(n, "export_submissions") && /* @__PURE__ */ e.jsxs(s.Button, { variant: "outline", onClick: () => N(!0), children: [
          /* @__PURE__ */ e.jsx(re, {}),
          " ",
          t("Export CSV")
        ] })
      }
    ),
    /* @__PURE__ */ e.jsx(Me, { api: c, revision: y, onShow: (r) => T({ delivery: r, status: void 0 }) }),
    /* @__PURE__ */ e.jsx(s.Tabs, { value: b.status ?? "", onValueChange: (r) => T({ status: r }), children: /* @__PURE__ */ e.jsx(s.TabsList, { children: Be.map((r) => /* @__PURE__ */ e.jsx(s.TabsTrigger, { value: r, children: ee(r) }, r)) }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-wrap cf:items-center cf:gap-2", children: [
      /* @__PURE__ */ e.jsx(
        ce,
        {
          api: c,
          value: b.formId,
          label: L,
          allLabel: t("All forms"),
          onChange: (r, f) => {
            P(f), T({ formId: r, fieldKey: void 0, operator: void 0, value: void 0 });
          }
        }
      ),
      /* @__PURE__ */ e.jsxs("div", { className: "cf:relative cf:w-full cf:max-w-xs", children: [
        /* @__PURE__ */ e.jsx(ye, { className: "cf:pointer-events-none cf:absolute cf:top-1/2 cf:left-2.5 cf:size-4 cf:-translate-y-1/2 cf:text-muted-foreground" }),
        /* @__PURE__ */ e.jsx(
          s.Input,
          {
            className: "cf:pl-9",
            placeholder: t("Search answers…"),
            "aria-label": t("Search answers"),
            value: I,
            onChange: (r) => E(r.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ e.jsx(Ve, { filters: b, labels: B, onChange: T }),
      ae(b) && /* @__PURE__ */ e.jsxs(s.Button, { variant: "ghost", onClick: () => {
        E(""), P(void 0), T({ formId: void 0, from: void 0, to: void 0, search: void 0, isRead: void 0, isStarred: void 0, delivery: void 0, fieldKey: void 0, operator: void 0, value: void 0 });
      }, children: [
        /* @__PURE__ */ e.jsx(Ie, {}),
        " ",
        t("Reset filters")
      ] })
    ] }),
    u.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-wrap cf:items-center cf:gap-2", role: "toolbar", "aria-label": t("Bulk actions"), children: [
      /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:text-muted-foreground", children: S(t("%d selected"), u.length) }),
      W && !U && /* @__PURE__ */ e.jsxs(s.DropdownMenu, { children: [
        /* @__PURE__ */ e.jsx(s.DropdownMenuTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsx(s.Button, { variant: "outline", children: t("Mark as…") }) }),
        /* @__PURE__ */ e.jsxs(s.DropdownMenuContent, { align: "start", children: [
          /* @__PURE__ */ e.jsx(s.DropdownMenuItem, { onSelect: () => {
            D({ isRead: !0 });
          }, children: t("Read") }),
          /* @__PURE__ */ e.jsx(s.DropdownMenuItem, { onSelect: () => {
            D({ isRead: !1 });
          }, children: t("Unread") }),
          /* @__PURE__ */ e.jsx(s.DropdownMenuSeparator, {}),
          /* @__PURE__ */ e.jsx(s.DropdownMenuItem, { onSelect: () => {
            D({ isStarred: !0 });
          }, children: t("Starred") }),
          /* @__PURE__ */ e.jsx(s.DropdownMenuItem, { onSelect: () => {
            D({ isStarred: !1 });
          }, children: t("Not starred") }),
          /* @__PURE__ */ e.jsx(s.DropdownMenuSeparator, {}),
          b.status === "spam" ? /* @__PURE__ */ e.jsx(s.DropdownMenuItem, { onSelect: () => {
            D({ status: "completed" });
          }, children: t("Not spam") }) : /* @__PURE__ */ e.jsx(s.DropdownMenuItem, { onSelect: () => {
            D({ status: "spam" });
          }, children: t("Spam") })
        ] })
      ] }),
      W && R.every((r) => r.status === "completed" || !u.includes(r.id)) && /* @__PURE__ */ e.jsx(s.Button, { variant: "outline", onClick: () => {
        fe();
      }, children: t("Resend emails") }),
      J && !U && /* @__PURE__ */ e.jsx(s.Button, { variant: "outline", className: "cf:text-destructive", onClick: () => {
        de();
      }, children: t("Move to trash") }),
      J && U && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsx(s.Button, { variant: "outline", onClick: () => {
          D({ status: "restore" });
        }, children: t("Restore") }),
        /* @__PURE__ */ e.jsx(s.Button, { variant: "destructive", onClick: () => F(!0), children: t("Delete permanently") })
      ] })
    ] }),
    C && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", role: "alert", children: C }),
    /* @__PURE__ */ e.jsx(s.Card, { className: "cf:gap-0 cf:overflow-hidden cf:py-0", children: /* @__PURE__ */ e.jsxs(s.Table, { children: [
      /* @__PURE__ */ e.jsx(s.TableHeader, { className: "cf:bg-muted/60", children: /* @__PURE__ */ e.jsxs(s.TableRow, { className: "cf:hover:bg-transparent", children: [
        /* @__PURE__ */ e.jsx(s.TableHead, { className: "cf:w-8", children: /* @__PURE__ */ e.jsx(
          s.Checkbox,
          {
            "aria-label": t("Select all rows"),
            checked: ue,
            disabled: x || !R.length,
            onCheckedChange: (r) => k(r ? R.map((f) => f.id) : [])
          }
        ) }),
        /* @__PURE__ */ e.jsx(s.TableHead, { children: t("Submission") }),
        /* @__PURE__ */ e.jsx(s.TableHead, { children: t("Date") }),
        M.map((r) => /* @__PURE__ */ e.jsx(s.TableHead, { children: oe(r) }, r)),
        /* @__PURE__ */ e.jsx(s.TableHead, { children: t("Progress") })
      ] }) }),
      /* @__PURE__ */ e.jsxs(s.TableBody, { children: [
        x && !a && Array.from({ length: 3 }, (r, f) => /* @__PURE__ */ e.jsx(s.TableRow, { "aria-hidden": "true", children: Array.from({ length: 4 + M.length }, (j, m) => /* @__PURE__ */ e.jsx(s.TableCell, { children: /* @__PURE__ */ e.jsx(s.Skeleton, { className: "cf:h-4 cf:w-24" }) }, m)) }, `skeleton-${f}`)),
        R.map((r) => {
          const f = a?.forms[`${r.formId}:${r.formVersion}`];
          return /* @__PURE__ */ e.jsxs(s.TableRow, { "data-state": u.includes(r.id) ? "selected" : void 0, className: x ? "cf:opacity-60" : void 0, children: [
            /* @__PURE__ */ e.jsx(s.TableCell, { children: /* @__PURE__ */ e.jsx(
              s.Checkbox,
              {
                "aria-label": S(t("Select %s"), se(r.id)),
                checked: u.includes(r.id),
                disabled: x,
                onCheckedChange: (j) => k((m) => j ? [...m, r.id] : m.filter((V) => V !== r.id))
              }
            ) }),
            /* @__PURE__ */ e.jsxs(s.TableCell, { children: [
              /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:gap-2", children: [
                !r.isRead && /* @__PURE__ */ e.jsx("span", { className: "cf:size-2 cf:shrink-0 cf:rounded-full cf:bg-primary", "aria-label": t("Unread") }),
                /* @__PURE__ */ e.jsx(
                  H.Link,
                  {
                    href: Z.submission(r.id) + (Y ? `?back=${encodeURIComponent(Y)}` : ""),
                    className: `cf:underline-offset-4 cf:hover:underline ${r.isRead ? "" : "cf:font-semibold"}`,
                    children: se(r.id)
                  }
                ),
                r.isStarred && /* @__PURE__ */ e.jsx(xe, { className: "cf:size-3.5 cf:fill-current cf:text-amber-500", "aria-label": t("Starred") })
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "cf:text-xs cf:text-muted-foreground", children: f ? `${f.title} · v${r.formVersion}` : `#${r.formId}` })
            ] }),
            /* @__PURE__ */ e.jsx(s.TableCell, { className: "cf:whitespace-nowrap", children: be(r.createdAt) }),
            M.map((j) => /* @__PURE__ */ e.jsx(s.TableCell, { children: /* @__PURE__ */ e.jsx("div", { className: "cf:max-w-56 cf:truncate", children: Se(r.answers[j], pe, f?.options?.[j]) || "—" }) }, j)),
            /* @__PURE__ */ e.jsxs(s.TableCell, { className: "cf:whitespace-nowrap", children: [
              /* @__PURE__ */ e.jsx(s.Badge, { variant: r.status === "completed" ? "default" : "secondary", children: ee(r.status) }),
              /* @__PURE__ */ e.jsxs("span", { className: "cf:ml-2 cf:text-xs cf:text-muted-foreground cf:tabular-nums", children: [
                r.progress,
                "%"
              ] })
            ] })
          ] }, r.id);
        }),
        !x && a && !R.length && /* @__PURE__ */ e.jsx(s.TableRow, { children: /* @__PURE__ */ e.jsx(s.TableCell, { colSpan: 4 + M.length, className: "cf:h-24 cf:text-center cf:text-muted-foreground", children: ae(b) ? t("Nothing matches. Try another form, date range or search.") : t("No submissions here yet.") }) })
      ] })
    ] }) }),
    a && a.total > 0 && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-wrap cf:items-center cf:justify-end cf:gap-2 cf:text-sm cf:text-muted-foreground", children: [
      /* @__PURE__ */ e.jsx("span", { children: S(t("%d submissions"), a.total) }),
      /* @__PURE__ */ e.jsxs(s.Select, { value: String(i.perPage), onValueChange: (r) => T({}, { perPage: Number(r) }), children: [
        /* @__PURE__ */ e.jsx(s.SelectTrigger, { className: "cf:w-32", "aria-label": t("Rows per page"), children: /* @__PURE__ */ e.jsx(s.SelectValue, {}) }),
        /* @__PURE__ */ e.jsx(s.SelectContent, { children: _.map((r) => /* @__PURE__ */ e.jsx(s.SelectItem, { value: String(r), children: S(t("%d per page"), r) }, r)) })
      ] }),
      /* @__PURE__ */ e.jsx("span", { children: S(t("Page %1$d of %2$d"), i.page, X) }),
      /* @__PURE__ */ e.jsx(
        s.Button,
        {
          variant: "outline",
          size: "icon",
          className: "cf:size-8",
          "aria-label": t("Previous page"),
          disabled: i.page <= 1,
          onClick: () => T({}, { page: i.page - 1 }),
          children: /* @__PURE__ */ e.jsx(we, {})
        }
      ),
      /* @__PURE__ */ e.jsx(
        s.Button,
        {
          variant: "outline",
          size: "icon",
          className: "cf:size-8",
          "aria-label": t("Next page"),
          disabled: i.page >= X,
          onClick: () => T({}, { page: i.page + 1 }),
          children: /* @__PURE__ */ e.jsx(Ce, {})
        }
      )
    ] }),
    /* @__PURE__ */ e.jsx(De, { api: c, open: $, onOpenChange: N, filters: b, ids: u, formTitle: L }),
    /* @__PURE__ */ e.jsx(_e, { open: O, count: u.length, onOpenChange: F, onConfirm: () => {
      F(!1), D("permanent");
    } })
  ] });
}
function Me({ api: n, revision: c, onShow: l }) {
  const [o, i] = d.useState({ failed: 0, retrying: 0, days: 0 });
  if (d.useEffect(() => {
    const a = new AbortController();
    return n.request("admin/notifications/summary", "GET", void 0, a.signal).then(i).catch(() => {
    }), () => a.abort();
  }, [n, c]), !o.failed && !o.retrying) return null;
  const h = "cf:flex cf:flex-wrap cf:items-center cf:justify-between cf:gap-x-4 cf:gap-y-2";
  return /* @__PURE__ */ e.jsxs("div", { role: "status", className: `cf:flex cf:flex-col cf:gap-2 cf:rounded-lg cf:border cf:p-4 cf:text-sm ${o.failed ? "cf:border-destructive/50 cf:bg-destructive/5" : "cf:border-amber-500/50 cf:bg-amber-500/5"}`, children: [
    o.failed > 0 && /* @__PURE__ */ e.jsxs("div", { className: h, children: [
      /* @__PURE__ */ e.jsx("span", { children: S(t("Submissions with an email that could not be sent in the last %1$d days: %2$d."), o.days, o.failed) }),
      /* @__PURE__ */ e.jsx(s.Button, { variant: "outline", size: "sm", onClick: () => l("failed"), children: t("Show the ones not sent") })
    ] }),
    o.retrying > 0 && /* @__PURE__ */ e.jsxs("div", { className: h, children: [
      /* @__PURE__ */ e.jsx("span", { children: S(t("Submissions with an email that failed and is being tried again: %d."), o.retrying) }),
      /* @__PURE__ */ e.jsx(s.Button, { variant: "outline", size: "sm", onClick: () => l("retrying"), children: t("Show the ones being tried again") })
    ] })
  ] });
}
function Ve({ filters: n, labels: c, onChange: l }) {
  const o = [n.from, n.to, n.isRead, n.isStarred, n.delivery, n.fieldKey].filter((a) => a !== void 0).length, i = (a) => a === void 0 ? "any" : a ? "yes" : "no", h = (a) => a === "any" ? void 0 : a === "yes";
  return /* @__PURE__ */ e.jsxs(s.Popover, { children: [
    /* @__PURE__ */ e.jsx(s.PopoverTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsxs(s.Button, { variant: "outline", children: [
      /* @__PURE__ */ e.jsx(Te, {}),
      " ",
      t("Filters"),
      o > 0 && /* @__PURE__ */ e.jsx(s.Badge, { variant: "secondary", className: "cf:ml-1", children: o })
    ] }) }),
    /* @__PURE__ */ e.jsxs(s.PopoverContent, { className: "cf:flex cf:w-80 cf:flex-col cf:gap-4", align: "start", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-2 cf:gap-2", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(s.Label, { children: t("From") }),
          /* @__PURE__ */ e.jsx(s.DatePicker, { value: n.from ?? null, onChange: (a) => l({ from: a ?? void 0 }) })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(s.Label, { children: t("To") }),
          /* @__PURE__ */ e.jsx(s.DatePicker, { value: n.to ?? null, onChange: (a) => l({ to: a ?? void 0 }) })
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-2 cf:gap-2", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(s.Label, { children: t("Read") }),
          /* @__PURE__ */ e.jsxs(s.Select, { value: i(n.isRead), onValueChange: (a) => l({ isRead: h(a) }), children: [
            /* @__PURE__ */ e.jsx(s.SelectTrigger, { children: /* @__PURE__ */ e.jsx(s.SelectValue, {}) }),
            /* @__PURE__ */ e.jsxs(s.SelectContent, { children: [
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: "any", children: t("Any") }),
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: "no", children: t("Unread") }),
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: "yes", children: t("Read") })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(s.Label, { children: t("Starred") }),
          /* @__PURE__ */ e.jsxs(s.Select, { value: i(n.isStarred), onValueChange: (a) => l({ isStarred: h(a) }), children: [
            /* @__PURE__ */ e.jsx(s.SelectTrigger, { children: /* @__PURE__ */ e.jsx(s.SelectValue, {}) }),
            /* @__PURE__ */ e.jsxs(s.SelectContent, { children: [
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: "any", children: t("Any") }),
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: "yes", children: t("Starred") }),
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: "no", children: t("Not starred") })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
        /* @__PURE__ */ e.jsx(s.Label, { children: t("Emails") }),
        /* @__PURE__ */ e.jsxs(s.Select, { value: n.delivery ?? "any", onValueChange: (a) => l({ delivery: a === "any" ? void 0 : a }), children: [
          /* @__PURE__ */ e.jsx(s.SelectTrigger, { "aria-label": t("Emails"), children: /* @__PURE__ */ e.jsx(s.SelectValue, {}) }),
          /* @__PURE__ */ e.jsxs(s.SelectContent, { children: [
            /* @__PURE__ */ e.jsx(s.SelectItem, { value: "any", children: t("Any") }),
            /* @__PURE__ */ e.jsx(s.SelectItem, { value: "failed", children: t("Not sent") }),
            /* @__PURE__ */ e.jsx(s.SelectItem, { value: "retrying", children: t("Being tried again") })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
        /* @__PURE__ */ e.jsx(s.Label, { children: t("Answer") }),
        c ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsxs(s.Select, { value: n.fieldKey ?? "none", onValueChange: (a) => l(a === "none" ? { fieldKey: void 0, operator: void 0, value: void 0 } : { fieldKey: a, operator: n.operator ?? "eq" }), children: [
            /* @__PURE__ */ e.jsx(s.SelectTrigger, { "aria-label": t("Question"), children: /* @__PURE__ */ e.jsx(s.SelectValue, {}) }),
            /* @__PURE__ */ e.jsxs(s.SelectContent, { children: [
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: "none", children: t("Any answer") }),
              Object.entries(c).map(([a, v]) => /* @__PURE__ */ e.jsx(s.SelectItem, { value: a, children: v }, a))
            ] })
          ] }),
          n.fieldKey && /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-2 cf:gap-2", children: [
            /* @__PURE__ */ e.jsxs(s.Select, { value: n.operator ?? "eq", onValueChange: (a) => l({ operator: a, value: a.startsWith("is_") ? void 0 : n.value }), children: [
              /* @__PURE__ */ e.jsx(s.SelectTrigger, { "aria-label": t("Condition"), children: /* @__PURE__ */ e.jsx(s.SelectValue, {}) }),
              /* @__PURE__ */ e.jsx(s.SelectContent, { children: ge.map((a) => /* @__PURE__ */ e.jsx(s.SelectItem, { value: a, children: je(a) }, a)) })
            ] }),
            !n.operator?.startsWith("is_") && /* @__PURE__ */ e.jsx(
              s.Input,
              {
                "aria-label": t("Value"),
                defaultValue: n.value ?? "",
                onBlur: (a) => a.target.value !== (n.value ?? "") && l({ value: a.target.value }),
                onKeyDown: (a) => a.key === "Enter" && l({ value: a.currentTarget.value })
              }
            )
          ] })
        ] }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: t("Choose a form to filter by an answer.") })
      ] })
    ] })
  ] });
}
function _e({ open: n, count: c, onOpenChange: l, onConfirm: o }) {
  const [i, h] = d.useState("");
  return d.useEffect(() => h(""), [n]), /* @__PURE__ */ e.jsx(s.Dialog, { open: n, onOpenChange: l, children: /* @__PURE__ */ e.jsxs(s.DialogContent, { children: [
    /* @__PURE__ */ e.jsxs(s.DialogHeader, { children: [
      /* @__PURE__ */ e.jsx(s.DialogTitle, { children: S(t("Delete %d submissions permanently?"), c) }),
      /* @__PURE__ */ e.jsx(s.DialogDescription, { children: t("Their answers, notes and email history are erased. This cannot be undone. Type DELETE to confirm.") })
    ] }),
    /* @__PURE__ */ e.jsx(s.Input, { "aria-label": t("Type DELETE to confirm"), value: i, onChange: (a) => h(a.target.value) }),
    /* @__PURE__ */ e.jsxs(s.DialogFooter, { children: [
      /* @__PURE__ */ e.jsx(s.Button, { variant: "outline", onClick: () => l(!1), children: t("Cancel") }),
      /* @__PURE__ */ e.jsx(s.Button, { variant: "destructive", disabled: i !== "DELETE", onClick: o, children: t("Delete permanently") })
    ] })
  ] }) });
}
export {
  Ke as default
};
