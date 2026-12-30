import { c as Q, b as d, _ as t, j as e, u as s, s as w, e as G, a as me, g as K, r as H, d as Z } from "./urls-BII_qWgB.js";
import { e as he, s as ee, r as se, S as xe, d as pe, a as ge, o as je } from "./model-CFWoq7kS.js";
import { C as te, D as re } from "./download-Bjt7Mq9O.js";
import { u as ve } from "./useConfirm-B0O46H_Q.js";
import { a as be, b as Se } from "./format-DAVkWiBk.js";
import { S as ye, C as we, a as Ce } from "./search-BCblLJ0j.js";
const ne = {
  name: "chevrons-up-down",
  size: 24,
  node: [
    ["path", { d: "m7 15 5 5 5-5", key: "1hf1tw" }],
    ["path", { d: "m7 9 5-5 5 5", key: "sgt6xg" }]
  ]
};
ne.node;
const Ne = Q(ne);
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
const Te = Q(le);
const ie = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
  ]
};
ie.node;
const Ie = Q(ie);
function ce({ id: l, api: c, value: n, label: o, onChange: i, allLabel: h, className: a }) {
  const [v, p] = d.useState(!1), [b, C] = d.useState(""), [g, u] = d.useState([]), [k, S] = d.useState(!1);
  d.useEffect(() => {
    if (!v) return;
    const x = new AbortController(), E = window.setTimeout(() => {
      S(!0), c.request(`admin/analytics/forms?page=1&search=${encodeURIComponent(b)}`, "GET", void 0, x.signal).then((P) => u(P.items.map((N) => ({ ...N, title: N.title.trim() || t("Untitled form") })))).catch(() => !x.signal.aborted && u([])).finally(() => !x.signal.aborted && S(!1));
    }, b ? 250 : 0);
    return () => {
      window.clearTimeout(E), x.abort();
    };
  }, [c, v, b]);
  const L = n ? g.find((x) => x.id === n)?.title ?? o ?? `#${n}` : h ?? t("Choose a form");
  return /* @__PURE__ */ e.jsxs(s.Popover, { open: v, onOpenChange: p, children: [
    /* @__PURE__ */ e.jsx(s.PopoverTrigger, { asChild: !0, children: /* @__PURE__ */ e.jsxs(s.Button, { variant: "outline", role: "combobox", "aria-expanded": v, id: l, "aria-label": l ? void 0 : t("Form"), className: a ?? "cf:w-56 cf:justify-between", children: [
      /* @__PURE__ */ e.jsx("span", { className: "cf:truncate", children: L }),
      /* @__PURE__ */ e.jsx(Ne, { className: "cf:opacity-50" })
    ] }) }),
    /* @__PURE__ */ e.jsx(s.PopoverContent, { className: "cf:w-72 cf:p-0", align: "start", children: /* @__PURE__ */ e.jsxs(s.Command, { shouldFilter: !1, children: [
      /* @__PURE__ */ e.jsx(s.CommandInput, { placeholder: t("Search forms…"), value: b, onValueChange: C }),
      /* @__PURE__ */ e.jsxs(s.CommandList, { children: [
        /* @__PURE__ */ e.jsx(s.CommandEmpty, { children: k ? t("Loading…") : t("No forms found.") }),
        /* @__PURE__ */ e.jsxs(s.CommandGroup, { children: [
          h && !b && /* @__PURE__ */ e.jsxs(s.CommandItem, { value: "__all", onSelect: () => {
            i(void 0), p(!1);
          }, children: [
            /* @__PURE__ */ e.jsx(te, { className: n ? "cf:opacity-0" : void 0 }),
            " ",
            h
          ] }),
          g.map((x) => /* @__PURE__ */ e.jsxs(s.CommandItem, { value: String(x.id), onSelect: () => {
            i(x.id, x.title), p(!1);
          }, children: [
            /* @__PURE__ */ e.jsx(te, { className: n === x.id ? void 0 : "cf:opacity-0" }),
            /* @__PURE__ */ e.jsx("span", { className: "cf:truncate", children: x.title })
          ] }, x.id))
        ] })
      ] })
    ] }) })
  ] });
}
function De({ api: l, open: c, onOpenChange: n, filters: o, ids: i, formTitle: h }) {
  const [a, v] = d.useState(o.formId), [p, b] = d.useState(h), [C, g] = d.useState("labels"), [u, k] = d.useState(","), [S, L] = d.useState(null), [x, E] = d.useState(!1), [P, N] = d.useState("");
  d.useEffect(() => {
    c && (v(o.formId), b(h), L(null), N(""));
  }, [c, o.formId, h]);
  const _ = async () => {
    if (a) {
      E(!0), N("");
      try {
        L(await l.request("admin/submissions/export", "POST", he({ ...o, formId: a }, i, [], C, u)));
      } catch (T) {
        N(G(T));
      } finally {
        E(!1);
      }
    }
  };
  return /* @__PURE__ */ e.jsx(s.Dialog, { open: c, onOpenChange: n, children: /* @__PURE__ */ e.jsxs(s.DialogContent, { children: [
    /* @__PURE__ */ e.jsxs(s.DialogHeader, { children: [
      /* @__PURE__ */ e.jsx(s.DialogTitle, { children: t("Export submissions") }),
      /* @__PURE__ */ e.jsx(s.DialogDescription, { children: i.length ? w(t("The %d selected submissions, as a CSV file."), i.length) : t("The submissions the inbox shows with its current filters, as a CSV file.") })
    ] }),
    S?.status === "ready" && S.downloadUrl ? /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-3", children: [
      /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm", children: w(t("%d rows are ready. The link works for you only and expires in 24 hours."), S.rowCount ?? 0) }),
      /* @__PURE__ */ e.jsx(s.Button, { asChild: !0, children: /* @__PURE__ */ e.jsxs("a", { href: S.downloadUrl, download: !0, children: [
        /* @__PURE__ */ e.jsx(re, {}),
        " ",
        t("Download CSV")
      ] }) })
    ] }) : /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-4", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2", children: [
        /* @__PURE__ */ e.jsx(s.Label, { htmlFor: "cf-export-form", children: t("Form") }),
        /* @__PURE__ */ e.jsx(
          ce,
          {
            id: "cf-export-form",
            api: l,
            value: a,
            label: p,
            className: "cf:w-full cf:justify-between",
            onChange: (T, $) => {
              v(T), b($);
            }
          }
        ),
        /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: t("One form per file, so the columns are its questions.") })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-4 cf:sm:grid-cols-2", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2", children: [
          /* @__PURE__ */ e.jsx(s.Label, { htmlFor: "cf-export-headers", children: t("Column headers") }),
          /* @__PURE__ */ e.jsxs(s.Select, { value: C, onValueChange: (T) => g(T), children: [
            /* @__PURE__ */ e.jsx(s.SelectTrigger, { id: "cf-export-headers", children: /* @__PURE__ */ e.jsx(s.SelectValue, {}) }),
            /* @__PURE__ */ e.jsxs(s.SelectContent, { children: [
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: "labels", children: t("Question labels") }),
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: "keys", children: t("Field keys") })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-2", children: [
          /* @__PURE__ */ e.jsx(s.Label, { htmlFor: "cf-export-delimiter", children: t("Separator") }),
          /* @__PURE__ */ e.jsxs(s.Select, { value: u, onValueChange: (T) => k(T), children: [
            /* @__PURE__ */ e.jsx(s.SelectTrigger, { id: "cf-export-delimiter", children: /* @__PURE__ */ e.jsx(s.SelectValue, {}) }),
            /* @__PURE__ */ e.jsxs(s.SelectContent, { children: [
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: ",", children: t("Comma") }),
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: ";", children: t("Semicolon (Excel in many locales)") })
            ] })
          ] })
        ] })
      ] }),
      o.formId && a !== o.formId && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", children: t("The inbox is filtered to another form: choose that one, or clear the form filter first.") }),
      S && S.status !== "ready" && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", children: S.message ?? t("The export failed. Please try again.") }),
      P && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", role: "alert", children: P })
    ] }),
    /* @__PURE__ */ e.jsxs(s.DialogFooter, { children: [
      /* @__PURE__ */ e.jsx(s.Button, { variant: "outline", onClick: () => n(!1), children: t("Close") }),
      S?.status !== "ready" && /* @__PURE__ */ e.jsx(s.Button, { onClick: () => {
        _();
      }, disabled: x || !a || !!(o.formId && a !== o.formId), children: x ? t("Exporting…") : t("Create export") })
    ] })
  ] }) });
}
const V = [20, 50, 100], ke = ["completed", "partial", "abandoned", "spam", "trash"], Ee = ["eq", "neq", "contains", "gt", "gte", "lt", "lte", "is_empty", "is_not_empty"], Pe = /^\d{4}-\d{2}-\d{2}$/;
function Re(l) {
  const c = new URLSearchParams(l), n = {}, o = c.get("status"), i = c.get("delivery");
  (i === "failed" || i === "retrying") && (n.delivery = i), ke.includes(o) ? n.status = o : n.delivery || (n.status = "completed");
  const h = Number(c.get("formId"));
  Number.isSafeInteger(h) && h > 0 && (n.formId = h);
  for (const g of ["from", "to"]) {
    const u = c.get(g);
    u && Pe.test(u) && (n[g] = u);
  }
  const a = c.get("search");
  a && (n.search = a.slice(0, 255));
  for (const g of ["isRead", "isStarred"]) {
    const u = c.get(g);
    (u === "1" || u === "0") && (n[g] = u === "1");
  }
  const v = c.get("fieldKey"), p = c.get("operator");
  if (n.formId && v && /^[a-z][a-z0-9_]{0,63}$/.test(v) && p && Ee.includes(p)) {
    n.fieldKey = v, n.operator = p;
    const g = c.get("value");
    g !== null && !p.startsWith("is_") && (n.value = g.slice(0, 255));
  }
  const b = Number(c.get("page")), C = Number(c.get("perPage"));
  return {
    filters: n,
    page: Number.isSafeInteger(b) && b > 1 ? b : 1,
    perPage: V.includes(C) ? C : V[0]
  };
}
function q(l, c = !1) {
  const n = new URLSearchParams();
  for (const [o, i] of Object.entries(l.filters))
    i === void 0 || i === "" || !c && o === "status" && i === "completed" && !l.filters.delivery || n.set(o, typeof i == "boolean" ? i ? "1" : "0" : String(i));
  return (c || l.page > 1) && n.set("page", String(l.page)), (c || l.perPage !== V[0]) && n.set("perPage", String(l.perPage)), n.toString();
}
function ae(l) {
  return Object.entries(l).some(([c, n]) => c !== "status" && n !== void 0 && n !== "");
}
function Le(l, c) {
  if (l) return Object.keys(l).slice(0, 3);
  const n = /* @__PURE__ */ new Map();
  for (const o of c) for (const i of Object.keys(o.answers)) n.set(i, (n.get(i) ?? 0) + 1);
  return [...n].sort((o, i) => i[1] - o[1]).slice(0, 3).map(([o]) => o);
}
const Be = ["completed", "partial", "abandoned", "spam", "trash"];
function Ke({ config: l }) {
  s.useBreadcrumbs([{ label: t("Submissions") }]);
  const c = me(l), [n, o] = ve(), [i, h] = d.useState(() => Re(window.location.search)), [a, v] = d.useState(null), [p, b] = d.useState(!0), [C, g] = d.useState(""), [u, k] = d.useState([]), [S, L] = d.useState(0), [x, E] = d.useState(i.filters.search ?? ""), [P, N] = d.useState(), [_, T] = d.useState(!1), [$, O] = d.useState(!1), { filters: y } = i, W = K(l, "edit_submissions"), J = K(l, "delete_submissions"), A = d.useRef(i);
  A.current = i;
  const I = d.useCallback((r, f = {}) => {
    const j = A.current, m = { filters: { ...j.filters, ...r }, page: f.page ?? 1, perPage: f.perPage ?? j.perPage };
    for (const z of Object.keys(m.filters))
      (m.filters[z] === void 0 || m.filters[z] === "") && delete m.filters[z];
    !m.filters.status && !m.filters.delivery && (m.filters.status = "completed");
    const F = q(m);
    H.router.replace({ url: Z.submissions() + (F ? `?${F}` : ""), preserveState: !0, preserveScroll: !0 }), A.current = m, h(m);
  }, []);
  d.useEffect(() => {
    const r = new AbortController();
    return b(!0), g(""), c.request(`admin/submissions?${q(i, !0)}`, "GET", void 0, r.signal).then((f) => {
      if (!f.items.length && f.total > 0 && i.page > 1) {
        I({}, { page: Math.max(1, Math.ceil(f.total / i.perPage)) });
        return;
      }
      if (v(f), k([]), y.formId) {
        const j = Object.entries(f.forms).find(([m]) => m.startsWith(`${y.formId}:`));
        j && N((m) => m ?? j[1].title);
      }
    }).catch((f) => !r.signal.aborted && g(G(f))).finally(() => !r.signal.aborted && b(!1)), () => r.abort();
  }, [c, i, S]), d.useEffect(() => {
    if (x === (y.search ?? "")) return;
    const r = window.setTimeout(() => I({ search: x }), 300);
    return () => window.clearTimeout(r);
  }, [x]);
  const B = d.useMemo(() => {
    if (!y.formId || !a) return;
    const r = Object.entries(a.forms).filter(([f]) => f.startsWith(`${y.formId}:`));
    return r.length ? Object.assign({}, ...r.map(([, f]) => f.labels)) : void 0;
  }, [y.formId, a]), M = d.useMemo(() => Le(B, a?.items ?? []), [B, a]), oe = (r) => B?.[r] ?? Object.values(a?.forms ?? {}).find((f) => f.labels[r])?.labels[r] ?? r, D = async (r) => {
    try {
      await c.request("admin/submissions/bulk", "POST", r === "permanent" ? { ids: u, permanent: !0, confirmation: "DELETE" } : { ids: u, changes: r }), s.toast.success(w(t("%d submissions updated."), u.length));
    } catch (f) {
      s.toast.error(G(f));
    } finally {
      L((f) => f + 1);
    }
  }, de = async () => {
    await n({ title: w(t("Move %d submissions to the trash?"), u.length), confirmLabel: t("Move to trash"), destructive: !0 }) && await D({ status: "trash" });
  }, fe = async () => {
    if (!await n({
      title: w(t("Resend emails for %d submissions?"), u.length),
      description: t("Every admin notification and autoresponder that matches each submission is sent again."),
      confirmLabel: t("Resend")
    })) return;
    const r = crypto.randomUUID(), j = (await Promise.allSettled(u.map((m) => c.request(`admin/submissions/${m}/resend`, "POST", { requestId: r })))).filter((m) => m.status === "rejected").length;
    j ? s.toast.error(w(t("Resent %1$d of %2$d submissions; %3$d failed."), u.length - j, u.length, j)) : s.toast.success(t("Emails queued."));
  }, R = a?.items ?? [], ue = R.length > 0 && u.length === R.length, X = a ? Math.max(1, Math.ceil(a.total / a.perPage)) : 1, Y = q(i), U = y.status === "trash";
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-6", children: [
    /* @__PURE__ */ e.jsx(H.Head, { title: t("Submissions") }),
    o,
    /* @__PURE__ */ e.jsx(
      s.PageHeader,
      {
        title: t("Submissions"),
        description: t("Read every response, follow up on partial conversations and export what you need."),
        primary: K(l, "export_submissions") && /* @__PURE__ */ e.jsxs(s.Button, { variant: "outline", onClick: () => T(!0), children: [
          /* @__PURE__ */ e.jsx(re, {}),
          " ",
          t("Export CSV")
        ] })
      }
    ),
    /* @__PURE__ */ e.jsx(Me, { api: c, revision: S, onShow: (r) => I({ delivery: r, status: void 0 }) }),
    /* @__PURE__ */ e.jsx(s.Tabs, { value: y.status ?? "", onValueChange: (r) => I({ status: r }), children: /* @__PURE__ */ e.jsx(s.TabsList, { children: Be.map((r) => /* @__PURE__ */ e.jsx(s.TabsTrigger, { value: r, "aria-controls": void 0, children: ee(r) }, r)) }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-wrap cf:items-center cf:gap-2", children: [
      /* @__PURE__ */ e.jsx(
        ce,
        {
          api: c,
          value: y.formId,
          label: P,
          allLabel: t("All forms"),
          onChange: (r, f) => {
            N(f), I({ formId: r, fieldKey: void 0, operator: void 0, value: void 0 });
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
            value: x,
            onChange: (r) => E(r.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ e.jsx(Fe, { filters: y, labels: B, onChange: I }),
      ae(y) && /* @__PURE__ */ e.jsxs(s.Button, { variant: "ghost", onClick: () => {
        E(""), N(void 0), I({ formId: void 0, from: void 0, to: void 0, search: void 0, isRead: void 0, isStarred: void 0, delivery: void 0, fieldKey: void 0, operator: void 0, value: void 0 });
      }, children: [
        /* @__PURE__ */ e.jsx(Ie, {}),
        " ",
        t("Reset filters")
      ] })
    ] }),
    u.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-wrap cf:items-center cf:gap-2", role: "toolbar", "aria-label": t("Bulk actions"), children: [
      /* @__PURE__ */ e.jsx("span", { className: "cf:text-sm cf:text-muted-foreground", children: w(t("%d selected"), u.length) }),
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
          y.status === "spam" ? /* @__PURE__ */ e.jsx(s.DropdownMenuItem, { onSelect: () => {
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
        /* @__PURE__ */ e.jsx(s.Button, { variant: "destructive", onClick: () => O(!0), children: t("Delete permanently") })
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
            disabled: p || !R.length,
            onCheckedChange: (r) => k(r ? R.map((f) => f.id) : [])
          }
        ) }),
        /* @__PURE__ */ e.jsx(s.TableHead, { children: t("Submission") }),
        /* @__PURE__ */ e.jsx(s.TableHead, { children: t("Date") }),
        M.map((r) => /* @__PURE__ */ e.jsx(s.TableHead, { children: oe(r) }, r)),
        /* @__PURE__ */ e.jsx(s.TableHead, { children: t("Progress") })
      ] }) }),
      /* @__PURE__ */ e.jsxs(s.TableBody, { children: [
        p && !a && Array.from({ length: 3 }, (r, f) => /* @__PURE__ */ e.jsx(s.TableRow, { "aria-hidden": "true", children: Array.from({ length: 4 + M.length }, (j, m) => /* @__PURE__ */ e.jsx(s.TableCell, { children: /* @__PURE__ */ e.jsx(s.Skeleton, { className: "cf:h-4 cf:w-24" }) }, m)) }, `skeleton-${f}`)),
        R.map((r) => {
          const f = a?.forms[`${r.formId}:${r.formVersion}`];
          return /* @__PURE__ */ e.jsxs(s.TableRow, { "data-state": u.includes(r.id) ? "selected" : void 0, className: p ? "cf:opacity-60" : void 0, children: [
            /* @__PURE__ */ e.jsx(s.TableCell, { children: /* @__PURE__ */ e.jsx(
              s.Checkbox,
              {
                "aria-label": w(t("Select %s"), se(r.id)),
                checked: u.includes(r.id),
                disabled: p,
                onCheckedChange: (j) => k((m) => j ? [...m, r.id] : m.filter((F) => F !== r.id))
              }
            ) }),
            /* @__PURE__ */ e.jsxs(s.TableCell, { children: [
              /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:items-center cf:gap-2", children: [
                !r.isRead && /* @__PURE__ */ e.jsx("span", { className: "cf:size-2 cf:shrink-0 cf:rounded-full cf:bg-primary", children: /* @__PURE__ */ e.jsx("span", { className: "cf:sr-only", children: t("Unread") }) }),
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
        !p && a && !R.length && /* @__PURE__ */ e.jsx(s.TableRow, { children: /* @__PURE__ */ e.jsx(s.TableCell, { colSpan: 4 + M.length, className: "cf:h-24 cf:text-center cf:text-muted-foreground", children: ae(y) ? t("Nothing matches. Try another form, date range or search.") : t("No submissions here yet.") }) })
      ] })
    ] }) }),
    a && a.total > 0 && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-wrap cf:items-center cf:justify-end cf:gap-2 cf:text-sm cf:text-muted-foreground", children: [
      /* @__PURE__ */ e.jsx("span", { children: w(t("%d submissions"), a.total) }),
      /* @__PURE__ */ e.jsxs(s.Select, { value: String(i.perPage), onValueChange: (r) => I({}, { perPage: Number(r) }), children: [
        /* @__PURE__ */ e.jsx(s.SelectTrigger, { className: "cf:w-32", "aria-label": t("Rows per page"), children: /* @__PURE__ */ e.jsx(s.SelectValue, {}) }),
        /* @__PURE__ */ e.jsx(s.SelectContent, { children: V.map((r) => /* @__PURE__ */ e.jsx(s.SelectItem, { value: String(r), children: w(t("%d per page"), r) }, r)) })
      ] }),
      /* @__PURE__ */ e.jsx("span", { children: w(t("Page %1$d of %2$d"), i.page, X) }),
      /* @__PURE__ */ e.jsx(
        s.Button,
        {
          variant: "outline",
          size: "icon",
          className: "cf:size-8",
          "aria-label": t("Previous page"),
          disabled: i.page <= 1,
          onClick: () => I({}, { page: i.page - 1 }),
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
          onClick: () => I({}, { page: i.page + 1 }),
          children: /* @__PURE__ */ e.jsx(Ce, {})
        }
      )
    ] }),
    /* @__PURE__ */ e.jsx(De, { api: c, open: _, onOpenChange: T, filters: y, ids: u, formTitle: P }),
    /* @__PURE__ */ e.jsx(Ve, { open: $, count: u.length, onOpenChange: O, onConfirm: () => {
      O(!1), D("permanent");
    } })
  ] });
}
function Me({ api: l, revision: c, onShow: n }) {
  const [o, i] = d.useState({ failed: 0, retrying: 0, days: 0 });
  if (d.useEffect(() => {
    const a = new AbortController();
    return l.request("admin/notifications/summary", "GET", void 0, a.signal).then(i).catch(() => {
    }), () => a.abort();
  }, [l, c]), !o.failed && !o.retrying) return null;
  const h = "cf:flex cf:flex-wrap cf:items-center cf:justify-between cf:gap-x-4 cf:gap-y-2";
  return /* @__PURE__ */ e.jsxs("div", { role: "status", className: `cf:flex cf:flex-col cf:gap-2 cf:rounded-lg cf:border cf:p-4 cf:text-sm ${o.failed ? "cf:border-destructive/50 cf:bg-destructive/5" : "cf:border-amber-500/50 cf:bg-amber-500/5"}`, children: [
    o.failed > 0 && /* @__PURE__ */ e.jsxs("div", { className: h, children: [
      /* @__PURE__ */ e.jsx("span", { children: w(t("Submissions with an email that could not be sent in the last %1$d days: %2$d."), o.days, o.failed) }),
      /* @__PURE__ */ e.jsx(s.Button, { variant: "outline", size: "sm", onClick: () => n("failed"), children: t("Show the ones not sent") })
    ] }),
    o.retrying > 0 && /* @__PURE__ */ e.jsxs("div", { className: h, children: [
      /* @__PURE__ */ e.jsx("span", { children: w(t("Submissions with an email that failed and is being tried again: %d."), o.retrying) }),
      /* @__PURE__ */ e.jsx(s.Button, { variant: "outline", size: "sm", onClick: () => n("retrying"), children: t("Show the ones being tried again") })
    ] })
  ] });
}
function Fe({ filters: l, labels: c, onChange: n }) {
  const o = [l.from, l.to, l.isRead, l.isStarred, l.delivery, l.fieldKey].filter((a) => a !== void 0).length, i = (a) => a === void 0 ? "any" : a ? "yes" : "no", h = (a) => a === "any" ? void 0 : a === "yes";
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
          /* @__PURE__ */ e.jsx(s.Label, { htmlFor: "cf-filter-from", children: t("From") }),
          /* @__PURE__ */ e.jsx(s.DatePicker, { id: "cf-filter-from", value: l.from ?? null, onChange: (a) => n({ from: a ?? void 0 }) })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(s.Label, { htmlFor: "cf-filter-to", children: t("To") }),
          /* @__PURE__ */ e.jsx(s.DatePicker, { id: "cf-filter-to", value: l.to ?? null, onChange: (a) => n({ to: a ?? void 0 }) })
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-2 cf:gap-2", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(s.Label, { htmlFor: "cf-filter-read", children: t("Read") }),
          /* @__PURE__ */ e.jsxs(s.Select, { value: i(l.isRead), onValueChange: (a) => n({ isRead: h(a) }), children: [
            /* @__PURE__ */ e.jsx(s.SelectTrigger, { id: "cf-filter-read", children: /* @__PURE__ */ e.jsx(s.SelectValue, {}) }),
            /* @__PURE__ */ e.jsxs(s.SelectContent, { children: [
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: "any", children: t("Any") }),
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: "no", children: t("Unread") }),
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: "yes", children: t("Read") })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
          /* @__PURE__ */ e.jsx(s.Label, { htmlFor: "cf-filter-starred", children: t("Starred") }),
          /* @__PURE__ */ e.jsxs(s.Select, { value: i(l.isStarred), onValueChange: (a) => n({ isStarred: h(a) }), children: [
            /* @__PURE__ */ e.jsx(s.SelectTrigger, { id: "cf-filter-starred", children: /* @__PURE__ */ e.jsx(s.SelectValue, {}) }),
            /* @__PURE__ */ e.jsxs(s.SelectContent, { children: [
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: "any", children: t("Any") }),
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: "yes", children: t("Starred") }),
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: "no", children: t("Not starred") })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
        /* @__PURE__ */ e.jsx(s.Label, { htmlFor: "cf-filter-emails", children: t("Emails") }),
        /* @__PURE__ */ e.jsxs(s.Select, { value: l.delivery ?? "any", onValueChange: (a) => n({ delivery: a === "any" ? void 0 : a }), children: [
          /* @__PURE__ */ e.jsx(s.SelectTrigger, { id: "cf-filter-emails", children: /* @__PURE__ */ e.jsx(s.SelectValue, {}) }),
          /* @__PURE__ */ e.jsxs(s.SelectContent, { children: [
            /* @__PURE__ */ e.jsx(s.SelectItem, { value: "any", children: t("Any") }),
            /* @__PURE__ */ e.jsx(s.SelectItem, { value: "failed", children: t("Not sent") }),
            /* @__PURE__ */ e.jsx(s.SelectItem, { value: "retrying", children: t("Being tried again") })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
        /* @__PURE__ */ e.jsx(s.Label, { htmlFor: c ? "cf-filter-answer" : void 0, children: t("Answer") }),
        c ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsxs(s.Select, { value: l.fieldKey ?? "none", onValueChange: (a) => n(a === "none" ? { fieldKey: void 0, operator: void 0, value: void 0 } : { fieldKey: a, operator: l.operator ?? "eq" }), children: [
            /* @__PURE__ */ e.jsx(s.SelectTrigger, { id: "cf-filter-answer", children: /* @__PURE__ */ e.jsx(s.SelectValue, {}) }),
            /* @__PURE__ */ e.jsxs(s.SelectContent, { children: [
              /* @__PURE__ */ e.jsx(s.SelectItem, { value: "none", children: t("Any answer") }),
              Object.entries(c).map(([a, v]) => /* @__PURE__ */ e.jsx(s.SelectItem, { value: a, children: v }, a))
            ] })
          ] }),
          l.fieldKey && /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-2 cf:gap-2", children: [
            /* @__PURE__ */ e.jsxs(s.Select, { value: l.operator ?? "eq", onValueChange: (a) => n({ operator: a, value: a.startsWith("is_") ? void 0 : l.value }), children: [
              /* @__PURE__ */ e.jsx(s.SelectTrigger, { "aria-label": t("Condition"), children: /* @__PURE__ */ e.jsx(s.SelectValue, {}) }),
              /* @__PURE__ */ e.jsx(s.SelectContent, { children: ge.map((a) => /* @__PURE__ */ e.jsx(s.SelectItem, { value: a, children: je(a) }, a)) })
            ] }),
            !l.operator?.startsWith("is_") && /* @__PURE__ */ e.jsx(
              s.Input,
              {
                "aria-label": t("Value"),
                defaultValue: l.value ?? "",
                onBlur: (a) => a.target.value !== (l.value ?? "") && n({ value: a.target.value }),
                onKeyDown: (a) => a.key === "Enter" && n({ value: a.currentTarget.value })
              }
            )
          ] })
        ] }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: t("Choose a form to filter by an answer.") })
      ] })
    ] })
  ] });
}
function Ve({ open: l, count: c, onOpenChange: n, onConfirm: o }) {
  const [i, h] = d.useState("");
  return d.useEffect(() => h(""), [l]), /* @__PURE__ */ e.jsx(s.Dialog, { open: l, onOpenChange: n, children: /* @__PURE__ */ e.jsxs(s.DialogContent, { children: [
    /* @__PURE__ */ e.jsxs(s.DialogHeader, { children: [
      /* @__PURE__ */ e.jsx(s.DialogTitle, { children: w(t("Delete %d submissions permanently?"), c) }),
      /* @__PURE__ */ e.jsx(s.DialogDescription, { children: t("Their answers, notes and email history are erased. This cannot be undone. Type DELETE to confirm.") })
    ] }),
    /* @__PURE__ */ e.jsx(s.Input, { "aria-label": t("Type DELETE to confirm"), value: i, onChange: (a) => h(a.target.value) }),
    /* @__PURE__ */ e.jsxs(s.DialogFooter, { children: [
      /* @__PURE__ */ e.jsx(s.Button, { variant: "outline", onClick: () => n(!1), children: t("Cancel") }),
      /* @__PURE__ */ e.jsx(s.Button, { variant: "destructive", disabled: i !== "DELETE", onClick: o, children: t("Delete permanently") })
    ] })
  ] }) });
}
export {
  Ke as default
};
