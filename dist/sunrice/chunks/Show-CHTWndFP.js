import { c as H, _ as s, a as Y, b as h, g as R, d as Z, u as t, e as v, j as e, r as B, s as M } from "./urls-DumqqsQg.js";
import { o as ee, a as se, C as te } from "./value-C_2Cl4mz.js";
import { r as P, s as q, S as ae, d as E, b as re } from "./model-tPz1O4KV.js";
import { u as ce } from "./useConfirm-CQuriLgd.js";
import { a as _, o as F, b as V } from "./format-CnF1QBNI.js";
import { T as ie } from "./trash-BBHTPPqe.js";
const J = {
  name: "mail",
  size: 24,
  node: [
    ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
    ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
  ]
};
J.node;
const ne = H(J);
const U = {
  name: "printer",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",
        key: "143wyd"
      }
    ],
    ["path", { d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6", key: "1itne7" }],
    ["rect", { x: "6", y: "14", width: "12", height: "8", rx: "1", key: "1ue0tg" }]
  ]
};
U.node;
const le = H(U);
const I = {
  name: "refresh-cw",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
    ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
    ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
    ["path", { d: "M8 16H3v5", key: "1cv678" }]
  ]
};
I.node;
const oe = H(I);
function D(c) {
  return c == null ? "" : se(c) ? `${c.value}: ${c.other}` : Array.isArray(c) ? c.map(D).join(", ") : typeof c == "object" ? Object.keys(c).sort().map((l) => `${l}: ${D(c[l])}`).join(", ") : String(c);
}
function de(c, l = {}, u = {}) {
  return c.replace(/\{\{([^{}]*)\}\}/g, (o, w) => {
    const r = /^[ \t\r\n]*(?:(answer|meta):)?([a-z][a-z0-9_]*)[ \t\r\n]*(?:\|([^{}]*))?$/.exec(w);
    if (!r) return "";
    const j = r[1] === "meta" ? u : l, x = r[2];
    return D(ee(j, x) ? j[x] : void 0) || r[3] || "";
  });
}
const S = (c) => c == null ? "" : typeof c == "object" ? JSON.stringify(c) : String(c);
function fe(c) {
  const { utm: l, click_ids: u, query: o, context: w, duration_ms: r, ...j } = c, x = (i) => i && typeof i == "object" ? i : {}, g = {
    page_url: s("Page"),
    referrer: s("Came from"),
    landing_page: s("First page visited"),
    landing_referrer: s("First came from"),
    "utm.source": s("Campaign source"),
    "utm.medium": s("Campaign medium"),
    "utm.campaign": s("Campaign name"),
    "utm.term": s("Campaign keyword"),
    "utm.content": s("Campaign content"),
    "click_ids.gclid": s("Google Ads click"),
    "click_ids.fbclid": s("Facebook click"),
    "click_ids.msclkid": s("Microsoft Ads click"),
    "click_ids.ttclid": s("TikTok click"),
    query: s("Address parameters"),
    ip: s("IP address"),
    country: s("Country"),
    locale: s("Browser language"),
    timezone: s("Time zone"),
    device_type: s("Device"),
    browser: s("Browser"),
    os: s("Operating system"),
    screen: s("Screen size"),
    user_agent: s("Browser identification"),
    user_id: s("Signed-in user ID")
  }, d = {
    query: [...new URLSearchParams(S(o))].map(([i, m]) => m ? `${i} = ${m}` : i).join(`
`)
  };
  for (const [i, m] of Object.entries(j)) d[i] = S(m);
  for (const [i, m] of Object.entries(x(l))) d[`utm.${i}`] = S(m);
  for (const [i, m] of Object.entries(x(u))) d[`click_ids.${i}`] = S(m);
  return [.../* @__PURE__ */ new Set([...Object.keys(g), ...Object.keys(d)])].filter((i) => d[i]).map((i) => ({ label: g[i] ?? i, value: d[i] }));
}
function we({ submissionId: c, config: l }) {
  const u = Y(l), [o, w] = ce(), [r, j] = h.useState(null), [x, g] = h.useState(""), [d, i] = h.useState(!1), [m, C] = h.useState(""), n = R(l, "edit_submissions"), b = new URLSearchParams(window.location.search).get("back") ?? "", p = Z.submissions() + (b ? `?${b}` : ""), k = r ? `${r.form?.title ?? s("Submission")} · ${P(r.id)}` : P(c);
  t.useBreadcrumbs([{ label: s("Submissions"), href: p }, { label: P(c) }]);
  const $ = h.useCallback(() => u.request(`admin/submissions/${c}`).then((a) => {
    j(a), g("");
  }).catch((a) => g(v(a))), [u, c]);
  h.useEffect(() => {
    $();
  }, [$]);
  const N = async (a, f) => {
    i(!0);
    try {
      return await u.request(`admin/submissions/${c}`, "PATCH", a), await $(), f && t.toast.success(f), !0;
    } catch (y) {
      return t.toast.error(v(y)), !1;
    } finally {
      i(!1);
    }
  }, G = async (a) => {
    !r || a === r.status || await o({ title: M(s("Change this submission to “%s”?"), q(a)), confirmLabel: s("Change status") }) && await N({ status: a }, s("Status changed."));
  }, K = async () => {
    if (await o({ title: s("Resend this submission’s emails?"), description: s("Every admin notification and autoresponder that matches it is sent again."), confirmLabel: s("Resend") }))
      try {
        await u.request(`admin/submissions/${c}/resend`, "POST", { requestId: crypto.randomUUID() }), t.toast.success(s("Emails queued."));
      } catch (a) {
        t.toast.error(v(a));
      }
  }, Q = async () => {
    if (await o({ title: s("Move this submission to the trash?"), confirmLabel: s("Move to trash"), destructive: !0 }))
      try {
        await u.request(`admin/submissions/${c}`, "DELETE"), t.toast.success(s("Moved to the trash.")), B.router.visit(p);
      } catch (a) {
        t.toast.error(v(a));
      }
  }, W = async (a, f) => {
    try {
      await navigator.clipboard.writeText(a), t.toast.success(f);
    } catch {
      t.toast.error(s("Could not copy to the clipboard."));
    }
  };
  if (!r)
    return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-6", children: [
      /* @__PURE__ */ e.jsx(B.Head, { title: k }),
      /* @__PURE__ */ e.jsx(t.PageHeader, { title: k, back: { href: p, label: s("Submissions") } }),
      x ? /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", role: "alert", children: x }) : /* @__PURE__ */ e.jsx(t.Skeleton, { className: "cf:h-64 cf:w-full" })
    ] });
  const A = r.form?.schema.steps ?? [], X = A.filter((a) => r.visited.includes(a.id) && Object.prototype.hasOwnProperty.call(r.answers, a.key)), L = fe(r.meta), z = r.notes.filter((a) => a.kind === "note");
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-6", children: [
    /* @__PURE__ */ e.jsx(B.Head, { title: k }),
    w,
    /* @__PURE__ */ e.jsx(
      t.PageHeader,
      {
        title: k,
        description: [_(r.createdAt), M(s("Form version %d"), r.formVersion), M(s("%ds"), Math.round(r.durationMs / 1e3)), `${r.progress}%`].join(" · "),
        back: { href: p, label: s("Submissions") },
        menu: [
          { label: s("Print"), icon: /* @__PURE__ */ e.jsx(le, {}), onSelect: () => window.print() },
          { label: s("Copy response ID"), icon: /* @__PURE__ */ e.jsx(te, {}), onSelect: () => {
            W(r.uuid, s("Response ID copied."));
          } },
          ...n && r.status === "completed" ? [{ label: s("Resend emails"), icon: /* @__PURE__ */ e.jsx(ne, {}), onSelect: () => {
            K();
          } }] : [],
          ...R(l, "delete_submissions") && r.status !== "trash" ? [{ label: s("Move to trash"), icon: /* @__PURE__ */ e.jsx(ie, {}), destructive: !0, onSelect: () => {
            Q();
          } }] : []
        ],
        actions: n && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsx(t.Button, { variant: "outline", disabled: d, onClick: () => {
            N({ isRead: !r.isRead });
          }, children: r.isRead ? s("Mark unread") : s("Mark read") }),
          /* @__PURE__ */ e.jsxs(t.Button, { variant: "outline", disabled: d, "aria-pressed": r.isStarred, onClick: () => {
            N({ isStarred: !r.isStarred });
          }, children: [
            /* @__PURE__ */ e.jsx(ae, { className: r.isStarred ? "cf:fill-current cf:text-amber-500" : void 0 }),
            " ",
            r.isStarred ? s("Starred") : s("Star")
          ] })
        ] }),
        children: /* @__PURE__ */ e.jsx(t.Badge, { variant: r.status === "completed" ? "default" : "secondary", children: q(r.status) })
      }
    ),
    !r.form && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: s("The form as it was when this was answered is no longer available; answers are shown by field key.") }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-6 cf:xl:grid-cols-[minmax(0,1fr)_20rem]", children: [
      /* @__PURE__ */ e.jsxs(t.Tabs, { defaultValue: "answers", className: "cf:min-w-0", children: [
        /* @__PURE__ */ e.jsxs(t.TabsList, { children: [
          /* @__PURE__ */ e.jsx(t.TabsTrigger, { value: "answers", children: s("Answers") }),
          /* @__PURE__ */ e.jsx(t.TabsTrigger, { value: "conversation", children: s("Conversation") }),
          /* @__PURE__ */ e.jsx(t.TabsTrigger, { value: "details", children: s("Details") }),
          /* @__PURE__ */ e.jsx(t.TabsTrigger, { value: "activity", children: s("Emails") })
        ] }),
        /* @__PURE__ */ e.jsx(t.TabsContent, { value: "answers", children: /* @__PURE__ */ e.jsx(t.Card, { children: /* @__PURE__ */ e.jsx(t.CardContent, { children: /* @__PURE__ */ e.jsxs("dl", { className: "cf:divide-y cf:divide-border", children: [
          (r.form ? X.map((a) => [a.id, a.label || a.key, r.answers[a.key], F(a)]) : Object.entries(r.answers).map(([a, f]) => [a, a, f, void 0])).map(([a, f, y, O]) => /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-1 cf:py-3 cf:sm:grid-cols-[minmax(0,14rem)_1fr] cf:sm:gap-4", children: [
            /* @__PURE__ */ e.jsx("dt", { className: "cf:text-sm cf:text-muted-foreground", children: f }),
            /* @__PURE__ */ e.jsx("dd", { className: "cf:whitespace-pre-wrap cf:break-words", children: V(y, E, O) || "—" })
          ] }, a)),
          !Object.keys(r.answers).length && /* @__PURE__ */ e.jsx("p", { className: "cf:py-3 cf:text-muted-foreground", children: s("No answers yet.") })
        ] }) }) }) }),
        /* @__PURE__ */ e.jsx(t.TabsContent, { value: "conversation", children: /* @__PURE__ */ e.jsx(t.Card, { children: /* @__PURE__ */ e.jsx(t.CardContent, { children: /* @__PURE__ */ e.jsx("ol", { className: "cf:flex cf:flex-col cf:gap-3", children: r.visited.map((a) => {
          const f = A.find((y) => y.id === a);
          return f ? /* @__PURE__ */ e.jsxs("li", { className: "cf:flex cf:flex-col cf:gap-2", children: [
            f.messages.map((y, O) => /* @__PURE__ */ e.jsx("p", { className: "cf:max-w-[80%] cf:self-start cf:rounded-lg cf:bg-muted cf:px-3 cf:py-2 cf:text-sm", children: de(y, r.answers, r.meta) }, O)),
            Object.prototype.hasOwnProperty.call(r.answers, f.key) && /* @__PURE__ */ e.jsx("p", { className: "cf:max-w-[80%] cf:self-end cf:rounded-lg cf:bg-primary cf:px-3 cf:py-2 cf:text-sm cf:text-primary-foreground", children: V(r.answers[f.key], E, F(f)) || s("Skipped") })
          ] }, a) : null;
        }) }) }) }) }),
        /* @__PURE__ */ e.jsx(t.TabsContent, { value: "details", children: /* @__PURE__ */ e.jsx(t.Card, { children: /* @__PURE__ */ e.jsxs(t.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
          /* @__PURE__ */ e.jsx(T, { title: s("Visitor"), children: L.length ? /* @__PURE__ */ e.jsx("dl", { className: "cf:divide-y cf:divide-border cf:text-sm", children: L.map(({ label: a, value: f }) => /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-1 cf:py-2 cf:sm:grid-cols-[minmax(0,12rem)_1fr] cf:sm:gap-4", children: [
            /* @__PURE__ */ e.jsx("dt", { className: "cf:text-muted-foreground", children: a }),
            /* @__PURE__ */ e.jsx("dd", { className: "cf:whitespace-pre-wrap cf:break-words cf:min-w-0", children: f })
          ] }, a)) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: s("Nothing was stored: tracking details are off for this form, or the visitor’s browser asks not to be tracked or they did not consent.") }) }),
          /* @__PURE__ */ e.jsx(T, { title: s("Response ID"), children: /* @__PURE__ */ e.jsx("code", { className: "cf:text-sm", children: r.uuid }) }),
          /* @__PURE__ */ e.jsx(T, { title: s("Field keys"), children: /* @__PURE__ */ e.jsx("dl", { className: "cf:grid cf:grid-cols-[auto_1fr] cf:gap-x-4 cf:gap-y-1 cf:text-sm", children: A.filter((a) => a.key).map((a) => /* @__PURE__ */ e.jsxs("div", { className: "cf:contents", children: [
            /* @__PURE__ */ e.jsx("dt", { className: "cf:text-muted-foreground", children: a.label || a.key }),
            /* @__PURE__ */ e.jsx("dd", { children: /* @__PURE__ */ e.jsx("code", { children: a.key }) })
          ] }, a.id)) }) }),
          /* @__PURE__ */ e.jsx(T, { title: s("Recorded consent text and version"), children: /* @__PURE__ */ e.jsx(me, { value: r.consent }) })
        ] }) }) }),
        /* @__PURE__ */ e.jsx(t.TabsContent, { value: "activity", children: /* @__PURE__ */ e.jsx(xe, { api: u, id: c, canRetry: n }) })
      ] }),
      /* @__PURE__ */ e.jsxs("aside", { className: "cf:flex cf:flex-col cf:gap-6", children: [
        n && /* @__PURE__ */ e.jsxs(t.Card, { children: [
          /* @__PURE__ */ e.jsx(t.CardHeader, { children: /* @__PURE__ */ e.jsx(t.CardTitle, { children: s("Status") }) }),
          /* @__PURE__ */ e.jsx(t.CardContent, { children: /* @__PURE__ */ e.jsxs(t.Select, { value: r.status, onValueChange: (a) => {
            G(a);
          }, disabled: d, children: [
            /* @__PURE__ */ e.jsx(t.SelectTrigger, { "aria-label": s("Status"), children: /* @__PURE__ */ e.jsx(t.SelectValue, {}) }),
            /* @__PURE__ */ e.jsx(t.SelectContent, { children: re.filter((a) => a !== "trash" || a === r.status || R(l, "delete_submissions")).map((a) => /* @__PURE__ */ e.jsx(t.SelectItem, { value: a, children: q(a) }, a)) })
          ] }) })
        ] }),
        /* @__PURE__ */ e.jsxs(t.Card, { children: [
          /* @__PURE__ */ e.jsx(t.CardHeader, { children: /* @__PURE__ */ e.jsx(t.CardTitle, { children: s("Notes") }) }),
          /* @__PURE__ */ e.jsxs(t.CardContent, { className: "cf:flex cf:flex-col cf:gap-3", children: [
            z.length ? /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-3", children: z.map((a) => /* @__PURE__ */ e.jsxs("li", { className: "cf:text-sm", children: [
              /* @__PURE__ */ e.jsx("p", { className: "cf:whitespace-pre-wrap", children: a.message }),
              /* @__PURE__ */ e.jsx("time", { className: "cf:text-xs cf:text-muted-foreground", dateTime: a.createdAt, children: _(a.createdAt) })
            ] }, a.id)) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: s("No notes yet.") }),
            n && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsx(
                t.Textarea,
                {
                  "aria-label": s("Add a private note"),
                  placeholder: s("Add a private note…"),
                  value: m,
                  rows: 3,
                  onChange: (a) => C(a.target.value)
                }
              ),
              /* @__PURE__ */ e.jsx(t.Button, { variant: "outline", disabled: d || !m.trim(), onClick: async () => {
                await N({ note: m }, s("Note added.")) && C("");
              }, children: s("Add note") })
            ] })
          ] })
        ] })
      ] })
    ] })
  ] });
}
function T({ title: c, children: l }) {
  return /* @__PURE__ */ e.jsxs("section", { className: "cf:flex cf:flex-col cf:gap-2", children: [
    /* @__PURE__ */ e.jsx("h3", { className: "cf:text-sm cf:font-medium", children: c }),
    l
  ] });
}
function me({ value: c }) {
  return /* @__PURE__ */ e.jsx("pre", { className: "cf:max-h-80 cf:overflow-auto cf:rounded-md cf:bg-muted cf:p-3 cf:text-xs", children: JSON.stringify(c, null, 2) });
}
function ue(c) {
  try {
    const l = JSON.parse(c);
    if (l && typeof l == "object" && typeof l.code == "string") return l.code;
  } catch {
  }
  return c;
}
function xe({ api: c, id: l, canRetry: u }) {
  const [o, w] = h.useState(null), [r, j] = h.useState(1), [x, g] = h.useState(!1), d = h.useRef(0), i = h.useCallback((n) => {
    const b = ++d.current;
    return g(!0), c.request(`admin/submissions/${l}/activity?page=${n}&perPage=50`).then((p) => {
      b === d.current && (w(p), j(p.page));
    }).catch((p) => b === d.current && t.toast.error(v(p))).finally(() => b === d.current && g(!1));
  }, [c, l]);
  h.useEffect(() => {
    i(1);
  }, [i]);
  const m = async (n) => {
    try {
      await c.request(`admin/submissions/${l}/retry`, "POST", { deliveryId: n }), t.toast.success(s("Delivery queued again.")), await i(r);
    } catch (b) {
      t.toast.error(v(b));
    }
  }, C = !!(o && (o.items.length >= o.perPage || o.deliveries.length >= o.perPage));
  return /* @__PURE__ */ e.jsxs(t.Card, { children: [
    /* @__PURE__ */ e.jsxs(t.CardHeader, { className: "cf:flex cf:flex-row cf:items-center cf:justify-between", children: [
      /* @__PURE__ */ e.jsx(t.CardTitle, { children: s("Email deliveries") }),
      /* @__PURE__ */ e.jsxs(t.Button, { variant: "ghost", size: "sm", disabled: x, onClick: () => {
        i(r);
      }, children: [
        /* @__PURE__ */ e.jsx(oe, {}),
        " ",
        s("Refresh")
      ] })
    ] }),
    /* @__PURE__ */ e.jsxs(t.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
      o && !o.deliveries.length && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: s("No emails for this submission.") }),
      o && o.deliveries.length > 0 && /* @__PURE__ */ e.jsxs(t.Table, { children: [
        /* @__PURE__ */ e.jsx(t.TableHeader, { children: /* @__PURE__ */ e.jsxs(t.TableRow, { children: [
          /* @__PURE__ */ e.jsx(t.TableHead, { children: s("Email") }),
          /* @__PURE__ */ e.jsx(t.TableHead, { children: s("Status") }),
          /* @__PURE__ */ e.jsx(t.TableHead, { children: s("Attempts") }),
          /* @__PURE__ */ e.jsx(t.TableHead, { children: s("Created") }),
          u && /* @__PURE__ */ e.jsx(t.TableHead, { className: "cf:w-px", children: /* @__PURE__ */ e.jsx("span", { className: "cf:sr-only", children: s("Actions") }) })
        ] }) }),
        /* @__PURE__ */ e.jsx(t.TableBody, { children: o.deliveries.map((n) => /* @__PURE__ */ e.jsxs(t.TableRow, { children: [
          /* @__PURE__ */ e.jsxs(t.TableCell, { children: [
            n.channel,
            " · ",
            n.destination_id
          ] }),
          /* @__PURE__ */ e.jsxs(t.TableCell, { children: [
            /* @__PURE__ */ e.jsx(t.Badge, { variant: n.status === "failed" ? "destructive" : n.status === "sent" ? "default" : "secondary", children: n.status }),
            n.last_error && /* @__PURE__ */ e.jsx("p", { className: "cf:mt-1 cf:text-xs cf:text-destructive", children: n.last_error })
          ] }),
          /* @__PURE__ */ e.jsx(t.TableCell, { className: "cf:tabular-nums", children: n.attempts }),
          /* @__PURE__ */ e.jsx(t.TableCell, { className: "cf:whitespace-nowrap", children: _(n.created_at) }),
          u && /* @__PURE__ */ e.jsx(t.TableCell, { children: /* @__PURE__ */ e.jsx(t.Button, { variant: "outline", size: "sm", disabled: x || !["failed", "sent"].includes(n.status), onClick: () => {
            m(n.id);
          }, children: n.status === "sent" ? s("Send again") : s("Retry") }) })
        ] }, n.id)) })
      ] }),
      o && o.items.length > 0 && /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-2 cf:text-sm", children: o.items.map((n) => /* @__PURE__ */ e.jsxs("li", { children: [
        /* @__PURE__ */ e.jsx("time", { className: "cf:text-muted-foreground", dateTime: n.created_at, children: _(n.created_at) }),
        " · ",
        ue(n.body)
      ] }, n.id)) }),
      (r > 1 || C) && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-2", children: [
        /* @__PURE__ */ e.jsx(t.Button, { variant: "outline", size: "sm", disabled: x || r <= 1, onClick: () => {
          i(r - 1);
        }, children: s("Newer") }),
        /* @__PURE__ */ e.jsx(t.Button, { variant: "outline", size: "sm", disabled: x || !C, onClick: () => {
          i(r + 1);
        }, children: s("Older") })
      ] })
    ] })
  ] });
}
export {
  we as default
};
