import { c as q, _ as s, s as w, a as se, u as t, d as b, g as P, b as te, e as N, j as e, r as D } from "./urls-oHyMR4Q9.js";
import { o as ae, a as re, C as ce } from "./value-bgWDxQu9.js";
import { s as M, a as ne, S as ie, d as F, c as le, r as oe } from "./status-Cxwms8N5.js";
import { c as _, b as k, e as de, a as fe, o as V, d as U } from "./format-BZTgNY_A.js";
import { T as ue } from "./trash-Dc3oKmeF.js";
const Y = {
  name: "mail",
  size: 24,
  node: [
    ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
    ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
  ]
};
Y.node;
const me = q(Y);
const I = {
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
I.node;
const he = q(I);
const J = {
  name: "refresh-cw",
  size: 24,
  node: [
    ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
    ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
    ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
    ["path", { d: "M8 16H3v5", key: "1cv678" }]
  ]
};
J.node;
const xe = q(J);
function R(r) {
  return r == null ? "" : re(r) ? `${r.value}: ${r.other}` : Array.isArray(r) ? r.map(R).join(", ") : typeof r == "object" ? Object.keys(r).sort().map((l) => `${l}: ${R(r[l])}`).join(", ") : String(r);
}
function pe(r, l = {}, d = {}) {
  return r.replace(/\{\{([^{}]*)\}\}/g, (f, n) => {
    const c = /^[ \t\r\n]*(?:(answer|meta):)?([a-z][a-z0-9_]*)[ \t\r\n]*(?:\|([^{}]*))?$/.exec(n);
    if (!c) return "";
    const m = c[1] === "meta" ? d : l, g = c[2];
    return R(ae(m, g) ? m[g] : void 0) || c[3] || "";
  });
}
function G(r, l = {}) {
  const d = l[r.destination_id]?.trim(), f = (n) => d ? w(s("%1$s: “%2$s”"), n, d) : n;
  switch (r.channel) {
    case "admin_mail":
      return f(s("Email to your team"));
    case "autoresponder":
      return f(s("Reply to the visitor"));
    case "chatflow.site_emails":
      return s("Site-wide emails");
    default:
      return s("Custom action");
  }
}
function ge(r) {
  switch (r.status) {
    case "sent":
      return { label: s("Sent"), tone: "success" };
    case "failed":
      return { label: s("Sending failed"), tone: "destructive" };
    case "processing":
      return { label: s("Sending…"), tone: "secondary" };
    case "cancelled":
      return { label: s("Cancelled"), tone: "secondary" };
    default:
      return { label: r.attempts > 0 ? s("Being tried again") : s("Waiting to be sent"), tone: "secondary" };
  }
}
function K(r) {
  return !r || r === "cancelled" ? "" : r.includes("mail_invalid_recipient") ? s("The email address is not valid.") : r.includes("mail_invalid") ? s("The email could not be put together. Check this email in the form.") : r.includes("mail_exception") ? s("The mail server refused it or did not answer.") : r.includes("destination_missing") ? s("This email is no longer in the form.") : r.includes("worker_interrupted") || r.includes("schedule_failed") ? s("Sending was interrupted.") : s("Something went wrong while sending.");
}
function je(r, l, d = {}) {
  let f;
  try {
    f = JSON.parse(r);
  } catch {
    f = {};
  }
  const n = typeof f?.code == "string" ? f.code : r, c = l.find((g) => g.id === Number(f?.deliveryId)), m = c ? G(c, d) : s("Email");
  return n === "manual_retry" ? w(s("%s: sent again by hand"), m) : n.endsWith("_sent") ? w(s("%s: sent"), m) : n.endsWith("_cancelled") ? w(s("%s: cancelled"), m) : w(s("%1$s: not sent. %2$s"), m, K(n));
}
const $ = (r) => r == null ? "" : typeof r == "object" ? JSON.stringify(r) : String(r);
function be(r) {
  const { utm: l, click_ids: d, query: f, context: n, duration_ms: c, ...m } = r, g = (o) => o && typeof o == "object" ? o : {}, y = {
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
  }, x = {
    query: [...new URLSearchParams($(f))].map(([o, u]) => u ? `${o} = ${u}` : o).join(`
`)
  };
  for (const [o, u] of Object.entries(m)) x[o] = $(u);
  for (const [o, u] of Object.entries(g(l))) x[`utm.${o}`] = $(u);
  for (const [o, u] of Object.entries(g(d))) x[`click_ids.${o}`] = $(u);
  return [.../* @__PURE__ */ new Set([...Object.keys(y), ...Object.keys(x)])].filter((o) => x[o]).map((o) => ({ label: y[o] ?? o, value: x[o] }));
}
function Te({ submissionId: r, config: l }) {
  const d = se(l), [f, n] = t.useConfirm(), [c, m] = b.useState(null), [g, y] = b.useState(""), [x, o] = b.useState(!1), [u, S] = b.useState(""), v = P(l, "edit_submissions"), i = new URLSearchParams(window.location.search).get("back") ?? "", p = te.submissions() + (i ? `?${i}` : ""), j = c ? `${c.form?.title.trim() || s("Submission")} · ${_(c.id)}` : _(r);
  t.useBreadcrumbs([{ label: s("Submissions"), href: p }, { label: _(r) }]);
  const A = b.useCallback(() => d.request(`admin/submissions/${r}`).then((a) => {
    m(a), y("");
  }).catch((a) => y(N(a))), [d, r]);
  b.useEffect(() => {
    A();
  }, [A]);
  const T = async (a, h) => {
    o(!0);
    try {
      return await d.request(`admin/submissions/${r}`, "PATCH", a), await A(), h && t.toast.success(h), !0;
    } catch (C) {
      return t.toast.error(N(C)), !1;
    } finally {
      o(!1);
    }
  }, Q = (a) => {
    !c || a === c.status || (a === "trash" ? z() : f(w(s("Change the status to “%s”? You can change it back."), M(a)), () => T({ status: a }, s("Status changed.")), { label: s("Change status") }));
  }, X = () => f(s("Send this submission’s emails again? Your team and the visitor get them once more."), async () => {
    try {
      await d.request(`admin/submissions/${r}/resend`, "POST", { requestId: crypto.randomUUID() }), t.toast.success(s("The emails are on their way."));
    } catch (a) {
      t.toast.error(N(a));
    }
    return !0;
  }, { label: s("Send again") }), z = () => f(w(s("Move %s to the trash? You can restore it."), _(r)), async () => {
    try {
      await d.request(`admin/submissions/${r}`, "DELETE"), t.toast.success(s("Moved to the trash.")), D.router.visit(p);
    } catch (a) {
      t.toast.error(N(a));
    }
    return !0;
  }, { label: s("Move to trash"), destructive: !0 }), Z = async (a, h) => {
    try {
      await navigator.clipboard.writeText(a), t.toast.success(h);
    } catch {
      t.toast.error(s("Could not copy to the clipboard."));
    }
  };
  if (!c)
    return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-6", children: [
      /* @__PURE__ */ e.jsx(D.Head, { title: j }),
      /* @__PURE__ */ e.jsx(t.PageHeader, { title: j, back: { href: p, label: s("Submissions") } }),
      g ? /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-destructive", role: "alert", children: g }) : /* @__PURE__ */ e.jsx(t.Skeleton, { className: "cf:h-64 cf:w-full" })
    ] });
  const B = c.form?.schema.steps ?? [], ee = B.filter((a) => c.visited.includes(a.id) && Object.prototype.hasOwnProperty.call(c.answers, a.key)), E = be(c.meta), L = c.notes.filter((a) => a.kind === "note");
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-6", children: [
    /* @__PURE__ */ e.jsx(D.Head, { title: j }),
    n,
    /* @__PURE__ */ e.jsx(
      t.PageHeader,
      {
        title: j,
        description: [
          k(c.createdAt),
          c.durationMs > 0 && w(s("Took %s"), de(c.durationMs)),
          c.progress < 100 && w(s("%s answered"), fe(c.progress))
        ].filter(Boolean).join(" · "),
        back: { href: p, label: s("Submissions") },
        menu: [
          { label: s("Print"), icon: /* @__PURE__ */ e.jsx(he, {}), onSelect: () => window.print() },
          { label: s("Copy response ID"), icon: /* @__PURE__ */ e.jsx(ce, {}), onSelect: () => {
            Z(c.uuid, s("Response ID copied."));
          } },
          ...v && c.status === "completed" ? [{ label: s("Resend emails"), icon: /* @__PURE__ */ e.jsx(me, {}), onSelect: X }] : [],
          ...P(l, "delete_submissions") && c.status !== "trash" ? [{ label: s("Move to trash"), icon: /* @__PURE__ */ e.jsx(ue, {}), destructive: !0, onSelect: z }] : []
        ],
        actions: v && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsx(t.Button, { variant: "outline", disabled: x, onClick: () => {
            T({ isRead: !c.isRead });
          }, children: c.isRead ? s("Mark unread") : s("Mark read") }),
          /* @__PURE__ */ e.jsxs(t.Button, { variant: "outline", disabled: x, "aria-pressed": c.isStarred, onClick: () => {
            T({ isStarred: !c.isStarred });
          }, children: [
            /* @__PURE__ */ e.jsx(ie, { className: c.isStarred ? "cf:fill-current cf:text-amber-500" : void 0 }),
            " ",
            c.isStarred ? s("Starred") : s("Star")
          ] })
        ] }),
        children: /* @__PURE__ */ e.jsx(t.Badge, { variant: ne(c.status), children: M(c.status) })
      }
    ),
    !c.form && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: s("The form as it was when this was answered is no longer available; the answers have no questions beside them.") }),
    /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:grid-cols-1 cf:gap-6 cf:xl:grid-cols-[minmax(0,1fr)_20rem]", children: [
      /* @__PURE__ */ e.jsxs(t.Tabs, { defaultValue: "answers", className: "cf:min-w-0", children: [
        /* @__PURE__ */ e.jsxs(t.TabsList, { className: "cf:justify-start!", children: [
          /* @__PURE__ */ e.jsx(t.TabsTrigger, { value: "answers", children: s("Answers") }),
          /* @__PURE__ */ e.jsx(t.TabsTrigger, { value: "conversation", children: s("Conversation") }),
          /* @__PURE__ */ e.jsx(t.TabsTrigger, { value: "details", children: s("Details") }),
          /* @__PURE__ */ e.jsx(t.TabsTrigger, { value: "activity", children: s("Emails") })
        ] }),
        /* @__PURE__ */ e.jsx(t.TabsContent, { value: "answers", children: /* @__PURE__ */ e.jsx(t.Card, { children: /* @__PURE__ */ e.jsx(t.CardContent, { children: /* @__PURE__ */ e.jsxs("dl", { className: "cf:divide-y cf:divide-border", children: [
          (c.form ? ee.map((a) => [a.id, a.label || a.key, c.answers[a.key], V(a)]) : Object.entries(c.answers).map(([a, h]) => [a, a, h, void 0])).map(([a, h, C, O]) => /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-1 cf:py-3 cf:sm:grid-cols-[minmax(0,14rem)_1fr] cf:sm:gap-4", children: [
            /* @__PURE__ */ e.jsx("dt", { className: "cf:text-sm cf:text-muted-foreground", children: h }),
            /* @__PURE__ */ e.jsx("dd", { className: "cf:whitespace-pre-wrap cf:break-words", children: U(C, F, O) || "—" })
          ] }, a)),
          !Object.keys(c.answers).length && /* @__PURE__ */ e.jsx("p", { className: "cf:py-3 cf:text-muted-foreground", children: s("No answers yet.") })
        ] }) }) }) }),
        /* @__PURE__ */ e.jsx(t.TabsContent, { value: "conversation", children: /* @__PURE__ */ e.jsx(t.Card, { children: /* @__PURE__ */ e.jsx(t.CardContent, { children: /* @__PURE__ */ e.jsx("ol", { className: "cf:flex cf:flex-col cf:gap-3", children: c.visited.map((a) => {
          const h = B.find((C) => C.id === a);
          return h ? /* @__PURE__ */ e.jsxs("li", { className: "cf:flex cf:flex-col cf:gap-2", children: [
            h.messages.map((C, O) => /* @__PURE__ */ e.jsx("p", { className: "cf:max-w-[80%] cf:self-start cf:rounded-lg cf:bg-muted cf:px-3 cf:py-2 cf:text-sm", children: pe(C, c.answers, c.meta) }, O)),
            Object.prototype.hasOwnProperty.call(c.answers, h.key) && /* @__PURE__ */ e.jsx("p", { className: "cf:max-w-[80%] cf:self-end cf:rounded-lg cf:bg-primary cf:px-3 cf:py-2 cf:text-sm cf:text-primary-foreground", children: U(c.answers[h.key], F, V(h)) || s("Skipped") })
          ] }, a) : null;
        }) }) }) }) }),
        /* @__PURE__ */ e.jsxs(t.TabsContent, { value: "details", className: "cf:flex cf:flex-col cf:gap-6", children: [
          /* @__PURE__ */ e.jsx(t.Card, { children: /* @__PURE__ */ e.jsxs(t.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
            /* @__PURE__ */ e.jsx(W, { title: s("Visitor"), children: E.length ? /* @__PURE__ */ e.jsx("dl", { className: "cf:divide-y cf:divide-border cf:text-sm", children: E.map(({ label: a, value: h }) => /* @__PURE__ */ e.jsxs("div", { className: "cf:grid cf:gap-1 cf:py-2 cf:sm:grid-cols-[minmax(0,12rem)_1fr] cf:sm:gap-4", children: [
              /* @__PURE__ */ e.jsx("dt", { className: "cf:text-muted-foreground", children: a }),
              /* @__PURE__ */ e.jsx("dd", { className: "cf:whitespace-pre-wrap cf:break-words cf:min-w-0", children: h })
            ] }, a)) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: s("Nothing was stored: tracking details are off for this form, or the visitor’s browser asks not to be tracked or they did not consent.") }) }),
            /* @__PURE__ */ e.jsx(W, { title: s("Consent"), children: /* @__PURE__ */ e.jsx(we, { entries: c.consent }) })
          ] }) }),
          /* @__PURE__ */ e.jsx(t.CollapsibleCard, { title: s("For developers"), defaultOpen: !1, children: /* @__PURE__ */ e.jsxs("dl", { className: "cf:grid cf:grid-cols-[auto_1fr] cf:gap-x-4 cf:gap-y-1 cf:overflow-x-auto cf:text-sm", children: [
            /* @__PURE__ */ e.jsx(H, { label: s("Response ID"), value: c.uuid }),
            /* @__PURE__ */ e.jsx(H, { label: s("Form version"), value: String(c.formVersion) }),
            B.filter((a) => a.key).map((a) => /* @__PURE__ */ e.jsx(H, { label: w(s("Key of “%s”"), a.label || a.key), value: a.key }, a.id))
          ] }) })
        ] }),
        /* @__PURE__ */ e.jsx(t.TabsContent, { value: "activity", className: "cf:flex cf:flex-col cf:gap-6", children: /* @__PURE__ */ e.jsx(ye, { api: d, id: r, subjects: c.form?.emailSubjects, canRetry: v }) })
      ] }),
      /* @__PURE__ */ e.jsxs("aside", { className: "cf:flex cf:flex-col cf:gap-6", children: [
        v && /* @__PURE__ */ e.jsxs(t.Card, { children: [
          /* @__PURE__ */ e.jsx(t.CardHeader, { children: /* @__PURE__ */ e.jsx(t.CardTitle, { children: s("Status") }) }),
          /* @__PURE__ */ e.jsx(t.CardContent, { children: /* @__PURE__ */ e.jsxs(t.Select, { value: c.status, onValueChange: (a) => Q(a), disabled: x, children: [
            /* @__PURE__ */ e.jsx(t.SelectTrigger, { "aria-label": s("Status"), children: /* @__PURE__ */ e.jsx(t.SelectValue, {}) }),
            /* @__PURE__ */ e.jsx(t.SelectContent, { children: le.filter((a) => a !== "trash" || a === c.status || P(l, "delete_submissions")).map((a) => /* @__PURE__ */ e.jsx(t.SelectItem, { value: a, children: M(a) }, a)) })
          ] }) })
        ] }),
        /* @__PURE__ */ e.jsxs(t.Card, { children: [
          /* @__PURE__ */ e.jsx(t.CardHeader, { children: /* @__PURE__ */ e.jsx(t.CardTitle, { children: s("Notes") }) }),
          /* @__PURE__ */ e.jsxs(t.CardContent, { className: "cf:flex cf:flex-col cf:gap-3", children: [
            L.length ? /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-3", children: L.map((a) => /* @__PURE__ */ e.jsxs("li", { className: "cf:text-sm", children: [
              /* @__PURE__ */ e.jsx("p", { className: "cf:whitespace-pre-wrap", children: a.message }),
              /* @__PURE__ */ e.jsx("time", { className: "cf:text-xs cf:text-muted-foreground", dateTime: a.createdAt, children: k(a.createdAt) })
            ] }, a.id)) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: s("No notes yet.") }),
            v && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
              /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:flex-col cf:gap-1.5", children: [
                /* @__PURE__ */ e.jsx(t.Label, { htmlFor: "cf-note", children: s("Add a private note") }),
                /* @__PURE__ */ e.jsx(t.Textarea, { id: "cf-note", value: u, rows: 3, onChange: (a) => S(a.target.value) })
              ] }),
              /* @__PURE__ */ e.jsx(t.Button, { variant: "outline", disabled: x || !u.trim(), onClick: async () => {
                await T({ note: u }, s("Note added.")) && S("");
              }, children: s("Add note") })
            ] })
          ] })
        ] })
      ] })
    ] })
  ] });
}
function W({ title: r, children: l }) {
  return /* @__PURE__ */ e.jsxs("section", { className: "cf:flex cf:flex-col cf:gap-2", children: [
    /* @__PURE__ */ e.jsx("h3", { className: "cf:text-sm cf:font-medium", children: r }),
    l
  ] });
}
function H({ label: r, value: l }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "cf:contents", children: [
    /* @__PURE__ */ e.jsx("dt", { className: "cf:text-muted-foreground", children: r }),
    /* @__PURE__ */ e.jsx("dd", { className: "cf:font-mono", children: l })
  ] });
}
function we({ entries: r }) {
  const l = Array.isArray(r) ? r : [];
  return l.length ? /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-3 cf:text-sm", children: l.map((d, f) => /* @__PURE__ */ e.jsxs("li", { children: [
    /* @__PURE__ */ e.jsx("p", { className: "cf:whitespace-pre-wrap", children: d.text }),
    /* @__PURE__ */ e.jsx("p", { className: "cf:text-xs cf:text-muted-foreground", children: w(s("Agreed on %s"), k(d.acceptedAt)) })
  ] }, f)) }) : /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: s("The visitor was not asked for consent, or did not give it.") });
}
function ye({ api: r, id: l, subjects: d, canRetry: f }) {
  const [n, c] = b.useState(null), [m, g] = b.useState(1), [y, x] = b.useState(!1), o = b.useRef(0), u = b.useCallback((i) => {
    const p = ++o.current;
    return x(!0), r.request(`admin/submissions/${l}/activity?page=${i}&perPage=50`).then((j) => {
      p === o.current && (c(j), g(j.page));
    }).catch((j) => p === o.current && t.toast.error(N(j))).finally(() => p === o.current && x(!1));
  }, [r, l]);
  b.useEffect(() => {
    u(1);
  }, [u]);
  const S = async (i) => {
    try {
      await r.request(`admin/submissions/${l}/retry`, "POST", { deliveryId: i }), t.toast.success(s("The email is on its way.")), await u(m);
    } catch (p) {
      t.toast.error(N(p));
    }
  }, v = !!(n && (n.items.length >= n.perPage || n.deliveries.length >= n.perPage));
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsxs(t.Card, { children: [
      /* @__PURE__ */ e.jsxs(t.CardHeader, { className: "cf:flex cf:flex-row cf:items-center cf:justify-between", children: [
        /* @__PURE__ */ e.jsx(t.CardTitle, { children: s("Email deliveries") }),
        /* @__PURE__ */ e.jsxs(t.Button, { variant: "ghost", size: "sm", disabled: y, onClick: () => {
          u(m);
        }, children: [
          /* @__PURE__ */ e.jsx(xe, {}),
          " ",
          s("Refresh")
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs(t.CardContent, { className: "cf:flex cf:flex-col cf:gap-4", children: [
        n && !n.deliveries.length && /* @__PURE__ */ e.jsx("p", { className: "cf:text-sm cf:text-muted-foreground", children: s("No emails for this submission.") }),
        n && n.deliveries.length > 0 && /* @__PURE__ */ e.jsxs(t.Table, { className: "sunrice-resource-table", role: "table", children: [
          /* @__PURE__ */ e.jsx(t.TableHeader, { role: "rowgroup", children: /* @__PURE__ */ e.jsxs(t.TableRow, { role: "row", children: [
            /* @__PURE__ */ e.jsx(t.TableHead, { role: "columnheader", children: s("Email") }),
            /* @__PURE__ */ e.jsx(t.TableHead, { role: "columnheader", children: s("Status") }),
            /* @__PURE__ */ e.jsx(t.TableHead, { role: "columnheader", children: s("Attempts") }),
            /* @__PURE__ */ e.jsx(t.TableHead, { role: "columnheader", children: s("Date") }),
            f && /* @__PURE__ */ e.jsx(t.TableHead, { role: "columnheader", className: "cf:w-px", children: /* @__PURE__ */ e.jsx("span", { className: "cf:sr-only", children: s("Actions") }) })
          ] }) }),
          /* @__PURE__ */ e.jsx(t.TableBody, { role: "rowgroup", children: n.deliveries.map((i) => {
            const p = ge(i), j = K(i.last_error);
            return /* @__PURE__ */ e.jsxs(t.TableRow, { role: "row", children: [
              /* @__PURE__ */ e.jsx(t.TableCell, { role: "cell", "data-col": "title", children: /* @__PURE__ */ e.jsx("div", { className: "cf:max-w-80 cf:whitespace-normal", children: G(i, d) }) }),
              /* @__PURE__ */ e.jsx(t.TableCell, { role: "cell", "data-col": "field", "data-label": s("Status"), children: /* @__PURE__ */ e.jsxs("div", { children: [
                /* @__PURE__ */ e.jsx(t.Badge, { variant: p.tone, children: p.label }),
                j && /* @__PURE__ */ e.jsx("p", { className: "cf:mt-1 cf:text-xs cf:whitespace-normal cf:text-muted-foreground", children: j })
              ] }) }),
              /* @__PURE__ */ e.jsx(t.TableCell, { role: "cell", "data-col": "field", "data-label": s("Attempts"), className: "cf:tabular-nums", children: i.attempts }),
              /* @__PURE__ */ e.jsx(t.TableCell, { role: "cell", "data-col": "field", "data-label": s("Date"), className: "cf:whitespace-nowrap", children: k(i.created_at) }),
              f && /* @__PURE__ */ e.jsx(t.TableCell, { role: "cell", "data-col": "trash-actions", children: /* @__PURE__ */ e.jsx(t.Button, { variant: "outline", size: "sm", disabled: y || !oe(i), onClick: () => {
                S(i.id);
              }, children: i.status === "sent" ? s("Send again") : s("Try again") }) })
            ] }, i.id);
          }) })
        ] }),
        n && n.items.length > 0 && /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-2 cf:text-sm", children: n.items.map((i) => /* @__PURE__ */ e.jsxs("li", { children: [
          /* @__PURE__ */ e.jsx("time", { className: "cf:text-muted-foreground", dateTime: i.created_at, children: k(i.created_at) }),
          " · ",
          je(i.body, n.deliveries, d)
        ] }, i.id)) }),
        (m > 1 || v) && /* @__PURE__ */ e.jsxs("div", { className: "cf:flex cf:gap-2", children: [
          /* @__PURE__ */ e.jsx(t.Button, { variant: "outline", size: "sm", disabled: y || m <= 1, onClick: () => {
            u(m - 1);
          }, children: s("Previous page") }),
          /* @__PURE__ */ e.jsx(t.Button, { variant: "outline", size: "sm", disabled: y || !v, onClick: () => {
            u(m + 1);
          }, children: s("Next page") })
        ] })
      ] })
    ] }),
    n && n.deliveries.length > 0 && /* @__PURE__ */ e.jsx(t.CollapsibleCard, { title: s("For developers"), defaultOpen: !1, children: /* @__PURE__ */ e.jsx("ul", { className: "cf:flex cf:flex-col cf:gap-1 cf:overflow-x-auto cf:font-mono cf:text-sm cf:whitespace-nowrap", children: n.deliveries.map((i) => /* @__PURE__ */ e.jsx("li", { children: ["#" + i.id, i.channel, i.destination_id, i.status, i.last_error].filter(Boolean).join(" · ") }, i.id)) }) })
  ] });
}
export {
  Te as default
};
